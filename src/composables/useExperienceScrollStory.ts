import { onMounted, onBeforeUnmount, nextTick, type Ref } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/composables/useGsap";
import { motionDur, motionEase } from "@/composables/motion";

if (import.meta.client) {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Experiencia: entrada rápida por item (once), sin scrub largo ni blur/3D.
 */
export const useExperienceScrollStory = (root: Ref<HTMLElement | null>) => {
  let ctx: gsap.Context | undefined;
  let safetyTimer: ReturnType<typeof setTimeout> | undefined;

  const showStatic = (els: HTMLElement[]) => {
    els.forEach((el) => {
      gsap.set(el, { clearProps: "all" });
      el.style.opacity = "1";
      el.style.visibility = "visible";
      el.style.transform = "none";
    });
  };

  onMounted(async () => {
    await nextTick();
    if (!root.value) return;

    const items = Array.from(
      root.value.querySelectorAll<HTMLElement>("[data-stagger]")
    );
    if (!items.length) return;

    const cards = items
      .map((item) => item.querySelector<HTMLElement>("article"))
      .filter(Boolean) as HTMLElement[];
    const dots = items
      .map((item) => item.querySelector<HTMLElement>("span.absolute"))
      .filter(Boolean) as HTMLElement[];

    if (prefersReducedMotion()) {
      showStatic([...cards, ...dots]);
      return;
    }

    ctx = gsap.context(() => {
      cards.forEach((card, index) => {
        gsap.set(card, { x: -20, y: 16, autoAlpha: 0 });
        gsap.to(card, {
          x: 0,
          y: 0,
          autoAlpha: 1,
          duration: 0.55,
          delay: Math.min(index * 0.04, 0.16),
          ease: motionEase.out,
          clearProps: "transform",
          scrollTrigger: {
            trigger: items[index],
            start: "top 86%",
            once: true,
            toggleActions: "play none none none",
          },
        });
      });

      dots.forEach((dot, index) => {
        gsap.set(dot, { scale: 0.55, autoAlpha: 0 });
        gsap.to(dot, {
          scale: 1,
          autoAlpha: 1,
          duration: motionDur.micro,
          ease: motionEase.out,
          clearProps: "transform",
          scrollTrigger: {
            trigger: items[index],
            start: "top 88%",
            once: true,
          },
        });
      });
    }, root.value);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    safetyTimer = setTimeout(() => {
      showStatic(
        [...cards, ...dots].filter(
          (el) => Number.parseFloat(getComputedStyle(el).opacity) < 0.05
        )
      );
    }, 2000);
  });

  onBeforeUnmount(() => {
    if (safetyTimer) clearTimeout(safetyTimer);
    ctx?.revert();
  });
};
