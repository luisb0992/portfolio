<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: "a" | "b";
  }>(),
  { variant: "a" }
);
</script>

<template>
  <div
    class="section-decor pointer-events-none absolute inset-0 overflow-hidden"
    aria-hidden="true"
  >
    <div
      class="absolute inset-0"
      :class="variant === 'b' ? 'section-atmosphere-alt' : 'section-atmosphere'"
    ></div>
    <div class="section-grid absolute inset-0 opacity-40"></div>
    <div class="section-glow section-glow--a absolute -left-20 top-10 h-72 w-72 rounded-full"></div>
    <div class="section-glow section-glow--b absolute -right-16 bottom-0 h-80 w-80 rounded-full"></div>
  </div>
</template>
