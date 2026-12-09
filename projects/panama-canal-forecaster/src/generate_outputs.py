"""
Generate clean white-background portfolio charts in clear B1/B2 English
(zero em/en dashes) and export both:
  - assets/data/panama-canal-forecast.json (loaded live on GitHub Pages)
  - assets/data/panama-canal-forecast.js   (automatic fallback when opened locally)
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
    ax1.axhline(
        normal_avg,
        color=SLATE,
        linestyle=":",
        linewidth=1.3,
        label=f"Normal average before drought (~{normal_avg:.0f} ships/day)",
    )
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
    # Require a full 270-day window so the chart never shows a fake warm-up drop in 2019
    rain9m = df_stress["precipitation_sum"].fillna(0.0).rolling(270, min_periods=270).sum()
    rain_normal = float(rain9m[df_stress["date"] < "2023-01-01"].dropna().mean())
    ax2.axhline(
        rain_normal,
        color=SLATE,
        linewidth=1.1,
        linestyle=":",
        label=f"Normal 9-month rain (~{rain_normal:,.0f} mm)",
    )
    ax2.plot(dates, rain9m, color=BLUE, linewidth=2.0, label="Gatun Lake 9-Month Total Rain (mm)")
    ax2.fill_between(dates, rain9m, rain_normal, where=(rain9m >= rain_normal), color=BLUE, alpha=0.14)
    ax2.fill_between(dates, rain9m, rain_normal, where=(rain9m < rain_normal), color=AMBER, alpha=0.25)
    ax2.axvspan(pd.Timestamp("2023-10-15"), pd.Timestamp("2024-06-15"), color=CORAL, alpha=0.08)
    ax2.set_ylim(750, 2750)
    ax2.set_ylabel("9-Month Rain (mm)", color=TEXT_MAIN, fontsize=10.5, fontweight="bold")
    ax2.xaxis.set_major_locator(mdates.YearLocator())
    ax2.xaxis.set_major_formatter(mdates.DateFormatter("%Y"))
    ax2.legend(loc="lower left", facecolor="#ffffff", edgecolor=SPINE_COL, framealpha=0.96, fontsize=9.2)

    fig.suptitle(
        "Panama Canal Ship Traffic vs. Gatun Lake 9-Month Rainfall (2019 to 2026)",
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
        "When 9-month rainfall dropped well below normal in 2023, daily ship crossings fell sharply months later.",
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
    ax.scatter(
        glitches["date"],
        glitches["n_total"],
        color=CORAL,
        s=72,
        zorder=5,
        edgecolor="#ffffff",
        linewidth=0.8,
        label=f"{len(glitches)} impossible satellite errors (65 to 126 ships/day)",
    )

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
        f"Checking {len(df_hist):,} days of live data caught {len(glitches)} satellite error spikes before they could hurt our models.",
        color=TEXT_MUTED,
        fontsize=9.8,
    )
    plt.tight_layout(rect=[0.02, 0.02, 0.99, 0.86])
    fig.savefig(IMG_OUT_DIR / "l1_03_data_glitches.png", dpi=180, facecolor=BG_FIG)
    plt.close(fig)


def plot_test_set_backtest(test_df: pd.DataFrame, metrics_summary: dict) -> None:
    """Plot unseen 2024 test period (Jan to Aug 2024) showing drought low & recovery."""
    fig, ax = plt.subplots(figsize=(11.4, 5.1))
    fig.patch.set_facecolor(BG_FIG)
    style_ax(ax)

    df = test_df.copy()
    df["date"] = pd.to_datetime(df["date"])
    df["act_7"] = df["actual"].rolling(7, min_periods=3).mean()
    df["lr_7"] = df["Linear Regression"].rolling(7, min_periods=3).mean()

    sub = df[(df["date"] >= "2024-01-01") & (df["date"] <= "2024-08-31")].copy()
    margin = metrics_summary["error_band"]["margin_ships"]

    ax.fill_between(
        sub["date"],
        sub["band_low"],
        sub["band_high"],
        color=BLUE,
        alpha=0.14,
        label=f"Expected Daily Range (Linear Regression +/- {margin:.1f} ships)",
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
        label="Actual 7-Day Average",
    )
    ax.plot(
        sub["date"],
        sub["lr_7"],
        color=TEAL,
        linewidth=2.4,
        linestyle="--",
        label="Linear Regression Forecast (7-Day Avg, Unseen Test Data)",
    )

    mae_all = metrics_summary["production_model"]["test_daily_mae"]
    hit_all = metrics_summary["error_band"]["test_hit_rate_pct"]
    test_days = metrics_summary["test_days"]

    ax.text(
        0.018,
        0.055,
        f"Full Unseen Test (2024 to 2026, {test_days:,} days): Linear Regression Avg Error {mae_all:.2f} ships/day  |  Range Hit Rate: {hit_all:.1f}%",
        transform=ax.transAxes,
        fontsize=9.2,
        fontweight="bold",
        color=TEXT_MAIN,
        bbox=dict(boxstyle="round,pad=0.42", facecolor="#f0fdfa", edgecolor=TEAL, lw=1.2),
    )

    ax.set_ylim(11.5, 41.0)
    ax.set_ylabel("Ships Crossing per Day", color=TEXT_MAIN, fontsize=10.8, fontweight="bold")
    ax.xaxis.set_major_locator(mdates.MonthLocator(interval=1))
    ax.xaxis.set_major_formatter(mdates.DateFormatter("%b %Y"))
    ax.legend(loc="upper left", facecolor="#ffffff", edgecolor=SPINE_COL, framealpha=0.96, fontsize=9.1)

    fig.suptitle(
        "Unseen Test Set (Jan to Aug 2024): Linear Regression Tracking Drought & Recovery",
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
        "Trained only on 2019 to 2023, plain Linear Regression follows the 2024 low and steady recovery cleanly.",
        color=TEXT_MUTED,
        fontsize=9.6,
    )
    plt.tight_layout(rect=[0.02, 0.02, 0.99, 0.86])
    fig.savefig(IMG_OUT_DIR / "03_model_backtest.png", dpi=180, facecolor=BG_FIG)
    plt.close(fig)


def plot_simple_bottleneck_monitor(df_stress: pd.DataFrame, metrics_summary: dict) -> None:
    """Plot 14-day average ships/day directly against Normal / Below Average / Alert thresholds."""
    fig, ax = plt.subplots(figsize=(11.4, 4.9))
    fig.patch.set_facecolor(BG_FIG)
    style_ax(ax)

    s = df_stress.dropna(subset=["transits_14d"]).copy()
    bm = metrics_summary["bottleneck_monitor"]
    normal_mean = bm["normal_baseline_mean_ships"]
    below_line = bm["below_average_threshold_ships"]
    alert_line = bm["bottleneck_alert_threshold_ships"]
    alert_rate = bm["drought_crisis_window_alert_rate_pct"]

    ax.axhline(normal_mean, color=SLATE, linestyle=":", linewidth=1.3, label=f"Normal Baseline (14-Day Avg: {normal_mean:.1f} ships/day)")
    ax.axhline(below_line, color=AMBER, linestyle="--", linewidth=1.4, label=f"Below Average Line (14-Day Avg <= {below_line:.1f}, -1.8 SD)")
    ax.axhline(alert_line, color=CORAL, linestyle="--", linewidth=1.5, label=f"Bottleneck Alert Line (14-Day Avg <= {alert_line:.1f}, -3.0 SD)")
    ax.plot(s["date"], s["transits_14d"], color=BLUE, linewidth=2.0, label="14-Day Average Ships per Day")

    ax.fill_between(
        s["date"],
        s["transits_14d"],
        below_line,
        where=((s["transits_14d"] <= below_line) & (s["transits_14d"] > alert_line)),
        color=AMBER,
        alpha=0.22,
    )
    ax.fill_between(
        s["date"],
        s["transits_14d"],
        alert_line,
        where=(s["transits_14d"] <= alert_line),
        color=CORAL,
        alpha=0.28,
    )

    low_idx = s["transits_14d"].idxmin()
    low_date = s.loc[low_idx, "date"]
    low_val = float(s.loc[low_idx, "transits_14d"])
    ax.annotate(
        f"2023 to 2024 Drought Crisis\n{alert_rate:.1f}% of days flagged automatically",
        xy=(low_date, low_val),
        xytext=(pd.Timestamp("2020-07-01"), 19.2),
        color=TEXT_MAIN,
        fontsize=9.8,
        fontweight="bold",
        arrowprops=dict(arrowstyle="->", color=CORAL, lw=1.8),
        bbox=dict(boxstyle="round,pad=0.4", facecolor="#fff1f2", edgecolor=CORAL, lw=1.2),
    )

    ax.set_ylim(16.0, 39.5)
    ax.set_ylabel("14-Day Avg Ships per Day", color=TEXT_MAIN, fontsize=10.8, fontweight="bold")
    ax.xaxis.set_major_locator(mdates.YearLocator())
    ax.xaxis.set_major_formatter(mdates.DateFormatter("%Y"))
    ax.legend(loc="lower right", facecolor="#ffffff", edgecolor=SPINE_COL, framealpha=0.96, fontsize=9.0)

    fig.suptitle(
        "Simple Bottleneck Monitor: 14-Day Traffic vs. Normal Baseline (2019 to 2026)",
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
        "Using only the normal 2019 to 2022 mean and standard deviation (Z-score), alerts catch 92% of the drought with 0 false red alerts in 2025 to 2026.",
        color=TEXT_MUTED,
        fontsize=9.5,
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
    lr_mae = comp_map["Linear Regression"]["daily_mae"]
    mae_improvement_pct = round(((ma7_mae - lr_mae) / ma7_mae) * 100.0, 1)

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
            "gatun_rain_30d_mm": round(float(latest["rain_30d_mm"]), 1),
            "gatun_rain_270d_mm": round(float(latest["rain_270d_mm"]), 0),
            "pct_vs_normal": round(float(latest["pct_vs_normal"]), 1),
            "stress_status": str(latest["stress_status"]),
            "traffic_zscore": round(float(latest["traffic_zscore"]), 2),
        },
        "model_summary": {
            "model_name": metrics_summary["production_model"]["selected_production_model"],
            "observed_days_trained": quality_report["observed_days"],
            "test_days": metrics_summary["test_days"],
            "test_daily_mae": lr_mae,
            "test_daily_rmse": comp_map["Linear Regression"]["daily_rmse"],
            "test_daily_mape_pct": comp_map["Linear Regression"]["daily_mape_pct"],
            "test_weekly_avg_mae": comp_map["Linear Regression"]["weekly_avg_mae"],
            "vs_7d_ma_mae_improvement_pct": mae_improvement_pct,
            "error_margin_ships": metrics_summary["production_model"]["live_error_margin_ships"],
            "band_hit_rate_pct": metrics_summary["error_band"]["test_hit_rate_pct"],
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
    test_df = pd.read_csv(OUTPUTS_DIR / "test_predictions.csv", parse_dates=["date"])
    forecast_df = pd.read_csv(OUTPUTS_DIR / "live_forecast_14d.csv")

    with open(OUTPUTS_DIR / "metrics_summary.json", encoding="utf-8") as f:
        metrics_summary = json.load(f)
    with open(PROCESSED_DIR / "data_quality_report.json", encoding="utf-8") as f:
        quality_report = json.load(f)

    plot_water_vs_ships(df_stress)
    plot_vessel_counts_standalone(df_hist)
    plot_priority_slot_effect_standalone(df_hist)
    plot_data_glitches(df_hist)
    plot_test_set_backtest(test_df, metrics_summary)
    plot_simple_bottleneck_monitor(df_stress, metrics_summary)

    payload = export_web_forecast_json(df_stress, forecast_df, metrics_summary, quality_report)

    print(f"Generated 6 clean white-background charts in {IMG_OUT_DIR}")
    print(f"Exported live payload to {WEB_DATA_OUT} and {WEB_DATA_JS_OUT} (latest={payload['latest_observed_date']})")


if __name__ == "__main__":
    main()
