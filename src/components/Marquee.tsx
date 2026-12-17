import { useState } from 'react'

/* Franja de palabras clave entre el hero y Situaciones. Son dos filas que corren en sentidos opuestos con
   CSS puro (translateX en bucle). El JS de extras.ts (chunk lazy) solo cambia la velocidad con el scroll y
   el sentido al subir. Pausa con hover (puntero fino) y con el botón (WCAG 2.2.2). Con reduced-motion no se
   mueve: queda estática en dos filas. La copia de cada fila es aria-hidden. */
const ROWS = [
  ['Diagnóstico', 'Estrategia de comunicación', 'Identidad de marca', 'Manual de comunicación', 'Creatividad'],
  ['Consultoría', 'Planificación', 'Comunicación interna', 'Gestión de redes', 'Contenidos'],
]

export function Marquee() {
  const [paused, setPaused] = useState(false)
  return (
    <div className="mq" data-paused={paused || undefined} role="group" aria-label="Áreas de trabajo">
      <div className="mq-in">
      {ROWS.map((row, r) => (
        <div key={r} className="mq-row" data-dir={r % 2 ? 'rev' : 'fwd'}>
          <div className="mq-track">
            <ul className="mq-list">{row.map((w) => <li key={w}>{w}</li>)}</ul>
            <ul className="mq-list" aria-hidden="true">{row.map((w) => <li key={w}>{w}</li>)}</ul>
          </div>
        </div>
      ))}
      <button
        type="button"
        className="mq-toggle"
        aria-pressed={paused}
        aria-label="Pausar el movimiento de la franja"
        onClick={() => setPaused((p) => !p)}
      >
        <span aria-hidden="true" className={paused ? 'mq-play' : 'mq-pause'} />
      </button>
      </div>
    </div>
  )
}
