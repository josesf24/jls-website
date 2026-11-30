"""
Generate crisp, publication-grade white-background portfolio charts:
  - 4 simple, single-idea charts for Level 1 ("No Tech Needed"):
      l1_01_drought_story.png
      l1_02_ships_hit.png
      l1_03_data_glitches.png
      l1_04_forecast_accuracy.png
  - 4 detailed analytical charts for Levels 2 & 3:
      01_transits_and_drought.png
      02_vessel_mix_shift.png
      03_model_backtest.png
      04_anomalies_and_drivers.png

Also exports the live JSON payload (`assets/data/panama-canal-forecast.json`)
consumed by the interactive Chart.js widget on the portfolio website.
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

# Clean Editorial White-Background Palette
BG_FIG = "#ffffff"
BG_AX = "#ffffff"
TEXT_MAIN = "#0f172a"
TEXT_MUTED = "#475569"
GRID_COL = "#e2e8f0"
SPINE_COL = "#cbd5e1"
TEAL = "#0d9488"
TEAL_LIGHT = "#5eead4"
BLUE = "#0284c7"
AMBER = "#d97706"
CORAL = "#e11d48"
VIOLET = "#7c3aed"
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


# ============================================================================
# LEVEL 1 CHARTS — Simple, single-idea, plain-English storytelling visuals
# ============================================================================

def plot_l1_drought_story(df_stress: pd.DataFrame) -> None:
    fig, ax = plt.subplots(figsize=(11.2, 5.0))
    fig.patch.set_facecolor(BG_FIG)
    style_ax(ax)

    dates = df_stress["date"]
    roll30 = df_stress["n_total_clean"].rolling(30, min_periods=14).mean()
    normal_avg = float(df_stress[df_stress["date"] < "2023-01-01"]["n_total_clean"].mean())

    ax.axvspan(
        pd.Timestamp("2023-10-15"),
        pd.Timestamp("2024-06-15"),
        color=CORAL,
        alpha=0.10,
        label="2023–2024 El Niño drought squeeze",
    )
    ax.axhline(normal_avg, color=SLATE, linestyle=":", linewidth=1.4, label=f"Normal pre-drought average (~{normal_avg:.0f} ships/day)")
    ax.plot(dates, roll30, color=TEAL, linewidth=2.8, label="Panama Canal ships/day (30-day average)")

    # Highlight drought low
    trough_idx = roll30.idxmin()
    trough_date = dates.loc[trough_idx]
    trough_val = float(roll30.loc[trough_idx])
    ax.scatter([trough_date], [trough_val], color=CORAL, s=75, zorder=5)
    ax.annotate(
        f"Drought Low: {trough_val:.0f} ships/day\n(Jan 2024 — down ~41%)",
        xy=(trough_date, trough_val),
        xytext=(pd.Timestamp("2021-08-01"), 19.2),
        color=TEXT_MAIN,
        fontsize=10.5,
        fontweight="bold",
        arrowprops=dict(arrowstyle="->", color=CORAL, lw=2.0),
        bbox=dict(boxstyle="round,pad=0.45", facecolor="#fff1f2", edgecolor=CORAL, lw=1.3),
    )

    ax.set_ylim(16, 40)
    ax.set_ylabel("Ships Crossing per Day", color=TEXT_MAIN, fontsize=11, fontweight="bold")
    ax.xaxis.set_major_locator(mdates.YearLocator())
    ax.xaxis.set_major_formatter(mdates.DateFormatter("%Y"))
    ax.legend(loc="upper right", facecolor="#ffffff", edgecolor=SPINE_COL, framealpha=0.95, fontsize=9.5)

    fig.suptitle(
        "How Months of Low Rainfall Cut Panama Canal Ship Traffic",
        x=0.06,
        y=0.96,
        ha="left",
        color=TEXT_MAIN,
        fontsize=14,
        fontweight="bold",
    )
    fig.text(
        0.06,
        0.90,
        "In 2023, rainfall over Gatun Lake fell ~23% below normal — months later, daily crossings dropped from ~32 to 19 ships/day.",
        color=TEXT_MUTED,
        fontsize=10,
    )
    fig.text(
        0.06,
        0.02,
        "Source: IMF PortWatch satellite ship tracking (2019–2026).",
        color=SLATE,
        fontsize=8.5,
    )
    plt.tight_layout(rect=[0.02, 0.04, 0.99, 0.87])
    fig.savefig(IMG_OUT_DIR / "l1_01_drought_story.png", dpi=180, facecolor=BG_FIG)
    plt.close(fig)


def plot_l1_ships_hit(df_hist: pd.DataFrame) -> None:
    df = df_hist.copy()
    base_22 = df[df["date"].dt.year == 2022]
    peak_24 = df[(df["date"] >= "2024-01-01") & (df["date"] <= "2024-04-30")]

    items = [
        ("n_dry_bulk_clean", "Grain, Coal & Dry Bulk", "Hit hardest — forced onto longer routes"),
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
    ax.set_xlim(-92, 36)
    ax.set_xlabel("Change in Daily Crossings (Jan–Apr 2024 Drought Peak vs. Normal 2022)", color=TEXT_MAIN, fontsize=10.5, fontweight="bold")

    for i, (p, note) in enumerate(zip(pcts, notes)):
        ax.text(p - 2.2, i, f"{p:.0f}%", va="center", ha="right", color=TEXT_MAIN, fontsize=11.5, fontweight="bold")
        if note:
            ax.text(2.2, i, f"← {note}", va="center", ha="left", color=TEXT_MUTED, fontsize=9.8, style="italic")

    fig.suptitle(
        "Not Every Ship Type Felt the Drought Equally",
        x=0.04,
        y=0.96,
        ha="left",
        color=TEXT_MAIN,
        fontsize=14,
        fontweight="bold",
    )
    fig.text(
        0.04,
        0.895,
        "Container ships carrying store goods paid extra for reserved slots, while grain and bulk cargo took the biggest cut.",
        color=TEXT_MUTED,
        fontsize=10,
    )
    plt.tight_layout(rect=[0.01, 0.02, 0.99, 0.86])
    fig.savefig(IMG_OUT_DIR / "l1_02_ships_hit.png", dpi=180, facecolor=BG_FIG)
    plt.close(fig)


def plot_l1_data_glitches(df_hist: pd.DataFrame) -> None:
    fig, ax = plt.subplots(figsize=(11.2, 4.7))
    fig.patch.set_facecolor(BG_FIG)
    style_ax(ax)

    normal = df_hist[~df_hist["is_ais_artifact"]]
    glitches = df_hist[df_hist["is_ais_artifact"]]

    ax.scatter(normal["date"], normal["n_total"], color=TEAL, alpha=0.30, s=12, label="Normal satellite readings (15–43 ships/day)")
    ax.axhline(48, color=AMBER, linestyle="--", linewidth=1.6, label="Realistic Canal physical limit (~43–48 ships/day)")
    ax.scatter(glitches["date"], glitches["n_total"], color=CORAL, s=70, zorder=5, edgecolor="#ffffff", linewidth=0.8, label=f"{len(glitches)} impossible satellite glitches (65–126 ships/day)")

    top_row = glitches.loc[glitches["n_total"].idxmax()]
    ax.annotate(
        f"Glitch spike: {int(top_row['n_total'])} ships in 1 day!\n(Physically impossible for Canal locks)",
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
        "Why Real-World Satellite Data Has to Be Cleaned First",
        x=0.06,
        y=0.96,
        ha="left",
        color=TEXT_MAIN,
        fontsize=14,
        fontweight="bold",
    )
    fig.text(
        0.06,
        0.895,
        "Auditing 2,883 days of live data caught 9 sensor-glitch spikes before they could distort our forecasting model.",
        color=TEXT_MUTED,
        fontsize=10,
    )
    plt.tight_layout(rect=[0.02, 0.02, 0.99, 0.86])
    fig.savefig(IMG_OUT_DIR / "l1_03_data_glitches.png", dpi=180, facecolor=BG_FIG)
    plt.close(fig)


def plot_l1_forecast_accuracy(oof_df: pd.DataFrame, metrics_summary: dict) -> None:
    fig, ax = plt.subplots(figsize=(11.2, 4.9))
    fig.patch.set_facecolor(BG_FIG)
    style_ax(ax)

    df = oof_df.copy()
    df["date"] = pd.to_datetime(df["date"])
    sub = df[df["date"] >= "2023-09-01"].copy()
    sub["act_7"] = sub["actual"].rolling(7).mean()
    sub["ens_7"] = sub["Ensemble: Ridge + HistGBM"].rolling(7).mean()
    sub["p10_7"] = sub["q_p10"].rolling(7).mean()
    sub["p90_7"] = sub["q_p90"].rolling(7).mean()

    ax.fill_between(sub["date"], sub["p10_7"], sub["p90_7"], color=BLUE, alpha=0.14, label="Expected range (8 out of 10 real days land inside)")
    ax.plot(sub["date"], sub["act_7"], color=TEXT_MAIN, linewidth=2.2, label="Actual ship traffic (7-day avg)")
    ax.plot(sub["date"], sub["ens_7"], color=TEAL, linewidth=2.2, linestyle="--", label="Model prediction (made using only past data)")

    mae_val = metrics_summary["production_model"]["blend_oof_daily_mae"]
    cov_val = metrics_summary["quantile_interval_80pct"]["empirical_coverage_pct"]
    alert_val = metrics_summary["anomaly_detection"]["drought_crisis_window_alert_rate_pct"]

    ax.text(
        0.02,
        0.06,
        f"Tested on real years (2022–2026)  •  Avg error: ±{mae_val:.1f} ships/day  •  Range hit rate: {cov_val:.0f}%  •  Drought alerts caught: {alert_val:.0f}%",
        transform=ax.transAxes,
        fontsize=9.5,
        fontweight="bold",
        color=TEXT_MAIN,
        bbox=dict(boxstyle="round,pad=0.45", facecolor="#f0fdfa", edgecolor=TEAL, lw=1.2),
    )

    ax.set_ylim(14.0, 41.0)
    ax.set_ylabel("Ships per Day (Weekly Average)", color=TEXT_MAIN, fontsize=10.5, fontweight="bold")
    ax.xaxis.set_major_locator(mdates.MonthLocator(interval=5))
    ax.xaxis.set_major_formatter(mdates.DateFormatter("%b %Y"))
    ax.legend(loc="upper left", facecolor="#ffffff", edgecolor=SPINE_COL, framealpha=0.95, fontsize=9.5)

    fig.suptitle(
        "How Closely Our Forecast Tracks Real Panama Canal Traffic",
        x=0.06,
        y=0.96,
        ha="left",
        color=TEXT_MAIN,
        fontsize=14,
        fontweight="bold",
    )
    fig.text(
        0.06,
        0.895,
        "Even through the sudden 2024 drought drop and recovery, the forecast closely follows actual crossings within its expected range.",
        color=TEXT_MUTED,
        fontsize=10,
    )
    plt.tight_layout(rect=[0.02, 0.02, 0.99, 0.86])
    fig.savefig(IMG_OUT_DIR / "l1_04_forecast_accuracy.png", dpi=180, facecolor=BG_FIG)
    plt.close(fig)


# ============================================================================
# LEVEL 2 & 3 CHARTS — Technical, white-background analytical visuals
# ============================================================================

def plot_transits_and_drought(df_stress: pd.DataFrame) -> None:
    fig, (ax1, ax2) = plt.subplots(
        2, 1, figsize=(11.5, 6.8), sharex=True, gridspec_kw={"height_ratios": [2.2, 1.1]}
    )
    fig.patch.set_facecolor(BG_FIG)

    dates = df_stress["date"]
    roll30 = df_stress["n_total_clean"].rolling(30, min_periods=14).mean()

    style_ax(ax1)
    ax1.axvspan(
        pd.Timestamp("2023-10-15"),
        pd.Timestamp("2024-06-15"),
        color=CORAL,
        alpha=0.12,
        label="2023–2024 El Niño Drought Squeeze",
    )
    ax1.plot(dates, df_stress["n_total_clean"], color=SLATE, alpha=0.28, linewidth=0.8, label="Daily Transits (Cleaned)")
    ax1.plot(dates, roll30, color=TEAL, linewidth=2.4, label="30-Day Rolling Average")

    trough_idx = roll30.idxmin()
    trough_date = dates.loc[trough_idx]
    trough_val = roll30.loc[trough_idx]
    ax1.annotate(
        f"Drought Low: {trough_val:.1f} ships/day\n({trough_date.strftime('%b %Y')})",
        xy=(trough_date, trough_val),
        xytext=(pd.Timestamp("2022-04-01"), 17.5),
        color=TEXT_MAIN,
        fontsize=9.5,
        fontweight="bold",
        arrowprops=dict(arrowstyle="->", color=CORAL, lw=1.6),
        bbox=dict(boxstyle="round,pad=0.35", facecolor="#fff1f2", edgecolor=CORAL, lw=1.1),
    )

    ax1.set_ylabel("Daily Ship Transits", color=TEXT_MAIN, fontsize=10.5, fontweight="bold")
    ax1.set_title(
        "Panama Canal Daily Ship Transits vs. Gatun Lake Watershed Water Balance (2019–2026)",
        color=TEXT_MAIN,
        fontsize=12.5,
        fontweight="bold",
        pad=12,
        loc="left",
    )
    ax1.legend(loc="upper right", facecolor="#ffffff", edgecolor=SPINE_COL, labelcolor=TEXT_MAIN, fontsize=9)
    ax1.set_ylim(13, 44)

    style_ax(ax2)
    wb = df_stress["water_bal_270d"]
    ax2.axhline(0, color=TEXT_MUTED, linewidth=0.9, linestyle=":")
    ax2.plot(dates, wb, color=BLUE, linewidth=1.9, label="270-Day Net Water Balance (Rain − ET₀)")
    ax2.fill_between(dates, wb, 0, where=(wb >= 0), color=BLUE, alpha=0.14)
    ax2.fill_between(dates, wb, 0, where=(wb < 0), color=AMBER, alpha=0.22)
    ax2.axvspan(pd.Timestamp("2023-10-15"), pd.Timestamp("2024-06-15"), color=CORAL, alpha=0.09)
    ax2.set_ylabel("270d Rain − ET₀ (mm)", color=TEXT_MAIN, fontsize=10, fontweight="bold")
    ax2.xaxis.set_major_locator(mdates.YearLocator())
    ax2.xaxis.set_major_formatter(mdates.DateFormatter("%Y"))
    ax2.legend(loc="lower left", facecolor="#ffffff", edgecolor=SPINE_COL, labelcolor=TEXT_MAIN, fontsize=9)

    fig.text(
        0.012,
        0.012,
        "Sources: IMF PortWatch (chokepoint2, AIS) & Open-Meteo Gatun Lake Watershed (9.15°N, 79.92°W). 9 AIS spike glitch days (>48 ships) cleaned.",
        color=TEXT_MUTED,
        fontsize=8.3,
    )
    plt.tight_layout(rect=[0, 0.03, 1, 1])
    fig.savefig(IMG_OUT_DIR / "01_transits_and_drought.png", dpi=180, facecolor=BG_FIG)
    plt.close(fig)


def plot_vessel_mix_shift(df_hist: pd.DataFrame) -> None:
    df = df_hist.copy()
    df["year"] = df["date"].dt.year
    periods = {
        "Pre-Drought\n(2022)": df[df["year"] == 2022],
        "Drought Peak\n(Jan–Apr 2024)": df[(df["date"] >= "2024-01-01") & (df["date"] <= "2024-04-30")],
        "Recovery\n(2025–2026)": df[df["year"] >= 2025],
    }

    vessel_map = [
        ("n_tanker_clean", "Tankers", BLUE),
        ("n_container_clean", "Containers", TEAL),
        ("n_dry_bulk_clean", "Dry Bulk", CORAL),
        ("n_general_cargo_clean", "General\nCargo", AMBER),
        ("n_roro_clean", "Ro-Ro\n(Vehicles)", VIOLET),
    ]

    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11.5, 4.9), gridspec_kw={"width_ratios": [1.35, 1.0]})
    fig.patch.set_facecolor(BG_FIG)

    style_ax(ax1)
    x = np.arange(len(vessel_map))
    w = 0.25
    period_colors = [SLATE, CORAL, TEAL]
    for i, (pname, sub) in enumerate(periods.items()):
        vals = [sub[col].mean() for col, _, _ in vessel_map]
        bars = ax1.bar(x + (i - 1) * w, vals, width=w, label=pname, color=period_colors[i], edgecolor="#ffffff")
        for b, v in zip(bars, vals):
            ax1.text(
                b.get_x() + b.get_width() / 2,
                v + 0.25,
                f"{v:.1f}",
                ha="center",
                va="bottom",
                color=TEXT_MAIN,
                fontsize=8.3,
                fontweight="bold",
            )

    ax1.set_xticks(x)
    ax1.set_xticklabels([label for _, label, _ in vessel_map], color=TEXT_MAIN, fontsize=9.5)
    ax1.set_ylabel("Average Ships per Day", color=TEXT_MAIN, fontsize=10, fontweight="bold")
    ax1.set_title("Which Ship Types Absorbed the Drought Shock?", color=TEXT_MAIN, fontsize=11.5, fontweight="bold", loc="left", pad=10)
    ax1.legend(facecolor="#ffffff", edgecolor=SPINE_COL, labelcolor=TEXT_MAIN, fontsize=8.8)
    ax1.set_ylim(0, 16)

    style_ax(ax2)
    base_22 = periods["Pre-Drought\n(2022)"]
    peak_24 = periods["Drought Peak\n(Jan–Apr 2024)"]
    labels = [label for _, label, _ in vessel_map]
    pct_changes = [
        ((peak_24[col].mean() - base_22[col].mean()) / max(base_22[col].mean(), 1e-6)) * 100.0
        for col, _, _ in vessel_map
    ]
    y_pos = np.arange(len(labels))
    bar_cols = [CORAL if p < -25 else (AMBER if p < -5 else TEAL) for p in pct_changes]
    ax2.barh(y_pos, pct_changes, color=bar_cols, height=0.55)
    ax2.axvline(0, color=TEXT_MAIN, linewidth=1.0)
    ax2.set_yticks(y_pos)
    ax2.set_yticklabels(labels, color=TEXT_MAIN, fontsize=9.5)
    ax2.invert_yaxis()
    ax2.set_xlabel("% Change (Jan–Apr 2024 vs. 2022 Baseline)", color=TEXT_MAIN, fontsize=9.5, fontweight="bold")
    ax2.set_title("Priority Slot Effect (% Change)", color=TEXT_MAIN, fontsize=11.5, fontweight="bold", loc="left", pad=10)
    ax2.set_xlim(-98, 12)

    for idx, p in enumerate(pct_changes):
        offset = -2.8 if p < 0 else 2.0
        ha = "right" if p < 0 else "left"
        ax2.text(p + offset, idx, f"{p:+.1f}%", va="center", ha=ha, color=TEXT_MAIN, fontsize=9.2, fontweight="bold")

    plt.tight_layout()
    fig.savefig(IMG_OUT_DIR / "02_vessel_mix_shift.png", dpi=180, facecolor=BG_FIG)
    plt.close(fig)


def plot_model_backtest(oof_df: pd.DataFrame, metrics_summary: dict) -> None:
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11.8, 4.9), gridspec_kw={"width_ratios": [1.55, 1.0]})
    fig.patch.set_facecolor(BG_FIG)

    style_ax(ax1)
    df = oof_df.copy()
    df["date"] = pd.to_datetime(df["date"])
    df["ensemble"] = df["Ensemble: Ridge + HistGBM"]
    sub = df[df["date"] >= "2023-06-01"].copy()
    sub["act_7"] = sub["actual"].rolling(7).mean()
    sub["ens_7"] = sub["ensemble"].rolling(7).mean()
    sub["p10_7"] = sub["q_p10"].rolling(7).mean()
    sub["p90_7"] = sub["q_p90"].rolling(7).mean()

    ax1.fill_between(sub["date"], sub["p10_7"], sub["p90_7"], color=BLUE, alpha=0.14, label="80% Quantile Band (P10–P90)")
    ax1.plot(sub["date"], sub["act_7"], color=TEXT_MAIN, linewidth=1.7, alpha=0.92, label="Actual (7-Day Avg)")
    ax1.plot(sub["date"], sub["ens_7"], color=TEAL, linewidth=1.9, linestyle="--", label="Out-of-Sample Forecast (7-Day Avg)")
    ax1.set_title("Walk-Forward Out-of-Sample Backtest (2023–2026)", color=TEXT_MAIN, fontsize=11.5, fontweight="bold", loc="left", pad=10)
    ax1.set_ylabel("Ships / Day (7-Day Rolling Avg)", color=TEXT_MAIN, fontsize=9.8, fontweight="bold")
    ax1.xaxis.set_major_locator(mdates.MonthLocator(interval=6))
    ax1.xaxis.set_major_formatter(mdates.DateFormatter("%b %Y"))
    ax1.legend(loc="lower right", facecolor="#ffffff", edgecolor=SPINE_COL, labelcolor=TEXT_MAIN, fontsize=8.5)

    style_ax(ax2)
    comp = pd.DataFrame(metrics_summary["model_comparison"]).sort_values("daily_mae", ascending=True)
    y = np.arange(len(comp))
    colors = [
        TEAL if "Ensemble" in m else (BLUE if "Baseline" not in m else SLATE)
        for m in comp["model"]
    ]
    ax2.barh(y, comp["daily_mae"], color=colors, height=0.58)
    ax2.set_yticks(y)
    ax2.set_yticklabels(comp["model"], color=TEXT_MAIN, fontsize=8.8)
    ax2.invert_yaxis()
    ax2.set_xlabel("Out-of-Sample Daily MAE (Ships/Day)", color=TEXT_MAIN, fontsize=9, fontweight="bold")
    ax2.set_title("5-Fold Walk-Forward CV Benchmark", color=TEXT_MAIN, fontsize=11.5, fontweight="bold", loc="left", pad=10)
    ax2.set_xlim(0, comp["daily_mae"].max() * 1.24)

    for i, val in enumerate(comp["daily_mae"]):
        ax2.text(val + 0.06, i, f"{val:.2f}", va="center", color=TEXT_MAIN, fontsize=9, fontweight="bold")

    plt.tight_layout()
    fig.savefig(IMG_OUT_DIR / "03_model_backtest.png", dpi=180, facecolor=BG_FIG)
    plt.close(fig)


def plot_anomalies_and_drivers(df_stress: pd.DataFrame, imp_df: pd.DataFrame) -> None:
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11.8, 4.9), gridspec_kw={"width_ratios": [1.35, 1.0]})
    fig.patch.set_facecolor(BG_FIG)

    style_ax(ax1)
    s = df_stress.dropna(subset=["stress_index"]).copy()
    ax1.axhline(60, color=CORAL, linestyle="--", linewidth=1.2, label="Bottleneck Alert Threshold (60)")
    ax1.axhline(35, color=AMBER, linestyle=":", linewidth=1.2, label="Elevated Stress Threshold (35)")
    ax1.plot(s["date"], s["stress_index"], color=BLUE, linewidth=1.6, label="Canal Stress Index (0–100)")
    ax1.fill_between(s["date"], s["stress_index"], 60, where=(s["stress_index"] >= 60), color=CORAL, alpha=0.28)
    ax1.fill_between(
        s["date"],
        s["stress_index"],
        35,
        where=((s["stress_index"] >= 35) & (s["stress_index"] < 60)),
        color=AMBER,
        alpha=0.18,
    )
    ax1.set_ylim(0, 105)
    ax1.set_ylabel("Stress Index (0–100)", color=TEXT_MAIN, fontsize=10, fontweight="bold")
    ax1.set_title("Isolation Forest + Z-Score Bottleneck Detector", color=TEXT_MAIN, fontsize=11.5, fontweight="bold", loc="left", pad=10)
    ax1.xaxis.set_major_locator(mdates.YearLocator())
    ax1.xaxis.set_major_formatter(mdates.DateFormatter("%Y"))
    ax1.legend(loc="upper left", facecolor="#ffffff", edgecolor=SPINE_COL, labelcolor=TEXT_MAIN, fontsize=8.3)

    style_ax(ax2)
    top10 = imp_df[imp_df["feature"] != "roll_mean_14"].head(9).copy()
    pretty_names = {
        "ewm_mean_7": "7-Day EWM Transits",
        "ewm_mean_21": "21-Day EWM Transits",
        "roll_mean_7": "7-Day Rolling Mean",
        "roll_mean_14": "14-Day Rolling Mean",
        "roll_mean_30": "30-Day Rolling Mean",
        "roll_mean_60": "60-Day Rolling Mean",
        "lag_1": "Yesterday Transits (t-1)",
        "lag_2": "2-Day Lag Transits",
        "lag_3": "3-Day Lag Transits",
        "lag_7": "7-Day Lag Transits",
        "lag_14": "14-Day Lag Transits",
        "lag_28": "28-Day Lag Transits",
        "dow_sin": "Day-of-Week (sin)",
        "dow_cos": "Day-of-Week (cos)",
        "doy_sin": "Seasonality (Day of Year)",
        "doy_cos": "Seasonality (Annual Cos)",
        "is_tuesday": "Tuesday Effect",
        "is_dry_season": "Dry Season Flag (Jan–Apr)",
        "rain_30d": "Gatun 30d Rainfall",
        "rain_90d": "Gatun 90d Rainfall",
        "rain_180d": "Gatun 180d Rainfall",
        "rain_270d": "Gatun 270d Rainfall",
        "water_bal_90d": "90d Net Water Balance",
        "water_bal_180d": "180d Net Water Balance",
        "water_bal_270d": "270d Net Water Balance",
        "temp_mean_30d": "30d Mean Temperature",
        "dry_days_30d": "Dry Days in Last 30d",
        "momentum_7_vs_30": "7d vs 30d Momentum",
        "momentum_14_vs_60": "14d vs 60d Momentum",
        "roll_std_14": "14d Traffic Volatility",
    }
    top10["label"] = top10["feature"].map(lambda k: pretty_names.get(k, k))
    y = np.arange(len(top10))
    colors = [
        BLUE if ("rain" in f or "water_bal" in f or "temp" in f or "dry" in f) else TEAL
        for f in top10["feature"]
    ]
    ax2.barh(y, top10["importance_mae_increase"], xerr=top10["importance_std"], color=colors, height=0.58, ecolor=SLATE, capsize=2.5)
    ax2.axvline(0, color=TEXT_MUTED, linewidth=0.8)
    ax2.set_yticks(y)
    ax2.set_yticklabels(top10["label"], color=TEXT_MAIN, fontsize=8.8)
    ax2.invert_yaxis()
    ax2.set_xlabel("Incremental MAE Gain Over 14d Anchor", color=TEXT_MAIN, fontsize=9, fontweight="bold")
    ax2.set_title("Residual Model Feature Drivers", color=TEXT_MAIN, fontsize=11.5, fontweight="bold", loc="left", pad=10)

    plt.tight_layout()
    fig.savefig(IMG_OUT_DIR / "04_anomalies_and_drivers.png", dpi=180, facecolor=BG_FIG)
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
    naive_mae = comp_map["Baseline: Naive (t-1)"]["daily_mae"]
    ens_mae = comp_map["Ensemble: Ridge + HistGBM"]["daily_mae"]
    mae_improvement_pct = round(((naive_mae - ens_mae) / naive_mae) * 100.0, 1)

    payload = {
        "updated_at_utc": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
        "sources": {
            "transits": "IMF PortWatch (chokepoint2, Satellite AIS)",
            "weather": "Open-Meteo Archive & Forecast (Gatun Lake 9.15°N, 79.92°W)",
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
            "oof_daily_mae": ens_mae,
            "oof_daily_rmse": comp_map["Ensemble: Ridge + HistGBM"]["daily_rmse"],
            "oof_daily_mape_pct": comp_map["Ensemble: Ridge + HistGBM"]["daily_mape_pct"],
            "oof_weekly_avg_mae": comp_map["Ensemble: Ridge + HistGBM"]["weekly_avg_mae"],
            "vs_naive_mae_improvement_pct": mae_improvement_pct,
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
    with open(WEB_DATA_OUT, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)
    return payload


def main() -> None:
    IMG_OUT_DIR.mkdir(parents=True, exist_ok=True)

    df_hist = pd.read_csv(PROCESSED_DIR / "canal_daily_clean.csv", parse_dates=["date"])
    df_stress = pd.read_csv(OUTPUTS_DIR / "canal_stress_history.csv", parse_dates=["date"])
    oof_df = pd.read_csv(OUTPUTS_DIR / "oof_backtest_predictions.csv", parse_dates=["date"])
    imp_df = pd.read_csv(OUTPUTS_DIR / "feature_importance.csv")
    forecast_df = pd.read_csv(OUTPUTS_DIR / "live_forecast_14d.csv")

    with open(OUTPUTS_DIR / "metrics_summary.json", encoding="utf-8") as f:
        metrics_summary = json.load(f)
    with open(PROCESSED_DIR / "data_quality_report.json", encoding="utf-8") as f:
        quality_report = json.load(f)

    # Level 1 simple white-background story charts
    plot_l1_drought_story(df_stress)
    plot_l1_ships_hit(df_hist)
    plot_l1_data_glitches(df_hist)
    plot_l1_forecast_accuracy(oof_df, metrics_summary)

    # Level 2 & 3 analytical white-background charts
    plot_transits_and_drought(df_stress)
    plot_vessel_mix_shift(df_hist)
    plot_model_backtest(oof_df, metrics_summary)
    plot_anomalies_and_drivers(df_stress, imp_df)

    payload = export_web_forecast_json(df_stress, forecast_df, metrics_summary, quality_report)

    print(f"Generated 8 white-background charts (4 Level 1 + 4 technical) in {IMG_OUT_DIR}")
    print(f"Exported live web payload to {WEB_DATA_OUT} (latest={payload['latest_observed_date']}, status={payload['kpis']['stress_status']})")


if __name__ == "__main__":
    main()
