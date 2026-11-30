"""
Train, backtest, and evaluate Panama Canal transit forecasting models,
conformalized quantile prediction intervals, bottleneck anomaly detection,
and live 14-day forecasting.

Key ML design choices:
- Strict 5-fold expanding-window walk-forward CV (2022–2026, zero leakage).
- Tree models predict the detrended residual (y - roll_mean_14) and add back
  roll_mean_14 so they extrapolate cleanly into unprecedented drought regimes
  (like Jan 2024's 15-ship lows) where raw trees hit leaf-value floors.
- Conformalized 80% prediction intervals calibrate empirical coverage to ~80%.
"""

from __future__ import annotations

import json
import warnings
from pathlib import Path
from typing import Any

import numpy as np
import pandas as pd
from sklearn.base import BaseEstimator, RegressorMixin, clone
from sklearn.ensemble import HistGradientBoostingRegressor, IsolationForest, RandomForestRegressor
from sklearn.inspection import permutation_importance
from sklearn.linear_model import Ridge
from sklearn.metrics import mean_absolute_error, mean_absolute_percentage_error, root_mean_squared_error
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

from features import FEATURE_COLS, add_weather_and_calendar_features, build_feature_table, build_single_step_features

PROJECT_ROOT = Path(__file__).resolve().parents[1]
PROCESSED_DIR = PROJECT_ROOT / "data" / "processed"
OUTPUTS_DIR = PROJECT_ROOT / "outputs"

TARGET_COL = "n_total_clean"
ANCHOR_COL = "roll_mean_14"
FORECAST_HORIZON_DAYS = 14


class ResidualAnchorRegressor(BaseEstimator, RegressorMixin):
    """Wraps any regressor to predict (y - anchor) and reconstruct (anchor + y_hat_resid)."""

    def __init__(self, base_estimator: Any, anchor_col: str = ANCHOR_COL) -> None:
        self.base_estimator = base_estimator
        self.anchor_col = anchor_col

    def fit(self, X: pd.DataFrame, y: np.ndarray) -> "ResidualAnchorRegressor":
        self.estimator_ = clone(self.base_estimator)
        anchor = X[self.anchor_col].to_numpy(dtype=float)
        y_resid = np.asarray(y, dtype=float) - anchor
        self.estimator_.fit(X, y_resid)
        return self

    def predict(self, X: pd.DataFrame) -> np.ndarray:
        anchor = X[self.anchor_col].to_numpy(dtype=float)
        return anchor + self.estimator_.predict(X)


def compute_metrics(y_true: np.ndarray, y_pred: np.ndarray) -> dict[str, float]:
    return {
        "mae": round(float(mean_absolute_error(y_true, y_pred)), 3),
        "rmse": round(float(root_mean_squared_error(y_true, y_pred)), 3),
        "mape_pct": round(float(mean_absolute_percentage_error(y_true, y_pred) * 100.0), 2),
    }


def make_models() -> dict[str, Any]:
    return {
        "Ridge Regression": Pipeline(
            [
                ("scaler", StandardScaler()),
                ("model", Ridge(alpha=60.0, solver="cholesky")),
            ]
        ),
        "Random Forest (Residual)": ResidualAnchorRegressor(
            RandomForestRegressor(
                n_estimators=220,
                max_depth=8,
                min_samples_leaf=15,
                random_state=42,
                n_jobs=-1,
            )
        ),
        "HistGradientBoosting (Residual)": ResidualAnchorRegressor(
            HistGradientBoostingRegressor(
                learning_rate=0.03,
                max_iter=180,
                max_depth=4,
                min_samples_leaf=25,
                l2_regularization=5.0,
                random_state=42,
            )
        ),
    }


