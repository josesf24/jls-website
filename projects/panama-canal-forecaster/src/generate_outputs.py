"""
Generate crisp, publication-grade white-background portfolio charts in clean B1/B2 English
(zero em/en dashes) and export both:
  - assets/data/panama-canal-forecast.json (fetched live on HTTP / GitHub Pages)
  - assets/data/panama-canal-forecast.js   (automatic fallback when opened via file://)
"""

from __future__ import annotations

import datetime as dt
import json
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.dates as mdates
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd

PROJECT_ROOT = Path(__file__).resolve().parents[1]
REPO_ROOT = PROJECT_ROOT.parents[1]
PROCESSED_DIR = PROJECT_ROOT / "data" / "processed"
OUTPUTS_DIR = PROJECT_ROOT / "outputs"
IMG_OUT_DIR = REPO_ROOT / "assets" / "images" / "projects" / "panama-canal"
WEB_DATA_OUT = REPO_ROOT / "assets" / "data" / "panama-canal-forecast.json"
WEB_DATA_JS_OUT = REPO_ROOT / "assets" / "data" / "panama-canal-forecast.js"

BG_FIG = "#ffffff"
BG_AX = "#ffffff"
TEXT_MAIN = "#0f172a"
TEXT_MUTED = "#475569"
GRID_COL = "#e2e8f0"
SPINE_COL = "#cbd5e1"
TEAL = "#0d9488"
BLUE = "#0284c7"
AMBER = "#d97706"
CORAL = "#e11d48"
SLATE = "#64748b"


def style_ax(ax: plt.Axes) -> None:
    ax.set_facecolor(BG_AX)
    ax.grid(True, color=GRID_COL, linestyle="--", linewidth=0.8, alpha=0.9)
    ax.set_axisbelow(True)
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    ax.spines["left"].set_color(SPINE_COL)
    ax.spines["bottom"].set_color(SPINE_COL)
    ax.tick_params(colors=TEXT_MUTED, labelsize=10)


