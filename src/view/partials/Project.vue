<script setup lang="ts">
import { inject, ref, watch } from "vue";
import useProject from "@/view/composables/useProject";
import { useStaggerReveal } from "@/composables/useGsap";
import { useSectionShowcase } from "@/composables/useSectionShowcase";
import { projectSlug } from "@/utils/slug";
import SectionDecor from "@/components/SectionDecor.vue";
import SectionHeader from "@/components/SectionHeader.vue";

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
const sectionRoot = ref<HTMLElement | null>(null);
const gridRoot = ref<HTMLElement | null>(null);

useSectionShowcase(sectionRoot);
const { refresh } = useStaggerReveal(gridRoot, "[data-stagger]");

watch(proyectsOrdered, () => {
  refresh();
});
</script>

<template>
  <section
    id="projects"
    ref="sectionRoot"
    class="relative overflow-hidden bg-personal-dark-blue-1 text-gray-200"
  >
    <SectionDecor variant="a" />

    <div class="relative container mx-auto px-5 py-24">
      <SectionHeader
        :eyebrow="trans('allProjects')"
        :title="trans('projects')"
      />

      <div class="mb-10" data-reveal>
        <div class="flex flex-row flex-wrap items-center justify-center gap-2">
          <select
            v-model="tecSelected"
            class="filter-select"
            aria-label="Technologies"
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
          <select
            v-model="yearSelected"
            class="filter-select"
            aria-label="Year"
            @change="filterForYear()"
          >
            <option value="0">{{ trans("ano") }}</option>
            <option v-for="year in years" :key="year" :value="year">
              {{ year }}
            </option>
          </select>
        </div>
      </div>

      <div
        ref="gridRoot"
        class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
      >
        <article
          v-for="(proyect, index) in proyectsOrdered"
          :key="proyect.name + '-' + index"
          data-stagger
          class="project-card group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-personal-dark-gray-blue-1/80 backdrop-blur-[2px] transition duration-300 hover:-translate-y-1.5 hover:border-sky-500/40 motion-reduce:transform-none"
        >
          <router-link
            :to="{
              name: 'project',
              params: { slug: projectSlug(proyect.image, proyect.year) },
            }"
            class="relative block overflow-hidden"
          >
            <img
              class="h-48 w-full object-cover object-center transition duration-500 group-hover:scale-[1.04]"
              :src="`/assets/img/projects/${proyect.image}`"
              :alt="proyect.name"
              width="480"
              height="192"
              loading="lazy"
              decoding="async"
              :style="{
                viewTransitionName: `project-${projectSlug(proyect.image)}`,
              }"
            />
            <div
              class="pointer-events-none absolute inset-0 bg-gradient-to-t from-personal-dark-blue-1/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            ></div>
          </router-link>

          <div class="flex flex-1 flex-col p-5">
            <div class="mb-3 flex items-baseline justify-between gap-3">
              <h3 class="text-xl font-semibold text-white">
                <router-link
                  :to="{
                    name: 'project',
                    params: { slug: projectSlug(proyect.image, proyect.year) },
                  }"
                  class="transition-colors hover:text-sky-300"
                >
                  {{ proyect.name }}
                </router-link>
              </h3>
              <span class="text-sm tracking-wide text-sky-300/80">{{ proyect.year }}</span>
            </div>

            <p class="mb-4 line-clamp-3 flex-1 text-base leading-relaxed text-gray-400">
              {{ proyect.description }}
            </p>

            <div class="mb-5 flex flex-wrap gap-2">
              <span
                v-for="(tec, index2) in proyect.tecnologies.slice(0, 4)"
                :key="index2"
                class="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-200"
              >
                {{ tec.category }}
              </span>
            </div>

            <div
              class="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm font-semibold"
            >
              <router-link
                :to="{
                  name: 'project',
                  params: { slug: projectSlug(proyect.image, proyect.year) },
                }"
                class="text-sky-300 transition-colors hover:text-sky-200"
              >
                {{ trans("viewCase") }}
              </router-link>
              <a
                v-if="proyect.url"
                :href="proyect.url"
                target="_blank"
                rel="noopener noreferrer"
                class="text-gray-300 transition-colors hover:text-white"
              >
                {{ trans("visitarSitio") }}
              </a>
            </div>
          </div>
        </article>
      </div>

      <div v-if="isThereFilter" class="flex items-center justify-center py-10" data-reveal>
        <button
          type="button"
          class="rounded-md bg-sky-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-sky-500"
          @click="showMoreOrLessProjects()"
        >
          <span v-if="showMoreProjects">{{ trans("showMore") }}</span>
          <span v-else>{{ trans("showLess") }}</span>
        </button>
      </div>
    </div>
  </section>
</template>
