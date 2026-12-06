import type { Language } from "../types";

const SITE_URL = "https://geegamr.github.io/Cleaning-Store/";
const SPANISH_URL = `${SITE_URL}?lang=es`;

/**
 * One page serves both languages, so a static canonical could only ever
 * describe one of them. Google asks for the canonical to be left out of the
 * HTML and set from JavaScript in that case, which is what this does.
 */
export function syncCanonical(lang: Language): void {
  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.append(canonical);
  }

  canonical.href = lang === "es" ? SPANISH_URL : SITE_URL;
}