def plot_water_vs_ships(df_stress: pd.DataFrame) -> None:
    fig, (ax1, ax2) = plt.subplots(
        2, 1, figsize=(11.4, 6.6), sharex=True, gridspec_kw={"height_ratios": [2.0, 1.15]}
    )
    fig.patch.set_facecolor(BG_FIG)

    dates = df_stress["date"]
    roll30 = df_stress["n_total_clean"].rolling(30, min_periods=14).mean()
    normal_avg = float(df_stress[df_stress["date"] < "2023-01-01"]["n_total_clean"].mean())

    style_ax(ax1)
    ax1.axvspan(
        pd.Timestamp("2023-10-15"),
        pd.Timestamp("2024-06-15"),
        color=CORAL,
        alpha=0.10,
        label="2023 to 2024 El Nino Drought Period",
    )
    ax1.axhline(normal_avg, color=SLATE, linestyle=":", linewidth=1.3, label=f"Normal average before drought (~{normal_avg:.0f} ships/day)")
    ax1.plot(dates, roll30, color=TEAL, linewidth=2.6, label="Ships Crossing per Day (30-Day Avg)")

    trough_idx = roll30.idxmin()
    trough_date = dates.loc[trough_idx]
    trough_val = float(roll30.loc[trough_idx])
    ax1.scatter([trough_date], [trough_val], color=CORAL, s=70, zorder=5)
    ax1.annotate(
        f"Drought Low: {trough_val:.1f} ships/day\n({trough_date.strftime('%b %Y')}, down ~41%)",
        xy=(trough_date, trough_val),
        xytext=(pd.Timestamp("2021-07-01"), 18.8),
        color=TEXT_MAIN,
        fontsize=10,
        fontweight="bold",
        arrowprops=dict(arrowstyle="->", color=CORAL, lw=1.9),
        bbox=dict(boxstyle="round,pad=0.4", facecolor="#fff1f2", edgecolor=CORAL, lw=1.2),
    )
    ax1.set_ylim(15.5, 40)
    ax1.set_ylabel("Ships per Day", color=TEXT_MAIN, fontsize=10.8, fontweight="bold")
    ax1.legend(loc="upper right", facecolor="#ffffff", edgecolor=SPINE_COL, framealpha=0.96, fontsize=9.2)

    style_ax(ax2)
    wb = df_stress["water_bal_270d"]
    ax2.axhline(0, color=TEXT_MUTED, linewidth=0.9, linestyle=":")
    ax2.plot(dates, wb, color=BLUE, linewidth=2.0, label="Gatun Lake 9-Month Net Rain (Rain minus Evaporation)")
    ax2.fill_between(dates, wb, 0, where=(wb >= 0), color=BLUE, alpha=0.14)
    ax2.fill_between(dates, wb, 0, where=(wb < 0), color=AMBER, alpha=0.25)
    ax2.axvspan(pd.Timestamp("2023-10-15"), pd.Timestamp("2024-06-15"), color=CORAL, alpha=0.08)
    ax2.set_ylabel("9-Month Net Rain (mm)", color=TEXT_MAIN, fontsize=10.5, fontweight="bold")
    ax2.xaxis.set_major_locator(mdates.YearLocator())
    ax2.xaxis.set_major_formatter(mdates.DateFormatter("%Y"))
    ax2.legend(loc="lower left", facecolor="#ffffff", edgecolor=SPINE_COL, framealpha=0.96, fontsize=9.2)

    fig.suptitle(
        "Panama Canal Ship Traffic vs. Gatun Lake Water Reserves (2019 to 2026)",
        x=0.06,
        y=0.965,
        ha="left",
        color=TEXT_MAIN,
        fontsize=13.5,
        fontweight="bold",
    )
    fig.text(
        0.06,
        0.922,
        "When 9-month net rainfall dropped in 2023, daily ship crossings fell sharply a few months later.",
        color=TEXT_MUTED,
        fontsize=9.8,
    )
    fig.text(
        0.06,
        0.015,
        "Sources: IMF PortWatch (chokepoint2, AIS) and Open-Meteo Gatun Lake Weather (9.15N, 79.92W).",
        color=SLATE,
        fontsize=8.3,
    )
    plt.tight_layout(rect=[0.02, 0.035, 0.99, 0.90])
    fig.savefig(IMG_OUT_DIR / "l1_01_water_vs_ships.png", dpi=180, facecolor=BG_FIG)
    plt.close(fig)


