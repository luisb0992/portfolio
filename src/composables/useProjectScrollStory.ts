import { onMounted, onBeforeUnmount, nextTick, watch, type Ref } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/composables/useGsap";
import { motionScroll } from "@/composables/motion";

if (import.meta.client) {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Scroll storytelling por proyecto: clip + parallax ligados al scroll.
 * Rangos cortos y scrub bajo para evitar lag/saltos con Lenis.
 */
export const useProjectScrollStory = (
  root: Ref<HTMLElement | null>,
  deps?: Ref<unknown>
) => {
  let ctx: gsap.Context | undefined;
  let mm: gsap.MatchMedia | undefined;
  let safetyTimer: ReturnType<typeof setTimeout> | undefined;

  const showStatic = (items: HTMLElement[]) => {
    items.forEach((item) => {
      const media = item.querySelector<HTMLElement>(".project-item__media");
      const body = item.querySelector<HTMLElement>(".project-item__body");
      const img = item.querySelector<HTMLElement>(
        ".project-item__media .lazy-image__img, .project-item__media img"
      );
      [item, media, body, img].forEach((el) => {
        if (!el) return;
        gsap.set(el, {
          clearProps: "opacity,visibility,transform,clipPath,filter",
        });
        el.style.opacity = "1";
        el.style.visibility = "visible";
        el.style.transform = "none";
        el.style.clipPath = "";
        el.style.filter = "";
      });
    });
  };

  const run = async () => {
    await nextTick();
    if (safetyTimer) clearTimeout(safetyTimer);
    mm?.revert();
    ctx?.revert();
    mm = undefined;
    ctx = undefined;

    if (!root.value) return;

    const items = Array.from(
      root.value.querySelectorAll<HTMLElement>(".project-item")
    );
    if (!items.length) return;

    if (prefersReducedMotion()) {
      showStatic(items);
      return;
    }

    ctx = gsap.context(() => {
      mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (media) => {
          if (media.conditions?.reduce) {
            showStatic(items);
            return;
          }

          const isDesktop = Boolean(media.conditions?.isDesktop);
          const scrub = isDesktop ? 0.55 : 0.35;

          items.forEach((item, index) => {
            const mediaEl = item.querySelector<HTMLElement>(
              ".project-item__media"
            );
            const body = item.querySelector<HTMLElement>(".project-item__body");
            const img = item.querySelector<HTMLElement>(
              ".project-item__media .lazy-image__img, .project-item__media img"
            );
            const even = index % 2 === 1;

            if (mediaEl) {
              gsap.fromTo(
                mediaEl,
                {
                  clipPath: isDesktop
                    ? "inset(12% 6% 12% 6% round 12px)"
                    : "inset(8% 3% 8% 3% round 10px)",
                  scale: isDesktop ? 1.08 : 1.04,
                  autoAlpha: 0.55,
                },
                {
                  clipPath: "inset(0% 0% 0% 0% round 12px)",
                  scale: 1,
                  autoAlpha: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: item,
                    start: "top 92%",
                    end: "top 58%",
                    scrub,
                    invalidateOnRefresh: true,
                  },
                }
              );
            }

            if (img && isDesktop) {
              gsap.fromTo(
                img,
                { yPercent: even ? -5 : 5, scale: 1.1 },
                {
                  yPercent: 0,
                  scale: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: item,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.8,
                    invalidateOnRefresh: true,
                  },
                }
              );
            }

            if (body) {
              gsap.fromTo(
                body,
                {
                  y: isDesktop ? 40 : 28,
                  x: isDesktop ? (even ? -24 : 24) : 0,
                  autoAlpha: 0,
                },
                {
                  y: 0,
                  x: 0,
                  autoAlpha: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: item,
                    start: "top 90%",
                    end: "top 60%",
                    scrub,
                    invalidateOnRefresh: true,
                  },
                }
              );
            }
          });
        }
      );
    }, root.value);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    safetyTimer = setTimeout(() => {
      items.forEach((item) => {
        const body = item.querySelector<HTMLElement>(".project-item__body");
        if (
          body &&
          Number.parseFloat(getComputedStyle(body).opacity) < 0.05
        ) {
          showStatic([item]);
        }
      });
    }, 2800);
  };

  onMounted(run);
  if (deps) {
    watch(deps, () => {
      run();
    });
  }

  onBeforeUnmount(() => {
    if (safetyTimer) clearTimeout(safetyTimer);
    mm?.revert();
    ctx?.revert();
  });

  return { refresh: run };
};
