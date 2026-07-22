/**
 * Archivo de configuración para los diferentes idiomas de la app
 *
 * @autor  Luis Annunziato: luisannunziato@gmail.com
 * @link https://luisan.dev
 */

import { reactive, ref, watch, type Ref } from "vue";
import type { Lang, Trans } from "./../Types/lang/config";
import localeES from "./es/app";
import localeUS from "./us/app";

const envLang =
  (import.meta as ImportMeta & { env?: Record<string, string> }).env
    ?.NUXT_PUBLIC_DEFAULT_LANG ||
  (import.meta as ImportMeta & { env?: Record<string, string> }).env
    ?.VITE_LANG ||
  "es";

export const lang: Lang = reactive({
  lang: envLang,
});

const data: Ref = ref([]);
data.value = localeES;

const syncDocumentLang = (code: string | boolean | undefined) => {
  if (typeof document === "undefined") return;
  document.documentElement.lang = code === "us" ? "en" : "es";
};

syncDocumentLang(lang.lang);

watch(
  () => lang.lang,
  (newVal) => {
    data.value = newVal == "es" ? localeES : localeUS;
    syncDocumentLang(newVal);
  }
);

const trans: Trans = reactive({
  locale: (val: string) => {
    return data.value[val] ?? val;
  },
});

export default trans.locale;
