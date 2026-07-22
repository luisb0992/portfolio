<script setup lang="ts">
import { inject, ref, type Ref } from "vue";
import Logo from "@/components/Logo.vue";

const year: Ref<number> = ref(new Date().getFullYear());
const RRSS: any = inject("RRSS");
</script>

<template>
  <footer class="relative overflow-hidden border-t border-white/5 bg-personal-dark-gray-blue-1 text-gray-200">
    <div
      class="pointer-events-none absolute inset-0 opacity-40"
      aria-hidden="true"
      style="
        background:
          radial-gradient(ellipse 50% 80% at 0% 100%, rgba(14, 165, 233, 0.12), transparent 55%),
          radial-gradient(ellipse 40% 70% at 100% 0%, rgba(71, 51, 204, 0.1), transparent 50%);
      "
    ></div>
    <div class="relative container mx-auto flex flex-col items-center px-5 py-12 sm:flex-row">
      <router-link
        :to="{ name: 'home', hash: '#home' }"
        class="flex items-center justify-center font-medium md:justify-start"
        aria-label="Inicio"
      >
        <Logo
          classes="w-14 h-14 bg-gray-200 rounded-full pr-1 aspect-square"
          src="/assets/img/isotipo-luisandev.webp"
        />
      </router-link>
      <p class="mt-4 text-base sm:ml-4 sm:mt-0">
        {{ year }} —
        <a
          :href="RRSS.linkedin"
          rel="noopener noreferrer"
          class="ml-1 transition-colors hover:text-sky-300"
          target="_blank"
          aria-label="Linkedin Account"
        >
          @luisandev
        </a>
      </p>
      <div class="mt-4 inline-flex justify-center gap-1 sm:ml-auto sm:mt-0 sm:justify-start">
        <a
          :href="RRSS.github"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Github"
          class="rounded-md px-3 py-2 text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
        >
          GitHub
        </a>
        <a
          :href="RRSS.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Linkedin"
          class="rounded-md px-3 py-2 text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
        >
          LinkedIn
        </a>
        <a
          :href="RRSS.instagram"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          class="rounded-md px-3 py-2 text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
        >
          Instagram
        </a>
      </div>
    </div>
  </footer>
</template>
