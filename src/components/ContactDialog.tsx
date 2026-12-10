import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react'
import { track } from '../lib/analytics'
import { whatsappLink } from '../lib/consulta'
import { Modal, openModal } from './Modal'

/* Pop-up de contacto (ver Modal). Acá se suma: foco de vuelta al botón de origen al cerrar y #contacto en la URL.
   Cualquier <a data-contact="origen"> lo abre. Esos enlaces apuntan a wa.me, así que sin JS (o con Ctrl/clic
   medio) siguen funcionando como enlaces a WhatsApp.
   El formulario es un chunk aparte: se precarga al pasar el puntero o enfocar un botón y se pide al abrir. */

type FormComponent = ComponentType<{ onDone?: () => void; initialNecesidad?: string }>
let formModule: Promise<{ ConsultaForm: FormComponent }> | null = null
export const preloadContactForm = () => (formModule ??= import('./ConsultaForm'))

export function ContactDialog() {
  const dialog = useRef<HTMLDialogElement>(null)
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
      if (openModal(d)) track('contact_open', { location: where })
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
    if (location.hash === '#contacto') history.replaceState(null, '', location.pathname + location.search)
    if (sent.current) setFormKey((k) => k + 1) // consulta enviada: el próximo uso arranca limpio
    // Foco de vuelta al botón de origen; si estaba en el menú mobile (ya cerrado), al botón del menú.
    const from = origin.current
    const target = from && from.isConnected && from.getClientRects().length ? from : document.querySelector<HTMLElement>('.menu summary')
    target?.focus({ preventScroll: true })
  }

  return (
    <Modal ref={dialog} className="contact-dialog" titleId="contact-title" title="Contame un poco sobre tu proyecto" onClose={onClose}>
      {Form ? (
        <Form key={`${formKey}-${preset?.k ?? 0}`} initialNecesidad={preset?.v} onDone={() => { sent.current = true }} />
      ) : (
        <p className="contact-loading" role="status">
          {failed ? 'No se pudo cargar el formulario.' : 'Cargando.'}{' '}
          <a href={whatsappLink()} target="_blank" rel="noopener">Escribime por WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span></a>
        </p>
      )}
    </Modal>
  )
}
