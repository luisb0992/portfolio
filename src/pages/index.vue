<script setup lang="ts">
import { onMounted, nextTick } from "vue";
import Contact from "@/view/partials/Contact.vue";
import Experience from "@/view/partials/Experience.vue";
import Project from "@/view/partials/Project.vue";
import Skills from "@/view/partials/Skills.vue";
import Whoiam from "@/view/partials/Whoiam.vue";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToHashWhenReady } from "@/composables/useScrollToHash";

const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl as string;
const route = useRoute();
const { refresh: refreshSmoothScroll, scrollTo } = useSmoothScroll();

const ogImage = `${siteUrl}/assets/img/og-cover.webp`;

useSeoMeta({
  title: "Luis Annunziato — Full Stack Developer",
  description:
    "Portafolio de Luis Annunziato — Ingeniero en Informática y Full Stack Developer. Proyectos web, CRM, eCommerce, eLearning y más.",
  ogUrl: siteUrl,
  ogTitle: "Luis Annunziato — Full Stack Developer",
  ogImage,
  twitterCard: "summary_large_image",
  twitterImage: ogImage,
});

useHead({
  link: [{ rel: "canonical", href: siteUrl }],
});

onMounted(async () => {
  await nextTick();
  requestAnimationFrame(() => {
    refreshSmoothScroll();
    ScrollTrigger.refresh();
    if (route.hash) {
      scrollToHashWhenReady(route.hash, scrollTo);
    }
  });
});
</script>

<template>
  <main id="main">
    <Whoiam />
    <Experience />
    <Project />
    <Skills />
    <Contact />
  </main>
</template>
