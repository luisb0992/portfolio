import { onMounted, onBeforeUnmount, nextTick, type Ref } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/composables/useGsap";

if (import.meta.client) {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Salida ligera del hero (solo transform/opacity, sin filter).
 */
export const useHeroScrollExit = (root: Ref<HTMLElement | null>) => {
  let ctx: gsap.Context | undefined;

  onMounted(async () => {
    await nextTick();
    if (!root.value || prefersReducedMotion()) return;

    ctx = gsap.context(() => {
      const content = root.value!.querySelector<HTMLElement>(
        ".hero > .relative.z-10"
      );
      const atmosphere = root.value!.querySelector<HTMLElement>(
        ".hero-atmosphere"
      );

      if (content) {
        gsap.to(content, {
          y: -40,
          autoAlpha: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root.value!,
            start: "top top",
            end: "70% top",
            scrub: 0.4,
          },
        });
      }

      if (atmosphere) {
        gsap.to(atmosphere, {
          y: 24,
          autoAlpha: 0.55,
          ease: "none",
          scrollTrigger: {
            trigger: root.value!,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }
    }, root.value);
  });

  onBeforeUnmount(() => {
    ctx?.revert();
  });
};
