import { useI18n } from "../i18n";
import { ArrowRight, MessageCircle } from "./Icons";

export function Reviews() {
  const { t } = useI18n();

  return (
    <section className="section section--tight" id="reviews" aria-labelledby="reviews-title">
      <div className="shell">
        <div className="no-reviews">
          <span className="no-reviews__icon">
            <MessageCircle width={24} height={24} />
          </span>

          <div>
            <h2 id="reviews-title">{t.reviews.title}</h2>
            <p>{t.reviews.body}</p>
          </div>

          <div className="no-reviews__cta">
            <p>{t.reviews.ctaTitle}</p>
            <a className="btn btn--ghost btn--small" href="#pricing">
              {t.reviews.cta}
              <ArrowRight width={15} height={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