def plot_vessel_counts_standalone(df_hist: pd.DataFrame) -> None:
    df = df_hist.copy()
    df["year"] = df["date"].dt.year
    periods = {
        "Before Drought (2022)": df[df["year"] == 2022],
        "Drought Peak (Jan to Apr 2024)": df[(df["date"] >= "2024-01-01") & (df["date"] <= "2024-04-30")],
        "Recovery (2025 to 2026)": df[df["year"] >= 2025],
    }

    vessel_map = [
        ("n_tanker_clean", "Fuel & Gas\nTankers"),
        ("n_container_clean", "Retail\nContainers"),
        ("n_dry_bulk_clean", "Grain, Coal &\nDry Bulk"),
        ("n_general_cargo_clean", "Mixed General\nCargo"),
        ("n_roro_clean", "Car & Vehicle\nCarriers"),
    ]

    fig, ax = plt.subplots(figsize=(11.0, 4.9))
    fig.patch.set_facecolor(BG_FIG)
    style_ax(ax)

    x = np.arange(len(vessel_map))
    w = 0.25
    period_colors = [SLATE, CORAL, TEAL]
    for i, (pname, sub) in enumerate(periods.items()):
        vals = [sub[col].mean() for col, _ in vessel_map]
        bars = ax.bar(x + (i - 1) * w, vals, width=w, label=pname, color=period_colors[i], edgecolor="#ffffff")
        for b, v in zip(bars, vals):
            ax.text(
                b.get_x() + b.get_width() / 2,
                v + 0.28,
                f"{v:.1f}",
                ha="center",
                va="bottom",
                color=TEXT_MAIN,
                fontsize=9.5,
                fontweight="bold",
            )

    ax.set_xticks(x)
    ax.set_xticklabels([label for _, label in vessel_map], color=TEXT_MAIN, fontsize=10.5, fontweight="bold")
    ax.set_ylabel("Average Ships per Day", color=TEXT_MAIN, fontsize=10.8, fontweight="bold")
    ax.set_ylim(0, 15.8)
    ax.legend(loc="upper right", facecolor="#ffffff", edgecolor=SPINE_COL, framealpha=0.96, fontsize=9.8)

    fig.suptitle(
        "Daily Ship Crossings by Ship Type: Before, During & After the Drought",
        x=0.055,
        y=0.96,
        ha="left",
        color=TEXT_MAIN,
        fontsize=13.5,
        fontweight="bold",
    )
    fig.text(
        0.055,
        0.895,
        "Container ships barely changed (7.8 to 6.9 ships/day), while grain and dry bulk fell from 7.3 to 2.0/day.",
        color=TEXT_MUTED,
        fontsize=9.8,
    )
    plt.tight_layout(rect=[0.01, 0.02, 0.99, 0.86])
    fig.savefig(IMG_OUT_DIR / "l1_02b_vessel_counts.png", dpi=180, facecolor=BG_FIG)
    plt.close(fig)


def plot_priority_slot_effect_standalone(df_hist: pd.DataFrame) -> None:
    df = df_hist.copy()
    base_22 = df[df["date"].dt.year == 2022]
    peak_24 = df[(df["date"] >= "2024-01-01") & (df["date"] <= "2024-04-30")]

    items = [
        ("n_dry_bulk_clean", "Grain, Coal & Dry Bulk", "Hit hardest: forced onto longer routes"),
        ("n_general_cargo_clean", "Mixed General Cargo", ""),
        ("n_tanker_clean", "Fuel & Gas Tankers", ""),
        ("n_container_clean", "Retail Container Ships", "Protected by paid priority slots"),
        ("n_roro_clean", "Car & Vehicle Carriers", ""),
    ]

    labels = [x[1] for x in items]
    notes = [x[2] for x in items]
    pcts = [
        ((peak_24[col].mean() - base_22[col].mean()) / max(base_22[col].mean(), 1e-6)) * 100.0
        for col, _, _ in items
    ]

    fig, ax = plt.subplots(figsize=(11.0, 4.7))
    fig.patch.set_facecolor(BG_FIG)
    style_ax(ax)

    y = np.arange(len(labels))
    colors = [CORAL if p < -40 else (AMBER if p < -20 else TEAL) for p in pcts]
    ax.barh(y, pcts, color=colors, height=0.58)
    ax.axvline(0, color=TEXT_MAIN, linewidth=1.2)
    ax.set_yticks(y)
    ax.set_yticklabels(labels, color=TEXT_MAIN, fontsize=11, fontweight="bold")
    ax.invert_yaxis()
    ax.set_xlim(-92, 42)
    ax.set_xlabel("% Change in Daily Crossings (Jan to Apr 2024 vs. Normal 2022)", color=TEXT_MAIN, fontsize=10.3, fontweight="bold")

    for i, (p, note) in enumerate(zip(pcts, notes)):
        ax.text(p - 2.2, i, f"{p:.1f}%", va="center", ha="right", color=TEXT_MAIN, fontsize=11, fontweight="bold")
        if note:
            ax.text(2.2, i, f"({note})", va="center", ha="left", color=TEXT_MUTED, fontsize=9.6, style="italic")

    fig.suptitle(
        "Priority Slot Effect: Which Ship Types Lost the Most Crossings?",
        x=0.04,
        y=0.96,
        ha="left",
        color=TEXT_MAIN,
        fontsize=13.5,
        fontweight="bold",
    )
    fig.text(
        0.04,
        0.895,
        "Container lines paid extra for reserved slots, while dry bulk and general cargo took the biggest drop.",
        color=TEXT_MUTED,
        fontsize=9.8,
    )
    plt.tight_layout(rect=[0.01, 0.02, 0.99, 0.86])
    fig.savefig(IMG_OUT_DIR / "l1_02_ships_hit.png", dpi=180, facecolor=BG_FIG)
    plt.close(fig)


