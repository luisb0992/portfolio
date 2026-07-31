import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/composables/useGsap";
import { motionLenis, motionScroll } from "@/composables/motion";
import { scrollToHashWhenReady } from "@/composables/useScrollToHash";

type ScrollToTarget = string | number | HTMLElement;

type ScrollToOptions = {
  offset?: number;
  immediate?: boolean;
  duration?: number;
};

export default defineNuxtPlugin((nuxtApp) => {
  gsap.registerPlugin(ScrollTrigger);

  let lenis: Lenis | null = null;
  let tickerFn: ((time: number) => void) | null = null;

  const destroyLenis = () => {
    if (tickerFn) {
      gsap.ticker.remove(tickerFn);
      tickerFn = null;
    }
    lenis?.destroy();
    lenis = null;
    document.documentElement.classList.remove("lenis", "lenis-smooth");
  };

  const scrollTo = (target: ScrollToTarget, options: ScrollToOptions = {}) => {
    const offset = options.offset ?? motionScroll.navOffset;

    if (!lenis) {
      if (typeof target === "number") {
        window.scrollTo({
          top: target,
          behavior: options.immediate ? "auto" : "smooth",
        });
        return;
      }

      const el =
        typeof target === "string"
          ? document.querySelector<HTMLElement>(target)
          : target;
      el?.scrollIntoView({
        behavior: options.immediate ? "auto" : "smooth",
        block: "start",
      });
      return;
    }

    lenis.scrollTo(target, {
      offset,
      immediate: options.immediate,
      duration: options.duration ?? 1.35,
      easing: motionLenis.easing,
    });
  };

  const initLenis = () => {
    destroyLenis();

    if (prefersReducedMotion()) {
      ScrollTrigger.refresh();
      return;
    }

    lenis = new Lenis({
      duration: motionLenis.duration,
      easing: motionLenis.easing,
      smoothWheel: true,
      wheelMultiplier: motionLenis.wheelMultiplier,
      touchMultiplier: motionLenis.touchMultiplier,
      autoRaf: false,
    });

    document.documentElement.classList.add("lenis", "lenis-smooth");
    lenis.on("scroll", ScrollTrigger.update);

    tickerFn = (time: number) => {
      lenis?.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    // Asegura mediciones correctas tras montar Lenis / HMR
    requestAnimationFrame(() => {
      lenis?.resize();
      ScrollTrigger.refresh(true);
    });
  };

  initLenis();

  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onMotionPreferenceChange = () => initLenis();
  media.addEventListener("change", onMotionPreferenceChange);

  // Pausa Lenis/GSAP ticker fuera de pestaña (ahorro CPU/batería)
  const onVisibility = () => {
    if (document.visibilityState === "hidden") {
      gsap.ticker.sleep();
      return;
    }
    gsap.ticker.wake();
    lenis?.resize();
    ScrollTrigger.refresh();
  };
  document.addEventListener("visibilitychange", onVisibility);

  const router = useRouter();
  router.afterEach((to, from) => {
    nextTick(() => {
      const crossPage = from.path !== to.path;

      if (to.hash) {
        scrollToHashWhenReady(to.hash, scrollTo, {
          offset: motionScroll.navOffset,
          afterViewTransition: crossPage,
        });
      } else if (to.path !== "/") {
        scrollTo(0, { immediate: true });
      } else if (crossPage && to.path === "/") {
        // Home sin hash tras VT: evita herencia rara de scroll
        scrollTo(0, { immediate: true });
      }

      window.setTimeout(() => {
        lenis?.resize();
        ScrollTrigger.refresh(true);
      }, crossPage ? 560 : 80);
    });
  });

  const teardown = () => {
    media.removeEventListener("change", onMotionPreferenceChange);
    document.removeEventListener("visibilitychange", onVisibility);
    destroyLenis();
  };

  if (import.meta.hot) {
    import.meta.hot.dispose(teardown);
  }

  // Cleanup al salir de la app (SPA / navegación completa)
  window.addEventListener("pagehide", teardown, { once: true });

  return {
    provide: {
      lenis: {
        get instance() {
          return lenis;
        },
        scrollTo,
        refresh: () => {
          lenis?.resize();
          ScrollTrigger.refresh();
        },
      },
    },
  };
});
