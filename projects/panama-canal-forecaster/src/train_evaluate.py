"""
Train and evaluate simple, transparent Panama Canal forecasting models
using Data Science 101 building blocks:

1. Single chronological Train / Test split:
   - Train: 2019 to 2023 (past history)
   - Test:  2024 to present (unseen future years, including the 2024 drought & recovery)
2. Four classic models compared side by side:
   - Baseline: 7-Day Moving Avg
   - Decision Tree
   - Random Forest
   - Linear Regression (selected production model)
3. Simple forecast range: Prediction +/- 1.5 * standard deviation of past errors.
4. Basic-statistics bottleneck alert: 14-day average vs. healthy 2019 to 2022
   mean and standard deviation (plain Z-score, no black-box detector).
5. Live 14-day forecast using Linear Regression and Open-Meteo Gatun weather.
"""

from __future__ import annotations

import json
import warnings
from pathlib import Path
from typing import Any

import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_absolute_percentage_error, root_mean_squared_error
from sklearn.tree import DecisionTreeRegressor

from features import (
    FEATURE_COLS,
    add_weather_and_calendar_features,
    build_feature_table,
    build_single_step_features,
)

PROJECT_ROOT = Path(__file__).resolve().parents[1]
PROCESSED_DIR = PROJECT_ROOT / "data" / "processed"
OUTPUTS_DIR = PROJECT_ROOT / "outputs"

TARGET_COL = "n_total_clean"
SPLIT_DATE = "2024-01-01"
ERROR_BAND_MULTIPLIER = 1.5  # +/- 1.5 standard deviations (~80% expected range)
FORECAST_HORIZON_DAYS = 14


def compute_metrics(y_true: np.ndarray, y_pred: np.ndarray) -> dict[str, float]:
    """Compute standard regression error metrics (MAE, RMSE, MAPE)."""
    return {
        "mae": round(float(mean_absolute_error(y_true, y_pred)), 3),
        "rmse": round(float(root_mean_squared_error(y_true, y_pred)), 3),
        "mape_pct": round(float(mean_absolute_percentage_error(y_true, y_pred) * 100.0), 2),
    }


def run_train_test_evaluation(df_feat: pd.DataFrame) -> tuple[dict[str, Any], pd.DataFrame, pd.DataFrame]:
    """
    Compare 4 classic models using a clean chronological Train / Test split:
    Train on 2019 to 2023, Test on 2024 to present (never shuffling dates).
    """
    valid = df_feat.dropna(subset=FEATURE_COLS + [TARGET_COL]).copy()
    # Keep the 9 impossible satellite error days out of model training and scoring
    valid = valid[~valid["is_ais_artifact"]].reset_index(drop=True)

    train_df = valid[valid["date"] < SPLIT_DATE].reset_index(drop=True)
    test_df = valid[valid["date"] >= SPLIT_DATE].reset_index(drop=True)

    X_train, y_train = train_df[FEATURE_COLS], train_df[TARGET_COL].to_numpy()
    X_test, y_test = test_df[FEATURE_COLS], test_df[TARGET_COL].to_numpy()

    test_pred_df = pd.DataFrame(
        {
            "date": test_df["date"].values,
            "actual": y_test,
            "Baseline: 7-Day Moving Avg": test_df["avg_ships_7d"].to_numpy(),
        }
    )

    models = {
        "Decision Tree": DecisionTreeRegressor(max_depth=5, min_samples_leaf=20, random_state=42),
        "Random Forest": RandomForestRegressor(
            n_estimators=100,
            max_depth=8,
            min_samples_leaf=10,
            random_state=42,
            n_jobs=-1,
        ),
        "Linear Regression": LinearRegression(),
    }

    with warnings.catch_warnings():
        warnings.simplefilter("ignore", RuntimeWarning)

        fitted_models: dict[str, Any] = {}
        for name, model in models.items():
            model.fit(X_train, y_train)
            test_pred_df[name] = model.predict(X_test)
            fitted_models[name] = model

        # Simple expected range built strictly from training errors (zero test leakage)
        lr_model = fitted_models["Linear Regression"]
        train_errors = y_train - lr_model.predict(X_train)
        train_error_std = float(np.std(train_errors, ddof=1))
        margin = round(ERROR_BAND_MULTIPLIER * train_error_std, 2)

        lr_test_pred = test_pred_df["Linear Regression"].to_numpy()
        test_pred_df["band_low"] = lr_test_pred - margin
        test_pred_df["band_high"] = lr_test_pred + margin

    model_names = [
        "Baseline: 7-Day Moving Avg",
        "Decision Tree",
        "Random Forest",
        "Linear Regression",
    ]
    comparison: list[dict[str, Any]] = []
    for name in model_names:
        daily_m = compute_metrics(y_test, test_pred_df[name].to_numpy())
        act_7d = pd.Series(y_test).rolling(7).mean().dropna().to_numpy()
        pred_7d = pd.Series(test_pred_df[name]).rolling(7).mean().dropna().to_numpy()
        weekly_m = compute_metrics(act_7d, pred_7d)
        comparison.append(
            {
                "model": name,
                "daily_mae": daily_m["mae"],
                "daily_rmse": daily_m["rmse"],
                "daily_mape_pct": daily_m["mape_pct"],
                "weekly_avg_mae": weekly_m["mae"],
                "weekly_avg_rmse": weekly_m["rmse"],
            }
        )

    band_hit_rate = round(
        float(np.mean((y_test >= test_pred_df["band_low"]) & (y_test <= test_pred_df["band_high"])) * 100.0),
        1,
    )

    weights_df = pd.DataFrame(
        {
            "feature": FEATURE_COLS,
            "linear_coefficient": np.round(lr_model.coef_, 5),
        }
    )

    summary = {
        "validation_strategy": "Chronological Train / Test split (Train: 2019 to 2023, Test: 2024 to present)",
        "split_date": SPLIT_DATE,
        "train_days": int(len(train_df)),
        "test_days": int(len(test_df)),
        "train_start": train_df["date"].min().strftime("%Y-%m-%d"),
        "train_end": train_df["date"].max().strftime("%Y-%m-%d"),
        "test_start": test_df["date"].min().strftime("%Y-%m-%d"),
        "test_end": test_df["date"].max().strftime("%Y-%m-%d"),
        "model_comparison": comparison,
        "error_band": {
            "method": "Prediction +/- 1.5 standard deviations of training errors",
            "train_error_std_ships": round(train_error_std, 2),
            "margin_ships": margin,
            "test_hit_rate_pct": band_hit_rate,
            "avg_band_width_ships": round(margin * 2.0, 2),
        },
    }
    return summary, test_pred_df, weights_df


