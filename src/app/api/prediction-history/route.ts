import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-error";
import { getPredictionHistory } from "@/lib/storage";

export async function GET(request: NextRequest) {
  try {
    const symbol = request.nextUrl.searchParams.get("symbol") ?? undefined;
    return NextResponse.json(await getPredictionHistory(symbol));
  } catch (error) {
    return jsonError(error);
  }
}
