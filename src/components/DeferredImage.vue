<script setup lang="ts">
/**
 * Imagen con carga nativa diferida (loading="lazy").
 * El fondo (surface-hi) actúa de placeholder; el tamaño reservado evita CLS.
 */
withDefaults(
  defineProps<{
    src: string;
    alt: string;
    width?: number;
    height?: number;
    /** Carga inmediata (primera card / LCP cercano) */
    eager?: boolean;
  }>(),
  {
    width: 640,
    height: 400,
    eager: false,
  }
);
</script>

<template>
  <div class="lazy-image">
    <img
      :src="src"
      :alt="alt"
      :width="width"
      :height="height"
      class="lazy-image__img"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : 'low'"
      decoding="async"
    />
  </div>
</template>
