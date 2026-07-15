function predictSignal({ trend, confidence, rsi, macd }) {
  if (trend === "UP" && confidence > 65 && rsi < 70 && macd > 0) return "Buy";
  if (trend === "DOWN" && confidence > 65 && (rsi > 70 || macd < 0)) return "Sell";
  return "Hold";
}

module.exports = { predictSignal };
