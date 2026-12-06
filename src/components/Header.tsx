import { useEffect, useState } from "react";
import { BUSINESS } from "../data";
import { useToday } from "../hooks/useToday";
import { useI18n } from "../i18n";
import { monthName } from "../lib/format";
import type { Theme } from "../types";
import { Close, Menu, Moon, Phone, Sun } from "./Icons";
import { Logo } from "./Logo";

function LanguageSwitch() {
  const { lang, setLang, t } = useI18n();

  return (
    <div className="lang-switch" role="group" aria-label={t.language.label}>
      <button
        type="button"
        lang="en"
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}
      >
        {t.language.shortEn}
        <span className="sr-only"> {t.language.en}</span>
      </button>
      <button
        type="button"
        lang="es"
        aria-pressed={lang === "es"}
        onClick={() => setLang("es")}
      >
        {t.language.shortEs}
        <span className="sr-only"> {t.language.es}</span>
      </button>
    </div>
  );
}

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const { lang, t } = useI18n();
  const today = useToday();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  // The mobile menu button disappears on wide screens, so close the panel when
  // the viewport crosses back to the desktop layout.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 981px)");
    const handleChange = () => {
      if (query.matches) setMenuOpen(false);
    };

    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  const nextTheme = theme === "light" ? t.header.dark : t.header.light;

  return (
    <>
      <aside className="announce" aria-label={t.announce.label}>
        <div className="shell announce__inner">
          <p>{t.announce.booking(monthName(lang, today))}</p>
          <a href={BUSINESS.phoneHref}>
            <Phone width={13} height={13} />
            {BUSINESS.phoneDisplay}
          </a>
        </div>
      </aside>

      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#top" aria-label={t.nav.home(BUSINESS.name)}>
            <Logo />
            <span className="brand__name">{BUSINESS.name}</span>
          </a>

          <nav className="nav" aria-label={t.nav.primary}>
            {t.nav.items.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              className="btn btn--primary btn--small header-call"
              href={BUSINESS.phoneHref}
              aria-label={t.header.callPhone(BUSINESS.phoneDisplay)}
              title={t.header.callPhone(BUSINESS.phoneDisplay)}
            >
              <Phone width={16} height={16} />
              <span className="header-call__number">{BUSINESS.phoneDisplay}</span>
            </a>

            <LanguageSwitch />

            <button
              type="button"
              className="icon-btn theme-toggle"
              onClick={onToggleTheme}
              aria-label={t.header.darkMode}
              aria-pressed={theme === "dark"}
              title={t.header.themeTitle(nextTheme)}
            >
              {theme === "light" ? <Moon /> : <Sun />}
            </button>

            <button
              type="button"
              className="icon-btn nav-toggle"
              onClick={() => setMenuOpen((value) => !value)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? t.nav.close : t.nav.open}
            >
              {menuOpen ? <Close /> : <Menu />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-nav" id="mobile-nav">
            <div className="shell">
              <nav aria-label={t.nav.mobile}>
                {t.nav.items.map((item) => (
                  <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                    {item.label}
                  </a>
                ))}
                <a className="mobile-nav__phone" href={BUSINESS.phoneHref}>
                  <Phone width={16} height={16} />
                  {BUSINESS.phoneDisplay}
                </a>
              </nav>

              <div className="mobile-nav__utilities">
                <div className="mobile-nav__utility">
                  <span className="mobile-nav__label">{t.language.label}</span>
                  <LanguageSwitch />
                </div>

                <button
                  type="button"
                  className="mobile-nav__theme"
                  onClick={onToggleTheme}
                >
                  {theme === "light" ? <Moon width={18} height={18} /> : <Sun width={18} height={18} />}
                  {theme === "light" ? t.header.darkMode : t.header.lightMode}
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
