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
    <div class="section-grid absolute inset-0 opacity-60"></div>
    <div class="section-glow section-glow--a absolute -left-20 top-10 h-72 w-72 rounded-full"></div>
    <div class="section-glow section-glow--b absolute -right-16 bottom-0 h-80 w-80 rounded-full"></div>
    <span class="section-orb section-orb--1 absolute left-[10%] top-[18%] h-2.5 w-2.5 rounded-full bg-sky-400/60"></span>
    <span class="section-orb section-orb--2 absolute right-[14%] top-[28%] h-2 w-2 rounded-full bg-indigo-300/50"></span>
    <span class="section-orb section-orb--3 absolute bottom-[20%] left-[18%] h-14 w-14 rounded-full border border-white/10"></span>
    <span class="section-orb section-orb--1 absolute right-[10%] bottom-[22%] h-20 w-20 rounded-full border border-sky-500/15"></span>
  </div>
</template>
