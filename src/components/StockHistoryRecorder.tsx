"use client";

import { useEffect } from "react";
import { StockAnalysis } from "@/types";
import { recordStockViewHistory } from "@/lib/history-manager";

export default function StockHistoryRecorder({ analysis }: { analysis: StockAnalysis }) {
  useEffect(() => {
    if (analysis && analysis.meta && analysis.meta.symbol) {
      recordStockViewHistory(analysis);
    }
  }, [analysis]);

  return null;
}