def plot_data_glitches(df_hist: pd.DataFrame) -> None:
    fig, ax = plt.subplots(figsize=(11.2, 4.7))
    fig.patch.set_facecolor(BG_FIG)
    style_ax(ax)

    normal = df_hist[~df_hist["is_ais_artifact"]]
    glitches = df_hist[df_hist["is_ais_artifact"]]

    ax.scatter(normal["date"], normal["n_total"], color=TEAL, alpha=0.30, s=12, label="Normal satellite counts (15 to 43 ships/day)")
    ax.axhline(48, color=AMBER, linestyle="--", linewidth=1.6, label="Canal physical limit (~43 to 48 ships/day)")
    ax.scatter(glitches["date"], glitches["n_total"], color=CORAL, s=72, zorder=5, edgecolor="#ffffff", linewidth=0.8, label=f"{len(glitches)} impossible satellite errors (65 to 126 ships/day)")

    top_row = glitches.loc[glitches["n_total"].idxmax()]
    ax.annotate(
        f"Error spike: {int(top_row['n_total'])} ships in 1 day!\n(Physically impossible for Canal locks)",
        xy=(top_row["date"], top_row["n_total"]),
        xytext=(pd.Timestamp("2021-02-01"), 104),
        color=TEXT_MAIN,
        fontsize=10,
        fontweight="bold",
        arrowprops=dict(arrowstyle="->", color=CORAL, lw=1.8),
        bbox=dict(boxstyle="round,pad=0.4", facecolor="#fff1f2", edgecolor=CORAL, lw=1.2),
    )

    ax.set_ylim(10, 138)
    ax.set_ylabel("Reported Ships per Day (Raw API)", color=TEXT_MAIN, fontsize=10.5, fontweight="bold")
    ax.xaxis.set_major_locator(mdates.YearLocator())
    ax.xaxis.set_major_formatter(mdates.DateFormatter("%Y"))
    ax.legend(loc="upper right", facecolor="#ffffff", edgecolor=SPINE_COL, framealpha=0.95, fontsize=9.5)

    fig.suptitle(
        "Why Real Satellite Data Must Be Cleaned First",
        x=0.06,
        y=0.96,
        ha="left",
        color=TEXT_MAIN,
        fontsize=13.5,
        fontweight="bold",
    )
    fig.text(
        0.06,
        0.895,
        "Checking 2,883 days of live data caught 9 satellite error spikes before they could hurt our models.",
        color=TEXT_MUTED,
        fontsize=9.8,
    )
    plt.tight_layout(rect=[0.02, 0.02, 0.99, 0.86])
    fig.savefig(IMG_OUT_DIR / "l1_03_data_glitches.png", dpi=180, facecolor=BG_FIG)
    plt.close(fig)


