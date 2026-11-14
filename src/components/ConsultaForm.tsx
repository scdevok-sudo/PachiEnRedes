import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { track } from '../lib/analytics'
import {
  ETAPAS, LIMITS, NO_SE, PLAZOS, SERVICIOS, emptyConsulta, sendConsulta, validate, whatsappLink,
  type ConsultaData, type Errors,
} from '../lib/consulta'
import { placeholders } from '../data/site'

type Step = 1 | 2 | 3
type Status = 'idle' | 'sending' | 'ok' | 'error'
type Mode = 'save' | 'save-wa'

const TITLES: Record<Step, string> = {
  1: '¿Qué necesitás?',
  2: 'Sobre tu marca',
  3: 'Cómo te contacto',
}
const MIN_FILL_MS = 3000 // antispam: menos que esto desde que se abrió el formulario = bot
const ORDER: Step[] = [1, 2, 3]

/* Formulario "armá tu consulta": 3 pasos, una pregunta por pantalla.
   Los 3 pasos (y la confirmación) están siempre en el DOM apilados en la misma celda de una grilla:
   la sección toma el alto del más alto y no cambia al avanzar (CLS 0). Los que no están activos van
   con `inert` y visibility hidden. El HTML prerenderizado muestra el paso 1. */
export function ConsultaForm() {
  const uid = useId().replace(/:/g, '')
  const [data, setData] = useState<ConsultaData>(emptyConsulta)
  const [step, setStep] = useState<Step>(1)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [viaWa, setViaWa] = useState(false)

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
    if (done) doneRef.current?.focus({ preventScroll: true })
  }, [done])

  const set = <K extends keyof ConsultaData>(k: K, v: ConsultaData[K]) => {
    setData((d) => ({ ...d, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }
  const toggleServicio = (v: string) => {
    const has = data.servicios.includes(v)
    let next: string[]
    if (v === NO_SE) next = has ? [] : [NO_SE]
    else next = has ? data.servicios.filter((x) => x !== v) : [...data.servicios.filter((x) => x !== NO_SE), v]
    set('servicios', next)
  }

  const onStart = () => {
    if (started.current) return
    started.current = true
    track('form_start')
  }

  // Foco al primer campo con error
  const focusError = (errs: Errors) => {
    const order: (keyof ConsultaData)[] = ['servicios', 'marca', 'nombre', 'whatsapp', 'correo']
    const first = order.find((k) => errs[k])
    if (!first) return
    requestAnimationFrame(() => {
      const el = document.getElementById(first === 'servicios' ? id('serv-0') : id(first))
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

  const submit = async (mode: Mode) => {
    if (status === 'sending') return
    // Se valida todo; si hay error en un paso anterior, se vuelve a ese paso
    for (const s of ORDER) {
      const errs = validate(s, data)
      if (Object.keys(errs).length) {
        if (s !== step) { moved.current = true; setStep(s) }
        setErrors(errs)
        focusError(errs)
        return
      }
    }
    track('form_submit', { modo: mode === 'save' ? 'guardar' : 'guardar_y_whatsapp' })
    // window.open va en el mismo tick del click (antes de cualquier await): los navegadores móviles no lo bloquean.
    if (mode === 'save-wa') {
      track('whatsapp_click', { location: 'formulario' })
      window.open(whatsappLink(data), '_blank', 'noopener')
    }
    setViaWa(mode === 'save-wa')
    setStatus('sending')
    // Antispam: honeypot lleno o formulario completado en menos de 3 s. Parece un éxito, pero no se envía.
    const bot = Boolean(hp.current?.value) || Date.now() - openedAt.current < MIN_FILL_MS
    const res = bot ? { ok: true } : await sendConsulta(data, { keepalive: mode === 'save-wa' })
    setStatus(res.ok ? 'ok' : 'error')
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (step < 3) next()
    else void submit('save')
  }

  const sending = status === 'sending'
  const waHref = whatsappLink(data)
  const onWa = () => track('whatsapp_click', { location: 'formulario' })
  const live =
    status === 'sending' ? 'Enviando tu consulta.' :
    status === 'ok' ? 'Consulta enviada.' :
    status === 'error' ? 'No se pudo guardar la consulta. Podés seguir por WhatsApp.' : ''

  const pos = (s: number) => (done ? 'before' : s < step ? 'before' : s === step ? 'active' : 'after')

  return (
    <div className="consulta" onFocus={onStart}>
      <noscript>
        <style>{'.consulta-form{display:none}'}</style>
        <p className="consulta-nojs">
          El formulario necesita JavaScript. Escribime por WhatsApp o por Instagram con los botones de al lado.
        </p>
      </noscript>

      <form className="consulta-form" noValidate onSubmit={onSubmit} aria-label="Armá tu consulta">
        <div className="consulta-stage">
          {/* Paso 1 */}
          <div className="consulta-step" data-pos={pos(1)} inert={pos(1) !== 'active'}>
          <fieldset className="consulta-fs" aria-describedby={errors.servicios ? id('serv-err') : undefined}>
            <Legend n={1} refCb={(el) => (legends.current[1] = el)} />
            <div className="chips">
              {SERVICIOS.map((s, i) => (
                <label key={s} className="chip">
                  <input
                    id={id(`serv-${i}`)}
                    type="checkbox"
                    name="servicios"
                    value={s}
                    checked={data.servicios.includes(s)}
                    onChange={() => toggleServicio(s)}
                    aria-invalid={errors.servicios ? true : undefined}
                  />
                  <span>{s}</span>
                </label>
              ))}
            </div>
            <ErrorText id={id('serv-err')}>{errors.servicios}</ErrorText>
            <div className="consulta-actions">
              <button type="button" className="btn btn-accent cbtn cbtn-primary" onClick={next}>Siguiente</button>
            </div>
            <a className="consulta-wa" href={waHref} target="_blank" rel="noopener" onClick={onWa}>
              Prefiero seguir por WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </fieldset>
          </div>

          {/* Pasos 2, 3 y confirmación: solo en el cliente. El HTML prerenderizado lleva el paso 1 y la
              isla lo reemplaza al activarse (ver ConsultaIsland). Menos DOM al cargar = menos estilo/layout. */}
          {!import.meta.env.SSR && (
            <>
          {/* Paso 2 */}
          <div className="consulta-step" data-pos={pos(2)} inert={pos(2) !== 'active'}>
          <fieldset className="consulta-fs">
            <Legend n={2} refCb={(el) => (legends.current[2] = el)} />
            <Field label="Nombre de tu marca o emprendimiento" id={id('marca')} error={errors.marca}>
              <input
                id={id('marca')} className="input" type="text" name="marca" autoComplete="organization" maxLength={LIMITS.marca}
                value={data.marca} onChange={(e) => set('marca', e.target.value)}
                aria-invalid={errors.marca ? true : undefined} aria-describedby={errors.marca ? `${id('marca')}-err` : undefined} aria-required="true"
              />
            </Field>
            <Field label="Instagram o web (opcional)" id={id('web')}>
              <input
                id={id('web')} className="input" type="text" name="web" inputMode="url" autoComplete="off" maxLength={LIMITS.web}
                placeholder="@usuario o www.tumarca.com" value={data.web} onChange={(e) => set('web', e.target.value)}
              />
            </Field>
            <Radios legend="¿En qué etapa estás?" name="etapa" options={ETAPAS.map((o) => o.value)} value={data.etapa} onChange={(v) => set('etapa', v)} />
            <Radios legend="¿Para cuándo?" name="plazo" options={PLAZOS.map((o) => o.value)} value={data.plazo} onChange={(v) => set('plazo', v)} />
            <div className="consulta-actions">
              <button type="button" className="btn btn-ghost cbtn cbtn-secondary" onClick={() => goTo(1)}>Atrás</button>
              <button type="button" className="btn btn-accent cbtn cbtn-primary" onClick={next}>Siguiente</button>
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
            <Field label="Tu nombre" id={id('nombre')} error={errors.nombre}>
              <input
                id={id('nombre')} className="input" type="text" name="nombre" autoComplete="name" maxLength={LIMITS.nombre}
                value={data.nombre} onChange={(e) => set('nombre', e.target.value)}
                aria-invalid={errors.nombre ? true : undefined} aria-describedby={errors.nombre ? `${id('nombre')}-err` : undefined} aria-required="true"
              />
            </Field>
            <div className="consulta-pair">
              <Field label="WhatsApp" id={id('whatsapp')} error={errors.whatsapp} hint="Con o sin código de área">
                <input
                  id={id('whatsapp')} className="input" type="tel" name="whatsapp" autoComplete="tel" inputMode="tel" maxLength={LIMITS.whatsapp}
                  value={data.whatsapp} onChange={(e) => set('whatsapp', e.target.value)}
                  aria-invalid={errors.whatsapp ? true : undefined}
                  aria-describedby={[`${id('whatsapp')}-hint`, errors.whatsapp && `${id('whatsapp')}-err`].filter(Boolean).join(' ')}
                />
              </Field>
              <Field label="Correo (opcional)" id={id('correo')} error={errors.correo}>
                <input
                  id={id('correo')} className="input" type="email" name="correo" autoComplete="email" maxLength={LIMITS.correo}
                  value={data.correo} onChange={(e) => set('correo', e.target.value)}
                  aria-invalid={errors.correo ? true : undefined} aria-describedby={errors.correo ? `${id('correo')}-err` : undefined}
                />
              </Field>
            </div>
            <Field label="Mensaje (opcional)" id={id('mensaje')}>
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
                <p>No pude guardar tu consulta, pero no se pierde: seguí por WhatsApp con el mensaje ya armado.</p>
                <a className="btn cbtn cbtn-secondary" href={waHref} target="_blank" rel="noopener" onClick={onWa}>
                  Seguir por WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              </div>
            )}
            <div className="consulta-actions consulta-actions-3">
              <button type="button" className="btn btn-ghost cbtn cbtn-secondary" onClick={() => goTo(2)} disabled={sending}>Atrás</button>
              <button type="submit" className="btn btn-accent cbtn cbtn-primary" disabled={sending}>
                {sending && !viaWa ? 'Enviando' : 'Enviar consulta'}
              </button>
              <button type="button" className="btn btn-ghost cbtn cbtn-secondary" disabled={sending} onClick={() => void submit('save-wa')}>
                {sending && viaWa ? 'Enviando' : 'Enviar y abrir WhatsApp'}
              </button>
            </div>
            <p className="consulta-privacy">
              Uso tus datos solo para responderte. <span className="consulta-pending">{placeholders.privacy}</span>
            </p>
            <a className="consulta-wa" href={waHref} target="_blank" rel="noopener" onClick={onWa}>
              Prefiero seguir por WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </fieldset>
          </div>

          {/* Confirmación */}
          <div className="consulta-step consulta-done" data-pos={done ? 'active' : 'after'} inert={!done}>
            <h3 ref={doneRef} tabIndex={-1} className="consulta-title">Recibí tu consulta.</h3>
            <p className="consulta-lead">
              {viaWa
                ? 'Ya quedó guardada y se abrió WhatsApp en otra pestaña. Si no lo ves, volvé a abrirlo desde acá.'
                : 'Ya quedó guardada. Te respondo por el medio que dejaste. Si preferís no esperar, seguí por WhatsApp con el mensaje ya armado.'}
            </p>
            <div className="consulta-actions">
              <a className="btn btn-accent cbtn cbtn-primary" href={waHref} target="_blank" rel="noopener" onClick={onWa}>
                Seguir por WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </div>
          </div>
            </>
          )}
        </div>

        <p className="sr-only" role="status" aria-live="polite">{live}</p>
      </form>

    </div>
  )
}

function Legend({ n, refCb }: { n: Step; refCb: (el: HTMLLegendElement | null) => void }) {
  return (
    <legend ref={refCb} tabIndex={-1} className="consulta-title">
      <span className="consulta-step-count">Paso {n} de 3</span>
      {TITLES[n]}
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
