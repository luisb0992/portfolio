<script setup lang="ts">
import { inject } from "vue";
import SectionHeader from "@/components/SectionHeader.vue";
import { skillGroups } from "@/data/skills";

const trans: any = inject("trans");
</script>

<template>
  <section id="skills" class="section-pad">
    <div class="container-page">
      <SectionHeader
        variant="stack"
        :title="trans('skills')"
        :subtitle="trans('skillsLead')"
      />

      <div class="ruled">
        <div
          v-for="group in skillGroups"
          :key="group.titleKey"
          v-reveal.fade
          class="grid gap-x-12 gap-y-5 py-8 md:grid-cols-[13rem_minmax(0,1fr)] md:py-11"
        >
          <h3 class="text-xl font-bold tracking-[-0.01em] text-muted md:pt-3">
            {{ trans(group.titleKey) }}
          </h3>
          <div>
            <ul
              class="m-0 flex list-none flex-wrap gap-x-7 gap-y-1 p-0 text-[2.25rem] font-bold leading-[1.08] tracking-[-0.03em] text-strong md:text-6xl"
            >
              <li v-for="item in group.core" :key="item">
                {{ trans(item) }}
              </li>
            </ul>
            <p class="mt-5 max-w-3xl text-base leading-relaxed text-muted">
              {{ group.rest.map((item) => trans(item)).join(" · ") }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
