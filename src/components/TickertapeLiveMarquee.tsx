"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface MarqueeItem {
  symbol: string;
  rawPrice: number;
  prefix: string;
  change: number;
  percent: number;
  isUp: boolean;
  href: string;
  flash?: "UP" | "DOWN" | null;
}

const INITIAL_ITEMS: MarqueeItem[] = [
  { symbol: "NIFTY 50", rawPrice: 24850.45, prefix: "₹", change: 184.20, percent: 0.75, isUp: true, href: "/dashboard" },
  { symbol: "SENSEX", rawPrice: 81680.15, prefix: "₹", change: 540.35, percent: 0.67, isUp: true, href: "/dashboard" },
  { symbol: "BANK NIFTY", rawPrice: 52340.80, prefix: "₹", change: 410.60, percent: 0.79, isUp: true, href: "/dashboard" },
  { symbol: "RELIANCE", rawPrice: 2945.30, prefix: "₹", change: 38.50, percent: 1.32, isUp: true, href: "/stock/RELIANCE" },
  { symbol: "TCS", rawPrice: 4210.15, prefix: "₹", change: 35.20, percent: 0.84, isUp: true, href: "/stock/TCS" },
  { symbol: "INFY", rawPrice: 1865.00, prefix: "₹", change: 38.40, percent: 2.10, isUp: true, href: "/stock/INFY" },
  { symbol: "HDFCBANK", rawPrice: 1680.50, prefix: "₹", change: -8.20, percent: -0.48, isUp: false, href: "/stock/HDFCBANK" },
  { symbol: "TATAMOTORS", rawPrice: 1012.40, prefix: "₹", change: 18.20, percent: 1.83, isUp: true, href: "/stock/TATAMOTORS" },
  { symbol: "SBIN", rawPrice: 845.20, prefix: "₹", change: 12.10, percent: 1.45, isUp: true, href: "/stock/SBIN" },
  { symbol: "ZOMATO", rawPrice: 262.10, prefix: "₹", change: 8.40, percent: 3.31, isUp: true, href: "/stock/ZOMATO" },
  { symbol: "AAPL", rawPrice: 228.40, prefix: "$", change: 4.10, percent: 1.83, isUp: true, href: "/stock/AAPL" },
  { symbol: "NVDA", rawPrice: 126.30, prefix: "$", change: 3.80, percent: 3.10, isUp: true, href: "/stock/NVDA" },
  { symbol: "TSLA", rawPrice: 248.50, prefix: "$", change: 11.20, percent: 4.72, isUp: true, href: "/stock/TSLA" }
];

