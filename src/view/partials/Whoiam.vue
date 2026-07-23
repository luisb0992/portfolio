<script setup lang="ts">
import { inject, ref } from "vue";
import { useHeroShowcase } from "@/composables/useHeroShowcase";

const links: any = inject("links");
const RRSS: any = inject("RRSS");
const trans: any = inject("trans");
const route = useRoute();
const router = useRouter();
const { scrollTo } = useSmoothScroll();

const heroRoot = ref<HTMLElement | null>(null);
useHeroShowcase(heroRoot);
const brandLogo = "/assets/img/isotipo-luisandev.webp";

const goTo = async (hash: string) => {
  if (route.path !== "/") {
    await router.push({ path: "/", hash });
    return;
  }
  scrollTo(hash.startsWith("#") ? hash : `#${hash}`, {
    offset: -88,
    duration: 1.35,
  });
};
</script>

<template>
  <section
    id="home"
    ref="heroRoot"
    class="hero relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-28 md:px-10"
  >
    <div class="hero-atmosphere pointer-events-none absolute inset-0" aria-hidden="true">
      <div class="hero-glow hero-glow--a absolute -left-24 top-10 h-[28rem] w-[28rem] rounded-full"></div>
      <div class="hero-glow hero-glow--b absolute -right-16 bottom-0 h-[26rem] w-[26rem] rounded-full"></div>
      <div class="hero-grid absolute inset-0"></div>

      <span class="hero-orb hero-orb--1 absolute left-[12%] top-[22%] h-3 w-3 rounded-full bg-sky-400/70"></span>
      <span class="hero-orb hero-orb--2 absolute right-[18%] top-[30%] h-2 w-2 rounded-full bg-indigo-300/60"></span>
      <span class="hero-orb hero-orb--3 absolute bottom-[24%] left-[22%] h-2.5 w-2.5 rounded-full border border-sky-300/50"></span>
      <span
        class="hero-orb hero-orb--1 absolute right-[12%] bottom-[28%] h-16 w-16 rounded-full border border-white/10"
      ></span>
      <span
        class="hero-orb hero-orb--2 absolute left-[8%] bottom-[18%] h-24 w-24 rounded-full border border-sky-500/15"
      ></span>
    </div>

    <div class="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
      <div class="hero-brand mb-6 flex flex-col items-center gap-4">
        <div class="hero-logo-wrap relative">
          <span class="hero-logo-ring absolute inset-[-10px] rounded-full border border-sky-400/30"></span>
          <img
            :src="brandLogo"
            alt="LuisAnDev"
            width="96"
            height="96"
            class="relative h-20 w-20 rounded-full bg-gray-100 object-contain p-1.5 md:h-24 md:w-24"
          />
        </div>
        <p class="text-sm font-semibold tracking-[0.35em] text-sky-300/90 uppercase">
          {{ trans("luisandev") }}
        </p>
        <span class="hero-line mt-1 h-px w-16 bg-gradient-to-r from-transparent via-sky-400 to-transparent"></span>
      </div>

      <h1
        class="hero-title max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight text-heading sm:text-6xl md:text-7xl lg:text-8xl"
      >
        {{ trans("fullName") }}
      </h1>

      <p class="hero-role mt-5 text-lg font-medium text-sky-300 sm:text-xl md:text-2xl">
        {{ trans("heroRole") }}
      </p>

      <p class="hero-about mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
        {{ trans("heroLead") }}
      </p>

      <div class="hero-meta mt-6 flex flex-wrap items-center justify-center gap-2">
        <span
          class="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-600/15 px-3 py-1.5 text-xs font-semibold tracking-wide text-sky-700 uppercase dark-badge"
        >
          <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-400" aria-hidden="true"></span>
          {{ trans("availableRemote") }}
        </span>
        <span class="text-sm text-gray-400">{{ trans("openToRoles") }}</span>
      </div>

      <div class="hero-actions mt-10 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row">
        <a
          href="#contact"
          class="hero-btn hero-btn--primary hero-cta--magnetic inline-flex w-full items-center justify-center gap-2 rounded-md bg-sky-600 px-7 py-3.5 text-base font-semibold text-white transition-colors duration-300 hover:bg-sky-500 sm:w-auto"
          @click.prevent="goTo('#contact')"
        >
          <font-awesome-icon icon="fa-solid fa-envelope" class="fa-fw" />
          {{ trans("contactme") }}
        </a>
        <a
          :href="links.cv"
          target="_blank"
          rel="noopener noreferrer"
          class="hero-btn hero-btn--ghost hero-cta--magnetic inline-flex w-full items-center justify-center gap-2 rounded-md border border-gray-600 bg-transparent px-7 py-3.5 text-base font-medium text-gray-100 transition-colors duration-300 hover:border-sky-400 hover:text-white sm:w-auto"
        >
          <font-awesome-icon icon="fa-solid fa-file-lines" class="fa-fw" />
          {{ trans("downloadCV") }}
        </a>
      </div>

      <div class="hero-social mt-8 flex items-center gap-5 text-sm text-gray-400">
        <a
          :href="RRSS.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="transition-colors hover:text-sky-300"
          aria-label="LinkedIn"
        >
          LinkedIn
        </a>
        <span class="h-1 w-1 rounded-full bg-gray-600" aria-hidden="true"></span>
        <a
          :href="RRSS.github"
          target="_blank"
          rel="noopener noreferrer"
          class="transition-colors hover:text-sky-300"
          aria-label="GitHub"
        >
          GitHub
        </a>
      </div>

      <a
        href="#projects"
        class="hero-scroll mt-14 inline-flex flex-col items-center gap-2 text-gray-500 transition-colors hover:text-gray-300"
        aria-label="Ver proyectos"
        @click.prevent="goTo('#projects')"
      >
        <span class="text-xs tracking-[0.2em] uppercase">{{ trans("projects") }}</span>
        <font-awesome-icon icon="fa-solid fa-arrow-down" aria-hidden="true" />
      </a>
    </div>
  </section>
</template>
