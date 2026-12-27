import ui from "../../../../shared/styles/components.module.css";
import styles from "../../../../shared/styles/cv.module.css";
import { usePageTitle } from "../../hooks/usePageTitle";
import { useTranslations } from "../../i18n/i18n";

export function CvPage() {
  const { cvPage: cv } = useTranslations();
  usePageTitle(cv.title);

  return (
    <article class={styles.cv}>
      <header class={styles.profile}>
        <div class={styles.header}>
          <div class={ui.textWithBack}>
            <h1 class={ui.textWithBackText}>{cv.name}</h1>
            <span class={ui.textWithBackBg} aria-hidden="true" />
          </div>
          <button
            class={styles.print}
            type="button"
            onClick={() => window.print()}
          >
            {cv.print}
          </button>
        </div>
        <p class={styles.role}>{cv.role}</p>
        <p class={styles.summary}>{cv.intro}</p>
      </header>

      <section class={styles.section}>
        <h2 class={styles.sectionTitle}>{cv.skillsHeading}</h2>
        <dl class={styles.skillsList}>
          {cv.skills.map((skill) => (
            <div class={styles.skillGroup} key={skill.heading}>
              <dt class={styles.skillTitle}>{skill.heading}</dt>
              <dd class={styles.chipList}>
                {skill.items.map((item) => (
                  <span class={ui.chip} data-tone={item.tone} key={item.label}>
                    {item.label}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section class={styles.section}>
        <h2 class={styles.sectionTitle}>{cv.experienceHeading}</h2>
        <ol class={styles.jobList}>
          {cv.jobs.map((job) => (
            <li class={styles.jobItem} key={job.company}>
              <h3 class={styles.company} data-brand={job.brand}>
                {job.company}
              </h3>
              <p class={styles.period}>{job.period}</p>
              <p class={styles.jobDescription}>{job.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section class={styles.section}>
        <h2 class={styles.sectionTitle}>{cv.educationHeading}</h2>
        <div class={styles.educationList}>
          <p class={styles.school}>{cv.education.school}</p>
          <p class={styles.period}>{cv.education.period}</p>
          <h3 class={styles.program}>{cv.education.program}</h3>
        </div>
      </section>
    </article>
  );
}
