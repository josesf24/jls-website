"""
Leakage-free feature engineering for Panama Canal transit forecasting
and watershed drought/bottleneck detection.

All traffic lags and rolling statistics strictly use past values (shift >= 1),
while hydrological features capture multi-month Gatun Lake accumulation.
"""

from __future__ import annotations

import numpy as np
import pandas as pd

FEATURE_COLS = [
    # Calendar & Panama wet/dry seasonality
    "dow_sin",
    "dow_cos",
    "doy_sin",
    "doy_cos",
    "is_dry_season",
    "is_tuesday",
    # Past transit lags (leakage-free: strictly <= t-1)
    "lag_1",
    "lag_2",
    "lag_3",
    "lag_7",
    "lag_14",
    "lag_28",
    # Rolling traffic level, volatility, and short-vs-medium momentum
    "roll_mean_7",
    "roll_mean_14",
    "roll_mean_30",
    "roll_mean_60",
    "roll_std_14",
    "ewm_mean_7",
    "ewm_mean_21",
    "momentum_7_vs_30",
    "momentum_14_vs_60",
    # Gatun Lake hydrological & weather signals (known for past + forecast horizon)
    "rain_30d",
    "rain_90d",
    "rain_180d",
    "rain_270d",
    "water_bal_90d",
    "water_bal_180d",
    "water_bal_270d",
    "temp_mean_30d",
    "dry_days_30d",
]


def add_weather_and_calendar_features(df: pd.DataFrame) -> pd.DataFrame:
    """Compute calendar and Gatun watershed features (valid across past + future horizon)."""
    out = df.copy()
    out["date"] = pd.to_datetime(out["date"])
    out = out.sort_values("date").reset_index(drop=True)

    dow = out["date"].dt.dayofweek
    doy = out["date"].dt.dayofyear
    month = out["date"].dt.month

    out["dow_sin"] = np.sin(2 * np.pi * dow / 7.0)
    out["dow_cos"] = np.cos(2 * np.pi * dow / 7.0)
    out["doy_sin"] = np.sin(2 * np.pi * doy / 365.25)
    out["doy_cos"] = np.cos(2 * np.pi * doy / 365.25)
    # Panama dry season runs roughly Jan-Apr
    out["is_dry_season"] = month.isin([1, 2, 3, 4]).astype(float)
    out["is_tuesday"] = (dow == 1).astype(float)

    # Multi-month Gatun watershed hydrology (min_periods allows clean warm-up)
    precip = out["precipitation_sum"].fillna(0.0)
    water_bal = out["net_water_balance_mm"].fillna(0.0)
    temp = out["temperature_2m_mean"].ffill().bfill()

    out["rain_30d"] = precip.rolling(30, min_periods=15).sum()
    out["rain_90d"] = precip.rolling(90, min_periods=45).sum()
    out["rain_180d"] = precip.rolling(180, min_periods=90).sum()
    out["rain_270d"] = precip.rolling(270, min_periods=120).sum()

    out["water_bal_90d"] = water_bal.rolling(90, min_periods=45).sum()
    out["water_bal_180d"] = water_bal.rolling(180, min_periods=90).sum()
    out["water_bal_270d"] = water_bal.rolling(270, min_periods=120).sum()

    out["temp_mean_30d"] = temp.rolling(30, min_periods=10).mean()
    out["dry_days_30d"] = (precip < 1.0).astype(float).rolling(30, min_periods=10).sum()
    return out


def add_traffic_lag_features(df: pd.DataFrame, target_col: str = "n_total_clean") -> pd.DataFrame:
    """Compute strictly leakage-free traffic lag and rolling features (shifted >= 1 day)."""
    out = df.copy()
    s = out[target_col]
    s_prev = s.shift(1)

    for lag in [1, 2, 3, 7, 14, 28]:
        out[f"lag_{lag}"] = s.shift(lag)

    out["roll_mean_7"] = s_prev.rolling(7, min_periods=3).mean()
    out["roll_mean_14"] = s_prev.rolling(14, min_periods=7).mean()
    out["roll_mean_30"] = s_prev.rolling(30, min_periods=14).mean()
    out["roll_mean_60"] = s_prev.rolling(60, min_periods=28).mean()
    out["roll_std_14"] = s_prev.rolling(14, min_periods=7).std()

    out["ewm_mean_7"] = s_prev.ewm(span=7, adjust=False).mean()
    out["ewm_mean_21"] = s_prev.ewm(span=21, adjust=False).mean()

    out["momentum_7_vs_30"] = out["roll_mean_7"] - out["roll_mean_30"]
    out["momentum_14_vs_60"] = out["roll_mean_14"] - out["roll_mean_60"]
    return out


def build_feature_table(df: pd.DataFrame, target_col: str = "n_total_clean") -> pd.DataFrame:
    """Full feature engineering pipeline for historical training & evaluation."""
    out = add_weather_and_calendar_features(df)
    out = add_traffic_lag_features(out, target_col=target_col)
    return out


def build_single_step_features(
    history_series: list[float],
    weather_row: pd.Series,
) -> dict[str, float]:
    """
    Build the exact FEATURE_COLS vector for a single future forecast date
    using the recursively extended history_series (past observed + predicted days)
    and that date's precomputed weather & calendar row.
    """
    arr = np.asarray(history_series, dtype=float)
    n = len(arr)

    def get_lag(k: int) -> float:
        return float(arr[-k]) if n >= k else float(arr[0])

    def roll_mean(w: int) -> float:
        return float(np.mean(arr[-w:]))

    def roll_std(w: int) -> float:
        window = arr[-w:]
        return float(np.std(window, ddof=1)) if len(window) > 1 else 0.0

    def ewm_last(span: int) -> float:
        return float(pd.Series(arr[-120:]).ewm(span=span, adjust=False).mean().iloc[-1])

    rm7 = roll_mean(7)
    rm14 = roll_mean(14)
    rm30 = roll_mean(30)
    rm60 = roll_mean(60)

    feat = {
        "dow_sin": float(weather_row["dow_sin"]),
        "dow_cos": float(weather_row["dow_cos"]),
        "doy_sin": float(weather_row["doy_sin"]),
        "doy_cos": float(weather_row["doy_cos"]),
        "is_dry_season": float(weather_row["is_dry_season"]),
        "is_tuesday": float(weather_row["is_tuesday"]),
        "lag_1": get_lag(1),
        "lag_2": get_lag(2),
        "lag_3": get_lag(3),
        "lag_7": get_lag(7),
        "lag_14": get_lag(14),
        "lag_28": get_lag(28),
        "roll_mean_7": rm7,
        "roll_mean_14": rm14,
        "roll_mean_30": rm30,
        "roll_mean_60": rm60,
        "roll_std_14": roll_std(14),
        "ewm_mean_7": ewm_last(7),
        "ewm_mean_21": ewm_last(21),
        "momentum_7_vs_30": rm7 - rm30,
        "momentum_14_vs_60": rm14 - rm60,
        "rain_30d": float(weather_row["rain_30d"]),
        "rain_90d": float(weather_row["rain_90d"]),
        "rain_180d": float(weather_row["rain_180d"]),
        "rain_270d": float(weather_row["rain_270d"]),
        "water_bal_90d": float(weather_row["water_bal_90d"]),
        "water_bal_180d": float(weather_row["water_bal_180d"]),
        "water_bal_270d": float(weather_row["water_bal_270d"]),
        "temp_mean_30d": float(weather_row["temp_mean_30d"]),
        "dry_days_30d": float(weather_row["dry_days_30d"]),
    }
    return feat
