"""
Fetch live Panama Canal transit data (IMF PortWatch ArcGIS REST API)
and Gatun Lake watershed weather + 7-day forecast (Open-Meteo APIs).

Both APIs are free, public, and require zero API keys.
"""

from __future__ import annotations

import datetime as dt
import json
from pathlib import Path
from typing import Any

import pandas as pd
import requests

PROJECT_ROOT = Path(__file__).resolve().parents[1]
RAW_DIR = PROJECT_ROOT / "data" / "raw"

PORTWATCH_URL = (
    "https://services9.arcgis.com/weJ1QsnbMYJlCHdG/arcgis/rest/services/"
    "Daily_Chokepoints_Data/FeatureServer/0/query"
)
OPEN_METEO_ARCHIVE_URL = "https://archive-api.open-meteo.com/v1/archive"
OPEN_METEO_FORECAST_URL = "https://api.open-meteo.com/v1/forecast"

# Gatun Lake watershed center coordinates (feeds Panama Canal locks)
GATUN_LAT = 9.15
GATUN_LON = -79.92
TIMEZONE = "America/Panama"


def fetch_portwatch_panama(timeout: int = 30) -> pd.DataFrame:
    """Pull all historical daily Panama Canal records via ArcGIS pagination."""
    all_rows: list[dict[str, Any]] = []
    offset = 0
    batch_size = 2000

    while True:
        params = {
            "where": "portid='chokepoint2'",
            "outFields": "*",
            "orderByFields": "date ASC",
            "resultOffset": offset,
            "resultRecordCount": batch_size,
            "maxRecordCountFactor": 5,
            "f": "json",
        }
        resp = requests.get(PORTWATCH_URL, params=params, timeout=timeout)
        resp.raise_for_status()
        payload = resp.json()
        if "error" in payload:
            raise RuntimeError(f"PortWatch API error: {payload['error']}")

        features = payload.get("features", [])
        if not features:
            break

        all_rows.extend(f["attributes"] for f in features)
        offset += len(features)

        if not payload.get("exceededTransferLimit", False) and len(features) < batch_size:
            break

    df = pd.DataFrame(all_rows)
    if df.empty:
        raise RuntimeError("No records returned from IMF PortWatch.")

    df["date"] = pd.to_datetime(df["date"]).dt.strftime("%Y-%m-%d")
    df = df.drop_duplicates(subset=["date"]).sort_values("date").reset_index(drop=True)
    return df


def fetch_open_meteo_gatun(start_date: str = "2019-01-01", timeout: int = 60) -> pd.DataFrame:
    """
    Pull full historical daily weather for Gatun Lake plus recent days and
    a 14-day forecast (Open-Meteo supports up to 16 forecast days).
    """
    today = dt.date.today()
    # Archive API typically lags ~5 days; overlap with forecast past_days=14 to bridge cleanly
    archive_end = (today - dt.timedelta(days=5)).isoformat()

    archive_params = {
        "latitude": GATUN_LAT,
        "longitude": GATUN_LON,
        "start_date": start_date,
        "end_date": archive_end,
        "daily": (
            "precipitation_sum,temperature_2m_max,temperature_2m_min,"
            "temperature_2m_mean,et0_fao_evapotranspiration"
        ),
        "timezone": TIMEZONE,
    }
    resp_arch = None
    for attempt in range(2):
        try:
            resp_arch = requests.get(OPEN_METEO_ARCHIVE_URL, params=archive_params, timeout=timeout)
            resp_arch.raise_for_status()
            break
        except requests.RequestException:
            if attempt == 1:
                raise
    arch_daily = resp_arch.json()["daily"]
    df_arch = pd.DataFrame(arch_daily).rename(columns={"time": "date"})
    df_arch["weather_source"] = "archive"

    forecast_params = {
        "latitude": GATUN_LAT,
        "longitude": GATUN_LON,
        "daily": (
            "precipitation_sum,temperature_2m_max,temperature_2m_min,"
            "temperature_2m_mean,et0_fao_evapotranspiration"
        ),
        "past_days": 14,
        "forecast_days": 14,
        "timezone": TIMEZONE,
    }
    resp_fc = requests.get(OPEN_METEO_FORECAST_URL, params=forecast_params, timeout=timeout)
    resp_fc.raise_for_status()
    fc_daily = resp_fc.json()["daily"]
    df_fc = pd.DataFrame(fc_daily).rename(columns={"time": "date"})
    df_fc["weather_source"] = "forecast_api"

    # Prefer archive where non-null, fill recent & future dates from forecast API
    df_weather = (
        pd.concat([df_arch, df_fc], ignore_index=True)
        .sort_values(["date", "weather_source"])
        .drop_duplicates(subset=["date"], keep="first")
        .sort_values("date")
        .reset_index(drop=True)
    )
    return df_weather


def main() -> dict[str, Any]:
    RAW_DIR.mkdir(parents=True, exist_ok=True)

    print("Fetching IMF PortWatch Panama Canal daily transits...")
    df_pw = fetch_portwatch_panama()
    pw_path = RAW_DIR / "portwatch_panama_raw.csv"
    df_pw.to_csv(pw_path, index=False)
    print(f"  Saved {len(df_pw):,} rows ({df_pw['date'].min()} -> {df_pw['date'].max()}) to {pw_path}")

    print("Fetching Open-Meteo Gatun Lake historical weather + 14-day forecast...")
    df_wx = fetch_open_meteo_gatun(start_date=df_pw["date"].min())
    wx_path = RAW_DIR / "openmeteo_gatun_raw.csv"
    df_wx.to_csv(wx_path, index=False)
    print(f"  Saved {len(df_wx):,} rows ({df_wx['date'].min()} -> {df_wx['date'].max()}) to {wx_path}")

    meta = {
        "fetched_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
        "portwatch_rows": int(len(df_pw)),
        "portwatch_min_date": str(df_pw["date"].min()),
        "portwatch_max_date": str(df_pw["date"].max()),
        "weather_rows": int(len(df_wx)),
        "weather_min_date": str(df_wx["date"].min()),
        "weather_max_date": str(df_wx["date"].max()),
    }
    with open(RAW_DIR / "fetch_metadata.json", "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=2)
    return meta


if __name__ == "__main__":
    main()
