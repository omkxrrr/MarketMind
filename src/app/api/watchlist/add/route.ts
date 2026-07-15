import { NextResponse } from "next/server";
import { normalizeSymbol } from "@/lib/stock-engine";
import { addWatchlistSymbol } from "@/lib/storage";
import { jsonError } from "@/lib/api-error";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const symbol = normalizeSymbol(String(body.symbol ?? ""));
    if (!symbol) return NextResponse.json({ error: "Symbol is required." }, { status: 400 });
    return NextResponse.json(await addWatchlistSymbol(symbol), { status: 201 });
  } catch (error) {
    return jsonError(error);
  }
}
