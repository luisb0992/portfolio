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
