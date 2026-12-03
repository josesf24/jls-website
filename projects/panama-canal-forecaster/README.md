# Panama Canal Transit & Bottleneck Forecaster

An automated, zero-API-key Data Science pipeline that forecasts daily ship transits through the **Panama Canal** and detects drought-driven bottlenecks using live satellite ship tracking (**IMF PortWatch**) and **Gatun Lake** watershed hydrology (**Open-Meteo**).

## Pipeline Architecture

1. **`src/fetch_data.py`**: Pulls full daily Panama Canal ship counts and carrying capacity (DWT) from the IMF PortWatch ArcGIS REST API (`chokepoint2`, 2019 to present) plus historical and 14-day forecasted Gatun Lake weather (`9.15N, 79.92W`) from Open-Meteo.
2. **`src/clean_data.py`**: Enforces a continuous daily calendar, verifies accounting identities (`n_cargo + n_tanker == n_total`), and flags AIS satellite batch-reprocessing glitches (`> 48` ships/day).
3. **`src/features.py`**: Engineers 30 leakage-free features (`shift >= 1`) covering lag/rolling traffic signals, cyclical calendar features, Panama wet/dry seasonality, and multi-month Gatun watershed hydrology (`precipitation - ET0` net water balance over 90, 180, and 270 days).
4. **`src/train_evaluate.py`**: Runs 5-fold expanding-window walk-forward time-series cross-validation (2022 to 2026) comparing 5 classic models (`Baseline: 7-Day Moving Avg`, `Decision Tree`, `Random Forest`, `Linear Regression`, and `Ridge Regression`), selects **Ridge Regression** as the production model, builds transparent 80% error bands from the 10th and 90th percentiles of Ridge residuals, and runs an Isolation Forest + Z-Score bottleneck stress detector (Normal `< 45`, Below Average `45 to 69`, Bottleneck Alert `70+`).
5. **`src/generate_outputs.py`**: Saves clean white-background figures to `assets/images/projects/panama-canal/` and exports `assets/data/panama-canal-forecast.json` (plus `panama-canal-forecast.js` for local preview) for the live portfolio chart.

## Quickstart

```bash
pip install -r projects/panama-canal-forecaster/requirements.txt
python3 projects/panama-canal-forecaster/src/run_pipeline.py
```

## Automation

Scheduled via `.github/workflows/update-panama-canal.yml` to refresh automatically every Wednesday and Sunday at 07:00 UTC (after IMF PortWatch's weekly Tuesday release) and on manual dispatch.
