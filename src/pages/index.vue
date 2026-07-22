<script setup lang="ts">
import { onMounted, nextTick } from "vue";
import Footer from "@/components/Footer.vue";
import Header from "@/components/Header.vue";
import Contact from "@/view/partials/Contact.vue";
import Experience from "@/view/partials/Experience.vue";
import Project from "@/view/partials/Project.vue";
import Skills from "@/view/partials/Skills.vue";
import Whoiam from "@/view/partials/Whoiam.vue";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl as string;

useSeoMeta({
  title: "Luis Annunziato — Full Stack Developer",
  description:
    "Portafolio de Luis Annunziato — Ingeniero en Informática y Full Stack Developer. Proyectos web, CRM, eCommerce, eLearning y más.",
  ogUrl: siteUrl,
  ogTitle: "Luis Annunziato — Full Stack Developer",
});

useHead({
  link: [{ rel: "canonical", href: siteUrl }],
});

onMounted(async () => {
  await nextTick();
  requestAnimationFrame(() => ScrollTrigger.refresh());
});
</script>

<template>
  <div class="page-shell min-h-screen bg-personal-dark-blue-1">
    <Header />
    <main>
      <Whoiam />
      <Experience />
      <Project />
      <Skills />
      <Contact />
    </main>
    <Footer />
  </div>
</template>
