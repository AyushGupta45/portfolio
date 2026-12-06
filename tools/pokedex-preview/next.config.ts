import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function previewConfig(phase: string): NextConfig {
  if (phase !== PHASE_DEVELOPMENT_SERVER) {
    throw new Error("The Pokédex design-system preview runs only with next dev.");
  }

  return {
    devIndicators: false,
    distDir: "node_modules/.cache/pokedex-preview",
    async headers() {
      return [
        {
          source: "/:path*",
          headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
        },
      ];
    },
  };
}
