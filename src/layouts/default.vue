<script setup lang="ts">
import Header from "@/components/Header.vue";
import Footer from "@/components/Footer.vue";
import ScrollProgress from "@/components/ScrollProgress.vue";
</script>

<template>
  <div class="page-shell min-h-screen">
    <ScrollProgress />
    <Header />
    <slot />
    <Footer />
  </div>
</template>
