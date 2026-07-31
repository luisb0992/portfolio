<script setup lang="ts">
import { ref } from "vue";
import { useScrollProgress } from "@/composables/useScrollProgress";

const bar = ref<HTMLElement | null>(null);
useScrollProgress(bar);
</script>

<template>
  <div class="scroll-progress" aria-hidden="true">
    <div ref="bar" class="scroll-progress__bar"></div>
  </div>
</template>
