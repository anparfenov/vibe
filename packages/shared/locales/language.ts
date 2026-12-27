export const languages = [
  { code: "ru", label: "РУС", name: "Русский" },
  { code: "en", label: "ENG", name: "English" },
] as const;

export type Language = (typeof languages)[number]["code"];

const storageKey = "site.language";

export function initialLanguage(): Language {
  try {
    return localStorage.getItem(storageKey) === "ru" ? "ru" : "en";
  } catch {
    return "en";
  }
}

export function saveLanguage(language: Language) {
  try {
    localStorage.setItem(storageKey, language);
  } catch {
    // The switch still works for this visit when storage is disabled.
  }
}
