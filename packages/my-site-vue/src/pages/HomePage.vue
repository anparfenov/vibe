<script setup lang="ts">
import styles from "../../../shared/styles/page.module.css";
import { usePage } from "../i18n/i18n";

const page = usePage("homePage");
</script>

<template>
  <section :class="styles.stack">
    <article :class="styles.panel">
      <h1>{{ page.heading }}</h1>
      <p>{{ page.intro }}</p>
    </article>
    <article :class="styles.panel">
      <h2>{{ page.findHereHeading }}</h2>
      <ul :class="styles.pillList">
        <li v-for="item in page.findHereItems" :key="item" :class="styles.listElement">
          {{ item }}
        </li>
      </ul>
    </article>
  </section>
</template>
