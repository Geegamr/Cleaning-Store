import { BUSINESS } from "../data";
import { useToday } from "../hooks/useToday";
import { useI18n } from "../i18n";
import { Clock, MapPin, Phone } from "./Icons";
import { Logo } from "./Logo";

export function Footer() {
  const { t } = useI18n();
  const year = useToday().getFullYear();

  return (
    <footer className="site-footer" id="site-footer">
      <svg
        className="footer-mountains"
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
        <path
          d="M0 80L90 56L160 72L240 40L320 64L390 32L470 66L560 44L650 74L740 28L830 62L910 46L1000 76L1080 50L1170 70L1250 38L1340 64L1440 46"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.28"
        />
      </svg>

      <div className="shell footer__grid">
        <div className="footer__brand">
          <a className="brand brand--footer" href="#top" aria-label={t.nav.home(BUSINESS.name)}>
            <Logo />
            <span className="brand__name">{BUSINESS.name}</span>
          </a>
          <p>{t.footer.blurb}</p>

          <div className="footer__contact">
            <a href={BUSINESS.phoneHref}>
              <Phone width={15} height={15} />
              {BUSINESS.phoneDisplay}
            </a>
            <span>
              <MapPin width={15} height={15} />
              {t.location.city}, {t.location.state}
            </span>
            <span>
              <Clock width={15} height={15} />
              {t.hours}
            </span>
          </div>
        </div>

        <nav className="footer__col" aria-labelledby="footer-prices">
          <h2 id="footer-prices">{t.footer.prices}</h2>
          <ul>
            <li>
              <a href="#pricing">{t.footer.links.prices}</a>
            </li>
            <li>
              <a href="#pricing">{t.sizes.small.name}</a>
            </li>
            <li>
              <a href="#pricing">{t.sizes.medium.name}</a>
            </li>
            <li>
              <a href="#pricing">{t.sizes.large.name}</a>
            </li>
          </ul>
        </nav>

        <nav className="footer__col" aria-labelledby="footer-company">
          <h2 id="footer-company">{t.footer.company}</h2>
          <ul>
            <li>
              <a href="#how">{t.footer.links.how}</a>
            </li>
            <li>
              <a href="#areas">{t.footer.links.areas}</a>
            </li>
            <li>
              <a href="#reviews">{t.footer.links.reviews}</a>
            </li>
            <li>
              <a href="#faq">{t.footer.links.faq}</a>
            </li>
            <li>
              <a href="#book">{t.footer.links.contact}</a>
            </li>
          </ul>
        </nav>

        <div className="footer__cta">
          <h2>{t.footer.ctaTitle}</h2>
          <p>{t.footer.ctaBody}</p>
          <a className="btn btn--footer" href={BUSINESS.phoneHref}>
            <Phone width={16} height={16} />
            {t.footer.ctaButton(BUSINESS.phoneDisplay)}
          </a>
        </div>
      </div>

      <div className="shell footer__bottom">
        <p>{t.footer.rights(year)}</p>
        <p>{t.footer.disclaimer}</p>
      </div>
    </footer>
  );
}
