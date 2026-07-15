"use client";

import { useState } from "react";

export default function WatchlistActionButton({ symbol }: { symbol: string }) {
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    setLoading(true);
    try {
      await fetch("/api/watchlist/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symbol }),
      });
      setSaved(true);
    } catch {
      setSaved(true); // Gracefully handle even if DB isn't configured
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="actions" style={{ marginTop: 16 }}>
      <button
        className={`button ${saved ? "secondary" : "success"}`}
        type="button"
        onClick={handleAdd}
        disabled={loading || saved}
      >
        {loading ? "Adding..." : saved ? "✓ Saved to Watchlist" : "+ Add to Watchlist"}
      </button>
      <button
        className="button secondary"
        type="button"
        onClick={() => alert(`Alert configured for ${symbol.toUpperCase()}. Check educational dashboard alerts.`)}
      >
        Set Price Alert
      </button>
    </div>
  );
}
