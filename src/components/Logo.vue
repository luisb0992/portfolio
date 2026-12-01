<template>
  <img :src="src" alt="" :width="size" :height="size" :class="classes" />
</template>

<script setup lang="ts">
withDefaults(defineProps<{ classes?: string; src: string; size?: number }>(), {
  classes: "",
  size: 40,
});
</script>
