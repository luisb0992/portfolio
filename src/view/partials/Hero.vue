<script setup lang="ts">
import { computed, inject } from "vue";
import ArrowIcon from "@/components/ArrowIcon.vue";
import ScrambleText from "@/components/ScrambleText.vue";
import SkillMarquee from "@/components/SkillMarquee.vue";
import { getProjectsByLang } from "@/utils/projects";
import { lang } from "@/lang/config";

const links: any = inject("links");
const RRSS: any = inject("RRSS");
const trans: any = inject("trans");

const casesCount = computed(() => getProjectsByLang(lang.lang).length);

/** Foco de luz que sigue al puntero (solo mouse). Actualiza 2 variables CSS por frame. */
let frame = 0;
const onDoorMove = (event: PointerEvent) => {
  if (event.pointerType !== "mouse") return;
  const el = event.currentTarget as HTMLElement;
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  });
};
</script>

<template>
  <section id="home" class="hero-fit ground relative">
    <div class="hero-fit__inner container-page">
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-end lg:gap-14">
        <h1
          class="text-[clamp(2.05rem,4.6vw+1.4dvh,4.75rem)] font-bold leading-[1.02] tracking-[-0.03em]"
        >
          <span class="hero-line" style="--i: 0">
            <ScrambleText :text="trans('fullName')" :delay="60" />
          </span>
          <span class="hero-line" style="--i: 1">
            <span class="text-muted">{{ trans("heroTitleRest") }}</span>
          </span>
        </h1>

        <div class="hero-rise flex flex-col gap-5 lg:pb-3" style="--i: 0">
          <p class="text-base leading-relaxed text-ink sm:text-lg">
            {{ trans("heroLead") }}
          </p>
          <div class="flex flex-col gap-2">
            <span class="inline-flex items-center gap-2.5 text-[0.95rem] font-semibold text-strong">
              <span class="status-dot h-2 w-2 rounded-full bg-accent" aria-hidden="true"></span>
              {{ trans("availableRemote") }}
            </span>
            <span class="hidden text-[0.95rem] text-muted sm:block">{{ trans("openToRoles") }}</span>
          </div>
        </div>
      </div>

    <div class="hero-fit__stage">
      <p
        class="hero-rise text-xl font-bold tracking-[-0.01em] text-strong"
        style="--i: 1"
      >
        {{ trans("doorsPrompt") }}
      </p>
      <div class="hero-fit__grid grid gap-4 md:grid-cols-2 md:gap-5">
        <!-- Puerta 1: equipos que contratan -->
        <article
          class="door door--brand hero-rise"
          style="--i: 2"
          @pointermove="onDoorMove"
        >
          <div>
            <h2
              class="max-w-[16ch] font-bold leading-[1.05] tracking-[-0.03em]"
            >
              <NuxtLink :to="{ path: '/', hash: '#experience' }" class="door__main">
                {{ trans("doorHireTitle") }}
              </NuxtLink>
            </h2>
            <p class="mt-4 max-w-sm text-base leading-relaxed md:text-lg">
              {{ trans("doorHireBody") }}
            </p>
          </div>
          <div class="flex items-end justify-between gap-4">
            <ul class="m-0 flex list-none flex-wrap gap-2 p-0">
              <li>
                <a
                  :href="links.cv"
                  download="Luis-Annunziato-CV.pdf"
                  type="application/pdf"
                  class="door__chip"
                >
                  {{ trans("cvOnePage") }}
                </a>
              </li>
              <li>
                <NuxtLink :to="{ path: '/', hash: '#skills' }" class="door__chip">
                  {{ trans("seeStack") }}
                </NuxtLink>
              </li>
              <li>
                <a
                  :href="RRSS.linkedin"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="door__chip"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  :href="RRSS.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="door__chip"
                >
                  GitHub
                </a>
              </li>            </ul>
            <span class="door__go" aria-hidden="true">
              <ArrowIcon class="text-2xl" />
            </span>
          </div>
        </article>

        <!-- Puerta 2: clientes y startups -->
        <article
          class="door door--plain hero-rise"
          style="--i: 3"
          @pointermove="onDoorMove"
        >
          <div>
            <h2
              class="max-w-[16ch] font-bold leading-[1.05] tracking-[-0.03em]"
            >
              <NuxtLink :to="{ path: '/', hash: '#projects' }" class="door__main">
                {{ trans("doorBuildTitle") }}
              </NuxtLink>
            </h2>
            <p class="mt-4 max-w-sm text-base leading-relaxed text-muted md:text-lg">
              {{ casesCount }} {{ trans("realCases") }} {{ trans("doorBuildBody") }}
            </p>
          </div>
          <div class="flex items-end justify-between gap-4">
            <ul class="m-0 flex list-none flex-wrap gap-2 p-0">
              <li>
                <a
                  :href="RRSS.whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="door__chip"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a :href="'mailto:' + RRSS.emailFour" class="door__chip">
                  {{ trans("email") }}
                </a>
              </li>
            </ul>
            <span class="door__go" aria-hidden="true">
              <ArrowIcon class="text-2xl" />
            </span>
          </div>
        </article>
      </div>
    </div>
    </div>
    <SkillMarquee />
  </section>
</template>
