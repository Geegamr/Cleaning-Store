import { BUSINESS } from "../data";
import type { EstimateApi } from "../hooks/useEstimate";
import { useEstimateHandoff } from "../hooks/useEstimateHandoff";
import { useI18n } from "../i18n";
import { Copy, MessageCircle, Phone } from "./Icons";

interface ContactProps {
  estimate: EstimateApi;
}

export function Contact({ estimate }: ContactProps) {
  const { t } = useI18n();
  const { copyState, copy, textState, onTextClick, textHref } =
    useEstimateHandoff(estimate);

  return (
    <section className="contact" id="book" aria-labelledby="contact-title">
      <svg
        className="contact__mountains"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M0 120V80L90 56L160 72L240 40L320 64L390 32L470 66L560 44L650 74L740 28L830 62L910 46L1000 76L1080 50L1170 70L1250 38L1340 64L1440 46V120Z"
          fill="currentColor"
          opacity="0.08"
        />
      </svg>

      <div className="shell contact__inner">
        <div>
          <h2 id="contact-title">{t.contact.title}</h2>
          <p className="contact__lede">{t.contact.lede}</p>
          <p className="contact__spanish">{t.contact.spanish}</p>
        </div>

        <div className="contact__panel">
          <a className="contact__phone" href={BUSINESS.phoneHref}>
            <Phone width={26} height={26} />
            {BUSINESS.phoneDisplay}
          </a>

          <div className="contact__actions">
            <a className="btn btn--on-brand btn--block" href={BUSINESS.phoneHref}>
              {t.contact.call(BUSINESS.phoneDisplay)}
            </a>
            <a
              className="btn btn--outline-brand btn--block"
              href={textHref}
              onClick={onTextClick}
            >
              <MessageCircle width={17} height={17} />
              {estimate.quote.rooms > 0 ? t.contact.text : t.contact.textEmpty}
            </a>
            {estimate.quote.rooms > 0 && (
              <button type="button" className="contact__copy" onClick={copy}>
                <Copy width={14} height={14} />
                {copyState === "copied"
                  ? t.contact.copied
                  : copyState === "failed"
                    ? t.contact.copyFailed
                    : t.contact.copy}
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

          <dl className="contact__facts">
            <div>
              <dt>{t.contact.hours}</dt>
              <dd>{t.hours}</dd>
            </div>
            <div>
              <dt>{t.contact.area}</dt>
              <dd>{t.contact.areaValue}</dd>
            </div>
          </dl>

          <p className="contact__note">{t.contact.voicemail}</p>
        </div>
      </div>
    </section>
  );
}
