import { onMounted, onBeforeUnmount, nextTick, type Ref } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/composables/useGsap";
import { motionEase } from "@/composables/motion";

if (import.meta.client) {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Skills: entrada rápida al entrar en viewport (sin scrub largo).
 */
export const useSkillsScrollStory = (root: Ref<HTMLElement | null>) => {
  let ctx: gsap.Context | undefined;

  onMounted(async () => {
    await nextTick();
    if (!root.value) return;

    const cards = Array.from(
      root.value.querySelectorAll<HTMLElement>("[data-stagger]")
    );
    if (!cards.length) return;

    if (prefersReducedMotion()) {
      cards.forEach((el) => {
        gsap.set(el, { clearProps: "all" });
        el.style.opacity = "1";
      });
      return;
    }

    ctx = gsap.context(() => {
      gsap.set(cards, { y: 32, autoAlpha: 0, scale: 0.97 });
      gsap.to(cards, {
        y: 0,
        autoAlpha: 1,
        scale: 1,
        duration: 0.65,
        stagger: 0.08,
        ease: motionEase.out,
        clearProps: "transform",
        scrollTrigger: {
          trigger: root.value,
          start: "top 82%",
          once: true,
        },
      });
    }, root.value);

    requestAnimationFrame(() => ScrollTrigger.refresh());
  });

  onBeforeUnmount(() => {
    ctx?.revert();
  });
};
