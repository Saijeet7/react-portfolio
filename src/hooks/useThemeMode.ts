import { useCallback, useEffect, useState } from "react";
import type { ThemeMode } from "@/types";

// Also read by the small script in index.html, which applies a saved choice before the page is drawn.
const STORAGE_KEY = "saijeet-theme";

const getPreferredTheme = (): ThemeMode => {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export const useThemeMode = () => {
  // Starts as the built HTML does; the visitor's own theme is read once the page is live.
  const [theme, setTheme] = useState<ThemeMode>("light");

  useEffect(() => setTheme(getPreferredTheme()), []);

  const toggleTheme = useCallback(() => {
    const next = getPreferredTheme() === "dark" ? "light" : "dark";
    window.localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.dataset.theme = next;
    setTheme(next);
  }, []);

  return { theme, isDark: theme === "dark", toggleTheme };
};
