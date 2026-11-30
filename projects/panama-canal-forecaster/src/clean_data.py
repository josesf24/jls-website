"""
Clean, validate, and align IMF PortWatch transit data with Open-Meteo
Gatun Lake watershed weather into a continuous daily dataset.

Includes explicit detection of physical AIS satellite batch-glitch spikes
(days with > 48 reported ships, which exceed Canal lock physical throughput).
"""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

import numpy as np
import pandas as pd

PROJECT_ROOT = Path(__file__).resolve().parents[1]
RAW_DIR = PROJECT_ROOT / "data" / "raw"
PROCESSED_DIR = PROJECT_ROOT / "data" / "processed"

PHYSICAL_MAX_DAILY_TRANSITS = 48  # Max realistic daily Panama Canal transits

VESSEL_COUNT_COLS = [
    "n_container",
    "n_dry_bulk",
    "n_general_cargo",
    "n_roro",
    "n_tanker",
    "n_cargo",
    "n_total",
]
CAPACITY_COLS = [
    "capacity_container",
    "capacity_dry_bulk",
    "capacity_general_cargo",
    "capacity_roro",
    "capacity_tanker",
    "capacity_cargo",
    "capacity",
]
WEATHER_COLS = [
    "precipitation_sum",
    "temperature_2m_max",
    "temperature_2m_min",
    "temperature_2m_mean",
    "et0_fao_evapotranspiration",
]


