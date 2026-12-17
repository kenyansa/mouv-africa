/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CORE_URL?: string;
  readonly VITE_FIREBASE_API_KEY?: string;
  readonly VITE_SKEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
