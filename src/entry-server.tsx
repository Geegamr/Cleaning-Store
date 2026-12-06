import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { getMeta } from "./i18n";
import type { Language } from "./types";

export { LANG_STORAGE_KEY } from "./i18n";
export {
  BASE_PATH,
  EN_ROUTE,
  ES_ROUTE,
  SITE_EN_URL,
  SITE_ES_URL,
  SITE_URL,
} from "./lib/site";

/** Static HTML for one language; scripts/prerender.mjs writes it to disk. */
export function render(lang: Language): string {
  return renderToString(
    <StrictMode>
      <App initialLanguage={lang} />
    </StrictMode>,
  );
}

export function meta(lang: Language) {
  return getMeta(lang);
}
