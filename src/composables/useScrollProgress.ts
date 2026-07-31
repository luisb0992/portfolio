import { onMounted, onBeforeUnmount, nextTick, type Ref } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/composables/useGsap";

if (import.meta.client) {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Barra de progreso de scroll (feedback continuo de lectura).
 */
export const useScrollProgress = (bar: Ref<HTMLElement | null>) => {
  let ctx: gsap.Context | undefined;

  onMounted(async () => {
    await nextTick();
    if (!bar.value || prefersReducedMotion()) {
      if (bar.value) gsap.set(bar.value, { scaleX: 0 });
      return;
    }

    ctx = gsap.context(() => {
      gsap.set(bar.value!, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      gsap.to(bar.value!, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "max",
          scrub: 0.35,
        },
      });
    });
  });

  onBeforeUnmount(() => {
    ctx?.revert();
  });
};
