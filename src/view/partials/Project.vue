<script setup lang="ts">
import { computed, inject, reactive } from "vue";
import { useRoute, useRouter } from "vue-router";
import useProject from "@/view/composables/useProject";
import { projectSlug } from "@/utils/slug";
import SectionHeader from "@/components/SectionHeader.vue";
import DeferredImage from "@/components/DeferredImage.vue";
import ArrowIcon from "@/components/ArrowIcon.vue";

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

/** Casos destacados: solo sin filtros. El resto va al índice. */
const FEATURED = 3;
const featured = computed(() =>
  isThereFilter.value ? proyectsOrdered.value.slice(0, FEATURED) : []
);
const archive = computed(() =>
  isThereFilter.value ? proyectsOrdered.value.slice(FEATURED) : proyectsOrdered.value
);

const slugOf = (image: string, year: string) => projectSlug(image, year);
const stackOf = (tecnologies: { category: string }[], max = 3) =>
  tecnologies
    .slice(0, max)
    .map((t) => t.category)
    .join(" · ");

/** La vista previa del índice carga su imagen solo en el primer hover/foco. */
const peeked = reactive<Record<string, boolean>>({});
const peek = (key: string) => {
  peeked[key] = true;
};

/** Deja #projects en el historial para que "atrás" vuelva a la sección */
const openProject = async (slug: string) => {
  if (import.meta.client && route.path === "/" && route.hash !== "#projects") {
    window.history.replaceState(window.history.state, "", "/#projects");
  }
  await router.push(`/proyecto/${slug}`);
};
</script>

<template>
  <section id="projects" class="section-pad">
    <div class="container-page">
      <SectionHeader :title="trans('projects')" :subtitle="trans('projectsLead')" />

      <div v-reveal class="mb-10 flex flex-wrap items-center gap-3">
        <label>
          <span class="sr-only">{{ trans("technologies") }}</span>
          <select
            v-model="tecSelected"
            class="filter-select"
            @change="filterForTechnologie()"
          >
            <option value="0">{{ trans("technologies") }}</option>
            <option v-for="(label, key) in technologies" :key="key" :value="key">
              {{ label }}
            </option>
          </select>
        </label>
        <label>
          <span class="sr-only">{{ trans("ano") }}</span>
          <select
            v-model="yearSelected"
            class="filter-select"
            @change="filterForYear()"
          >
            <option value="0">{{ trans("ano") }}</option>
            <option v-for="year in years" :key="year" :value="year">
              {{ year }}
            </option>
          </select>
        </label>
        <p
          v-if="!isThereFilter"
          class="text-sm font-medium text-muted"
          aria-live="polite"
        >
          {{ proyectsOrdered.length }} {{ trans("results") }}
        </p>
      </div>

      <!-- Casos destacados -->
      <div v-if="featured.length" class="grid gap-x-8 gap-y-14 lg:grid-cols-12">
        <article
          v-for="(proyect, index) in featured"
          :key="proyect.name + '-' + proyect.year"
          v-reveal="index"
          class="case"
          :class="
            index === 0
              ? 'lg:col-span-12 lg:grid-cols-12 lg:items-center lg:gap-12'
              : 'lg:col-span-6'
          "
        >
          <NuxtLink
            :to="`/proyecto/${slugOf(proyect.image, proyect.year)}`"
            class="case__media project-vt"
            :class="index === 0 ? 'lg:col-span-7' : ''"
            :style="{ viewTransitionName: `project-${projectSlug(proyect.image)}` }"
            tabindex="-1"
            aria-hidden="true"
            @click.prevent="openProject(slugOf(proyect.image, proyect.year))"
          >
            <DeferredImage
              :src="`/assets/img/projects/${proyect.image}`"
              alt=""
              :width="720"
              :height="450"
              :eager="index === 0"
            />
          </NuxtLink>

          <div class="flex flex-col gap-3.5" :class="index === 0 ? 'lg:col-span-5' : ''">
            <p class="flex items-center gap-2 text-sm font-medium text-muted">
              <span class="font-semibold text-accent-ink tabular-nums">{{ proyect.year }}</span>
              <span aria-hidden="true">·</span>
              <span class="truncate">{{ stackOf(proyect.tecnologies) }}</span>
            </p>
            <h3
              class="case__title text-3xl font-bold leading-[1.05] tracking-[-0.03em] md:text-[2.5rem]"
              :class="index === 0 ? 'lg:text-5xl' : ''"
            >
              <NuxtLink
                :to="`/proyecto/${slugOf(proyect.image, proyect.year)}`"
                @click.prevent="openProject(slugOf(proyect.image, proyect.year))"
              >
                {{ proyect.name }}
              </NuxtLink>
            </h3>
            <p class="line-clamp-3 max-w-xl text-base leading-relaxed text-muted">
              {{ proyect.description }}
            </p>
            <div class="mt-1 flex flex-wrap items-center gap-x-6 gap-y-2">
              <span class="arrow-link">
                {{ trans("viewCase") }}
                <ArrowIcon />
              </span>
              <a
                v-if="proyect.url"
                :href="proyect.url"
                target="_blank"
                rel="noopener noreferrer"
                class="case__link text-sm font-semibold text-muted underline-offset-4 hover:text-strong hover:underline"
              >
                {{ trans("visitarSitio") }}
              </a>
            </div>
          </div>
        </article>
      </div>

      <!-- Índice -->
      <div v-if="archive.length" :class="featured.length ? 'mt-20 md:mt-28' : ''">
        <h3
          v-if="featured.length"
          v-reveal
          class="mb-4 text-2xl font-bold tracking-[-0.02em] md:text-3xl"
        >
          {{ trans("projectsArchive") }}
        </h3>
        <ul class="m-0 list-none border-t p-0 hairline">
          <li
            v-for="(proyect, index) in archive"
            :key="proyect.name + '-' + proyect.year + '-' + index"
            v-reveal
            class="index-row"
            @pointerenter="peek(proyect.name + proyect.year)"
            @focusin="peek(proyect.name + proyect.year)"
          >
            <span class="index-row__year tabular-nums">{{ proyect.year }}</span>
            <span class="min-w-0">
              <NuxtLink
                :to="`/proyecto/${slugOf(proyect.image, proyect.year)}`"
                class="index-row__name"
                @click.prevent="openProject(slugOf(proyect.image, proyect.year))"
              >
                {{ proyect.name }}
              </NuxtLink>
            </span>
            <span class="index-row__stack">{{ stackOf(proyect.tecnologies, 4) }}</span>
            <ArrowIcon class="index-row__arrow text-xl" />

            <span class="index-row__peek" aria-hidden="true">
              <img
                v-if="peeked[proyect.name + proyect.year]"
                :src="`/assets/img/projects/${proyect.image}`"
                alt=""
                width="360"
                height="225"
                decoding="async"
              />
            </span>
          </li>
        </ul>
      </div>

      <p
        v-if="!featured.length && !archive.length"
        class="py-16 text-center text-muted"
      >
        {{ trans("noResults") }}
      </p>

      <div v-if="isThereFilter" class="mt-12 flex justify-center">
        <button type="button" class="btn btn-ghost" @click="showMoreOrLessProjects()">
          <span v-if="showMoreProjects">{{ trans("showMore") }}</span>
          <span v-else>{{ trans("showLess") }}</span>
        </button>
      </div>
    </div>
  </section>
</template>
