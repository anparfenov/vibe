<script setup lang="ts">
import ui from "../../../shared/styles/components.module.css";
import styles from "../../../shared/styles/page.module.css";
import { usePage } from "../i18n/i18n";

const page = usePage("notFoundPage");
</script>

<template>
  <section :class="styles.notFound">
    <div :class="ui.textWithBack">
      <h1 :class="ui.textWithBackText">{{ page.heading }}</h1>
      <span :class="ui.textWithBackBg" aria-hidden="true" />
    </div>
    <div :class="[ui.box, styles.notFoundBody]">
      <p>{{ page.body }}</p>
    </div>
  </section>
</template>
