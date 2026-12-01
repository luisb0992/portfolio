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
  <div class="min-h-screen">
    <Header />
    <main id="main" class="ground">
      <div class="container-page flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p class="text-[6rem] font-extrabold leading-none tracking-[-0.04em] text-accent-ink md:text-[9rem]">
          {{ statusCode }}
        </p>
        <h1 class="mt-4 text-4xl font-extrabold tracking-[-0.03em] md:text-6xl">
          {{ isNotFound ? "Página no encontrada" : "Algo salió mal" }}
        </h1>
        <p class="mt-5 max-w-lg text-lg text-muted">
          {{
            isNotFound
              ? "El enlace no existe o el proyecto ya no está disponible."
              : error?.statusMessage || error?.message || "Inténtalo de nuevo en unos segundos."
          }}
        </p>
        <button type="button" class="btn btn-primary mt-10" @click="clear">
          Volver al inicio
        </button>
      </div>
    </main>
    <Footer />
  </div>
</template>
