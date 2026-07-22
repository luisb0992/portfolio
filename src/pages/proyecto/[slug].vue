<script setup lang="ts">
import { computed, inject, onMounted } from "vue";
import Header from "@/components/Header.vue";
import Footer from "@/components/Footer.vue";
import SectionDecor from "@/components/SectionDecor.vue";
import { lang } from "@/lang/config";
import { findProjectBySlug } from "@/utils/projects";
import { projectSlug } from "@/utils/slug";

const route = useRoute();
const router = useRouter();
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl as string;
const trans: any = inject("trans");

const slug = computed(() =>
  decodeURIComponent(String(route.params.slug || ""))
);

const project = computed(() => findProjectBySlug(slug.value, lang.lang));

const transitionName = computed(() =>
  project.value ? `project-${projectSlug(project.value.image)}` : "project"
);

const pageUrl = computed(() => `${siteUrl}/proyecto/${slug.value}`);
const pageImage = computed(() =>
  project.value
    ? `${siteUrl}/assets/img/projects/${project.value.image}`
    : `${siteUrl}/assets/img/isotipo-luisandev.webp`
);

useSeoMeta({
  title: () =>
    project.value
      ? `${project.value.name} — Luis Annunziato`
      : "Proyecto — Luis Annunziato",
  description: () =>
    project.value?.description ||
    "Caso de estudio del portafolio de Luis Annunziato.",
  ogType: "article",
  ogTitle: () =>
    project.value
      ? `${project.value.name} — Luis Annunziato`
      : "Proyecto — Luis Annunziato",
  ogDescription: () =>
    project.value?.description ||
    "Caso de estudio del portafolio de Luis Annunziato.",
  ogUrl: pageUrl,
  ogImage: pageImage,
  twitterCard: "summary_large_image",
  twitterTitle: () =>
    project.value
      ? `${project.value.name} — Luis Annunziato`
      : "Proyecto — Luis Annunziato",
  twitterDescription: () =>
    project.value?.description ||
    "Caso de estudio del portafolio de Luis Annunziato.",
  twitterImage: pageImage,
});

useHead(() => ({
  link: [{ rel: "canonical", href: pageUrl.value }],
  script: project.value
    ? [
        {
          key: "ld-project",
          type: "application/ld+json",
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: project.value.name,
            description: project.value.description,
            image: pageImage.value,
            dateCreated: project.value.year,
            url: pageUrl.value,
            author: {
              "@type": "Person",
              name: "Luis Annunziato",
              url: siteUrl,
            },
            keywords: [
              ...project.value.tecnologies.map((t) => t.category),
              ...(project.value.tags || []),
            ].join(", "),
          }),
        },
      ]
    : [],
}));

onMounted(() => {
  if (!project.value) {
    router.replace({ path: "/", hash: "#projects" });
  }
});
</script>

<template>
  <div class="page-shell min-h-screen bg-personal-dark-blue-1 text-gray-200">
    <Header />
    <main v-if="project">
      <article class="relative overflow-hidden">
        <SectionDecor variant="a" />
        <div class="relative container mx-auto px-6 py-16 md:py-24">
          <NuxtLink
            :to="{ path: '/', hash: '#projects' }"
            class="mb-10 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-sky-300"
          >
            ← {{ trans("backToProjects") }}
          </NuxtLink>

          <div class="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <p
                class="mb-3 text-sm font-semibold tracking-[0.3em] text-sky-300/90 uppercase"
              >
                {{ project.year }}
              </p>
              <h1 class="text-4xl font-bold tracking-tight text-white md:text-5xl">
                {{ project.name }}
              </h1>
              <span
                class="mt-5 mb-1 block h-px w-16 bg-gradient-to-r from-sky-400 to-transparent"
              ></span>
              <p class="mt-6 max-w-2xl text-lg leading-relaxed text-gray-400">
                {{ project.description }}
              </p>

              <div class="mt-8 flex flex-wrap gap-2">
                <span
                  v-for="(tec, index) in project.tecnologies"
                  :key="index"
                  class="rounded-md border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-gray-200"
                >
                  {{ tec.category }}
                </span>
              </div>

              <div v-if="project.tags?.length" class="mt-8">
                <h2
                  class="mb-3 text-sm font-semibold tracking-[0.2em] text-gray-400 uppercase"
                >
                  {{ trans("highlights") }}
                </h2>
                <ul class="flex flex-wrap gap-2">
                  <li
                    v-for="tag in project.tags"
                    :key="tag"
                    class="rounded-full bg-sky-600/15 px-3 py-1 text-sm text-sky-200"
                  >
                    {{ tag }}
                  </li>
                </ul>
              </div>

              <div class="mt-10 flex flex-col gap-3 sm:flex-row">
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
              class="overflow-hidden rounded-xl border border-white/10 bg-personal-dark-gray-blue-1"
            >
              <img
                :src="`/assets/img/projects/${project.image}`"
                :alt="project.name"
                class="aspect-[4/3] w-full object-cover"
                width="800"
                height="600"
                loading="eager"
                decoding="async"
                :style="{ viewTransitionName: transitionName }"
              />
            </div>
          </div>
        </div>
      </article>
    </main>
    <Footer />
  </div>
</template>
