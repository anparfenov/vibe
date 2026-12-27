import ui from "../../../../shared/styles/components.module.css";
import styles from "../../../../shared/styles/page.module.css";
import { usePageTitle } from "../../hooks/usePageTitle";
import { useTranslations } from "../../i18n/i18n";

export function NotFoundPage() {
  const t = useTranslations();
  usePageTitle(t.notFoundPage.title);

  return (
    <section class={styles.notFound}>
      <div class={ui.textWithBack}>
        <h1 class={ui.textWithBackText}>{t.notFoundPage.heading}</h1>
        <span class={ui.textWithBackBg} aria-hidden="true" />
      </div>
      <div class={`${ui.box} ${styles.notFoundBody}`}>
        <p>{t.notFoundPage.body}</p>
      </div>
    </section>
  );
}
