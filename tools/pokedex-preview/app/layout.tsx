import type { Metadata } from "next";
import { Geist, Geist_Mono, Press_Start_2P } from "next/font/google";
import type { ReactNode } from "react";
import portfolioIcon from "../../../src/app/icon.svg";
import "../../../src/components/dex2/tokens.css";
import "../../../src/components/dex2/primitives.css";
import "./preview.css";

// Match the portfolio's font variables so the shared styles work in either app.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const pixel = Press_Start_2P({ subsets: ["latin"], weight: "400", variable: "--font-press-start", display: "swap" });

export const metadata: Metadata = {
  title: "Pokédex 2.0 Design System",
  robots: { index: false, follow: false },
  icons: { icon: portfolioIcon.src },
};

export default function PreviewLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${mono.variable} ${pixel.variable}`}>
      <body className="dex2">{children}</body>
    </html>
  );
}
