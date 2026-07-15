import { NextRequest, NextResponse } from "next/server";
import { searchStocks } from "@/lib/stock-engine";

export function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("query") ?? "";
  return NextResponse.json(searchStocks(query));
}
