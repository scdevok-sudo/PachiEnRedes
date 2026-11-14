/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Dominio registrado en Plausible. Si falta, se usa el host de VITE_SITE_URL. Sin ninguno no se carga analytics. */
  readonly VITE_PLAUSIBLE_DOMAIN?: string
  /** Lo pone `npm run build:staging`: noindex, robots Disallow y sin analytics. */
  readonly VITE_STAGING?: string
  /** URL pública del sitio (https://dominio.com). Genera canonical, og:url y sitemap en el build. */
  readonly VITE_SITE_URL?: string
}
