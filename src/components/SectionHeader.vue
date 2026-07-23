<script setup lang="ts">
defineProps<{
  eyebrow: string;
  title: string;
  subtitle?: string;
}>();
</script>

<template>
  <div class="section-header mb-12 flex w-full flex-col items-center text-center">
    <p class="section-eyebrow mb-2 text-sm font-semibold tracking-[0.3em] text-sky-300/90 uppercase">
      {{ eyebrow }}
    </p>
    <h2 class="section-title text-heading text-4xl font-bold tracking-tight md:text-5xl">
      {{ title }}
    </h2>
    <span
      class="section-line mt-5 h-px w-16 bg-gradient-to-r from-transparent via-sky-400 to-transparent"
    ></span>
    <p
      v-if="subtitle"
      class="section-subtitle mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-400"
    >
      {{ subtitle }}
    </p>
  </div>
</template>
