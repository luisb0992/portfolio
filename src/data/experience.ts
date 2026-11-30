export type ExperienceItem = {
  id: string;
  company: string;
  roleKey: string;
  periodKey: string;
  descriptionKey: string;
  current?: boolean;
  stack: string[];
};

/** Orden cronológico inverso según LinkedIn (luisandev). */
export const experienceItems: ExperienceItem[] = [
  {
    id: "luppro",
    company: "Luppro",
    roleKey: "exp_luppro_role",
    periodKey: "exp_luppro_period",
    descriptionKey: "exp_luppro_desc",
    current: true,
    stack: ["Laravel", "React", "AWS", "WebSockets"],
  },
  {
    id: "linktic",
    company: "LinkTIC",
    roleKey: "exp_linktic_role",
    periodKey: "exp_linktic_period",
    descriptionKey: "exp_linktic_desc",
    stack: ["Laravel", "Docker", "CI/CD", "AWS"],
  },
  {
    id: "startup-community",
    company: "Startup Community",
    roleKey: "exp_startup_role",
    periodKey: "exp_startup_period",
    descriptionKey: "exp_startup_desc",
    stack: ["PHP", "Laravel", "Vue.js", "Web"],
  },
  {
    id: "grupo-market",
    company: "Grupo Market",
    roleKey: "exp_market_role",
    periodKey: "exp_market_period",
    descriptionKey: "exp_market_desc",
    stack: ["Laravel", "Vue.js", "MySQL", "Facturación"],
  },
  {
    id: "proyect-global",
    company: "Proyect Global",
    roleKey: "exp_global_role",
    periodKey: "exp_global_period",
    descriptionKey: "exp_global_desc",
    stack: ["Laravel", "PHP", "HR", "Web"],
  },
  {
    id: "gestoy",
    company: "GESTOY",
    roleKey: "exp_gestoy_role",
    periodKey: "exp_gestoy_period",
    descriptionKey: "exp_gestoy_desc",
    stack: ["Laravel", "Vue.js", "Fullstack"],
  },
  {
    id: "kimberly-clark",
    company: "Kimberly-Clark",
    roleKey: "exp_kc_role",
    periodKey: "exp_kc_period",
    descriptionKey: "exp_kc_desc",
    stack: ["Laravel", "Liderazgo", "Seguridad", "Plantas"],
  },
];
