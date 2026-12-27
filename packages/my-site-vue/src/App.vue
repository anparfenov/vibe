<script setup lang="ts">
import { watchEffect } from "vue";
import { languages } from "../../shared/locales/language";
import styles from "../../shared/styles/layout.module.css";
import { useI18n } from "./i18n/i18n";

const {t, language, setLanguage} = useI18n();
watchEffect(() => {
  document.documentElement.lang = language.value;
});
</script>

<template>
  <div :class="styles.siteShell">
    <header :class="styles.siteHeader">
      <div :class="styles.headerTop">
        <p :class="styles.eyebrow">{{ t.app.eyebrow }}</p>
        <fieldset :class="styles.languages" :aria-label="t.app.language">
          <button
            v-for="{ code, name, label } in languages"
            :key="code"
            type="button"
            :lang="code"
            :aria-label="name"
            :aria-pressed="language === code"
            @click="setLanguage(code)"
          >
            {{ label }}
          </button>
        </fieldset>
      </div>
      <nav :class="styles.siteNav" :aria-label="t.nav.label">
        <RouterLink :class="styles.navLink" to="/">{{ t.nav.home }}</RouterLink>
        <RouterLink :class="styles.navLink" to="/cv">{{ t.nav.cv }}</RouterLink>
      </nav>
    </header>

    <main :class="styles.siteMain">
      <RouterView />
    </main>

    <footer :class="styles.siteFooter">
      <p>&copy; {{ new Date().getFullYear() }} {{ t.app.footer }}</p>
    </footer>
  </div>
</template>
