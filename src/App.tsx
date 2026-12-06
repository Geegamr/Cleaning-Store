import { Contact } from "./components/Contact";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { Pricing } from "./components/Pricing";
import { Reviews } from "./components/Reviews";
import { ServiceArea } from "./components/ServiceArea";
import { Standards } from "./components/Standards";
import { TrustBar } from "./components/TrustBar";
import { useEstimate } from "./hooks/useEstimate";
import { useTheme } from "./hooks/useTheme";
import { LanguageProvider, useI18n } from "./i18n";
import type { Language } from "./types";

function Site() {
  const { t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const estimate = useEstimate();

  return (
    <div className="site" id="top">
      <a className="skip-link" href="#main">
        {t.skip}
      </a>

      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main id="main" tabIndex={-1}>
        <Hero estimate={estimate} />
        <TrustBar />
        <Pricing estimate={estimate} />
        <HowItWorks />
        <Standards />
        <ServiceArea />
        <Reviews />
        <FAQ />
        <Contact estimate={estimate} />
      </main>

      <Footer />
    </div>
  );
}

interface AppProps {
  /** Set by the prerender step; the browser derives it from the URL instead. */
  initialLanguage?: Language;
}

export default function App({ initialLanguage }: AppProps) {
  return (
    <LanguageProvider initialLanguage={initialLanguage}>
      <Site />
    </LanguageProvider>
  );
}
