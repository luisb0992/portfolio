<script setup lang="ts">
import { inject, ref } from "vue";
import SectionDecor from "@/components/SectionDecor.vue";
import { lang } from "@/lang/config";
import { findProjectBySlug } from "@/utils/projects";
import { projectSlug } from "@/utils/slug";
import { useCaseEntrance } from "@/composables/useCaseEntrance";

const route = useRoute();
const router = useRouter();
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl as string;
const trans: any = inject("trans");
const caseRoot = ref<HTMLElement | null>(null);
useCaseEntrance(caseRoot);

const backToProjects = async () => {
  await router.push({ path: "/", hash: "#projects" });
};

const rawSlug = route.params.slug;
const slug = decodeURIComponent(
  String(Array.isArray(rawSlug) ? rawSlug[0] : rawSlug || "")
).trim();

const project =
  findProjectBySlug(slug, "es") ||
  findProjectBySlug(slug, "us") ||
  findProjectBySlug(slug, lang.lang);

if (!slug || !project) {
  throw createError({
    statusCode: 404,
    statusMessage: "Proyecto no encontrado",
  });
}

const transitionName = `project-${projectSlug(project.image)}`;
const pageUrl = `${siteUrl}/proyecto/${slug}`;
const pageImage = `${siteUrl}/assets/img/projects/${project.image}`;

useSeoMeta({
  title: `${project.name} — Luis Annunziato`,
  description: project.description,
  ogType: "article",
  ogTitle: `${project.name} — Luis Annunziato`,
  ogDescription: project.description,
  ogUrl: pageUrl,
  ogImage: pageImage,
  twitterCard: "summary_large_image",
  twitterTitle: `${project.name} — Luis Annunziato`,
  twitterDescription: project.description,
  twitterImage: pageImage,
});

useHead({
  link: [{ rel: "canonical", href: pageUrl }],
  script: [
    {
      key: "ld-project",
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.name,
        description: project.description,
        image: pageImage,
        dateCreated: `${project.year}-01-01`,
        url: pageUrl,
        author: {
          "@type": "Person",
          name: "Luis Annunziato",
          url: siteUrl,
        },
        keywords: [
          ...project.tecnologies.map((t) => t.category),
          ...(project.tags || []),
        ],
      }),
    },
  ],
});
</script>

<template>
  <main id="main" class="text-gray-200">
    <article ref="caseRoot" class="relative overflow-hidden">
      <SectionDecor variant="a" />
      <div class="relative container mx-auto px-6 py-16 md:py-24">
        <button
          type="button"
          data-case-back
          class="mb-10 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-logo-light-blue"
          @click="backToProjects"
        >
          ← {{ trans("backToProjects") }}
        </button>

        <div class="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <p
              data-case-year
              class="mb-3 text-sm font-semibold tracking-[0.3em] text-sky-300/90 uppercase"
            >
              {{ project.year }}
            </p>
            <h1
              data-case-title
              class="text-4xl font-bold tracking-tight text-white md:text-5xl"
            >
              {{ project.name }}
            </h1>
            <span
              class="mt-5 mb-1 block h-px w-16 bg-gradient-to-r from-sky-400 to-transparent"
            ></span>
            <p
              data-case-body
              class="mt-6 max-w-2xl text-lg leading-relaxed text-gray-400"
            >
              {{ project.description }}
            </p>

            <p
              v-if="project.architecture"
              data-case-body
              class="mt-5 max-w-2xl text-sm leading-relaxed text-gray-300"
            >
              <span class="font-semibold tracking-wide text-sky-300/90 uppercase">
                {{ trans("architecture") }}:
              </span>
              {{ project.architecture }}
            </p>

            <div class="mt-8 flex flex-wrap gap-2">
              <span
                v-for="(tec, index) in project.tecnologies"
                :key="index"
                data-case-chip
                class="rounded-md border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-gray-200"
              >
                {{ tec.category }}
              </span>
            </div>

            <div
              v-if="project.contributions?.length || project.tags?.length"
              data-case-body
              class="mt-8"
            >
              <h2
                class="mb-3 text-sm font-semibold tracking-[0.2em] text-gray-400 uppercase"
              >
                {{ trans("highlights") }}
              </h2>
              <ul
                v-if="project.contributions?.length"
                class="max-w-2xl list-disc space-y-2 pl-5 text-base leading-relaxed text-gray-300"
              >
                <li
                  v-for="item in project.contributions"
                  :key="item"
                >
                  {{ item }}
                </li>
              </ul>
              <ul v-else class="flex flex-wrap gap-2">
                <li
                  v-for="tag in project.tags"
                  :key="tag"
                  class="rounded-full bg-sky-600/15 px-3 py-1 text-sm text-sky-200"
                >
                  {{ tag }}
                </li>
              </ul>
            </div>

            <div
              data-case-actions
              class="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              <a
                v-if="project.url"
                :href="project.url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center rounded-md bg-sky-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-sky-500"
              >
                {{ trans("visitarSitio") }}
              </a>
              <a
                v-if="project.repo && project.repo !== '#'"
                :href="project.repo"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center rounded-md border border-gray-600 px-6 py-3 font-medium text-gray-100 transition-colors hover:border-sky-400"
              >
                {{ trans("visitarRepo") }}
              </a>
            </div>
          </div>

          <div
            class="project-vt overflow-hidden rounded-xl border border-white/10 bg-personal-dark-gray-blue-1"
            :style="{ viewTransitionName: transitionName }"
          >
            <img
              :src="`/assets/img/projects/${project.image}`"
              :alt="project.name"
              class="aspect-[4/3] w-full object-cover"
              width="800"
              height="600"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </article>
  </main>
</template>
