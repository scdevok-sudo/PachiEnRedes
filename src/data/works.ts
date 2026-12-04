/* Texto de Paz (versión breve), sin cambios. La línea de rol sale de la versión extendida y solo donde hay un dato duro.
   El resto del texto extendido queda en docs/contenido-paz-fuente.md. */
export interface Work {
  id: string
  n: string
  name: string
  subtitle: string
  challenge: string
  whatIDid: string
  /** Áreas de trabajo: chips en la tarjeta cerrada */
  areas: string[]
  /** Dato duro de la versión extendida (una línea) */
  role?: string
}

/* El primer párrafo de Paz arranca con "Cada proyecto es un desafío diferente.": esa oración es el titular. */
export const worksIntro = [
  'Algunos necesitan ordenar su comunicación, otros encontrar un posicionamiento, desarrollar una estrategia de contenidos o transformar una identidad en acciones concretas.',
  'Estos son algunos de los proyectos en los que participé, desde la planificación estratégica hasta la producción y ejecución.',
]
export const worksClosing =
  'Cada proyecto tiene su propio contexto, sus objetivos y sus decisiones. Lo importante no es solamente lo que se publica, sino todo lo que hace que esa comunicación tenga sentido.'

export const works: Work[] = [
  {
    id: 'cruz-del-sur',
    n: '01',
    name: 'Cruz del Sur Consultorios',
    subtitle: 'Comunicación institucional en el sector de la salud',
    challenge: 'Fortalecer la comunicación digital de una institución de salud, organizar la información de sus servicios y construir una presencia coherente con su identidad institucional.',
    whatIDid: 'Planificación de la comunicación digital, desarrollo de estrategias de contenido y producción de piezas gráficas y audiovisuales para fortalecer la identidad institucional.',
    areas: ['Comunicación institucional', 'Estrategia digital', 'Planificación', 'Producción de contenidos', 'Diseño'],
    role: 'Me desempeño como responsable de comunicación y contenidos digitales.',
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
  },
  {
    id: 'bye-henry-44',
    n: '03',
    name: 'Bye Henry 44',
    subtitle: 'Contenido audiovisual e interacción en Instagram y TikTok',
    challenge: 'Desarrollar propuestas de contenido que conectaran con las dinámicas de la plataforma y generaran oportunidades de interacción con la audiencia.',
    whatIDid: 'Gestión de redes sociales, planificación de contenidos y producción audiovisual. Desarrollo de videos interactivos para Instagram y TikTok y propuestas creativas orientadas a generar interacción.',
    areas: ['Social media', 'Creatividad', 'Producción audiovisual', 'Contenido interactivo'],
  },
  {
    id: 'dermoestetica-city-bell',
    n: '04',
    name: 'Dermoestética City Bell',
    subtitle: 'Comunicación digital y posicionamiento de marca',
    challenge: 'Trabajar la presencia digital de una marca del sector de la dermoestética mediante una comunicación planificada y contenidos coherentes con su propuesta.',
    whatIDid: 'Planificación de la comunicación digital, desarrollo de contenidos y producción de piezas gráficas y audiovisuales para el posicionamiento de marca.',
    areas: ['Estrategia digital', 'Comunicación de marca', 'Contenidos', 'Producción gráfica y audiovisual'],
  },
]
