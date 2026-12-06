import type { Metadata, Viewport } from "next";
import { BagApp } from "@/components/bag/bag-app";
import { legacyDestinations } from "@/lib/dex-navigation";
import { homeDescription, homeTitle, portfolioMetadata } from "@/lib/portfolio-metadata";
import "@/components/dex2/tokens.css";
import "@/components/dex2/primitives.css";
import "@/components/bag/encounter.css";

export const viewport: Viewport = { themeColor: "#EAE6DA", colorScheme: "light dark", viewportFit: "cover" };
export const metadata: Metadata = portfolioMetadata(homeTitle, homeDescription, "/");

const legacyHashes = JSON.stringify([...legacyDestinations.keys()]).replace(/</g, "\\u003c");

export default function Home() {
  return (
    <>
      <style id="dex-legacy-prepaint" />
      <script dangerouslySetInnerHTML={{ __html: `if (${legacyHashes}.includes(location.hash.slice(1))) document.getElementById("dex-legacy-prepaint")?.sheet?.insertRule(".dex-intro-encounter { visibility: hidden }");` }} />
      <BagApp />
    </>
  );
}
