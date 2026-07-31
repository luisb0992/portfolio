import { onMounted, onBeforeUnmount, nextTick, watch, type Ref } from "vue";
import gsap from "gsap";
import { isFinePointer, prefersReducedMotion } from "@/composables/useGsap";
import { motionEase } from "@/composables/motion";

/**
 * Hover cinematográfico en media de proyectos (solo pointer fino).
 */
export const useProjectMediaMotion = (
  root: Ref<HTMLElement | null>,
  deps?: Ref<unknown>
) => {
  let cleanups: Array<() => void> = [];

  const unbind = () => {
    cleanups.forEach((fn) => fn());
    cleanups = [];
  };

  const bind = async () => {
    await nextTick();
    unbind();
    if (!root.value || prefersReducedMotion() || !isFinePointer()) return;

    root.value
      .querySelectorAll<HTMLElement>(".project-item__media")
      .forEach((media) => {
        const img = media.querySelector<HTMLElement>(".lazy-image__img, img");
        if (!img) return;

        const onEnter = () => {
          gsap.to(img, {
            scale: 1.06,
            duration: 0.85,
            ease: motionEase.out,
            overwrite: "auto",
          });
          gsap.to(media, {
            y: -4,
            duration: 0.55,
            ease: motionEase.soft,
            overwrite: "auto",
          });
        };

        const onLeave = () => {
          gsap.to(img, {
            scale: 1,
            duration: 0.75,
            ease: motionEase.out,
            overwrite: "auto",
          });
          gsap.to(media, {
            y: 0,
            duration: 0.6,
            ease: motionEase.out,
            overwrite: "auto",
          });
        };

        media.addEventListener("mouseenter", onEnter);
        media.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          media.removeEventListener("mouseenter", onEnter);
          media.removeEventListener("mouseleave", onLeave);
          gsap.set([media, img], { clearProps: "transform" });
        });
      });
  };

  onMounted(bind);
  if (deps) watch(deps, () => bind());
  onBeforeUnmount(unbind);
};
