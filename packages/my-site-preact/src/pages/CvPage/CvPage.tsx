import styles from "../../../../shared/styles/cv.module.css";
import { usePageTitle } from "../../hooks/usePageTitle";
import { useTranslations } from "../../i18n/i18n";

export function CvPage() {
  const { cvPage: cv } = useTranslations();
  usePageTitle(cv.title);

  return (
    <article class={styles.cv}>
      <header class={styles.profile}>
        <p class={styles.role}>{cv.role}</p>
        <button
          class={styles.print}
          type="button"
          onClick={() => window.print()}
        >
          {cv.print}
        </button>
        <h1>{cv.name}</h1>
        <p class={styles.summary}>{cv.intro}</p>
      </header>
      <div class={styles.columns}>
        <section>
          <h2>{cv.experienceHeading}</h2>
          <ol class={styles.timeline}>
            {cv.jobs.map((job) => (
              <li key={job.company}>
                <div class={styles.job}>
                  <h3>{job.company}</h3>
                  <span class={styles.period}>{job.period}</span>
                </div>
                <p>{job.description}</p>
              </li>
            ))}
          </ol>
        </section>
        <div class={styles.sidebar}>
          <section>
            <h2>{cv.skillsHeading}</h2>
            <dl>
              {cv.skills.map((skill) => (
                <div key={skill.heading}>
                  <dt>{skill.heading}</dt>
                  <dd>{skill.details}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section>
            <h2>{cv.educationHeading}</h2>
            <h3>{cv.education.program}</h3>
            <p>{cv.education.school}</p>
            <span class={styles.period}>{cv.education.period}</span>
          </section>
        </div>
      </div>
    </article>
  );
}
