/* Texto de Paz, sin cambios. Cada paso: lo visible (bajada, primer párrafo, "Qué obtenemos") y el resto detrás de "Leer más". */
export interface MethodStep {
  n: string
  name: string
  lead: string
  intro: string
  more: string[]
  gets: string
}

export const methodIntro = [
  'No trabajo con fórmulas ni soluciones predeterminadas. Cada marca y organización tiene una lógica propia y necesita una estrategia que contemple sus objetivos, sus públicos y su contexto.',
  'Mi metodología conecta el análisis con la creatividad y la planificación con la ejecución. Trabajo desde una mirada integral de la comunicación, considerando tanto lo que una organización comunica hacia afuera como lo que sucede dentro de ella.',
]

export const methodSteps: MethodStep[] = [
  {
    n: '01',
    name: 'Entender',
    lead: 'Primero, conocer.',
    intro: 'Analizo el negocio, su identidad, su contexto, sus públicos y su comunicación actual. Busco comprender qué hace, qué necesita, qué quiere conseguir y qué oportunidades tiene.',
    more: [
      'También observo cómo se comunica internamente, qué canales utiliza y cómo circula la información dentro de la organización.',
      'Porque no se puede construir una buena comunicación sin entender primero qué hay detrás de ella.',
    ],
    gets: 'un diagnóstico que permite reconocer dónde estamos, qué funciona y qué necesitamos resolver.',
  },
  {
    n: '02',
    name: 'Mapear',
    lead: 'Después, encontrar la dirección.',
    intro: 'Identifico prioridades, defino objetivos, reconozco a quién necesitamos llegar y establezco qué queremos transmitir.',
    more: [
      'Trabajo sobre los mensajes, los canales, los públicos y los criterios que van a orientar la comunicación. Busco ese diferencial que merece ocupar un lugar y que muchas veces todavía no está siendo aprovechado.',
      'No se trata de decir todo, sino de encontrar lo que realmente importa.',
    ],
    gets: 'una dirección estratégica con objetivos, públicos, mensajes y criterios de comunicación definidos.',
  },
  {
    n: '03',
    name: 'Decir',
    lead: 'Las ideas necesitan tomar forma.',
    intro: 'Transformo la estrategia en conceptos, mensajes, lineamientos y propuestas concretas.',
    more: [
      'Desarrollo planes de comunicación, estrategias de contenidos, manuales de comunicación, criterios institucionales y propuestas creativas que permitan expresar la identidad de la organización de manera coherente.',
      'Cada acción tiene una intención y responde a una misma dirección.',
    ],
    gets: 'una planificación y un sistema de comunicación que permiten llevar las decisiones estratégicas a la práctica.',
  },
  {
    n: '04',
    name: 'Ajustar',
    lead: 'Comunicar también es aprender.',
    intro: 'Acompaño la implementación, observo el comportamiento de las acciones y analizo los resultados para identificar qué funciona, qué puede mejorar y qué nuevas oportunidades aparecen.',
    more: ['La estrategia no es algo rígido: evoluciona junto con la organización y sus necesidades.'],
    gets: 'una comunicación que puede sostenerse, mejorar y crecer con coherencia.',
  },
]
