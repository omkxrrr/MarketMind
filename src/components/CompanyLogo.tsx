"use client";

import React, { useState } from "react";

const COMPANY_DOMAINS: Record<string, string> = {
  // Indian NSE/BSE Leaders
  RELIANCE: "ril.com",
  TCS: "tcs.com",
  HDFCBANK: "hdfcbank.com",
  INFY: "infosys.com",
  ICICIBANK: "icicibank.com",
  BHARTIARTL: "airtel.in",
  SBIN: "sbi.co.in",
  ITC: "itcportal.com",
  LT: "larsentoubro.com",
  HINDUNILVR: "hul.co.in",
  TATAMOTORS: "tatamotors.com",
  MM: "mahindra.com",
  MARUTI: "marutisuzuki.com",
  BAJFINANCE: "bajajfinserv.in",
  SUNPHARMA: "sunpharma.com",
  AXISBANK: "axisbank.com",
  KOTAKBANK: "kotak.com",
  TITAN: "titancompany.in",
  NTPC: "ntpc.co.in",
  POWERGRID: "powergrid.in",
  TATASTEEL: "tatasteel.com",
  WIPRO: "wipro.com",
  HCLTECH: "hcltech.com",
  ADANIENT: "adani.com",
  ADANIPORTS: "adaniports.com",
  ONGC: "ongcindia.com",
  COALINDIA: "coalindia.in",
  GRASIM: "grasim.com",
  ASIANPAINT: "asianpaints.com",
  ULTRACEMCO: "ultratechcement.com",
  CIPLA: "cipla.com",
  DRREDDY: "drreddys.com",
  DIVISLAB: "divislabs.com",
  INDUSINDBK: "indusind.com",
  EICHERMOT: "eichermotors.com",
  HEROMOTOCO: "heromotocorp.com",
  TECHM: "techmahindra.com",
  BPCL: "bharatpetroleum.in",
  BRITANNIA: "britannia.co.in",
  HINDALCO: "hindalco.com",
  JSWSTEEL: "jsw.in",
  HAL: "hal-india.co.in",
  BEL: "bel-india.in",
  ZOMATO: "zomato.com",
  PAYTM: "paytm.com",
  JIOFIN: "jfs.in",
  IRCTC: "irctc.co.in",
  SUZLON: "suzlon.com",
  DLF: "dlf.in",
  VEDL: "vedantalimited.com",
  HAVELLS: "havells.com",
  TRENT: "trentlimited.com",
  IOC: "iocl.com",
  GAIL: "gailonline.com",
  PIDILITIND: "pidilite.com",
  AMBUJACEM: "ambujacement.com",
  RECLTD: "recindia.nic.in",
  PFC: "pfcindia.com",

  // US / Global Tech Leaders
  AAPL: "apple.com",
  NVDA: "nvidia.com",
  MSFT: "microsoft.com",
  GOOGL: "abc.xyz",
  AMZN: "amazon.com",
  META: "meta.com",
  TSLA: "tesla.com",
  AMD: "amd.com",
  INTC: "intel.com",
  TSMC: "tsmc.com",
  JPM: "jpmorganchase.com",
  GS: "goldmansachs.com",
  V: "visa.com",
  MA: "mastercard.com",
  NFLX: "netflix.com"
};

interface Props {
  symbol: string;
  companyName?: string;
  size?: number;
}

export default function CompanyLogo({ symbol, companyName = "", size = 56 }: Props) {
  const upperSymbol = symbol.trim().toUpperCase();
  const domain = COMPANY_DOMAINS[upperSymbol] ?? `${upperSymbol.toLowerCase()}.com`;

  const [imgStage, setImgStage] = useState<0 | 1 | 2>(0);

  // Stage 0: Clearbit corporate logo API
  // Stage 1: Google high-res favicon API
  // Stage 2: Sleek institutional circular initials emblem fallback
  const clearbitUrl = `https://logo.clearbit.com/${domain}?size=200`;
  const faviconUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;

  const currentUrl = imgStage === 0 ? clearbitUrl : faviconUrl;

  // Generate initials for sleek fallback
  const initials = upperSymbol.slice(0, 3);

  // Deterministic color gradient based on symbol
  let hash = 0;
  for (let i = 0; i < upperSymbol.length; i++) {
    hash = (hash * 31 + upperSymbol.charCodeAt(i)) >>> 0;
  }
  const hue1 = hash % 360;
  const hue2 = (hue1 + 45) % 360;

  if (imgStage === 2) {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(135deg, hsl(${hue1}, 75%, 32%) 0%, hsl(${hue2}, 85%, 20%) 100%)`,
          border: "2px solid rgba(255, 255, 255, 0.18)",
          boxShadow: "0 4px 14px rgba(0, 0, 0, 0.28)",
          color: "#ffffff",
          fontWeight: 900,
          fontSize: size * 0.35,
          letterSpacing: "-0.03em",
          flexShrink: 0,
          userSelect: "none"
        }}
        title={`${companyName || upperSymbol} Official Emblem`}
      >
        {initials}
      </div>
    );
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#ffffff",
        border: "2px solid var(--line)",
        boxShadow: "0 6px 18px rgba(0, 0, 0, 0.15)",
        overflow: "hidden",
        flexShrink: 0,
        position: "relative"
      }}
    >
      <img
        src={currentUrl}
        alt={`${companyName || upperSymbol} Official Company Logo`}
        style={{
          width: "78%",
          height: "78%",
          objectFit: "contain",
          display: "block",
          imageRendering: "-webkit-optimize-contrast"
        }}
        onError={() => {
          setImgStage((prev) => (prev === 0 ? 1 : 2));
        }}
      />
    </div>
  );
}
