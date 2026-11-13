import { services } from '../data/services'

/* Estado estático (sin movimiento): los cuatro servicios en filas que envuelven.
   Es también el estado final de prefers-reduced-motion. El marquee llega con P1 · C. */
export function ServicesStrip() {
  return (
    <div className="on-accent overflow-hidden bg-accent py-5 text-ink">
      <ul
        aria-label="Servicios"
        className="m-0 flex list-none flex-wrap items-center justify-center p-0 font-display text-[clamp(26px,3.4vw,44px)] font-extrabold tracking-[-0.02em]"
      >
        {services.map((s, i) => (
          <li key={s.id} className="flex items-center">
            <span className="px-7 sm:whitespace-nowrap">{s.title}</span>
            {i < services.length - 1 && (
              <span aria-hidden="true" className="h-2.5 w-2.5 flex-none rounded-full bg-ink" />
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
