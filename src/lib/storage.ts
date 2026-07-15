import { PricePoint, StockAnalysis } from "@/types";

class StorageError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 500) {
    super(message);
    this.name = "StorageError";
    this.statusCode = statusCode;
  }
}

function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key || url.includes("your-project-ref")) {
    return null;
  }
  return { url: url.replace(/\/$/, ""), key };
}

async function supabaseRequest<T>(table: string, init: RequestInit): Promise<T> {
  const config = getSupabaseConfig();
  if (!config) return [] as unknown as T;

  const response = await fetch(`${config.url}/rest/v1/${table}`, {
    ...init,
    headers: {
      apikey: config.key,
      Authorization: `Bearer ${config.key}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...(init.headers ?? {})
    }
  });

  if (!response.ok) {
    throw new StorageError(`Database request failed for ${table}: HTTP ${response.status}`, response.status);
  }

  const text = await response.text();
  return (text ? JSON.parse(text) : []) as T;
}

export async function saveHistoricalData(symbol: string, history: PricePoint[]) {
  const rows = history.map((point) => ({
    symbol,
    date: point.date,
    open: point.open,
    high: point.high,
    low: point.low,
    close: point.close,
    volume: point.volume
  }));

  return supabaseRequest("stock_prices", {
    method: "POST",
    body: JSON.stringify(rows),
    headers: {
      Prefer: "resolution=merge-duplicates,return=minimal"
    }
  });
}

export async function savePrediction(analysis: StockAnalysis) {
  return supabaseRequest("predictions", {
    method: "POST",
    body: JSON.stringify({
      symbol: analysis.meta.symbol,
      current_price: analysis.current.currentPrice,
      predicted_price: analysis.prediction.predictedNextDayPrice,
      predicted_trend: analysis.prediction.expectedTrend,
      confidence: analysis.prediction.confidence,
      signal: analysis.prediction.predictedSignal,
      risk: analysis.prediction.futureRiskLevel,
      predicted_range: analysis.prediction.predictedRange,
      model_version: process.env.MODEL_VERSION ?? "historical-pattern-v1",
      prediction_date: new Date().toISOString().slice(0, 10),
      target_date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
    })
  });
}

export async function getPredictionHistory(symbol?: string) {
  const filter = symbol ? `?symbol=eq.${encodeURIComponent(symbol.toUpperCase())}&order=prediction_date.desc` : "?order=prediction_date.desc";
  return supabaseRequest<Array<Record<string, unknown>>>(`predictions${filter}`, {
    method: "GET"
  });
}

export async function getWatchlist() {
  return supabaseRequest<Array<{ symbol: string }>>("watchlist?select=symbol&order=added_at.desc", {
    method: "GET"
  });
}

export async function addWatchlistSymbol(symbol: string) {
  return supabaseRequest("watchlist", {
    method: "POST",
    body: JSON.stringify({ symbol: symbol.toUpperCase() })
  });
}

export async function deleteWatchlistSymbol(symbol: string) {
  return supabaseRequest(`watchlist?symbol=eq.${encodeURIComponent(symbol.toUpperCase())}`, {
    method: "DELETE",
    headers: {
      Prefer: "return=minimal"
    }
  });
}

export { StorageError };
