<script setup lang="ts">
import { inject } from "vue";
import SectionHeader from "@/components/SectionHeader.vue";
import { experienceItems } from "@/data/experience";

const trans: any = inject("trans");
</script>

<template>
  <section id="experience" class="hairline section-pad border-y bg-raised">
    <div class="container-page">
      <SectionHeader
        :title="trans('experience')"
        :subtitle="trans('experienceLead')"
      />

      <ol class="ruled m-0 list-none p-0">
        <li
          v-for="(item, index) in experienceItems"
          :key="item.id"
          v-reveal="index"
          class="grid gap-x-12 gap-y-4 py-8 md:grid-cols-[13rem_minmax(0,1fr)] md:py-10"
        >
          <div class="flex flex-wrap items-start gap-x-3 gap-y-2 md:flex-col md:gap-2">
            <p class="text-[0.95rem] font-semibold tabular-nums text-muted">
              {{ trans(item.periodKey) }}
            </p>
            <span
              v-if="item.current"
              class="inline-flex items-center rounded-md bg-accent px-2 py-0.5 text-xs font-bold text-accent-on"
            >
              {{ trans("currentRole") }}
            </span>
          </div>

          <div class="max-w-3xl">
            <h3 class="text-2xl font-bold leading-tight tracking-[-0.02em] md:text-[1.75rem]">
              {{ trans(item.roleKey) }}
            </h3>
            <p class="mt-1.5 text-lg font-semibold text-accent-ink">{{ item.company }}</p>
            <p class="mt-4 text-base leading-relaxed text-muted">
              {{ trans(item.descriptionKey) }}
            </p>
            <ul class="m-0 mt-5 flex list-none flex-wrap gap-2 p-0">
              <li v-for="tech in item.stack" :key="tech" class="chip">
                {{ tech }}
              </li>
            </ul>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
