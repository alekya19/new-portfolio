export const PORTFOLIO = {
  name: "Sai Alekya",
  role: "Senior Angular Developer • Java/Spring Boot",
  location: "USA",
  summary:
    "I build modern, scalable web apps with Angular, strong UI engineering, and clean API integrations.",

  links: {
    github: "https://github.com/alekya19",
    linkedin: "https://www.linkedin.com/in/sai-alekya/",
    email: "mailto:saialekyag@gmail.com",
    resumeUrl: "assets/SAI ALEKYA GONTINA _resume_5_29.docx"
  },

  highlights: [
    "6+ years in Angular UI engineering",
    "Backend integration (Java/Spring Boot, REST)",
    "Performance + UX improvements",
  ],

  skills: [
    { group: "Frontend", items: ["Angular", "TypeScript", "RxJS", "Signals", "SCSS", "Micro-frontends", "Accessibility"] },
    { group: "Backend", items: ["Java", "Spring Boot", "REST APIs", "Auth (JWT/OAuth)", "SQL"] },
    { group: "Tools", items: ["Git", "CI/CD basics", "AWS basics (S3/EC2/Lambda)", "Agile/Scrum"] },
  ],

  experience: [
    {
      title: "Senior Angular Developer",
      company: "LTIMindtree / Client Projects",
      period: "2025 — 2026",
      points: [
        "Owned Angular feature delivery end-to-end: UI architecture, state management, reusable components, and API integration.",
        "Improved performance via lazy loading, bundle optimization, and rendering fixes for complex screens.",
        "Worked closely with backend teams to align contracts, error handling, and secure auth flows."
      ]
    },
    {
      title: "Angular Developer",
      company: "Mitchell Martin / Bank of America",
      period: "2023 — 2024",
      points: [
        "Built internal enterprise UI modules and dashboards with Angular and TypeScript.",
        "Integrated Spring Boot APIs, improved reliability with robust UI error states and logging.",
        "Collaborated across teams to deliver releases with stable UI and strong UX consistency."
      ]
    }
  ],

  projects: [
    {
      name: "Modern Portfolio (Angular + GSAP + Three)",
      description: "This portfolio with smooth scroll, scroll animations, and interactive hero background.",
      tech: ["Angular", "GSAP", "Lenis", "Three.js"],
      live: "https://sai-alekya.vercel.app/",
      repo: "https://github.com/YOUR_GITHUB/sai-portfolio"
    },
    // {
    //   name: "Analytics Dashboard",
    //   description: "Interactive dashboard with filters, KPIs, and trend views.",
    //   tech: ["Angular", "REST", "SQL", "Java/Spring Boot"],
    //   live: "",
    //   repo: ""
    // }
    {
  name: "Banking Loan Management System",
  description: "Production-style full-stack banking application designed with enterprise architecture principles, supporting loan lifecycle management, authentication and authorization, customer onboarding, document uploads, and analytics.",
  tech: [
    "Angular",
    "Spring Boot",
    "PostgreSQL",
    "JWT",
    "AWS S3",
    "Docker"
  ],
  // live: "",
  repo: "https://github.com/alekya19/banking-loan-management-system"
}
  ]
};
