<script setup lang="ts">
import styles from "../../../shared/styles/page.module.css";
import { usePage } from "../i18n/i18n";

const page = usePage("notFoundPage");
</script>

<template>
  <section :class="styles.panel">
    <h1>{{ page.heading }}</h1>
    <p>{{ page.body }}</p>
  </section>
</template>
