import { useRef, type CSSProperties } from 'react'
import { site } from '../data/site'
import { GAP, useLiveNotifications } from '../lib/useLiveNotifications'
import { Logo } from './Logo'

const vars = (v: Record<string, number | string>) => v as unknown as CSSProperties

/* Contenido de una tira. La piel de vidrio (.tira) va en el elemento que se anima: si fuera en un hijo,
   la opacidad y el will-change del padre anularían el desenfoque. */
function Card({ text, when }: { text: string; when: string }) {
  return (
    <>
      <div aria-hidden="true" className="flex h-12 w-12 flex-none items-center justify-center rounded-[20px] bg-ciruela">
        <Logo variant="simbolo" tone="reversa" className="h-7 w-7" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-[15px] font-semibold">{site.name}</span>
          <span className="tira-hora flex-none text-xs">{when}</span>
        </div>
        <div className="text-[15px] leading-[1.4]">{text}</div>
      </div>
    </>
  )
}

/* Bloque decorativo de notificaciones (aria-hidden: no se anuncia cada mensaje).
   El HTML trae los mensajes visibles en la lista estática, que además fija el alto del bloque.
   Después de hidratar, useLiveNotifications arranca la secuencia en una capa absoluta encima. */
export function NotificationStack() {
  const messages = site.heroNotifications
  const root = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const { live, cards, typing, layout } = useLiveNotifications(root, list, messages.length)

  // Posiciones: el stack se alinea al borde inferior; mientras se "escribe", se reserva el lugar del mensaje que viene
  const positions: number[] = []
  let typingY = 0
  let typingActive = false
  if (live && layout) {
    typingActive = !!typing && typing.phase !== 'out'
    let edge = layout.total - (typingActive && typing ? layout.heights[typing.idx] + GAP : 0)
    for (let i = cards.length - 1; i >= 0; i--) {
      const y = edge - layout.heights[cards[i].idx]
      positions[i] = y
      edge = y - GAP
    }
    if (typing) typingY = layout.total - layout.heights[typing.idx]
  }
  const newest = cards.reduce((last, c, i) => (c.phase !== 'out' ? i : last), -1)

  return (
    <div ref={root} className="notif-stack" aria-hidden="true" data-live={live}>
      <ul ref={list} className="notif-static">
        {messages.map((text) => (
          <li key={text} className="tira">
            <Card text={text} when="ahora" />
          </li>
        ))}
      </ul>
      {live && layout && (
        <div className="notif-live">
          {cards.map((c, i) => (
            <div key={c.id} className="live-card tira" data-phase={c.phase} style={vars({ '--y': `${positions[i]}px` })}>
              <Card text={messages[c.idx]} when={i === newest && !typingActive ? 'ahora' : 'hace 1 min'} />
            </div>
          ))}
          {typing && (
            <div key="typing" className="live-typing" data-phase={typing.phase} style={vars({ '--y': `${typingY}px` })}>
              <i style={vars({ '--k': 0 })} />
              <i style={vars({ '--k': 1 })} />
              <i style={vars({ '--k': 2 })} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
