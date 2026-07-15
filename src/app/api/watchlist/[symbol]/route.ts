import { NextResponse } from "next/server";
import { deleteWatchlistSymbol } from "@/lib/storage";
import { normalizeIndianSymbol } from "@/lib/stock-engine";
import { jsonError } from "@/lib/api-error";

export async function DELETE(_: Request, { params }: { params: { symbol: string } }) {
  try {
    await deleteWatchlistSymbol(normalizeIndianSymbol(params.symbol));
    return NextResponse.json({ message: "Stock removed from watchlist" });
  } catch (error) {
    return jsonError(error);
  }
}
