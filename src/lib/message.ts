import { BUSINESS } from "../data";
import type { Copy } from "../i18n";
import type { ConditionId, Quote } from "../types";
import { money, priceRange } from "./format";

/** A text message the customer can send us with their estimate already in it. */
export function buildEstimateMessage(quote: Quote, conditionId: ConditionId, t: Copy): string {
  if (quote.rooms === 0) return t.message.empty;

  // A text notification only previews the first line, so the job size and the
  // price ride along with the greeting.
  const parts: string[] = [
    `${t.message.intro} ${t.pricing.rooms(quote.rooms)}, ${priceRange(
      quote.totalMin,
      quote.totalMax,
      quote.totalSuffix,
    )}.`,
    "",
  ];

  for (const line of quote.lines) {
    parts.push(
      `${t.sizes[line.size.id].short} × ${line.quantity}: ${priceRange(
        line.amountMin,
        line.amountMax,
        line.size.priceSuffix,
      )}`,
    );
  }

  parts.push(
    `${t.message.dirtiness} (${t.conditions[conditionId].name}): ${money(quote.conditionFee)}`,
  );

  parts.push(
    "",
    `${t.message.total}: ${priceRange(quote.totalMin, quote.totalMax, quote.totalSuffix)}`,
    "",
    t.message.name,
    t.message.address,
    t.message.day,
  );

  return parts.join("\n");
}

export function smsHref(body: string): string {
  return `${BUSINESS.smsBase}?&body=${encodeURIComponent(body)}`;
}

/**
 * Phones and tablets hand an sms: link to their messaging app; desktop
 * browsers usually have nothing registered for it and do nothing at all, so
 * the buttons copy the message there instead.
 */
export function canSendText(): boolean {
  if (typeof navigator === "undefined") return true;

  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad|iPod|IEMobile|Opera Mini|Mobile|Tablet|Windows Phone/i.test(ua)) {
    return true;
  }

  // iPadOS reports a desktop Mac user agent but still sends texts.
  return /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
}
