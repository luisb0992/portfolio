<script setup lang="ts">
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl as string;
const ogImage = `${siteUrl}/assets/img/og-cover.webp`;

useSeoMeta({
  ogType: "website",
  ogSiteName: "LuisAnDev",
  ogLocale: "es_ES",
  ogTitle: "Luis Annunziato — Full Stack Developer",
  ogDescription:
    "Ingeniero en Informática con +10 años de experiencia. Portafolio de proyectos web, CRM, eCommerce y soluciones a medida.",
  ogUrl: siteUrl,
  ogImage,
  ogImageWidth: "1200",
  ogImageHeight: "630",
  twitterCard: "summary_large_image",
  twitterTitle: "Luis Annunziato — Full Stack Developer",
  twitterDescription:
    "Ingeniero en Informática con +10 años de experiencia. Portafolio de proyectos web y software.",
  twitterImage: ogImage,
});

useHead({
  script: [
    {
      key: "ld-person",
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Luis Annunziato",
        url: siteUrl,
        jobTitle: "Full Stack Developer",
        description:
          "Ingeniero en Informática y Full Stack Developer con más de 10 años de experiencia.",
        image: ogImage,
        sameAs: [
          "https://www.linkedin.com/in/luisandev",
          "https://www.github.com/luisb0992/",
        ],
        knowsAbout: [
          "Laravel",
          "Vue.js",
          "PHP",
          "TypeScript",
          "Full Stack Development",
        ],
      }),
    },
  ],
});
</script>

<template>
  <a
    href="#main"
    class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-sky-600 focus:px-4 focus:py-2 focus:text-white"
  >
    Saltar al contenido
  </a>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