def make_quantile_models() -> dict[str, ResidualAnchorRegressor]:
    common = dict(
        learning_rate=0.03,
        max_iter=160,
        max_depth=4,
        min_samples_leaf=30,
        l2_regularization=5.0,
        random_state=42,
    )
    return {
        "p10": ResidualAnchorRegressor(HistGradientBoostingRegressor(loss="quantile", quantile=0.10, **common)),
        "p50": ResidualAnchorRegressor(HistGradientBoostingRegressor(loss="quantile", quantile=0.50, **common)),
        "p90": ResidualAnchorRegressor(HistGradientBoostingRegressor(loss="quantile", quantile=0.90, **common)),
    }


def calibrate_conformal_margin(
    y_cal: np.ndarray, q_low_cal: np.ndarray, q_high_cal: np.ndarray, alpha: float = 0.20
) -> float:
    """Split-conformalized quantile regression (CQR) adjustment for exact (1 - alpha) coverage."""
    scores = np.maximum(q_low_cal - y_cal, y_cal - q_high_cal)
    n = len(scores)
    q_level = min(np.ceil((1.0 - alpha) * (n + 1)) / n, 1.0)
    return float(np.quantile(scores, q_level))


def run_walk_forward_backtest(df_feat: pd.DataFrame) -> tuple[dict[str, Any], pd.DataFrame, pd.DataFrame]:
    """
    5-fold expanding-window walk-forward CV across 2022–2026 (including the
    2023–2024 El Niño drought), benchmarking baselines vs ML models + CQR coverage.
    """
    valid = df_feat.dropna(subset=FEATURE_COLS + [TARGET_COL]).copy().reset_index(drop=True)
    valid = valid[~valid["is_ais_artifact"]].copy().reset_index(drop=True)

    fold_cutoffs = [
        ("2022-01-01", "2023-01-01", "2022 (Pre-Drought)"),
        ("2023-01-01", "2024-01-01", "2023 (Drought Onset)"),
        ("2024-01-01", "2025-01-01", "2024 (Crisis & Recovery)"),
        ("2025-01-01", "2026-01-01", "2025 (Post-Recovery)"),
        ("2026-01-01", "2027-01-01", "2026 (Current Year)"),
    ]

    oof_rows: list[pd.DataFrame] = []
    fold_metrics: list[dict[str, Any]] = []

    with warnings.catch_warnings():
        warnings.simplefilter("ignore", RuntimeWarning)

        for start_str, end_str, label in fold_cutoffs:
            train_df = valid[valid["date"] < start_str]
            test_df = valid[(valid["date"] >= start_str) & (valid["date"] < end_str)]
            if len(train_df) < 300 or len(test_df) < 30:
                continue

            X_train, y_train = train_df[FEATURE_COLS], train_df[TARGET_COL].to_numpy()
            X_test, y_test = test_df[FEATURE_COLS], test_df[TARGET_COL].to_numpy()

            fold_pred_df = pd.DataFrame(
                {
                    "date": test_df["date"].values,
                    "fold": label,
                    "actual": y_test,
                    "Baseline: Naive (t-1)": test_df["lag_1"].to_numpy(),
                    "Baseline: 7-Day Moving Avg": test_df["roll_mean_7"].to_numpy(),
                    "Baseline: 30-Day Moving Avg": test_df["roll_mean_30"].to_numpy(),
                }
            )

            models = make_models()
            for name, model in models.items():
                model.fit(X_train, y_train)
                fold_pred_df[name] = model.predict(X_test)

            fold_pred_df["Ensemble: Ridge + HistGBM"] = (
                0.55 * fold_pred_df["Ridge Regression"] + 0.45 * fold_pred_df["HistGradientBoosting (Residual)"]
            )

            # Conformalized Quantile Regression (last 20% of train_df as strict chronological calibration set)
            cal_size = max(int(len(train_df) * 0.20), 90)
            tr_sub = train_df.iloc[:-cal_size]
            cal_sub = train_df.iloc[-cal_size:]

            q_models = make_quantile_models()
            for qm in q_models.values():
                qm.fit(tr_sub[FEATURE_COLS], tr_sub[TARGET_COL].to_numpy())

            q10_cal = q_models["p10"].predict(cal_sub[FEATURE_COLS])
            q90_cal = q_models["p90"].predict(cal_sub[FEATURE_COLS])
            cqr_margin = calibrate_conformal_margin(cal_sub[TARGET_COL].to_numpy(), q10_cal, q90_cal, alpha=0.20)

            q10_test = q_models["p10"].predict(X_test) - cqr_margin
            q50_test = q_models["p50"].predict(X_test)
            q90_test = q_models["p90"].predict(X_test) + cqr_margin

            fold_pred_df["q_p10"] = np.minimum(q10_test, q50_test - 0.5)
            fold_pred_df["q_p50"] = q50_test
            fold_pred_df["q_p90"] = np.maximum(q90_test, q50_test + 0.5)

            oof_rows.append(fold_pred_df)

            fold_summary: dict[str, Any] = {"fold": label, "n_test": int(len(test_df))}
            for col in [
                "Baseline: Naive (t-1)",
                "Baseline: 7-Day Moving Avg",
                "Baseline: 30-Day Moving Avg",
                "Ridge Regression",
                "Random Forest (Residual)",
                "HistGradientBoosting (Residual)",
                "Ensemble: Ridge + HistGBM",
            ]:
                fold_summary[col] = compute_metrics(y_test, fold_pred_df[col].to_numpy())
            coverage = float(
                np.mean((y_test >= fold_pred_df["q_p10"].to_numpy()) & (y_test <= fold_pred_df["q_p90"].to_numpy()))
                * 100.0
            )
            fold_summary["pi80_coverage_pct"] = round(coverage, 1)
            fold_metrics.append(fold_summary)

        oof_df = pd.concat(oof_rows, ignore_index=True)

        model_names = [
            "Baseline: Naive (t-1)",
            "Baseline: 7-Day Moving Avg",
            "Baseline: 30-Day Moving Avg",
            "Ridge Regression",
            "Random Forest (Residual)",
            "HistGradientBoosting (Residual)",
            "Ensemble: Ridge + HistGBM",
        ]
        overall_comparison: list[dict[str, Any]] = []
        for name in model_names:
            m = compute_metrics(oof_df["actual"].to_numpy(), oof_df[name].to_numpy())
            act_7 = pd.Series(oof_df["actual"]).rolling(7).mean().dropna().to_numpy()
            pred_7 = pd.Series(oof_df[name]).rolling(7).mean().dropna().to_numpy()
            m_7d = compute_metrics(act_7, pred_7)
            overall_comparison.append(
                {
                    "model": name,
                    "daily_mae": m["mae"],
                    "daily_rmse": m["rmse"],
                    "daily_mape_pct": m["mape_pct"],
                    "weekly_avg_mae": m_7d["mae"],
                    "weekly_avg_rmse": m_7d["rmse"],
                }
            )

        overall_pi80_coverage = round(
            float(
                np.mean((oof_df["actual"] >= oof_df["q_p10"]) & (oof_df["actual"] <= oof_df["q_p90"])) * 100.0
            ),
            1,
        )
        avg_pi80_width = round(float(np.mean(oof_df["q_p90"] - oof_df["q_p10"])), 2)

        # Permutation importance on out-of-sample 2024–2026 holdout (includes drought + recovery)
        split_date = "2024-01-01"
        tr_imp = valid[valid["date"] < split_date]
        te_imp = valid[valid["date"] >= split_date]
        hgb_imp = make_models()["HistGradientBoosting (Residual)"]
        hgb_imp.fit(tr_imp[FEATURE_COLS], tr_imp[TARGET_COL].to_numpy())
        perm = permutation_importance(
            hgb_imp,
            te_imp[FEATURE_COLS],
            te_imp[TARGET_COL].to_numpy(),
            n_repeats=20,
            random_state=42,
            scoring="neg_mean_absolute_error",
        )
        imp_df = (
            pd.DataFrame(
                {
                    "feature": FEATURE_COLS,
                    "importance_mae_increase": perm.importances_mean,
                    "importance_std": perm.importances_std,
                }
            )
            .sort_values("importance_mae_increase", ascending=False)
            .reset_index(drop=True)
        )

    summary = {
        "validation_strategy": "5-fold expanding-window walk-forward CV (2022–2026, leakage-free)",
        "total_oof_days": int(len(oof_df)),
        "model_comparison": overall_comparison,
        "fold_breakdown": fold_metrics,
        "quantile_interval_80pct": {
            "method": "Conformalized Quantile Regression (CQR, residual-anchored HistGBM)",
            "empirical_coverage_pct": overall_pi80_coverage,
            "avg_interval_width_ships": avg_pi80_width,
        },
    }
    return summary, oof_df, imp_df


