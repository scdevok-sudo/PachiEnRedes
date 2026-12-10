import type { ReactNode } from 'react'

/* Etiqueta de sección: las versales del manual se reservan para esto. */
export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`m-0 text-[12px] font-semibold tracking-[0.18em] uppercase ${className}`}>{children}</p>
}
