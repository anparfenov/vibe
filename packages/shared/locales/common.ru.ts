import type { Locale } from "./common.en";
import { cvPage } from "./cv.ru";

export function createLocale(footerFramework: string): Locale {
  return {
    app: {
      eyebrow: "Личный сайт",
      language: "Язык",
      footer: `Сайт создан с помощью ${footerFramework}, Vite, pnpm и Biome.`,
    },
    nav: {
      label: "Основная навигация",
      home: "Главная",
      cv: "Резюме",
    },
    homePage: {
      title: "Андрей Парфенов",
      heading: "Привет, я Андрей.",
      intro:
        "Я создаю быстрые и удобные продукты и инструменты. Здесь я рассказываю о своём опыте и навыках.",
      findHereHeading: "Что есть на сайте",
      findHereItems: ["Опыт работы", "Навыки", "Как связаться"],
    },
    cvPage,
    notFoundPage: {
      title: "Страница не найдена · Андрей Парфенов",
      heading: "Страница не найдена",
      body: "Такой страницы нет. Выберите другой раздел в меню.",
    },
  };
}
