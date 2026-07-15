export function isIndianStock(symbolOrExchange: string = ""): boolean {
  const upper = symbolOrExchange.toUpperCase();
  if (upper === "NSE" || upper === "BSE" || upper === "NSE/BSE") return true;
  if (upper === "NASDAQ" || upper === "NYSE") return false;

  const US_SYMBOLS = new Set([
    "AAPL",
    "NVDA",
    "MSFT",
    "GOOGL",
    "GOOG",
    "AMZN",
    "META",
    "TSLA",
    "AMD",
    "INTC",
    "TSMC",
    "JPM",
    "GS",
    "V",
    "MA",
    "NFLX",
    "WMT",
    "XOM",
    "LLY",
    "UNH",
    "PLTR",
    "ARM",
    "CRM",
    "QCOM",
    "ADBE",
    "DIS"
  ]);

  return !US_SYMBOLS.has(upper);
}

export function getCurrencySymbol(symbolOrExchange: string = ""): string {
  return isIndianStock(symbolOrExchange) ? "₹" : "$";
}

export function formatPrice(amount: number | string, symbolOrExchange: string = ""): string {
  const sym = getCurrencySymbol(symbolOrExchange);
  const num = typeof amount === "string" ? Number(amount) : amount;
  if (isNaN(num)) return `${sym}${amount}`;

  const isINR = isIndianStock(symbolOrExchange);
  return `${sym}${num.toLocaleString(isINR ? "en-IN" : "en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}
