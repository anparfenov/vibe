export type JobBrand =
  | "vk"
  | "koshelek"
  | "rozario"
  | "freelance"
  | "seventest";

export type SkillTone =
  | "ts"
  | "js"
  | "go"
  | "html"
  | "css"
  | "php"
  | "cpp"
  | "sql"
  | "react"
  | "vue"
  | "svelte";

export type SkillItem = {
  label: string;
  tone?: SkillTone;
};

export type SkillGroup = {
  heading: string;
  items: SkillItem[];
};

export type CvJob = {
  company: string;
  brand: JobBrand;
  period: string;
  description: string;
};

export type CvPageContent = {
  title: string;
  name: string;
  role: string;
  intro: string;
  print: string;
  experienceHeading: string;
  jobs: CvJob[];
  skillsHeading: string;
  skills: SkillGroup[];
  educationHeading: string;
  education: {
    program: string;
    school: string;
    period: string;
  };
};

export const cvPage: CvPageContent = {
  title: "CV · Andrey Parfenov",
  name: "Andrey Parfenov",
  role: "Fullstack Web Developer",
  intro:
    "I build web interfaces, from social feeds and article editors to online stores. I also work on the services behind them, including routing, authentication and analytics.",
  print: "Print CV",
  experienceHeading: "Experience",
  jobs: [
    {
      company: "VKontakte",
      brand: "vk",
      period: "April 2022 – Present",
      description:
        "I work on the feed and the Friends section using React and KPHP. I’m also migrating parts of the monolith to microservices written in Go. I built post headers, image grids and music attachments, and developed services to track feed activity.",
    },
    {
      company: "Koshelek.ru",
      brand: "koshelek",
      period: "Sep 2020 – Apr 2022",
      description:
        "I designed a routing service for micro-frontends and built an authentication flow and an article editor. I tested Vue components and worked with server-side rendering and Webpack Module Federation.",
    },
    {
      company: "Rozario",
      brand: "rozario",
      period: "2019 – 2020",
      description:
        "I built most of the design system components for an online flower shop using Svelte and Storybook. I added form validation and wrote unit and end-to-end tests.",
    },
    {
      company: "Sportmarket · Freelance",
      brand: "freelance",
      period: "2019",
      description:
        "I developed a blog in React, an article editor and product cards for the online store.",
    },
    {
      company: "Seventest",
      brand: "seventest",
      period: "Aug 2017 – Jan 2018",
      description: "I developed a network monitoring system in C++.",
    },
  ],
  skillsHeading: "Skills",
  skills: [
    {
      heading: "Languages",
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
      heading: "Frameworks",
      items: [
        { label: "React", tone: "react" },
        { label: "Vue", tone: "vue" },
        { label: "Svelte", tone: "svelte" },
      ],
    },
    {
      heading: "Tools",
      items: [
        { label: "Git" },
        { label: "Docker" },
        { label: "Webpack" },
        { label: "Storybook" },
      ],
    },
    {
      heading: "Testing",
      items: [{ label: "Unit and end-to-end testing" }],
    },
    {
      heading: "Other skills",
      items: [{ label: "Artificial intelligence (AI)" }],
    },
  ],
  educationHeading: "Education",
  education: {
    program: "Software Engineering",
    school:
      "Bonch-Bruevich Saint Petersburg State University of Telecommunications (SPbSUT)",
    period: "2014 – 2018",
  },
};
