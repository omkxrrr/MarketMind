"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import CompanyLogo from "@/components/CompanyLogo";
import MarketMindLogo from "@/components/MarketMindLogo";
import StockSearchBar from "@/components/StockSearchBar";
import { DASHBOARD_STOCKS, formatCurrency } from "@/lib/stock-engine";
import { getCurrentUser, getSavedStockViews, StockViewHistoryItem } from "@/lib/history-manager";

export default function StockSelectorHubPage() {
  const [historyItems, setHistoryItems] = useState<StockViewHistoryItem[]>([]);
  const [filterQuery, setFilterQuery] = useState("");

  useEffect(() => {
    const user = getCurrentUser();
    const views = getSavedStockViews(user.email);
    setHistoryItems(views);
  }, []);

  const filteredStocks = DASHBOARD_STOCKS.filter((stock) => {
    const q = filterQuery.toLowerCase();
    return stock.symbol.toLowerCase().includes(q) || stock.companyName.toLowerCase().includes(q);
  });

  return (
    <div style={{ maxWidth: 1280, margin: "24px auto", padding: "0 20px" }}>
      {/* Header */}
      <header
        className="panel"
        style={{
          padding: "28px 36px",
          border: "1px solid var(--line-strong)",
          background: "linear-gradient(135deg, #091120 0%, #060b14 100%)",
          marginBottom: 32,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 20
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <MarketMindLogo size={50} showText={false} />
          <div>
            <div className="eyebrow" style={{ color: "var(--cyan)", fontWeight: 800 }}>STOCK SELECTOR HUB</div>
            <h1 style={{ margin: 0, fontSize: "1.75rem" }}>Select a Stock to Analyze</h1>
            <p className="muted" style={{ margin: "6px 0 0", fontSize: "0.95rem" }}>
              No stock opened automatically. Please explicitly select any symbol below or from your recent history to launch full AI technical analysis and price forecasting.
            </p>
          </div>
        </div>

        <div style={{ width: 320 }}>
          <StockSearchBar placeholder="Search any stock symbol..." />
        </div>
      </header>

      {/* Recently Opened / Viewed Stocks Section (If any) */}
      {historyItems.length > 0 && (
        <section className="panel" style={{ padding: "26px 30px", marginBottom: 32, border: "1px solid rgba(6, 182, 212, 0.3)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <div>
              <div className="eyebrow" style={{ color: "var(--cyan)", fontWeight: 800 }}>USER SESSION HISTORY</div>
              <h2 style={{ margin: 0, fontSize: "1.35rem" }}>Recently Opened By You</h2>
            </div>
            <span className="badge buy" style={{ padding: "4px 12px", fontSize: "0.8rem", fontWeight: 800 }}>
              ⏱ {historyItems.length} Saved Snapshots
            </span>
          </div>

          <div className="grid grid-4" style={{ gap: 16 }}>
            {historyItems.slice(0, 4).map((item) => {
              const isUsd = ["AAPL", "NVDA", "TSLA", "MSFT", "GOOGL", "AMZN"].includes(item.symbol);
              return (
                <div
                  key={item.id}
                  style={{
                    padding: "18px 20px",
                    borderRadius: 14,
                    background: "rgba(15, 23, 42, 0.6)",
                    border: "1px solid var(--line)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                    <CompanyLogo symbol={item.symbol} companyName={item.companyName} size={42} />
                    <div>
                      <strong style={{ fontSize: "1.1rem", color: "var(--ink)" }}>{item.symbol}</strong>
                      <div className="muted" style={{ fontSize: "0.78rem" }}>{item.companyName}</div>
                    </div>
                  </div>

                  <div style={{ marginBottom: 16 }}>
                    <div className="muted" style={{ fontSize: "0.76rem", textTransform: "uppercase" }}>Last Viewed Price ({item.viewedAtDate})</div>
                    <strong style={{ fontSize: "1.15rem", color: "var(--ink)" }}>
                      {formatCurrency(item.viewedPrice, item.symbol)}
                    </strong>
                  </div>

                  <Link
                    href={`/stock/${item.symbol}`}
                    className="button primary"
                    style={{
                      width: "100%",
                      textAlign: "center",
                      padding: "8px 0",
                      fontSize: "0.85rem",
                      fontWeight: 800,
                      borderRadius: 8,
                      textDecoration: "none"
                    }}
                  >
                    Re-open {item.symbol} →
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Full Market Directory Table */}
      <section className="panel" style={{ padding: "28px 32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, marginBottom: 22 }}>
          <div>
            <div className="eyebrow" style={{ color: "var(--ink)", fontWeight: 800 }}>MARKET DIRECTORY ({filteredStocks.length} SYMBOLS)</div>
            <h2 style={{ margin: 0, fontSize: "1.4rem" }}>Choose a Company to Open</h2>
          </div>

          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <input
              type="text"
              placeholder="Filter list below..."
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              style={{
                padding: "8px 16px",
                borderRadius: 999,
                border: "1px solid var(--line-strong)",
                background: "rgba(0,0,0,0.4)",
                color: "var(--ink)",
                fontSize: "0.88rem",
                width: 220
              }}
            />
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Symbol & Company</th>
                <th>Exchange</th>
                <th>Sector</th>
                <th>Status</th>
                <th style={{ textAlign: "right" }}>Explicit Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStocks.map((stock) => (
                <tr key={stock.symbol}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <CompanyLogo symbol={stock.symbol} companyName={stock.companyName} size={40} />
                      <div>
                        <strong style={{ fontSize: "1.08rem", color: "var(--ink)" }}>{stock.symbol}</strong>
                        <div className="muted" style={{ fontSize: "0.84rem" }}>{stock.companyName}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span style={{ fontWeight: 700, color: "var(--cyan)" }}>{stock.exchange}</span>
                  </td>
                  <td>
                    <span className="muted" style={{ fontWeight: 600 }}>{stock.sector}</span>
                  </td>
                  <td>
                    <span className="status-badge live" style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "3px 10px", borderRadius: 999, fontSize: "0.76rem", background: "rgba(16, 185, 129, 0.12)", color: "#10b981", fontWeight: 800 }}>
                      <span className="radar-dot" /> LIVE CONNECTED
                    </span>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <Link
                      href={`/stock/${stock.symbol}`}
                      className="button primary"
                      style={{
                        padding: "8px 18px",
                        fontSize: "0.86rem",
                        fontWeight: 800,
                        borderRadius: 8,
                        textDecoration: "none",
                        display: "inline-block"
                      }}
                    >
                      Open {stock.symbol} Analysis →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