def detect_bottlenecks(df_hist: pd.DataFrame) -> pd.DataFrame:
    """
    Combine domain-aware rolling traffic z-scores with unsupervised IsolationForest
    on traffic + dry-bulk squeeze + 270-day Gatun hydrological balance to flag
    Panama Canal stress regimes: Normal, Elevated Stress, or Bottleneck Alert.
    """
    out = add_weather_and_calendar_features(df_hist)
    out["transits_14d"] = out["n_total_clean"].rolling(14, min_periods=7).mean()
    out["dwt_14d_k"] = (out["capacity_clean"] / 1000.0).rolling(14, min_periods=7).mean()
    out["dry_bulk_14d"] = out["n_dry_bulk_clean"].rolling(14, min_periods=7).mean()

    healthy = out[out["date"] < "2023-01-01"]
    base_mean = float(healthy["transits_14d"].mean())
    base_std = float(healthy["transits_14d"].std())
    out["traffic_zscore"] = (out["transits_14d"] - base_mean) / max(base_std, 1e-6)

    iso_cols = ["transits_14d", "dwt_14d_k", "dry_bulk_14d", "water_bal_270d"]
    iso_valid = out.dropna(subset=iso_cols).copy()
    iso_train = iso_valid[iso_valid["date"] < "2023-01-01"][iso_cols]

    scaler = StandardScaler().fit(iso_train)
    iso = IsolationForest(n_estimators=200, contamination=0.05, random_state=42)
    iso.fit(scaler.transform(iso_train))

    raw_scores = -iso.decision_function(scaler.transform(iso_valid[iso_cols]))
    downside_deficit = np.clip(-iso_valid["traffic_zscore"], 0.0, 6.0) / 6.0
    iso_norm = np.clip(
        (raw_scores - np.percentile(raw_scores, 10))
        / (np.percentile(raw_scores, 99) - np.percentile(raw_scores, 10) + 1e-6),
        0.0,
        1.0,
    )
    stress_index = np.clip(100.0 * (0.65 * downside_deficit + 0.35 * iso_norm), 0.0, 100.0)

    out["stress_index"] = np.nan
    out.loc[iso_valid.index, "stress_index"] = np.round(stress_index, 1)

    def classify_status(row: pd.Series) -> str:
        z = row["traffic_zscore"]
        s = row["stress_index"]
        if pd.isna(z) or pd.isna(s):
            return "Normal"
        if z <= -2.2 or s >= 60.0:
            return "Bottleneck Alert"
        if z <= -1.2 or s >= 35.0:
            return "Elevated Stress"
        return "Normal"

    out["stress_status"] = out.apply(classify_status, axis=1)
    return out


