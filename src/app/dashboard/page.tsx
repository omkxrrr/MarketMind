import Link from "next/link";
import ErrorPanel from "@/components/ErrorPanel";
import HeroMarketOverview from "@/components/HeroMarketOverview";
import StockSearchBar from "@/components/StockSearchBar";
import MarketMindLogo from "@/components/MarketMindLogo";
import CompanyLogo from "@/components/CompanyLogo";
import TerminalLiveOrderStream from "@/components/TerminalLiveOrderStream";
import DashboardLiveTableRow from "@/components/DashboardLiveTableRow";
import { RiskBadge, SignalBadge } from "@/components/RiskBadge";
import { STOCKS, DASHBOARD_STOCKS, buildBatchAnalysis, formatCurrency } from "@/lib/stock-engine";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  let analyses;
  try {
    analyses = await buildBatchAnalysis(DASHBOARD_STOCKS.map((s) => s.symbol));
  } catch (error) {
    return (
      <>
        <div
          style={{
            width: "100%",
            marginBottom: 28,
            borderRadius: 16,
            overflow: "hidden",
            border: "1px solid var(--line-strong)",
            background: "linear-gradient(180deg, #091120 0%, #060b14 100%)",
            boxShadow: "0 16px 40px rgba(0, 0, 0, 0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <img
            src="/banner.png"
            alt="MarketMind Stock Market Predictions | AI-Powered Insights Hero Banner"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              imageRendering: "-webkit-optimize-contrast",
              filter: "contrast(1.08) saturate(1.15) brightness(1.02)"
            }}
          />
        </div>

        <header className="panel" style={{ marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div className="eyebrow">Terminal v2.4</div>
            <h1 style={{ margin: 0, fontSize: "1.5rem" }}>MarketMind PRO Terminal</h1>
            <p className="muted" style={{ margin: "4px 0 0" }}>Live market connection required to compute real-time AI probabilities.</p>
          </div>
          <div style={{ width: 320 }}>
            <StockSearchBar />
          </div>
        </header>
        <HeroMarketOverview />
        <ErrorPanel title="Live Market Feed Unavailable" message={error instanceof Error ? error.message : "Unable to establish live connection to Twelve Data market API."} />
      </>
    );
  }

  return (
    <>
      {/* OFFICIAL MARKETMIND HERO BANNER - ULTRA HD SHARP */}
      <div
        style={{
          width: "100%",
          marginBottom: 28,
          borderRadius: 16,
          overflow: "hidden",
          border: "1px solid var(--line-strong)",
          background: "linear-gradient(180deg, #091120 0%, #060b14 100%)",
          boxShadow: "0 16px 40px rgba(0, 0, 0, 0.5)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <img
          src="/banner.png"
          alt="MarketMind Stock Market Predictions | AI-Powered Insights Hero Banner"
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            imageRendering: "-webkit-optimize-contrast",
            filter: "contrast(1.08) saturate(1.15) brightness(1.02)"
          }}
        />
      </div>

      <header style={{ marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <MarketMindLogo size={54} showText={false} />
          <div>
            <div className="eyebrow">Analytical Trading Terminal</div>
            <h1 style={{ margin: 0, fontSize: "1.75rem", fontWeight: 800 }}>MarketMind AI Terminal</h1>
            <p className="muted" style={{ margin: "4px 0 0", fontSize: "0.95rem" }}>
              Real-time quantitative momentum, explainable AI probability forecasts, and institutional market intelligence.
            </p>
          </div>
        </div>
        <div style={{ width: 340 }}>
          <StockSearchBar placeholder="Search stock symbol (e.g. AAPL, NVDA)..." />
        </div>
      </header>

      {/* HERO SECTION: Indices & Market Mood Meter */}
      <HeroMarketOverview analyses={analyses} />

      {/* LIVE INSTITUTIONAL TIME & SALES ORDER FEED ON DASHBOARD */}
      <div style={{ marginBottom: 32 }}>
        <TerminalLiveOrderStream symbol="NIFTY 50 / BLUECHIP INSTITUTIONAL FLOWS" basePrice={24850.45} />
      </div>

      {/* TRACKED TERMINAL STOCKS */}
      <section className="panel">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18, flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <h2 style={{ margin: 0, fontSize: "1.45rem" }}>Active Tracked AI Tickers ({analyses.length} Symbols)</h2>
            <span className="market-status-pill" style={{ background: "rgba(16, 185, 129, 0.16)", border: "1px solid rgba(16, 185, 129, 0.4)", padding: "3px 12px", borderRadius: 999, display: "flex", alignItems: "center", gap: 6 }}>
              <span className="radar-dot" />
              <span style={{ fontWeight: 800, fontSize: "0.76rem", color: "#10b981" }}>⚡ HIGH-FREQUENCY TICKING ACTIVE</span>
            </span>
          </div>
          <span className="muted" style={{ fontSize: "0.85rem", fontWeight: 600 }}>Exact Yahoo Finance / NSE Synchronized Feed</span>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Symbol & Company</th>
                <th>Current Price</th>
                <th>Today Change</th>
                <th>AI Direction</th>
                <th>Model Confidence</th>
                <th>Signal</th>
                <th>Risk Level</th>
                <th>Backtest Accuracy</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {analyses.map((analysis) => (
                <DashboardLiveTableRow key={analysis.meta.symbol} analysis={analysis} />
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="disclaimer-box">
        <strong>Terminal Notice:</strong> This platform is for educational and quantitative research purposes only. AI predictions represent statistical probability estimates derived from historical OHLCV candles and technical indicators, not financial advice.
      </div>
    </>
  );
}
