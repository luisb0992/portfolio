<script setup lang="ts">
import { inject, ref } from "vue";
import { useSectionShowcase } from "@/composables/useSectionShowcase";
import { useExperienceScrollStory } from "@/composables/useExperienceScrollStory";
import SectionDecor from "@/components/SectionDecor.vue";
import SectionHeader from "@/components/SectionHeader.vue";
import { experienceItems } from "@/data/experience";

const trans: any = inject("trans");
const sectionRoot = ref<HTMLElement | null>(null);
const listRoot = ref<HTMLElement | null>(null);

useSectionShowcase(sectionRoot, { variant: "draw" });
useExperienceScrollStory(listRoot);
</script>

<template>
  <section
    id="experience"
    ref="sectionRoot"
    class="site-section relative overflow-hidden text-gray-200"
  >
    <SectionDecor variant="b" />

    <div class="relative container mx-auto px-5 py-24">
      <SectionHeader
        :eyebrow="trans('careerPath')"
        :title="trans('experience')"
        :subtitle="trans('experienceLead')"
      />

      <div ref="listRoot" class="relative mx-auto max-w-3xl">
        <div
          data-rail-line
          class="experience-rail pointer-events-none absolute bottom-0 left-[11px] top-2 w-px bg-gradient-to-b from-sky-400/70 via-sky-400/25 to-transparent md:left-[15px]"
          aria-hidden="true"
        ></div>

        <ol class="m-0 flex list-none flex-col gap-8 p-0">
          <li
            v-for="item in experienceItems"
            :key="item.id"
            data-stagger
            class="relative pl-10 md:pl-12"
          >
            <span
              class="absolute left-0 top-2 flex h-6 w-6 items-center justify-center rounded-full border border-sky-400/40 bg-personal-dark-blue-1 md:h-8 md:w-8"
              aria-hidden="true"
            >
              <span
                class="h-2 w-2 rounded-full"
                :class="item.current ? 'bg-sky-400' : 'bg-gray-500'"
              ></span>
            </span>

            <article
              class="rounded-xl border border-white/10 bg-personal-dark-gray-blue-1/80 p-5 backdrop-blur-[2px] transition duration-300 hover:border-sky-500/40 md:p-6"
            >
              <div class="mb-3 flex flex-wrap items-center gap-2">
                <p class="text-sm font-semibold tracking-[0.2em] text-sky-300/90 uppercase">
                  {{ trans(item.periodKey) }}
                </p>
                <span
                  v-if="item.current"
                  class="rounded-full bg-sky-600/20 px-2.5 py-0.5 text-xs font-semibold text-sky-200"
                >
                  {{ trans("currentRole") }}
                </span>
              </div>

              <h3 class="text-xl font-semibold text-white">
                {{ trans(item.roleKey) }}
              </h3>
              <p class="mt-1 text-base text-gray-300">{{ item.company }}</p>
              <p class="mt-3 text-base leading-relaxed text-gray-400">
                {{ trans(item.descriptionKey) }}
              </p>

              <div class="mt-4 flex flex-wrap gap-2">
                <span
                  v-for="tech in item.stack"
                  :key="tech"
                  class="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-200"
                >
                  {{ tech }}
                </span>
              </div>
            </article>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
