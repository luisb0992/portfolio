<script setup lang="ts">
import { computed, inject } from "vue";
import { coreSkillKeys, restSkillKeys } from "@/data/skills";

const trans: any = inject("trans");

const core = computed(() => coreSkillKeys.map((key) => trans(key)));
const rest = computed(() => restSkillKeys.map((key) => trans(key)));
const label = computed(() => [...core.value, ...rest.value].join(", "));
</script>

<template>
  <div class="skill-marquee" :aria-label="label">
    <p class="skill-marquee__label">{{ trans("stackLabel") }}</p>
    <div class="skill-marquee__rows">
      <div class="skill-marquee__viewport">
        <div class="skill-marquee__track is-forward">
          <ul class="skill-marquee__list is-core">
            <li v-for="item in core" :key="item">{{ item }}</li>
          </ul>
          <ul class="skill-marquee__list is-core" aria-hidden="true">
            <li v-for="item in core" :key="`c-${item}`">{{ item }}</li>
          </ul>
        </div>
      </div>
      <div class="skill-marquee__viewport">
        <div class="skill-marquee__track is-reverse">
          <ul class="skill-marquee__list">
            <li v-for="item in rest" :key="item">{{ item }}</li>
          </ul>
          <ul class="skill-marquee__list" aria-hidden="true">
            <li v-for="item in rest" :key="`r-${item}`">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
