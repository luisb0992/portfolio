export {};

interface ImportMetaEnv {
  readonly VITE_LANG?: string;
  readonly VITE_DB_URL?: string;
  readonly NUXT_PUBLIC_DEFAULT_LANG?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
  readonly client: boolean;
  readonly server: boolean;
}

declare module "#app" {
  interface NuxtApp {
    $lenis: {
      instance: unknown;
      scrollTo: (
        target: string | number | HTMLElement,
        options?: { offset?: number; immediate?: boolean; duration?: number }
      ) => void;
      refresh: () => void;
    };
  }
}

interface ViewTransition {
  finished: Promise<void>;
  ready: Promise<void>;
  updateCallbackDone: Promise<void>;
  skipTransition: () => void;
}

interface Document {
  startViewTransition?: (
    updateCallback: () => void | Promise<void>
  ) => ViewTransition;
}
