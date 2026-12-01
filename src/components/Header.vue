<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { lang } from "@/lang/config";
import Logo from "@/components/Logo.vue";

const trans: any = inject("trans");
const route = useRoute();
const { isDark, toggleTheme } = useTheme();

const menuOpen = ref(false);
const activeId = ref<string>("");
const isEs = computed(() => lang.lang !== "us");

const navItems = [
  { id: "projects", key: "projects" },
  { id: "experience", key: "experience" },
  { id: "skills", key: "skills" },
  { id: "contact", key: "contact" },
] as const;

const setLang = (toEs: boolean) => {
  lang.lang = toEs ? "es" : "us";
};

/** Sección activa: un único IntersectionObserver sobre las anclas del home */
let observer: IntersectionObserver | undefined;

const observeSections = () => {
  observer?.disconnect();
  activeId.value = "";
  if (route.path !== "/") return;

  observer = new IntersectionObserver(
    (entries) => {
      // Primero las que salen, luego las que entran (evita quedarse con una sección vieja)
      for (const entry of entries) {
        if (!entry.isIntersecting && activeId.value === entry.target.id) {
          activeId.value = "";
        }
      }
      for (const entry of entries) {
        if (entry.isIntersecting) activeId.value = entry.target.id;
      }
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
  );

  navItems.forEach(({ id }) => {
    const el = document.getElementById(id);
    if (el) observer?.observe(el);
  });
};

onMounted(observeSections);
onBeforeUnmount(() => observer?.disconnect());

watch(
  () => route.path,
  () => {
    menuOpen.value = false;
    // Espera al DOM de la nueva página
    setTimeout(observeSections, 60);
  }
);

watch(
  () => route.hash,
  () => {
    menuOpen.value = false;
  }
);
</script>

<template>
  <header class="site-header sticky top-0 z-50">
    <div class="container-page flex h-16 items-center justify-between gap-4">
      <NuxtLink
        :to="{ path: '/', hash: '' }"
        class="flex min-w-0 items-center gap-3"
        aria-label="LuisAnDev — Inicio"
      >
        <Logo
          src="/assets/img/isotipo-luisandev.webp"
          :size="36"
          classes="h-9 w-9 rounded-full bg-white object-contain p-0.5"
        />
        <span class="truncate text-[0.95rem] font-bold tracking-tight text-strong">
          LuisAnDev
        </span>
      </NuxtLink>

      <nav class="hidden items-center gap-1 lg:flex" aria-label="Principal">
        <NuxtLink
          v-for="item in navItems"
          :key="item.id"
          :to="{ path: '/', hash: `#${item.id}` }"
          class="nav-link"
          :class="{ 'is-active': activeId === item.id }"
          :aria-current="activeId === item.id ? 'true' : undefined"
        >
          {{ trans(item.key) }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-1.5 md:gap-2">
        <button
          type="button"
          class="icon-btn"
          :aria-label="isDark ? trans('themeLight') : trans('themeDark')"
          :title="isDark ? trans('themeLight') : trans('themeDark')"
          @click="toggleTheme()"
        >
          <font-awesome-icon
            :icon="isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon'"
            fixed-width
          />
        </button>

        <div
          class="lang-switch hidden sm:inline-flex"
          role="group"
          :aria-label="trans('spanish') + ' / ' + trans('english')"
        >
          <button
            type="button"
            :class="{ 'is-active': isEs }"
            :aria-pressed="isEs"
            :aria-label="trans('spanish')"
            @click="setLang(true)"
          >
            {{ trans("spanish") }}
          </button>
          <button
            type="button"
            :class="{ 'is-active': !isEs }"
            :aria-pressed="!isEs"
            :aria-label="trans('english')"
            @click="setLang(false)"
          >
            {{ trans("english") }}
          </button>
        </div>

        <NuxtLink
          :to="{ path: '/', hash: '#contact' }"
          class="btn btn-primary ml-1 hidden !min-h-[2.5rem] !px-4 !py-2 !text-sm sm:inline-flex"
        >
          {{ trans("contactme") }}
        </NuxtLink>

        <button
          type="button"
          class="icon-btn lg:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-nav"
          :aria-label="menuOpen ? 'Cerrar menú' : 'Abrir menú'"
          @click="menuOpen = !menuOpen"
        >
          <span class="burger" :class="{ 'is-open': menuOpen }" aria-hidden="true">
            <i></i><i></i>
          </span>
        </button>
      </div>
    </div>

    <div
      id="mobile-nav"
      class="drawer lg:hidden"
      :class="{ 'is-open': menuOpen }"
      :inert="!menuOpen"
    >
      <div>
        <nav class="container-page flex flex-col pb-5 pt-1" aria-label="Móvil">
          <NuxtLink
            v-for="item in navItems"
            :key="item.id"
            :to="{ path: '/', hash: `#${item.id}` }"
            class="hairline border-b py-3.5 text-2xl font-bold tracking-tight text-strong"
            @click="menuOpen = false"
          >
            {{ trans(item.key) }}
          </NuxtLink>

          <div class="mt-5 flex items-center justify-between">
            <div class="lang-switch" role="group">
              <button
                type="button"
                :class="{ 'is-active': isEs }"
                :aria-pressed="isEs"
                @click="setLang(true)"
              >
                {{ trans("spanish") }}
              </button>
              <button
                type="button"
                :class="{ 'is-active': !isEs }"
                :aria-pressed="!isEs"
                @click="setLang(false)"
              >
                {{ trans("english") }}
              </button>
            </div>
            <NuxtLink
              :to="{ path: '/', hash: '#contact' }"
              class="btn btn-primary"
            >
              {{ trans("contactme") }}
            </NuxtLink>
          </div>
        </nav>
      </div>
    </div>
  </header>
</template>
