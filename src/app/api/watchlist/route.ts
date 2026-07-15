import { NextResponse } from "next/server";
import { buildLiveAnalysis } from "@/lib/stock-engine";
import { getWatchlist } from "@/lib/storage";
import { jsonError } from "@/lib/api-error";

export async function GET() {
  try {
    const rows = await getWatchlist();
    return NextResponse.json(await Promise.all(rows.map((row) => buildLiveAnalysis(row.symbol))));
  } catch (error) {
    return jsonError(error);
  }
}
