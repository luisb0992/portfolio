import { onMounted, onBeforeUnmount, nextTick, watch, type Ref } from "vue";
import gsap from "gsap";
import SplitType from "split-type";
import { lang } from "@/lang/config";
import { isFinePointer, prefersReducedMotion } from "@/composables/useGsap";
import { motionDur, motionEase } from "@/composables/motion";
import { bindMagneticButtons } from "@/composables/useMagnetic";

type SplitInstance = InstanceType<typeof SplitType>;

/**
 * Momento focal del portfolio: máscaras de palabra + composición calmada.
 */
export const useHeroShowcase = (root: Ref<HTMLElement | null>) => {
  let ctx: gsap.Context | undefined;
  let titleSplit: SplitInstance | undefined;
  let roleSplit: SplitInstance | undefined;
  let mouseMoveHandler: ((event: MouseEvent) => void) | undefined;
  let mouseLeaveHandler: (() => void) | undefined;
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
        el.style.filter = "";
        el.style.clipPath = "";
      });
    markReady();
  };

  const bindParallax = () => {
    if (!root.value || !isFinePointer()) return;

    const nebula = root.value.querySelector<HTMLElement>(".hero-nebula");

    mouseMoveHandler = (event: MouseEvent) => {
      if (!root.value || !nebula) return;
      const rect = root.value.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;

      gsap.to(nebula, {
        x: nx * 18,
        y: ny * 12,
        duration: 1.25,
        ease: motionEase.soft,
        overwrite: "auto",
      });
    };

    mouseLeaveHandler = () => {
      if (!nebula) return;
      gsap.to(nebula, {
        x: 0,
        y: 0,
        duration: 1.25,
        ease: motionEase.out,
        overwrite: "auto",
      });
    };

    root.value.addEventListener("mousemove", mouseMoveHandler);
    root.value.addEventListener("mouseleave", mouseLeaveHandler);
  };

  const unbindParallax = () => {
    if (root.value && mouseMoveHandler) {
      root.value.removeEventListener("mousemove", mouseMoveHandler);
    }
    if (root.value && mouseLeaveHandler) {
      root.value.removeEventListener("mouseleave", mouseLeaveHandler);
    }
    mouseMoveHandler = undefined;
    mouseLeaveHandler = undefined;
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
    unbindParallax();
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
      gsap.set(".hero-nebula", { autoAlpha: 0, scale: 1.06 });

      if (logoWrap) {
        gsap.set(logoWrap, {
          autoAlpha: 0,
          scale: 0.88,
          filter: "blur(8px)",
        });
      }

      if (titleWords.length) gsap.set(titleWords, { yPercent: 115 });
      if (roleWords.length) gsap.set(roleWords, { yPercent: 115 });

      const tl = gsap.timeline({
        defaults: { ease: motionEase.out },
        onComplete: () => {
          gsap.set(
            ".hero-brand, .hero-about, .hero-meta, .hero-actions, .hero-social, .hero-scroll, .hero-btn, .hero-logo-wrap, .hero-nebula",
            { clearProps: "transform,filter" }
          );
          markReady();
          bindMagneticButtons(self, root.value!, ".hero-cta--magnetic", "strong");
        },
      });

      tl.to(
        ".hero-nebula",
        { autoAlpha: 1, scale: 1, duration: 1.35, ease: motionEase.soft },
        0
      );

      if (logoWrap) {
        tl.to(
          logoWrap,
          {
            autoAlpha: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.95,
          },
          0.12
        );
      }

      tl.to(".hero-brand", { autoAlpha: 1, duration: 0.7 }, 0.18).to(
        ".hero-line",
        { scaleX: 1, duration: motionDur.line, ease: motionEase.inOut },
        "-=0.4"
      );

      if (titleWords.length) {
        tl.to(
          titleWords,
          {
            yPercent: 0,
            duration: motionDur.hero,
            stagger: 0.055,
            ease: motionEase.out,
          },
          "-=0.35"
        );
      }

      if (roleWords.length) {
        tl.to(
          roleWords,
          {
            yPercent: 0,
            duration: motionDur.word,
            stagger: 0.035,
            ease: motionEase.out,
          },
          "-=0.7"
        );
      }

      tl.to(".hero-about", { autoAlpha: 1, duration: 0.7 }, "-=0.4")
        .to(".hero-meta", { autoAlpha: 1, duration: 0.5 }, "-=0.38")
        .to(".hero-actions", { autoAlpha: 1, duration: 0.6 }, "-=0.32")
        .to(".hero-social", { autoAlpha: 1, duration: 0.45 }, "-=0.3")
        .to(".hero-scroll", { autoAlpha: 1, duration: 0.4 }, "-=0.3");

      mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (pointer: fine)", () => {
        gsap.to(".hero-scroll", {
          y: 7,
          duration: 1.9,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: 2,
        });
      });
    }, root.value);

    bindParallax();

    safetyTimer = setTimeout(() => {
      if (!root.value?.classList.contains("hero-ready")) {
        showStatic();
      }
    }, 3200);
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
    unbindParallax();
    mm?.revert();
    ctx?.revert();
    cleanupSplits();
  });
};
