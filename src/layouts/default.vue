<script setup lang="ts">
import Header from "@/components/Header.vue";
import Footer from "@/components/Footer.vue";
</script>

<template>
  <div class="page-shell min-h-screen">
    <Header />
    <slot />
    <Footer />
  </div>
</template>