def generate_live_forecast(
    df_hist: pd.DataFrame,
    df_full: pd.DataFrame,
    oof_df: pd.DataFrame,
    horizon_days: int = FORECAST_HORIZON_DAYS,
) -> tuple[pd.DataFrame, dict[str, Any]]:
    """
    Fit final production ensemble (Ridge + Residual HistGBM) and conformalized
    quantile models on full clean history, then produce recursive 14-day forecasts
    using live Open-Meteo Gatun weather forecasts.
    """
    df_feat_hist = build_feature_table(df_hist, target_col=TARGET_COL)
    train_valid = df_feat_hist.dropna(subset=FEATURE_COLS + [TARGET_COL]).copy()
    train_valid = train_valid[~train_valid["is_ais_artifact"]].copy().reset_index(drop=True)

    X_all = train_valid[FEATURE_COLS]
    y_all = train_valid[TARGET_COL].to_numpy()

    with warnings.catch_warnings():
        warnings.simplefilter("ignore", RuntimeWarning)

        ridge_final = make_models()["Ridge Regression"].fit(X_all, y_all)
        hgb_final = make_models()["HistGradientBoosting (Residual)"].fit(X_all, y_all)

        # Fit conformalized quantile models using last 200 days as calibration split
        cal_size = 200
        q_cal_models = {
            k: m.fit(train_valid.iloc[:-cal_size][FEATURE_COLS], train_valid.iloc[:-cal_size][TARGET_COL].to_numpy())
            for k, m in make_quantile_models().items()
        }
        cqr_margin = calibrate_conformal_margin(
            train_valid.iloc[-cal_size:][TARGET_COL].to_numpy(),
            q_cal_models["p10"].predict(train_valid.iloc[-cal_size:][FEATURE_COLS]),
            q_cal_models["p90"].predict(train_valid.iloc[-cal_size:][FEATURE_COLS]),
            alpha=0.20,
        )
        # Refit quantile models on full history for sharpest live center, keeping CQR margin
        q_models = {k: m.fit(X_all, y_all) for k, m in make_quantile_models().items()}

        df_full_wx = add_weather_and_calendar_features(df_full)
        last_obs_date = pd.to_datetime(df_hist["date"]).max()
        future_wx = df_full_wx[df_full_wx["date"] > last_obs_date].head(horizon_days).copy().reset_index(drop=True)

        history_series = df_hist[TARGET_COL].astype(float).tolist()
        forecast_records: list[dict[str, Any]] = []

        for step_idx, row in future_wx.iterrows():
            h = step_idx + 1
            feat_dict = build_single_step_features(history_series, row)
            X_step = pd.DataFrame([feat_dict])[FEATURE_COLS]

            p_ridge = float(ridge_final.predict(X_step)[0])
            p_hgb = float(hgb_final.predict(X_step)[0])
            p_point = float(np.clip(0.55 * p_ridge + 0.45 * p_hgb, 12.0, 44.0))

            q10_raw = float(q_models["p10"].predict(X_step)[0]) - cqr_margin
            q50_raw = float(q_models["p50"].predict(X_step)[0])
            q90_raw = float(q_models["p90"].predict(X_step)[0]) + cqr_margin

            # Center calibrated band on ensemble point estimate & widen gently with sqrt(horizon)
            half_low = max(q50_raw - q10_raw, 2.0) * (1.0 + 0.06 * np.sqrt(h - 1))
            half_high = max(q90_raw - q50_raw, 2.0) * (1.0 + 0.06 * np.sqrt(h - 1))
            p_low = float(np.clip(p_point - half_low, 10.0, p_point - 1.5))
            p_high = float(np.clip(p_point + half_high, p_point + 1.5, 46.0))

            forecast_records.append(
                {
                    "date": pd.to_datetime(row["date"]).strftime("%Y-%m-%d"),
                    "horizon_day": h,
                    "predicted_ships": round(p_point, 1),
                    "p10_low": round(p_low, 1),
                    "p90_high": round(p_high, 1),
                    "forecast_rain_mm": round(float(row["precipitation_sum"]), 1),
                    "forecast_temp_c": round(float(row["temperature_2m_mean"]), 1),
                }
            )
            history_series.append(p_point)

    forecast_df = pd.DataFrame(forecast_records)
    ens_metrics = compute_metrics(oof_df["actual"].to_numpy(), oof_df["Ensemble: Ridge + HistGBM"].to_numpy())
    act_7 = pd.Series(oof_df["actual"]).rolling(7).mean().dropna().to_numpy()
    pred_7 = pd.Series(oof_df["Ensemble: Ridge + HistGBM"]).rolling(7).mean().dropna().to_numpy()
    ens_7d = compute_metrics(act_7, pred_7)

    model_info = {
        "selected_production_model": "Ensemble: Ridge + Residual HistGBM",
        "cqr_margin_ships": round(cqr_margin, 2),
        "blend_oof_daily_mae": ens_metrics["mae"],
        "blend_oof_daily_rmse": ens_metrics["rmse"],
        "blend_oof_daily_mape_pct": ens_metrics["mape_pct"],
        "blend_oof_weekly_avg_mae": ens_7d["mae"],
        "horizon_days": int(len(forecast_df)),
    }
    return forecast_df, model_info


