export type Theme = "light" | "dark";

export type Language = "en" | "es";

export type SizeId = "small" | "medium" | "large";

export type ConditionId = "normal" | "extra" | "very";

export interface RoomSize {
  id: SizeId;
  /** Lowest per-room rate; the estimate starts here. */
  price: number;
  /** Highest per-room rate in the range; omitted when the rate is open-ended. */
  priceMax?: number;
  /** Shown after the price when the final quote can run higher than the listed rate. */
  priceSuffix?: string;
}

export interface Condition {
  id: ConditionId;
  fee: number;
}

export type Quantities = Record<SizeId, number>;

export interface QuoteLine {
  size: RoomSize;
  quantity: number;
  amountMin: number;
  amountMax: number;
}

export interface Quote {
  lines: QuoteLine[];
  rooms: number;
  conditionFee: number;
  totalMin: number;
  totalMax: number;
  totalSuffix: string;
}
