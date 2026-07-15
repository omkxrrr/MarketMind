"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import StockSearchBar from "./StockSearchBar";
import MarketMindLogo from "./MarketMindLogo";
import { getCurrentUser, UserProfile } from "@/lib/history-manager";

export default function TerminalNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    setUser(getCurrentUser());
  }, [pathname]);

  // Dynamic stock target: if already on a stock page (e.g. /stock/TCS), keep pointing to that stock. Otherwise point to Stock Selector Hub (/stock).
  const activeStockTarget = pathname?.startsWith("/stock/") ? pathname : "/stock";

  const handleNavigation = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    if (pathname === target) return;
    router.push(target);
  };

  return (
    <header className="top-nav">
      <div className="top-nav-bar">
        <div className="nav-left">
          <Link
            href="/dashboard"
            className="brand"
            onClick={(e) => handleNavigation(e, "/dashboard")}
            style={{ textDecoration: "none" }}
          >
            <MarketMindLogo size={44} showText={true} subtext="PRO" />
          </Link>

          <nav className="nav-links" style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Link
              href="/dashboard"
              onClick={(e) => handleNavigation(e, "/dashboard")}
              className={`nav-button ${pathname === "/dashboard" ? "active" : ""}`}
            >
              Terminal Home
            </Link>
            <Link
              href={activeStockTarget}
              onClick={(e) => handleNavigation(e, activeStockTarget)}
              className={`nav-button ${pathname?.startsWith("/stock") ? "active" : ""}`}
            >
              Stock Detail
            </Link>
            <Link
              href="/watchlist"
              onClick={(e) => handleNavigation(e, "/watchlist")}
              className={`nav-button ${pathname === "/watchlist" ? "active" : ""}`}
            >
              Watchlist
            </Link>
            <Link
              href="/predictions"
              onClick={(e) => handleNavigation(e, "/predictions")}
              className={`nav-button ${pathname === "/predictions" ? "active" : ""}`}
            >
              AI Accuracy Audit
            </Link>
          </nav>
        </div>

        <div className="nav-right" style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ minWidth: 240 }}>
            <StockSearchBar placeholder="Search symbol..." />
          </div>

          <div className="market-status-pill" style={{ padding: "4px 10px" }}>
            <span className="status-dot live" />
            <span style={{ fontSize: "0.74rem" }}>LIVE OPEN</span>
          </div>

          {user ? (
            <Link
              href="/profile"
              onClick={(e) => handleNavigation(e, "/profile")}
              className="button secondary"
              style={{
                padding: "4px 12px",
                fontSize: "0.82rem",
                display: "flex",
                alignItems: "center",
                gap: 8,
                borderRadius: 999,
                border: "1px solid rgba(6, 182, 212, 0.4)",
                background: "rgba(6, 182, 212, 0.1)",
                textDecoration: "none"
              }}
              title="View Profile & Stock History Snapshots"
            >
              <span
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 999,
                  background: "var(--cyan)",
                  color: "#000",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 900,
                  fontSize: "0.72rem"
                }}
              >
                {user.avatarInitials}
              </span>
              <span style={{ fontWeight: 800, color: "var(--ink)" }}>{user.name.split(" ")[0]} • History</span>
            </Link>
          ) : (
            <div style={{ display: "flex", gap: 8 }}>
              <Link
                href="/login"
                onClick={(e) => handleNavigation(e, "/login")}
                className="button ghost"
                style={{ padding: "5px 10px", fontSize: "0.8rem", textDecoration: "none" }}
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={(e) => handleNavigation(e, "/register")}
                className="button primary"
                style={{ padding: "5px 12px", fontSize: "0.8rem", textDecoration: "none" }}
              >
                Register Free
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="ticker-bar">
        <div className="ticker-track">
          <span className="ticker-item">RELIANCE <span className="delta-up">▲1.42%</span></span>
          <span className="ticker-item">TCS <span className="delta-up">▲0.84%</span></span>
          <span className="ticker-item">INFY <span className="delta-up">▲2.10%</span></span>
          <span className="ticker-item">HDFCBANK <span className="delta-down">▼-0.48%</span></span>
          <span className="ticker-item">TATAMOTORS <span className="delta-up">▲1.83%</span></span>
          <span className="ticker-item">SBIN <span className="delta-up">▲1.45%</span></span>
          <span className="ticker-item">ZOMATO <span className="delta-up">▲3.31%</span></span>
          <span className="ticker-item">AAPL <span className="delta-up">▲1.83%</span></span>
          <span className="ticker-item">NVDA <span className="delta-up">▲3.10%</span></span>
          <span className="ticker-item">TSLA <span className="delta-up">▲4.72%</span></span>
          <span className="ticker-item">RELIANCE <span className="delta-up">▲1.42%</span></span>
          <span className="ticker-item">TCS <span className="delta-up">▲0.84%</span></span>
          <span className="ticker-item">INFY <span className="delta-up">▲2.10%</span></span>
          <span className="ticker-item">HDFCBANK <span className="delta-down">▼-0.48%</span></span>
          <span className="ticker-item">TATAMOTORS <span className="delta-up">▲1.83%</span></span>
          <span className="ticker-item">SBIN <span className="delta-up">▲1.45%</span></span>
          <span className="ticker-item">ZOMATO <span className="delta-up">▲3.31%</span></span>
          <span className="ticker-item">AAPL <span className="delta-up">▲1.83%</span></span>
          <span className="ticker-item">NVDA <span className="delta-up">▲3.10%</span></span>
          <span className="ticker-item">TSLA <span className="delta-up">▲4.72%</span></span>
        </div>
      </div>
    </header>
  );
}