def detect_bottlenecks_simple(df_hist: pd.DataFrame) -> tuple[pd.DataFrame, dict[str, Any]]:
    """
    Basic-statistics Canal alert monitor using only Mean and Standard Deviation (Z-score).

    Baseline: healthy pre-drought years (2019 to 2022) 14-day average ship crossings.
      - Normal:           z > -1.8  (within normal variation)
      - Below Average:   -3.0 < z <= -1.8
      - Bottleneck Alert: z <= -3.0 (more than 3 standard deviations below normal)
    """
    out = add_weather_and_calendar_features(df_hist)
    out["transits_14d"] = out["n_total_clean"].rolling(14, min_periods=7).mean()

    healthy = out[out["date"] < "2023-01-01"]["transits_14d"].dropna()
    normal_mean = float(healthy.mean())
    normal_std = float(healthy.std())

    out["traffic_zscore"] = (out["transits_14d"] - normal_mean) / normal_std
    out["pct_vs_normal"] = ((out["transits_14d"] - normal_mean) / normal_mean) * 100.0

    below_avg_ships = round(normal_mean - 1.8 * normal_std, 1)
    alert_ships = round(normal_mean - 3.0 * normal_std, 1)

    def classify_status(z: float) -> str:
        if pd.isna(z):
            return "Normal"
        if z <= -3.0:
            return "Bottleneck Alert"
        if z <= -1.8:
            return "Below Average"
        return "Normal"

    out["stress_status"] = out["traffic_zscore"].apply(classify_status)

    drought_window = out[(out["date"] >= "2023-11-01") & (out["date"] <= "2024-05-31")]
    drought_alert_pct = round(float((drought_window["stress_status"] == "Bottleneck Alert").mean() * 100.0), 1)
    recent_2526 = out[out["date"] >= "2025-01-01"]
    false_red_2526 = int((recent_2526["stress_status"] == "Bottleneck Alert").sum())
    status_counts = {k: int(v) for k, v in out["stress_status"].value_counts().items()}
    latest = out.iloc[-1]

    alert_summary = {
        "method": "14-day average vs. healthy 2019 to 2022 mean and standard deviation (Z-score)",
        "normal_baseline_mean_ships": round(normal_mean, 2),
        "normal_baseline_std_ships": round(normal_std, 2),
        "below_average_threshold_ships": below_avg_ships,
        "bottleneck_alert_threshold_ships": alert_ships,
        "status_day_counts": status_counts,
        "drought_crisis_window_alert_rate_pct": drought_alert_pct,
        "red_alerts_2025_2026": false_red_2526,
        "latest_date": latest["date"].strftime("%Y-%m-%d"),
        "latest_14d_avg_ships": round(float(latest["transits_14d"]), 1),
        "latest_pct_vs_normal": round(float(latest["pct_vs_normal"]), 1),
        "latest_traffic_zscore": round(float(latest["traffic_zscore"]), 2),
        "latest_status": str(latest["stress_status"]),
    }
    return out, alert_summary


