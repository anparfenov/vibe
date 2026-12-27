export const cvPage = {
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
      period: "April 2022 – Present",
      description:
        "I work on the feed and the Friends section using React and KPHP. I’m also migrating parts of the monolith to microservices written in Go. I built post headers, image grids and music attachments, and developed services to track feed activity.",
    },
    {
      company: "Koshelek.ru",
      period: "Sep 2020 – Apr 2022",
      description:
        "I designed a routing service for micro-frontends and built an authentication flow and an article editor. I tested Vue components and worked with server-side rendering and Webpack Module Federation.",
    },
    {
      company: "Rozario",
      period: "2019 – 2020",
      description:
        "I built most of the design system components for an online flower shop using Svelte and Storybook. I added form validation and wrote unit and end-to-end tests.",
    },
    {
      company: "Sportmarket · Freelance",
      period: "2019",
      description:
        "I developed a blog in React, an article editor and product cards for the online store.",
    },
    {
      company: "Seventest",
      period: "Aug 2017 – Jan 2018",
      description: "I developed a network monitoring system in C++.",
    },
  ],
  skillsHeading: "Skills",
  skills: [
    {
      heading: "Languages",
      details: "TypeScript, JavaScript, Go (Golang), HTML, CSS, PHP, C++, SQL",
    },
    { heading: "Frameworks", details: "React, Vue, Svelte" },
    { heading: "Tools", details: "Git, Docker, Webpack, Storybook" },
    { heading: "Testing", details: "Unit and end-to-end testing" },
    { heading: "Other skills", details: "Artificial intelligence (AI)" },
  ],
  educationHeading: "Education",
  education: {
    program: "Software Engineering",
    school:
      "Bonch-Bruevich Saint Petersburg State University of Telecommunications (SPbSUT)",
    period: "2014 – 2018",
  },
};
