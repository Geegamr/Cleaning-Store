import { useI18n } from "../i18n";
import { Check, Spray, Tag, Users } from "./Icons";

export function Standards() {
  const { t } = useI18n();

  const icons = [
    <Spray width={19} height={19} key="spray" />,
    <Check width={19} height={19} key="check" />,
    <Tag width={19} height={19} key="tag" />,
    <Users width={19} height={19} key="users" />,
  ];

  return (
    <section className="standard" aria-labelledby="standard-title">
      <div className="shell standard__grid">
        <div className="standard__copy">
          <h2 id="standard-title">{t.standards.title}</h2>
          <p className="standard__lede">{t.standards.lede}</p>

          <ul className="promise-list">
            {t.standards.promises.map((promise, index) => (
              <li key={promise.title}>
                <span className="promise-list__icon">{icons[index]}</span>
                <div>
                  <h3>{promise.title}</h3>
                  <p>{promise.copy}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="caddy">
          <h3 className="caddy__title">{t.standards.listTitle}</h3>
          <ul className="caddy__list">
            {t.standards.products.map((product) => (
              <li key={product}>
                <Check width={14} height={14} />
                {product}
              </li>
            ))}
          </ul>
          <p className="caddy__note">{t.standards.listNote}</p>
        </div>
      </div>
    </section>
  );
}
