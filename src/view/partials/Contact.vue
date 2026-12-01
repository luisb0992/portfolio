<script setup lang="ts">
import { inject } from "vue";

const RRSS: any = inject("RRSS");
const links: any = inject("links");
const trans: any = inject("trans");
</script>

<template>
  <section id="contact" class="contact-field section-pad">
    <div class="container-page">
      <h2
        v-reveal
        class="max-w-[12ch] text-[3.25rem] font-bold leading-[0.97] tracking-[-0.03em] sm:text-7xl lg:text-[6rem]"
      >
        {{ trans("contactTitle") }}
      </h2>

      <p v-reveal="1" class="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">
        {{ trans("contactCopy") }}
      </p>

      <div v-reveal="2" class="mt-12 md:mt-16">
        <a :href="'mailto:' + RRSS.emailFour" class="contact-mail">
          {{ RRSS.emailFour }}
        </a>
      </div>

      <ul v-reveal="3" class="m-0 mt-12 flex list-none flex-wrap gap-3 p-0">
        <li>
          <a
            :href="RRSS.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-pill"
          >
            <font-awesome-icon icon="fa-brands fa-linkedin-in" />
            LinkedIn
          </a>
        </li>
        <li>
          <a
            :href="RRSS.whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-pill"
          >
            <font-awesome-icon icon="fa-brands fa-whatsapp" />
            WhatsApp
          </a>
        </li>
        <li>
          <a
            :href="RRSS.github"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-pill"
          >
            <font-awesome-icon icon="fa-brands fa-github" />
            GitHub
          </a>
        </li>        <li>
          <a
            :href="links.cv"
            download="Luis-Annunziato-CV.pdf"
            type="application/pdf"
            class="contact-pill"
          >
            <font-awesome-icon icon="fa-solid fa-file-lines" />
            {{ trans("downloadCV") }}
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
