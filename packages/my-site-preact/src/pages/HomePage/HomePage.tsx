import { Link } from "wouter-preact";
import ui from "../../../../shared/styles/components.module.css";
import styles from "../../../../shared/styles/page.module.css";
import { usePageTitle } from "../../hooks/usePageTitle";
import { useTranslations } from "../../i18n/i18n";

export function HomePage() {
  const t = useTranslations();
  usePageTitle(t.homePage.title);

  return (
    <section class={styles.hero}>
      <div class={styles.heroMeta}>
        <div class={ui.textWithBack}>
          <h1 class={ui.textWithBackText}>{t.homePage.heading}</h1>
          <span class={ui.textWithBackBg} aria-hidden="true" />
        </div>
        <p class={styles.heroDescription}>{t.homePage.intro}</p>
        <div class={`${ui.box} ${styles.findHere}`}>
          <h2 class={styles.findHereHeading}>{t.homePage.findHereHeading}</h2>
          <ul class={styles.chipList}>
            {t.homePage.findHereItems.map((item) => (
              <li class={ui.chip} key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div class={styles.heroNavArea}>
        <nav class={styles.heroNavList} aria-label={t.nav.label}>
          <Link class={ui.linkBig} href="/" aria-current="page">
            {t.nav.home}
          </Link>
          <Link class={ui.linkBig} href="/cv">
            {t.nav.cv}
          </Link>
        </nav>
      </div>
    </section>
  );
}
