import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-error";
import { STOCKS, fetchHistoricalData } from "@/lib/stock-engine";
import { saveHistoricalData } from "@/lib/storage";

export async function POST(request: NextRequest) {
  try {
    const configuredSecret = process.env.CRON_SECRET;
    const providedSecret = request.headers.get("x-cron-secret");
    if (!configuredSecret || providedSecret !== configuredSecret) {
      return NextResponse.json({ error: "Unauthorized cron request." }, { status: 401 });
    }

    const results = [];
    for (const stock of STOCKS) {
      const history = await fetchHistoricalData(stock.symbol);
      await saveHistoricalData(stock.symbol, history);
      results.push({ symbol: stock.symbol, candles: history.length });
    }

    return NextResponse.json({
      updatedAt: new Date().toISOString(),
      results
    });
  } catch (error) {
    return jsonError(error);
  }
}
