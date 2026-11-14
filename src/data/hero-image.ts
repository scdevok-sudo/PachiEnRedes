import { fullName } from './site'

// Retrato del hero. Lo usan el componente y el plugin de preload de vite.config.ts,
// así `sizes` y las medidas no se pueden desincronizar.
export const heroImage = {
  /** Anchos generados por `npm run images` */
  widths: [640, 960, 1280],
  /** Medidas intrínsecas del src por defecto (960 px): fijan la proporción y evitan layout shift */
  width: 960,
  height: 1281,
  /** El marco mide como máximo 520 px; por debajo de 600 px ocupa el ancho menos los márgenes */
  sizes: '(min-width: 600px) 520px, calc(100vw - 32px)',
  /** El marco es 4:5 y la foto 3:4: recorta ~6 % de alto. Más desde abajo para cuidar la cabeza */
  objectPosition: '50% 20%',
  alt: `${fullName}, de pelo largo y anteojos, mira su celular con una notebook en la mano`,
} as const
