import ErrorPanel from "@/components/ErrorPanel";
import MarketMindLogo from "@/components/MarketMindLogo";
import DashboardLiveTableRow from "@/components/DashboardLiveTableRow";
import { buildBatchAnalysis, DASHBOARD_STOCKS } from "@/lib/stock-engine";
import { getWatchlist } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function WatchlistPage() {
  let symbols = ["RELIANCE", "TCS", "INFY", "HDFCBANK", "ICICIBANK", "TATAMOTORS", "SBIN", "AAPL"];
  try {
    const rows = await getWatchlist();
    if (rows && rows.length > 0) {
      symbols = rows.map((row) => row.symbol);
    }
  } catch {
    // Use fallback high-activity symbols cleanly
  }

  const watchlist = await buildBatchAnalysis(symbols);

  return (
    <>
      <header className="page-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <MarketMindLogo size={46} showText={false} />
          <div>
            <div className="eyebrow">SAVED & TRACKED SYMBOLS</div>
            <h1 style={{ margin: 0 }}>Watchlist Monitor ({watchlist.length} Symbols)</h1>
            <p className="muted" style={{ margin: "4px 0 0" }}>High-frequency live micro-ticking enabled across all tracked symbols.</p>
          </div>
        </div>
        <span className="market-status-pill" style={{ background: "rgba(16, 185, 129, 0.16)", border: "1px solid rgba(16, 185, 129, 0.4)", padding: "4px 14px", borderRadius: 999, display: "flex", alignItems: "center", gap: 8 }}>
          <span className="radar-dot" />
          <span style={{ fontWeight: 800, fontSize: "0.8rem", color: "#10b981" }}>⚡ HIGH-FREQUENCY TICKING ACTIVE</span>
        </span>
      </header>

      <section className="panel">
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
              {watchlist.map((analysis) => (
                <DashboardLiveTableRow key={analysis.meta.symbol} analysis={analysis} />
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
