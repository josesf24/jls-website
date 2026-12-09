"""
Simple, leak-free features for Panama Canal transit forecasting.

We use only 7 clear inputs that rely strictly on past ship counts,
Gatun Lake rainfall, and the calendar (zero future data leakage).
"""

from __future__ import annotations

import numpy as np
import pandas as pd

FEATURE_COLS = [
    # Past ship counts (strictly shifted by at least 1 day)
    "ships_yesterday",
    "avg_ships_7d",
    "avg_ships_30d",
    # Gatun Lake rainfall (mm)
    "rain_30d_mm",
    "rain_270d_mm",
    # Simple calendar signals
    "day_of_week",
    "is_dry_season",
]


def add_weather_and_calendar_features(df: pd.DataFrame) -> pd.DataFrame:
    """Add calendar fields and cumulative Gatun Lake rainfall (30 days and 9 months)."""
    out = df.copy()
    out["date"] = pd.to_datetime(out["date"])
    out = out.sort_values("date").reset_index(drop=True)

    # 0 = Monday ... 6 = Sunday; Panama dry season is January to April
    out["day_of_week"] = out["date"].dt.dayofweek.astype(float)
    out["is_dry_season"] = out["date"].dt.month.isin([1, 2, 3, 4]).astype(float)

    rain = out["precipitation_sum"].fillna(0.0)
    out["rain_30d_mm"] = rain.rolling(30, min_periods=15).sum()
    out["rain_270d_mm"] = rain.rolling(270, min_periods=120).sum()
    return out


def add_traffic_lag_features(df: pd.DataFrame, target_col: str = "n_total_clean") -> pd.DataFrame:
    """Add past-only ship count averages (shifted by 1 day so today is never leaked)."""
    out = df.copy()
    yesterday = out[target_col].shift(1)

    out["ships_yesterday"] = yesterday
    out["avg_ships_7d"] = yesterday.rolling(7, min_periods=3).mean()
    out["avg_ships_30d"] = yesterday.rolling(30, min_periods=14).mean()
    return out


def build_feature_table(df: pd.DataFrame, target_col: str = "n_total_clean") -> pd.DataFrame:
    """Build the complete 7-feature table for training and testing."""
    out = add_weather_and_calendar_features(df)
    out = add_traffic_lag_features(out, target_col=target_col)
    return out


def build_single_step_features(
    history_series: list[float],
    weather_row: pd.Series,
) -> dict[str, float]:
    """
    Build the exact 7 features for one future day during the 14-day forecast,
    using the ship history so far and that future day's weather and calendar row.
    """
    arr = np.asarray(history_series, dtype=float)
    return {
        "ships_yesterday": float(arr[-1]),
        "avg_ships_7d": float(np.mean(arr[-7:])),
        "avg_ships_30d": float(np.mean(arr[-30:])),
        "rain_30d_mm": float(weather_row["rain_30d_mm"]),
        "rain_270d_mm": float(weather_row["rain_270d_mm"]),
        "day_of_week": float(weather_row["day_of_week"]),
        "is_dry_season": float(weather_row["is_dry_season"]),
    }
