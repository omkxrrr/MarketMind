import { formatInr } from "@/lib/stock-engine";
import { CurrentMarket, FuturePrediction } from "@/types";
import { RiskBadge, SignalBadge } from "./RiskBadge";

export default function ComparisonTable({
  current,
  future
}: {
  current: CurrentMarket;
  future: FuturePrediction;
}) {
  return (
    <section className="panel">
      <h2>Current vs Future Comparison</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Current Market</th>
              <th>Future Prediction</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Current Price: {formatInr(current.currentPrice)}</td>
              <td>Predicted Price: {formatInr(future.predictedNextDayPrice)}</td>
            </tr>
            <tr>
              <td>Today Trend: {current.todayChangePercent}%</td>
              <td>Expected Trend: {future.expectedTrend}</td>
            </tr>
            <tr>
              <td>Volume: {current.volumeStatus}</td>
              <td>Confidence: {future.confidence}%</td>
            </tr>
            <tr>
              <td>RSI: {current.rsi}</td>
              <td>Future Signal: <SignalBadge value={future.predictedSignal} /></td>
            </tr>
            <tr>
              <td>Current Signal: <SignalBadge value={current.currentSignal} /></td>
              <td>Predicted Signal: <SignalBadge value={future.predictedSignal} /></td>
            </tr>
            <tr>
              <td>Risk: <RiskBadge value={current.currentRiskLevel} /></td>
              <td>Risk: <RiskBadge value={future.futureRiskLevel} /></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
