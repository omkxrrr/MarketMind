import { RiskLevel, Signal } from "@/types";

interface RiskBadgeProps {
  value?: RiskLevel | string;
  level?: RiskLevel | string;
  risk?: RiskLevel | string;
}

interface SignalBadgeProps {
  value?: Signal | string;
  signal?: Signal | string;
}

export function RiskBadge({ value, level, risk }: RiskBadgeProps) {
  const finalRisk = (value ?? level ?? risk ?? "Low") as RiskLevel;
  const badgeClass = finalRisk === "Low" ? "buy" : finalRisk === "High" ? "sell" : "hold";
  return <span className={`badge ${badgeClass}`}>● {finalRisk} Risk</span>;
}

export function SignalBadge({ value, signal }: SignalBadgeProps) {
  const finalSignal = (value ?? signal ?? "Hold") as Signal;
  const badgeClass = finalSignal === "Buy" ? "buy" : finalSignal === "Sell" ? "sell" : "hold";
  const label = typeof finalSignal === "string" ? finalSignal.toUpperCase() : "HOLD";
  return <span className={`badge ${badgeClass}`}>◆ {label}</span>;
}
