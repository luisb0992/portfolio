type ScrollToTarget = string | number | HTMLElement;

type ScrollToOptions = {
  offset?: number;
  immediate?: boolean;
  duration?: number;
};

export type SmoothScrollApi = {
  instance: unknown;
  scrollTo: (target: ScrollToTarget, options?: ScrollToOptions) => void;
  refresh: () => void;
};

const fallback: SmoothScrollApi = {
  instance: null,
  scrollTo: (target, options = {}) => {
    if (!import.meta.client) return;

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
  },
  refresh: () => undefined,
};

/**
 * Acceso tipado al scroll suave (Lenis + fallback nativo).
 */
export const useSmoothScroll = (): SmoothScrollApi => {
  const nuxtApp = useNuxtApp();
  return ((nuxtApp as { $lenis?: SmoothScrollApi }).$lenis ??
    fallback) as SmoothScrollApi;
};
