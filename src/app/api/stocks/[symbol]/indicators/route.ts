import { NextResponse } from "next/server";
import { buildLiveAnalysis } from "@/lib/stock-engine";
import { jsonError } from "@/lib/api-error";

export async function GET(_: Request, { params }: { params: { symbol: string } }) {
  try {
    return NextResponse.json((await buildLiveAnalysis(params.symbol)).indicators);
  } catch (error) {
    return jsonError(error);
  }
}
