import { useEffect, useMemo, useState } from "react";
import { useI18n } from "../i18n";
import { copyText } from "../lib/clipboard";
import { buildEstimateMessage, smsHref } from "../lib/message";
import type { EstimateApi } from "./useEstimate";

type CopyState = "idle" | "copied" | "failed";

/** One source of truth for the call/text handoff on every screen. */
export function useEstimateHandoff(estimate: EstimateApi) {
  const { t } = useI18n();
  const [copyState, setCopyState] = useState<CopyState>("idle");

  const message = useMemo(
    () => buildEstimateMessage(estimate.quote, estimate.condition, t),
    [estimate.quote, estimate.condition, t],
  );

  useEffect(() => {
    if (copyState === "idle") return;
    const timer = window.setTimeout(() => setCopyState("idle"), 2400);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  // A new estimate is a new message; the old "Copied" label would be a lie.
  useEffect(() => {
    setCopyState("idle");
  }, [message]);

  async function copy() {
    setCopyState((await copyText(message)) ? "copied" : "failed");
  }

  return {
    copyState,
    copy,
    resetCopy: () => setCopyState("idle"),
    textHref: smsHref(message),
  };
}
