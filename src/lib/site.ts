import type { Language } from "../types";

/** Vite hands us the Pages subpath in production and "/" in dev. */
export const BASE_PATH = import.meta.env.BASE_URL;
export const EN_ROUTE = `${BASE_PATH}en/`;
export const ES_ROUTE = `${BASE_PATH}es/`;

export const SITE_URL = "https://geegamr.github.io/Cleaning-Store/";
export const SITE_EN_URL = `${SITE_URL}en/`;
export const SITE_ES_URL = `${SITE_URL}es/`;

/** Where a language lives. The bare site URL also serves English by default. */
export function routeFor(lang: Language): string {
  return lang === "es" ? ES_ROUTE : EN_ROUTE;
}

/** The language a path serves; anything that is not /es/ is English. */
export function languageForPath(pathname: string): Language {
  const withoutFile = pathname.replace(/index\.html$/, "");
  const route = withoutFile.endsWith("/") ? withoutFile : `${withoutFile}/`;
  return route === ES_ROUTE ? "es" : "en";
}
