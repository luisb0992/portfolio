<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string;
    subtitle?: string;
    /** split: título a la izquierda y bajada a la derecha. stack: bajada bajo el título. */
    variant?: "split" | "stack";
  }>(),
  { variant: "split" }
);
</script>

<template>
  <header
    v-reveal
    :class="
      variant === 'split'
        ? 'section-head'
        : 'section-head section-head--stack'
    "
  >
    <h2 class="section-title">{{ title }}</h2>
    <p v-if="subtitle" class="section-lead">{{ subtitle }}</p>
  </header>
</template>
