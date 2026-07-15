import { NextResponse } from "next/server";
import { buildBacktest, fetchHistoricalData } from "@/lib/stock-engine";
import { jsonError } from "@/lib/api-error";

export async function GET(_: Request, { params }: { params: { symbol: string } }) {
  try {
    const history = await fetchHistoricalData(params.symbol);
    return NextResponse.json({
      symbol: params.symbol.toUpperCase(),
      modelVersion: process.env.MODEL_VERSION ?? "historical-pattern-v1",
      windows: {
        days30: buildBacktest(history, 30),
        days60: buildBacktest(history, 60),
        days90: buildBacktest(history, 90)
      }
    });
  } catch (error) {
    return jsonError(error);
  }
}