def plot_zoomed_drought_backtest(oof_df: pd.DataFrame, metrics_summary: dict) -> None:
    fig, ax = plt.subplots(figsize=(11.4, 5.1))
    fig.patch.set_facecolor(BG_FIG)
    style_ax(ax)

    df = oof_df.copy()
    df["date"] = pd.to_datetime(df["date"])
    df["act_7"] = df["actual"].rolling(7).mean()
    df["ridge_7"] = df["Ridge Regression"].rolling(7).mean()

    sub = df[(df["date"] >= "2023-10-01") & (df["date"] <= "2024-04-30")].copy()

    ax.fill_between(
        sub["date"],
        sub["q_p10"],
        sub["q_p90"],
        color=BLUE,
        alpha=0.14,
        label="80% Expected Daily Range (Ridge Error Band)",
    )
    ax.scatter(
        sub["date"],
        sub["actual"],
        color=SLATE,
        alpha=0.35,
        s=18,
        label="Actual Daily Ships",
    )
    ax.plot(
        sub["date"],
        sub["act_7"],
        color=TEXT_MAIN,
        linewidth=2.3,
        label="Actual 7-Day Trend",
    )
    ax.plot(
        sub["date"],
        sub["ridge_7"],
        color=TEAL,
        linewidth=2.4,
        linestyle="--",
        label="Ridge Regression Forecast (7-Day Trend, Past Data Only)",
    )

    cov_window = float(np.mean((sub["actual"] >= sub["q_p10"]) & (sub["actual"] <= sub["q_p90"])) * 100.0)
    mae_all = metrics_summary["production_model"]["oof_daily_mae"]
    cov_all = metrics_summary["quantile_interval_80pct"]["empirical_coverage_pct"]

    ax.text(
        0.018,
        0.06,
        f"Full Test (2022 to 2026): Ridge Avg Error {mae_all:.2f} ships/day  |  80% Range Hit Rate: {cov_all:.1f}%  |  Drought Window Hit Rate: {cov_window:.1f}%",
        transform=ax.transAxes,
        fontsize=9.2,
        fontweight="bold",
        color=TEXT_MAIN,
        bbox=dict(boxstyle="round,pad=0.42", facecolor="#f0fdfa", edgecolor=TEAL, lw=1.2),
    )

    ax.set_ylim(11.5, 39.5)
    ax.set_ylabel("Ships Crossing per Day", color=TEXT_MAIN, fontsize=10.8, fontweight="bold")
    ax.xaxis.set_major_locator(mdates.MonthLocator(interval=1))
    ax.xaxis.set_major_formatter(mdates.DateFormatter("%b %Y"))
    ax.legend(loc="upper right", facecolor="#ffffff", edgecolor=SPINE_COL, framealpha=0.96, fontsize=9.2)

    fig.suptitle(
        "Zoomed Forecast Backtest: Ridge Regression Tracking the Oct 2023 to Apr 2024 Drought",
        x=0.06,
        y=0.96,
        ha="left",
        color=TEXT_MAIN,
        fontsize=13.3,
        fontweight="bold",
    )
    fig.text(
        0.06,
        0.898,
        "Linear regularized weights let Ridge Regression follow a 41% traffic drop smoothly instead of getting stuck at old minimums.",
        color=TEXT_MUTED,
        fontsize=9.6,
    )
    plt.tight_layout(rect=[0.02, 0.02, 0.99, 0.86])
    fig.savefig(IMG_OUT_DIR / "03_model_backtest.png", dpi=180, facecolor=BG_FIG)
    plt.close(fig)


