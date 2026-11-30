# Panama Canal Transit & Bottleneck Forecaster

An automated, zero-API-key Data Science pipeline that forecasts daily ship transits through the **Panama Canal** and detects drought-driven bottlenecks using live satellite ship tracking (**IMF PortWatch**) and **Gatun Lake** watershed hydrology (**Open-Meteo**).

## Pipeline Architecture

1. **`src/fetch_data.py`** — Pulls full daily Panama Canal ship counts & carrying capacity (DWT) from the IMF PortWatch ArcGIS REST API (`chokepoint2`, 2019–present) plus historical & 14-day forecasted Gatun Lake weather (`9.15°N, 79.92°W`) from Open-Meteo.
2. **`src/clean_data.py`** — Enforces a continuous daily calendar, verifies accounting identities (`n_cargo + n_tanker == n_total`), and flags AIS satellite batch-reprocessing glitches (`> 48` ships/day).
3. **`src/features.py`** — Engineers leakage-free lag/rolling traffic features, cyclical calendar features, Panama wet/dry seasonality, and multi-month Gatun watershed hydrology (`precipitation - ET₀` net water balance over 90/180/270 days).
4. **`src/train_evaluate.py`** — Runs 5-fold expanding-window walk-forward time-series cross-validation (2022–2026), benchmarks baselines vs. Ridge, Random Forest, HistGradientBoosting, and an ensemble, fits quantile models (P10/P50/P90) for 80% prediction intervals, computes permutation feature importance, and runs an Isolation Forest + Z-Score bottleneck stress detector.
5. **`src/generate_outputs.py`** — Saves dark-theme visual figures to `assets/images/projects/panama-canal/` and exports `assets/data/panama-canal-forecast.json` for the live portfolio chart.

## Quickstart

```bash
pip install -r projects/panama-canal-forecaster/requirements.txt
python3 projects/panama-canal-forecaster/src/run_pipeline.py
```

## Automation

Scheduled via `.github/workflows/update-panama-canal.yml` to refresh automatically every Wednesday (after IMF PortWatch's weekly Tuesday release) and on manual dispatch.
