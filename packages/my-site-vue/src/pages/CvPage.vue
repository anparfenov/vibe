<script setup lang="ts">
import styles from "../../../shared/styles/cv.module.css";
import { usePage } from "../i18n/i18n";

const cv = usePage("cvPage");

function printCv() {
  window.print();
}
</script>

<template>
  <article :class="styles.cv">
    <header :class="styles.profile">
      <p :class="styles.role">{{ cv.role }}</p>
      <button :class="styles.print" type="button" @click="printCv">
        {{ cv.print }}
      </button>
      <h1>{{ cv.name }}</h1>
      <p :class="styles.summary">{{ cv.intro }}</p>
    </header>
    <div :class="styles.columns">
      <section>
        <h2>{{ cv.experienceHeading }}</h2>
        <ol :class="styles.timeline">
          <li v-for="job in cv.jobs" :key="job.company">
            <div :class="styles.job">
              <h3>{{ job.company }}</h3>
              <span :class="styles.period">{{ job.period }}</span>
            </div>
            <p>{{ job.description }}</p>
          </li>
        </ol>
      </section>
      <div :class="styles.sidebar">
        <section>
          <h2>{{ cv.skillsHeading }}</h2>
          <dl>
            <div v-for="skill in cv.skills" :key="skill.heading">
              <dt>{{ skill.heading }}</dt>
              <dd>{{ skill.details }}</dd>
            </div>
          </dl>
        </section>
        <section>
          <h2>{{ cv.educationHeading }}</h2>
          <h3>{{ cv.education.program }}</h3>
          <p>{{ cv.education.school }}</p>
          <span :class="styles.period">{{ cv.education.period }}</span>
        </section>
      </div>
    </div>
  </article>
</template>
