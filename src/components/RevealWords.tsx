import type React from 'react'
/* Frase con revelado por palabras atado al scroll. Las palabras son <span> estáticos (van en el HTML
   prerenderizado); el movimiento es CSS (ver sections.css). Sin soporte, useScrollFallback marca data-in. */
export function RevealWords({ text, className = '' }: { text: string; className?: string }) {
  const words = text.split(' ')
  const step = (28 / words.length).toFixed(2)
  return (
    <p data-reveal className={`rw-wrap ${className}`} style={{ '--s': step } as React.CSSProperties}>
      {words.map((w, i) => (
        <span key={i} className="rw" style={{ '--w': i } as React.CSSProperties}>{w}{i < words.length - 1 ? ' ' : ''}</span>
      ))}
    </p>
  )
}
