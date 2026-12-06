import type { ReactNode } from "react";
import type { Viewport } from "next";
import { DeviceShell } from "@/components/bag/device-shell";
import "@/components/dex2/tokens.css";
import "@/components/dex2/primitives.css";
import "@/components/bag/device-shell.css";

export const viewport: Viewport = { themeColor: "#B92D35", colorScheme: "light dark", viewportFit: "cover" };

export default function DexLayout({ children }: { children: ReactNode }) {
  return <DeviceShell>{children}</DeviceShell>;
}
