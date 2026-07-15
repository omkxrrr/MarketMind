"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CompanyLogo from "@/components/CompanyLogo";
import { RiskBadge, SignalBadge } from "@/components/RiskBadge";
import {
  getCurrentUser,
  setCurrentUser,
  logoutUser,
  getSavedStockViews,
  deleteStockViewHistoryItem,
  UserProfile,
  StockViewHistoryItem
} from "@/lib/history-manager";
import { formatCurrency } from "@/lib/stock-engine";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [historyItems, setHistoryItems] = useState<StockViewHistoryItem[]>([]);
  const [livePrices, setLivePrices] = useState<Record<string, { price: number; changePercent: number }>>({});
  const [nameInput, setNameInput] = useState("");
  const [exchangeInput, setExchangeInput] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    const current = getCurrentUser();
    setUser(current);
    setNameInput(current.name);
    setExchangeInput(current.exchangePreference);

    const views = getSavedStockViews(current.email);
    setHistoryItems(views);
  }, []);

  // Poll live quotes for all saved history items so user can compare "past viewed price vs live today price"
  useEffect(() => {
    if (!historyItems.length) return;
    let isMounted = true;

    const fetchLiveUpdates = async () => {
      const symbols = Array.from(new Set(historyItems.map((item) => item.symbol)));
      const newMap: Record<string, { price: number; changePercent: number }> = {};

      await Promise.all(
        symbols.map(async (sym) => {
          try {
            const res = await fetch(`/api/live-quote?symbol=${encodeURIComponent(sym)}`);
            if (res.ok) {
              const data = await res.json();
              if (data && data.price) {
                newMap[sym] = { price: data.price, changePercent: data.changePercent };
              }
            }
          } catch {
            // Ignore
          }
        })
      );

      if (isMounted && Object.keys(newMap).length > 0) {
        setLivePrices((prev) => ({ ...prev, ...newMap }));
      }
    };

    fetchLiveUpdates();
    const interval = setInterval(fetchLiveUpdates, 5000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [historyItems]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const updated: UserProfile = {
      ...user,
      name: nameInput.trim() || user.name,
      exchangePreference: exchangeInput || user.exchangePreference
    };
    setCurrentUser(updated);
    setUser(updated);
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleLogout = () => {
    logoutUser();
    router.push("/login");
  };

  const handleDeleteHistory = (id: string) => {
    if (!user) return;
    deleteStockViewHistoryItem(id, user.email);
    setHistoryItems((prev) => prev.filter((item) => item.id !== id && item.symbol !== id));
  };

  if (!user) {
    return (
      <div style={{ padding: "60px 20px", textAlign: "center" }}>
        <h2>Loading Profile Workspace...</h2>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1280, margin: "24px auto", padding: "0 20px" }}>
      {/* Profile Header Banner */}
      <section
        className="panel"
        style={{
          padding: "32px 36px",
          border: "1px solid var(--line)",
          background: "linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(8, 14, 26, 0.98))",
          marginBottom: 32,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 24
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 999,
              background: "linear-gradient(135deg, var(--cyan), #3b82f6)",
              color: "#000",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "2.2rem",
              fontWeight: 900,
              boxShadow: "0 0 25px rgba(6, 182, 212, 0.4)"
            }}
          >
            {user.avatarInitials}
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, flexWrap: "wrap" }}>
              <span className="eyebrow" style={{ margin: 0 }}>SECTION 1 • INSTITUTIONAL ACCOUNT</span>
              <span className="market-status-pill" style={{ background: "rgba(16, 185, 129, 0.15)", border: "1px solid rgba(16, 185, 129, 0.4)", padding: "4px 14px", borderRadius: 999, display: "flex", alignItems: "center", gap: 8 }}>
                <span className="radar-dot" />
                <span style={{ fontWeight: 800, fontSize: "0.8rem", color: "#10b981" }}>PRO TIER • ACTIVE SESSION</span>
              </span>
            </div>
            <h1 style={{ fontSize: "2.3rem", fontWeight: 900, color: "var(--ink)", margin: "4px 0" }}>
              {user.name}
            </h1>
            <p className="muted" style={{ fontSize: "0.95rem", margin: 0 }}>
              ✉️ {user.email} • 🏷️ {user.role} • Joined {user.joinedAt}
            </p>
          </div>
        </div>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="button secondary"
            style={{ padding: "10px 18px", fontSize: "0.9rem", fontWeight: 700 }}
          >
            {isEditing ? "Cancel Editing" : "⚙️ Edit Profile"}
          </button>
          <Link href="/login" className="button secondary" style={{ padding: "10px 18px", fontSize: "0.9rem", fontWeight: 700 }}>
            🔄 Switch Account
          </Link>
          <button
            onClick={handleLogout}
            className="button ghost"
            style={{ padding: "10px 18px", fontSize: "0.9rem", fontWeight: 700, color: "#ef4444", borderColor: "rgba(239,68,68,0.3)" }}
          >
            Sign Out
          </button>
        </div>
      </section>

      {saveSuccess && (
        <div style={{ background: "rgba(16, 185, 129, 0.15)", border: "1px solid rgba(16, 185, 129, 0.4)", color: "#10b981", padding: "14px 20px", borderRadius: 12, marginBottom: 24, fontWeight: 700 }}>
          ✅ Profile preferences saved successfully to your persistent session!
        </div>
      )}

      {/* Edit Profile Collapsible Form */}
      {isEditing && (
        <section className="panel" style={{ padding: "26px 30px", border: "1px solid var(--cyan)", marginBottom: 32, background: "rgba(6, 182, 212, 0.05)" }}>
          <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--ink)", marginBottom: 16 }}>Edit Account Details</h3>
          <form onSubmit={handleSaveProfile} className="grid grid-2" style={{ gap: 20, alignItems: "end" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--muted)", marginBottom: 6 }}>
                FULL NAME
              </label>
              <input className="input" value={nameInput} onChange={(e) => setNameInput(e.target.value)} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--muted)", marginBottom: 6 }}>
                EXCHANGE & CURRENCY PREFERENCE
              </label>
              <select className="select" value={exchangeInput} onChange={(e) => setExchangeInput(e.target.value)}>
                <option value="NSE / BSE (India • ₹ INR)">NSE / BSE (India • ₹ INR)</option>
                <option value="NASDAQ / NYSE (US • $ USD)">NASDAQ / NYSE (US • $ USD)</option>
                <option value="Global Dual Benchmarks">Global Dual Benchmarks</option>
              </select>
            </div>
            <div style={{ gridColumn: "1 / -1", display: "flex", gap: 12 }}>
              <button type="submit" className="button primary" style={{ padding: "10px 24px", fontWeight: 800 }}>Save Changes</button>
            </div>
          </form>
        </section>
      )}

      {/* MAIN FEATURE: VIEW HISTORY & PERSISTED SNAPSHOTS */}
      <section className="panel" style={{ padding: "32px 36px", border: "1px solid var(--line)", marginBottom: 36 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span className="badge buy" style={{ background: "rgba(6, 182, 212, 0.15)", color: "var(--cyan)", fontWeight: 800 }}>
                PERSISTENT SNAPSHOT LOG
              </span>
              <span className="eyebrow" style={{ margin: 0 }}>SECTION 2 • SAVED ANALYSIS AUDIT</span>
            </div>
            <h2 style={{ fontSize: "1.8rem", fontWeight: 900, color: "var(--ink)", marginTop: 6, marginBottom: 4 }}>
              Recently Viewed Stock Data & Past vs Present Comparison
            </h2>
            <p className="muted" style={{ fontSize: "0.95rem", margin: 0 }}>
              Every stock you analyze is saved here. Compare the price when you viewed it yesterday against today&apos;s real-time live price!
            </p>
          </div>

          <span style={{ fontSize: "0.85rem", fontWeight: 700, background: "rgba(255,255,255,0.05)", padding: "6px 14px", borderRadius: 8, border: "1px solid var(--line)" }}>
            📊 {historyItems.length} Saved Snapshots
          </span>
        </div>

        {historyItems.length === 0 ? (
          <div style={{ padding: "50px 20px", textAlign: "center", background: "rgba(15, 23, 42, 0.3)", borderRadius: 14, border: "1px dashed var(--line)" }}>
            <h3 style={{ fontSize: "1.3rem", color: "var(--ink)", marginBottom: 10 }}>No stock snapshots recorded yet!</h3>
            <p className="muted" style={{ maxWidth: 500, margin: "0 auto 24px" }}>
              Visit any stock on our dashboard or search bar (`RELIANCE`, `TCS`, `INFY`, `AAPL`). We automatically take a timestamped snapshot so you can check back tomorrow and audit accuracy!
            </p>
            <Link href="/dashboard" className="button primary" style={{ padding: "12px 24px", fontSize: "1rem", fontWeight: 800 }}>
              Explore Stocks on Dashboard →
            </Link>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {historyItems.map((item) => {
              const live = livePrices[item.symbol];
              const currentPriceNow = live?.price ?? item.priceWhenViewed;
              const deltaFromViewed = currentPriceNow - item.priceWhenViewed;
              const deltaPercent = ((deltaFromViewed / (item.priceWhenViewed || 1)) * 100).toFixed(2);
              const isGainSinceView = deltaFromViewed >= 0;

              return (
                <div
                  key={item.id}
                  style={{
                    padding: "22px 26px",
                    borderRadius: 14,
                    border: "1px solid var(--line)",
                    background: "rgba(15, 23, 42, 0.45)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 24,
                    transition: "all 0.2s"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--cyan)"}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--line)"}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                    <CompanyLogo symbol={item.symbol} companyName={item.companyName} size={54} />
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                        <span style={{ fontSize: "1.25rem", fontWeight: 900, color: "var(--ink)" }}>{item.symbol}</span>
                        <span className="badge buy" style={{ fontSize: "0.72rem" }}>{item.exchange}</span>
                        <span style={{ fontSize: "0.78rem", color: "var(--cyan)", fontWeight: 700, background: "rgba(6, 182, 212, 0.1)", padding: "2px 8px", borderRadius: 4 }}>
                          ⏱️ Viewed: {item.formattedViewDate}
                        </span>
                      </div>
                      <div style={{ fontSize: "0.88rem", color: "var(--muted)", fontWeight: 600 }}>{item.companyName}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 8 }}>
                        <span style={{ fontSize: "0.82rem", color: item.aiDirectionWhenViewed === "UP" ? "#10b981" : "#ef4444", fontWeight: 800 }}>
                          AI Prediction When Viewed: {item.aiDirectionWhenViewed === "UP" ? "▲ BULLISH UP" : "▼ BEARISH DOWN"} ({item.confidenceWhenViewed}% conf)
                        </span>
                        <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>
                          Target: {formatCurrency(item.predictedTargetWhenViewed, item.symbol)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Comparison: Price When Viewed vs Live Today */}
                  <div style={{ display: "flex", alignItems: "center", gap: 32, flexWrap: "wrap" }}>
                    <div style={{ textAlign: "right" }}>
                      <span className="muted" style={{ fontSize: "0.75rem", display: "block", fontWeight: 700 }}>PRICE WHEN VIEWED</span>
                      <strong style={{ fontSize: "1.15rem", color: "var(--ink)" }}>
                        {formatCurrency(item.priceWhenViewed, item.symbol)}
                      </strong>
                    </div>

                    <div style={{ textAlign: "right", paddingLeft: 20, borderLeft: "1px solid var(--line)" }}>
                      <span className="muted" style={{ fontSize: "0.75rem", display: "block", fontWeight: 700 }}>LIVE PRICE TODAY</span>
                      <strong style={{ fontSize: "1.25rem", color: live ? "var(--ink)" : "var(--muted)" }}>
                        {formatCurrency(currentPriceNow, item.symbol)}
                      </strong>
                      <div style={{ fontSize: "0.82rem", fontWeight: 800, marginTop: 2 }}>
                        <span className={isGainSinceView ? "delta-up" : "delta-down"}>
                          {isGainSinceView ? "▲ +" : "▼ "}{formatCurrency(deltaFromViewed, item.symbol)} ({isGainSinceView ? "+" : ""}{deltaPercent}% since viewed)
                        </span>
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: 10 }}>
                      <Link href={`/stock/${item.symbol}`} className="button primary" style={{ padding: "10px 16px", fontSize: "0.88rem", fontWeight: 800 }}>
                        Re-Open Terminal →
                      </Link>
                      <button
                        onClick={() => handleDeleteHistory(item.id)}
                        className="button ghost"
                        style={{ padding: "10px 12px", color: "var(--muted)", fontSize: "0.82rem" }}
                        title="Remove snapshot"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Quick Links / Watchlist Integration Banner */}
      <div className="grid grid-2" style={{ gap: 24 }}>
        <section className="panel" style={{ padding: "26px 30px", border: "1px solid var(--line)" }}>
          <div className="eyebrow">INSTITUTIONAL WATCHLIST</div>
          <h3 style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--ink)", marginBottom: 8 }}>My Tracked Watchlist</h3>
          <p className="muted" style={{ fontSize: "0.9rem", marginBottom: 18 }}>
            Jump directly to your monitored portfolio symbols or add new high-momentum candidates.
          </p>
          <Link
            href="/watchlist"
            onClick={(e) => { e.preventDefault(); router.push("/watchlist"); }}
            className="button secondary"
            style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 800 }}
          >
            Open Watchlist Center →
          </Link>
        </section>

        <section className="panel" style={{ padding: "26px 30px", border: "1px solid var(--line)" }}>
          <div className="eyebrow">AI ACCURACY AUDIT</div>
          <h3 style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--ink)", marginBottom: 8 }}>Model Performance Verification</h3>
          <p className="muted" style={{ fontSize: "0.9rem", marginBottom: 18 }}>
            Audit quantitative predictions against actual historical prices across all NSE, BSE, and US benchmarks.
          </p>
          <Link
            href="/predictions"
            onClick={(e) => { e.preventDefault(); router.push("/predictions"); }}
            className="button secondary"
            style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 800 }}
          >
            Inspect Prediction Accuracy →
          </Link>
        </section>
      </div>
    </div>
  );
}
