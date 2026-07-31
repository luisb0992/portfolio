<script setup lang="ts">
import { inject, ref } from "vue";
import { useSectionShowcase } from "@/composables/useSectionShowcase";
import { useSkillsScrollStory } from "@/composables/useSkillsScrollStory";
import SectionDecor from "@/components/SectionDecor.vue";
import SectionHeader from "@/components/SectionHeader.vue";

const trans: any = inject("trans");
const sectionRoot = ref<HTMLElement | null>(null);
const cardsRoot = ref<HTMLElement | null>(null);

useSectionShowcase(sectionRoot, { variant: "fade" });
useSkillsScrollStory(cardsRoot);

const skillGroups = [
  {
    titleKey: "frontend",
    icon: "fa-solid fa-code",
    items: [
      "html",
      "css",
      "javascript",
      "typescript",
      "sass",
      "npm",
      "webpack",
      "vite",
      "vuejs",
      "reactjs",
      "angularjs",
      "tailwind",
      "pwa",
    ],
  },
  {
    titleKey: "backend",
    icon: "fa-solid fa-cube",
    items: [
      "php",
      "nodejs",
      "api",
      "rest",
      "laravel",
      "express",
      "stripe",
      "paypal",
      "caching",
      "ssr",
      "https",
      "ssl",
      "cors",
    ],
  },
  {
    titleKey: "database",
    icon: "fa-solid fa-database",
    items: [
      "mysql",
      "mariadb",
      "postgresql",
      "mssql",
      "mongodb",
      "firebase",
      "indexdb",
      "orm",
      "transaction",
      "db_normalization",
      "authentication",
    ],
  },
  {
    titleKey: "tools",
    icon: "fa-solid fa-screwdriver-wrench",
    items: [
      "github",
      "gitlab",
      "bitbucket",
      "git",
      "docker",
      "devops",
      "aws",
      "scrum",
      "agile",
      "techLead",
      "unittest",
      "solid",
      "websocket",
      "apache",
      "jest",
      "cypress",
      "electron",
    ],
  },
];
</script>

<template>
  <section
    id="skills"
    ref="sectionRoot"
    class="site-section relative overflow-hidden"
  >
    <SectionDecor variant="b" />

    <div class="relative container mx-auto px-5 pb-24 pt-8">
      <SectionHeader
        :eyebrow="trans('stackLabel')"
        :title="trans('skills')"
        :subtitle="trans('skillsLead')"
      />

      <div ref="cardsRoot" class="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        <article
          v-for="group in skillGroups"
          :key="group.titleKey"
          data-stagger
          class="skill-card flex h-full flex-col rounded-xl border border-white/10 bg-personal-dark-gray-blue-1/80 p-7 backdrop-blur-[2px] transition duration-300 hover:-translate-y-1.5 hover:border-sky-500/40"
        >
          <div class="mb-5 flex items-center gap-3">
            <div
              class="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-sky-400/20 bg-sky-600/20 text-sky-300"
            >
              <font-awesome-icon :icon="group.icon" />
            </div>
            <h3 class="text-lg font-semibold text-white">
              {{ trans(group.titleKey) }}
            </h3>
          </div>

          <ul class="m-0 flex list-none flex-col items-start gap-3 p-0 text-sm text-gray-300">
            <li
              v-for="item in group.items"
              :key="item"
              class="inline-flex items-center gap-2"
            >
              <span
                class="h-1.5 w-1.5 rounded-full bg-sky-400"
                aria-hidden="true"
              ></span>
              <span>{{ trans(item) }}</span>
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
