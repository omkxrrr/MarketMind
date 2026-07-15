import { RiskLevel } from "@/types";

interface Props {
  risk: RiskLevel;
  confidence: number;
}

export default function TerminalMeters({ risk, confidence }: Props) {
  // Determine circular gauge angle based on risk level
  const riskAngles: Record<RiskLevel, number> = {
    "Low": 30,
    "Medium": 90,
    "Medium-High": 135,
    "High": 160
  };
  const angle = riskAngles[risk] || 90;

  // Determine Confidence bucket
  let bucket = "High";
  if (confidence >= 80) bucket = "Very High";
  else if (confidence >= 70) bucket = "High";
  else if (confidence >= 60) bucket = "Medium";
  else if (confidence >= 50) bucket = "Low";
  else bucket = "Very Low";

  return (
    <div className="grid grid-2">
      {/* SECTION 7: Risk Meter */}
      <section className="panel">
        <div className="eyebrow">SECTION 7</div>
        <h2>Circular Risk Gauge Meter</h2>

        <div style={{ display: "flex", alignItems: "center", gap: 24, margin: "16px 0" }}>
          {/* Radial SVG Gauge */}
          <div style={{ width: 140, height: 80, position: "relative" }}>
            <svg viewBox="0 0 160 90" style={{ width: "100%", height: "100%" }}>
              {/* Background arc */}
              <path
                d="M 15 80 A 65 65 0 0 1 145 80"
                fill="none"
                stroke="#1e293b"
                strokeWidth="14"
                strokeLinecap="round"
              />
              {/* Colored active arc */}
              <path
                d="M 15 80 A 65 65 0 0 1 145 80"
                fill="none"
                stroke={risk === "Low" ? "#10b981" : risk === "High" ? "#ef4444" : "#f59e0b"}
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray="204"
                strokeDashoffset={204 - (angle / 180) * 204}
              />
            </svg>
            <div style={{ position: "absolute", bottom: 4, left: 0, right: 0, textAlign: "center" }}>
              <strong style={{ fontSize: "1.1rem", color: "var(--ink)" }}>{risk.toUpperCase()}</strong>
            </div>
          </div>

          <div style={{ flex: 1 }}>
            <span className="badge hold" style={{ marginBottom: 8 }}>Quantitative Risk Assessment</span>
            <h3 style={{ margin: "4px 0", fontSize: "1.15rem" }}>{risk} Volatility Exposure</h3>
            <p className="muted" style={{ margin: 0, fontSize: "0.85rem" }}>
              Calculated using historical daily sigma, RSI oscillation amplitude, and beta deviation against market indices.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 8: Confidence Meter */}
      <section className="panel">
        <div className="eyebrow">SECTION 8</div>
        <h2>Algorithmic Confidence Spectrum</h2>

        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span style={{ fontSize: "0.9rem", fontWeight: 700 }}>Model Consensus Rating:</span>
            <strong style={{ fontSize: "1.25rem", color: "var(--green)" }}>{bucket} ({confidence}%)</strong>
          </div>

          <div className="progress-track" style={{ height: 16, background: "var(--line)", padding: 2 }}>
            <div
              className="progress-bar"
              style={{
                width: `${confidence}%`,
                background: "linear-gradient(90deg, #3b82f6, #10b981)",
                borderRadius: 999
              }}
            />
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--muted)", marginTop: 10 }}>
            <span>Very Low (&lt;50%)</span>
            <span>Low</span>
            <span>Medium (60%)</span>
            <span>High (70%)</span>
            <span>Very High (&gt;80%)</span>
          </div>

          <p className="muted" style={{ marginTop: 14, marginBottom: 0, fontSize: "0.85rem" }}>
            Confidence score reflects ensemble vote agreement across 300 decision trees within the Random Forest model.
          </p>
        </div>
      </section>
    </div>
  );
}
