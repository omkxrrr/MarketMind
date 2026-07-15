"use client";

import React, { useEffect, useState } from "react";
import CompanyLogo from "./CompanyLogo";
import { formatCurrency } from "@/lib/stock-engine";
import { CurrentMarket, StockMeta } from "@/types";

interface Props {
  current: CurrentMarket;
  meta: StockMeta;
}

export default function LiveTerminalHeader({ current: initialCurrent, meta }: Props) {
  const [current, setCurrent] = useState<CurrentMarket>(initialCurrent);
  const [lastTickDirection, setLastTickDirection] = useState<"UP" | "DOWN" | null>(null);
  const [timeStr, setTimeStr] = useState<string>("");
  const [tickCount, setTickCount] = useState<number>(0);
  const [isRealLiveFeed, setIsRealLiveFeed] = useState<boolean>(false);

  // Update digital clock every second
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      };
      setTimeStr(now.toLocaleTimeString("en-IN", options));
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  // Poll exact live price matching TradingView from /api/live-quote every 3.5 seconds
  useEffect(() => {
    let isMounted = true;

    const fetchExactQuote = async () => {
      try {
        const res = await fetch(`/api/live-quote?symbol=${encodeURIComponent(meta.symbol)}`);
        if (!res.ok) return;
        const data = await res.json();
        if (!isMounted || !data || !data.price) return;

        setCurrent((prev) => {
          const delta = data.price - prev.currentPrice;
          if (Math.abs(delta) > 0.005) {
            setLastTickDirection(delta > 0 ? "UP" : "DOWN");
            setTickCount((c) => c + 1);
            setTimeout(() => setLastTickDirection(null), 900);
          }

          setIsRealLiveFeed(true);

          return {
            ...prev,
            currentPrice: data.price,
            prevClose: data.prevClose || prev.prevClose,
            todayChangePercent: data.changePercent,
            openPrice: data.open || prev.openPrice,
            highPrice: Math.max(prev.highPrice, data.high || data.price),
            lowPrice: Math.min(prev.lowPrice, data.low || data.price),
            volume: data.volume || prev.volume
          };
        });
      } catch {
        // Fallback or keep current if network issue
      }
    };

    fetchExactQuote();
    const interval = setInterval(fetchExactQuote, 3500);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [meta.symbol]);

  const isUp = current.todayChangePercent >= 0;
  const flashClass = lastTickDirection === "UP" ? "flash-up" : lastTickDirection === "DOWN" ? "flash-down" : "";

  return (
    <section className="panel" style={{ padding: "28px 32px", border: "1px solid var(--line)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <CompanyLogo symbol={meta.symbol} companyName={meta.companyName} size={68} />
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, flexWrap: "wrap" }}>
              <span className="eyebrow" style={{ margin: 0 }}>SECTION 1 • TERMINAL TICKER</span>
              <span className="market-status-pill" style={{ background: "rgba(16, 185, 129, 0.15)", border: "1px solid rgba(16, 185, 129, 0.4)", padding: "4px 12px", borderRadius: 999, display: "flex", alignItems: "center", gap: 8 }}>
                <span className="radar-dot" />
                <span style={{ fontWeight: 800, fontSize: "0.78rem", color: "#10b981", letterSpacing: "0.04em" }}>
                  {isRealLiveFeed ? "⚡ EXACT LIVE TRADINGVIEW SYNC • TICKING" : "LIVE MARKET OPEN • TICKING"}
                </span>
              </span>
              <span className="badge buy">{meta.exchange} / {meta.sector}</span>
              {timeStr && (
                <span style={{ fontSize: "0.8rem", color: "var(--cyan)", fontWeight: 700, background: "rgba(6, 182, 212, 0.1)", padding: "3px 10px", borderRadius: 6, border: "1px solid rgba(6, 182, 212, 0.25)" }}>
                  ⏱️ {timeStr} IST {tickCount > 0 && `(Live Tick #${tickCount})`}
                </span>
              )}
            </div>
            <h1 style={{ fontSize: "2.35rem", fontWeight: 900, margin: "4px 0", letterSpacing: "-0.02em", color: "var(--ink)" }}>
              {meta.companyName} ({meta.symbol})
            </h1>
          </div>
        </div>

        <div style={{ textAlign: "right" }}>
          <div className={flashClass} style={{ display: "inline-block" }}>
            <div style={{ fontSize: "2.5rem", fontWeight: 900, color: "var(--ink)", transition: "color 0.2s" }}>
              {formatCurrency(current.currentPrice, meta.symbol)}
            </div>
          </div>
          <div style={{ fontSize: "1.15rem", fontWeight: 800, marginTop: 4 }}>
            <span className={isUp ? "delta-up" : "delta-down"}>
              {isUp ? "▲ +" : "▼ "}{current.todayChangePercent}% today
            </span>
            <span className="muted" style={{ marginLeft: 8, fontWeight: 600 }}>
              ({isUp ? "+" : ""}{formatCurrency(current.currentPrice * (current.todayChangePercent / 100), meta.symbol)})
            </span>
          </div>
        </div>
      </div>

      {/* Header Key Metrics Bar */}
      <div className="grid grid-5" style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid var(--line)" }}>
        <div>
          <span className="muted" style={{ fontSize: "0.78rem", display: "block", fontWeight: 700 }}>OPEN</span>
          <strong style={{ fontSize: "1.1rem", color: "var(--ink)" }}>{formatCurrency(current.openPrice, meta.symbol)}</strong>
        </div>
        <div>
          <span className="muted" style={{ fontSize: "0.78rem", display: "block", fontWeight: 700 }}>DAY HIGH</span>
          <strong style={{ fontSize: "1.1rem", color: "#10b981" }}>{formatCurrency(current.highPrice, meta.symbol)}</strong>
        </div>
        <div>
          <span className="muted" style={{ fontSize: "0.78rem", display: "block", fontWeight: 700 }}>DAY LOW</span>
          <strong style={{ fontSize: "1.1rem", color: "#ef4444" }}>{formatCurrency(current.lowPrice, meta.symbol)}</strong>
        </div>
        <div>
          <span className="muted" style={{ fontSize: "0.78rem", display: "block", fontWeight: 700 }}>PREV CLOSE</span>
          <strong style={{ fontSize: "1.1rem", color: "var(--ink)" }}>{formatCurrency(current.prevClose, meta.symbol)}</strong>
        </div>
        <div>
          <span className="muted" style={{ fontSize: "0.78rem", display: "block", fontWeight: 700 }}>LIVE VOLUME</span>
          <strong style={{ fontSize: "1.1rem", color: "var(--cyan)" }}>
            {(current.volume / 1000000).toFixed(2)}M <span style={{ fontSize: "0.75rem", color: "#10b981" }}>▲ LIVE</span>
          </strong>
        </div>
      </div>
    </section>
  );
}
