import { useI18n } from "../i18n";

export function HowItWorks() {
  const { t } = useI18n();

  return (
    <section className="section section--tight" id="how" aria-labelledby="how-title">
      <div className="shell">
        <div className="section-head">
          <h2 id="how-title">{t.how.title}</h2>
          <p>{t.how.lede}</p>
        </div>

        <ol className="steps">
          {t.how.steps.map((step, index) => (
            <li className="step" key={step.title}>
              <span className="step__number">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
