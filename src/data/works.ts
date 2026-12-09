/* Texto de Paz (versión breve), sin cambios. La línea de rol sale de la versión extendida y solo donde hay un dato duro.
   Balance no tiene subtítulo en la versión breve: usa la línea de rubro de la extendida.
   El resto del texto extendido queda en docs/contenido-paz-fuente.md. */
import { balanceHref } from './site'

/** Huecos del material, en orden: [nombre, proporción]. El detalle de cada pieza está en data/media.ts. */
export interface WorkMediaSpec {
  /** main: pieza principal y otra al lado · pair: dos iguales · single: un vertical · stack: una arriba de otra · duo: dos que en mobile se apilan */
  layout: 'main' | 'pair' | 'single' | 'stack' | 'duo'
  slots: [name: string, ratio: string][]
  /** Pieza que se ve en la vista previa flotante (variante de 320 px) */
  thumb: 'identidad' | 'mockup' | 'reel-poster'
}

export interface Work {
  id: string
  n: string
  name: string
  subtitle: string
  challenge: string
  whatIDid: string
  /** Áreas de trabajo: chips en la tarjeta cerrada */
  areas: string[]
  /** Línea de rol de la versión extendida (va adentro de la ventana) */
  role?: string
  /** Rubro y ejes, también de la versión extendida */
  tags?: string
  link?: { href: string; label: string }
  media?: WorkMediaSpec
}

/* El primer párrafo de Paz arranca con "Cada proyecto es un desafío diferente.": esa oración es el titular. */
export const worksIntro = [
  'Algunos necesitan ordenar su comunicación, otros encontrar un posicionamiento, desarrollar una estrategia de contenidos o transformar una identidad en acciones concretas.',
  'Estos son algunos de los proyectos en los que participé, desde la planificación estratégica hasta la producción y ejecución.',
]

export const works: Work[] = [
  {
    id: 'cruz-del-sur',
    n: '01',
    name: 'Cruz del Sur Consultorios',
    subtitle: 'Comunicación institucional en el sector de la salud',
    challenge: 'Fortalecer la comunicación digital de una institución de salud, organizar la información de sus servicios y construir una presencia coherente con su identidad institucional.',
    whatIDid: 'Planificación de la comunicación digital, desarrollo de estrategias de contenido y producción de piezas gráficas y audiovisuales para fortalecer la identidad institucional.',
    areas: ['Comunicación institucional', 'Estrategia', 'Planificación', 'Producción de contenidos', 'Diseño'],
    role: 'Me desempeño como responsable de comunicación y contenidos digitales.',
    media: { thumb: 'identidad', layout: 'main', slots: [['identidad', '2400 / 4382'], ['feed', '1290 / 2293']] },
  },
  {
    id: 'grow-prevencion',
    n: '02',
    name: 'Grow Prevención',
    subtitle: 'Estrategia de contenidos para un centro de entrenamiento y prevención deportiva',
    challenge: 'Comunicar una propuesta integral vinculada con el entrenamiento, la prevención y el acompañamiento profesional, desarrollando contenidos que permitan expresar el valor de sus servicios.',
    whatIDid: 'Desarrollo de estrategias digitales, planificación, conceptualización creativa, producción de contenidos, gestión de redes sociales y análisis de métricas.',
    areas: ['Estrategia digital', 'Marketing de contenidos', 'Storytelling', 'Gestión de redes', 'Análisis de métricas'],
    role: 'Trabajo en el proyecto desde 2021.',
    media: { thumb: 'mockup', layout: 'stack', slots: [['mockup', '2800 / 1500'], ['laminas', '4 / 5']] },
  },
  {
    id: 'mirey',
    n: '03',
    name: 'Mirey',
    subtitle: 'Comunicación digital y comunidad de marca',
    challenge: 'Mostrar el verdadero valor del trabajo de una peluquería, Mirey Boutique, y lograr que sus clientas presenciales formaran parte de su comunidad virtual.',
    whatIDid: 'Planificación de la comunicación digital, definición del tono de marca, desarrollo de contenidos y producción de piezas gráficas y audiovisuales, con foco en la interacción y en el vínculo entre la experiencia en el local y las redes.',
    areas: ['Estrategia digital', 'Comunicación de marca', 'Gestión de comunidad', 'Contenidos', 'Producción gráfica y audiovisual'],
    role: 'Social media manager',
    tags: 'Comunicación digital · Belleza · Comunidad y diferencial',
    media: { thumb: 'reel-poster', layout: 'single', slots: [['reel', '9 / 16']] },
  },
  {
    id: 'dermoestetica-city-bell',
    n: '04',
    name: 'Dermoestética City Bell',
    subtitle: 'Comunicación digital y posicionamiento de marca',
    challenge: 'Trabajar la presencia digital de una marca del sector de la dermoestética mediante una comunicación planificada y contenidos coherentes con su propuesta.',
    whatIDid: 'Planificación de la comunicación digital, desarrollo de contenidos y producción de piezas gráficas y audiovisuales para el posicionamiento de marca.',
    areas: ['Estrategia digital', 'Comunicación de marca', 'Contenidos', 'Producción gráfica y audiovisual'],
    media: { thumb: 'reel-poster', layout: 'pair', slots: [['reel', '9 / 16'], ['feed', '9 / 16']] },
  },
  {
    id: 'balance',
    n: '05',
    name: 'Balance',
    subtitle: 'Comunicación · Marketing · Estrategia de marca · Tecnología',
    challenge: 'Acompañar a empresas, instituciones, organizaciones y profesionales integrando comunicación, marketing, estrategia de marca y tecnología en una propuesta colaborativa.',
    whatIDid: 'Cofundé Balance junto a dos colegas y, dentro del equipo de comunicación, participo en el desarrollo e implementación de propuestas para distintos proyectos, articulando las decisiones de comunicación con los objetivos de cada cliente y con el trabajo de otras áreas. Además, diseño y edito videos para los contenidos de cada proyecto.',
    areas: ['Estrategia digital', 'Planificación estratégica', 'Conceptualización de propuestas', 'Contenidos digitales', 'Diseño y edición de video', 'Trabajo interdisciplinario'],
    role: 'Creé Balance junto a dos colegas.',
    link: { href: balanceHref, label: 'Conocé mi agencia' },
    media: { thumb: 'mockup', layout: 'duo', slots: [['mockup', '4 / 5'], ['laminas', '4 / 5']] },
  },
]
