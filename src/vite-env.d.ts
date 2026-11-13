/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** ID de medición de GA4 (G-XXXXXXX). Sin esta variable no se carga nada. */
  readonly VITE_GA_ID?: string
  /** URL pública del sitio (https://dominio.com). Genera canonical, og:url y sitemap en el build. */
  readonly VITE_SITE_URL?: string
}
