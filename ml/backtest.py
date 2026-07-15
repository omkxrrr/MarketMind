import os

from predict import predict_latest
from train_model import FEATURES, fetch_ohlcv
from indicators import add_indicators


def backtest(model_path: str, symbol: str = "AAPL", exchange: str = "NASDAQ", window: int = 30) -> dict:
    data = add_indicators(fetch_ohlcv(symbol, exchange)).dropna().reset_index(drop=True)
    rows = data.tail(window + 1)
    total = 0
    correct = 0

    for index in range(len(rows) - 1):
        current = rows.iloc[index]
        actual_next = rows.iloc[index + 1]
        feature_row = {feature: current[feature] for feature in FEATURES}
        prediction = predict_latest(model_path, feature_row)
        predicted_trend = "UP" if prediction["trend"] == "SIDEWAYS" and prediction["probability_up"] >= 0.5 else prediction["trend"]
        actual_trend = "UP" if actual_next["Close"] > current["Close"] else "DOWN"
        total += 1
        correct += int(predicted_trend == actual_trend)

    return {
        "window": window,
        "total": total,
        "correct": correct,
        "wrong": total - correct,
        "accuracy": round((correct / total) * 100, 2) if total else 0,
    }


if __name__ == "__main__":
    symbol = os.environ.get("MODEL_SYMBOL", "AAPL")
    exchange = os.environ.get("MODEL_EXCHANGE", "NASDAQ")
    model_path = os.environ.get("MODEL_PATH", f"models/{symbol}_{exchange}_random_forest.joblib")
    print(f"==================================================")
    print(f"Backtest Evaluation for {symbol} ({exchange})")
    print(f"==================================================")
    for days in [30, 60, 90]:
        res = backtest(model_path, symbol, exchange, days)
        print(f"Window {days:2d} Days | Total: {res['total']:2d} | Correct: {res['correct']:2d} | Accuracy: {res['accuracy']}%")
