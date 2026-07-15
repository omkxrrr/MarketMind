import ErrorPanel from "@/components/ErrorPanel";
import StockSearchBar from "@/components/StockSearchBar";
import MarketMindLogo from "@/components/MarketMindLogo";
import CompanyLogo from "@/components/CompanyLogo";
import LiveTerminalHeader from "@/components/LiveTerminalHeader";
import TerminalLiveOrderStream from "@/components/TerminalLiveOrderStream";
import TerminalInteractiveChart from "@/components/TerminalInteractiveChart";
import TerminalAnalysisCards from "@/components/TerminalAnalysisCards";
import TerminalFutureCards from "@/components/TerminalFutureCards";
import TerminalComparisonSection from "@/components/TerminalComparisonSection";
import TerminalExplainableAI from "@/components/TerminalExplainableAI";
import TerminalMeters from "@/components/TerminalMeters";
import TerminalTimelineAndAccuracy from "@/components/TerminalTimelineAndAccuracy";
import TerminalNewsAndRecommendation from "@/components/TerminalNewsAndRecommendation";
import WatchlistActionButton from "@/components/WatchlistActionButton";
import StockHistoryRecorder from "@/components/StockHistoryRecorder";
import { buildLiveAnalysis, formatCurrency } from "@/lib/stock-engine";

export const dynamic = "force-dynamic";

interface Props {
  params: {
    symbol: string;
  };
}

export default async function StockDetailPage({ params }: Props) {
  const symbol = params.symbol.toUpperCase();
  let analysis;

  try {
    analysis = await buildLiveAnalysis(symbol);
  } catch (error) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <header className="panel" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div className="eyebrow">Stock Detail View</div>
            <h1 style={{ margin: 0, fontSize: "1.5rem" }}>Live Symbol Investigation</h1>
          </div>
          <div style={{ width: 320 }}>
            <StockSearchBar />
          </div>
        </header>
        <ErrorPanel title="Symbol Lookup Failed" message={error instanceof Error ? error.message : "Unable to retrieve analytical stock data."} />
      </div>
    );
  }

  const isUp = analysis.current.todayChangePercent >= 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <StockHistoryRecorder analysis={analysis} />
      {/* SECTION 1: Live Interactive Terminal Header with Real-Time Ticking */}
      <LiveTerminalHeader current={analysis.current} meta={analysis.meta} />

      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: -12 }}>
        <WatchlistActionButton symbol={analysis.meta.symbol} />
      </div>

      {/* SECTION 1.5: Live Institutional Order Flow & Time & Sales */}
      <TerminalLiveOrderStream symbol={analysis.meta.symbol} basePrice={analysis.current.currentPrice} />

      {/* SECTION 2: Large Candlestick / Interactive Chart */}
      <TerminalInteractiveChart
        symbol={analysis.meta.symbol}
        history={analysis.history}
        predictedNextDayPrice={analysis.prediction.predictedNextDayPrice}
      />

      {/* SECTION 3: Current Market Analysis Cards (10 Cards) */}
      <TerminalAnalysisCards
        current={analysis.current}
        indicators={analysis.indicators}
      />

      {/* SECTION 4: AI Future Prediction Cards (Tomorrow / 7D / 30D) */}
      <TerminalFutureCards
        prediction={analysis.prediction}
        currentPrice={analysis.current.currentPrice}
        symbol={analysis.meta.symbol}
      />

      {/* SECTION 5: Current vs Future Comparison Matrix */}
      <TerminalComparisonSection
        current={analysis.current}
        prediction={analysis.prediction}
      />

      {/* SECTION 6: WHY AI THINKS THIS (Explainable AI reasoning) */}
      <TerminalExplainableAI
        prediction={analysis.prediction}
        indicators={analysis.indicators}
      />

      {/* SECTION 7 & 8: Circular Risk Gauge & Confidence Spectrum */}
      <TerminalMeters
        risk={analysis.prediction.futureRiskLevel}
        confidence={analysis.prediction.confidence}
      />

      {/* SECTION 9 & 10: Prediction Timeline & Historical Accuracy Audit */}
      <TerminalTimelineAndAccuracy
        currentPrice={analysis.current.currentPrice}
        prediction={analysis.prediction}
        backtest={analysis.backtest}
      />

      {/* SECTION 11 & 12: Real-Time News Wire & AI Educational Synthesis */}
      <TerminalNewsAndRecommendation
        symbol={analysis.meta.symbol}
        companyName={analysis.meta.companyName}
        prediction={analysis.prediction}
      />
    </div>
  );
}
