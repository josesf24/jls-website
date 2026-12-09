# Panama Canal Transit & Bottleneck Forecaster

An automated, zero-API-key Data Science pipeline that forecasts daily ship transits through the **Panama Canal** and monitors drought-driven bottlenecks using live satellite ship tracking (**IMF PortWatch**) and **Gatun Lake** rainfall (**Open-Meteo**).

## Pipeline Architecture

1. **`src/fetch_data.py`**: Pulls full daily Panama Canal ship counts and carrying capacity (DWT) from the IMF PortWatch ArcGIS REST API (`chokepoint2`, 2019 to present) plus historical and 14-day forecasted Gatun Lake weather (`9.15N, 79.92W`) from Open-Meteo.
2. **`src/clean_data.py`**: Enforces a continuous daily calendar, verifies accounting identities (`n_cargo + n_tanker == n_total`), and flags AIS satellite batch-reprocessing glitches (`> 48` ships/day).
3. **`src/features.py`**: Builds 7 simple, leak-free features (`ships_yesterday`, `avg_ships_7d`, `avg_ships_30d`, `rain_30d_mm`, `rain_270d_mm`, `day_of_week`, `is_dry_season`) using only past ship counts, Gatun Lake rainfall, and the calendar.
4. **`src/train_evaluate.py`**: Splits data chronologically (`Train: 2019 to 2023`, `Test: 2024 to present`), compares 4 classic models (`Baseline: 7-Day Moving Avg`, `Decision Tree`, `Random Forest`, and `Linear Regression`), selects **Linear Regression** as the production model, draws a transparent `+/- 1.5 SD` expected error band, and monitors bottlenecks using the 14-day traffic Z-score against the healthy 2019 to 2022 baseline (`Normal > 28.1`, `Below Average 25.4 to 28.1`, `Bottleneck Alert <= 25.4` ships/day).
5. **`src/generate_outputs.py`**: Saves clean white-background charts to `assets/images/projects/panama-canal/` and exports `assets/data/panama-canal-forecast.json` (plus `panama-canal-forecast.js` for local preview) for the live portfolio dashboard.

## Quickstart

```bash
pip install -r projects/panama-canal-forecaster/requirements.txt
python3 projects/panama-canal-forecaster/src/run_pipeline.py
```

## Automation

Scheduled via `.github/workflows/update-panama-canal.yml` to refresh automatically every Wednesday and Sunday at 07:00 UTC (after IMF PortWatch's weekly Tuesday release) and on manual dispatch.
