/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_LANG?: string;
  readonly VITE_DB_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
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

declare module "*.vue" {
  import type { DefineComponent } from "vue";
  const component: DefineComponent<object, object, unknown>;
  export default component;
}
