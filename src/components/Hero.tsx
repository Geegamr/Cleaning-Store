import type { EstimateApi } from "../hooks/useEstimate";
import { useI18n } from "../i18n";
import { money, priceRange } from "../lib/format";
import { buildQuote } from "../lib/pricing";
import { ArrowRight } from "./Icons";

/** A truthful example, so the first screen shows the actual product. */
const EXAMPLE_QUOTE = buildQuote({ small: 2, medium: 0, large: 0 }, "extra");

interface HeroProps {
  estimate: EstimateApi;
}

export function Hero({ estimate }: HeroProps) {
  const { t } = useI18n();
  const live = estimate.quote.rooms > 0;
  const quote = live ? estimate.quote : EXAMPLE_QUOTE;
  const condition = live ? estimate.condition : "extra";
  const label = live ? t.pricing.estimateTitle : t.hero.exampleEstimate;
  const note = live ? t.hero.slipLiveNote : t.hero.slipExampleNote;

  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <div className="shell hero__grid">
        <div className="hero__copy">
          <h1 className="hero__title" id="hero-title">
            <span className="hero__title-kicker">{t.hero.kicker}</span>
            {t.hero.title}
            <span className="hero__title-line">{t.hero.titleLine}</span>
          </h1>

          <p className="hero__sub">{t.hero.sub}</p>

          <div className="hero__cta">
            <a className="btn btn--ghost" href="#pricing">
              {t.hero.primary}
              <ArrowRight width={17} height={17} />
            </a>
            <a className="hero__link" href="#how">
              {t.hero.secondary}
            </a>
          </div>
        </div>

        <div className="hero__media">
          <div className="slip">
            <p className="slip__label">{label}</p>

            <dl className="slip__lines">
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

            <dl className="slip__total">
              <dt>{t.pricing.total}</dt>
              <dd>{priceRange(quote.totalMin, quote.totalMax, quote.totalSuffix)}</dd>
            </dl>

            <p className="slip__note">{note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
