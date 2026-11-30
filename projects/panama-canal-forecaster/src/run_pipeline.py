"""
Single-command end-to-end pipeline for the Panama Canal Transit & Bottleneck Forecaster.
Used locally and by GitHub Actions (.github/workflows/update-panama-canal.yml).
"""

from __future__ import annotations

import sys
from pathlib import Path

SRC_DIR = Path(__file__).resolve().parent
if str(SRC_DIR) not in sys.path:
    sys.path.insert(0, str(SRC_DIR))

import clean_data
import fetch_data
import generate_outputs
import train_evaluate


def main() -> None:
    print("=== [1/4] Fetching Live APIs (IMF PortWatch + Open-Meteo) ===")
    fetch_data.main()

    print("\n=== [2/4] Cleaning, Auditing & Aligning Dataset ===")
    clean_data.clean_and_merge()

    print("\n=== [3/4] Backtesting, Anomaly Detection & 14-Day Forecasting ===")
    train_evaluate.main()

    print("\n=== [4/4] Generating Portfolio Charts & Live forecast.json ===")
    generate_outputs.main()
    print("\nPipeline completed successfully.")


if __name__ == "__main__":
    main()
