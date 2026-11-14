import { useEffect, useRef, useState, type ComponentType } from 'react'
import { ssrSlot } from '../lib/ssrSlot'

/* Isla del formulario: el HTML prerenderizado trae el paso 1 completo (se ve y reserva su alto desde el
   primer paint), pero el JS del formulario va en un chunk aparte y no se hidrata durante la carga.
   - En el servidor se renderiza el formulario normal.
   - En el cliente, hasta activarse, se deja el HTML tal cual con dangerouslySetInnerHTML vacío +
     suppressHydrationWarning (React no toca el contenido del servidor al hidratar).
   - Se activa cuando la sección está a menos de 900 px de la pantalla, o en el primer puntero o foco.
     El componente real se monta con el mismo marcado y las mismas clases, así que no hay salto. */
export function ConsultaIsland() {
  const ref = useRef<HTMLDivElement>(null)
  const [Form, setForm] = useState<ComponentType | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let started = false
    const events = ['pointerdown', 'focusin', 'pointerover', 'touchstart'] as const
    const cleanup = () => {
      io.disconnect()
      events.forEach((e) => el.removeEventListener(e, load, true))
    }
    const load = () => {
      if (started) return
      started = true
      cleanup()
      void import('./ConsultaForm').then((m) => setForm(() => m.ConsultaForm))
    }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) load()
    }, { rootMargin: '900px 0px' })
    // Se observa la sección (siempre tiene caja): el isla en sí puede estar dentro de content-visibility
    io.observe(el.closest('section') ?? el)
    events.forEach((e) => el.addEventListener(e, load, { capture: true, passive: true }))
    return cleanup
  }, [])

  if (import.meta.env.SSR) {
    const Server = ssrSlot.form
    return (
      <div className="consulta-island" suppressHydrationWarning>
        {Server ? <Server /> : null}
      </div>
    )
  }
  // key distinto: al activarse se reemplaza el nodo del servidor por el montaje real (mismo marcado)
  if (Form) return <div key="live" className="consulta-island"><Form /></div>
  return <div key="static" ref={ref} className="consulta-island" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: '' }} />
}
