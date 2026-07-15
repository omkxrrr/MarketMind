import { NextResponse } from "next/server";
import { fetchYahooQuote, getYahooSymbol } from "@/lib/stock-engine";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get("symbol") || "RELIANCE";

  try {
    const quote = await fetchYahooQuote(symbol);
    if (quote && quote.close) {
      const price = Number(quote.close);
      const prevClose = Number(quote.previous_close || price);
      const change = price - prevClose;
      const changePercent = Number(quote.percent_change || (((change / (prevClose || 1)) * 100).toFixed(2)));

      return NextResponse.json({
        symbol: quote.symbol,
        price,
        prevClose,
        change: Number(change.toFixed(2)),
        changePercent,
        open: Number(quote.open || price),
        high: Number(quote.high || price),
        low: Number(quote.low || price),
        volume: Number(quote.volume || 0),
        timestamp: Date.now(),
        isLive: true
      });
    }

    return NextResponse.json({ error: "Failed to fetch live quote" }, { status: 404 });
  } catch (error) {
    return NextResponse.json({ error: "Internal error fetching live quote" }, { status: 500 });
  }
}
