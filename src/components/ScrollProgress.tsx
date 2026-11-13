/* P1 · F. Línea fina de progreso de lectura. Decorativa (aria-hidden) y solo con transform: scaleX.
   Con animation-timeline: scroll() va en CSS puro; sin soporte, useScrollFallback la mueve. */
export function ScrollProgress() {
  return <div className="scroll-progress" aria-hidden="true" />
}
