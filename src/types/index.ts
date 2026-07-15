export type Trend = "UP" | "DOWN" | "SIDEWAYS";
export type Signal = "Buy" | "Hold" | "Sell";
export type RiskLevel = "Low" | "Medium" | "Medium-High" | "High";

export interface StockMeta {
  symbol: string;
  companyName: string;
  exchange: string;
  sector: string;
}

export interface PricePoint {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface IndicatorSet {
  ma7: number;
  ma14: number;
  ma50: number;
  rsi: number;
  macd: number;
  macdSignal: number;
  volatility: number;
  volumeStatus: "High" | "Normal" | "Low";
}

export interface CurrentMarket {
  stockName: string;
  symbol: string;
  currentPrice: number;
  previousClose: number;
  openPrice: number;
  dayHigh: number;
  dayLow: number;
  volume: number;
  todayChangePercent: number;
  movingAverage: number;
  rsi: number;
  macd: string;
  currentSignal: Signal;
  currentRiskLevel: RiskLevel;
  volumeStatus: "High" | "Normal" | "Low";
}

export interface FuturePrediction {
  predictedNextDayPrice: number;
  predictedRange: string;
  sevenDayRange: string;
  expectedTrend: Trend;
  confidence: number;
  predictedSignal: Signal;
  futureRiskLevel: RiskLevel;
  reason: string;
}

export interface BacktestWindow {
  windowDays: number;
  totalPredictions: number;
  correctPredictions: number;
  wrongPredictions: number;
  accuracy: number;
}

export interface BacktestResult {
  totalPredictions: number;
  correctPredictions: number;
  wrongPredictions: number;
  accuracy: number;
  windows?: {
    days30: BacktestWindow;
    days60: BacktestWindow;
    days90: BacktestWindow;
  };
}

export interface StockAnalysis {
  meta: StockMeta;
  current: CurrentMarket;
  indicators: IndicatorSet;
  prediction: FuturePrediction;
  history: PricePoint[];
  chart: Array<{ date: string; actual: number; predicted: number | null }>;
  backtest: BacktestResult;
}
