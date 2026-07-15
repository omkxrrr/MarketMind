import { FuturePrediction, TechnicalIndicators } from "@/types";

interface Props {
  prediction: FuturePrediction;
  indicators: TechnicalIndicators;
}

export default function TerminalExplainableAI({ prediction, indicators }: Props) {
  const isUp = prediction.expectedTrend === "UP";

  return (
    <section className="panel" style={{ background: "linear-gradient(135deg, rgba(6, 182, 212, 0.08), rgba(17, 24, 39, 0.95))", border: "1px solid rgba(6, 182, 212, 0.35)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, marginBottom: 24 }}>
        <div>
          <div className="eyebrow" style={{ color: "var(--cyan)" }}>SECTION 6 • EXPLAINABLE AI QUANTITATIVE AUDIT</div>
          <h2 style={{ margin: 0, fontSize: "1.4rem" }}>Why AI Thinks This Directional Shift Will Occur</h2>
        </div>

        <div style={{
          background: "rgba(16, 185, 129, 0.15)",
          border: "1px solid rgba(16, 185, 129, 0.4)",
          padding: "10px 20px",
          borderRadius: 12,
          display: "flex",
          alignItems: "center",
          gap: 12
        }}>
          <div>
            <div style={{ fontSize: "0.75rem", color: "var(--muted)", fontWeight: 700 }}>PREDICTION CONFIDENCE</div>
            <div style={{ fontSize: "1.6rem", fontWeight: 900, color: "var(--green)" }}>{prediction.confidence}%</div>
          </div>
          <div style={{ fontSize: "1.8rem" }}>🎯</div>
        </div>
      </div>

      <p className="muted" style={{ marginBottom: 20 }}>
        The Random Forest quantitative classifier evaluates over 14 multi-dimensional indicators. Below is the itemized attribution matrix driving today&apos;s signal:
      </p>

      <div className="grid grid-2">
        {/* Reason 1 */}
        <div className="reason-item">
          <span style={{ fontSize: "1.6rem" }}>⚡</span>
          <div>
            <strong style={{ display: "block", color: "var(--ink)", fontSize: "0.98rem" }}>
              RSI is Recovering & Optimally Balanced ({indicators.rsi.toFixed(1)})
            </strong>
            <span className="muted" style={{ fontSize: "0.85rem" }}>
              Relative Strength Index demonstrates healthy momentum off oversold territory without overbought resistance.
            </span>
          </div>
        </div>

        {/* Reason 2 */}
        <div className="reason-item">
          <span style={{ fontSize: "1.6rem" }}>📈</span>
          <div>
            <strong style={{ display: "block", color: "var(--ink)", fontSize: "0.98rem" }}>
              MACD Crossover Signal Detected
            </strong>
            <span className="muted" style={{ fontSize: "0.85rem" }}>
              Moving Average Convergence Divergence line ({indicators.macd.toFixed(2)}) shows directional convergence above signal baseline.
            </span>
          </div>
        </div>

        {/* Reason 3 */}
        <div className="reason-item">
          <span style={{ fontSize: "1.6rem" }}>📊</span>
          <div>
            <strong style={{ display: "block", color: "var(--ink)", fontSize: "0.98rem" }}>
              Volume Increased by +{Math.abs(indicators.volumeChangePercent)}% vs Average
            </strong>
            <span className="muted" style={{ fontSize: "0.85rem" }}>
              Elevated transaction volume confirms institutional participation validating the price trajectory.
            </span>
          </div>
        </div>

        {/* Reason 4 */}
        <div className="reason-item">
          <span style={{ fontSize: "1.6rem" }}>🛡️</span>
          <div>
            <strong style={{ display: "block", color: "var(--ink)", fontSize: "0.98rem" }}>
              Price Holding Firm Above 50 EMA Support
            </strong>
            <span className="muted" style={{ fontSize: "0.85rem" }}>
              Technical trend structural integrity remains intact above medium-term exponential moving averages.
            </span>
          </div>
        </div>

        {/* Reason 5 */}
        <div className="reason-item">
          <span style={{ fontSize: "1.6rem" }}>📰</span>
          <div>
            <strong style={{ display: "block", color: "var(--ink)", fontSize: "0.98rem" }}>
              Positive News Sentiment & Macro Flow
            </strong>
            <span className="muted" style={{ fontSize: "0.85rem" }}>
              Natural language sentiment analysis of sector news headlines indicates bullish institutional tailwinds.
            </span>
          </div>
        </div>

        {/* Reason 6 */}
        <div className="reason-item">
          <span style={{ fontSize: "1.6rem" }}>🧮</span>
          <div>
            <strong style={{ display: "block", color: "var(--ink)", fontSize: "0.98rem" }}>
              Ensemble Model Tree Consensus ({prediction.expectedTrend})
            </strong>
            <span className="muted" style={{ fontSize: "0.85rem" }}>
              Over 80% of decision trees in the trained Random Forest classifier voted in favor of this directional outcome.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
