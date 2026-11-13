export interface Work {
  id: string
  /** Nombre del cliente. Placeholder hasta que Paz entregue los casos. */
  name: string
  format: string
  challenge: string
  whatIDid: string
  result: string
  /** Piezas (capturas o videos). Vacío hasta que Paz las entregue. */
  pieces: { src: string; alt: string }[]
  /** Texto del recuadro de imagen mientras no hay pieza. */
  piecePlaceholder: string
}

// Los textos entre corchetes son placeholders del cliente y se muestran tal cual.
export const works: Work[] = [
  {
    id: 'cliente-1',
    name: '[Cliente 1]',
    format: 'Reels y contenido',
    challenge: '[Contar qué necesitaba la marca antes de trabajar juntas.]',
    whatIDid: '[Estrategia, formatos y cadencia que se armaron.]',
    result: '[Un dato real: alcance, crecimiento o un comentario del cliente.]',
    pieces: [],
    piecePlaceholder: 'Captura del contenido',
  },
  {
    id: 'cliente-2',
    name: '[Cliente 2]',
    format: 'Carruseles',
    challenge: '[Contar qué necesitaba la marca antes de trabajar juntas.]',
    whatIDid: '[Estrategia, formatos y cadencia que se armaron.]',
    result: '[Un dato real: alcance, crecimiento o un comentario del cliente.]',
    pieces: [],
    piecePlaceholder: 'Captura del contenido',
  },
  {
    id: 'cliente-3',
    name: '[Cliente 3]',
    format: 'Estrategia de comunicación',
    challenge: '[Contar qué necesitaba la marca antes de trabajar juntas.]',
    whatIDid: '[Estrategia, formatos y cadencia que se armaron.]',
    result: '[Un dato real: alcance, crecimiento o un comentario del cliente.]',
    pieces: [],
    piecePlaceholder: 'Captura del contenido',
  },
  {
    id: 'cliente-4',
    name: '[Cliente 4]',
    format: 'Gestión de redes',
    challenge: '[Contar qué necesitaba la marca antes de trabajar juntas.]',
    whatIDid: '[Estrategia, formatos y cadencia que se armaron.]',
    result: '[Un dato real: alcance, crecimiento o un comentario del cliente.]',
    pieces: [],
    piecePlaceholder: 'Captura del contenido',
  },
]
