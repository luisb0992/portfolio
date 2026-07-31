<script setup lang="ts">
import { inject, ref, watch, type Ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { lang } from "@/lang/config";
import Logo from "@/components/Logo.vue";

const RRSS: any = inject("RRSS");
const trans: any = inject("trans");
const es: Ref<boolean> = ref(lang.lang !== "us");
const router = useRouter();
const route = useRoute();
const menuOpen = ref(false);

const navItems = [
  { id: "home", key: "home" },
  { id: "projects", key: "projects" },
  { id: "experience", key: "experience" },
  { id: "skills", key: "skills" },
  { id: "contact", key: "contact" },
] as const;

const changeLanguaje = (toEs: boolean) => {
  es.value = toEs;
  lang.lang = toEs ? "es" : "us";
};

const { scrollTo } = useSmoothScroll();
const { isDark, toggleTheme } = useTheme();

const toSection = async (id: string) => {
  menuOpen.value = false;

  if (route.path !== "/") {
    await router.push({ path: "/", hash: `#${id}` });
    return;
  }

  scrollTo(`#${id}`, { offset: -88, duration: 1.35 });
};

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false;
  }
);
</script>

<template>
  <header class="site-header sticky top-0 z-50">
    <div
      class="site-header__bar mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-[4.25rem] md:px-8"
    >
      <NuxtLink
        :to="{ path: '/', hash: '#home' }"
        class="site-header__brand group flex min-w-0 items-center gap-3"
        aria-label="Inicio"
      >
        <Logo
          classes="h-9 w-9 rounded-full bg-white/90 object-contain p-0.5 md:h-10 md:w-10"
          src="/assets/img/isotipo-luisandev.webp"
        />
        <span class="site-header__brand-text truncate text-sm font-semibold tracking-wide md:text-[0.95rem]">
          LuisAnDev
        </span>
      </NuxtLink>

      <nav
        class="site-header__nav hidden items-center gap-1 lg:flex"
        aria-label="Principal"
      >
        <button
          v-for="item in navItems"
          :key="item.id"
          type="button"
          class="site-header__link"
          @click="toSection(item.id)"
        >
          {{ trans(item.key) }}
        </button>
      </nav>

      <div class="flex items-center gap-2 md:gap-3">
        <button
          type="button"
          class="site-header__theme"
          :aria-label="isDark ? trans('themeLight') : trans('themeDark')"
          :title="isDark ? trans('themeLight') : trans('themeDark')"
          @click="toggleTheme()"
        >
          <font-awesome-icon
            :icon="isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon'"
            class="fa-fw"
            fixed-width
          />
        </button>

        <div
          class="site-header__lang hidden items-center sm:inline-flex"
          role="group"
          :aria-label="trans('spanish') + ' / ' + trans('english')"
        >
          <button
            type="button"
            class="site-header__lang-btn"
            :class="{ 'is-active': es }"
            :aria-pressed="es"
            :aria-label="trans('spanish')"
            @click="changeLanguaje(true)"
          >
            {{ trans("spanish") }}
          </button>
          <button
            type="button"
            class="site-header__lang-btn"
            :class="{ 'is-active': !es }"
            :aria-pressed="!es"
            :aria-label="trans('english')"
            @click="changeLanguaje(false)"
          >
            {{ trans("english") }}
          </button>
        </div>

        <a
          :href="RRSS.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          class="site-header__icon hidden md:inline-flex"
        >
          <font-awesome-icon icon="fa-brands fa-linkedin-in" class="fa-fw" fixed-width />
        </a>
        <a
          :href="RRSS.github"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          class="site-header__icon hidden md:inline-flex"
        >
          <font-awesome-icon icon="fa-brands fa-github" class="fa-fw" fixed-width />
        </a>

        <button
          type="button"
          class="site-header__cta hidden sm:inline-flex"
          @click="toSection('contact')"
        >
          {{ trans("contactme") }}
        </button>

        <button
          type="button"
          class="site-header__menu-btn lg:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-nav"
          :aria-label="menuOpen ? 'Cerrar menú' : 'Abrir menú'"
          @click="menuOpen = !menuOpen"
        >
          <span class="sr-only">Menu</span>
          <span class="site-header__burger" :class="{ 'is-open': menuOpen }" aria-hidden="true">
            <i></i><i></i>
          </span>
        </button>
      </div>
    </div>

    <div
      id="mobile-nav"
      class="site-header__drawer lg:hidden"
      :class="{ 'is-open': menuOpen }"
      :aria-hidden="!menuOpen"
    >
      <nav class="flex flex-col gap-1 px-5 pb-5 pt-2" aria-label="Móvil">
        <button
          v-for="item in navItems"
          :key="item.id"
          type="button"
          class="site-header__drawer-link"
          @click="toSection(item.id)"
        >
          {{ trans(item.key) }}
        </button>

        <div class="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
          <div class="site-header__lang inline-flex" role="group">
            <button
              type="button"
              class="site-header__lang-btn"
              :class="{ 'is-active': es }"
              @click="changeLanguaje(true)"
            >
              {{ trans("spanish") }}
            </button>
            <button
              type="button"
              class="site-header__lang-btn"
              :class="{ 'is-active': !es }"
              @click="changeLanguaje(false)"
            >
              {{ trans("english") }}
            </button>
          </div>

          <div class="flex items-center gap-2">
            <button
              type="button"
              class="site-header__theme"
              :aria-label="isDark ? trans('themeLight') : trans('themeDark')"
              @click="toggleTheme()"
            >
              <font-awesome-icon
                :icon="isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon'"
                class="fa-fw"
                fixed-width
              />
            </button>
            <a
              :href="RRSS.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              class="site-header__icon"
            >
              <font-awesome-icon icon="fa-brands fa-linkedin-in" class="fa-fw" fixed-width />
            </a>
            <a
              :href="RRSS.github"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              class="site-header__icon"
            >
              <font-awesome-icon icon="fa-brands fa-github" class="fa-fw" fixed-width />
            </a>
          </div>
        </div>
      </nav>
    </div>
  </header>
</template>
