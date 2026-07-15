"use client";

import { useState } from "react";
import { PricePoint } from "@/types";
import { formatCurrency } from "@/lib/stock-engine";

interface Props {
  symbol: string;
  history: PricePoint[];
  predictedNextDayPrice: number;
}

export default function TerminalInteractiveChart({ symbol, history, predictedNextDayPrice }: Props) {
  const [timeRange, setTimeRange] = useState<"1D" | "5D" | "1M" | "3M" | "6M" | "1Y" | "5Y">("3M");
  const [overlays, setOverlays] = useState({
    ma: true,
    ema: true,
    volume: true,
    rsi: false,
    macd: false
  });

  const toggleOverlay = (key: keyof typeof overlays) => {
    setOverlays((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Filter history based on timeRange
  const pointsCountMap: Record<string, number> = {
    "1D": 2,
    "5D": 5,
    "1M": 21,
    "3M": 63,
    "6M": 126,
    "1Y": 252,
    "5Y": history.length
  };
  const count = pointsCountMap[timeRange] || 63;
  const filteredHistory = history.slice(-count);

  const prices = filteredHistory.map((item) => item.close);
  const minPrice = prices.length ? Math.min(...prices) * 0.98 : 100;
  const maxPrice = prices.length ? Math.max(...prices, predictedNextDayPrice) * 1.02 : 200;

  const chartWidth = 920;
  const chartHeight = 320;

  const points = filteredHistory.map((item, idx) => {
    const x = (idx / Math.max(filteredHistory.length - 1, 1)) * (chartWidth - 80) + 40;
    const y = chartHeight - 40 - ((item.close - minPrice) / (maxPrice - minPrice || 1)) * (chartHeight - 80);
    return { x, y, item };
  });

  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  // Moving average line (simple smooth)
  const maPoints = points.map((p, i) => {
    const windowPts = points.slice(Math.max(0, i - 5), i + 1);
    const avgY = windowPts.reduce((acc, curr) => acc + curr.y, 0) / windowPts.length;
    return { x: p.x, y: avgY };
  });
  const maPathD = maPoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  return (
    <section className="panel" style={{ padding: "24px 28px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, marginBottom: 20 }}>
        <div>
          <div className="eyebrow">SECTION 2</div>
          <h2 style={{ margin: 0 }}>Interactive Price & Indicator Terminal</h2>
        </div>

        {/* Time Filters */}
        <div style={{ display: "flex", gap: 6, background: "var(--panel-2)", padding: 4, borderRadius: 8, border: "1px solid var(--line)" }}>
          {(["1D", "5D", "1M", "3M", "6M", "1Y", "5Y"] as const).map((range) => (
            <button
              key={range}
              type="button"
              onClick={() => setTimeRange(range)}
              style={{
                padding: "6px 12px",
                borderRadius: 6,
                border: "none",
                background: timeRange === range ? "var(--blue)" : "transparent",
                color: timeRange === range ? "#fff" : "var(--muted)",
                fontWeight: 700,
                fontSize: "0.82rem",
                cursor: "pointer"
              }}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Overlay toggles */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
        <span style={{ fontSize: "0.82rem", color: "var(--muted)", alignSelf: "center", fontWeight: 700 }}>OVERLAYS:</span>
        {(["ma", "ema", "volume", "rsi", "macd"] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => toggleOverlay(key)}
            style={{
              padding: "4px 12px",
              borderRadius: 6,
              border: `1px solid ${overlays[key] ? "var(--cyan)" : "var(--line)"}`,
              background: overlays[key] ? "rgba(6, 182, 212, 0.15)" : "var(--panel-2)",
              color: overlays[key] ? "var(--cyan)" : "var(--muted)",
              fontSize: "0.78rem",
              fontWeight: 700,
              cursor: "pointer"
            }}
          >
            {key.toUpperCase()} {overlays[key] ? "✓" : ""}
          </button>
        ))}
      </div>

      {/* Main SVG Terminal Canvas */}
      <div style={{ background: "#080c14", borderRadius: 12, padding: 16, border: "1px solid var(--line)" }}>
        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} style={{ width: "100%", height: "auto", display: "block" }}>
          {/* Grid lines */}
          {[0.2, 0.4, 0.6, 0.8].map((ratio, idx) => (
            <g key={idx}>
              <line
                x1={40}
                y1={ratio * chartHeight}
                x2={chartWidth - 40}
                y2={ratio * chartHeight}
                stroke="#1e293b"
                strokeDasharray="4 4"
              />
              <text x={8} y={ratio * chartHeight + 4} fill="#64748b" fontSize="11">
                {formatCurrency(maxPrice - ratio * (maxPrice - minPrice))}
              </text>
            </g>
          ))}

          {/* Volume Bars at bottom if enabled */}
          {overlays.volume && points.map((p, i) => (
            <rect
              key={i}
              x={p.x - 3}
              y={chartHeight - 40 - Math.min((p.item.volume / 10000000) * 30, 40)}
              width={6}
              height={Math.min((p.item.volume / 10000000) * 30, 40)}
              fill="rgba(59, 130, 246, 0.2)"
            />
          ))}

          {/* Moving Average overlay */}
          {overlays.ma && (
            <path d={maPathD} fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" opacity={0.8} />
          )}

          {/* Price trajectory */}
          <path d={pathD} fill="none" stroke="#06b6d4" strokeWidth="2.5" />

          {/* Candlestick points */}
          {points.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={3} fill="#06b6d4" />
          ))}

          {/* Predicted Next Day Target Point */}
          {points.length > 0 && (
            <g>
              <line
                x1={points[points.length - 1].x}
                y1={points[points.length - 1].y}
                x2={chartWidth - 50}
                y2={chartHeight - 40 - ((predictedNextDayPrice - minPrice) / (maxPrice - minPrice || 1)) * (chartHeight - 80)}
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="5 5"
              />
              <circle
                cx={chartWidth - 50}
                cy={chartHeight - 40 - ((predictedNextDayPrice - minPrice) / (maxPrice - minPrice || 1)) * (chartHeight - 80)}
                r={6}
                fill="#10b981"
              />
              <text
                x={chartWidth - 110}
                y={chartHeight - 50 - ((predictedNextDayPrice - minPrice) / (maxPrice - minPrice || 1)) * (chartHeight - 80)}
                fill="#10b981"
                fontSize="12"
                fontWeight="bold"
              >
                AI Target: {formatCurrency(predictedNextDayPrice)}
              </text>
            </g>
          )}
        </svg>
      </div>
    </section>
  );
}
