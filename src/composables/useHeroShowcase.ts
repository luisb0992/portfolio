import { onMounted, onBeforeUnmount, nextTick, watch, type Ref } from "vue";
import gsap from "gsap";
import SplitType from "split-type";
import { lang } from "@/lang/config";
import { prefersReducedMotion } from "@/composables/useGsap";
import { motionEase } from "@/composables/motion";
import { bindMagneticButtons } from "@/composables/useMagnetic";

type SplitInstance = InstanceType<typeof SplitType>;

/**
 * Entrada del hero: rápida, sin blur/filter pesados.
 */
export const useHeroShowcase = (root: Ref<HTMLElement | null>) => {
  let ctx: gsap.Context | undefined;
  let titleSplit: SplitInstance | undefined;
  let roleSplit: SplitInstance | undefined;
  let safetyTimer: ReturnType<typeof setTimeout> | undefined;
  let mm: gsap.MatchMedia | undefined;

  const cleanupSplits = () => {
    titleSplit?.revert();
    roleSplit?.revert();
    titleSplit = undefined;
    roleSplit = undefined;
  };

  const markReady = () => {
    root.value?.classList.add("hero-ready");
  };

  const showStatic = () => {
    if (!root.value) return;
    root.value
      .querySelectorAll<HTMLElement>(
        ".hero-brand, .hero-title, .hero-role, .hero-about, .hero-meta, .hero-actions, .hero-btn, .hero-social, .hero-scroll, .hero-line, .hero-logo-wrap, .hero-nebula"
      )
      .forEach((el) => {
        gsap.set(el, { clearProps: "all" });
        el.style.opacity = "1";
        el.style.visibility = "visible";
        el.style.transform = "none";
      });
    markReady();
  };

  const wrapWords = (el: HTMLElement | null, splitRef: "title" | "role") => {
    if (!el) return;
    const split = new SplitType(el, { types: "words", tagName: "span" });
    if (splitRef === "title") titleSplit = split;
    else roleSplit = split;

    split.words?.forEach((word) => {
      const mask = document.createElement("span");
      mask.className = "hero-mask";
      word.parentNode?.insertBefore(mask, word);
      mask.appendChild(word);
    });
  };

  const run = async () => {
    await nextTick();
    if (safetyTimer) clearTimeout(safetyTimer);
    mm?.revert();
    ctx?.revert();
    cleanupSplits();
    ctx = undefined;
    mm = undefined;

    if (!root.value) return;

    root.value.classList.remove("hero-ready");

    if (prefersReducedMotion()) {
      showStatic();
      return;
    }

    wrapWords(root.value.querySelector<HTMLElement>(".hero-title"), "title");
    wrapWords(root.value.querySelector<HTMLElement>(".hero-role"), "role");

    ctx = gsap.context((self) => {
      const titleWords = titleSplit?.words ?? [];
      const roleWords = roleSplit?.words ?? [];
      const logoWrap = root.value!.querySelector<HTMLElement>(".hero-logo-wrap");

      gsap.set(
        ".hero-brand, .hero-about, .hero-meta, .hero-actions, .hero-social, .hero-scroll",
        { autoAlpha: 0 }
      );
      gsap.set(".hero-line", {
        scaleX: 0,
        autoAlpha: 1,
        transformOrigin: "center center",
      });
      gsap.set(".hero-title, .hero-role", { autoAlpha: 1 });
      gsap.set(".hero-nebula", { autoAlpha: 0 });

      if (logoWrap) gsap.set(logoWrap, { autoAlpha: 0, y: 12 });
      if (titleWords.length) gsap.set(titleWords, { yPercent: 110 });
      if (roleWords.length) gsap.set(roleWords, { yPercent: 110 });

      const tl = gsap.timeline({
        defaults: { ease: motionEase.out },
        onComplete: () => {
          gsap.set(
            ".hero-brand, .hero-about, .hero-meta, .hero-actions, .hero-social, .hero-scroll, .hero-btn, .hero-logo-wrap",
            { clearProps: "transform" }
          );
          markReady();
          bindMagneticButtons(
            self,
            root.value!,
            ".hero-cta--magnetic",
            "medium"
          );
        },
      });

      tl.to(".hero-nebula", { autoAlpha: 1, duration: 0.7 }, 0);

      if (logoWrap) {
        tl.to(logoWrap, { autoAlpha: 1, y: 0, duration: 0.55 }, 0.05);
      }

      tl.to(".hero-brand", { autoAlpha: 1, duration: 0.45 }, 0.1).to(
        ".hero-line",
        { scaleX: 1, duration: 0.55, ease: motionEase.inOut },
        "-=0.25"
      );

      if (titleWords.length) {
        tl.to(
          titleWords,
          {
            yPercent: 0,
            duration: 0.85,
            stagger: 0.04,
          },
          "-=0.2"
        );
      }

      if (roleWords.length) {
        tl.to(
          roleWords,
          {
            yPercent: 0,
            duration: 0.65,
            stagger: 0.03,
          },
          "-=0.55"
        );
      }

      tl.to(".hero-about", { autoAlpha: 1, duration: 0.45 }, "-=0.3")
        .to(".hero-meta", { autoAlpha: 1, duration: 0.35 }, "-=0.25")
        .to(".hero-actions", { autoAlpha: 1, duration: 0.4 }, "-=0.2")
        .to(".hero-social", { autoAlpha: 1, duration: 0.3 }, "-=0.2")
        .to(".hero-scroll", { autoAlpha: 1, duration: 0.3 }, "-=0.15");

      mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (pointer: fine)", () => {
        gsap.to(".hero-scroll", {
          y: 6,
          duration: 1.6,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: 1.2,
        });
      });
    }, root.value);

    safetyTimer = setTimeout(() => {
      if (!root.value?.classList.contains("hero-ready")) {
        showStatic();
      }
    }, 2200);
  };

  onMounted(run);

  watch(
    () => lang.lang,
    async () => {
      await nextTick();
      run();
    }
  );

  onBeforeUnmount(() => {
    if (safetyTimer) clearTimeout(safetyTimer);
    mm?.revert();
    ctx?.revert();
    cleanupSplits();
  });
};
