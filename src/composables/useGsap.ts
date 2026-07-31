import {
  onMounted,
  onBeforeUnmount,
  nextTick,
  type Ref,
} from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  motionDur,
  motionEase,
  motionScroll,
  motionStagger,
  type StaggerMode,
} from "@/composables/motion";

if (import.meta.client) {
  gsap.registerPlugin(ScrollTrigger);
}

export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isFinePointer = (): boolean =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine)").matches;

const revealVisible = (els: HTMLElement[]) => {
  els.forEach((el) => {
    gsap.set(el, { clearProps: "opacity,visibility,transform,clipPath,filter" });
    el.style.opacity = "1";
    el.style.visibility = "visible";
    el.style.transform = "none";
    el.style.clipPath = "";
    el.style.filter = "";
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
        gsap.set(el, { y: 40, autoAlpha: 0 });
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
    }, 2200);
  });

  onBeforeUnmount(() => {
    if (safetyTimer) clearTimeout(safetyTimer);
    ctx?.revert();
  });
};

type StaggerOptions = {
  mode?: StaggerMode;
  /** Si true, re-anima al filtrar; si false, solo revela (mejor UX en filtros). */
  animateOnRefresh?: boolean;
};

/**
 * Stagger editorial de cards (proyectos / skills / experiencia).
 */
export const useStaggerReveal = (
  root: Ref<HTMLElement | null>,
  selector = "[data-stagger]",
  options: StaggerOptions = {}
) => {
  const mode = options.mode ?? "rise";
  const animateOnRefresh = options.animateOnRefresh ?? true;
  let ctx: gsap.Context | undefined;
  let safetyTimer: ReturnType<typeof setTimeout> | undefined;
  let hasPlayed = false;

  const run = async (forceAnimate = false) => {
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
      hasPlayed = true;
      return;
    }

    const cfg = motionStagger[mode];
    const shouldAnimate = forceAnimate || animateOnRefresh || !hasPlayed;

    if (!shouldAnimate) {
      revealVisible(items);
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return;
    }

    ctx = gsap.context(() => {
      if (mode === "clip") {
        gsap.set(items, {
          autoAlpha: 0,
          y: cfg.y,
          clipPath: "inset(12% 0 12% 0)",
        });
        gsap.to(items, {
          autoAlpha: 1,
          y: 0,
          clipPath: "inset(0% 0 0% 0)",
          duration: cfg.duration,
          stagger: cfg.stagger,
          ease: motionEase.out,
          clearProps: "transform,clipPath",
          scrollTrigger: {
            trigger: root.value,
            start: motionScroll.cardStart,
            once: true,
            toggleActions: "play none none none",
            invalidateOnRefresh: true,
          },
          onComplete: () => {
            hasPlayed = true;
          },
        });
        return;
      }

      if (mode === "rail") {
        gsap.set(items, { autoAlpha: 0, x: -28, y: 12 });
        gsap.to(items, {
          autoAlpha: 1,
          x: 0,
          y: 0,
          duration: cfg.duration,
          stagger: cfg.stagger,
          ease: motionEase.out,
          clearProps: "transform",
          scrollTrigger: {
            trigger: root.value,
            start: motionScroll.cardStart,
            once: true,
            toggleActions: "play none none none",
            invalidateOnRefresh: true,
          },
          onComplete: () => {
            hasPlayed = true;
          },
        });
        return;
      }

      gsap.set(items, { y: cfg.y, autoAlpha: 0 });
      gsap.to(items, {
        y: 0,
        autoAlpha: 1,
        duration: cfg.duration,
        stagger: cfg.stagger,
        ease: motionEase.out,
        clearProps: "transform",
        scrollTrigger: {
          trigger: root.value,
          start: motionScroll.cardStart,
          once: true,
          toggleActions: "play none none none",
          invalidateOnRefresh: true,
        },
        onComplete: () => {
          hasPlayed = true;
        },
      });
    }, root.value);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    safetyTimer = setTimeout(() => {
      revealVisible(items.filter(isStuckHidden));
      hasPlayed = true;
    }, 2200);
  };

  onMounted(() => run(true));

  onBeforeUnmount(() => {
    if (safetyTimer) clearTimeout(safetyTimer);
    ctx?.revert();
  });

  return {
    refresh: () => run(false),
    replay: () => run(true),
  };
};

export { gsap, ScrollTrigger };
