import { formatInr } from "@/lib/stock-engine";
import { FuturePrediction } from "@/types";
import { RiskBadge, SignalBadge } from "./RiskBadge";

export default function FuturePredictionCard({ prediction }: { prediction: FuturePrediction }) {
  return (
    <section className="panel">
      <h2>Future Prediction</h2>
      <div className="grid grid-2">
        <div className="metric">
          <span>Predicted Next Day Price</span>
          <strong>{formatInr(prediction.predictedNextDayPrice)}</strong>
        </div>
        <div className="metric">
          <span>Expected Trend</span>
          <strong>{prediction.expectedTrend}</strong>
        </div>
        <div className="metric">
          <span>Tomorrow Range</span>
          <strong>{prediction.predictedRange}</strong>
        </div>
        <div className="metric">
          <span>7-Day Range</span>
          <strong>{prediction.sevenDayRange}</strong>
        </div>
        <div className="metric">
          <span>Confidence</span>
          <strong>{prediction.confidence}%</strong>
        </div>
      </div>
      <div className="actions" style={{ marginTop: 16 }}>
        <SignalBadge value={prediction.predictedSignal} />
        <RiskBadge value={prediction.futureRiskLevel} />
      </div>
      <p className="muted" style={{ marginTop: 14, marginBottom: 10 }}>
        {prediction.reason}
      </p>
      <div style={{ padding: "10px 14px", borderRadius: 8, background: "rgba(255, 193, 7, 0.08)", border: "1px solid rgba(255, 193, 7, 0.25)", fontSize: "0.85rem", color: "var(--text-muted)" }}>
        <strong>Disclaimer:</strong> This product is for educational analysis only, not financial advice. Predictions are probability-based statistical models and not guaranteed.
      </div>
    </section>
  );
}
