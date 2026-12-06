import type { Language } from "../types";
import { SITE_EN_URL, SITE_ES_URL } from "./site";

/**
 * Each language is prerendered with its own canonical, so this only keeps that
 * tag right when someone switches language without reloading the page.
 */
export function syncCanonical(lang: Language): void {
  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.append(canonical);
  }

  canonical.href = lang === "es" ? SITE_ES_URL : SITE_EN_URL;
}
