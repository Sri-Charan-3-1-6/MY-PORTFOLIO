/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_EMAILJS_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
