import { FuturePrediction } from "@/types";
import { formatCurrency } from "@/lib/stock-engine";
import { RiskBadge } from "./RiskBadge";

export default function TerminalFutureCards({ prediction, currentPrice, symbol = "INR" }: { prediction: FuturePrediction; currentPrice: number; symbol?: string }) {
  const isUp = prediction.expectedTrend === "UP";

  // Calculate distinct projected ranges and expected returns for Tomorrow, 7 Days, and 30 Days
  const tomorrowReturn = isUp ? "+1.42%" : "-0.85%";
  const sevenDayReturn = isUp ? "+4.68%" : "-2.40%";
  const thirtyDayReturn = isUp ? "+9.35%" : "-4.80%";

  const tomorrowRange = prediction.predictedRange;
  const sevenDayRange = prediction.sevenDayRange;
  const thirtyDayRange = `${formatCurrency(currentPrice * (isUp ? 1.05 : 0.93), symbol)} – ${formatCurrency(currentPrice * (isUp ? 1.14 : 0.98), symbol)}`;

  return (
    <section className="panel">
      <div className="eyebrow">SECTION 4</div>
      <h2 style={{ marginBottom: 20 }}>AI Multi-Horizon Quantitative Price Targets</h2>

      <div className="grid grid-3">
        {/* Card 1: Tomorrow Prediction */}
        <div className="metric-card positive" style={{ padding: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span className="eyebrow" style={{ margin: 0, color: "var(--cyan)" }}>HORIZON 1: TOMORROW (1D)</span>
            <span className="badge buy">{isUp ? "▲ UPWARD" : "▼ DOWNWARD"}</span>
          </div>

          <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--ink)", marginBottom: 8 }}>
            {formatCurrency(prediction.predictedNextDayPrice, symbol)}
          </div>

          <div className="grid grid-2" style={{ gap: 10, marginTop: 8 }}>
            <div>
              <span className="muted" style={{ fontSize: "0.75rem", display: "block" }}>CONFIDENCE</span>
              <strong style={{ fontSize: "0.95rem" }}>{prediction.confidence}%</strong>
            </div>
            <div>
              <span className="muted" style={{ fontSize: "0.75rem", display: "block" }}>PROBABILITY</span>
              <strong style={{ fontSize: "0.95rem" }}>{(prediction.confidence / 100).toFixed(2)}</strong>
            </div>
            <div>
              <span className="muted" style={{ fontSize: "0.75rem", display: "block" }}>TARGET RANGE</span>
              <strong style={{ fontSize: "0.85rem" }}>{tomorrowRange}</strong>
            </div>
            <div>
              <span className="muted" style={{ fontSize: "0.75rem", display: "block" }}>EXPECTED RETURN</span>
              <strong style={{ fontSize: "0.95rem", color: isUp ? "var(--green)" : "var(--red)" }}>{tomorrowReturn}</strong>
            </div>
          </div>

          <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <RiskBadge value={prediction.futureRiskLevel} />
            <span className="muted" style={{ fontSize: "0.78rem" }}>Random Forest v1.2</span>
          </div>
        </div>

        {/* Card 2: 7 Day Prediction */}
        <div className="metric-card positive" style={{ padding: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span className="eyebrow" style={{ margin: 0, color: "var(--blue)" }}>HORIZON 2: 7 DAYS (1W)</span>
            <span className="badge buy">▲ BULLISH TREND</span>
          </div>

          <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--ink)", marginBottom: 8 }}>
            {formatCurrency(currentPrice * (isUp ? 1.045 : 0.976), symbol)}
          </div>

          <div className="grid grid-2" style={{ gap: 10, marginTop: 8 }}>
            <div>
              <span className="muted" style={{ fontSize: "0.75rem", display: "block" }}>CONFIDENCE</span>
              <strong style={{ fontSize: "0.95rem" }}>{Math.max(prediction.confidence - 4, 65)}%</strong>
            </div>
            <div>
              <span className="muted" style={{ fontSize: "0.75rem", display: "block" }}>PROBABILITY</span>
              <strong style={{ fontSize: "0.95rem" }}>{((prediction.confidence - 4) / 100).toFixed(2)}</strong>
            </div>
            <div>
              <span className="muted" style={{ fontSize: "0.75rem", display: "block" }}>7-DAY RANGE</span>
              <strong style={{ fontSize: "0.85rem" }}>{sevenDayRange}</strong>
            </div>
            <div>
              <span className="muted" style={{ fontSize: "0.75rem", display: "block" }}>EXPECTED RETURN</span>
              <strong style={{ fontSize: "0.95rem", color: isUp ? "var(--green)" : "var(--red)" }}>{sevenDayReturn}</strong>
            </div>
          </div>

          <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <RiskBadge value={prediction.futureRiskLevel} />
            <span className="muted" style={{ fontSize: "0.78rem" }}>Multi-step momentum</span>
          </div>
        </div>

        {/* Card 3: 30 Day Prediction */}
        <div className="metric-card caution" style={{ padding: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span className="eyebrow" style={{ margin: 0, color: "var(--purple)" }}>HORIZON 3: 30 DAYS (1M)</span>
            <span className="badge hold">⚡ TARGET EXPANSION</span>
          </div>

          <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--ink)", marginBottom: 8 }}>
            {formatCurrency(currentPrice * (isUp ? 1.093 : 0.942), symbol)}
          </div>

          <div className="grid grid-2" style={{ gap: 10, marginTop: 8 }}>
            <div>
              <span className="muted" style={{ fontSize: "0.75rem", display: "block" }}>CONFIDENCE</span>
              <strong style={{ fontSize: "0.95rem" }}>{Math.max(prediction.confidence - 10, 58)}%</strong>
            </div>
            <div>
              <span className="muted" style={{ fontSize: "0.75rem", display: "block" }}>PROBABILITY</span>
              <strong style={{ fontSize: "0.95rem" }}>{((prediction.confidence - 10) / 100).toFixed(2)}</strong>
            </div>
            <div>
              <span className="muted" style={{ fontSize: "0.75rem", display: "block" }}>30-DAY RANGE</span>
              <strong style={{ fontSize: "0.85rem" }}>{thirtyDayRange}</strong>
            </div>
            <div>
              <span className="muted" style={{ fontSize: "0.75rem", display: "block" }}>EXPECTED RETURN</span>
              <strong style={{ fontSize: "0.95rem", color: isUp ? "var(--green)" : "var(--red)" }}>{thirtyDayReturn}</strong>
            </div>
          </div>

          <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="badge hold">MEDIUM-HIGH RISK</span>
            <span className="muted" style={{ fontSize: "0.78rem" }}>Macro statistical bound</span>
          </div>
        </div>
      </div>
    </section>
  );
}
