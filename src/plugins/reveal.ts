import type { Directive } from "vue";

/**
 * v-reveal: entrada ligera al hacer scroll (opacity + translate en CSS).
 * - Un solo IntersectionObserver compartido.
 * - SSR: el atributo data-reveal viaja en el HTML; el CSS solo oculta con html.js-motion.
 * - prefers-reduced-motion: se muestra directo.
 * - Opcional: v-reveal="index" escalona con --i.
 * - v-reveal.fade: solo opacidad (sin desplazamiento) para variar el ritmo.
 */
let observer: IntersectionObserver | null = null;

const getObserver = () => {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).classList.add("is-revealed");
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  return observer;
};

const reveal: Directive<HTMLElement, number | undefined> = {
  created(el, binding) {
    el.setAttribute("data-reveal", binding.modifiers?.fade ? "fade" : "");
    if (typeof binding.value === "number") {
      el.style.setProperty("--i", String(Math.min(binding.value, 6)));
    }
  },
  mounted(el) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      el.classList.add("is-revealed");
      return;
    }
    getObserver().observe(el);
  },
  unmounted(el) {
    observer?.unobserve(el);
  },
  getSSRProps(binding) {
    const props: Record<string, string> = {
      "data-reveal": binding.modifiers?.fade ? "fade" : "",
    };
    if (typeof binding.value === "number") {
      props.style = `--i:${Math.min(binding.value, 6)}`;
    }
    return props;
  },
};

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive("reveal", reveal);
});