def clean_and_merge() -> tuple[pd.DataFrame, pd.DataFrame, dict[str, Any]]:
    df_pw = pd.read_csv(RAW_DIR / "portwatch_panama_raw.csv")
    df_wx = pd.read_csv(RAW_DIR / "openmeteo_gatun_raw.csv")

    df_pw["date"] = pd.to_datetime(df_pw["date"])
    df_wx["date"] = pd.to_datetime(df_wx["date"])

    for col in VESSEL_COUNT_COLS + CAPACITY_COLS:
        if col in df_pw.columns:
            df_pw[col] = pd.to_numeric(df_pw[col], errors="coerce")
    for col in WEATHER_COLS:
        if col in df_wx.columns:
            df_wx[col] = pd.to_numeric(df_wx[col], errors="coerce")

    min_date = df_pw["date"].min()
    max_pw_date = df_pw["date"].max()
    max_wx_date = df_wx["date"].max()

    full_calendar = pd.DataFrame({"date": pd.date_range(min_date, max_wx_date, freq="D")})
    df = full_calendar.merge(df_pw[["date"] + VESSEL_COUNT_COLS + CAPACITY_COLS], on="date", how="left")
    df = df.merge(df_wx[["date"] + WEATHER_COLS + ["weather_source"]], on="date", how="left")

    hist_mask = df["date"] <= max_pw_date
    missing_transit_days = int(df.loc[hist_mask, "n_total"].isna().sum())

    # Audit accounting identities on raw observed rows
    obs = df.loc[hist_mask & df["n_total"].notna()].copy()
    cargo_check_mismatch = int(
        (
            (obs["n_container"] + obs["n_dry_bulk"] + obs["n_general_cargo"] + obs["n_roro"])
            != obs["n_cargo"]
        ).sum()
    )
    total_check_mismatch = int(((obs["n_cargo"] + obs["n_tanker"]) != obs["n_total"]).sum())
    roro_nonzero_days = int((obs["n_roro"] > 0).sum())
    roro_zero_cap_days = int(((obs["n_roro"] > 0) & (obs["capacity_roro"] == 0)).sum())

    # Interpolate any minor internal missing weather values
    for col in WEATHER_COLS:
        df[col] = df[col].interpolate(method="linear", limit_direction="both")

    # Handle any missing historical transit dates (if any appear in future API updates)
    df["is_transit_imputed"] = False
    if missing_transit_days > 0:
        impute_idx = hist_mask & df["n_total"].isna()
        df.loc[impute_idx, "is_transit_imputed"] = True
        for col in VESSEL_COUNT_COLS + CAPACITY_COLS:
            df.loc[hist_mask, col] = (
                df.loc[hist_mask, col].interpolate(method="linear", limit_direction="both").round()
            )

    # Flag AIS batch-reprocessing glitches (> physical lock throughput cap)
    df["is_ais_artifact"] = False
    artifact_mask = hist_mask & (df["n_total"] > PHYSICAL_MAX_DAILY_TRANSITS)
    df.loc[artifact_mask, "is_ais_artifact"] = True
    artifact_dates = df.loc[artifact_mask, "date"].dt.strftime("%Y-%m-%d").tolist()

    # Build clean transit & vessel series (preserving raw n_total for full transparency)
    for col in VESSEL_COUNT_COLS + CAPACITY_COLS:
        clean_col = f"{col}_clean"
        s = df[col].copy()
        s.loc[artifact_mask] = np.nan
        # Linearly interpolate across short artifact windows strictly inside observed history
        s.loc[hist_mask] = s.loc[hist_mask].interpolate(method="linear", limit_direction="both")
        df[clean_col] = s

    # Derived operational & hydrological features
    df["avg_dwt_per_ship"] = np.where(df["n_total_clean"] > 0, df["capacity_clean"] / df["n_total_clean"], np.nan)
    df["tanker_share"] = np.where(df["n_total_clean"] > 0, df["n_tanker_clean"] / df["n_total_clean"], np.nan)
    df["container_share"] = np.where(df["n_total_clean"] > 0, df["n_container_clean"] / df["n_total_clean"], np.nan)
    df["dry_bulk_share"] = np.where(df["n_total_clean"] > 0, df["n_dry_bulk_clean"] / df["n_total_clean"], np.nan)
    df["net_water_balance_mm"] = df["precipitation_sum"] - df["et0_fao_evapotranspiration"]

    df_hist = df.loc[hist_mask].copy().reset_index(drop=True)
    df_full = df.copy().reset_index(drop=True)

    quality_report = {
        "historical_start": min_date.strftime("%Y-%m-%d"),
        "historical_end": max_pw_date.strftime("%Y-%m-%d"),
        "weather_forecast_end": max_wx_date.strftime("%Y-%m-%d"),
        "observed_days": int(len(df_hist)),
        "missing_transit_days_imputed": missing_transit_days,
        "cargo_identity_mismatches": cargo_check_mismatch,
        "total_identity_mismatches": total_check_mismatch,
        "ais_artifact_threshold": PHYSICAL_MAX_DAILY_TRANSITS,
        "ais_artifact_days_count": int(artifact_mask.sum()),
        "ais_artifact_dates": artifact_dates,
        "roro_days_with_zero_capacity_recorded": roro_zero_cap_days,
        "roro_total_active_days": roro_nonzero_days,
        "raw_n_total_summary": {
            "mean": round(float(df_hist["n_total"].mean()), 2),
            "std": round(float(df_hist["n_total"].std()), 2),
            "min": int(df_hist["n_total"].min()),
            "median": float(df_hist["n_total"].median()),
            "max": int(df_hist["n_total"].max()),
        },
        "clean_n_total_summary": {
            "mean": round(float(df_hist["n_total_clean"].mean()), 2),
            "std": round(float(df_hist["n_total_clean"].std()), 2),
            "min": round(float(df_hist["n_total_clean"].min()), 1),
            "median": round(float(df_hist["n_total_clean"].median()), 1),
            "max": round(float(df_hist["n_total_clean"].max()), 1),
        },
    }

    PROCESSED_DIR.mkdir(parents=True, exist_ok=True)
    df_hist.to_csv(PROCESSED_DIR / "canal_daily_clean.csv", index=False)
    df_full.to_csv(PROCESSED_DIR / "canal_daily_with_weather_horizon.csv", index=False)
    with open(PROCESSED_DIR / "data_quality_report.json", "w", encoding="utf-8") as f:
        json.dump(quality_report, f, indent=2)

    return df_hist, df_full, quality_report


if __name__ == "__main__":
    _, _, report = clean_and_merge()
    print(json.dumps(report, indent=2))
