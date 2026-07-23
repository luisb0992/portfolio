import {
  onMounted,
  onBeforeUnmount,
  nextTick,
  type Ref,
} from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionDur, motionEase, motionScroll } from "@/composables/motion";

if (import.meta.client) {
  gsap.registerPlugin(ScrollTrigger);
}

export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const revealVisible = (els: HTMLElement[]) => {
  els.forEach((el) => {
    gsap.set(el, { clearProps: "opacity,visibility,transform" });
    el.style.opacity = "1";
    el.style.visibility = "visible";
    el.style.transform = "none";
  });
};

const isStuckHidden = (el: HTMLElement) =>
  Number.parseFloat(getComputedStyle(el).opacity) < 0.05;

/**
 * Reveal al entrar en viewport (secciones / bloques).
 */
export const useScrollReveal = (
  root: Ref<HTMLElement | null>,
  selector = "[data-reveal]"
) => {
  let ctx: gsap.Context | undefined;
  let safetyTimer: ReturnType<typeof setTimeout> | undefined;

  onMounted(async () => {
    await nextTick();
    if (!root.value) return;

    const items = Array.from(
      root.value.querySelectorAll<HTMLElement>(selector)
    );
    if (!items.length) return;

    if (prefersReducedMotion()) {
      revealVisible(items);
      return;
    }

    ctx = gsap.context(() => {
      items.forEach((el) => {
        gsap.set(el, { y: 48, autoAlpha: 0 });
        gsap.to(el, {
          y: 0,
          autoAlpha: 1,
          duration: motionDur.reveal,
          ease: motionEase.out,
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: motionScroll.cardStart,
            once: true,
            toggleActions: "play none none none",
          },
        });
      });
    }, root.value);

    requestAnimationFrame(() => ScrollTrigger.refresh());
    safetyTimer = setTimeout(() => {
      revealVisible(items.filter(isStuckHidden));
    }, 1800);
  });

  onBeforeUnmount(() => {
    if (safetyTimer) clearTimeout(safetyTimer);
    ctx?.revert();
  });
};

/**
 * Stagger editorial de cards (proyectos / skills / experiencia).
 */
export const useStaggerReveal = (
  root: Ref<HTMLElement | null>,
  selector = "[data-stagger]"
) => {
  let ctx: gsap.Context | undefined;
  let safetyTimer: ReturnType<typeof setTimeout> | undefined;

  const run = async () => {
    await nextTick();
    if (safetyTimer) clearTimeout(safetyTimer);
    ctx?.revert();
    if (!root.value) return;

    const items = Array.from(
      root.value.querySelectorAll<HTMLElement>(selector)
    );
    if (!items.length) return;

    if (prefersReducedMotion()) {
      revealVisible(items);
      return;
    }

    ctx = gsap.context(() => {
      gsap.set(items, { y: 64, autoAlpha: 0 });
      gsap.to(items, {
        y: 0,
        autoAlpha: 1,
        duration: 1.05,
        stagger: 0.11,
        ease: motionEase.out,
        clearProps: "transform",
        scrollTrigger: {
          trigger: root.value,
          start: motionScroll.cardStart,
          once: true,
          toggleActions: "play none none none",
          invalidateOnRefresh: true,
        },
      });
    }, root.value);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    // Si ScrollTrigger no dispara (HMR / Lenis), no dejar el contenido oculto
    safetyTimer = setTimeout(() => {
      revealVisible(items.filter(isStuckHidden));
    }, 1800);
  };

  onMounted(run);

  onBeforeUnmount(() => {
    if (safetyTimer) clearTimeout(safetyTimer);
    ctx?.revert();
  });

  return { refresh: run };
};

export { gsap, ScrollTrigger };
