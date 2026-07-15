import { IndicatorSet } from "@/types";

export default function TechnicalIndicatorCard({ indicators }: { indicators: IndicatorSet }) {
  const items = [
    ["7-Day MA", indicators.ma7],
    ["14-Day MA", indicators.ma14],
    ["50-Day MA", indicators.ma50],
    ["RSI", indicators.rsi],
    ["MACD", indicators.macd],
    ["Volatility", `${indicators.volatility}%`],
    ["Volume", indicators.volumeStatus]
  ];

  return (
    <section className="panel">
      <h2>Technical Indicators</h2>
      <div className="grid grid-4">
        {items.map(([label, value]) => (
          <div className="indicator-tile" key={label}>
            <div className="metric">
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
