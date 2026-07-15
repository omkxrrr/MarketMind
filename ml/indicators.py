import pandas as pd


def add_indicators(frame: pd.DataFrame) -> pd.DataFrame:
    data = frame.copy()
    data["MA7"] = data["Close"].rolling(7).mean()
    data["MA14"] = data["Close"].rolling(14).mean()
    data["MA50"] = data["Close"].rolling(50).mean()

    delta = data["Close"].diff()
    gain = delta.clip(lower=0).rolling(14).mean()
    loss = (-delta.clip(upper=0)).rolling(14).mean()
    rs = gain / loss
    data["RSI"] = 100 - (100 / (1 + rs))

    ema12 = data["Close"].ewm(span=12, adjust=False).mean()
    ema26 = data["Close"].ewm(span=26, adjust=False).mean()
    data["MACD"] = ema12 - ema26
    data["DailyReturn"] = data["Close"].pct_change()
    data["VolumeChange"] = data["Volume"].pct_change()
    data["Volatility"] = data["DailyReturn"].rolling(20).std()
    return data
