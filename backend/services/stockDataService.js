async function fetchStockData(symbol) {
  const apiKey = process.env.TWELVE_DATA_API_KEY;
  if (!apiKey) {
    throw new Error("TWELVE_DATA_API_KEY is required for real stock data ingestion.");
  }

  const url = new URL("https://api.twelvedata.com/time_series");
  url.searchParams.set("symbol", symbol);
  url.searchParams.set("interval", "1day");
  url.searchParams.set("outputsize", "420");
  url.searchParams.set("order", "ASC");
  url.searchParams.set("apikey", apiKey);

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Market data provider returned HTTP ${response.status}`);
  }

  const data = await response.json();
  if (data.status === "error") {
    throw new Error(data.message || "Market data provider returned an error");
  }

  return data.values;
}

module.exports = { fetchStockData };
