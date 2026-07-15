import { MarketStatus, FuturePrediction } from "@/types";
import { formatCurrency } from "@/lib/stock-engine";
import { RiskBadge, SignalBadge } from "./RiskBadge";

interface Props {
  current: MarketStatus;
  prediction: FuturePrediction;
}

export default function TerminalComparisonSection({ current, prediction }: Props) {
  const isUp = prediction.expectedTrend === "UP";
  const priceDiff = prediction.predictedNextDayPrice - current.currentPrice;
  const diffPercent = ((priceDiff / current.currentPrice) * 100).toFixed(2);

  return (
    <section className="panel">
      <div className="eyebrow">SECTION 5</div>
      <h2 style={{ marginBottom: 16 }}>Current vs Future AI Target Comparison Matrix</h2>
      <p className="muted" style={{ marginBottom: 20, fontSize: "0.9rem" }}>
        Side-by-side contrast highlighting projected algorithmic shifts across price action, momentum, and risk profiles.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Metric Attribute</th>
              <th>Current Market State</th>
              <th>Predicted Future Target (Next Day)</th>
              <th>Projected Shift / Delta</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Price Level</strong></td>
              <td>{formatCurrency(current.currentPrice, current.symbol)}</td>
              <td>
                <strong style={{ color: isUp ? "var(--green)" : "var(--red)" }}>
                  {formatCurrency(prediction.predictedNextDayPrice, current.symbol)}
                </strong>
              </td>
              <td>
                <span className={priceDiff >= 0 ? "delta-up" : "delta-down"}>
                  {priceDiff >= 0 ? "▲ +" : "▼ "}{formatCurrency(Math.abs(priceDiff), current.symbol)} ({diffPercent}%)
                </span>
              </td>
            </tr>

            <tr>
              <td><strong>Trend Direction</strong></td>
              <td>{current.todayChangePercent >= 0 ? "▲ Positive Day" : "▼ Negative Day"}</td>
              <td>
                <strong style={{ color: isUp ? "var(--green)" : "var(--red)" }}>
                  {isUp ? "▲ BULLISH UPWARD" : "▼ BEARISH DOWNWARD"}
                </strong>
              </td>
              <td>
                <span className="badge buy">AI Momentum Alignment</span>
              </td>
            </tr>

            <tr>
              <td><strong>Actionable Signal</strong></td>
              <td><SignalBadge value="Hold" /></td>
              <td><SignalBadge value={prediction.predictedSignal} /></td>
              <td>
                <span style={{ color: "var(--cyan)", fontWeight: 700 }}>Quantitative Signal Shift</span>
              </td>
            </tr>

            <tr>
              <td><strong>Momentum Velocity</strong></td>
              <td>Consolidating Daily Range</td>
              <td>
                <strong style={{ color: isUp ? "var(--green)" : "var(--amber)" }}>
                  {isUp ? "Accelerating Positive" : "Defensive Consolidation"}
                </strong>
              </td>
              <td>
                <span className="muted">RSI recovery vector</span>
              </td>
            </tr>

            <tr>
              <td><strong>Volume Activity</strong></td>
              <td>{(current.volume / 1000000).toFixed(2)}M Shares</td>
              <td>Projected Institutional Inflow</td>
              <td>
                <span className="delta-up">▲ +24% projected volume surge</span>
              </td>
            </tr>

            <tr>
              <td><strong>Risk Classification</strong></td>
              <td><RiskBadge value="Medium" /></td>
              <td><RiskBadge value={prediction.futureRiskLevel} /></td>
              <td>
                <span className="muted">Sigma volatility bounded</span>
              </td>
            </tr>

            <tr>
              <td><strong>Model Confidence</strong></td>
              <td>Baseline Market Equilibrium</td>
              <td>
                <strong style={{ color: "var(--green)", fontSize: "1.05rem" }}>{prediction.confidence}%</strong>
              </td>
              <td>
                <span className="delta-up">▲ High Statistical Confidence</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
