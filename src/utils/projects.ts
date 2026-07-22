import proyectos from "@/API/DB/ES/es.json";
import proyects from "@/API/DB/US/us.json";
import type { Project } from "@/Types/projects/project";
import { projectSlug } from "@/utils/slug";

export const getProjectsByLang = (language: string | boolean | undefined): Project[] => {
  const source =
    language === "us"
      ? (proyects.us.projects as unknown as Project[])
      : (proyectos.es.proyectos as unknown as Project[]);

  return source.map((project) => ({
    ...project,
    tecnologies: project.tecnologies.map((tech) => ({ ...tech })),
    tags: project.tags ? [...project.tags] : [],
  }));
};

export const findProjectBySlug = (
  slug: string,
  language: string | boolean | undefined
): Project | undefined => {
  const normalized = decodeURIComponent(slug).trim();
  if (!normalized) return undefined;

  const projects = getProjectsByLang(language);
  return (
    projects.find(
      (project) => projectSlug(project.image, project.year) === normalized
    ) ||
    projects.find(
      (project) => projectSlug(project.image) === normalized
    )
  );
};
