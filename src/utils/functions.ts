/**
 * Herramientas o funciones adicionales de complemento
 *
 * @author Luis Barrios
 */

/**
 * Calcula los años disponibles desde un año inicial.
 */
export const yearsExperience = (init: string): number[] => {
  const dataYearsExperience: number[] = [];
  const initYear = new Date(init).getFullYear() + 1;
  const currentYear = new Date().getFullYear() + 1;
  const years = currentYear - initYear;

  let initY = initYear;
  for (let index = 0; index < years; index++) {
    dataYearsExperience.push(initY++);
  }

  return dataYearsExperience;
};

/**
 * Tecnologías del filtro de proyectos (valor → etiqueta).
 */
export const technologies: Record<string, string> = {
  laravel: "Laravel",
  express: "Express",
  wordpress: "Wordpress",
  vue: "Vue",
  angular: "Angular",
  react: "React",
  pwa: "PWA",
  php: "PHP",
  jquery: "JQuery",
  javascript: "Javascript",
  docker: "Docker",
  api: "API",
  aws: "AWS",
  cicd: "CI/CD",
};

/**
 * Alias para igualar variantes (Vue / Vuejs, etc.).
 */
const TECH_ALIASES: Record<string, string[]> = {
  vue: ["vue", "vuejs"],
  laravel: ["laravel"],
  express: ["express", "expressjs"],
  wordpress: ["wordpress"],
  angular: ["angular", "angularjs"],
  react: ["react", "reactjs"],
  pwa: ["pwa"],
  php: ["php"],
  jquery: ["jquery"],
  javascript: ["javascript", "js"],
  docker: ["docker"],
  api: ["api"],
  aws: ["aws", "amazonwebservices"],
  cicd: ["cicd", "ci", "cd"],
};

const normalizeTech = (value: string): string =>
  value.toLowerCase().replace(/[^a-z0-9]/g, "");

/**
 * Compara categoría de proyecto con el valor del select.
 */
export const matchesTechnology = (
  category: string,
  selected: string | number
): boolean => {
  if (selected === 0 || selected === "0") return true;

  const selectedKey = normalizeTech(String(selected));
  const categoryKey = normalizeTech(category);
  const aliases = TECH_ALIASES[selectedKey] ?? [selectedKey];

  return aliases.some(
    (alias) => categoryKey === alias || categoryKey.includes(alias)
  );
};
