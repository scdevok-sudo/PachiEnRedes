/* h2 con tipografía cinética (P1 · B). El peso va de 300 a 800 una vez al entrar al viewport.
   Para que no haya cambio de layout, el ::after reserva el texto completo en peso 800
   (invisible) en la misma celda de la grilla: el tamaño del título es siempre el final. */
export function KTitle({ children, className = '' }: { children: string; className?: string }) {
  return (
    <h2 className={`kinetic ${className}`} data-text={children} data-reveal>
      <span className="k-live">{children}</span>
    </h2>
  )
}
