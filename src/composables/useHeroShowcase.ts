import { onMounted, onBeforeUnmount, nextTick, watch, type Ref } from "vue";
import gsap from "gsap";
import SplitType from "split-type";
import { lang } from "@/lang/config";
import { prefersReducedMotion } from "@/composables/useGsap";

type SplitInstance = InstanceType<typeof SplitType>;

/**
 * Hero premium: SplitType + GSAP (entrada, parallax, magnetic CTAs).
 */
export const useHeroShowcase = (root: Ref<HTMLElement | null>) => {
  let ctx: gsap.Context | undefined;
  let titleSplit: SplitInstance | undefined;
  let roleSplit: SplitInstance | undefined;
  let mouseMoveHandler: ((event: MouseEvent) => void) | undefined;
  let mouseLeaveHandler: (() => void) | undefined;

  const cleanupSplits = () => {
    titleSplit?.revert();
    roleSplit?.revert();
    titleSplit = undefined;
    roleSplit = undefined;
  };

  const showStatic = () => {
    if (!root.value) return;
    root.value
      .querySelectorAll<HTMLElement>(
        ".hero-brand, .hero-title, .hero-role, .hero-about, .hero-cta, .hero-scroll, .hero-line, .hero-orb"
      )
      .forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
  };

  const bindMagnetic = (scope: gsap.Context) => {
    if (!root.value) return;

    root.value.querySelectorAll<HTMLElement>(".hero-cta--magnetic").forEach((btn) => {
      const onMove = (event: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        gsap.to(btn, {
          x: x * 0.22,
          y: y * 0.28,
          duration: 0.35,
          ease: "power3.out",
        });
      };

      const onLeave = () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.45)" });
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
    const orbs = root.value.querySelectorAll<HTMLElement>(".hero-orb");
    const grid = root.value.querySelector<HTMLElement>(".hero-grid");

    mouseMoveHandler = (event: MouseEvent) => {
      if (!root.value) return;
      const rect = root.value.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;

      if (layerA) {
        gsap.to(layerA, {
          x: nx * 48,
          y: ny * 36,
          duration: 0.9,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
      if (layerB) {
        gsap.to(layerB, {
          x: nx * -56,
          y: ny * -40,
          duration: 1.1,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
      if (grid) {
        gsap.to(grid, {
          x: nx * -12,
          y: ny * -8,
          duration: 1,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
      orbs.forEach((orb, index) => {
        const intensity = (index + 1) * 10;
        gsap.to(orb, {
          x: nx * intensity,
          y: ny * intensity * 0.8,
          duration: 0.85,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
    };

    mouseLeaveHandler = () => {
      const targets = [layerA, layerB, grid, ...Array.from(orbs)].filter(
        Boolean
      ) as HTMLElement[];
      gsap.to(targets, {
        x: 0,
        y: 0,
        duration: 1.1,
        ease: "power3.out",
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
    unbindParallax();
    ctx?.revert();
    cleanupSplits();
    ctx = undefined;

    if (!root.value) return;

    if (prefersReducedMotion()) {
      showStatic();
      return;
    }

    const titleEl = root.value.querySelector<HTMLElement>(".hero-title");
    const roleEl = root.value.querySelector<HTMLElement>(".hero-role");

    if (titleEl) {
      titleSplit = new SplitType(titleEl, { types: "chars,words", tagName: "span" });
    }
    if (roleEl) {
      roleSplit = new SplitType(roleEl, { types: "words", tagName: "span" });
    }

    ctx = gsap.context((self) => {
      const chars = titleSplit?.chars ?? [];
      const words = roleSplit?.words ?? [];

      gsap.set(".hero-brand", { y: 28, opacity: 0, scale: 0.9 });
      gsap.set(".hero-line", { scaleX: 0, opacity: 1, transformOrigin: "center" });
      gsap.set(chars, { yPercent: 110, opacity: 0, rotateX: -40 });
      gsap.set(words, { y: 22, opacity: 0 });
      gsap.set(".hero-about", { y: 18, opacity: 0 });
      gsap.set(".hero-cta", { y: 16, opacity: 0 });
      gsap.set(".hero-scroll", { y: -8, opacity: 0 });
      gsap.set(".hero-orb", { opacity: 0, scale: 0.6 });
      gsap.set(".hero-title", { opacity: 1 });
      gsap.set(".hero-role", { opacity: 1 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(".hero-orb", {
        opacity: 1,
        scale: 1,
        duration: 0.9,
        stagger: 0.08,
        ease: "power2.out",
      })
        .to(".hero-brand", { y: 0, opacity: 1, scale: 1, duration: 0.75 }, "-=0.55")
        .to(".hero-line", { scaleX: 1, duration: 0.65, ease: "power2.inOut" }, "-=0.35")
        .to(
          chars,
          {
            yPercent: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.85,
            stagger: 0.018,
            ease: "power4.out",
          },
          "-=0.35"
        )
        .to(
          words,
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.05,
          },
          "-=0.45"
        )
        .to(".hero-about", { y: 0, opacity: 1, duration: 0.6 }, "-=0.35")
        .to(
          ".hero-cta",
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 },
          "-=0.3"
        )
        .to(".hero-scroll", { opacity: 1, y: 0, duration: 0.45 }, "-=0.15");

      gsap.to(".hero-glow--a", {
        x: 28,
        y: -18,
        duration: 9,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.to(".hero-glow--b", {
        x: -24,
        y: 20,
        duration: 11,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.to(".hero-orb--1", {
        y: -14,
        duration: 4.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
      gsap.to(".hero-orb--2", {
        y: 12,
        duration: 5.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
      gsap.to(".hero-orb--3", {
        y: -10,
        x: 8,
        duration: 6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.to(".hero-scroll", {
        y: 8,
        duration: 1.25,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1,
        delay: 1.6,
      });

      bindMagnetic(self);
    }, root.value);

    bindParallax();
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
    unbindParallax();
    ctx?.revert();
    cleanupSplits();
  });
};
