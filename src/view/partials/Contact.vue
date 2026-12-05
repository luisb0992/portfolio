<script setup lang="ts">
import { inject, reactive, ref } from "vue";

const RRSS: any = inject("RRSS");
const links: any = inject("links");
const trans: any = inject("trans");

const form = reactive({
  name: "",
  email: "",
  message: "",
  company: "",
});

const status = ref<"idle" | "sending" | "success" | "error">("idle");
const errorKey = ref("formError");

const onSubmit = async () => {
  if (status.value === "sending") return;
  status.value = "sending";
  errorKey.value = "formError";

  try {
    await $fetch("/api/contact", {
      method: "POST",
      body: { ...form },
    });
    status.value = "success";
    form.name = "";
    form.email = "";
    form.message = "";
  } catch (error: any) {
    const code = Number(error?.statusCode || error?.status || 0);
    errorKey.value =
      code === 422 ? "formInvalid" : code === 429 ? "formRate" : "formError";
    status.value = "error";
  }
};
</script>

<template>
  <section id="contact" class="contact-field section-pad">
    <div class="container-page">
      <div class="grid items-start gap-12 lg:grid-cols-[minmax(0,34rem)_1fr] lg:gap-20">
        <div>
          <h2
            v-reveal
            class="max-w-[12ch] text-[3.25rem] font-bold leading-[0.97] tracking-[-0.03em] sm:text-7xl"
          >
            {{ trans("contactTitle") }}
          </h2>
          <p v-reveal="1" class="mt-6 max-w-xl text-lg leading-relaxed">
            {{ trans("contactCopy") }}
          </p>

          <form class="contact-form mt-10" novalidate @submit.prevent="onSubmit">
            <label class="contact-field-label">
              <span>{{ trans("formName") }}</span>
              <input
                v-model="form.name"
                type="text"
                name="name"
                autocomplete="name"
                required
                maxlength="80"
                :disabled="status === 'sending'"
              />
            </label>

            <label class="contact-field-label">
              <span>{{ trans("formEmail") }}</span>
              <input
                v-model="form.email"
                type="email"
                name="email"
                autocomplete="email"
                required
                maxlength="160"
                :disabled="status === 'sending'"
              />
            </label>

            <label class="contact-field-label">
              <span>{{ trans("formMessage") }}</span>
              <textarea
                v-model="form.message"
                name="message"
                required
                rows="5"
                maxlength="4000"
                :disabled="status === 'sending'"
              ></textarea>
            </label>

            <label class="contact-honey" aria-hidden="true">
              Company
              <input v-model="form.company" type="text" name="company" tabindex="-1" autocomplete="off" />
            </label>

            <div class="flex flex-wrap items-center gap-4">
              <button type="submit" class="contact-submit" :disabled="status === 'sending'">
                {{ status === "sending" ? trans("formSending") : trans("formSend") }}
              </button>
              <p
                v-if="status === 'success' || status === 'error'"
                class="contact-status"
                :class="{ 'is-error': status === 'error' }"
                role="status"
              >
                {{ status === "success" ? trans("formSuccess") : trans(errorKey) }}
              </p>
            </div>
          </form>
        </div>

        <div v-reveal="2" class="lg:pt-4">
          <a :href="'mailto:' + RRSS.emailFour" class="contact-mail">
            {{ RRSS.emailFour }}
          </a>

          <ul class="m-0 mt-8 flex list-none flex-wrap gap-3 p-0">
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
                :href="RRSS.instagram"
                target="_blank"
                rel="noopener noreferrer"
                class="contact-pill"
              >
                <font-awesome-icon icon="fa-brands fa-instagram" />
                Instagram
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
            </li>
            <li>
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
      </div>
    </div>
  </section>
</template>
