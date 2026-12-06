"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { IconButton } from "@/components/dex2/primitives";
import { sfx } from "@/lib/sfx";
import {
  applyDisplayTheme,
  readStoredTheme,
  resolveActiveTheme,
  type DisplayTheme,
} from "@/lib/theme";

export function ThemeToggle() {
  const [theme, setTheme] = useState<DisplayTheme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTheme(resolveActiveTheme());
    setMounted(true);

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const syncSystem = (event: MediaQueryListEvent) => {
      if (readStoredTheme() !== null) return;
      const next: DisplayTheme = event.matches ? "dark" : "light";
      applyDisplayTheme(next, false);
      setTheme(next);
    };
    media.addEventListener("change", syncSystem);
    return () => media.removeEventListener("change", syncSystem);
  }, []);

  const isDark = mounted && theme === "dark";

  function toggle() {
    const next: DisplayTheme = theme === "dark" ? "light" : "dark";
    applyDisplayTheme(next, true);
    setTheme(next);
    sfx.select();
  }

  return (
    <IconButton
      onClick={toggle}
      aria-label="Dark display mode"
      aria-description={isDark ? "Activate for light display mode." : "Activate for dark display mode."}
      title={isDark ? "Switch to light display" : "Switch to dark display"}
      aria-pressed={isDark}
      className="dex-theme-toggle"
    >
      {isDark ? <Moon /> : <Sun />}
    </IconButton>
  );
}
