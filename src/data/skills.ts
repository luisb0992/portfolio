/** Misma lista que la sección de habilidades y el marquee del hero. */
export const skillGroups = [
  {
    titleKey: "frontend",
    core: ["vuejs", "reactjs", "typescript", "tailwind"],
    rest: [
      "html",
      "css",
      "javascript",
      "sass",
      "npm",
      "webpack",
      "vite",
      "angularjs",
      "pwa",
    ],
  },
  {
    titleKey: "backend",
    core: ["laravel", "php", "nodejs", "rest"],
    rest: [
      "api",
      "express",
      "stripe",
      "paypal",
      "caching",
      "ssr",
      "https",
      "ssl",
      "cors",
    ],
  },
  {
    titleKey: "database",
    core: ["mysql", "postgresql", "mongodb"],
    rest: [
      "mariadb",
      "mssql",
      "firebase",
      "indexdb",
      "orm",
      "transaction",
      "db_normalization",
      "authentication",
    ],
  },
  {
    titleKey: "tools",
    core: ["aws", "docker", "devops", "techLead"],
    rest: [
      "github",
      "gitlab",
      "bitbucket",
      "git",
      "scrum",
      "agile",
      "unittest",
      "solid",
      "websocket",
      "apache",
      "jest",
      "cypress",
      "electron",
    ],
  },
] as const;

export const coreSkillKeys = skillGroups.flatMap((group) => [...group.core]);
export const restSkillKeys = skillGroups.flatMap((group) => [...group.rest]);
export const allSkillKeys = [...coreSkillKeys, ...restSkillKeys];
