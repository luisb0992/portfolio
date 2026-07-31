<script setup lang="ts">
import { inject, ref } from "vue";
import { useSectionShowcase } from "@/composables/useSectionShowcase";
import SectionDecor from "@/components/SectionDecor.vue";
import SectionHeader from "@/components/SectionHeader.vue";

const RRSS: any = inject("RRSS");
const trans: any = inject("trans");
const sectionRoot = ref<HTMLElement | null>(null);

useSectionShowcase(sectionRoot, {
  variant: "fade",
  magnetic: ".contact-btn",
  magneticStrength: "strong",
});
</script>

<template>
  <section
    id="contact"
    ref="sectionRoot"
    class="site-section relative overflow-hidden text-gray-200"
  >
    <SectionDecor variant="a" />

    <div class="relative container mx-auto px-5 py-24">
      <SectionHeader
        :eyebrow="trans('contact')"
        :title="trans('contactme')"
        :subtitle="trans('contactCopy')"
      />

      <div class="mx-auto grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
        <a
          data-reveal
          :href="'mailto:' + RRSS.emailFour"
          class="contact-btn bg-sky-600 hover:bg-sky-500"
        >
          <font-awesome-icon icon="fa-solid fa-envelope" class="contact-btn__icon" />
          <span class="contact-btn__label break-all">{{ RRSS.emailFour }}</span>
        </a>
        <a
          data-reveal
          :href="RRSS.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="contact-btn border border-white/10 bg-personal-dark-gray-blue-1/80 hover:border-sky-500/40"
        >
          <font-awesome-icon icon="fa-brands fa-linkedin-in" class="contact-btn__icon" />
          <span class="contact-btn__label">LinkedIn</span>
        </a>
        <a
          data-reveal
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
