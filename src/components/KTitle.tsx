/* h2 de sección. La animación de peso anterior se retiró: la serif de títulos tiene un solo peso. */
export function KTitle({ children, className = '' }: { children: string; className?: string }) {
  return <h2 className={className}>{children}</h2>
}