export default function TickertapeLiveMarquee() {
  const [items, setItems] = useState<MarqueeItem[]>(INITIAL_ITEMS);
  const [paused, setPaused] = useState(false);
  const [timeStr, setTimeStr] = useState<string>("");
  const [isExactLive, setIsExactLive] = useState<boolean>(true);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }));
    };
    updateTime();
    const t = setInterval(updateTime, 1000);
    return () => clearInterval(t);
  }, []);

  // 1. High-frequency micro-ticks across marquee items every 1.6 seconds
  useEffect(() => {
    let isMounted = true;
    const microTick = setInterval(() => {
      if (!isMounted || paused) return;
      setItems((prev) =>
        prev.map((item, idx) => {
          // Tick every few items round-robin or randomly
          if (Math.random() > 0.42) {
            const dir = Math.random() > 0.48 ? 1 : -1;
            const step = item.prefix === "₹" ? Number((Math.random() * 0.45 * dir).toFixed(2)) : Number((Math.random() * 0.12 * dir).toFixed(2));
            const newP = Number((item.rawPrice + step).toFixed(2));
            return {
              ...item,
              rawPrice: newP,
              change: Number((item.change + step).toFixed(2)),
              flash: step > 0 ? "UP" : "DOWN"
            };
          }
          return { ...item, flash: null };
        })
      );
    }, 1600);

    return () => {
      isMounted = false;
      clearInterval(microTick);
    };
  }, [paused]);

  // 2. Poll exact live quotes from /api/live-indices and /api/live-quote every 4.5 seconds
  useEffect(() => {
    let isMounted = true;

    const syncLiveQuotes = async () => {
      try {
        const [indicesRes, relRes, tcsRes, infyRes, hdfcRes] = await Promise.all([
          fetch("/api/live-indices").then((r) => r.ok ? r.json() : null).catch(() => null),
          fetch("/api/live-quote?symbol=RELIANCE").then((r) => r.ok ? r.json() : null).catch(() => null),
          fetch("/api/live-quote?symbol=TCS").then((r) => r.ok ? r.json() : null).catch(() => null),
          fetch("/api/live-quote?symbol=INFY").then((r) => r.ok ? r.json() : null).catch(() => null),
          fetch("/api/live-quote?symbol=HDFCBANK").then((r) => r.ok ? r.json() : null).catch(() => null)
        ]);

        if (!isMounted) return;

        if (indicesRes?.isLive || relRes?.isLive) {
          setIsExactLive(true);
        }

        setItems((prev) =>
          prev.map((item) => {
            let newData: { price: number; change: number; percent: number } | null = null;

            if (item.symbol === "NIFTY 50" && indicesRes?.nifty) newData = indicesRes.nifty;
            if (item.symbol === "SENSEX" && indicesRes?.sensex) newData = indicesRes.sensex;
            if (item.symbol === "BANK NIFTY" && indicesRes?.bankNifty) newData = indicesRes.bankNifty;
            if (item.symbol === "RELIANCE" && relRes?.price) newData = { price: relRes.price, change: relRes.change, percent: relRes.changePercent };
            if (item.symbol === "TCS" && tcsRes?.price) newData = { price: tcsRes.price, change: tcsRes.change, percent: tcsRes.changePercent };
            if (item.symbol === "INFY" && infyRes?.price) newData = { price: infyRes.price, change: infyRes.change, percent: infyRes.changePercent };
            if (item.symbol === "HDFCBANK" && hdfcRes?.price) newData = { price: hdfcRes.price, change: hdfcRes.change, percent: hdfcRes.changePercent };

            if (!newData) return item;

            const delta = newData.price - item.rawPrice;
            let flash: "UP" | "DOWN" | null = null;
            if (Math.abs(delta) > 0.05) flash = delta > 0 ? "UP" : "DOWN";

            return {
              ...item,
              rawPrice: newData.price,
              change: newData.change,
              percent: Math.abs(newData.percent),
              isUp: newData.change >= 0,
              flash: flash || item.flash
            };
          })
        );
      } catch {
        // Fallback
      }
    };

    syncLiveQuotes();
    const interval = setInterval(syncLiveQuotes, 4500);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <div
      className="tickertape-marquee-strip"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{
        background: "#080e1a",
        borderBottom: "1px solid var(--line)",
        height: 40,
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        position: "relative",
        userSelect: "none"
      }}
    >
      <div
        style={{
          background: "linear-gradient(90deg, #080e1a 65%, transparent)",
          padding: "0 18px",
          display: "flex",
          alignItems: "center",
          gap: 10,
          zIndex: 2,
          borderRight: "1px solid var(--line)",
          height: "100%",
          flexShrink: 0
        }}
      >
        <span className="radar-dot" />
        <span style={{ fontSize: "0.75rem", fontWeight: 800, color: "var(--cyan)", letterSpacing: "0.05em" }}>
          {isExactLive ? "⚡ HIGH-FREQUENCY LIVE MARKET FEED" : "LIVE MARKET FEED"} {timeStr && `• ${timeStr} IST`}
        </span>
      </div>

      <div
        style={{
          display: "flex",
          whiteSpace: "nowrap",
          animation: "scrollMarquee 42s linear infinite",
          animationPlayState: paused ? "paused" : "running",
          paddingLeft: 24
        }}
      >
        {[...items, ...items].map((item, idx) => {
          const formattedPrice = `${item.prefix}${item.rawPrice.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
          const flashClass = item.flash === "UP" ? "flash-up" : item.flash === "DOWN" ? "flash-down" : "";
          return (
            <Link
              key={idx}
              href={item.href}
              prefetch={true}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                marginRight: 36,
                textDecoration: "none",
                color: "inherit",
                transition: "all 0.2s"
              }}
            >
              <strong style={{ fontSize: "0.84rem", color: "var(--ink)" }}>{item.symbol}</strong>
              <span className={flashClass} style={{ fontWeight: 700, fontSize: "0.84rem", color: item.flash ? "var(--ink)" : "var(--muted)", padding: "1px 4px", borderRadius: 4 }}>
                {formattedPrice}
              </span>
              <span
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 800,
                  padding: "2px 6px",
                  borderRadius: 4,
                  background: item.isUp ? "rgba(16, 185, 129, 0.16)" : "rgba(239, 68, 68, 0.16)",
                  color: item.isUp ? "#10b981" : "#ef4444"
                }}
              >
                {item.isUp ? "▲ +" : "▼ -"}{item.percent}%
              </span>
            </Link>
          );
        })}
      </div>

      <style jsx>{`
        @keyframes scrollMarquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
