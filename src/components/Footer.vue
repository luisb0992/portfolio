<script setup lang="ts">
import { inject, ref, type Ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import Logo from "@/components/Logo.vue";

const year: Ref<number> = ref(new Date().getFullYear());
const RRSS: any = inject("RRSS");
const trans: any = inject("trans");
const router = useRouter();
const route = useRoute();
const { scrollTo } = useSmoothScroll();

const footerNav = [
  { id: "home", key: "home" },
  { id: "experience", key: "experience" },
  { id: "projects", key: "projects" },
  { id: "skills", key: "skills" },
  { id: "contact", key: "contact" },
] as const;

const toSection = async (id: string) => {
  if (route.path !== "/") {
    await router.push({ path: "/", hash: `#${id}` });
    return;
  }
  scrollTo(`#${id}`, { offset: -88, duration: 1.35 });
};
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer__glow" aria-hidden="true"></div>

    <div class="relative mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
      <div
        class="flex flex-col gap-10 pb-10 md:flex-row md:items-start md:justify-between"
      >
        <div class="max-w-sm">
          <NuxtLink
            :to="{ path: '/', hash: '#home' }"
            class="inline-flex items-center gap-3"
            aria-label="Inicio"
          >
            <Logo
              classes="h-11 w-11 rounded-full bg-white/90 object-contain p-0.5"
              src="/assets/img/isotipo-luisandev.webp"
            />
            <div class="text-left">
              <p class="text-sm font-semibold tracking-wide text-white">
                LuisAnDev
              </p>
              <p class="text-xs text-gray-400">Full Stack Developer</p>
            </div>
          </NuxtLink>
          <p class="mt-4 text-sm leading-relaxed text-gray-400">
            {{ trans("contactCopy") }}
          </p>
        </div>

        <nav class="site-footer__nav" aria-label="Footer">
          <p class="site-footer__label">{{ trans("navigate") }}</p>
          <div class="mt-3 flex flex-col gap-2">
            <button
              v-for="item in footerNav"
              :key="item.id"
              type="button"
              class="site-footer__link"
              @click="toSection(item.id)"
            >
              {{ trans(item.key) }}
            </button>
          </div>
        </nav>

        <div>
          <p class="site-footer__label">{{ trans("contact") }}</p>
          <div class="mt-3 flex flex-col gap-2 text-sm">
            <a
              :href="'mailto:' + RRSS.emailFour"
              class="site-footer__link"
            >
              {{ RRSS.emailFour }}
            </a>
            <div class="mt-2 flex items-center gap-2">
              <a
                :href="RRSS.linkedin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                class="site-footer__social"
              >
                <font-awesome-icon icon="fa-brands fa-linkedin-in" />
              </a>
              <a
                :href="RRSS.github"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                class="site-footer__social"
              >
                <font-awesome-icon icon="fa-brands fa-github" />
              </a>
              <a
                :href="RRSS.instagram"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                class="site-footer__social"
              >
                <font-awesome-icon icon="fa-brands fa-instagram" />
              </a>
              <a
                :href="RRSS.whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                class="site-footer__social"
              >
                <font-awesome-icon icon="fa-brands fa-whatsapp" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        class="flex flex-col items-start justify-between gap-3 pt-6 text-sm text-gray-500 sm:flex-row sm:items-center"
      >
        <p>
          © {{ year }}
          <a
            :href="RRSS.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="ml-1 text-gray-300 transition-colors hover:text-logo-light-blue"
          >
            @luisandev
          </a>
        </p>
        <button
          type="button"
          class="text-xs font-medium tracking-[0.18em] text-gray-400 uppercase transition-colors hover:text-white"
          @click="toSection('home')"
        >
          {{ trans("home") }} ↑
        </button>
      </div>
    </div>
  </footer>
</template>
