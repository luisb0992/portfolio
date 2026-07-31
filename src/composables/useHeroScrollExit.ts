import { onMounted, onBeforeUnmount, nextTick, type Ref } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/composables/useGsap";

if (import.meta.client) {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * El hero se disuelve al hacer scroll — puente hacia Proyectos.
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
      const nebula = root.value!.querySelector<HTMLElement>(".hero-nebula");

      if (content) {
        gsap.to(content, {
          y: -64,
          scale: 0.96,
          autoAlpha: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root.value!,
            start: "top top",
            end: "80% top",
            scrub: 0.7,
          },
        });
      }

      if (atmosphere) {
        gsap.to(atmosphere, {
          y: 36,
          scale: 1.04,
          autoAlpha: 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: root.value!,
            start: "top top",
            end: "bottom top",
            scrub: 0.85,
          },
        });
      }

      if (nebula) {
        gsap.to(nebula, {
          scale: 1.08,
          filter: "blur(2px)",
          ease: "none",
          scrollTrigger: {
            trigger: root.value!,
            start: "top top",
            end: "bottom top",
            scrub: 0.9,
          },
        });
      }
    }, root.value);
  });

  onBeforeUnmount(() => {
    ctx?.revert();
  });
};
