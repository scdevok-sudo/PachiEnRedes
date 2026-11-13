import { useRef } from 'react'
import { services } from '../data/services'
import { useMarquee } from '../lib/useMarquee'

function ServiceSet({ hidden }: { hidden?: boolean }) {
  return (
    <ul
      className="marquee-set"
      {...(hidden ? { 'aria-hidden': true } : { 'aria-label': 'Servicios' })}
    >
      {services.map((s) => (
        <li key={s.id} className="marquee-item">
          <span>{s.title}</span>
          <span aria-hidden="true" className="marquee-dot" />
        </li>
      ))}
    </ul>
  )
}

export function ServicesStrip() {
  const root = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  useMarquee(root, track)
  return (
    <div
      ref={root}
      className="marquee on-accent overflow-hidden bg-accent py-5 text-ink font-display text-[clamp(26px,3.4vw,44px)] font-extrabold tracking-[-0.02em]"
    >
      <div ref={track} className="marquee-track">
        <ServiceSet />
        <ServiceSet hidden />
      </div>
    </div>
  )
}
