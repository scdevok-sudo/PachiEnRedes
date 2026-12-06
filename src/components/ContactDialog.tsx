import { useCallback, useEffect, useRef, useState, type ComponentType, type KeyboardEvent, type MouseEvent } from 'react'
import { track } from '../lib/analytics'
import { whatsappLink } from '../lib/consulta'

/* Pop-up de contacto con <dialog> nativo (showModal): el navegador atrapa el foco, vuelve inerte el fondo y
   cierra con Esc. Acá se suma: foco al título al abrir y de vuelta al botón de origen al cerrar, scroll del
   fondo bloqueado, cierre al tocar el fondo y #contacto en la URL.
   Cualquier <a data-contact="origen"> lo abre. Esos enlaces apuntan a wa.me, así que sin JS (o con Ctrl/clic
   medio) siguen funcionando como enlaces a WhatsApp.
   El formulario es un chunk aparte: se precarga al pasar el puntero o enfocar un botón y se pide al abrir. */

type FormComponent = ComponentType<{ onDone?: () => void; initialNecesidad?: string }>
let formModule: Promise<{ ConsultaForm: FormComponent }> | null = null
export const preloadContactForm = () => (formModule ??= import('./ConsultaForm'))

export function ContactDialog() {
  const dialog = useRef<HTMLDialogElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const origin = useRef<HTMLElement | null>(null)
  const sent = useRef(false)
  const [Form, setForm] = useState<FormComponent | null>(null)
  const [formKey, setFormKey] = useState(0)
  // Respuesta rápida de Contacto: necesidad con la que arranca el formulario (k fuerza un formulario nuevo).
  const [preset, setPreset] = useState<{ v: string; k: number } | null>(null)
  const [failed, setFailed] = useState(false)

  const formRef = useRef<FormComponent | null>(null)
  const warm = useCallback(() => {
    preloadContactForm()
      .then((m) => { formRef.current = m.ConsultaForm; setForm(() => m.ConsultaForm) })
      .catch(() => setFailed(true))
  }, [])

  const open = useCallback((from: HTMLElement | null, where: string, necesidad?: string) => {
    const d = dialog.current
    if (!d || d.open) return
    // Solo una respuesta rápida reinicia el formulario; abrir con "Contactar" conserva lo que haya escrito.
    if (necesidad) setPreset({ v: necesidad, k: Date.now() })
    origin.current = from
    sent.current = false
    const show = () => {
      if (d.open) return
      d.showModal()
      document.documentElement.classList.add('dlg-open')
      title.current?.focus({ preventScroll: true })
      track('contact_open', { location: where })
    }
    warm()
    // Con el formulario ya cargado (se precarga al pasar el puntero, enfocar o tocar un botón) el pop-up abre al
    // instante y con su alto final: sin salto de layout. Si el chunk tarda, se espera hasta 400 ms antes de
    // abrir con el aviso de carga.
    if (formRef.current) show()
    else void Promise.race([preloadContactForm().catch(() => null), new Promise((r) => setTimeout(r, 400))]).then(() => setTimeout(show, 0))
  }, [warm])

  useEffect(() => {
    const onClick = (e: globalThis.MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const el = (e.target as Element | null)?.closest<HTMLElement>('a[data-contact]')
      if (!el) return
      e.preventDefault()
      open(el, el.dataset.contact ?? '', el.dataset.necesidad)
    }
    const near = (e: Event) => {
      if ((e.target as Element | null)?.closest?.('a[data-contact]')) warm()
    }
    const onHash = () => { if (location.hash === '#contacto') open(null, 'url') }
    document.addEventListener('click', onClick)
    document.addEventListener('pointerover', near, { passive: true })
    document.addEventListener('pointerdown', near, { passive: true })
    document.addEventListener('focusin', near)
    window.addEventListener('hashchange', onHash)
    onHash()
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('pointerover', near)
      document.removeEventListener('pointerdown', near)
      document.removeEventListener('focusin', near)
      window.removeEventListener('hashchange', onHash)
    }
  }, [open, warm])

  const onClose = () => {
    document.documentElement.classList.remove('dlg-open')
    if (location.hash === '#contacto') history.replaceState(null, '', location.pathname + location.search)
    if (sent.current) setFormKey((k) => k + 1) // consulta enviada: el próximo uso arranca limpio
    // Foco de vuelta al botón de origen; si estaba en el menú mobile (ya cerrado), al botón del menú.
    const from = origin.current
    const target = from && from.isConnected && from.getClientRects().length ? from : document.querySelector<HTMLElement>('.menu summary')
    target?.focus({ preventScroll: true })
  }

  // Un clic en el fondo (el propio <dialog>, fuera del panel) cierra
  const onBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialog.current) dialog.current.close()
  }

  // Foco atrapado: el <dialog> modal deja el resto inerte, pero Tab puede salir hacia la interfaz del navegador.
  // Acá Tab y Mayús+Tab dan la vuelta entre el primer y el último elemento enfocable del pop-up.
  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key !== 'Tab') return
    const d = dialog.current
    if (!d) return
    const items = Array.from(
      d.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]), summary, [tabindex="0"]'),
    ).filter((el) => !el.closest('[inert]') && el.getClientRects().length > 0)
    if (!items.length) return
    const first = items[0], last = items[items.length - 1]
    const active = document.activeElement
    if (e.shiftKey && (active === first || active === title.current || active === d)) { e.preventDefault(); last.focus() }
    else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus() }
  }

  return (
    <dialog ref={dialog} className="contact-dialog" aria-labelledby="contact-title" onClose={onClose} onClick={onBackdrop} onKeyDown={onKeyDown}>
      <div className="contact-panel">
        <div className="contact-head">
          <h2 id="contact-title" ref={title} tabIndex={-1}>Contame un poco sobre tu proyecto</h2>
          <button type="button" className="contact-close" aria-label="Cerrar" onClick={() => dialog.current?.close()}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        {Form ? (
          <Form key={`${formKey}-${preset?.k ?? 0}`} initialNecesidad={preset?.v} onDone={() => { sent.current = true }} />
        ) : (
          <p className="contact-loading" role="status">
            {failed ? 'No se pudo cargar el formulario.' : 'Cargando.'}{' '}
            <a href={whatsappLink()} target="_blank" rel="noopener">Escribime por WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span></a>
          </p>
        )}
      </div>
    </dialog>
  )
}
