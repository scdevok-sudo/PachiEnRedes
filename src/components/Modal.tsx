import type { KeyboardEvent, MouseEvent, ReactNode, Ref } from 'react'

/* Pop-up con <dialog> nativo (showModal): el navegador vuelve inerte el fondo y cierra con Esc. Acá se suma:
   foco al título al abrir, scroll del fondo bloqueado, cierre con el botón o tocando el fondo y foco atrapado.
   Lo usan el formulario de contacto y el "Leer más" del Método. Devolver el foco queda a cargo de `onClose`. */

export function openModal(d: HTMLDialogElement | null): boolean {
  if (!d || d.open) return false
  d.showModal()
  document.documentElement.classList.add('dlg-open')
  d.querySelector<HTMLElement>('.modal-head h2')?.focus({ preventScroll: true })
  return true
}

// Un clic en el fondo (el propio <dialog>, fuera del panel) cierra
const onBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
  if (e.target === e.currentTarget) e.currentTarget.close()
}

// Foco atrapado: el <dialog> modal deja el resto inerte, pero Tab puede salir hacia la interfaz del navegador.
// Acá Tab y Mayús+Tab dan la vuelta entre el primer y el último elemento enfocable del pop-up.
const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
  if (e.key !== 'Tab') return
  const d = e.currentTarget
  const items = Array.from(
    d.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]), summary, [tabindex="0"]'),
  ).filter((el) => !el.closest('[inert]') && el.getClientRects().length > 0)
  if (!items.length) return
  const first = items[0], last = items[items.length - 1]
  const active = document.activeElement
  const onTitle = active === d || active?.matches('.modal-head h2')
  if (e.shiftKey && (active === first || onTitle)) { e.preventDefault(); last.focus() }
  else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus() }
}

interface ModalProps {
  ref: Ref<HTMLDialogElement>
  className: string
  titleId: string
  title: string
  onClose: () => void
  children: ReactNode
}

export function Modal({ ref, className, titleId, title, onClose, children }: ModalProps) {
  return (
    <dialog
      ref={ref}
      className={`modal ${className}`}
      aria-labelledby={titleId}
      onClick={onBackdrop}
      onKeyDown={onKeyDown}
      onClose={() => { document.documentElement.classList.remove('dlg-open'); onClose() }}
    >
      <div className="modal-panel">
        <div className="modal-head">
          <h2 id={titleId} tabIndex={-1}>{title}</h2>
          <button type="button" className="modal-close" aria-label="Cerrar" onClick={(e) => e.currentTarget.closest('dialog')?.close()}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
