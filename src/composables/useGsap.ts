import { onMounted, onBeforeUnmount, nextTick, type Ref } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (import.meta.client) {
  gsap.registerPlugin(ScrollTrigger);
}

export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Reveal al entrar en viewport (secciones / cards).
 */
export const useScrollReveal = (
  root: Ref<HTMLElement | null>,
  selector = "[data-reveal]"
) => {
  let ctx: gsap.Context | undefined;

  onMounted(async () => {
    await nextTick();
    if (!root.value || prefersReducedMotion()) {
      root.value
        ?.querySelectorAll<HTMLElement>(selector)
        .forEach((el) => {
          el.style.opacity = "1";
        });
      return;
    }

    ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
        gsap.set(el, { y: 40, opacity: 0 });
        gsap.to(el, {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none none",
            once: true,
          },
        });
      });
    }, root.value);

    // Recalcular tras layout (filtros, fuentes, etc.)
    requestAnimationFrame(() => ScrollTrigger.refresh());
  });

  onBeforeUnmount(() => {
    ctx?.revert();
  });
};

/**
 * Stagger de cards (proyectos / skills) al entrar en viewport.
 */
export const useStaggerReveal = (
  root: Ref<HTMLElement | null>,
  selector = "[data-stagger]"
) => {
  let ctx: gsap.Context | undefined;

  const run = async () => {
    await nextTick();
    ctx?.revert();
    if (!root.value) return;

    const items = root.value.querySelectorAll<HTMLElement>(selector);
    if (!items.length) return;

    if (prefersReducedMotion()) {
      items.forEach((el) => {
        el.style.opacity = "1";
      });
      return;
    }

    ctx = gsap.context(() => {
      gsap.set(items, { opacity: 0, y: 40, scale: 0.97 });
      gsap.to(items, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.7,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: root.value,
          start: "top 88%",
          once: true,
        },
      });
    }, root.value);

    ScrollTrigger.refresh();
  };

  onMounted(run);

  onBeforeUnmount(() => {
    ctx?.revert();
  });

  return { refresh: run };
};

export { gsap, ScrollTrigger };