def generate_live_forecast(
    df_hist: pd.DataFrame,
    df_full: pd.DataFrame,
    test_pred_df: pd.DataFrame,
    horizon_days: int = FORECAST_HORIZON_DAYS,
) -> tuple[pd.DataFrame, dict[str, Any]]:
    """
    Refit Linear Regression on the complete clean history and generate a 14-day
    live forecast using Open-Meteo's Gatun Lake weather forecast.
    """
    df_feat_hist = build_feature_table(df_hist, target_col=TARGET_COL)
    train_valid = df_feat_hist.dropna(subset=FEATURE_COLS + [TARGET_COL]).copy()
    train_valid = train_valid[~train_valid["is_ais_artifact"]].reset_index(drop=True)

    X_all = train_valid[FEATURE_COLS]
    y_all = train_valid[TARGET_COL].to_numpy()

    with warnings.catch_warnings():
        warnings.simplefilter("ignore", RuntimeWarning)

        final_model = LinearRegression().fit(X_all, y_all)
        all_errors = y_all - final_model.predict(X_all)
        live_margin = round(ERROR_BAND_MULTIPLIER * float(np.std(all_errors, ddof=1)), 2)

        df_full_wx = add_weather_and_calendar_features(df_full)
        last_obs_date = pd.to_datetime(df_hist["date"]).max()
        future_wx = df_full_wx[df_full_wx["date"] > last_obs_date].head(horizon_days).reset_index(drop=True)

        history_series = df_hist[TARGET_COL].astype(float).tolist()
        records: list[dict[str, Any]] = []

        for step_idx, row in future_wx.iterrows():
            feat_dict = build_single_step_features(history_series, row)
            X_step = pd.DataFrame([feat_dict])[FEATURE_COLS]

            pred = float(np.clip(final_model.predict(X_step)[0], 12.0, 44.0))
            low = float(np.clip(pred - live_margin, 10.0, pred - 1.5))
            high = float(np.clip(pred + live_margin, pred + 1.5, 46.0))

            records.append(
                {
                    "date": pd.to_datetime(row["date"]).strftime("%Y-%m-%d"),
                    "horizon_day": step_idx + 1,
                    "predicted_ships": round(pred, 1),
                    "p10_low": round(low, 1),
                    "p90_high": round(high, 1),
                    "forecast_rain_mm": round(float(row["precipitation_sum"]), 1),
                    "forecast_temp_c": round(float(row["temperature_2m_mean"]), 1),
                }
            )
            # Feed today's forecast back into history to predict the next day
            history_series.append(pred)

    forecast_df = pd.DataFrame(records)
    lr_test_m = compute_metrics(test_pred_df["actual"].to_numpy(), test_pred_df["Linear Regression"].to_numpy())
    act_7 = pd.Series(test_pred_df["actual"]).rolling(7).mean().dropna().to_numpy()
    pred_7 = pd.Series(test_pred_df["Linear Regression"]).rolling(7).mean().dropna().to_numpy()
    lr_7d = compute_metrics(act_7, pred_7)

    model_info = {
        "selected_production_model": "Linear Regression",
        "test_daily_mae": lr_test_m["mae"],
        "test_daily_rmse": lr_test_m["rmse"],
        "test_daily_mape_pct": lr_test_m["mape_pct"],
        "test_weekly_avg_mae": lr_7d["mae"],
        "live_error_margin_ships": live_margin,
        "horizon_days": int(len(forecast_df)),
    }
    return forecast_df, model_info


def main() -> dict[str, Any]:
    OUTPUTS_DIR.mkdir(parents=True, exist_ok=True)
    df_hist = pd.read_csv(PROCESSED_DIR / "canal_daily_clean.csv", parse_dates=["date"])
    df_full = pd.read_csv(PROCESSED_DIR / "canal_daily_with_weather_horizon.csv", parse_dates=["date"])

    df_feat = build_feature_table(df_hist, target_col=TARGET_COL)

    print("Running chronological Train / Test split (Train: 2019 to 2023, Test: 2024 to present)...")
    summary, test_pred_df, weights_df = run_train_test_evaluation(df_feat)

    print("Running basic-statistics bottleneck monitor (14-day average Z-score)...")
    df_stress, alert_summary = detect_bottlenecks_simple(df_hist)
    summary["bottleneck_monitor"] = alert_summary

    print("Fitting Linear Regression on full history for live 14-day forecast...")
    forecast_df, prod_info = generate_live_forecast(df_hist, df_full, test_pred_df)
    summary["production_model"] = prod_info

    test_pred_df.to_csv(OUTPUTS_DIR / "test_predictions.csv", index=False)
    weights_df.to_csv(OUTPUTS_DIR / "linear_model_weights.csv", index=False)
    df_stress.to_csv(OUTPUTS_DIR / "canal_stress_history.csv", index=False)
    forecast_df.to_csv(OUTPUTS_DIR / "live_forecast_14d.csv", index=False)

    with open(OUTPUTS_DIR / "metrics_summary.json", "w", encoding="utf-8") as f:
        json.dump(summary, f, indent=2)

    print("\n=== TEST SET COMPARISON (2024 TO PRESENT) ===")
    print(pd.DataFrame(summary["model_comparison"]).to_string(index=False))
    print("\nError Band:", summary["error_band"])
    print("Bottleneck Monitor:", summary["bottleneck_monitor"])
    print("\n=== LINEAR REGRESSION WEIGHTS ===")
    print(weights_df.to_string(index=False))
    print("\n=== LIVE 14-DAY FORECAST (LINEAR REGRESSION) ===")
    print(forecast_df.to_string(index=False))

    return summary


if __name__ == "__main__":
    main()
