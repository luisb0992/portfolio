import { onMounted, onBeforeUnmount, nextTick, type Ref } from "vue";
import gsap from "gsap";
import { prefersReducedMotion } from "@/composables/useGsap";
import { motionDur, motionEase } from "@/composables/motion";

/**
 * Entrada del caso de proyecto tras View Transition (continuidad).
 */
export const useCaseEntrance = (root: Ref<HTMLElement | null>) => {
  let ctx: gsap.Context | undefined;

  onMounted(async () => {
    await nextTick();
    if (!root.value || prefersReducedMotion()) return;

    // Espera a que termine la VT antes de coreografiar el copy
    await new Promise<void>((resolve) => {
      if (!document.startViewTransition) {
        requestAnimationFrame(() => resolve());
        return;
      }
      window.setTimeout(() => resolve(), 420);
    });

    ctx = gsap.context(() => {
      const back = root.value!.querySelector<HTMLElement>("[data-case-back]");
      const year = root.value!.querySelector<HTMLElement>("[data-case-year]");
      const title = root.value!.querySelector<HTMLElement>("[data-case-title]");
      const body = root.value!.querySelectorAll<HTMLElement>("[data-case-body]");
      const chips = root.value!.querySelectorAll<HTMLElement>("[data-case-chip]");
      const actions = root.value!.querySelector<HTMLElement>("[data-case-actions]");

      const tl = gsap.timeline({ defaults: { ease: motionEase.out } });

      if (back) {
        gsap.set(back, { autoAlpha: 0, x: -12 });
        tl.to(back, { autoAlpha: 1, x: 0, duration: 0.45 }, 0);
      }
      if (year) {
        gsap.set(year, { autoAlpha: 0, y: 10 });
        tl.to(year, { autoAlpha: 1, y: 0, duration: 0.4 }, 0.05);
      }
      if (title) {
        gsap.set(title, { autoAlpha: 0, y: 28, filter: "blur(6px)" });
        tl.to(
          title,
          {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: motionDur.case,
            clearProps: "filter,transform",
          },
          0.1
        );
      }
      if (body.length) {
        gsap.set(body, { autoAlpha: 0, y: 20 });
        tl.to(
          body,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            clearProps: "transform",
          },
          "-=0.35"
        );
      }
      if (chips.length) {
        gsap.set(chips, { autoAlpha: 0, y: 12, scale: 0.96 });
        tl.to(
          chips,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.45,
            stagger: 0.04,
            clearProps: "transform",
          },
          "-=0.4"
        );
      }
      if (actions) {
        gsap.set(actions, { autoAlpha: 0, y: 14 });
        tl.to(
          actions,
          { autoAlpha: 1, y: 0, duration: 0.5, clearProps: "transform" },
          "-=0.25"
        );
      }
    }, root.value);
  });

  onBeforeUnmount(() => {
    ctx?.revert();
  });
};
