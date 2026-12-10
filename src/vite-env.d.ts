/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Dominio registrado en Plausible. Si falta, se usa el host de VITE_SITE_URL. Sin ninguno no se carga analytics. */
  readonly VITE_PLAUSIBLE_DOMAIN?: string
  /** Lo pone `npm run build:staging`: noindex, robots Disallow y sin analytics. */
  readonly VITE_STAGING?: string
  /** URL pública del sitio (https://dominio.com). Genera canonical, og:url y sitemap en el build. */
  readonly VITE_SITE_URL?: string
  /** Número de WhatsApp en formato internacional (sin + ni espacios). Obligatorio en producción. */
  readonly VITE_WHATSAPP_NUMBER?: string
  /** URL de la Web App de Apps Script que guarda las consultas. Obligatoria en producción. */
  readonly VITE_FORM_ENDPOINT?: string
}

/** true si existe public/cv-paz-frisenberg.pdf al momento del build (lo define vite.config.ts) */
declare const __HAS_CV__: boolean
declare const __BUILD_YEAR__: number
