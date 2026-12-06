export type DisplayTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "dex-theme";

export function readStoredTheme(): DisplayTheme | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

export function resolveSystemTheme(): DisplayTheme {
  if (typeof window === "undefined" || !window.matchMedia) return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function resolveActiveTheme(): DisplayTheme {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.dataset.theme;
    if (attr === "light" || attr === "dark") return attr;
  }
  return readStoredTheme() ?? resolveSystemTheme();
}

export function applyDisplayTheme(theme: DisplayTheme, persist = false): void {
  if (typeof document !== "undefined") {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }
  if (persist && typeof window !== "undefined") {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Preserve active theme for the current session if storage is blocked.
    }
  }
}
