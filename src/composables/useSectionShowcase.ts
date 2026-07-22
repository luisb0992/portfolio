import { onMounted, onBeforeUnmount, nextTick, watch, type Ref } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { lang } from "@/lang/config";
import { prefersReducedMotion } from "@/composables/useGsap";

gsap.registerPlugin(ScrollTrigger);

type SplitInstance = InstanceType<typeof SplitType>;

/**
 * Unifica animaciones de sección con el lenguaje visual del hero.
 */
export const useSectionShowcase = (
  root: Ref<HTMLElement | null>,
  options: { magnetic?: string } = {}
) => {
  let ctx: gsap.Context | undefined;
  let titleSplit: SplitInstance | undefined;

  const cleanupSplit = () => {
    titleSplit?.revert();
    titleSplit = undefined;
  };

  const showStatic = () => {
    if (!root.value) return;
    root.value
      .querySelectorAll<HTMLElement>(
        ".section-header, .section-eyebrow, .section-title, .section-line, .section-subtitle, .section-orb, [data-reveal], [data-stagger]"
      )
      .forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
  };

  const bindMagnetic = (scope: gsap.Context, selector: string) => {
    if (!root.value) return;

    root.value.querySelectorAll<HTMLElement>(selector).forEach((btn) => {
      const onMove = (event: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        gsap.to(btn, {
          x: x * 0.16,
          y: y * 0.2,
          duration: 0.35,
          ease: "power3.out",
        });
      };

      const onLeave = () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.55,
          ease: "elastic.out(1, 0.45)",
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

  const run = async () => {
    await nextTick();
    ctx?.revert();
    cleanupSplit();
    ctx = undefined;

    if (!root.value) return;

    if (prefersReducedMotion()) {
      showStatic();
      return;
    }

    const titleEl = root.value.querySelector<HTMLElement>(".section-title");
    if (titleEl) {
      titleSplit = new SplitType(titleEl, { types: "words", tagName: "span" });
    }

    ctx = gsap.context((self) => {
      const header = root.value!.querySelector<HTMLElement>(".section-header");
      const words = titleSplit?.words ?? [];
      const orbs = root.value!.querySelectorAll<HTMLElement>(".section-orb");
      const reveals = root.value!.querySelectorAll<HTMLElement>("[data-reveal]");

      if (header) {
        gsap.set(header.querySelector(".section-eyebrow"), { y: 16, opacity: 0 });
        gsap.set(words, { y: 28, opacity: 0 });
        gsap.set(header.querySelector(".section-line"), {
          scaleX: 0,
          opacity: 1,
          transformOrigin: "center",
        });
        gsap.set(header.querySelector(".section-subtitle"), { y: 16, opacity: 0 });
        gsap.set(".section-title", { opacity: 1 });

        const headerTl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: header,
            start: "top 88%",
            once: true,
          },
        });

        headerTl
          .to(header.querySelector(".section-eyebrow"), {
            y: 0,
            opacity: 1,
            duration: 0.5,
          })
          .to(
            words,
            { y: 0, opacity: 1, duration: 0.65, stagger: 0.06 },
            "-=0.25"
          )
          .to(
            header.querySelector(".section-line"),
            { scaleX: 1, duration: 0.55, ease: "power2.inOut" },
            "-=0.35"
          )
          .to(
            header.querySelector(".section-subtitle"),
            { y: 0, opacity: 1, duration: 0.55 },
            "-=0.25"
          );
      }

      reveals.forEach((el) => {
        gsap.set(el, { y: 32, opacity: 0 });
        gsap.to(el, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        });
      });

      if (orbs.length) {
        gsap.set(orbs, { opacity: 0, scale: 0.7 });
        gsap.to(orbs, {
          opacity: 1,
          scale: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: root.value!,
            start: "top 85%",
            once: true,
          },
        });

        gsap.to(".section-orb--1", {
          y: -12,
          duration: 4.8,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
        gsap.to(".section-orb--2", {
          y: 10,
          duration: 5.4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
        gsap.to(".section-orb--3", {
          y: -8,
          x: 6,
          duration: 6.2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });

        gsap.to(".section-glow--a", {
          x: 20,
          y: -12,
          duration: 10,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
        gsap.to(".section-glow--b", {
          x: -18,
          y: 14,
          duration: 12,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      }

      if (options.magnetic) {
        bindMagnetic(self, options.magnetic);
      }
    }, root.value);

    requestAnimationFrame(() => ScrollTrigger.refresh());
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
    ctx?.revert();
    cleanupSplit();
  });
};
