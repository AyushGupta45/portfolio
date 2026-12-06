import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Press_Start_2P, VT323 } from "next/font/google";
import { KonamiEasterEgg } from "@/components/pixel/konami-easter-egg";
import { ConsoleEasterEgg } from "@/components/pixel/console-easter-egg";
import { profile } from "@/data/profile";
import { SITE_URL, homeDescription, homeTitle, portfolioMetadata } from "@/lib/portfolio-metadata";
import "./globals.css";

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

const vt323 = VT323({
  variable: "--font-vt323",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  ...portfolioMetadata(homeTitle, homeDescription, "/"),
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${pressStart2P.variable} ${vt323.variable} h-full antialiased`}
    >
      <head>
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
