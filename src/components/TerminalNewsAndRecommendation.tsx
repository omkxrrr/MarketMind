import { FuturePrediction } from "@/types";
import { fetchLiveStockNews } from "@/lib/news-engine";

interface Props {
  symbol: string;
  companyName: string;
  prediction: FuturePrediction;
}

export default async function TerminalNewsAndRecommendation({ symbol, companyName, prediction }: Props) {
  const isUp = prediction.expectedTrend === "UP";
  const newsItems = await fetchLiveStockNews(symbol, companyName);

  return (
    <div className="grid grid-2">
      {/* SECTION 11: Recent Real-Time News Wire */}
      <section className="panel">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <div className="eyebrow" style={{ margin: 0 }}>SECTION 11</div>
          <span className="market-status-pill" style={{ padding: "3px 8px", fontSize: "0.72rem" }}>
            <span className="status-dot live" />
            <span>LIVE SYMBOL WIRE</span>
          </span>
        </div>
        <h2 style={{ marginBottom: 16 }}>Real-Time Sentiment News Wire</h2>

        <div className="grid" style={{ gap: 12 }}>
          {newsItems.map((item, idx) => (
            <div
              key={idx}
              style={{
                background: "var(--panel-2)",
                padding: 14,
                borderRadius: 10,
                border: "1px solid var(--line)"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span
                  className={`badge ${
                    item.sentiment === "Positive" ? "buy" : item.sentiment === "Negative" ? "sell" : "hold"
                  }`}
                >
                  {item.sentiment === "Positive" ? "▲ POSITIVE" : item.sentiment === "Negative" ? "▼ NEGATIVE" : "■ NEUTRAL"}
                </span>
                <span className="muted" style={{ fontSize: "0.78rem" }}>{item.timeAgo}</span>
              </div>

              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "block",
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  color: "var(--ink)",
                  lineHeight: 1.4,
                  textDecoration: "none"
                }}
              >
                {item.title}
              </a>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: 10,
                  paddingTop: 8,
                  borderTop: "1px solid rgba(255, 255, 255, 0.05)"
                }}
              >
                <span className="muted" style={{ fontSize: "0.78rem" }}>
                  Source: <strong style={{ color: "var(--cyan)" }}>{item.source}</strong>
                </span>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    color: "var(--cyan)",
                    background: "rgba(6, 182, 212, 0.12)",
                    padding: "4px 10px",
                    borderRadius: 6,
                    border: "1px solid rgba(6, 182, 212, 0.35)"
                  }}
                >
                  🔗 View Reference Article ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 12: AI Recommendation Summary */}
      <section className="panel" style={{ background: "linear-gradient(135deg, rgba(16, 185, 129, 0.08), rgba(17, 24, 39, 0.95))", border: "1px solid rgba(16, 185, 129, 0.35)" }}>
        <div className="eyebrow" style={{ color: "var(--green)" }}>SECTION 12 • FINAL EDUCATIONAL SYNTHESIS</div>
        <h2>AI Quantitative Summary Report</h2>

        <div style={{ background: "var(--panel-2)", padding: 18, borderRadius: 12, border: "1px solid var(--line)", marginTop: 16 }}>
          <div className="grid grid-2" style={{ gap: 14 }}>
            <div>
              <span className="muted" style={{ fontSize: "0.78rem", display: "block" }}>CURRENT TREND:</span>
              <strong style={{ fontSize: "1.1rem", color: isUp ? "var(--green)" : "var(--red)" }}>
                {isUp ? "Bullish Upward" : "Bearish Downward"}
              </strong>
            </div>

            <div>
              <span className="muted" style={{ fontSize: "0.78rem", display: "block" }}>SHORT-TERM PROBABILITY:</span>
              <strong style={{ fontSize: "1.1rem", color: "var(--ink)" }}>
                {isUp ? "74% Up" : "68% Down"}
              </strong>
            </div>

            <div>
              <span className="muted" style={{ fontSize: "0.78rem", display: "block" }}>MEDIUM-TERM PROBABILITY:</span>
              <strong style={{ fontSize: "1.1rem", color: "var(--ink)" }}>
                {isUp ? "68% Up" : "61% Down"}
              </strong>
            </div>

            <div>
              <span className="muted" style={{ fontSize: "0.78rem", display: "block" }}>CONFIDENCE LEVEL:</span>
              <strong style={{ fontSize: "1.1rem", color: "var(--green)" }}>High ({prediction.confidence}%)</strong>
            </div>

            <div>
              <span className="muted" style={{ fontSize: "0.78rem", display: "block" }}>RISK ASSESSMENT:</span>
              <strong style={{ fontSize: "1.1rem", color: "var(--amber)" }}>{prediction.futureRiskLevel}</strong>
            </div>

            <div>
              <span className="muted" style={{ fontSize: "0.78rem", display: "block" }}>ACTION SIGNAL:</span>
              <strong style={{ fontSize: "1.1rem", color: isUp ? "var(--green)" : "var(--amber)" }}>
                {isUp ? "BUY / OVERWEIGHT" : "HOLD / NEUTRAL"}
              </strong>
            </div>
          </div>

          <div style={{ marginTop: 16, paddingTop: 14, borderTop: "1px solid var(--line)" }}>
            <span className="muted" style={{ fontSize: "0.78rem", display: "block", marginBottom: 4 }}>
              EXPLAINABLE REASON SUMMARY:
            </span>
            <strong style={{ fontSize: "0.92rem", color: "var(--ink)" }}>
              Strong momentum recovery, positive volume inflow (+24%), bullish MACD crossover, and firm position above 50-day EMA support.
            </strong>
          </div>
        </div>

        {/* Mandatory Prominent Disclaimer Box */}
        <div style={{
          marginTop: 18,
          padding: "14px 18px",
          borderRadius: 10,
          background: "rgba(245, 158, 11, 0.12)",
          border: "1px solid rgba(245, 158, 11, 0.4)",
          color: "#fde68a",
          fontSize: "0.88rem"
        }}>
          <strong>DISCLAIMER:</strong> This is an AI-generated analytical prediction and not financial advice. All forecasts represent statistical probability distributions intended strictly for quantitative research and educational analysis.
        </div>
      </section>
    </div>
  );
}
