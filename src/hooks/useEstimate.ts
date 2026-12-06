import { useCallback, useEffect, useMemo, useState } from "react";
import { CONDITIONS, MAX_ROOMS_PER_SIZE, ROOM_SIZES } from "../data";
import { buildQuote } from "../lib/pricing";
import type { ConditionId, Quantities, SizeId } from "../types";
import { useIsomorphicLayoutEffect } from "./useIsomorphicLayoutEffect";

const STORAGE_KEY = "cruces-clean.estimate.v1";

interface EstimateState {
  quantities: Quantities;
  condition: ConditionId;
}

const DEFAULT_STATE: EstimateState = {
  quantities: { small: 0, medium: 0, large: 0 },
  condition: "normal",
};

function clamp(value: number): number {
  return Math.min(MAX_ROOMS_PER_SIZE, Math.max(0, Math.round(value)));
}

function isCondition(value: unknown): value is ConditionId {
  return CONDITIONS.some((condition) => condition.id === value);
}

/** Stored data is untrusted: keep only sizes and levels we still sell. */
function readStored(): EstimateState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return DEFAULT_STATE;

    const record = parsed as { quantities?: unknown; condition?: unknown };
    const stored = (record.quantities ?? {}) as Record<string, unknown>;
    const quantities = { small: 0, medium: 0, large: 0 } as Quantities;

    for (const size of ROOM_SIZES) {
      quantities[size.id] = clamp(Number(stored[size.id]) || 0);
    }

    return {
      quantities,
      condition: isCondition(record.condition) ? record.condition : "normal",
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useEstimate() {
  // Prerendered HTML shows the empty estimate, so the first render must too;
  // saved rooms arrive right after hydration.
  const [quantities, setQuantities] = useState<Quantities>(DEFAULT_STATE.quantities);
  const [condition, setCondition] = useState<ConditionId>(DEFAULT_STATE.condition);
  const [restored, setRestored] = useState(false);

  // A layout effect swaps the saved rooms in before the first paint, so a
  // returning visitor never sees the example quote.
  useIsomorphicLayoutEffect(() => {
    const stored = readStored();
    setQuantities(stored.quantities);
    setCondition(stored.condition);
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ quantities, condition }));
    } catch {
      // Storage is a convenience, not a requirement.
    }
  }, [restored, quantities, condition]);

  const stepQuantity = useCallback((size: SizeId, delta: number) => {
    setQuantities((current) => ({
      ...current,
      [size]: clamp((current[size] ?? 0) + delta),
    }));
  }, []);

  const clear = useCallback(() => {
    setQuantities({ small: 0, medium: 0, large: 0 });
    setCondition("normal");
  }, []);

  const quote = useMemo(() => buildQuote(quantities, condition), [quantities, condition]);

  return {
    quantities,
    condition,
    stepQuantity,
    setCondition,
    clear,
    quote,
  };
}

export type EstimateApi = ReturnType<typeof useEstimate>;
