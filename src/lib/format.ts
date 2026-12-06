import type { Language } from "../types";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function money(value: number, suffix = ""): string {
  return `${currency.format(value)}${suffix}`;
}

/** A per-room or total price range. A suffix marks an open-ended price. */
export function priceRange(min: number, max: number, suffix = ""): string {
  if (suffix) return money(min, suffix);
  return max > min ? `${money(min)}–${money(max)}` : money(min);
}

export function monthName(lang: Language, date = new Date()): string {
  return date.toLocaleDateString(lang === "es" ? "es-MX" : "en-US", {
    month: "long",
  });
}
