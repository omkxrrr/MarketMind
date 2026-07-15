import { NextResponse } from "next/server";
import { DataProviderError } from "@/lib/stock-engine";
import { StorageError } from "@/lib/storage";

export function jsonError(error: unknown) {
  const message = error instanceof Error ? error.message : "Unexpected server error.";
  const status = error instanceof DataProviderError || error instanceof StorageError ? error.statusCode : 500;

  return NextResponse.json(
    {
      error: message,
      usesMockData: false
    },
    { status }
  );
}
