<script setup lang="ts">
import { onMounted, nextTick } from "vue";
import Footer from "@/components/Footer.vue";
import Header from "@/components/Header.vue";
import Contact from "@/view/partials/Contact.vue";
import Experience from "@/view/partials/Experience.vue";
import Project from "@/view/partials/Project.vue";
import Skills from "@/view/partials/Skills.vue";
import Whoiam from "@/view/partials/Whoiam.vue";
import { ScrollTrigger } from "@/composables/useGsap";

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
