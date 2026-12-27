import { type ComponentChildren, createContext } from "preact";
import { useContext, useLayoutEffect, useState } from "preact/hooks";
import {
  initialLanguage,
  type Language,
  saveLanguage,
} from "../../../shared/locales/language";
import {
  type PreactTranslations,
  preactEn,
} from "../../../shared/locales/preact.en";
import { preactRu } from "../../../shared/locales/preact.ru";

const locales = { en: preactEn, ru: preactRu };

type I18n = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: PreactTranslations;
};

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ children }: { children: ComponentChildren }) {
  const [language, select] = useState(initialLanguage);

  useLayoutEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function setLanguage(next: Language) {
    select(next);
    saveLanguage(next);
  }

  return (
    <I18nContext.Provider
      value={{ language, setLanguage, t: locales[language] }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("Missing I18nProvider");
  return context;
}

export function useTranslations() {
  return useI18n().t;
}
