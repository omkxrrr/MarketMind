# AI Stock Market Prediction Tool

Production-oriented educational stock analysis product. It uses real market data only, calculates technical indicators from historical OHLCV candles, produces probability-based trend analysis, stores market/prediction records, and exposes backtesting.

> Educational analysis only. This is not financial advice.

## What This App Does Not Do

- No mock market data
- No hardcoded stock prices
- No random predictions
- No guaranteed prediction language
- No fake fallback when provider data is unavailable

If the market-data API or database is not configured, the app shows an error message.

## Required Environment

Copy `.env.example` to `.env.local`:

```env
TWELVE_DATA_API_KEY=replace_with_real_twelve_data_key
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=replace_with_server_only_service_role_key
CRON_SECRET=replace_with_long_random_secret
MODEL_VERSION=historical-pattern-v1
```

Run `supabase-schema.sql` in Supabase SQL editor.

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## APIs

- `GET /api/stocks/search?query=tcs`
- `GET /api/stocks/:symbol/current`
- `GET /api/stocks/:symbol/history`
- `GET /api/stocks/:symbol/indicators`
- `GET /api/prediction/:symbol`
- `GET /api/comparison/:symbol`
- `GET /api/backtest/:symbol`
- `GET /api/prediction-history?symbol=TCS`
- `GET /api/watchlist`
- `POST /api/watchlist/add`
- `POST /api/cron/update-market-data` with header `x-cron-secret`

## Prediction Method

The runtime prediction engine uses real historical OHLCV candles from Twelve Data and calculates:

- MA7, MA14, MA50
- RSI
- MACD and signal
- daily returns
- volume change
- volatility

It then compares the latest feature row against similar historical feature rows and estimates:

- expected trend
- probability/confidence
- risk level
- predicted next-day price
- predicted range

The Python `ml/` folder contains the Random Forest training path for a deployable model service.

## Backtesting

`GET /api/backtest/:symbol` returns 30, 60 and 90 day windows by replaying historical predictions and comparing them with actual next-day movement.

## Daily Market Data Job

Configure a scheduler such as Vercel Cron, GitHub Actions, or a server cron to call:

```bash
POST /api/cron/update-market-data
x-cron-secret: <CRON_SECRET>
```

This fetches real OHLCV data and upserts it into `stock_prices`.
