/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_UMAMI_URL?: string
  readonly VITE_UMAMI_WEBSITE_ID?: string
}

declare module 'vue-router' {
  interface RouteMeta {
    locale?: import('./src/i18n/locales').Locale
    page?: import('./src/router/pages').PageKey
  }
}

export {}
