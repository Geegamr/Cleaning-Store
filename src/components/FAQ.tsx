import { useState } from "react";
import { BUSINESS } from "../data";
import { useI18n } from "../i18n";
import { Plus } from "./Icons";

export function FAQ() {
  const { t } = useI18n();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section section--tight" id="faq" aria-labelledby="faq-title">
      <div className="shell">
        <div className="section-head">
          <h2 id="faq-title">{t.faq.title}</h2>
          <p>
            {t.faq.lede}{" "}
            <a className="inline-link" href={BUSINESS.phoneHref}>
              {BUSINESS.phoneDisplay}
            </a>{" "}
            {t.faq.ledeEnd}
          </p>
        </div>

        <div className="faq">
          {t.faq.items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div className={`faq__item${isOpen ? " is-open" : ""}`} key={item.question}>
                <h3>
                  <button
                    type="button"
                    className="faq__question"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    {item.question}
                    <Plus className="faq__icon" width={18} height={18} />
                  </button>
                </h3>
                <div
                  className="faq__answer"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
