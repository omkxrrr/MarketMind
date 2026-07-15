import os
from pathlib import Path

import joblib
import pandas as pd
import requests
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report

from indicators import add_indicators


FEATURES = [
    "Open",
    "High",
    "Low",
    "Close",
    "Volume",
    "MA7",
    "MA14",
    "MA50",
    "RSI",
    "MACD",
    "DailyReturn",
    "VolumeChange",
    "Volatility",
]


def fetch_ohlcv(symbol: str, exchange: str = "NASDAQ", outputsize: int = 1000) -> pd.DataFrame:
    api_key = os.environ.get("TWELVE_DATA_API_KEY")
    if not api_key:
        raise RuntimeError("TWELVE_DATA_API_KEY is required. Store it in .env or your shell environment.")

    params = {
        "symbol": symbol,
        "interval": "1day",
        "outputsize": outputsize,
        "order": "ASC",
        "apikey": api_key,
    }
    if exchange:
        params["exchange"] = exchange

    response = requests.get(
        "https://api.twelvedata.com/time_series",
        params=params,
        timeout=30,
    )
    response.raise_for_status()
    payload = response.json()
    if payload.get("status") == "error":
        raise RuntimeError(payload.get("message", "Twelve Data returned an error"))

    frame = pd.DataFrame(payload["values"])
    frame = frame.rename(
        columns={
            "datetime": "Date",
            "open": "Open",
            "high": "High",
            "low": "Low",
            "close": "Close",
            "volume": "Volume",
        }
    )
    for column in ["Open", "High", "Low", "Close", "Volume"]:
        frame[column] = pd.to_numeric(frame[column], errors="coerce")
    frame["Date"] = pd.to_datetime(frame["Date"])
    return frame.dropna().sort_values("Date")


def train(symbol: str = "AAPL", exchange: str = "NASDAQ") -> None:
    data = fetch_ohlcv(symbol, exchange)
    data = add_indicators(data)
    data["Target"] = (data["Close"].shift(-1) > data["Close"]).astype(int)
    data = data.dropna()

    split_index = int(len(data) * 0.8)
    train_data = data.iloc[:split_index]
    test_data = data.iloc[split_index:]

    model = RandomForestClassifier(
        n_estimators=300,
        max_depth=8,
        min_samples_leaf=5,
        class_weight="balanced",
        random_state=42,
    )
    model.fit(train_data[FEATURES], train_data["Target"])

    predictions = model.predict(test_data[FEATURES])
    print(f"==================================================")
    print(f"Model Training Results for {symbol} ({exchange})")
    print(f"Time-based split: {len(train_data)} train samples, {len(test_data)} test samples")
    print(f"Test Accuracy: {accuracy_score(test_data['Target'], predictions):.2%}")
    print(f"==================================================")
    print(classification_report(test_data["Target"], predictions, target_names=["DOWN", "UP"]))

    model_dir = Path("models")
    model_dir.mkdir(exist_ok=True)
    model_path = model_dir / f"{symbol}_{exchange}_random_forest.joblib"
    joblib.dump(
      {
        "model": model,
        "features": FEATURES,
        "symbol": symbol,
        "exchange": exchange,
        "model_version": os.environ.get("MODEL_VERSION", "random-forest-v1"),
      },
      model_path,
    )
    print(f"Saved model artifact to {model_path}")


if __name__ == "__main__":
    train(os.environ.get("MODEL_SYMBOL", "AAPL"), os.environ.get("MODEL_EXCHANGE", "NASDAQ"))