def plot_bottleneck_detector_standalone(df_stress: pd.DataFrame, metrics_summary: dict) -> None:
    fig, ax = plt.subplots(figsize=(11.4, 4.9))
    fig.patch.set_facecolor(BG_FIG)
    style_ax(ax)

    s = df_stress.dropna(subset=["stress_index"]).copy()
    ax.axhline(70, color=CORAL, linestyle="--", linewidth=1.4, label="Bottleneck Alert Line (70)")
    ax.axhline(45, color=AMBER, linestyle=":", linewidth=1.4, label="Below Average Line (45)")
    ax.plot(s["date"], s["stress_index"], color=BLUE, linewidth=1.8, label="Canal Stress Score (0 to 100)")
    ax.fill_between(s["date"], s["stress_index"], 70, where=(s["stress_index"] >= 70), color=CORAL, alpha=0.28)
    ax.fill_between(
        s["date"],
        s["stress_index"],
        45,
        where=((s["stress_index"] >= 45) & (s["stress_index"] < 70)),
        color=AMBER,
        alpha=0.18,
    )

    alert_rate = metrics_summary["anomaly_detection"]["drought_crisis_window_alert_rate_pct"]
    peak_idx = s["stress_index"].idxmax()
    peak_date = s.loc[peak_idx, "date"]
    peak_val = float(s.loc[peak_idx, "stress_index"])
    ax.annotate(
        f"2023 to 2024 Drought Crisis\n{alert_rate:.1f}% of days flagged automatically",
        xy=(peak_date, peak_val),
        xytext=(pd.Timestamp("2020-09-01"), 83),
        color=TEXT_MAIN,
        fontsize=9.8,
        fontweight="bold",
        arrowprops=dict(arrowstyle="->", color=CORAL, lw=1.8),
        bbox=dict(boxstyle="round,pad=0.4", facecolor="#fff1f2", edgecolor=CORAL, lw=1.2),
    )

    ax.set_ylim(0, 108)
    ax.set_ylabel("Canal Stress Score (0 to 100)", color=TEXT_MAIN, fontsize=10.8, fontweight="bold")
    ax.xaxis.set_major_locator(mdates.YearLocator())
    ax.xaxis.set_major_formatter(mdates.DateFormatter("%Y"))
    ax.legend(loc="upper right", facecolor="#ffffff", edgecolor=SPINE_COL, framealpha=0.96, fontsize=9.3)

    fig.suptitle(
        "Automatic Bottleneck Detector: Isolation Forest + Traffic Z-Score (2019 to 2026)",
        x=0.06,
        y=0.96,
        ha="left",
        color=TEXT_MAIN,
        fontsize=13.5,
        fontweight="bold",
    )
    fig.text(
        0.06,
        0.895,
        "Trained only on healthy 2019 to 2022 operations (ships, cargo tons, dry bulk, and 9-month water balance) with no manual labels.",
        color=TEXT_MUTED,
        fontsize=9.6,
    )
    plt.tight_layout(rect=[0.02, 0.02, 0.99, 0.86])
    fig.savefig(IMG_OUT_DIR / "04_bottleneck_detector.png", dpi=180, facecolor=BG_FIG)
    plt.close(fig)


