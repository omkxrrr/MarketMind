"use client";

import { useMemo, useState } from "react";
import { PricePoint } from "@/types";

type Candle = {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  predicted?: boolean;
};

export default function PredictionChart({
  history,
  predictedNextDayPrice
}: {
  history: PricePoint[];
  predictedNextDayPrice: number;
}) {
  const [range, setRange] = useState<"1D" | "7D" | "30D">("30D");
  const visible = useMemo(() => {
    const actualCount = range === "1D" ? 8 : range === "7D" ? 14 : 30;
    const actualCandles: Candle[] = history.slice(-actualCount).map((point) => ({
      date: point.date.slice(5),
      open: point.open,
      high: point.high,
      low: point.low,
      close: point.close,
      volume: point.volume
    }));
    const last = actualCandles[actualCandles.length - 1];
    const futureCandles = Array.from({ length: 7 }, (_, index) => {
      const date = new Date();
      date.setDate(date.getDate() + index + 1);
      const start = index === 0 ? last.close : last.close + (predictedNextDayPrice - last.close) * (index / 7);
      const close = last.close + (predictedNextDayPrice * 1.025 - last.close) * ((index + 1) / 7);
      const spread = Math.max(Math.abs(close - start) * 0.55, last.close * 0.003);

      return {
        date: date.toISOString().slice(5, 10),
        open: start,
        high: Math.max(start, close) + spread,
        low: Math.min(start, close) - spread,
        close,
        volume: Math.round((history[history.length - 1]?.volume ?? 1000000) * (0.58 + index * 0.04)),
        predicted: true
      };
    });

    return [...actualCandles, ...futureCandles];
  }, [history, predictedNextDayPrice, range]);

  const values = visible.flatMap((point) => [point.open, point.high, point.low, point.close]);
  const min = Math.min(...values) * 0.995;
  const max = Math.max(...values) * 1.005;
  const maxVolume = Math.max(...visible.map((point) => point.volume));
  const width = 1040;
  const height = 430;
  const plotTop = 12;
  const plotBottom = 305;
  const volumeTop = 326;
  const volumeBottom = 416;
  const leftPad = 28;
  const rightPad = 76;
  const x = (index: number) => (index / Math.max(1, visible.length - 1)) * (width - leftPad - rightPad) + leftPad;
  const y = (value: number) => plotBottom - ((value - min) / (max - min || 1)) * (plotBottom - plotTop);
  const candleWidth = Math.max(6, Math.min(24, (width - leftPad - rightPad) / visible.length * 0.72));
  const currentPrice = visible.findLast((point) => !point.predicted)?.close ?? visible[visible.length - 1].close;
  const priceTicks = Array.from({ length: 6 }, (_, index) => min + ((max - min) / 5) * index).reverse();
  const dateStep = range === "1D" ? 2 : range === "7D" ? 4 : 6;

  return (
    <section className="panel">
      <div className="page-header" style={{ marginBottom: 8 }}>
        <div>
          <h2>Actual vs Predicted Price</h2>
          <p className="muted">Candles show OHLC movement with volume bars. Dashed candles mark the predicted range.</p>
        </div>
        <div className="actions">
          {(["1D", "7D", "30D"] as const).map((item) => (
            <button
              key={item}
              className={`button ${range === item ? "" : "secondary"}`}
              type="button"
              onClick={() => setRange(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <svg className="chart trading-chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Actual and predicted candlestick price chart">
        <rect x="0" y="0" width={width} height={height} rx="0" fill="#ffffff" />
        {priceTicks.map((price) => (
          <g key={price}>
            <line x1="0" x2={width} y1={y(price)} y2={y(price)} stroke="#d6dbe3" strokeDasharray="1 5" />
            <text x={width - 68} y={y(price) - 4} fill="#6b7280" fontSize="11">
              {Math.round(price).toLocaleString("en-US")}
            </text>
          </g>
        ))}
        {visible.map((point, index) => index % dateStep === 0 ? (
          <line key={`grid-${point.date}-${index}`} x1={x(index)} x2={x(index)} y1="0" y2={height} stroke="#d6dbe3" strokeDasharray="1 5" />
        ) : null)}
        <line x1={leftPad} x2={leftPad} y1="0" y2={height} stroke="#9ca3af" strokeDasharray="4 6" />
        <line x1="0" x2={width} y1={y(currentPrice)} y2={y(currentPrice)} stroke="#ff4d57" strokeDasharray="1 4" />
        <rect x={width - 75} y={y(currentPrice) - 10} width="66" height="20" rx="3" fill="#ff4d57" />
        <text x={width - 42} y={y(currentPrice) + 4} fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
          {Math.round(currentPrice).toLocaleString("en-US")}
        </text>
        {visible.map((point, index) => {
          const center = x(index);
          const bullish = point.close >= point.open;
          const color = bullish ? "#089981" : "#f23645";
          const volumeHeight = Math.max(1, (point.volume / maxVolume) * (volumeBottom - volumeTop));

          return (
            <rect
              key={`volume-${point.date}-${index}`}
              x={center - candleWidth / 2}
              y={volumeBottom - volumeHeight}
              width={candleWidth}
              height={volumeHeight}
              fill={color}
              opacity={point.predicted ? 0.18 : 0.36}
            />
          );
        })}
        {visible.map((point, index) => {
          const center = x(index);
          const bullish = point.close >= point.open;
          const color = bullish ? "#089981" : "#f23645";
          const bodyTop = y(Math.max(point.open, point.close));
          const bodyHeight = Math.max(2, Math.abs(y(point.open) - y(point.close)));

          return (
            <g key={`${point.date}-${index}`}>
              <line
                x1={center}
                x2={center}
                y1={y(point.high)}
                y2={y(point.low)}
                stroke={color}
                strokeWidth="1.2"
                strokeDasharray={point.predicted ? "3 4" : undefined}
              />
              <rect
                x={center - candleWidth / 2}
                y={bodyTop}
                width={candleWidth}
                height={bodyHeight}
                rx="0"
                fill={point.predicted ? "#ffffff" : color}
                stroke={color}
                strokeWidth={point.predicted ? "1.8" : "0"}
                strokeDasharray={point.predicted ? "4 3" : undefined}
              />
            </g>
          );
        })}
        {visible.map((point, index) => index % dateStep === 0 ? (
          <text key={`${point.date}-${index}`} x={x(index)} y={height - 8} fill="#667085" fontSize="11" textAnchor="middle">
            {point.date}
          </text>
        ) : null)}
      </svg>
      <div className="legend">
        <span><i className="dot" /> Actual candles</span>
        <span><i className="dot predicted" /> Predicted candles</span>
      </div>
    </section>
  );
}
