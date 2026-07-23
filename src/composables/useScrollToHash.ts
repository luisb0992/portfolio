import { motionScroll } from "@/composables/motion";

type ScrollFn = (
  target: string | number | HTMLElement,
  options?: { offset?: number; immediate?: boolean; duration?: number }
) => void;

type ScrollHashOptions = {
  offset?: number;
  duration?: number;
  attempts?: number;
  /** Tras View Transition entre páginas: scroll instantáneo al final */
  afterViewTransition?: boolean;
};

const waitForViewTransition = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

/**
 * Espera a que el target exista (tras navegación / View Transition) y hace scroll.
 */
export const scrollToHashWhenReady = (
  hash: string,
  scrollTo: ScrollFn,
  options: ScrollHashOptions = {}
) => {
  if (!import.meta.client || !hash) return;

  const selector = hash.startsWith("#") ? hash : `#${hash}`;
  const maxAttempts = options.attempts ?? 48;
  const afterVt = Boolean(options.afterViewTransition);

  const run = async () => {
    if (afterVt) {
      // Deja terminar el morph/fade antes de mover el scroll (evita saltos)
      await waitForViewTransition(520);
    } else {
      await waitForViewTransition(40);
    }

    let tries = 0;
    const tick = () => {
      const el = document.querySelector<HTMLElement>(selector);
      if (el) {
        scrollTo(selector, {
          offset: options.offset ?? motionScroll.navOffset,
          // Instantáneo tras VT; suave solo en navegación interna
          immediate: afterVt,
          duration: afterVt ? 0 : options.duration ?? 1.1,
        });
        return;
      }

      tries += 1;
      if (tries < maxAttempts) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  };

  void run();
};
