/* Textos alternativos y tamaños del material de proyectos. Los archivos los genera `npm run images` en
   src/assets/proyectos/ (fuera de git mientras el repo sea público). Solo lo importa el chunk de WorkMedia. */

/* Láminas que se muestran en cada carrusel, en orden (el número es el de `lamina-N`). Las que no están en la lista
   tampoco se generan ni llegan a la web: ocultas la 7 de Grow ("08 / 08") y la 5 de Balance ("Escríbinos").
   Para reactivar una, agregar su número y correr `npm run images`. Ver docs/pendientes-cliente.md. */
import visibleSlides from './visible-slides.json'

/** `width` y `height` son los de la variante más grande; `sizes`, el ancho real en pantalla. */
interface Image { alt: string; width: number; height: number; sizes: string }

export type Media =
  | ({ kind: 'image' } & Image)
  /** El video es `reel.mp4` y su portada `reel-poster` */
  | ({ kind: 'video' } & Image)
  /** `alts` describe todas las láminas (`lamina-1` en adelante); `visible` dice cuáles se muestran */
  | ({ kind: 'carousel'; label: string; alts: string[]; visible: number[] } & Omit<Image, 'alt'>)

const SLIDE = { width: 1200, height: 1500, sizes: '(min-width: 1024px) 360px, (min-width: 440px) 360px, calc(100vw - 74px)' }
const HALF = '(min-width: 1024px) 234px, (min-width: 600px) 254px, calc(50vw - 43px)'

export const media: Record<string, Media> = {
  'cruz-del-sur/identidad': {
    kind: 'image', width: 1200, height: 2191, sizes: '(min-width: 1024px) 281px, (min-width: 600px) 305px, calc(60vw - 51px)',
    alt: 'Manual de marca de Cruz del Sur diseñado por Paz: logotipo y sus versiones, paleta de colores, tipografía Poppins y estilo fotográfico.',
  },
  'cruz-del-sur/feed': {
    kind: 'image', width: 1200, height: 2133, sizes: '(min-width: 1024px) 187px, (min-width: 600px) 203px, calc(40vw - 34px)',
    alt: 'Grilla de Instagram de Cruz del Sur Consultorios: videos de profesionales y placas informativas de salud en tonos azul verdoso.',
  },
  'grow-prevencion/mockup': {
    kind: 'image', width: 1200, height: 703, sizes: '(min-width: 1024px) 480px, (min-width: 600px) 520px, calc(100vw - 74px)',
    alt: 'Carrusel de la guía de actividades de Grow Prevención: la lámina de Pilates en un celular y otras cuatro actividades a los costados.',
  },
  'grow-prevencion/laminas': {
    kind: 'carousel', label: 'Guía de actividades de Grow Prevención', visible: visibleSlides['grow-prevencion'], ...SLIDE,
    alts: [
      'Portada: todo lo que podés hacer en Grow. Kinesiología, fútbol, alto rendimiento, pilates, nutrición y stretching.',
      'Kinesiología, para todos: lunes y miércoles mañana y tarde, viernes tarde. Prevención, tratamiento y vuelta al entrenamiento después de una lesión.',
      'Alto rendimiento, martes y jueves por la tarde: entrenamiento específico para futbolistas, con fuerza, movilidad y potencia.',
      'Pilates, actividad nueva: se está armando un grupo a la mañana. Para sumarse hay que escribir "Pilates".',
      'Stretching, consultar horarios: movilidad y elongación para recuperarse mejor, prevenir lesiones y moverse sin rigidez.',
      'Nutrición, consultar turnos: acompañamiento nutricional adaptado a los objetivos, necesidades y ritmo de vida de cada persona.',
      'Cierre: "¿Arrancamos? Escribinos por WhatsApp para empezar". El equipo ayuda a elegir la actividad.',
    ],
  },
  'mirey/reel': {
    kind: 'video', width: 720, height: 1280, sizes: '(min-width: 360px) 300px, calc(100vw - 74px)',
    alt: 'Video de Mirey Boutique: corte, secado y resultado final de un cabello largo.',
  },
  'dermoestetica-city-bell/reel': {
    kind: 'video', width: 720, height: 1280, sizes: HALF,
    alt: 'Video de Dermoestética City Bell: una profesional presenta el equipo de luz pulsada Nordlys y explica para qué sirve.',
  },
  'dermoestetica-city-bell/feed': {
    kind: 'image', width: 1200, height: 2132, sizes: HALF,
    alt: 'Grilla de Instagram de Dermoestética City Bell: placas sobre tratamientos y videos de las profesionales en tonos tierra y crema.',
  },
  'balance/mockup': {
    kind: 'image', width: 1200, height: 1500, sizes: '(min-width: 1024px) 254px, (min-width: 640px) 254px, (min-width: 440px) 360px, calc(100vw - 74px)',
    alt: 'Carrusel de Balance sobre qué tiene que tener la cuenta de Instagram de una marca, montado sobre un celular.',
  },
  'balance/laminas': {
    kind: 'carousel', label: 'Cinco cosas que tiene que tener la cuenta de tu marca', visible: visibleSlides.balance, ...SLIDE,
    alts: [
      'Portada: cinco cosas que tiene que tener la cuenta de tu marca en Instagram.',
      'Uno, biografía: una bio que diga qué hacés y para quién, con un perfil de ejemplo.',
      'Dos, humanización: tu cara o la de tu equipo, para transmitir cercanía y confianza.',
      'Tres, historias destacadas que respondan las preguntas de siempre: servicios, preguntas, horarios, ubicación y contacto.',
      'Cuatro, un llamado a la acción claro en cada publicación: consultá, escribinos, reservá, comprá o conocé más.',
      'Cinco, constancia: un plan, no publicar "cuando hay tiempo", con un calendario semanal.',
      'Cierre: "¿Cuántas tenés? Escribinos Revisión y te decimos qué mejorar".',
    ],
  },
}
