<script setup lang="ts">
import { inject } from "vue";
import ArrowIcon from "@/components/ArrowIcon.vue";
import { lang } from "@/lang/config";
import { findProjectBySlug } from "@/utils/projects";
import { projectSlug } from "@/utils/slug";

const route = useRoute();
const router = useRouter();
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl as string;
const trans: any = inject("trans");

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
  <main id="main">
    <article class="ground">
      <div class="container-page pb-20 pt-8 md:pb-28 md:pt-12">
        <button
          type="button"
          class="hero-rise arrow-link mb-10 !text-muted hover:!text-strong md:mb-14"
          style="--i: 0"
          @click="backToProjects"
        >
          <ArrowIcon class="rotate-180" />
          {{ trans("backToProjects") }}
        </button>

        <header class="max-w-4xl">
          <h1
            class="text-[2.75rem] font-bold leading-[0.97] tracking-[-0.03em] sm:text-6xl lg:text-7xl"
          >
            <span class="hero-line" style="--i: 0">
              <span>{{ project.name }}</span>
            </span>
          </h1>
          <p
            class="hero-rise mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-xl"
            style="--i: 1"
          >
            {{ project.description }}
          </p>
          <div
            class="hero-rise mt-8 flex flex-col gap-3 sm:flex-row"
            style="--i: 2"
          >
            <a
              v-if="project.url"
              :href="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              {{ trans("visitarSitio") }}
              <ArrowIcon class="-rotate-45" />
            </a>
            <a
              v-if="project.repo && project.repo !== '#'"
              :href="project.repo"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-ghost"
            >
              {{ trans("visitarRepo") }}
            </a>
          </div>
        </header>

        <div
          class="project-vt hero-rise mt-12 overflow-hidden rounded-media border hairline bg-surface md:mt-16"
          style="--i: 3"
          :style="{ viewTransitionName: transitionName }"
        >
          <img
            :src="`/assets/img/projects/${project.image}`"
            :alt="project.name"
            class="aspect-[4/3] w-full object-cover md:aspect-[16/9]"
            width="1200"
            height="675"
            loading="eager"
            fetchpriority="high"
            decoding="async"
          />
        </div>

        <div class="ruled mt-14 md:mt-20">
          <div class="grid gap-x-12 gap-y-4 py-7 md:grid-cols-[13rem_minmax(0,1fr)] md:py-9">
            <h2 class="text-2xl font-bold tracking-[-0.02em]">{{ trans("ano") }}</h2>
            <p class="text-lg font-semibold tabular-nums text-strong">{{ project.year }}</p>
          </div>

          <div class="grid gap-x-12 gap-y-4 py-7 md:grid-cols-[13rem_minmax(0,1fr)] md:py-9">
            <h2 class="text-2xl font-bold tracking-[-0.02em]">{{ trans("stackLabel") }}</h2>
            <ul class="m-0 flex list-none flex-wrap gap-2 p-0">
              <li v-for="(tec, index) in project.tecnologies" :key="index" class="chip">
                {{ tec.category }}
              </li>
            </ul>
          </div>

          <div
            v-if="project.architecture"
            class="grid gap-x-12 gap-y-4 py-7 md:grid-cols-[13rem_minmax(0,1fr)] md:py-9"
          >
            <h2 class="text-2xl font-bold tracking-[-0.02em]">{{ trans("architecture") }}</h2>
            <p class="max-w-3xl text-lg leading-relaxed text-muted">
              {{ project.architecture }}
            </p>
          </div>

          <div
            v-if="project.contributions?.length || project.tags?.length"
            class="grid gap-x-12 gap-y-4 py-7 md:grid-cols-[13rem_minmax(0,1fr)] md:py-9"
          >
            <h2 class="text-2xl font-bold tracking-[-0.02em]">{{ trans("highlights") }}</h2>
            <ul
              v-if="project.contributions?.length"
              class="m-0 max-w-3xl list-disc space-y-3 pl-5 text-lg leading-relaxed text-muted marker:text-accent-ink"
            >
              <li v-for="item in project.contributions" :key="item">
                {{ item }}
              </li>
            </ul>
            <ul v-else class="m-0 flex list-none flex-wrap gap-2 p-0">
              <li v-for="tag in project.tags" :key="tag" class="chip">
                {{ tag }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </article>
  </main>
</template>
