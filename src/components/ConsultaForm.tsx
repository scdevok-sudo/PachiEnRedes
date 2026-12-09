import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { track } from '../lib/analytics'
import { emptyConsulta, whatsappLink, type ConsultaData } from '../lib/consulta'
import { sendConsulta, validate, type Canal, type Errors } from '../lib/envio'
import { ETAPAS, FIELD_LABELS, INVERSIONES, LIMITS, NECESIDADES, NEXT_STEPS, STEP_TITLES } from '../data/form'
import { privacy } from '../data/site'
import { WhatsAppIcon } from './Icons'

type Step = 1 | 2 | 3
type Status = 'idle' | 'sending' | 'ok' | 'error'

const MIN_FILL_MS = 3000 // antispam: menos que esto desde que se abrió el formulario = bot
const ORDER: Step[] = [1, 2, 3]

/* Formulario de contacto: 3 pasos, una pregunta por pantalla. Vive dentro del pop-up (ContactDialog).
   Los 3 pasos (y la confirmación) están siempre en el DOM apilados en la misma celda de una grilla:
   el pop-up toma el alto del más alto y no cambia al avanzar. Los que no están activos van con `inert` y
   visibility hidden. `onDone` avisa al pop-up que la consulta se envió (para limpiar el formulario al cerrar). */
