import { CONDITIONS, ROOM_SIZES } from "../data";
import type { ConditionId, Quantities, Quote, QuoteLine } from "../types";

export function getCondition(id: ConditionId) {
  return CONDITIONS.find((condition) => condition.id === id) ?? CONDITIONS[0];
}

/** Room prices plus one flat dirtiness fee for the clean. */
export function buildQuote(quantities: Quantities, conditionId: ConditionId): Quote {
  const lines: QuoteLine[] = [];
  let rooms = 0;
  let sizeSubtotalMin = 0;
  let sizeSubtotalMax = 0;

  for (const size of ROOM_SIZES) {
    const quantity = quantities[size.id] ?? 0;
    if (quantity <= 0) continue;

    const amountMin = quantity * size.price;
    const amountMax = quantity * (size.priceMax ?? size.price);
    lines.push({ size, quantity, amountMin, amountMax });
    rooms += quantity;
    sizeSubtotalMin += amountMin;
    sizeSubtotalMax += amountMax;
  }

  const conditionFee = rooms > 0 ? getCondition(conditionId).fee : 0;
  // A quote is only a starting point when it includes a room priced with a suffix.
  const totalSuffix = lines.find((line) => line.size.priceSuffix)?.size.priceSuffix ?? "";

  return {
    lines,
    rooms,
    conditionFee,
    totalMin: sizeSubtotalMin + conditionFee,
    totalMax: sizeSubtotalMax + conditionFee,
    totalSuffix,
  };
}
