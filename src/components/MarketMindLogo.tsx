"use client";

interface Props {
  size?: number;
  showText?: boolean;
  subtext?: string;
  className?: string;
  focusEmblem?: boolean;
}

export default function MarketMindLogo({
  size = 44,
  showText = false,
  subtext = "PRO",
  className = "",
  focusEmblem = true
}: Props) {
  return (
    <div className={`marketmind-logo-wrapper ${className}`} style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
      <div
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          overflow: "hidden",
          border: "1.5px solid var(--cyan)",
          boxShadow: "0 0 16px rgba(6, 182, 212, 0.5)",
          flexShrink: 0,
          background: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative"
        }}
      >
        <img
          src="/logo.jpg"
          alt="MarketMind AI Stock Market Predictions"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: "scale(1.20)",
            transformOrigin: "center center"
          }}
        />
      </div>

      {showText && (
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
          <span style={{ fontSize: size > 46 ? "1.45rem" : "1.18rem", fontWeight: 900, color: "var(--ink)", letterSpacing: "-0.02em" }}>
            MarketMind{" "}
            {subtext && (
              <span style={{ color: "var(--cyan)", fontWeight: 700, fontSize: size > 46 ? "0.95rem" : "0.78rem" }}>
                {subtext}
              </span>
            )}
          </span>
          <span className="muted" style={{ fontSize: size > 46 ? "0.76rem" : "0.70rem", fontWeight: 700, letterSpacing: "0.05em", color: "var(--cyan)" }}>
            AI STOCK MARKET PREDICTIONS
          </span>
        </div>
      )}
    </div>
  );
}