export function ConsultaForm({ onDone, initialNecesidad }: { onDone?: () => void; initialNecesidad?: string }) {
  const uid = useId().replace(/:/g, '')
  // Una respuesta rápida de Contacto ya contesta el paso 1: el formulario arranca con esa necesidad y en el paso 2.
  const preset = initialNecesidad && NECESIDADES.some((n) => n.value === initialNecesidad) ? initialNecesidad : ''
  const [data, setData] = useState<ConsultaData>(preset ? { ...emptyConsulta, necesidades: [preset] } : emptyConsulta)
  const [step, setStep] = useState<Step>(preset ? 2 : 1)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [canal, setCanal] = useState<Canal>('whatsapp')
  const [saved, setSaved] = useState(true) // por WhatsApp se llega a la confirmación aunque no se haya guardado

  const openedAt = useRef(0)
  const started = useRef(false)
  const hp = useRef<HTMLInputElement>(null)
  const legends = useRef<Record<number, HTMLLegendElement | null>>({})
  const doneRef = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)

  const done = status === 'ok'
  const id = (k: string) => `${uid}-${k}`

  useEffect(() => {
    openedAt.current = Date.now()
  }, [])

  // Al cambiar de paso, el foco va al título del paso (no en el montaje inicial)
  useEffect(() => {
    if (!moved.current) return
    legends.current[step]?.focus({ preventScroll: true })
  }, [step])
  useEffect(() => {
    if (!done) return
    doneRef.current?.focus({ preventScroll: true })
    onDone?.()
  }, [done, onDone])

  const set = <K extends keyof ConsultaData>(k: K, v: ConsultaData[K]) => {
    setData((d) => ({ ...d, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }
  const toggleNecesidad = (v: string) => {
    const has = data.necesidades.includes(v)
    set('necesidades', has ? data.necesidades.filter((x) => x !== v) : [...data.necesidades, v])
  }

  const onStart = () => {
    if (started.current) return
    started.current = true
    track('form_start')
  }

  // Foco al primer campo con error
  const focusError = (errs: Errors) => {
    const order: (keyof ConsultaData)[] = ['necesidades', 'nombre', 'whatsapp', 'correo']
    const first = order.find((k) => errs[k])
    if (!first) return
    requestAnimationFrame(() => {
      const el = document.getElementById(first === 'necesidades' ? id('nec-0') : id(first))
      el?.focus({ preventScroll: false })
    })
  }

  const goTo = (to: Step) => {
    moved.current = true
    setErrors({})
    setStep(to)
    track('form_step', { step: String(to) })
  }
  const next = () => {
    const errs = validate(step, data)
    if (Object.keys(errs).length) {
      setErrors(errs)
      focusError(errs)
      return
    }
    if (step < 3) goTo((step + 1) as Step)
  }

  const submit = async (via: Canal) => {
    if (status === 'sending') return
    // Se valida todo; si hay error en un paso anterior, se vuelve a ese paso
    for (const s of ORDER) {
      const errs = validate(s, data, via)
      if (Object.keys(errs).length) {
        if (s !== step) { moved.current = true; setStep(s) }
        setErrors(errs)
        focusError(errs)
        return
      }
    }
    track('form_submit', { canal: via })
    // Antispam: honeypot lleno o formulario completado en menos de 3 s. Parece un éxito, pero no se envía.
    const bot = Boolean(hp.current?.value) || Date.now() - openedAt.current < MIN_FILL_MS
    // 1) El POST sale primero (fetch con keepalive: el navegador lo completa aunque la pestaña se cierre o se
    //    cambie de inmediato). sendConsulta llama a fetch de forma síncrona, antes de su primer await.
    const saving = bot ? Promise.resolve({ ok: true }) : sendConsulta(data, via, { keepalive: true })
    // 2) Después window.open, en el mismo tick del click del usuario: los navegadores móviles no lo bloquean.
    if (via === 'whatsapp') {
      onWa()
      window.open(whatsappLink(data), '_blank', 'noopener')
    }
    setCanal(via)
    setStatus('sending')
    const res = await saving
    setSaved(res.ok)
    // Por WhatsApp lo importante es que el mensaje salga: un fallo al guardar no frena nada
    setStatus(res.ok || via === 'whatsapp' ? 'ok' : 'error')
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (step < 3) next()
    else void submit('whatsapp') // Enter en un campo = botón principal
  }

  const sending = status === 'sending'
  const waHref = whatsappLink(data)
  const live =
    status === 'sending' ? 'Enviando tu consulta.' :
    status === 'ok' ? (saved ? 'Consulta enviada.' : 'Se abrió WhatsApp. Falta que envíes el mensaje.') :
    status === 'error' ? 'No se pudo guardar la consulta. Podés seguir por WhatsApp.' : ''

  const pos = (s: number) => (done ? 'before' : s < step ? 'before' : s === step ? 'active' : 'after')

  return (
    <div className="consulta" onFocus={onStart}>
      <form className="consulta-form" noValidate onSubmit={onSubmit} aria-label="Armá tu consulta">
        <div className="consulta-stage">
          {/* Paso 1 */}
          <div className="consulta-step" data-pos={pos(1)} inert={pos(1) !== 'active'}>
          <fieldset className="consulta-fs" aria-describedby={errors.necesidades ? id('nec-err') : undefined}>
            <Legend n={1} refCb={(el) => (legends.current[1] = el)} />
            <div className="chips">
              {NECESIDADES.map((o, i) => (
                <label key={o.value} className="chip">
                  <input
                    id={id(`nec-${i}`)}
                    type="checkbox"
                    name="necesidades"
                    value={o.value}
                    checked={data.necesidades.includes(o.value)}
                    onChange={() => toggleNecesidad(o.value)}
                    aria-invalid={errors.necesidades ? true : undefined}
                  />
                  <span>{o.value}</span>
                </label>
              ))}
            </div>
            <ErrorText id={id('nec-err')}>{errors.necesidades}</ErrorText>
            <div className="consulta-actions">
              <button type="button" className="btn btn-lima cbtn cbtn-primary" onClick={next}>Siguiente</button>
            </div>
            <a className="consulta-wa" href={waHref} target="_blank" rel="noopener" onClick={onWa}>
              Prefiero seguir por WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </fieldset>
          </div>

          <>
          {/* Paso 2 */}
          <div className="consulta-step" data-pos={pos(2)} inert={pos(2) !== 'active'}>
          <fieldset className="consulta-fs">
            <Legend n={2} refCb={(el) => (legends.current[2] = el)} />
            <Radios legend={FIELD_LABELS.etapa} name="etapa" options={ETAPAS} value={data.etapa} onChange={(v) => set('etapa', v)} />
            <Field label={`${FIELD_LABELS.web} (opcional)`} id={id('web')}>
              <input
                id={id('web')} className="input" type="text" name="web" inputMode="url" autoComplete="off" maxLength={LIMITS.web}
                placeholder="@usuario o www.tumarca.com" value={data.web} onChange={(e) => set('web', e.target.value)}
              />
            </Field>
            <Radios legend={FIELD_LABELS.inversion} name="inversion" options={INVERSIONES} value={data.inversion} onChange={(v) => set('inversion', v)} />
            <div className="consulta-actions">
              <button type="button" className="btn btn-ghost cbtn cbtn-secondary" onClick={() => goTo(1)}>Atrás</button>
              <button type="button" className="btn btn-lima cbtn cbtn-primary" onClick={next}>Siguiente</button>
            </div>
            <a className="consulta-wa" href={waHref} target="_blank" rel="noopener" onClick={onWa}>
              Prefiero seguir por WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </fieldset>
          </div>

          {/* Paso 3 */}
          <div className="consulta-step" data-pos={pos(3)} inert={pos(3) !== 'active'}>
          <fieldset className="consulta-fs">
            <Legend n={3} refCb={(el) => (legends.current[3] = el)} />
            <Field label={FIELD_LABELS.nombre} id={id('nombre')} error={errors.nombre}>
              <input
                id={id('nombre')} className="input" type="text" name="nombre" autoComplete="name" maxLength={LIMITS.nombre}
                value={data.nombre} onChange={(e) => set('nombre', e.target.value)}
                aria-invalid={errors.nombre ? true : undefined} aria-describedby={errors.nombre ? `${id('nombre')}-err` : undefined} aria-required="true"
              />
            </Field>
            <div className="consulta-pair">
              <Field label={FIELD_LABELS.whatsapp} id={id('whatsapp')} error={errors.whatsapp} hint="Con o sin código de área">
                <input
                  id={id('whatsapp')} className="input" type="tel" name="whatsapp" autoComplete="tel" inputMode="tel" maxLength={LIMITS.whatsapp}
                  value={data.whatsapp} onChange={(e) => set('whatsapp', e.target.value)}
                  aria-invalid={errors.whatsapp ? true : undefined}
                  aria-describedby={[`${id('whatsapp')}-hint`, errors.whatsapp && `${id('whatsapp')}-err`].filter(Boolean).join(' ')}
                />
              </Field>
              <Field label={FIELD_LABELS.correo} id={id('correo')} error={errors.correo}>
                <input
                  id={id('correo')} className="input" type="email" name="correo" autoComplete="email" maxLength={LIMITS.correo}
                  value={data.correo} onChange={(e) => set('correo', e.target.value)}
                  aria-invalid={errors.correo ? true : undefined} aria-describedby={errors.correo ? `${id('correo')}-err` : undefined}
                />
              </Field>
            </div>
            <Field label={`${FIELD_LABELS.mensaje} (opcional)`} id={id('mensaje')}>
              <textarea
                id={id('mensaje')} className="input input-area" name="mensaje" rows={3} maxLength={LIMITS.mensaje}
                value={data.mensaje} onChange={(e) => set('mensaje', e.target.value)}
              />
            </Field>
            {/* Honeypot: fuera de pantalla, sin foco y oculto para lectores */}
            <div className="hp" aria-hidden="true">
              <label>No completar este campo<input ref={hp} type="text" name="sitio_web" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
            </div>
            {status === 'error' && (
              <div className="consulta-error" role="alert">
                <p>No pude guardar tu consulta, pero no se pierde: el mensaje ya está armado, seguí por WhatsApp.</p>
                <a className="btn cbtn cbtn-secondary" href={waHref} target="_blank" rel="noopener" onClick={onWa}>
                  Seguir por WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              </div>
            )}
            <div className="consulta-send">
              <button type="submit" className="btn btn-lima cbtn cbtn-primary cbtn-wa" disabled={sending} aria-describedby={id('wa-help')}>
                <WhatsAppIcon size={22} />
                {sending && canal === 'whatsapp' ? 'Abriendo WhatsApp' : 'Enviarlo por WhatsApp'}
              </button>
              <p id={id('wa-help')} className="field-hint">Se abre WhatsApp con tu mensaje ya armado.</p>
              <div className="consulta-actions">
                <button type="button" className="btn btn-ghost cbtn cbtn-secondary" onClick={() => void submit('correo')} disabled={sending}>
                  {sending && canal === 'correo' ? 'Enviando' : 'Enviar consulta'}
                </button>
                <button type="button" className="cbtn cbtn-tertiary" onClick={() => goTo(2)} disabled={sending}>Atrás</button>
              </div>
            </div>
            <p className="consulta-privacy">
              Uso tus datos solo para responderte. Al enviar, aceptás la{' '}
              {/* En pestaña nueva: así no se pierde lo que ya está cargado en el formulario */}
              <a href={privacy.href} target="_blank" rel="noopener">política de privacidad<span className="sr-only"> (se abre en una pestaña nueva)</span></a>.
            </p>
          </fieldset>
          </div>

          {/* Confirmación */}
          <div className="consulta-step consulta-done" data-pos={done ? 'active' : 'after'} inert={!done}>
            <svg className="done-check" viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true">
              <circle className="done-ring" cx="32" cy="32" r="29" pathLength="1" />
              <path className="done-tick" d="M19 33.5l9.5 9.5L45.5 24" pathLength="1" />
            </svg>
            <h3 ref={doneRef} tabIndex={-1} className="consulta-title">{saved ? 'Recibí tu consulta.' : 'Falta un paso.'}</h3>
            {canal === 'whatsapp' ? (
              <>
                {!saved && <p className="consulta-lead">Tocá enviar en WhatsApp para que tu mensaje me llegue.</p>}
                <a className="consulta-wa" href={waHref} target="_blank" rel="noopener" onClick={onWa}>
                  Si no se abrió WhatsApp, tocá acá<span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              </>
            ) : (
              <div className="consulta-next">
                <h4 className="consulta-next-title">¿Qué pasa después?</h4>
                <ol>
                  {NEXT_STEPS.map((t) => <li key={t}>{t}</li>)}
                </ol>
              </div>
            )}
          </div>
          </>
        </div>

        <p className="sr-only" role="status" aria-live="polite">{live}</p>
      </form>

    </div>
  )
}

/** Todo clic a WhatsApp desde el formulario */
const onWa = () => track('whatsapp_click', { origen: 'form' })

function Legend({ n, refCb }: { n: Step; refCb: (el: HTMLLegendElement | null) => void }) {
  return (
    <legend ref={refCb} tabIndex={-1} className="consulta-title">
      <span className="consulta-step-count">Paso {n} de 3</span>
      {STEP_TITLES[n]}
    </legend>
  )
}

function Field({ label, id, error, hint, children }: { label: string; id: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && <p id={`${id}-hint`} className="field-hint">{hint}</p>}
      <ErrorText id={`${id}-err`}>{error}</ErrorText>
    </div>
  )
}

function ErrorText({ id, children }: { id: string; children?: string }) {
  return children ? <p id={id} className="field-error">{children}</p> : null
}

function Radios({ legend, name, options, value, onChange }: { legend: string; name: string; options: readonly string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset className="group">
      <legend>{legend} <span className="opt">(opcional)</span></legend>
      <div className="chips">
        {options.map((o) => (
          <label key={o} className="chip">
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
