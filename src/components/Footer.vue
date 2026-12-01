<script setup lang="ts">
import { computed, inject } from "vue";
import Logo from "@/components/Logo.vue";
import ArrowIcon from "@/components/ArrowIcon.vue";

const RRSS: any = inject("RRSS");
const trans: any = inject("trans");
const year = computed(() => new Date().getFullYear());

const footerNav = [
  { id: "projects", key: "projects" },
  { id: "experience", key: "experience" },
  { id: "skills", key: "skills" },
  { id: "contact", key: "contact" },
] as const;
</script>

<template>
  <footer class="hairline border-t bg-raised">
    <div class="container-page py-12 md:py-14">
      <div class="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div class="max-w-sm">
          <NuxtLink
            :to="{ path: '/', hash: '' }"
            class="inline-flex items-center gap-3"
            aria-label="LuisAnDev — Inicio"
          >
            <Logo
              src="/assets/img/isotipo-luisandev.webp"
              :size="40"
              classes="h-10 w-10 rounded-full bg-white object-contain p-0.5"
            />
            <span class="text-base font-bold tracking-tight text-strong">LuisAnDev</span>
          </NuxtLink>
          <p class="mt-4 text-[0.95rem] leading-relaxed text-muted">
            {{ trans("footerCopy") }}
          </p>
        </div>

        <nav class="flex flex-wrap gap-x-8 gap-y-3" :aria-label="trans('navigate')">
          <NuxtLink
            v-for="item in footerNav"
            :key="item.id"
            :to="{ path: '/', hash: `#${item.id}` }"
            class="footer-link"
          >
            {{ trans(item.key) }}
          </NuxtLink>
        </nav>

        <div class="flex items-center gap-2">
          <a
            :href="RRSS.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            class="social-btn"
          >
            <font-awesome-icon icon="fa-brands fa-linkedin-in" />
          </a>
          <a
            :href="RRSS.github"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            class="social-btn"
          >
            <font-awesome-icon icon="fa-brands fa-github" />
          </a>
          <a
            :href="RRSS.instagram"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            class="social-btn"
          >
            <font-awesome-icon icon="fa-brands fa-instagram" />
          </a>
          <a
            :href="RRSS.whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            class="social-btn"
          >
            <font-awesome-icon icon="fa-brands fa-whatsapp" />
          </a>
        </div>
      </div>

      <div
        class="hairline mt-10 flex flex-col items-start justify-between gap-3 border-t pt-6 text-sm text-muted sm:flex-row sm:items-center"
      >
        <p>© {{ year }} Luis Annunziato</p>
        <NuxtLink
          :to="{ path: '/', hash: '' }"
          class="footer-link inline-flex items-center gap-2 font-semibold"
        >
          {{ trans("home") }}
          <ArrowIcon class="-rotate-90" />
        </NuxtLink>
      </div>
    </div>
  </footer>
</template>
