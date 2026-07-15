import os
from pathlib import Path
import joblib
import pandas as pd
from train_model import fetch_ohlcv, FEATURES
from indicators import add_indicators


def risk_level(confidence: int, volatility: float, rsi: float) -> str:
    if confidence < 55 or volatility > 0.03 or rsi > 70 or rsi < 30:
        return "High"
    if volatility > 0.02:
        return "Medium-High"
    if confidence < 68:
        return "Medium"
    return "Low"


def predict_latest(model_path: str, feature_row: dict) -> dict:
    artifact = joblib.load(model_path)
    model = artifact["model"]
    features = artifact["features"]
    frame = pd.DataFrame([feature_row], columns=features)
    probability_up = float(model.predict_proba(frame)[0][1])
    confidence = round(max(probability_up, 1 - probability_up) * 100)
    trend = "UP" if probability_up >= 0.55 else "DOWN" if probability_up <= 0.45 else "SIDEWAYS"
    close = float(feature_row["Close"])
    volatility = float(feature_row["Volatility"])
    predicted_range = (
        round(close * (1 - volatility), 2),
        round(close * (1 + volatility), 2),
    )

    return {
        "trend": trend,
        "probability_up": round(probability_up, 4),
        "confidence": confidence,
        "risk": risk_level(confidence, volatility, float(feature_row["RSI"])),
        "predicted_range": predicted_range,
        "disclaimer": "Educational analysis only. This is not financial advice.",
        "model_version": artifact.get("model_version", "random-forest-v1"),
    }


def predict(symbol: str = "AAPL", exchange: str = "NASDAQ", model_path: str = None) -> dict:
    if not model_path:
        model_path = os.environ.get("MODEL_PATH", f"models/{symbol}_{exchange}_random_forest.joblib")
    if not Path(model_path).exists():
        raise FileNotFoundError(f"Model file not found at {model_path}. Run train_model.py first.")

    data = add_indicators(fetch_ohlcv(symbol, exchange)).dropna().reset_index(drop=True)
    latest = data.iloc[-1]
    feature_row = {feature: latest[feature] for feature in FEATURES}
    result = predict_latest(model_path, feature_row)
    result["symbol"] = symbol
    result["exchange"] = exchange
    result["current_price"] = float(latest["Close"])
    return result


if __name__ == "__main__":
    import json
    symbol = os.environ.get("MODEL_SYMBOL", "AAPL")
    exchange = os.environ.get("MODEL_EXCHANGE", "NASDAQ")
    print(json.dumps(predict(symbol, exchange), indent=2))
