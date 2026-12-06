import { useEffect, useRef, useState } from "react";
import { BUSINESS, CONDITIONS, MAX_ROOMS_PER_SIZE, ROOM_SIZES } from "../data";
import type { EstimateApi } from "../hooks/useEstimate";
import { useEstimateHandoff } from "../hooks/useEstimateHandoff";
import { useI18n } from "../i18n";
import { money, priceRange } from "../lib/format";
import { smsHref } from "../lib/message";
import type { SizeId } from "../types";
import {
  Camera,
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
} from "./Icons";

interface PricingProps {
  estimate: EstimateApi;
}

export function Pricing({ estimate }: PricingProps) {
  const { t } = useI18n();
  const { copyState, copy, resetCopy, textState, onTextClick, textHref } =
    useEstimateHandoff(estimate);
  const { quote, condition, quantities } = estimate;
  const photoHref = smsHref(t.message.photoRequest);
  const controlsRef = useRef<HTMLDivElement | null>(null);
  const summaryRef = useRef<HTMLElement | null>(null);
  const summaryTotalRef = useRef<HTMLDListElement | null>(null);
  const [controlsInView, setControlsInView] = useState(false);
  const [summaryTotalInView, setSummaryTotalInView] = useState(false);
  const hasRooms = quote.rooms > 0;

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls || typeof IntersectionObserver === "undefined") return;

    const controlsObserver = new IntersectionObserver(([entry]) => {
      setControlsInView(entry.isIntersecting);
    });
    controlsObserver.observe(controls);

    let totalObserver: IntersectionObserver | undefined;
    const total = summaryTotalRef.current;
    if (total) {
      totalObserver = new IntersectionObserver(([entry]) => {
        setSummaryTotalInView(entry.isIntersecting);
      });
      totalObserver.observe(total);
    } else {
      setSummaryTotalInView(false);
    }

    return () => {
      controlsObserver.disconnect();
      totalObserver?.disconnect();
    };
  }, [hasRooms]);

  const showEstimateBar = hasRooms && controlsInView && !summaryTotalInView;

  function showEstimate() {
    document.getElementById("estimate-title")?.focus({ preventScroll: true });
    summaryRef.current?.scrollIntoView({ block: "start" });
  }

  function handleClear() {
    estimate.clear();
    resetCopy();
    window.requestAnimationFrame(() => document.getElementById("estimate-title")?.focus());
  }

  // When the last room of a size is removed, its minus button becomes disabled
  // and loses focus. Hand focus to the plus button so keyboard users stay put.
  function decrement(sizeId: SizeId, quantity: number) {
    estimate.stepQuantity(sizeId, -1);
    if (quantity === 1) {
      document.getElementById(`room-add-${sizeId}`)?.focus();
    }
  }

  return (
    <section className="section pricing" id="pricing" aria-labelledby="pricing-title">
      <div className="shell">
        <div className="section-head">
          <h2 id="pricing-title">{t.pricing.title}</h2>
          <p>{t.pricing.lede}</p>
        </div>

        <div className="pricing__grid">
          <div className="pricing__controls" ref={controlsRef}>
            <fieldset className="pricing__fieldset">
              <legend>{t.pricing.roomsLabel}</legend>

              <ul className="size-list">
                {ROOM_SIZES.map((size) => {
                  const quantity = quantities[size.id];

                  return (
                    <li className="size" key={size.id} data-active={quantity > 0}>
                      <div className="size__copy">
                        <h3 className="size__name">{t.sizes[size.id].name}</h3>
                        <p className="size__desc">{t.sizes[size.id].desc}</p>
                      </div>

                      <p className="size__price">
                        {priceRange(size.price, size.priceMax ?? size.price, size.priceSuffix)}
                        <span>{t.pricing.perRoom}</span>
                      </p>

                      <div
                        className="stepper"
                        role="group"
                        aria-label={t.sizes[size.id].quantity}
                      >
                        <button
                          type="button"
                          onClick={() => decrement(size.id, quantity)}
                          disabled={quantity <= 0}
                          aria-label={t.sizes[size.id].remove}
                        >
                          <Minus width={14} height={14} />
                        </button>
                        <span aria-live="polite">{quantity}</span>
                        <button
                          type="button"
                          id={`room-add-${size.id}`}
                          onClick={() => estimate.stepQuantity(size.id, 1)}
                          disabled={quantity >= MAX_ROOMS_PER_SIZE}
                          aria-label={t.sizes[size.id].add}
                        >
                          <Plus width={14} height={14} />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </fieldset>

            <fieldset className="pricing__fieldset">
              <legend>{t.pricing.conditionLabel}</legend>

              <a className="condition__photo" href={photoHref}>
                <Camera width={16} height={16} />
                <span>
                  {t.pricing.photoHint}{" "}
                  <span className="condition__photo-action">{t.pricing.photoLink}</span>{" "}
                  {t.pricing.photoSuffix}
                </span>
              </a>

              <div className="condition-grid">
                {CONDITIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    className="condition"
                    aria-pressed={condition === option.id}
                    onClick={() => estimate.setCondition(option.id)}
                  >
                    <span className="condition__top">
                      <span className="condition__name">{t.conditions[option.id].name}</span>
                      {condition === option.id && <Check width={15} height={15} />}
                    </span>
                    <span className="condition__fee">
                      {option.fee === 0
                        ? t.pricing.noExtra
                        : `+${money(option.fee)} ${t.pricing.flatFee}`}
                    </span>
                    <span className="condition__desc">{t.conditions[option.id].desc}</span>
                  </button>
                ))}
              </div>

              <p className="condition__warning">
                <strong>{t.pricing.warningLabel}</strong> {t.pricing.warning}
              </p>
            </fieldset>
          </div>

          {showEstimateBar && (
            <div className="estimate-bar" role="region" aria-label={t.pricing.estimateTitle}>
              <div className="estimate-bar__copy">
                <span className="estimate-bar__label">{t.pricing.estimateTitle}</span>
                <span className="estimate-bar__value">
                  <strong className="estimate-bar__total">
                    {priceRange(quote.totalMin, quote.totalMax, quote.totalSuffix)}
                  </strong>
                  <span className="estimate-bar__meta">
                    {t.pricing.rooms(quote.rooms)} · {t.conditions[condition].name}
                  </span>
                </span>
              </div>
              <button type="button" className="estimate-bar__action" onClick={showEstimate}>
                {t.pricing.viewEstimate}
              </button>
            </div>
          )}

          <aside className="summary" ref={summaryRef} aria-labelledby="estimate-title">
            <div className="summary__head">
              <h3 id="estimate-title" tabIndex={-1}>
                {t.pricing.estimateTitle}
              </h3>
              {quote.rooms > 0 && (
                <button type="button" className="link-btn" onClick={handleClear}>
                  {t.pricing.clear}
                </button>
              )}
            </div>

            {quote.rooms === 0 ? (
              <p className="summary__empty">{t.pricing.empty}</p>
            ) : (
              <>
                <dl className="summary__lines">
                  {quote.lines.map((line) => (
                    <div key={line.size.id}>
                      <dt>
                        {t.sizes[line.size.id].name} <span>× {line.quantity}</span>
                      </dt>
                      <dd>{priceRange(line.amountMin, line.amountMax, line.size.priceSuffix)}</dd>
                    </div>
                  ))}
                  <div>
                    <dt>
                      {t.pricing.dirtiness} <span>· {t.conditions[condition].name}</span>
                    </dt>
                    <dd>{money(quote.conditionFee)}</dd>
                  </div>
                </dl>

                <dl className="summary__total" ref={summaryTotalRef}>
                  <dt>{t.pricing.total}</dt>
                  <dd aria-live="polite">
                    {priceRange(quote.totalMin, quote.totalMax, quote.totalSuffix)}
                  </dd>
                </dl>
              </>
            )}

            <div className="summary__actions">
              <a className="btn btn--primary btn--block" href={BUSINESS.phoneHref}>
                <Phone width={17} height={17} />
                {t.pricing.call} {BUSINESS.phoneDisplay}
              </a>
              <a className="btn btn--ghost btn--block" href={textHref} onClick={onTextClick}>
                <MessageCircle width={17} height={17} />
                {quote.rooms > 0 ? t.pricing.text : t.pricing.textEmpty}
              </a>
              {quote.rooms > 0 && (
                <button type="button" className="link-btn summary__copy" onClick={copy}>
                  <Copy width={14} height={14} />
                  {copyState === "copied"
                    ? t.pricing.copied
                    : copyState === "failed"
                      ? t.pricing.copyFailed
                      : t.pricing.copy}
                </button>
              )}
              {textState !== "idle" && (
                <p className="handoff-note" role="status">
                  {textState === "copied"
                    ? t.message.copiedForText(BUSINESS.phoneDisplay)
                    : t.message.copyFailedForText(BUSINESS.phoneDisplay)}
                </p>
              )}
            </div>

            <p className="summary__note">{t.pricing.confirmNote}</p>
            <p className="summary__deposit">{t.pricing.deposit}</p>

            <div className="summary__contact">
              <span>
                <Clock width={15} height={15} />
                {t.hours}
              </span>
              <span>
                <MapPin width={15} height={15} />
                {t.location.city}, {t.location.state}
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
