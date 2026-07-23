<script setup lang="ts">
import Header from "@/components/Header.vue";
import Footer from "@/components/Footer.vue";

const props = defineProps<{
  error: {
    statusCode?: number;
    statusMessage?: string;
    message?: string;
  };
}>();

const statusCode = computed(() => props.error?.statusCode || 500);
const isNotFound = computed(() => statusCode.value === 404);

useSeoMeta({
  title: () =>
    isNotFound.value
      ? "Página no encontrada — Luis Annunziato"
      : "Error — Luis Annunziato",
  description: () =>
    isNotFound.value
      ? "La página solicitada no existe en el portafolio de Luis Annunziato."
      : "Ha ocurrido un error al cargar la página.",
  robots: "noindex, follow",
});

const clear = () => clearError({ redirect: "/" });
</script>

<template>
  <div class="page-shell min-h-screen bg-personal-dark-blue-1 text-gray-200">
    <Header />
    <main
      id="main"
      class="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-6 py-24 text-center"
    >
      <p class="text-sm font-semibold tracking-[0.3em] text-sky-300/90 uppercase">
        {{ statusCode }}
      </p>
      <h1 class="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
        {{ isNotFound ? "Página no encontrada" : "Algo salió mal" }}
      </h1>
      <p class="mt-5 max-w-lg text-lg text-gray-400">
        {{
          isNotFound
            ? "El enlace no existe o el proyecto ya no está disponible."
            : error?.statusMessage || error?.message || "Inténtalo de nuevo en unos segundos."
        }}
      </p>
      <button
        type="button"
        class="mt-10 inline-flex items-center justify-center rounded-md bg-sky-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-sky-500"
        @click="clear"
      >
        Volver al inicio
      </button>
    </main>
    <Footer />
  </div>
</template>
