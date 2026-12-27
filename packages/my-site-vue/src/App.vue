<script setup lang="ts">
import { computed, watchEffect } from "vue";
import { useRoute } from "vue-router";
import { languages } from "../../shared/locales/language";
import ui from "../../shared/styles/components.module.css";
import styles from "../../shared/styles/layout.module.css";
import { useI18n } from "./i18n/i18n";

const { t, language, setLanguage } = useI18n();
const route = useRoute();
const isHome = computed(() => route.path === "/");

watchEffect(() => {
  document.documentElement.lang = language.value;
});
</script>

<template>
  <div :class="styles.siteShell">
    <header :class="styles.siteHeader">
      <nav v-if="!isHome" :class="styles.siteNav" :aria-label="t.nav.label">
        <RouterLink :class="ui.linkPrimary" to="/">{{ t.nav.home }}</RouterLink>
        <RouterLink :class="ui.linkPrimary" to="/cv">{{ t.nav.cv }}</RouterLink>
      </nav>
      <div :class="styles.headerControls">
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
    </header>

    <main :class="styles.siteMain">
      <RouterView />
    </main>

    <footer :class="styles.siteFooter">
      <p>{{ t.app.footer }}</p>
      <p :class="styles.footerCopy">
        &copy; {{ new Date().getFullYear() }} {{ t.cvPage.name }}
      </p>
    </footer>
  </div>
</template>
