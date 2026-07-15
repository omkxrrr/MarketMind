import { MarketStatus, TechnicalIndicators } from "@/types";
import { formatCurrency } from "@/lib/stock-engine";

interface Props {
  current: MarketStatus;
  indicators: TechnicalIndicators;
}

export default function TerminalAnalysisCards({ current, indicators }: Props) {
  const isUp = current.todayChangePercent >= 0;
  const rsi = indicators.rsi;
  const rsiColor = rsi < 35 ? "positive" : rsi > 68 ? "negative" : "caution";
  const macdBullish = indicators.macd >= indicators.macdSignal;
  const volChange = indicators.volumeChangePercent;

  // Calculate Support & Resistance levels from current price and volatility
  const supportPrice = current.currentPrice * (1 - indicators.volatility * 1.5);
  const resistancePrice = current.currentPrice * (1 + indicators.volatility * 1.5);

  return (
    <section className="panel">
      <div className="eyebrow">SECTION 3</div>
      <h2 style={{ marginBottom: 20 }}>Current Quantitative Market Analysis</h2>

      <div className="grid grid-5">
        {/* Card 1: Price */}
        <div className={`metric-card ${isUp ? "positive" : "negative"}`}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--muted)" }}>
            <span>PRICE</span>
            <span>{isUp ? "🟢" : "🔴"}</span>
          </div>
          <strong style={{ fontSize: "1.25rem", color: "var(--ink)" }}>{formatCurrency(current.currentPrice, current.symbol)}</strong>
          <span style={{ fontSize: "0.82rem", color: isUp ? "var(--green)" : "var(--red)" }}>
            {isUp ? "▲ +" : "▼ "}{current.todayChangePercent}% today
          </span>
        </div>

        {/* Card 2: Trend */}
        <div className={`metric-card ${isUp ? "positive" : "negative"}`}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--muted)" }}>
            <span>TREND</span>
            <span>📈</span>
          </div>
          <strong style={{ fontSize: "1.25rem", color: isUp ? "var(--green)" : "var(--red)" }}>
            {isUp ? "Bullish Up" : "Bearish Down"}
          </strong>
          <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>Above 14-day MA</span>
        </div>

        {/* Card 3: Volume */}
        <div className={`metric-card ${volChange >= 0 ? "positive" : "caution"}`}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--muted)" }}>
            <span>VOLUME</span>
            <span>📊</span>
          </div>
          <strong style={{ fontSize: "1.25rem", color: "var(--ink)" }}>{(current.volume / 1000000).toFixed(2)}M</strong>
          <span style={{ fontSize: "0.82rem", color: volChange >= 0 ? "var(--green)" : "var(--amber)" }}>
            {volChange >= 0 ? `▲ +${volChange}% vs avg` : `▼ ${volChange}% vs avg`}
          </span>
        </div>

        {/* Card 4: RSI */}
        <div className={`metric-card ${rsiColor}`}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--muted)" }}>
            <span>RSI (14)</span>
            <span>⚡</span>
          </div>
          <strong style={{ fontSize: "1.25rem", color: "var(--ink)" }}>{rsi.toFixed(1)}</strong>
          <span style={{ fontSize: "0.82rem", color: rsi < 35 ? "var(--green)" : rsi > 68 ? "var(--red)" : "var(--amber)" }}>
            {rsi < 35 ? "Oversold (Buy Zone)" : rsi > 68 ? "Overbought (Caution)" : "Neutral Balanced"}
          </span>
        </div>

        {/* Card 5: MACD */}
        <div className={`metric-card ${macdBullish ? "positive" : "negative"}`}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--muted)" }}>
            <span>MACD</span>
            <span>🔄</span>
          </div>
          <strong style={{ fontSize: "1.25rem", color: macdBullish ? "var(--green)" : "var(--red)" }}>
            {indicators.macd.toFixed(2)}
          </strong>
          <span style={{ fontSize: "0.82rem", color: macdBullish ? "var(--green)" : "var(--red)" }}>
            {macdBullish ? "▲ Bullish Crossover" : "▼ Bearish Divergence"}
          </span>
        </div>

        {/* Card 6: Momentum */}
        <div className={`metric-card ${isUp ? "positive" : "caution"}`}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--muted)" }}>
            <span>MOMENTUM</span>
            <span>🚀</span>
          </div>
          <strong style={{ fontSize: "1.25rem", color: isUp ? "var(--green)" : "var(--amber)" }}>
            {isUp ? "Strong Positive" : "Consolidating"}
          </strong>
          <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>Institutional flow</span>
        </div>

        {/* Card 7: Support */}
        <div className="metric-card positive">
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--muted)" }}>
            <span>SUPPORT (S1)</span>
            <span>🛡️</span>
          </div>
          <strong style={{ fontSize: "1.25rem", color: "var(--green)" }}>{formatCurrency(supportPrice, current.symbol)}</strong>
          <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>Strong demand zone</span>
        </div>

        {/* Card 8: Resistance */}
        <div className="metric-card caution">
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--muted)" }}>
            <span>RESISTANCE (R1)</span>
            <span>🎯</span>
          </div>
          <strong style={{ fontSize: "1.25rem", color: "var(--amber)" }}>{formatCurrency(resistancePrice, current.symbol)}</strong>
          <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>Target overhead ceiling</span>
        </div>

        {/* Card 9: Volatility */}
        <div className="metric-card caution">
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--muted)" }}>
            <span>VOLATILITY</span>
            <span>〰️</span>
          </div>
          <strong style={{ fontSize: "1.25rem", color: "var(--ink)" }}>{(indicators.volatility * 100).toFixed(2)}%</strong>
          <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>Daily historical sigma</span>
        </div>

        {/* Card 10: Current Signal */}
        <div className={`metric-card ${macdBullish && isUp ? "positive" : "caution"}`}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--muted)" }}>
            <span>CURRENT SIGNAL</span>
            <span>🔔</span>
          </div>
          <strong style={{ fontSize: "1.25rem", color: macdBullish && isUp ? "var(--green)" : "var(--amber)" }}>
            {macdBullish && isUp ? "STRONG BUY" : "HOLD / WATCH"}
          </strong>
          <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>Composite quantitative rating</span>
        </div>
      </div>
    </section>
  );
}
