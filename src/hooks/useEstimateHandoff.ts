import { useEffect, useMemo, useState } from "react";
import type { MouseEvent } from "react";
import { useI18n } from "../i18n";
import { copyText } from "../lib/clipboard";
import { buildEstimateMessage, canSendText, smsHref } from "../lib/message";
import type { EstimateApi } from "./useEstimate";

type CopyState = "idle" | "copied" | "failed";

/** One source of truth for the call/text handoff on every screen. */
export function useEstimateHandoff(estimate: EstimateApi) {
  const { t } = useI18n();
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [textState, setTextState] = useState<CopyState>("idle");

  const message = useMemo(
    () => buildEstimateMessage(estimate.quote, estimate.condition, t),
    [estimate.quote, estimate.condition, t],
  );

  useEffect(() => {
    if (copyState === "idle") return;
    const timer = window.setTimeout(() => setCopyState("idle"), 2400);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  useEffect(() => {
    if (textState === "idle") return;
    const timer = window.setTimeout(() => setTextState("idle"), 4000);
    return () => window.clearTimeout(timer);
  }, [textState]);

  // A new estimate is a new message; the old "Copied" label would be a lie.
  useEffect(() => {
    setCopyState("idle");
    setTextState("idle");
  }, [message]);

  async function copy() {
    setCopyState((await copyText(message)) ? "copied" : "failed");
  }

  // A desktop browser has nothing to open for an sms: link, so the text button
  // copies the message there and says so under the buttons.
  async function onTextClick(event: MouseEvent<HTMLAnchorElement>) {
    if (canSendText()) return;
    event.preventDefault();
    setTextState((await copyText(message)) ? "copied" : "failed");
  }

  return {
    copyState,
    copy,
    resetCopy: () => setCopyState("idle"),
    textState,
    onTextClick,
    textHref: smsHref(message),
  };
}
