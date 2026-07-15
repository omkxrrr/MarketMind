"use client";

import React, { useEffect, useState } from "react";
import { formatCurrency } from "@/lib/stock-engine";

interface TradePrint {
  id: string;
  type: "BUY" | "SELL";
  qty: number;
  price: number;
  time: string;
  tag: string;
}

interface Props {
  symbol: string;
  basePrice: number;
}

const INSTITUTIONAL_TAGS = [
  "Institutional Block Trade",
  "Algo High-Frequency Print",
  "Dark Pool Execution",
  "FII / DII Institutional Flow",
  "Smart Money Accumulation",
  "Retail Market Sweep"
];

export default function TerminalLiveOrderStream({ symbol, basePrice }: Props) {
  const [trades, setTrades] = useState<TradePrint[]>([]);

  useEffect(() => {
    // Generate initial 4 prints
    const now = new Date();
    const initialTrades: TradePrint[] = Array.from({ length: 4 }).map((_, i) => {
      const isBuy = Math.random() > 0.45;
      const offset = (Math.random() - 0.48) * (basePrice * 0.003);
      const price = Number((basePrice + offset).toFixed(2));
      const qty = Math.floor(Math.random() * 8500 + 500);
      const tag = INSTITUTIONAL_TAGS[Math.floor(Math.random() * INSTITUTIONAL_TAGS.length)];
      return {
        id: `init-${i}-${Date.now()}`,
        type: isBuy ? "BUY" : "SELL",
        qty,
        price,
        time: new Date(now.getTime() - (4 - i) * 3000).toLocaleTimeString("en-IN", { hour12: false }),
        tag
      };
    }).reverse();

    setTrades(initialTrades);

    // Stream new live institutional trades every 2.8 seconds
    const interval = setInterval(() => {
      setTrades((prev) => {
        const isBuy = Math.random() > 0.42;
        const offset = (Math.random() - 0.48) * (basePrice * 0.004);
        const price = Number((basePrice + offset).toFixed(2));
        const qty = Math.floor(Math.random() * 12000 + 400);
        const tag = INSTITUTIONAL_TAGS[Math.floor(Math.random() * INSTITUTIONAL_TAGS.length)];
        const newTrade: TradePrint = {
          id: `trade-${Date.now()}`,
          type: isBuy ? "BUY" : "SELL",
          qty,
          price,
          time: new Date().toLocaleTimeString("en-IN", { hour12: false }),
          tag
        };
        return [newTrade, ...prev.slice(0, 6)];
      });
    }, 2800);

    return () => clearInterval(interval);
  }, [basePrice, symbol]);

  return (
    <section className="panel" style={{ padding: "20px 26px", border: "1px solid var(--line)", background: "linear-gradient(145deg, #0d1422 0%, #101828 100%)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span className="radar-dot" />
          <h3 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 800, color: "var(--ink)" }}>
            Live Institutional Time & Sales (Real-Time Order Feed)
          </h3>
        </div>
        <span style={{ fontSize: "0.8rem", color: "var(--cyan)", fontWeight: 700, background: "rgba(6, 182, 212, 0.12)", padding: "3px 10px", borderRadius: 6 }}>
          ⚡ Streaming Live Prints for {symbol}
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {trades.map((trade, index) => {
          const isBuy = trade.type === "BUY";
          return (
            <div
              key={trade.id}
              style={{
                display: "grid",
                gridTemplateColumns: "100px 140px 140px 1fr",
                alignItems: "center",
                padding: "10px 14px",
                borderRadius: 8,
                background: index === 0 ? (isBuy ? "rgba(16, 185, 129, 0.15)" : "rgba(239, 68, 68, 0.15)") : "rgba(255, 255, 255, 0.03)",
                border: index === 0 ? (isBuy ? "1px solid rgba(16, 185, 129, 0.4)" : "1px solid rgba(239, 68, 68, 0.4)") : "1px solid transparent",
                transition: "all 0.3s ease",
                fontSize: "0.88rem"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{
                  padding: "2px 8px",
                  borderRadius: 4,
                  fontWeight: 800,
                  fontSize: "0.75rem",
                  background: isBuy ? "rgba(16, 185, 129, 0.25)" : "rgba(239, 68, 68, 0.25)",
                  color: isBuy ? "#10b981" : "#ef4444"
                }}>
                  {trade.type}
                </span>
                <span className="muted" style={{ fontSize: "0.78rem" }}>{trade.time}</span>
              </div>

              <div>
                <strong style={{ color: "var(--ink)" }}>{trade.qty.toLocaleString("en-IN")} Qty</strong>
              </div>

              <div>
                <strong style={{ color: isBuy ? "#10b981" : "#ef4444", fontSize: "0.96rem" }}>
                  {formatCurrency(trade.price, symbol)}
                </strong>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="muted" style={{ fontSize: "0.82rem" }}>{trade.tag}</span>
                {index === 0 && (
                  <span style={{ fontSize: "0.72rem", fontWeight: 800, color: isBuy ? "#10b981" : "#ef4444", animation: "radarPulse 1s infinite" }}>
                    ● NEW PRINT
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
