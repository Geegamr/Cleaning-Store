import { useCallback, useEffect, useState } from "react";
import type { Theme } from "../types";
import { useIsomorphicLayoutEffect } from "./useIsomorphicLayoutEffect";

const STORAGE_KEY = "cruces-clean.theme";

const DEFAULT_META_COLOR: Record<Theme, string> = {
  light: "#f3f6f2",
  dark: "#0c1613",
};

function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function useTheme() {
  // Start light to match the prerendered HTML; the pre-paint script may have
  // already put another theme on <html>, which the effect below picks up.
  const [theme, setTheme] = useState<Theme>("light");
  const [ready, setReady] = useState(false);

  useIsomorphicLayoutEffect(() => {
    setTheme(currentTheme());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;

    document.documentElement.dataset.theme = theme;

    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", DEFAULT_META_COLOR[theme]);

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Private browsing can block storage; the theme still works for this tab.
    }
  }, [ready, theme]);

  const toggleTheme = useCallback(() => {
    setTheme((value) => (value === "light" ? "dark" : "light"));
  }, []);

  return { theme, toggleTheme };
}
