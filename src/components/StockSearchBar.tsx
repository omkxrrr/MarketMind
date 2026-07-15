"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { STOCKS } from "@/lib/stock-engine";

export default function StockSearchBar({ placeholder = "Search ticker (e.g. AAPL, NVDA)..." }: { placeholder?: string }) {
  const router = useRouter();
  const [symbol, setSymbol] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    const normalized = symbol.trim().toUpperCase();
    if (normalized) router.push(`/stock/${normalized}`);
  }

  return (
    <form className="search" onSubmit={submit} style={{ position: "relative" }}>
      <div style={{ position: "relative", flex: 1 }}>
        <span
          style={{
            position: "absolute",
            left: 12,
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: "0.85rem",
            color: "#64748b",
            pointerEvents: "none"
          }}
        >
          🔍
        </span>
        <input
          className="input"
          list="stock-symbols"
          value={symbol}
          onChange={(event) => setSymbol(event.target.value)}
          placeholder={placeholder}
          style={{ paddingLeft: 36 }}
        />
      </div>
      <datalist id="stock-symbols">
        {STOCKS.map((stock) => (
          <option key={stock.symbol} value={stock.symbol}>
            {stock.companyName}
          </option>
        ))}
      </datalist>
      <button className="button primary" type="submit" style={{ padding: "0 18px", fontWeight: 700 }}>
        Analyze →
      </button>
    </form>
  );
}
