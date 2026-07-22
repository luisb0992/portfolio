<script setup lang="ts">
import { inject, ref } from "vue";
import { useSectionShowcase } from "@/composables/useSectionShowcase";
import SectionDecor from "@/components/SectionDecor.vue";
import SectionHeader from "@/components/SectionHeader.vue";

const RRSS: any = inject("RRSS");
const trans: any = inject("trans");
const sectionRoot = ref<HTMLElement | null>(null);

useSectionShowcase(sectionRoot, { magnetic: ".contact-btn" });
</script>

<template>
  <section
    id="contact"
    ref="sectionRoot"
    class="relative overflow-hidden bg-personal-dark-blue-1 text-gray-200"
  >
    <SectionDecor variant="a" />

    <div class="relative container mx-auto px-5 py-24">
      <SectionHeader
        :eyebrow="trans('contact')"
        :title="trans('contactme')"
        :subtitle="trans('contactCopy')"
      />

      <div class="mb-8 flex flex-wrap items-center justify-center gap-3" data-reveal>
        <span
          class="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-600/15 px-3 py-1.5 text-xs font-semibold tracking-wide text-sky-200 uppercase"
        >
          <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-400" aria-hidden="true"></span>
          {{ trans("availableRemote") }}
        </span>
        <span class="text-sm text-gray-400">{{ trans("openToRoles") }}</span>
      </div>

      <div
        class="mx-auto grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-3"
        data-reveal
      >
        <a
          :href="'mailto:' + RRSS.emailFour"
          class="contact-btn bg-sky-600 hover:bg-sky-500"
        >
          <font-awesome-icon icon="fa-solid fa-envelope" class="contact-btn__icon" />
          <span class="contact-btn__label break-all">{{ RRSS.emailFour }}</span>
        </a>
        <a
          :href="RRSS.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="contact-btn border border-white/10 bg-personal-dark-gray-blue-1/80 hover:border-sky-500/40"
        >
          <font-awesome-icon icon="fa-brands fa-linkedin-in" class="contact-btn__icon" />
          <span class="contact-btn__label">LinkedIn</span>
        </a>
        <a
          :href="RRSS.whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          class="contact-btn border border-white/10 bg-personal-dark-gray-blue-1/80 hover:border-sky-500/40"
        >
          <font-awesome-icon icon="fa-brands fa-whatsapp" class="contact-btn__icon" />
          <span class="contact-btn__label">WhatsApp</span>
        </a>
      </div>
    </div>
  </section>
</template>
