<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

const props = withDefaults(
  defineProps<{
    src: string;
    alt: string;
    width?: number;
    height?: number;
    /** Carga inmediata (primeras cards / LCP cercano) */
    eager?: boolean;
    imgClass?: string;
  }>(),
  {
    width: 640,
    height: 400,
    eager: false,
    imgClass: "",
  }
);

const root = ref<HTMLElement | null>(null);
const inView = ref(props.eager);
const loaded = ref(false);
let observer: IntersectionObserver | undefined;

onMounted(() => {
  if (props.eager || !import.meta.client || !root.value) {
    inView.value = true;
    return;
  }

  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        inView.value = true;
        observer?.disconnect();
        observer = undefined;
      }
    },
    {
      root: null,
      rootMargin: "280px 0px",
      threshold: 0.01,
    }
  );

  observer.observe(root.value);
});

onBeforeUnmount(() => {
  observer?.disconnect();
});

const onLoad = () => {
  loaded.value = true;
};
</script>

<template>
  <div
    ref="root"
    class="lazy-image"
    :class="{ 'is-loaded': loaded, 'is-pending': inView && !loaded }"
  >
    <div class="lazy-image__shine" aria-hidden="true"></div>

    <img
      v-if="inView"
      :src="src"
      :alt="alt"
      :width="width"
      :height="height"
      :class="['lazy-image__img', imgClass, { 'is-visible': loaded }]"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : 'low'"
      decoding="async"
      @load="onLoad"
    />
  </div>
</template>
