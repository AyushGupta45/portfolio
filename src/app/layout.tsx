import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Press_Start_2P } from "next/font/google";
import { KonamiEasterEgg } from "@/components/pixel/konami-easter-egg";
import { ConsoleEasterEgg } from "@/components/pixel/console-easter-egg";
import { profile } from "@/data/profile";
import { SITE_URL } from "@/lib/portfolio-metadata";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import "./globals.css";
import "@/components/dex2/tokens.css";
import "@/components/dex2/primitives.css";
import "@/components/bag/encounter.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const pressStart2P = Press_Start_2P({
  variable: "--font-press-start",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: `Page not found — ${profile.name}`,
  description: "The requested portfolio page could not be found.",
  metadataBase: new URL(SITE_URL),
  keywords: [profile.name, profile.role, "Portfolio", "Pokédex"],
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
};

export const viewport: Viewport = {
  themeColor: "#150f10",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: SITE_URL,
  jobTitle: profile.role,
  email: profile.email,
  address: { "@type": "PostalAddress", addressLocality: profile.location },
  sameAs: [profile.links.github, profile.links.linkedin],
};

const themeBootScript = `(function(){try{var s=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});var t=(s==="light"||s==="dark")?s:(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.dataset.theme="light";}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${pressStart2P.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full">
        {children}
        <KonamiEasterEgg />
        <ConsoleEasterEgg />
      </body>
    </html>
  );
}
