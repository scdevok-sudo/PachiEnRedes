import type { ReactNode } from 'react'

/* h2 de sección. La serif de títulos tiene un solo peso; el énfasis es una palabra en cursiva (<em>). */
export function KTitle({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) {
  return <h2 id={id} className={className}>{children}</h2>
}
