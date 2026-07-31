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
import { bindMagneticButtons } from "@/composables/useMagnetic";

if (import.meta.client) {
  gsap.registerPlugin(ScrollTrigger);
}

type SplitInstance = InstanceType<typeof SplitType>;

export type SectionVariant = "mask" | "fade" | "draw";

type SectionOptions = {
  magnetic?: string;
  /** Ritmo distinto por sección — evita plantilla repetida. */
  variant?: SectionVariant;
  magneticStrength?: "strong" | "medium" | "soft";
};

/**
 * Headers editoriales + parallax ligero. Variantes por sección.
 */
export const useSectionShowcase = (
  root: Ref<HTMLElement | null>,
  options: SectionOptions = {}
) => {
  const variant = options.variant ?? "mask";
  let ctx: gsap.Context | undefined;
  let titleSplit: SplitInstance | undefined;
  let safetyTimer: ReturnType<typeof setTimeout> | undefined;
  let mm: gsap.MatchMedia | undefined;

  const cleanupSplit = () => {
    titleSplit?.revert();
    titleSplit = undefined;
  };

  const showStatic = () => {
    if (!root.value) return;
    root.value
      .querySelectorAll<HTMLElement>(
        ".section-header, .section-eyebrow, .section-title, .section-line, .section-subtitle, .section-orb, [data-reveal], [data-rail-line]"
      )
      .forEach((el: HTMLElement) => {
        gsap.set(el, { clearProps: "all" });
        el.style.opacity = "1";
        el.style.visibility = "visible";
        el.style.transform = "none";
        el.style.clipPath = "";
      });
  };

  const run = async () => {
    await nextTick();
    if (safetyTimer) clearTimeout(safetyTimer);
    mm?.revert();
    ctx?.revert();
    cleanupSplit();
    ctx = undefined;
    mm = undefined;

    if (!root.value) return;

    if (prefersReducedMotion()) {
      showStatic();
      return;
    }

    const titleEl = root.value.querySelector<HTMLElement>(".section-title");
    if (titleEl && variant === "mask") {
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
      const rail = root.value!.querySelector<HTMLElement>("[data-rail-line]");

      if (header) {
        const eyebrow = header.querySelector<HTMLElement>(".section-eyebrow");
        const line = header.querySelector<HTMLElement>(".section-line");
        const subtitle = header.querySelector<HTMLElement>(".section-subtitle");
        const title = header.querySelector<HTMLElement>(".section-title");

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

        if (variant === "fade") {
          if (eyebrow) gsap.set(eyebrow, { autoAlpha: 0, y: 12 });
          if (title) gsap.set(title, { autoAlpha: 0, y: 28, filter: "blur(6px)" });
          if (line) {
            gsap.set(line, {
              scaleX: 0,
              autoAlpha: 1,
              transformOrigin: "left center",
            });
          }
          if (subtitle) gsap.set(subtitle, { autoAlpha: 0, y: 16 });

          if (eyebrow) headerTl.to(eyebrow, { autoAlpha: 1, y: 0, duration: 0.55 }, 0);
          if (title) {
            headerTl.to(
              title,
              {
                autoAlpha: 1,
                y: 0,
                filter: "blur(0px)",
                duration: 0.9,
                clearProps: "filter,transform",
              },
              "-=0.25"
            );
          }
          if (line) {
            headerTl.to(
              line,
              { scaleX: 1, duration: motionDur.line, ease: motionEase.inOut },
              "-=0.5"
            );
          }
          if (subtitle) {
            headerTl.to(
              subtitle,
              { autoAlpha: 1, y: 0, duration: 0.75 },
              "-=0.4"
            );
          }
        } else if (variant === "draw") {
          if (eyebrow) gsap.set(eyebrow, { autoAlpha: 0, x: -16 });
          if (title) gsap.set(title, { autoAlpha: 0, clipPath: "inset(0 100% 0 0)" });
          if (line) {
            gsap.set(line, {
              scaleX: 0,
              autoAlpha: 1,
              transformOrigin: "left center",
            });
          }
          if (subtitle) gsap.set(subtitle, { autoAlpha: 0, y: 18 });

          if (eyebrow) {
            headerTl.to(eyebrow, { autoAlpha: 1, x: 0, duration: 0.6 }, 0);
          }
          if (title) {
            headerTl.to(
              title,
              {
                autoAlpha: 1,
                clipPath: "inset(0 0% 0 0)",
                duration: 1.05,
                clearProps: "clipPath",
              },
              "-=0.2"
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
              { autoAlpha: 1, y: 0, duration: 0.8 },
              "-=0.4"
            );
          }
        } else {
          // mask (default)
          if (eyebrow) gsap.set(eyebrow, { y: 18, autoAlpha: 0 });
          if (words.length) gsap.set(words, { yPercent: 115 });
          if (line) {
            gsap.set(line, {
              scaleX: 0,
              autoAlpha: 1,
              transformOrigin: "left center",
            });
          }
          if (subtitle) gsap.set(subtitle, { y: 20, autoAlpha: 0 });
          gsap.set(".section-title", { autoAlpha: 1 });

          if (eyebrow) {
            headerTl.to(eyebrow, { y: 0, autoAlpha: 1, duration: 0.65 }, 0);
          }
          if (words.length) {
            headerTl.to(
              words,
              {
                yPercent: 0,
                duration: motionDur.word,
                stagger: 0.07,
              },
              "-=0.3"
            );
          }
          if (line) {
            headerTl.to(
              line,
              { scaleX: 1, duration: motionDur.line, ease: motionEase.inOut },
              "-=0.5"
            );
          }
          if (subtitle) {
            headerTl.to(
              subtitle,
              { y: 0, autoAlpha: 1, duration: motionDur.reveal },
              "-=0.4"
            );
          }
        }
      }

      reveals.forEach((el: HTMLElement) => {
        gsap.fromTo(
          el,
          { y: 28, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.6,
            ease: motionEase.out,
            immediateRender: false,
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
              toggleActions: "play none none none",
            },
          }
        );
      });

      // Timeline rail: dibuja con el scroll (experiencia)
      if (rail) {
        gsap.set(rail, {
          scaleY: 0,
          transformOrigin: "top center",
        });
        gsap.to(rail, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.value!,
            start: "top 75%",
            end: "bottom 70%",
            scrub: 0.45,
          },
        });
      }

      mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        if (glowA) {
          gsap.fromTo(
            glowA,
            { y: 50 },
            {
              y: -50,
              ease: "none",
              scrollTrigger: {
                trigger: root.value!,
                start: motionScroll.parallaxStart,
                end: motionScroll.parallaxEnd,
                scrub: 1.15,
              },
            }
          );
        }
        if (glowB) {
          gsap.fromTo(
            glowB,
            { y: -36 },
            {
              y: 70,
              ease: "none",
              scrollTrigger: {
                trigger: root.value!,
                start: motionScroll.parallaxStart,
                end: motionScroll.parallaxEnd,
                scrub: 1.3,
              },
            }
          );
        }

        if (orbs.length) {
          gsap.set(orbs, { autoAlpha: 0 });
          gsap.to(orbs, {
            autoAlpha: 0.85,
            duration: 1.1,
            stagger: 0.12,
            ease: motionEase.soft,
            scrollTrigger: {
              trigger: root.value!,
              start: "top 80%",
              once: true,
            },
          });

          orbs.forEach((orb: HTMLElement, index: number) => {
            gsap.to(orb, {
              y: index % 2 === 0 ? -16 : 14,
              ease: "none",
              scrollTrigger: {
                trigger: root.value!,
                start: motionScroll.parallaxStart,
                end: motionScroll.parallaxEnd,
                scrub: 1 + index * 0.12,
              },
            });
          });
        }
      });

      if (options.magnetic) {
        bindMagneticButtons(
          self,
          root.value!,
          options.magnetic,
          options.magneticStrength ?? "medium"
        );
      }
    }, root.value);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    safetyTimer = setTimeout(() => {
      if (!root.value) return;
      const headerBits = root.value.querySelectorAll<HTMLElement>(
        ".section-eyebrow, .section-subtitle, .section-line, .section-title, .section-title .word"
      );
      headerBits.forEach((el: HTMLElement) => {
        const opacity = Number.parseFloat(getComputedStyle(el).opacity);
        if (opacity < 0.05) {
          gsap.set(el, {
            y: 0,
            x: 0,
            yPercent: 0,
            autoAlpha: 1,
            clearProps: "transform,clipPath,filter",
          });
        }
      });
    }, 2400);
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
    cleanupSplit();
  });
};
