<script setup lang="ts">
import { inject, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import useProject from "@/view/composables/useProject";
import { useSectionShowcase } from "@/composables/useSectionShowcase";
import { useProjectMediaMotion } from "@/composables/useProjectMediaMotion";
import { useProjectScrollStory } from "@/composables/useProjectScrollStory";
import { projectSlug } from "@/utils/slug";
import SectionDecor from "@/components/SectionDecor.vue";
import SectionHeader from "@/components/SectionHeader.vue";
import DeferredImage from "@/components/DeferredImage.vue";

const {
  tecSelected,
  technologies,
  yearSelected,
  years,
  proyectsOrdered,
  isThereFilter,
  showMoreProjects,
  filterForTechnologie,
  filterForYear,
  showMoreOrLessProjects,
} = useProject();

const trans: any = inject("trans");
const route = useRoute();
const router = useRouter();
const sectionRoot = ref<HTMLElement | null>(null);
const gridRoot = ref<HTMLElement | null>(null);

useSectionShowcase(sectionRoot, { variant: "mask" });
useProjectScrollStory(gridRoot, proyectsOrdered);
useProjectMediaMotion(gridRoot, proyectsOrdered);

const slugOf = (image: string, year: string) => projectSlug(image, year);

/** Deja #projects en el historial para que "atrás" vuelva a la sección */
const openProject = async (slug: string) => {
  if (
    import.meta.client &&
    route.path === "/" &&
    route.hash !== "#projects"
  ) {
    window.history.replaceState(window.history.state, "", "/#projects");
  }
  await router.push(`/proyecto/${slug}`);
};

const padIndex = (index: number) => String(index + 1).padStart(2, "0");
</script>

<template>
  <section
    id="projects"
    ref="sectionRoot"
    class="site-section relative overflow-hidden text-gray-200"
  >
    <SectionDecor variant="a" />

    <div class="relative mx-auto max-w-6xl px-5 py-24 md:px-8">
      <SectionHeader
        :eyebrow="trans('selectedWork')"
        :title="trans('projects')"
        :subtitle="trans('projectsLead')"
      />

      <div class="projects-toolbar mb-12" data-reveal>
        <div class="projects-toolbar__filters">
          <label class="projects-toolbar__field">
            <span class="sr-only">{{ trans("technologies") }}</span>
            <select
              v-model="tecSelected"
              class="filter-select projects-toolbar__select"
              @change="filterForTechnologie()"
            >
              <option value="0">{{ trans("technologies") }}</option>
              <option
                v-for="(label, key) in technologies"
                :key="key"
                :value="key"
              >
                {{ label }}
              </option>
            </select>
          </label>
          <label class="projects-toolbar__field">
            <span class="sr-only">{{ trans("ano") }}</span>
            <select
              v-model="yearSelected"
              class="filter-select projects-toolbar__select"
              @change="filterForYear()"
            >
              <option value="0">{{ trans("ano") }}</option>
              <option v-for="year in years" :key="year" :value="year">
                {{ year }}
              </option>
            </select>
          </label>
        </div>
      </div>

      <div ref="gridRoot" class="projects-list">
        <article
          v-for="(proyect, index) in proyectsOrdered"
          :key="proyect.name + '-' + proyect.year + '-' + index"
          data-stagger
          class="project-item group"
        >
          <NuxtLink
            :to="`/proyecto/${slugOf(proyect.image, proyect.year)}`"
            class="project-item__media project-vt"
            :style="{
              viewTransitionName: `project-${projectSlug(proyect.image)}`,
            }"
            @click.prevent="openProject(slugOf(proyect.image, proyect.year))"
          >
            <DeferredImage
              :src="`/assets/img/projects/${proyect.image}`"
              :alt="proyect.name"
              :width="720"
              :height="450"
              :eager="index < 2"
              img-class="project-item__img"
            />
            <span class="project-item__index" aria-hidden="true">
              {{ padIndex(index) }}
            </span>
          </NuxtLink>

          <div class="project-item__body">
            <div class="project-item__meta">
              <span class="project-item__year">{{ proyect.year }}</span>
              <span class="project-item__dot" aria-hidden="true"></span>
              <span class="project-item__stack">
                {{
                  proyect.tecnologies
                    .slice(0, 3)
                    .map((t) => t.category)
                    .join(" · ")
                }}
              </span>
            </div>

            <h3 class="project-item__title">
              <NuxtLink
                :to="`/proyecto/${slugOf(proyect.image, proyect.year)}`"
                @click.prevent="openProject(slugOf(proyect.image, proyect.year))"
              >
                {{ proyect.name }}
              </NuxtLink>
            </h3>

            <p class="project-item__desc">
              {{ proyect.description }}
            </p>

            <div class="project-item__actions">
              <NuxtLink
                :to="`/proyecto/${slugOf(proyect.image, proyect.year)}`"
                class="project-item__link"
                @click.prevent="openProject(slugOf(proyect.image, proyect.year))"
              >
                {{ trans("viewCase") }}
                <span aria-hidden="true">→</span>
              </NuxtLink>
              <a
                v-if="proyect.url"
                :href="proyect.url"
                target="_blank"
                rel="noopener noreferrer"
                class="project-item__link project-item__link--muted"
              >
                {{ trans("visitarSitio") }}
              </a>
            </div>
          </div>
        </article>
      </div>

      <div
        v-if="isThereFilter"
        class="mt-14 flex items-center justify-center"
        data-reveal
      >
        <button
          type="button"
          class="projects-more"
          @click="showMoreOrLessProjects()"
        >
          <span v-if="showMoreProjects">{{ trans("showMore") }}</span>
          <span v-else>{{ trans("showLess") }}</span>
        </button>
      </div>
    </div>
  </section>
</template>
