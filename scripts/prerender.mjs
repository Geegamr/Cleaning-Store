import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  EN_ROUTE,
  ES_ROUTE,
  LANG_STORAGE_KEY,
  SITE_EN_URL,
  SITE_ES_URL,
  SITE_URL,
  meta,
  render,
} from "../dist-ssr/entry-server.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(here, "..", "dist");
const template = await readFile(path.join(dist, "index.html"), "utf8");
const ROOT = '<div id="root"></div>';

if (!template.includes(ROOT)) {
  throw new Error(`prerender expected ${ROOT} in dist/index.html`);
}

// index.html carries its own English head copy, so guard it against drifting
// from the dictionary the page actually renders.
const enMeta = meta("en");
if (!template.includes(enMeta.title) || !template.includes(enMeta.description)) {
  throw new Error("index.html head copy has drifted from src/i18n.tsx");
}

const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

// The head metadata is what makes both languages indexable, so refuse to build
// if index.html's static canonical or hreflang set drifts from src/lib/site.ts.
const canonicalTags = [...template.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(
  (match) => match[1],
);
const alternates = new Map(
  [...template.matchAll(/hreflang="([^"]+)"\s+href="([^"]+)"/g)].map((match) => [
    match[1],
    match[2],
  ]),
);
const expectedAlternates = new Map([
  ["en", SITE_EN_URL],
  ["es", SITE_ES_URL],
  ["x-default", SITE_URL],
]);

if (canonicalTags.length !== 1 || canonicalTags[0] !== SITE_EN_URL) {
  throw new Error("index.html needs exactly one canonical pointing at SITE_EN_URL");
}

for (const [hreflang, href] of expectedAlternates) {
  if (alternates.get(hreflang) !== href) {
    throw new Error(`index.html hreflang ${hreflang} should point at ${href}`);
  }
}

if (!/<title>[\s\S]*?<\/title>/.test(template) || !/name="description"/.test(template)) {
  throw new Error("index.html is missing the title or description the prerender rewrites");
}

/**
 * Runs before paint. The two pages are separate files, so an old ?lang= link
 * (or a saved preference) has to be forwarded to the page it now belongs to.
 */
function headScript(lang, atRoot) {
  if (lang === "es") {
    return `<script>
      // A link that asks for English belongs on the English page.
      (function () {
        try {
          var params = new URLSearchParams(location.search);
          if (params.get("lang") !== "en") return;
          var query = params.toString();
          location.replace("${EN_ROUTE}" + (query ? "?" + query : "") + location.hash);
        } catch (error) {}
      })();
    </script>`;
  }

  if (!atRoot) {
    return `<script>
      // /en/ is an explicit English link, so it wins over a saved Spanish
      // preference; only ?lang=es belongs on the Spanish page.
      (function () {
        try {
          var params = new URLSearchParams(location.search);
          if (params.get("lang") !== "es") return;
          params.delete("lang");
          var query = params.toString();
          location.replace("${ES_ROUTE}" + (query ? "?" + query : "") + location.hash);
        } catch (error) {}
      })();
    </script>`;
  }

  return `<script>
    // The bare site URL opens the language this visitor saved last time.
    (function () {
      try {
        var params = new URLSearchParams(location.search);
        var requested = params.get("lang");
        var saved = localStorage.getItem("${LANG_STORAGE_KEY}");
        if (requested !== "es" && !(requested === null && saved === "es")) return;
        params.delete("lang");
        var query = params.toString();
        location.replace("${ES_ROUTE}" + (query ? "?" + query : "") + location.hash);
      } catch (error) {}
    })();
  </script>`;
}

function buildPage(lang, atRoot = false) {
  const pageMeta = meta(lang);
  const canonical = lang === "es" ? SITE_ES_URL : SITE_EN_URL;
  const markup = render(lang);

  let html = template.replace('<html lang="en"', () => `<html lang="${lang}"`);

  html = html.replace(
    /<title>[\s\S]*?<\/title>/,
    () => `<title>${escapeHtml(pageMeta.title)}</title>`,
  );
  html = html.replace(
    /(<meta\s+name="description"\s+content=")[\s\S]*?("\s*\/>)/,
    (_match, start, end) => `${start}${escapeHtml(pageMeta.description)}${end}`,
  );
  html = html.replace(
    /(<link rel="canonical" href=")[^"]*(")/,
    (_match, start, end) => `${start}${canonical}${end}`,
  );
  // Keep the injected script behind the charset declaration; a browser only
  // sniffs UTF-8 from the first 1024 bytes of the document.
  html = html.replace(
    '<meta charset="UTF-8" />',
    () => `<meta charset="UTF-8" />\n    ${headScript(lang, atRoot)}`,
  );
  html = html.replace(ROOT, () => `<div id="root">${markup}</div>`);

  const applied =
    html.includes(`<html lang="${lang}"`) &&
    html.includes(`<link rel="canonical" href="${canonical}" />`) &&
    html.includes(`<title>${escapeHtml(pageMeta.title)}</title>`) &&
    html.includes(`<div id="root">${markup}</div>`);
  if (!applied) {
    throw new Error(`prerender did not apply every head change for ${lang}`);
  }

  if (html.indexOf('<meta charset="UTF-8" />') > 1024) {
    throw new Error("prerender pushed the charset declaration past the first 1024 bytes");
  }

  return html;
}

// The root stays the default English door; /en/ is the English address that
// canonical and hreflang point at.
const pages = [
  { lang: "en", file: "index.html", atRoot: true },
  { lang: "en", file: path.join("en", "index.html") },
  { lang: "es", file: path.join("es", "index.html") },
];

for (const { lang, file, atRoot } of pages) {
  const html = buildPage(lang, atRoot);
  const target = path.join(dist, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, html, "utf8");
  console.log(`prerendered ${file} (${lang}, ${html.length} bytes)`);
}
