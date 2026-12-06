import type { Condition, RoomSize } from "./types";

export const BUSINESS = {
  name: "Cruces Clean Co.",
  phoneDisplay: "(575) 235-2926",
  phoneHref: "tel:+15752352926",
  smsBase: "sms:+15752352926",
  city: "Las Cruces",
} as const;

/**
 * Room prices given by the owner: per room, not per home. Small and medium
 * rooms have a range; the large-room rate is a starting point shown with a
 * plus. Dirtiness is one flat fee for the clean, so the same level works for
 * any mix of room sizes. Fees confirmed: $0 / $35 / $65.
 */
export const ROOM_SIZES: RoomSize[] = [
  { id: "small", price: 100, priceMax: 150 },
  { id: "medium", price: 200, priceMax: 225 },
  { id: "large", price: 270, priceSuffix: "+" },
];

export const CONDITIONS: Condition[] = [
  { id: "normal", fee: 0 },
  { id: "extra", fee: 35 },
  { id: "very", fee: 65 },
];

export const MAX_ROOMS_PER_SIZE = 8;

export const SERVICE_AREAS = [
  "Mesilla",
  "Mesilla Park",
  "Sonoma Ranch",
  "Picacho Hills",
  "Telshor",
  "East Mesa",
  "University Heights",
  "Downtown Las Cruces",
  "Las Alturas",
  "Doña Ana",
  "Organ",
  "High Ridge",
];
