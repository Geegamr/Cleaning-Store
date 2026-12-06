import type { Language } from "../types";

/** Vite hands us the Pages subpath in production and "/" in dev. */
export const BASE_PATH = import.meta.env.BASE_URL;
export const ES_ROUTE = `${BASE_PATH}es/`;

export const SITE_URL = "https://geegamr.github.io/Cleaning-Store/";
export const SITE_ES_URL = `${SITE_URL}es/`;

/** The page that serves a language: English at the root, Spanish at /es/. */
export function routeFor(lang: Language): string {
  return lang === "es" ? ES_ROUTE : BASE_PATH;
}
