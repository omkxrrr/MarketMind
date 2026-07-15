"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MarketMindLogo from "@/components/MarketMindLogo";
import { setCurrentUser, getAllRegisteredUsers, UserProfile } from "@/lib/history-manager";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your registered email and terminal password.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const users = getAllRegisteredUsers();
      const match = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());

      if (match) {
        setCurrentUser(match);
        router.push("/profile");
      } else {
        // Create matching session or register automatically
        const initials = email.split("@")[0].slice(0, 2).toUpperCase() || "AN";
        const customUser: UserProfile = {
          id: `user-${Date.now()}`,
          name: email.split("@")[0].toUpperCase(),
          email: email.trim().toLowerCase(),
          role: "Quantitative Analyst & Pro Trader",
          avatarInitials: initials,
          exchangePreference: "NSE / BSE (India)",
          joinedAt: new Date().toISOString().slice(0, 10)
        };
        setCurrentUser(customUser);
        router.push("/profile");
      }
    }, 600);
  };

  const handleQuickLogin = (user: UserProfile) => {
    setCurrentUser(user);
    router.push("/profile");
  };

  return (
    <div style={{ maxWidth: 880, margin: "40px auto", padding: "0 20px" }}>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ display: "inline-block", marginBottom: 16 }}>
          <MarketMindLogo size={64} showText={true} subtext="PRO AUTH SUITE" />
        </div>
        <h1 style={{ fontSize: "2.4rem", fontWeight: 900, color: "var(--ink)", margin: "8px 0" }}>
          Terminal Login
        </h1>
        <p className="muted" style={{ fontSize: "1.05rem", maxWidth: 580, margin: "0 auto" }}>
          Access your saved AI predictions, historical stock snapshots (`past vs live comparisons`), and personalized watchlist.
        </p>
      </div>

      <div className="grid grid-2" style={{ gap: 28, alignItems: "start" }}>
        {/* Login Form Panel */}
        <section className="panel" style={{ padding: "32px 34px", border: "1px solid var(--line)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <span className="eyebrow" style={{ margin: 0 }}>SECTION 1 • SESSION AUTHENTICATION</span>
            <span className="badge buy" style={{ background: "rgba(6, 182, 212, 0.15)", color: "var(--cyan)", fontWeight: 800 }}>
              SECURE SESSION
            </span>
          </div>

          {error && (
            <div style={{ background: "rgba(239, 68, 68, 0.15)", border: "1px solid rgba(239, 68, 68, 0.4)", color: "#ef4444", padding: "12px 16px", borderRadius: 8, marginBottom: 20, fontSize: "0.9rem", fontWeight: 600 }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="form-stack" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--muted)", marginBottom: 6 }}>
                REGISTERED EMAIL ADDRESS *
              </label>
              <input
                className="input"
                type="email"
                placeholder="e.g. datta@marketmind.pro"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--muted)", marginBottom: 6 }}>
                PASSWORD *
              </label>
              <input
                className="input"
                type="password"
                placeholder="Enter terminal password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="button primary"
              style={{ padding: "14px", fontSize: "1rem", fontWeight: 800, marginTop: 10, display: "flex", justifyContent: "center", alignItems: "center", gap: 8 }}
              disabled={isSubmitting}
            >
              {isSubmitting ? "⚡ Authenticating Workspace..." : "Login to Terminal Profile →"}
            </button>
          </form>

          <p className="muted" style={{ marginTop: 22, textAlign: "center", fontSize: "0.9rem" }}>
            Don&apos;t have a registered profile yet? <Link href="/register" style={{ color: "var(--cyan)", fontWeight: 700 }}>Create profile here</Link>
          </p>
        </section>

        {/* Quick Profiles Panel */}
        <section className="panel" style={{ padding: "32px 30px", border: "1px solid var(--line)", background: "rgba(15, 23, 42, 0.4)" }}>
          <div className="eyebrow">INSTANT WORKSPACE LOGIN</div>
          <h2 style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--ink)", marginBottom: 12 }}>
            Switch or Pick Account
          </h2>
          <p className="muted" style={{ fontSize: "0.88rem", marginBottom: 24, lineHeight: 1.5 }}>
            Click any profile below to immediately log in and inspect their saved stock histories and terminal settings.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {getAllRegisteredUsers().map((u) => (
              <div
                key={u.id}
                onClick={() => handleQuickLogin(u)}
                style={{
                  padding: "16px",
                  borderRadius: 12,
                  border: "1px solid rgba(6, 182, 212, 0.35)",
                  background: "rgba(6, 182, 212, 0.08)",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  display: "flex",
                  alignItems: "center",
                  gap: 14
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--cyan)"}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = "rgba(6, 182, 212, 0.35)"}
              >
                <div style={{ width: 44, height: 44, borderRadius: 999, background: "var(--cyan)", color: "#000", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: "1.1rem" }}>
                  {u.avatarInitials}
                </div>
                <div>
                  <strong style={{ color: "var(--ink)", fontSize: "1rem" }}>{u.name}</strong>
                  <div style={{ fontSize: "0.8rem", color: "var(--cyan)", fontWeight: 600 }}>{u.role}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 24, padding: "14px", borderRadius: 10, background: "rgba(255,255,255,0.03)", border: "1px dashed var(--line)", fontSize: "0.82rem", color: "var(--muted)" }}>
            💡 <strong>Pro Tip:</strong> When logged in, any stock you view (like `RELIANCE` or `TCS`) is saved chronologically under your Profile History!
          </div>
        </section>
      </div>
    </div>
  );
}
