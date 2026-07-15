import type { Metadata } from "next";
import TerminalNavbar from "@/components/TerminalNavbar";
import TickertapeLiveMarquee from "@/components/TickertapeLiveMarquee";
import "./globals.css";

export const metadata: Metadata = {
  title: "MarketMind PRO - AI Stock Trading Terminal",
  description: "Professional AI stock market analytical terminal and explainable prediction suite",
  icons: {
    icon: "/logo.jpg"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <TerminalNavbar />
          <TickertapeLiveMarquee />
          <main className="main-content">{children}</main>
        </div>
      </body>
    </html>
  );
}
