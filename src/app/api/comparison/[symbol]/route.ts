import { NextResponse } from "next/server";
import { buildLiveAnalysis } from "@/lib/stock-engine";
import { jsonError } from "@/lib/api-error";

export async function GET(_: Request, { params }: { params: { symbol: string } }) {
  try {
    const analysis = await buildLiveAnalysis(params.symbol);
    return NextResponse.json({
      current: {
        price: analysis.current.currentPrice,
        trend: analysis.current.todayChangePercent >= 0 ? "Positive" : "Negative",
        volume: analysis.current.volumeStatus,
        signal: analysis.current.currentSignal,
        risk: analysis.current.currentRiskLevel
      },
      future: {
        predictedPrice: analysis.prediction.predictedNextDayPrice,
        trend: analysis.prediction.expectedTrend,
        confidence: analysis.prediction.confidence,
        signal: analysis.prediction.predictedSignal,
        risk: analysis.prediction.futureRiskLevel
      },
      disclaimer: "Educational analysis only. This is not financial advice."
    });
  } catch (error) {
    return jsonError(error);
  }
}
