"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MarketMindLogo from "@/components/MarketMindLogo";
import { setCurrentUser, UserProfile } from "@/lib/history-manager";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Quantitative Analyst & Pro Trader");
  const [exchange, setExchange] = useState("NSE / BSE (India)");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please fill in all required fields (Name, Email, and Password).");
      return;
    }

    if (password.length < 5) {
      setError("Password must be at least 5 characters long for institutional security.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const initials = name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .toUpperCase()
        .slice(0, 2) || "AN";

      const newUser: UserProfile = {
        id: `user-${Date.now()}`,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        role,
        avatarInitials: initials,
        exchangePreference: exchange,
        joinedAt: new Date().toISOString().slice(0, 10)
      };

      setCurrentUser(newUser);
      router.push("/profile");
    }, 600);
  };

  const handleQuickDemoRegister = (demoName: string, demoEmail: string, demoRole: string) => {
    const initials = demoName.split(" ").map((p) => p[0]).join("").toUpperCase().slice(0, 2);
    const demoUser: UserProfile = {
      id: `user-${Date.now()}`,
      name: demoName,
      email: demoEmail,
      role: demoRole,
      avatarInitials: initials,
      exchangePreference: "NSE / BSE (India)",
      joinedAt: new Date().toISOString().slice(0, 10)
    };
    setCurrentUser(demoUser);
    router.push("/profile");
  };

  return (
    <div style={{ maxWidth: 880, margin: "40px auto", padding: "0 20px" }}>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ display: "inline-block", marginBottom: 16 }}>
          <MarketMindLogo size={64} showText={true} subtext="PRO AUTH SUITE" />
        </div>
        <h1 style={{ fontSize: "2.4rem", fontWeight: 900, color: "var(--ink)", margin: "8px 0" }}>
          Create Your Institutional Profile
        </h1>
        <p className="muted" style={{ fontSize: "1.05rem", maxWidth: 580, margin: "0 auto" }}>
          Register to persist your AI stock predictions, save historical view snapshots across days, and customize your trading terminal alerts.
        </p>
      </div>

      <div className="grid grid-2" style={{ gap: 28, alignItems: "start" }}>
        {/* Registration Form Panel */}
        <section className="panel" style={{ padding: "32px 34px", border: "1px solid var(--line)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <span className="eyebrow" style={{ margin: 0 }}>SECTION 1 • ACCOUNT SETUP</span>
            <span className="badge buy" style={{ background: "rgba(16, 185, 129, 0.15)", color: "#10b981", fontWeight: 800 }}>
              FREE PRO TIER
            </span>
          </div>

          {error && (
            <div style={{ background: "rgba(239, 68, 68, 0.15)", border: "1px solid rgba(239, 68, 68, 0.4)", color: "#ef4444", padding: "12px 16px", borderRadius: 8, marginBottom: 20, fontSize: "0.9rem", fontWeight: 600 }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="form-stack" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--muted)", marginBottom: 6 }}>
                FULL NAME OR TRADING HANDLE *
              </label>
              <input
                className="input"
                type="text"
                placeholder="e.g. Datta Pro or Aditya Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--muted)", marginBottom: 6 }}>
                INSTITUTIONAL / PERSONAL EMAIL *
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
                TERMINAL PASSWORD *
              </label>
              <input
                className="input"
                type="password"
                placeholder="Enter strong password (5+ chars)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--muted)", marginBottom: 6 }}>
                PRIMARY TRADING ROLE
              </label>
              <select className="select" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="Quantitative Analyst & Pro Trader">Quantitative Analyst & Pro Trader</option>
                <option value="Institutional Fund Manager">Institutional Fund Manager</option>
                <option value="Retail Day Trader (NSE/BSE)">Retail Day Trader (NSE/BSE)</option>
                <option value="Algorithmic AI Researcher">Algorithmic AI Researcher</option>
              </select>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--muted)", marginBottom: 6 }}>
                PRIMARY BENCHMARK & CURRENCY
              </label>
              <select className="select" value={exchange} onChange={(e) => setExchange(e.target.value)}>
                <option value="NSE / BSE (India • ₹ INR)">NSE / BSE (India • ₹ INR)</option>
                <option value="NASDAQ / NYSE (US • $ USD)">NASDAQ / NYSE (US • $ USD)</option>
                <option value="Global Dual Benchmarks">Global Dual Benchmarks</option>
              </select>
            </div>

            <button
              type="submit"
              className="button primary"
              style={{ padding: "14px", fontSize: "1rem", fontWeight: 800, marginTop: 10, display: "flex", justifyContent: "center", alignItems: "center", gap: 8 }}
              disabled={isSubmitting}
            >
              {isSubmitting ? "⚡ Creating Profile & Encrypting Workspace..." : "Create Profile & Save Session →"}
            </button>
          </form>

          <p className="muted" style={{ marginTop: 20, textAlign: "center", fontSize: "0.9rem" }}>
            Already have a registered profile? <Link href="/login" style={{ color: "var(--cyan)", fontWeight: 700 }}>Login here</Link>
          </p>
        </section>

        {/* Quick Institutional Profiles Panel */}
        <section className="panel" style={{ padding: "32px 30px", border: "1px solid var(--line)", background: "rgba(15, 23, 42, 0.4)" }}>
          <div className="eyebrow">INSTANT WORKSPACE ACCESS</div>
          <h2 style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--ink)", marginBottom: 12 }}>
            Instant 1-Click Institutional Profiles
          </h2>
          <p className="muted" style={{ fontSize: "0.88rem", marginBottom: 24, lineHeight: 1.5 }}>
            Skip typing—click any of our pre-configured analytical profiles below to instantly login, experience saved terminal snapshots, and test past vs present live tracking!
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div
              onClick={() => handleQuickDemoRegister("Datta (Pro Trader)", "datta@marketmind.pro", "Quantitative Analyst & Pro Trader")}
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
                DP
              </div>
              <div>
                <strong style={{ color: "var(--ink)", fontSize: "1rem" }}>Datta (Pro Trader)</strong>
                <div style={{ fontSize: "0.8rem", color: "var(--cyan)", fontWeight: 600 }}>Quantitative Analyst • NSE/BSE & US</div>
              </div>
            </div>

            <div
              onClick={() => handleQuickDemoRegister("Aditya Sharma", "aditya.sharma@portfolio.in", "Institutional Fund Manager")}
              style={{
                padding: "16px",
                borderRadius: 12,
                border: "1px solid rgba(16, 185, 129, 0.35)",
                background: "rgba(16, 185, 129, 0.08)",
                cursor: "pointer",
                transition: "all 0.2s",
                display: "flex",
                alignItems: "center",
                gap: 14
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = "#10b981"}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = "rgba(16, 185, 129, 0.35)"}
            >
              <div style={{ width: 44, height: 44, borderRadius: 999, background: "#10b981", color: "#000", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: "1.1rem" }}>
                AS
              </div>
              <div>
                <strong style={{ color: "var(--ink)", fontSize: "1rem" }}>Aditya Sharma</strong>
                <div style={{ fontSize: "0.8rem", color: "#10b981", fontWeight: 600 }}>Institutional Fund Manager • INR Focus</div>
              </div>
            </div>

            <div
              onClick={() => handleQuickDemoRegister("Priya Verma", "priya.ai@research.io", "Algorithmic AI Researcher")}
              style={{
                padding: "16px",
                borderRadius: 12,
                border: "1px solid rgba(245, 158, 11, 0.35)",
                background: "rgba(245, 158, 11, 0.08)",
                cursor: "pointer",
                transition: "all 0.2s",
                display: "flex",
                alignItems: "center",
                gap: 14
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = "#f59e0b"}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = "rgba(245, 158, 11, 0.35)"}
            >
              <div style={{ width: 44, height: 44, borderRadius: 999, background: "#f59e0b", color: "#000", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: "1.1rem" }}>
                PV
              </div>
              <div>
                <strong style={{ color: "var(--ink)", fontSize: "1rem" }}>Priya Verma</strong>
                <div style={{ fontSize: "0.8rem", color: "#f59e0b", fontWeight: 600 }}>Algorithmic AI Researcher • Global Dual</div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 24, padding: "14px", borderRadius: 10, background: "rgba(255,255,255,0.03)", border: "1px dashed var(--line)", fontSize: "0.82rem", color: "var(--muted)" }}>
            💡 <strong>Note on Profile Storage:</strong> All stock snapshots (`aaj ka data kal dekhna`) are saved right to your profile session so you can compare exact predictions vs future prices anytime!
          </div>
        </section>
      </div>
    </div>
  );
}
