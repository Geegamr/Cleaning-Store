import { BUSINESS, SERVICE_AREAS } from "../data";
import { useI18n } from "../i18n";
import { MapPin, Phone } from "./Icons";

export function ServiceArea() {
  const { t } = useI18n();

  return (
    <section className="section" id="areas" aria-labelledby="areas-title">
      <div className="shell">
        <div className="section-head">
          <h2 id="areas-title">{t.area.title}</h2>
          <p>{t.area.lede}</p>
        </div>

        <div className="area-grid">
          <div className="area-panel">
            <div className="area-panel__head">
              <MapPin width={20} height={20} />
              <p>
                <strong>{t.area.panelTitle}</strong>
                <span>{t.hours}</span>
              </p>
            </div>

            <ul className="area-list">
              {SERVICE_AREAS.map((area) => (
                <li key={area}>
                  <span className="area-list__dot" aria-hidden="true" />
                  {area}
                </li>
              ))}
            </ul>

            <a className="area-panel__link" href={BUSINESS.phoneHref}>
              <Phone width={17} height={17} />
              {t.area.checkAddress}
            </a>
          </div>

          <div className="area-copy">
            <h3>{t.area.copyTitle}</h3>
            {t.area.copy.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <dl className="area-facts">
              <div>
                <dt>{t.area.facts.hours}</dt>
                <dd>{t.hours}</dd>
              </div>
              <div>
                <dt>{t.area.facts.booking}</dt>
                <dd>{t.area.facts.bookingValue}</dd>
              </div>
              <div>
                <dt>{t.area.facts.supplies}</dt>
                <dd>{t.area.facts.suppliesValue}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
