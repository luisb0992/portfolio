<script setup lang="ts">
import Contact from "@/view/partials/Contact.vue";
import Experience from "@/view/partials/Experience.vue";
import Hero from "@/view/partials/Hero.vue";
import Project from "@/view/partials/Project.vue";
import Skills from "@/view/partials/Skills.vue";

const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl as string;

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
</script>

<template>
  <main id="main">
    <Hero />
    <Project />
    <Experience />
    <Skills />
    <Contact />
  </main>
</template>
