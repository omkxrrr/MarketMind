import { NextResponse } from "next/server";
import { fetchHistoricalData } from "@/lib/stock-engine";
import { jsonError } from "@/lib/api-error";

export async function GET(_: Request, { params }: { params: { symbol: string } }) {
  try {
    return NextResponse.json(await fetchHistoricalData(params.symbol));
  } catch (error) {
    return jsonError(error);
  }
}
