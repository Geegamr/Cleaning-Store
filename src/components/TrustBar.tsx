import { useI18n } from "../i18n";
import { MapPin, MessageCircle, Spray, Tag } from "./Icons";

export function TrustBar() {
  const { t } = useI18n();

  const icons = [
    <Tag width={19} height={19} key="tag" />,
    <Spray width={19} height={19} key="spray" />,
    <MapPin width={19} height={19} key="pin" />,
    <MessageCircle width={19} height={19} key="message" />,
  ];

  return (
    <section className="trust" aria-label={t.trust.label}>
      <div className="shell trust__grid">
        {t.trust.items.map((item, index) => (
          <div className="trust__item" key={item.title}>
            <span className="trust__icon">{icons[index]}</span>
            <div>
              <p className="trust__title">{item.title}</p>
              <p className="trust__copy">{item.copy}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
