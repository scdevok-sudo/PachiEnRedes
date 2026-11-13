export type ServiceIcon = 'chat' | 'video' | 'compass' | 'route'

export interface Service {
  id: string
  title: string
  description: string
  icon: ServiceIcon
}

export const services: Service[] = [
  {
    id: 'redes',
    title: 'Gestión de redes',
    description: 'Planificación, publicación y seguimiento de tus perfiles, para que tengan voz propia y constancia.',
    icon: 'chat',
  },
  {
    id: 'contenidos',
    title: 'Creación de contenidos',
    description: 'Reels, carruseles y piezas pensadas para tu audiencia y para la identidad de tu marca.',
    icon: 'video',
  },
  {
    id: 'consultorias',
    title: 'Consultorías',
    description: 'Asesoría personalizada para construir una comunicación auténtica y conectar con tu audiencia ideal.',
    icon: 'compass',
  },
  {
    id: 'estrategia',
    title: 'Estrategia de comunicación digital',
    description: 'Un plan claro de qué decir, dónde y cada cuánto, para fortalecer la imagen de tu marca en el entorno digital.',
    icon: 'route',
  },
]
