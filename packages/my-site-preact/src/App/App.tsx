import { useRef, useState } from "preact/hooks";
import { Link, Route, Switch, useLocation } from "wouter-preact";
import { languages } from "../../../shared/locales/language";
import ui from "../../../shared/styles/components.module.css";
import styles from "../../../shared/styles/layout.module.css";
import { FloatingWindow } from "../components/FloatingWindow/FloatingWindow";
import { useI18n } from "../i18n/i18n";
import { CvPage } from "../pages/CvPage/CvPage";
import { HomePage } from "../pages/HomePage/HomePage";
import { NotFoundPage } from "../pages/NotFoundPage/NotFoundPage";
import controls from "./App.module.css";

export function App() {
  const { t, language, setLanguage } = useI18n();
  const [location] = useLocation();
  const [windowOpen, setWindowOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const isHome = location === "/";

  return (
    <div class={styles.siteShell}>
      <header class={styles.siteHeader}>
        {!isHome && (
          <nav class={styles.siteNav} aria-label={t.nav.label}>
            <Link
              class={ui.linkPrimary}
              href="/"
              aria-current={location === "/" ? "page" : undefined}
            >
              {t.nav.home}
            </Link>
            <Link
              class={ui.linkPrimary}
              href="/cv"
              aria-current={location === "/cv" ? "page" : undefined}
            >
              {t.nav.cv}
            </Link>
          </nav>
        )}
        <div class={styles.headerControls}>
          <fieldset class={styles.languages} aria-label={t.app.language}>
            {languages.map(({ code, label, name }) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-label={name}
                aria-pressed={language === code}
                onClick={() => setLanguage(code)}
              >
                {label}
              </button>
            ))}
          </fieldset>
          <button
            type="button"
            class={controls.windowBtn}
            onClick={() => setWindowOpen(true)}
            ref={opener}
            aria-label={t.infoWindow.open}
            aria-haspopup="dialog"
            aria-expanded={windowOpen}
          >
            ↗
          </button>
        </div>
      </header>

      <main class={styles.siteMain}>
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/cv" component={CvPage} />
          <Route component={NotFoundPage} />
        </Switch>
      </main>

      <footer class={styles.siteFooter}>
        <p>{t.app.footer}</p>
        <p class={styles.footerCopy}>
          © {new Date().getFullYear()} {t.cvPage.name}
        </p>
      </footer>

      {windowOpen && (
        <FloatingWindow
          title={t.app.eyebrow}
          onClose={() => {
            setWindowOpen(false);
            opener.current?.focus();
          }}
        >
          <p>{t.app.footer}</p>
        </FloatingWindow>
      )}
    </div>
  );
}
