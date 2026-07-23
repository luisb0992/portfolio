import { onMounted, onBeforeUnmount, nextTick, watch, type Ref } from "vue";
import gsap from "gsap";
import SplitType from "split-type";
import { lang } from "@/lang/config";
import { prefersReducedMotion } from "@/composables/useGsap";
import { motionDur, motionEase } from "@/composables/motion";

type SplitInstance = InstanceType<typeof SplitType>;

/**
 * Hero editorial: máscaras de palabra, entrada calmada, sin saltos en CTAs.
 */
export const useHeroShowcase = (root: Ref<HTMLElement | null>) => {
  let ctx: gsap.Context | undefined;
  let titleSplit: SplitInstance | undefined;
  let roleSplit: SplitInstance | undefined;
  let mouseMoveHandler: ((event: MouseEvent) => void) | undefined;
  let mouseLeaveHandler: (() => void) | undefined;
  let safetyTimer: ReturnType<typeof setTimeout> | undefined;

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
        ".hero-brand, .hero-title, .hero-role, .hero-about, .hero-meta, .hero-actions, .hero-btn, .hero-social, .hero-scroll, .hero-line, .hero-orb"
      )
      .forEach((el) => {
        gsap.set(el, { clearProps: "all" });
        el.style.opacity = "1";
        el.style.visibility = "visible";
        el.style.transform = "none";
      });
    markReady();
  };

  const bindMagnetic = (scope: gsap.Context) => {
    if (!root.value) return;

    root.value
      .querySelectorAll<HTMLElement>(".hero-cta--magnetic")
      .forEach((btn) => {
        const onMove = (event: MouseEvent) => {
          if (!root.value?.classList.contains("hero-ready")) return;
          const rect = btn.getBoundingClientRect();
          const x = event.clientX - rect.left - rect.width / 2;
          const y = event.clientY - rect.top - rect.height / 2;
          gsap.to(btn, {
            x: x * 0.08,
            y: y * 0.1,
            duration: 0.55,
            ease: motionEase.soft,
            overwrite: "auto",
          });
        };

        const onLeave = () => {
          gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.7,
            ease: motionEase.out,
            overwrite: "auto",
          });
        };

        btn.addEventListener("mousemove", onMove);
        btn.addEventListener("mouseleave", onLeave);
        scope.add(() => {
          btn.removeEventListener("mousemove", onMove);
          btn.removeEventListener("mouseleave", onLeave);
        });
      });
  };

  const bindParallax = () => {
    if (!root.value) return;

    const layerA = root.value.querySelector<HTMLElement>(".hero-glow--a");
    const layerB = root.value.querySelector<HTMLElement>(".hero-glow--b");
    const grid = root.value.querySelector<HTMLElement>(".hero-grid");

    mouseMoveHandler = (event: MouseEvent) => {
      if (!root.value) return;
      const rect = root.value.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;

      if (layerA) {
        gsap.to(layerA, {
          x: nx * 28,
          y: ny * 20,
          duration: 1.35,
          ease: motionEase.soft,
          overwrite: "auto",
        });
      }
      if (layerB) {
        gsap.to(layerB, {
          x: nx * -34,
          y: ny * -24,
          duration: 1.55,
          ease: motionEase.soft,
          overwrite: "auto",
        });
      }
      if (grid) {
        gsap.to(grid, {
          x: nx * -8,
          y: ny * -5,
          duration: 1.45,
          ease: motionEase.soft,
          overwrite: "auto",
        });
      }
    };

    mouseLeaveHandler = () => {
      const targets = [layerA, layerB, grid].filter(Boolean) as HTMLElement[];
      gsap.to(targets, {
        x: 0,
        y: 0,
        duration: 1.4,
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

  const run = async () => {
    await nextTick();
    if (safetyTimer) clearTimeout(safetyTimer);
    unbindParallax();
    ctx?.revert();
    cleanupSplits();
    ctx = undefined;

    if (!root.value) return;

    root.value.classList.remove("hero-ready");

    if (prefersReducedMotion()) {
      showStatic();
      return;
    }

    const titleEl = root.value.querySelector<HTMLElement>(".hero-title");
    const roleEl = root.value.querySelector<HTMLElement>(".hero-role");

    if (titleEl) {
      titleSplit = new SplitType(titleEl, { types: "words", tagName: "span" });
      titleSplit.words?.forEach((word) => {
        const mask = document.createElement("span");
        mask.className = "hero-mask";
        word.parentNode?.insertBefore(mask, word);
        mask.appendChild(word);
      });
    }
    if (roleEl) {
      roleSplit = new SplitType(roleEl, { types: "words", tagName: "span" });
      roleSplit.words?.forEach((word) => {
        const mask = document.createElement("span");
        mask.className = "hero-mask";
        word.parentNode?.insertBefore(mask, word);
        mask.appendChild(word);
      });
    }

    ctx = gsap.context((self) => {
      const titleWords = titleSplit?.words ?? [];
      const roleWords = roleSplit?.words ?? [];

      // Bloques secundarios: solo fade (sin Y) → sin saltos de layout
      gsap.set(
        ".hero-brand, .hero-about, .hero-meta, .hero-actions, .hero-social, .hero-scroll",
        { autoAlpha: 0 }
      );
      gsap.set(".hero-line", {
        scaleX: 0,
        autoAlpha: 1,
        transformOrigin: "left center",
      });
      gsap.set(".hero-orb", { autoAlpha: 0 });
      gsap.set(".hero-title, .hero-role", { autoAlpha: 1 });

      if (titleWords.length) gsap.set(titleWords, { yPercent: 110 });
      if (roleWords.length) gsap.set(roleWords, { yPercent: 110 });

      const tl = gsap.timeline({
        defaults: { ease: motionEase.out },
        onComplete: () => {
          gsap.set(
            ".hero-brand, .hero-about, .hero-meta, .hero-actions, .hero-social, .hero-scroll, .hero-btn",
            { clearProps: "transform" }
          );
          markReady();
          bindMagnetic(self);
        },
      });

      tl.to(".hero-brand", { autoAlpha: 1, duration: 0.85 }, 0.05).to(
        ".hero-line",
        { scaleX: 1, duration: motionDur.line, ease: motionEase.inOut },
        "-=0.55"
      );

      if (titleWords.length) {
        tl.to(
          titleWords,
          {
            yPercent: 0,
            duration: motionDur.hero,
            stagger: 0.06,
            ease: motionEase.out,
          },
          "-=0.45"
        );
      }

      if (roleWords.length) {
        tl.to(
          roleWords,
          {
            yPercent: 0,
            duration: motionDur.word,
            stagger: 0.04,
            ease: motionEase.out,
          },
          "-=0.65"
        );
      }

      tl.to(".hero-about", { autoAlpha: 1, duration: 0.75 }, "-=0.45")
        .to(".hero-meta", { autoAlpha: 1, duration: 0.55 }, "-=0.4")
        .to(".hero-actions", { autoAlpha: 1, duration: 0.65 }, "-=0.35")
        .to(".hero-social", { autoAlpha: 1, duration: 0.5 }, "-=0.35")
        .to(
          ".hero-orb",
          {
            autoAlpha: 1,
            duration: 1.1,
            stagger: 0.1,
            ease: motionEase.soft,
          },
          "-=0.8"
        )
        .to(".hero-scroll", { autoAlpha: 1, duration: 0.45 }, "-=0.35");

      gsap.to(".hero-glow--a", {
        x: 18,
        y: -12,
        duration: 14,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.to(".hero-glow--b", {
        x: -16,
        y: 14,
        duration: 16,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.to(".hero-scroll", {
        y: 6,
        duration: 1.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 2.2,
      });
    }, root.value);

    bindParallax();

    safetyTimer = setTimeout(() => {
      if (!root.value?.classList.contains("hero-ready")) {
        showStatic();
      }
    }, 2800);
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
    ctx?.revert();
    cleanupSplits();
  });
};
