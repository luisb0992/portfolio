export type ExperienceItem = {
  id: string;
  company: string;
  roleKey: string;
  periodKey: string;
  descriptionKey: string;
  current?: boolean;
  stack: string[];
};

export const experienceItems: ExperienceItem[] = [
  {
    id: "linktic",
    company: "LinkTIC",
    roleKey: "exp_linktic_role",
    periodKey: "exp_linktic_period",
    descriptionKey: "exp_linktic_desc",
    current: true,
    stack: ["Laravel", "PHP", "API REST", "MySQL"],
  },
  {
    id: "grupo-market",
    company: "Grupo Market",
    roleKey: "exp_market_role",
    periodKey: "exp_market_period",
    descriptionKey: "exp_market_desc",
    stack: ["Laravel", "Vue.js", "Fullstack", "Facturación"],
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
    id: "startup-community",
    company: "Startup Community",
    roleKey: "exp_startup_role",
    periodKey: "exp_startup_period",
    descriptionKey: "exp_startup_desc",
    stack: ["PHP", "Laravel", "Web"],
  },
  {
    id: "proyect-global",
    company: "Proyect Global",
    roleKey: "exp_global_role",
    periodKey: "exp_global_period",
    descriptionKey: "exp_global_desc",
    stack: ["Software", "Web", "PHP"],
  },
];
