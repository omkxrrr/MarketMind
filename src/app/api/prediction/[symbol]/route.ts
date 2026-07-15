import { NextResponse } from "next/server";
import { buildLiveAnalysis } from "@/lib/stock-engine";
import { jsonError } from "@/lib/api-error";
import { savePrediction } from "@/lib/storage";

export async function GET(_: Request, { params }: { params: { symbol: string } }) {
  try {
    const analysis = await buildLiveAnalysis(params.symbol);
    await savePrediction(analysis);
    return NextResponse.json({
      symbol: analysis.meta.symbol,
      currentPrice: analysis.current.currentPrice,
      predictedPrice: analysis.prediction.predictedNextDayPrice,
      predictedRange: analysis.prediction.predictedRange,
      trend: analysis.prediction.expectedTrend,
      confidence: analysis.prediction.confidence,
      signal: analysis.prediction.predictedSignal,
      risk: analysis.prediction.futureRiskLevel,
      reason: analysis.prediction.reason,
      disclaimer: "Educational analysis only. This is not financial advice.",
      modelVersion: process.env.MODEL_VERSION ?? "historical-pattern-v1"
    });
  } catch (error) {
    return jsonError(error);
  }
}
