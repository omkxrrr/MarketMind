import { formatInr as formatCurrency } from "@/lib/stock-engine";
import { CurrentMarket } from "@/types";
import { RiskBadge, SignalBadge } from "./RiskBadge";

export default function CurrentMarketCard({ market }: { market: CurrentMarket }) {
  return (
    <section className="panel">
      <h2>Current Market Analysis</h2>
      <div className="grid grid-2">
        <div className="metric">
          <span>Current Price (USD)</span>
          <strong>{formatCurrency(market.currentPrice)}</strong>
        </div>
        <div className="metric">
          <span>Today Change</span>
          <strong className={market.todayChangePercent >= 0 ? "delta-up" : "delta-down"}>
            {market.todayChangePercent >= 0 ? "+" : ""}
            {market.todayChangePercent}%
          </strong>
        </div>
        <div className="metric">
          <span>Open / Previous Close</span>
          <strong>{formatCurrency(market.openPrice)}</strong>
          <small className="muted">{formatCurrency(market.previousClose)}</small>
        </div>
        <div className="metric">
          <span>Day Range</span>
          <strong>{formatCurrency(market.dayLow)}</strong>
          <small className="muted">High {formatCurrency(market.dayHigh)}</small>
        </div>
        <div className="metric">
          <span>Volume</span>
          <strong>{market.volumeStatus}</strong>
          <small className="muted">{market.volume.toLocaleString("en-US")} shares</small>
        </div>
        <div className="metric">
          <span>RSI / MACD</span>
          <strong>{market.rsi}</strong>
          <small className="muted">MACD {market.macd}</small>
        </div>
      </div>
      <div className="actions" style={{ marginTop: 16 }}>
        <SignalBadge value={market.currentSignal} />
        <RiskBadge value={market.currentRiskLevel} />
        <span className="badge hold">US Market / ET</span>
      </div>
    </section>
  );
}
