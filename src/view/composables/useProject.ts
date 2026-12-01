import { watch, ref, computed, type Ref, type ComputedRef } from "vue";
import { lang } from "@/lang/config";
import {
  technologies,
  yearsExperience,
  matchesTechnology,
} from "@/utils/functions";
import { getProjectsByLang } from "@/utils/projects";
import type { Project } from "@/Types/projects/project";

/** 3 casos destacados + 8 filas de índice; "Mostrar más" revela el resto. */
const PROJECT_LIMIT = 11;

const sortByYearDesc = (projects: Project[]): Project[] =>
  [...projects].sort(
    (a, b) => parseInt(b.year, 10) - parseInt(a.year, 10)
  );

export default function useProject() {
  const years: number[] = yearsExperience("2016");
  const showMoreProjects: Ref<boolean> = ref(false);
  const tecSelected: Ref<number | string> = ref(0);
  const yearSelected: Ref<number | string> = ref(0);

  const isThereFilter: ComputedRef<boolean> = computed(
    () => tecSelected.value == 0 && yearSelected.value == 0
  );

  const getOriginalProjects = (): Project[] =>
    sortByYearDesc(getProjectsByLang(lang.lang));

  const applyFilters = (limit = false): Project[] => {
    let projects = getOriginalProjects();

    if (tecSelected.value != 0) {
      projects = projects.filter((project) =>
        project.tecnologies.some((tech) =>
          matchesTechnology(tech.category, tecSelected.value)
        )
      );
    }

    if (yearSelected.value != 0) {
      const year = Number(yearSelected.value);
      projects = projects.filter(
        (project) => parseInt(project.year, 10) === year
      );
    }

    if (limit && tecSelected.value == 0 && yearSelected.value == 0 && projects.length > PROJECT_LIMIT) {
      showMoreProjects.value = true;
      return projects.slice(0, PROJECT_LIMIT);
    }

    if (!limit) {
      showMoreProjects.value = false;
    }

    return projects;
  };

  // Carga síncrona para SSR/prerender (antes solo en onMounted = grid vacío)
  const proyectsOrdered: Ref<Project[]> = ref(applyFilters(true));

  const loadProyects = (): void => {
    proyectsOrdered.value = applyFilters(true);
  };

  const filterForTechnologie = (): void => {
    proyectsOrdered.value = applyFilters(isThereFilter.value);
  };

  const filterForYear = (): void => {
    proyectsOrdered.value = applyFilters(isThereFilter.value);
  };

  const showMoreOrLessProjects = (): void => {
    if (showMoreProjects.value) {
      proyectsOrdered.value = applyFilters(false);
      return;
    }

    proyectsOrdered.value = applyFilters(true);
  };

  watch(
    () => lang.lang,
    () => {
      loadProyects();
    }
  );

  return {
    proyectsOrdered,
    years,
    technologies,
    tecSelected,
    yearSelected,
    filterForTechnologie,
    filterForYear,
    showMoreProjects,
    showMoreOrLessProjects,
    isThereFilter,
  };
}
