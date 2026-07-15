"use client";

import { StockAnalysis } from "@/types";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarInitials: string;
  exchangePreference: string;
  joinedAt: string;
}

export interface StockViewHistoryItem {
  id: string;
  userEmail: string;
  symbol: string;
  companyName: string;
  exchange: string;
  viewedAt: string; // ISO string
  formattedViewDate: string;
  priceWhenViewed: number;
  changePercentWhenViewed: number;
  aiDirectionWhenViewed: "UP" | "DOWN" | "SIDEWAYS";
  confidenceWhenViewed: number;
  predictedTargetWhenViewed: number;
  signalWhenViewed: string;
}

const CURRENT_USER_KEY = "marketmind_current_user";
const USERS_DB_KEY = "marketmind_users_db";
const STOCK_VIEWS_KEY_PREFIX = "marketmind_stock_views_";

export function getCurrentUser(): UserProfile {
  if (typeof window === "undefined") {
    return {
      id: "user-default",
      name: "Datta (Pro Trader)",
      email: "datta@marketmind.pro",
      role: "Quantitative Analyst & Pro Trader",
      avatarInitials: "DP",
      exchangePreference: "NSE / BSE (India)",
      joinedAt: "2026-07-01"
    };
  }

  try {
    const stored = localStorage.getItem(CURRENT_USER_KEY);
    if (stored) {
      return JSON.parse(stored) as UserProfile;
    }
  } catch {
    // Fallback
  }

  const defaultUser: UserProfile = {
    id: "user-datta",
    name: "Datta (Pro Trader)",
    email: "datta@marketmind.pro",
    role: "Quantitative Analyst & Pro Trader",
    avatarInitials: "DP",
    exchangePreference: "NSE / BSE (India)",
    joinedAt: "2026-07-01"
  };

  try {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(defaultUser));
  } catch {
    // Ignore storage quota
  }

  return defaultUser;
}

export function setCurrentUser(user: UserProfile): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    // Save to users DB
    const db = getAllRegisteredUsers();
    const existingIndex = db.findIndex((u) => u.email.toLowerCase() === user.email.toLowerCase());
    if (existingIndex >= 0) {
      db[existingIndex] = user;
    } else {
      db.push(user);
    }
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
  } catch {
    // Ignore
  }
}

export function getAllRegisteredUsers(): UserProfile[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(USERS_DB_KEY);
    if (stored) {
      return JSON.parse(stored) as UserProfile[];
    }
  } catch {
    // Ignore
  }

  const defaults: UserProfile[] = [
    {
      id: "user-datta",
      name: "Datta (Pro Trader)",
      email: "datta@marketmind.pro",
      role: "Quantitative Analyst & Pro Trader",
      avatarInitials: "DP",
      exchangePreference: "NSE / BSE (India)",
      joinedAt: "2026-07-01"
    },
    {
      id: "user-aditya",
      name: "Aditya Sharma",
      email: "aditya@portfolio.in",
      role: "Institutional Fund Manager",
      avatarInitials: "AS",
      exchangePreference: "NSE / BSE (India)",
      joinedAt: "2026-07-10"
    }
  ];

  try {
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(defaults));
  } catch {
    // Ignore
  }

  return defaults;
}

export function logoutUser(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(CURRENT_USER_KEY);
  } catch {
    // Ignore
  }
}

/**
 * Records a stock view history item for the current logged-in user.
 * "jo stock ka data mene dekha like aaj de stock ka data mujey kal dekhna hai to wo bhi option de and wo mere profile me save hona chahiye"
 */
