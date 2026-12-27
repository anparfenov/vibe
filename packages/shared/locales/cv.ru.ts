import type { Locale } from "./common.en";

export const cvPage: Locale["cvPage"] = {
  title: "Резюме · Андрей Парфенов",
  name: "Андрей Парфенов",
  role: "Фулстек-веб-разработчик",
  intro:
    "Разрабатываю веб-интерфейсы для новостных лент, редакторов статей и интернет-магазинов. Работаю и над сервисами, которые отвечают за маршрутизацию, авторизацию и аналитику.",
  print: "Распечатать",
  experienceHeading: "Опыт работы",
  jobs: [
    {
      company: "ВКонтакте",
      brand: "vk",
      period: "Апрель 2022 — настоящее время",
      description:
        "Работаю над лентой и разделом «Друзья» на React и KPHP. Сейчас также переношу часть логики из монолита в микросервисы на Go. Разработал заголовки записей, сетку фотографий и блок с музыкой. Создал сервисы для сбора статистики ленты.",
    },
    {
      company: "Кошелёк.ру",
      brand: "koshelek",
      period: "Сентябрь 2020 — апрель 2022",
      description:
        "Спроектировал сервис маршрутизации для микрофронтендов, разработал форму авторизации и редактор статей. Тестировал компоненты Vue, работал с серверным рендерингом и Webpack Module Federation.",
    },
    {
      company: "Розарио",
      brand: "rozario",
      period: "2019 — 2020",
      description:
        "Разработал большую часть компонентов дизайн-системы для интернет-магазина цветов на Svelte и Storybook. Реализовал проверку форм, написал модульные и сквозные тесты.",
    },
    {
      company: "Спортмаркет · Фриланс",
      brand: "freelance",
      period: "2019",
      description:
        "Разработал для интернет-магазина блог на React, редактор статей и карточки товаров.",
    },
    {
      company: "Севентест",
      brand: "seventest",
      period: "Август 2017 — январь 2018",
      description: "Разработал систему мониторинга сетей на C++.",
    },
  ],
  skillsHeading: "Навыки",
  skills: [
    {
      heading: "Языки",
      items: [
        { label: "TypeScript", tone: "ts" },
        { label: "JavaScript", tone: "js" },
        { label: "Go (Golang)", tone: "go" },
        { label: "HTML", tone: "html" },
        { label: "CSS", tone: "css" },
        { label: "PHP", tone: "php" },
        { label: "C++", tone: "cpp" },
        { label: "SQL", tone: "sql" },
      ],
    },
    {
      heading: "Фреймворки",
      items: [
        { label: "React", tone: "react" },
        { label: "Vue", tone: "vue" },
        { label: "Svelte", tone: "svelte" },
      ],
    },
    {
      heading: "Инструменты",
      items: [
        { label: "Git" },
        { label: "Docker" },
        { label: "Webpack" },
        { label: "Storybook" },
      ],
    },
    {
      heading: "Тестирование",
      items: [{ label: "Модульные и сквозные тесты" }],
    },
    {
      heading: "Другие навыки",
      items: [{ label: "Искусственный интеллект (ИИ)" }],
    },
  ],
  educationHeading: "Образование",
  education: {
    program: "Программная инженерия",
    school:
      "Санкт-Петербургский государственный университет телекоммуникаций им. проф. М. А. Бонч-Бруевича (СПбГУТ)",
    period: "2014 — 2018",
  },
};