def export_web_forecast_json(
    df_stress: pd.DataFrame,
    forecast_df: pd.DataFrame,
    metrics_summary: dict,
    quality_report: dict,
) -> dict:
    recent = df_stress.tail(90).copy()
    recent["rolling_7d"] = df_stress["n_total_clean"].rolling(7, min_periods=3).mean().tail(90)
    latest = recent.iloc[-1]

    comp_map = {row["model"]: row for row in metrics_summary["model_comparison"]}
    ma7_mae = comp_map["Baseline: 7-Day Moving Avg"]["daily_mae"]
    ridge_mae = comp_map["Ridge Regression"]["daily_mae"]
    mae_improvement_pct = round(((ma7_mae - ridge_mae) / ma7_mae) * 100.0, 1)

    payload = {
        "updated_at_utc": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
        "sources": {
            "transits": "IMF PortWatch (chokepoint2, Satellite AIS)",
            "weather": "Open-Meteo Archive & Forecast (Gatun Lake 9.15N, 79.92W)",
        },
        "latest_observed_date": latest["date"].strftime("%Y-%m-%d"),
        "kpis": {
            "latest_daily_ships": int(round(float(latest["n_total_clean"]))),
            "rolling_7d_avg_ships": round(float(latest["rolling_7d"]), 1),
            "forecast_14d_avg_ships": round(float(forecast_df["predicted_ships"].mean()), 1),
            "forecast_14d_low": round(float(forecast_df["p10_low"].mean()), 1),
            "forecast_14d_high": round(float(forecast_df["p90_high"].mean()), 1),
            "latest_capacity_k_dwt": round(float(latest["capacity_clean"]) / 1000.0, 1),
            "gatun_rain_30d_mm": round(float(latest["rain_30d"]), 1),
            "gatun_water_bal_270d_mm": round(float(latest["water_bal_270d"]), 1),
            "stress_index": round(float(latest["stress_index"]), 1),
            "stress_status": str(latest["stress_status"]),
            "traffic_zscore": round(float(latest["traffic_zscore"]), 2),
        },
        "model_summary": {
            "model_name": metrics_summary["production_model"]["selected_production_model"],
            "observed_days_trained": quality_report["observed_days"],
            "oof_daily_mae": ridge_mae,
            "oof_daily_rmse": comp_map["Ridge Regression"]["daily_rmse"],
            "oof_daily_mape_pct": comp_map["Ridge Regression"]["daily_mape_pct"],
            "oof_weekly_avg_mae": comp_map["Ridge Regression"]["weekly_avg_mae"],
            "vs_7d_ma_mae_improvement_pct": mae_improvement_pct,
            "pi80_empirical_coverage_pct": metrics_summary["quantile_interval_80pct"]["empirical_coverage_pct"],
        },
        "recent_actuals": [
            {
                "date": r["date"].strftime("%Y-%m-%d"),
                "ships": round(float(r["n_total_clean"]), 1),
                "rolling_7d": round(float(r["rolling_7d"]), 1),
                "rain_mm": round(float(r["precipitation_sum"]), 1),
                "container": int(round(float(r["n_container_clean"]))),
                "tanker": int(round(float(r["n_tanker_clean"]))),
                "dry_bulk": int(round(float(r["n_dry_bulk_clean"]))),
                "stress_status": str(r["stress_status"]),
            }
            for _, r in recent.iterrows()
        ],
        "forecast_14d": forecast_df.to_dict(orient="records"),
    }

    WEB_DATA_OUT.parent.mkdir(parents=True, exist_ok=True)
    json_str = json.dumps(payload, indent=2)
    WEB_DATA_OUT.write_text(json_str, encoding="utf-8")
    WEB_DATA_JS_OUT.write_text(
        f"// Auto-generated live forecast fallback for local file:// previews\nwindow.PANAMA_FORECAST_DATA = {json_str};\n",
        encoding="utf-8",
    )
    return payload


def main() -> None:
    IMG_OUT_DIR.mkdir(parents=True, exist_ok=True)

    df_hist = pd.read_csv(PROCESSED_DIR / "canal_daily_clean.csv", parse_dates=["date"])
    df_stress = pd.read_csv(OUTPUTS_DIR / "canal_stress_history.csv", parse_dates=["date"])
    oof_df = pd.read_csv(OUTPUTS_DIR / "oof_backtest_predictions.csv", parse_dates=["date"])
    forecast_df = pd.read_csv(OUTPUTS_DIR / "live_forecast_14d.csv")

    with open(OUTPUTS_DIR / "metrics_summary.json", encoding="utf-8") as f:
        metrics_summary = json.load(f)
    with open(PROCESSED_DIR / "data_quality_report.json", encoding="utf-8") as f:
        quality_report = json.load(f)

    plot_water_vs_ships(df_stress)
    plot_vessel_counts_standalone(df_hist)
    plot_priority_slot_effect_standalone(df_hist)
    plot_data_glitches(df_hist)
    plot_zoomed_drought_backtest(oof_df, metrics_summary)
    plot_bottleneck_detector_standalone(df_stress, metrics_summary)

    payload = export_web_forecast_json(df_stress, forecast_df, metrics_summary, quality_report)

    print(f"Generated 6 clean white-background charts (zero dashes) in {IMG_OUT_DIR}")
    print(f"Exported live payload to {WEB_DATA_OUT} and {WEB_DATA_JS_OUT} (latest={payload['latest_observed_date']})")


if __name__ == "__main__":
    main()