export function recordStockViewHistory(analysis: StockAnalysis, customUserEmail?: string): void {
  if (typeof window === "undefined" || !analysis) return;

  const user = getCurrentUser();
  const emailKey = (customUserEmail || user?.email || "anonymous@marketmind.pro").toLowerCase();
  const storageKey = `${STOCK_VIEWS_KEY_PREFIX}${emailKey}`;

  try {
    const existingStr = localStorage.getItem(storageKey);
    const existingList: StockViewHistoryItem[] = existingStr ? JSON.parse(existingStr) : [];

    const now = new Date();
    const formattedDate = now.toLocaleString("en-IN", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });

    const newItem: StockViewHistoryItem = {
      id: `${analysis.meta.symbol}-${Date.now()}`,
      userEmail: emailKey,
      symbol: analysis.meta.symbol,
      companyName: analysis.meta.companyName,
      exchange: analysis.meta.exchange,
      viewedAt: now.toISOString(),
      formattedViewDate: formattedDate,
      priceWhenViewed: Number(analysis.current.currentPrice),
      changePercentWhenViewed: Number(analysis.current.todayChangePercent),
      aiDirectionWhenViewed: analysis.prediction.expectedTrend,
      confidenceWhenViewed: analysis.prediction.confidence,
      predictedTargetWhenViewed: Number(analysis.prediction.predictedNextDayPrice),
      signalWhenViewed: analysis.prediction.predictedSignal
    };

    // Keep unique symbol entries clean or keep chronological log (let's keep top 30 unique recent views, updating most recent timestamp)
    const filtered = existingList.filter((item) => item.symbol !== analysis.meta.symbol);
    const updated = [newItem, ...filtered].slice(0, 40);

    localStorage.setItem(storageKey, JSON.stringify(updated));
  } catch {
    // Ignore storage errors
  }
}

export function getSavedStockViews(customUserEmail?: string): StockViewHistoryItem[] {
  if (typeof window === "undefined") return [];
  const user = getCurrentUser();
  const emailKey = (customUserEmail || user?.email || "anonymous@marketmind.pro").toLowerCase();
  const storageKey = `${STOCK_VIEWS_KEY_PREFIX}${emailKey}`;

  try {
    const existingStr = localStorage.getItem(storageKey);
    if (existingStr) {
      return JSON.parse(existingStr) as StockViewHistoryItem[];
    }
  } catch {
    // Ignore
  }

  // Sample initial history if empty so new users see how it works
  return [
    {
      id: "RELIANCE-init",
      userEmail: emailKey,
      symbol: "RELIANCE",
      companyName: "Reliance Industries Ltd.",
      exchange: "NSE",
      viewedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
      formattedViewDate: "Earlier Today",
      priceWhenViewed: 2945.30,
      changePercentWhenViewed: 1.32,
      aiDirectionWhenViewed: "UP",
      confidenceWhenViewed: 82,
      predictedTargetWhenViewed: 2988.50,
      signalWhenViewed: "Buy"
    },
    {
      id: "TCS-init",
      userEmail: emailKey,
      symbol: "TCS",
      companyName: "Tata Consultancy Services Ltd.",
      exchange: "NSE",
      viewedAt: new Date(Date.now() - 3600000 * 24).toISOString(),
      formattedViewDate: "Yesterday",
      priceWhenViewed: 4210.15,
      changePercentWhenViewed: 0.84,
      aiDirectionWhenViewed: "UP",
      confidenceWhenViewed: 76,
      predictedTargetWhenViewed: 4260.00,
      signalWhenViewed: "Buy"
    }
  ];
}

export function deleteStockViewHistoryItem(id: string, customUserEmail?: string): void {
  if (typeof window === "undefined") return;
  const user = getCurrentUser();
  const emailKey = (customUserEmail || user?.email || "anonymous@marketmind.pro").toLowerCase();
  const storageKey = `${STOCK_VIEWS_KEY_PREFIX}${emailKey}`;

  try {
    const existingStr = localStorage.getItem(storageKey);
    if (!existingStr) return;
    const existingList: StockViewHistoryItem[] = JSON.parse(existingStr);
    const updated = existingList.filter((item) => item.id !== id && item.symbol !== id);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  } catch {
    // Ignore
  }
}
