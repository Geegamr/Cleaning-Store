import { useEffect, useLayoutEffect } from "react";

/**
 * Server rendering has no layout phase and React warns about useLayoutEffect
 * there, so fall back to a passive effect when there is no DOM.
 */
export const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;
