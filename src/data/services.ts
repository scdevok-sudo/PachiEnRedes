/* Texto de Paz, sin cambios. Visible en la tarjeta: "Para...", descripción y "El resultado".
   Detrás del desplegable: lo que incluye (y, en Identidad de marca, las dos dimensiones y el manual). */
export interface IncludeGroup {
  title?: string
  lead?: string
  label?: string
  items: string[]
}

export interface Service {
  id: string
  n: string
  title: string
  forWho: string
  description: string[]
  /** Texto del desplegable */
  includesLabel: string
  groupsIntro?: string
  groups: IncludeGroup[]
  result: string
  /** Párrafos que amplían el resultado; van dentro del desplegable */
  resultMore?: string[]
}

export const servicesLead = 'Estrategia para saber qué decir. Identidad para saber cómo expresarlo. Planificación para hacerlo posible.'
export const servicesIntro = [
  'Trabajo con marcas, empresas, instituciones y organizaciones que necesitan construir, ordenar o fortalecer su comunicación.',
  'Cada proyecto necesita un punto de partida diferente. Por eso, organizo mi trabajo en distintas modalidades que pueden desarrollarse de manera independiente o complementaria.',
]
export const servicesClosing =
  'Cada propuesta se adapta a las necesidades, los objetivos y los recursos de cada proyecto. Los servicios pueden contratarse de manera independiente o integrarse en un proceso de trabajo más amplio.'

export const services: Service[] = [
  {
    id: 'diagnostico',
    n: '01',
    title: 'Diagnóstico y consultoría',
    forWho: 'Para marcas y organizaciones que necesitan entender qué está pasando antes de tomar nuevas decisiones.',
    description: ['Analizo la comunicación actual, identifico oportunidades y detecto qué aspectos necesitan ordenarse, fortalecerse o transformarse.'],
    includesLabel: 'Incluye, según las necesidades del proyecto',
    groups: [
      {
        items: [
          'Relevamiento de la organización y su contexto.',
          'Análisis de identidad y posicionamiento.',
          'Diagnóstico de comunicación interna y externa.',
          'Análisis de públicos y canales.',
          'Revisión de mensajes y contenidos.',
          'Identificación de fortalezas, debilidades y oportunidades.',
          'Detección de problemas y necesidades comunicacionales.',
          'Recomendaciones estratégicas y prioridades de acción.',
        ],
      },
    ],
    result: 'una mirada externa y fundamentada para entender qué necesita tu comunicación y cuál puede ser el próximo paso.',
  },
  {
    id: 'identidad',
    n: '02',
    title: 'Identidad de marca',
    forWho: 'Para marcas y organizaciones que necesitan construir una identidad propia o darle coherencia a la manera en que se presentan y comunican.',
    description: ['Trabajo en el desarrollo de identidades visuales y comunicacionales que conectan la esencia de una marca con su expresión gráfica y verbal.'],
    includesLabel: 'Incluye',
    groupsIntro: 'El proceso contempla dos dimensiones que se complementan:',
    groups: [
      {
        title: 'Identidad visual',
        lead: 'Desarrollo un sistema visual que permite reconocer, diferenciar y aplicar la identidad de una marca de manera consistente.',
        label: 'Puede incluir:',
        items: [
          'Conceptualización y dirección creativa.',
          'Diseño de logotipo e identificadores gráficos.',
          'Construcción de versiones y variantes de marca.',
          'Definición de paleta cromática.',
          'Selección de tipografías.',
          'Desarrollo de recursos y elementos gráficos.',
          'Definición de estilo fotográfico e imagen.',
          'Criterios de composición y aplicaciones.',
          'Adaptaciones a diferentes soportes y formatos.',
        ],
      },
      {
        title: 'Identidad comunicacional',
        lead: 'Defino cómo se expresa la marca, qué comunica, a quién se dirige y qué criterios orientan su manera de relacionarse con sus públicos.',
        label: 'Puede incluir:',
        items: [
          'Definición de personalidad y atributos comunicacionales.',
          'Desarrollo de identidad verbal.',
          'Definición de voz y tono de comunicación.',
          'Construcción de mensajes clave.',
          'Desarrollo de propuesta de valor y narrativa de marca.',
          'Lineamientos de lenguaje y redacción.',
          'Criterios de comunicación institucional.',
          'Orientaciones para la comunicación interna y externa.',
          'Adaptación de mensajes según públicos y canales.',
        ],
      },
    ],
    result: 'un manual de identidad visual y comunicacional.',
    resultMore: [
      'Un documento integral que reúne las decisiones estratégicas, visuales y comunicacionales de la marca, establece criterios para su aplicación y funciona como guía de trabajo para todas las personas involucradas en su comunicación.',
      'Está pensado para que diseñadores, desarrolladores web, fotógrafos, equipos de marketing, colaboradores y otros profesionales puedan comprender la identidad y trabajar de manera coherente con ella.',
    ],
  },
  {
    id: 'estrategia',
    n: '03',
    title: 'Estrategia y planificación',
    forWho: 'Para marcas y organizaciones que necesitan una dirección clara y un plan para llevarla adelante.',
    description: ['Trabajo en la construcción de estrategias de comunicación alineadas con los objetivos del negocio, las necesidades de la organización y las particularidades de sus públicos, tanto internos como externos.'],
    includesLabel: 'Incluye, según las necesidades del proyecto',
    groups: [
      {
        items: [
          'Definición de objetivos y públicos.',
          'Construcción de propuestas de valor y mensajes clave.',
          'Desarrollo de estrategias de comunicación institucional.',
          'Planificación de comunicación interna y externa.',
          'Estrategias de marketing y comunicación digital.',
          'Estrategia de contenidos y canales.',
          'Planificación de campañas y acciones.',
          'Definición de criterios y lineamientos comunicacionales.',
          'Organización de circuitos y canales de información.',
        ],
      },
    ],
    result: 'una hoja de ruta que permite saber qué comunicar, a quién, cómo y con qué propósito.',
  },
  {
    id: 'acompanamiento',
    n: '04',
    title: 'Acompañamiento y gestión',
    forWho: 'Para marcas y organizaciones que necesitan llevar su estrategia a la práctica y sostenerla en el tiempo.',
    description: ['Me involucro en la planificación, producción y gestión de la comunicación para que las decisiones estratégicas se traduzcan en acciones concretas.'],
    includesLabel: 'Incluye, según las necesidades y el alcance del proyecto',
    groups: [
      {
        items: [
          'Planificación y gestión de redes sociales.',
          'Desarrollo de estrategias de contenido.',
          'Conceptualización creativa de publicaciones y campañas.',
          'Redacción de textos y mensajes institucionales.',
          'Producción de piezas gráficas y audiovisuales.',
          'Diseño de materiales de comunicación.',
          'Desarrollo de presentaciones y soportes institucionales.',
          'Implementación de acciones de comunicación interna.',
          'Seguimiento y análisis de métricas.',
          'Evaluación y optimización de la estrategia.',
        ],
      },
    ],
    result: 'una comunicación activa, coherente y sostenida, con una misma mirada desde la planificación hasta la implementación.',
  },
]
