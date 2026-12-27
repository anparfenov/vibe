import { computed, type InjectionKey, inject, ref, watchEffect } from "vue";
import {
  initialLanguage,
  type Language,
  saveLanguage,
} from "../../../shared/locales/language";
import { type VueTranslations, vueEn } from "../../../shared/locales/vue.en";
import { vueRu } from "../../../shared/locales/vue.ru";

const locales = { en: vueEn, ru: vueRu };

export function createI18n() {
  const language = ref(initialLanguage());
  const t = computed(() => locales[language.value]);

  function setLanguage(next: Language) {
    language.value = next;
    saveLanguage(next);
  }

  return { language, setLanguage, t };
}

export const translationsKey: InjectionKey<ReturnType<typeof createI18n>> =
  Symbol("translations");

export function useI18n() {
  const context = inject(translationsKey);
  if (!context) throw new Error("Translations are not provided");
  return context;
}

export function usePage<
  K extends Extract<keyof VueTranslations, `${string}Page`>,
>(key: K) {
  const { t } = useI18n();
  const page = computed(() => t.value[key]);
  watchEffect(() => {
    document.title = page.value.title;
  });
  return page;
}
