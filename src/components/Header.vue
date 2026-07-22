<script setup lang="ts">
import { inject, ref, type Ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { lang } from "@/lang/config";
import Logo from "@/components/Logo.vue";

const RRSS: any = inject("RRSS");
const trans: any = inject("trans");
const es: Ref<boolean> = ref(lang.lang !== "us");
const router = useRouter();
const route = useRoute();

const changeLanguaje = () => {
  if (es.value) {
    es.value = false;
    lang.lang = "us";
    return;
  }

  es.value = true;
  lang.lang = "es";
};

const toSection = async (id: string) => {
  if (route.name !== "home") {
    await router.push({ name: "home", hash: `#${id}` });
    return;
  }

  const section = document.getElementById(id);
  if (!section) return;
  section.scrollIntoView({ behavior: "smooth", block: "start" });
};
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-white/5 bg-personal-dark-blue-1/90 backdrop-blur-md">
    <div
      class="container mx-auto flex flex-wrap items-center p-5 text-gray-200 md:flex-row"
    >
      <nav
        class="flex flex-wrap items-center justify-center gap-3 py-2 text-sm sm:justify-start sm:gap-0 sm:text-base md:ml-auto lg:w-2/5"
        aria-label="Principal"
      >
        <button
          type="button"
          class="mr-4 transition-colors duration-300 hover:text-sky-300 lg:mr-5"
          @click="toSection('home')"
        >
          {{ trans("home") }}
        </button>
        <button
          type="button"
          class="mr-4 transition-colors duration-300 hover:text-sky-300 lg:mr-5"
          @click="toSection('experience')"
        >
          {{ trans("experience") }}
        </button>
        <button
          type="button"
          class="mr-4 transition-colors duration-300 hover:text-sky-300 lg:mr-5"
          @click="toSection('projects')"
        >
          {{ trans("projects") }}
        </button>
        <button
          type="button"
          class="mr-4 transition-colors duration-300 hover:text-sky-300 lg:mr-5"
          @click="toSection('skills')"
        >
          {{ trans("skills") }}
        </button>
        <button
          type="button"
          class="transition-colors duration-300 hover:text-sky-300"
          @click="toSection('contact')"
        >
          {{ trans("contact") }}
        </button>
      </nav>

      <router-link
        :to="{ name: 'home', hash: '#home' }"
        class="mb-4 order-first hidden items-center font-medium text-gray-900 sm:flex md:mb-0 lg:order-none lg:w-1/5 lg:justify-center"
        aria-label="Inicio"
      >
        <Logo
          classes="w-12 h-12 bg-gray-200 rounded-full pr-1 aspect-square"
          src="/assets/img/isotipo-luisandev.webp"
        />
      </router-link>

      <div class="inline-flex items-center justify-center lg:w-2/5 lg:justify-end">
        <a
          :href="RRSS.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Linkedin"
          class="mt-4 inline-flex items-center bg-personal-dark-gray-blue-1 px-3 py-2 text-base text-white transition-colors duration-300 hover:bg-gray-700 md:mt-0"
        >
          <font-awesome-icon icon="fa-brands fa-linkedin-in" />
        </a>
        <a
          :href="RRSS.github"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Github"
          class="mt-4 inline-flex items-center bg-personal-dark-gray-blue-1 px-3 py-2 text-base text-white transition-colors duration-300 hover:bg-gray-700 md:mt-0"
        >
          <font-awesome-icon icon="fa-brands fa-github" />
        </a>
        <a
          :href="'mailto:' + RRSS.emailFour"
          aria-label="Email"
          class="mt-4 inline-flex items-center bg-personal-dark-gray-blue-1 px-3 py-2 text-base text-white transition-colors duration-300 hover:bg-gray-700 md:mt-0"
        >
          <font-awesome-icon icon="fa-solid fa-envelope" />
        </a>
        <a
          :href="RRSS.whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Whatsapp"
          class="mt-4 inline-flex items-center bg-personal-dark-gray-blue-1 px-3 py-2 text-base text-white transition-colors duration-300 hover:bg-gray-700 md:mt-0"
        >
          <font-awesome-icon icon="fa-brands fa-whatsapp" />
        </a>
        <div class="mx-2 mt-4 border-r border-gray-600 lg:mt-0">&nbsp;</div>
        <button
          type="button"
          class="mt-4 inline-flex items-center border-0 bg-personal-dark-gray-blue-1 px-3 py-1 text-base transition-colors duration-300 md:mt-0"
          :class="es ? 'bg-gray-600 text-white hover:bg-gray-700' : 'hover:bg-gray-700'"
          :disabled="es"
          @click="changeLanguaje()"
        >
          <span>{{ trans("spanish") }}</span>
        </button>
        <button
          type="button"
          class="mt-4 inline-flex items-center border-0 bg-personal-dark-gray-blue-1 px-3 py-1 text-base transition-colors duration-300 md:mt-0"
          :class="!es ? 'bg-gray-600 text-white hover:bg-gray-700' : 'hover:bg-gray-700'"
          :disabled="!es"
          @click="changeLanguaje()"
        >
          <span>{{ trans("english") }}</span>
        </button>
      </div>
    </div>
  </header>
</template>
