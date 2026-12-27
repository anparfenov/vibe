import { cvPage } from "./cv.en";

export type Locale = {
  app: {
    eyebrow: string;
    language: string;
    footer: string;
  };
  nav: {
    label: string;
    home: string;
    cv: string;
  };
  homePage: {
    title: string;
    heading: string;
    intro: string;
    findHereHeading: string;
    findHereItems: string[];
  };
  cvPage: typeof cvPage;
  notFoundPage: {
    title: string;
    heading: string;
    body: string;
  };
};

export function createLocale(footerFramework: string): Locale {
  return {
    app: {
      eyebrow: "Personal Site",
      language: "Language",
      footer: `Built with ${footerFramework}, Vite, pnpm, and Biome.`,
    },
    nav: {
      label: "Primary",
      home: "Home",
      cv: "CV",
    },
    homePage: {
      title: "Andrey Parfenov",
      heading: "Hi, I am Andrey.",
      intro:
        "I build products and tools that are fast, useful, and thoughtful. This space is my digital business card with a compact overview of who I am and what I build.",
      findHereHeading: "What you can find here",
      findHereItems: [
        "Career highlights",
        "Technical strengths",
        "Contact direction",
      ],
    },
    cvPage,
    notFoundPage: {
      title: "Not Found · Andrey Parfenov",
      heading: "Page not found",
      body: "That page does not exist. Use the navigation to get back on track.",
    },
  };
}
