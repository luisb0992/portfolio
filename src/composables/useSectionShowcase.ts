import {
  onMounted,
  onBeforeUnmount,
  nextTick,
  watch,
  type Ref,
} from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { lang } from "@/lang/config";
import { prefersReducedMotion } from "@/composables/useGsap";
import { motionDur, motionEase, motionScroll } from "@/composables/motion";

if (import.meta.client) {
  gsap.registerPlugin(ScrollTrigger);
}

type SplitInstance = InstanceType<typeof SplitType>;

/**
 * Secciones editoriales: máscaras, parallax scrub y reveals calmados.
 */
export const useSectionShowcase = (
  root: Ref<HTMLElement | null>,
  options: { magnetic?: string } = {}
) => {
  let ctx: gsap.Context | undefined;
  let titleSplit: SplitInstance | undefined;
  let safetyTimer: ReturnType<typeof setTimeout> | undefined;

  const cleanupSplit = () => {
    titleSplit?.revert();
    titleSplit = undefined;
  };

  const showStatic = () => {
    if (!root.value) return;
    root.value
      .querySelectorAll<HTMLElement>(
        ".section-header, .section-eyebrow, .section-title, .section-line, .section-subtitle, .section-orb, [data-reveal]"
      )
      .forEach((el: HTMLElement) => {
        gsap.set(el, { clearProps: "all" });
        el.style.opacity = "1";
        el.style.visibility = "visible";
        el.style.transform = "none";
      });
  };

  const bindMagnetic = (scope: gsap.Context, selector: string) => {
    if (!root.value) return;

    root.value.querySelectorAll<HTMLElement>(selector).forEach((btn: HTMLElement) => {
      const onMove = (event: MouseEvent) => {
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
          duration: 0.75,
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

  const run = async () => {
    await nextTick();
    if (safetyTimer) clearTimeout(safetyTimer);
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
      titleSplit.words?.forEach((word) => {
        const mask = document.createElement("span");
        mask.className = "section-mask";
        word.parentNode?.insertBefore(mask, word);
        mask.appendChild(word);
      });
    }

    ctx = gsap.context((self) => {
      const header = root.value!.querySelector<HTMLElement>(".section-header");
      const words = titleSplit?.words ?? [];
      const orbs = root.value!.querySelectorAll<HTMLElement>(".section-orb");
      const reveals = root.value!.querySelectorAll<HTMLElement>("[data-reveal]");
      const glowA = root.value!.querySelector<HTMLElement>(".section-glow--a");
      const glowB = root.value!.querySelector<HTMLElement>(".section-glow--b");

      if (header) {
        const eyebrow = header.querySelector<HTMLElement>(".section-eyebrow");
        const line = header.querySelector<HTMLElement>(".section-line");
        const subtitle = header.querySelector<HTMLElement>(".section-subtitle");

        if (eyebrow) gsap.set(eyebrow, { y: 20, autoAlpha: 0 });
        if (words.length) gsap.set(words, { yPercent: 115 });
        if (line) {
          gsap.set(line, {
            scaleX: 0,
            autoAlpha: 1,
            transformOrigin: "left center",
          });
        }
        if (subtitle) gsap.set(subtitle, { y: 22, autoAlpha: 0 });
        gsap.set(".section-title", { autoAlpha: 1 });

        const headerTl = gsap.timeline({
          defaults: { ease: motionEase.out },
          scrollTrigger: {
            trigger: header,
            start: motionScroll.headerStart,
            once: true,
            toggleActions: "play none none none",
            invalidateOnRefresh: true,
          },
        });

        if (eyebrow) {
          headerTl.to(eyebrow, { y: 0, autoAlpha: 1, duration: 0.7 }, 0);
        }

        if (words.length) {
          headerTl.to(
            words,
            {
              yPercent: 0,
              duration: motionDur.word,
              stagger: 0.08,
            },
            "-=0.35"
          );
        }

        if (line) {
          headerTl.to(
            line,
            { scaleX: 1, duration: motionDur.line, ease: motionEase.inOut },
            "-=0.55"
          );
        }

        if (subtitle) {
          headerTl.to(
            subtitle,
            { y: 0, autoAlpha: 1, duration: motionDur.reveal },
            "-=0.45"
          );
        }
      }

      reveals.forEach((el: HTMLElement) => {
        gsap.fromTo(
          el,
          { y: 48, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: motionDur.reveal,
            ease: motionEase.out,
            immediateRender: false,
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: motionScroll.cardStart,
              once: true,
              toggleActions: "play none none none",
            },
          }
        );
      });

      if (glowA) {
        gsap.fromTo(
          glowA,
          { y: 60 },
          {
            y: -60,
            ease: "none",
            scrollTrigger: {
              trigger: root.value!,
              start: motionScroll.parallaxStart,
              end: motionScroll.parallaxEnd,
              scrub: 1.2,
            },
          }
        );
      }

      if (glowB) {
        gsap.fromTo(
          glowB,
          { y: -40 },
          {
            y: 80,
            ease: "none",
            scrollTrigger: {
              trigger: root.value!,
              start: motionScroll.parallaxStart,
              end: motionScroll.parallaxEnd,
              scrub: 1.4,
            },
          }
        );
      }

      if (orbs.length) {
        gsap.set(orbs, { autoAlpha: 0 });
        gsap.to(orbs, {
          autoAlpha: 0.85,
          duration: 1.3,
          stagger: 0.15,
          ease: motionEase.soft,
          scrollTrigger: {
            trigger: root.value!,
            start: "top 80%",
            once: true,
          },
        });

        orbs.forEach((orb: HTMLElement, index: number) => {
          gsap.to(orb, {
            y: index % 2 === 0 ? -18 : 16,
            ease: "none",
            scrollTrigger: {
              trigger: root.value!,
              start: motionScroll.parallaxStart,
              end: motionScroll.parallaxEnd,
              scrub: 1 + index * 0.15,
            },
          });
        });
      }

      if (options.magnetic) {
        bindMagnetic(self, options.magnetic);
      }
    }, root.value);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    safetyTimer = setTimeout(() => {
      if (!root.value) return;
      const headerBits = root.value.querySelectorAll<HTMLElement>(
        ".section-eyebrow, .section-subtitle, .section-line, .section-title .word"
      );
      headerBits.forEach((el: HTMLElement) => {
        const opacity = Number.parseFloat(getComputedStyle(el).opacity);
        if (opacity < 0.05 || el.style.transform.includes("115")) {
          gsap.set(el, { y: 0, yPercent: 0, autoAlpha: 1, clearProps: "transform" });
        }
      });
    }, 2000);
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
    ctx?.revert();
    cleanupSplit();
  });
};
