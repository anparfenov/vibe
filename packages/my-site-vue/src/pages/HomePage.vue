<script setup lang="ts">
import ui from "../../../shared/styles/components.module.css";
import styles from "../../../shared/styles/page.module.css";
import { useI18n, usePage } from "../i18n/i18n";

const { t } = useI18n();
const page = usePage("homePage");
</script>

<template>
  <section :class="styles.hero">
    <div :class="styles.heroMeta">
      <div :class="ui.textWithBack">
        <h1 :class="ui.textWithBackText">{{ page.heading }}</h1>
        <span :class="ui.textWithBackBg" aria-hidden="true" />
      </div>
      <p :class="styles.heroDescription">{{ page.intro }}</p>
      <div :class="[ui.box, styles.findHere]">
        <h2 :class="styles.findHereHeading">{{ page.findHereHeading }}</h2>
        <ul :class="styles.chipList">
          <li v-for="item in page.findHereItems" :key="item" :class="ui.chip">
            {{ item }}
          </li>
        </ul>
      </div>
    </div>

    <div :class="styles.heroNavArea">
      <nav :class="styles.heroNavList" :aria-label="t.nav.label">
        <RouterLink :class="ui.linkBig" to="/">{{ t.nav.home }}</RouterLink>
        <RouterLink :class="ui.linkBig" to="/cv">{{ t.nav.cv }}</RouterLink>
      </nav>
    </div>
  </section>
</template>