def main() -> dict[str, Any]:
    OUTPUTS_DIR.mkdir(parents=True, exist_ok=True)
    df_hist = pd.read_csv(PROCESSED_DIR / "canal_daily_clean.csv", parse_dates=["date"])
    df_full = pd.read_csv(PROCESSED_DIR / "canal_daily_with_weather_horizon.csv", parse_dates=["date"])

    df_feat = build_feature_table(df_hist, target_col=TARGET_COL)

    print("Running 5-fold expanding-window walk-forward CV...")
    cv_summary, oof_df, imp_df = run_walk_forward_backtest(df_feat)

    print("Running bottleneck / stress anomaly detection...")
    df_stress = detect_bottlenecks(df_hist)

    print("Fitting production models and generating live 14-day forecast...")
    forecast_df, prod_info = generate_live_forecast(df_hist, df_full, oof_df)
    cv_summary["production_model"] = prod_info

    oof_df.to_csv(OUTPUTS_DIR / "oof_backtest_predictions.csv", index=False)
    imp_df.to_csv(OUTPUTS_DIR / "feature_importance.csv", index=False)
    df_stress.to_csv(OUTPUTS_DIR / "canal_stress_history.csv", index=False)
    forecast_df.to_csv(OUTPUTS_DIR / "live_forecast_14d.csv", index=False)

    status_counts = df_stress["stress_status"].value_counts().to_dict()
    drought_window = df_stress[(df_stress["date"] >= "2023-11-01") & (df_stress["date"] <= "2024-05-31")]
    drought_alert_pct = round(float((drought_window["stress_status"] == "Bottleneck Alert").mean() * 100.0), 1)
    latest_row = df_stress.iloc[-1]

    cv_summary["anomaly_detection"] = {
        "status_day_counts": {k: int(v) for k, v in status_counts.items()},
        "drought_crisis_window_alert_rate_pct": drought_alert_pct,
        "latest_date": latest_row["date"].strftime("%Y-%m-%d"),
        "latest_stress_index": float(latest_row["stress_index"]),
        "latest_status": str(latest_row["stress_status"]),
        "latest_traffic_zscore": round(float(latest_row["traffic_zscore"]), 2),
    }

    with open(OUTPUTS_DIR / "metrics_summary.json", "w", encoding="utf-8") as f:
        json.dump(cv_summary, f, indent=2)

    print("\n=== WALK-FORWARD CV COMPARISON (2022–2026) ===")
    print(pd.DataFrame(cv_summary["model_comparison"]).to_string(index=False))
    print("\n80% CQR Quantile Interval:", cv_summary["quantile_interval_80pct"])
    print("Anomaly Detector:", cv_summary["anomaly_detection"])
    print("\n=== TOP 10 FEATURES (PERMUTATION IMPORTANCE) ===")
    print(imp_df.head(10).to_string(index=False))
    print("\n=== LIVE 14-DAY FORECAST ===")
    print(forecast_df.to_string(index=False))

    return cv_summary


if __name__ == "__main__":
    main()
