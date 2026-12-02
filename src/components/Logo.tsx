/* Logo oficial. Los archivos viven en src/assets/brand/ como <variant>-<tone>.(svg|png).
   La caja tiene tamaño fijo (lo da `className`), así que cargar o no el archivo no mueve nada.
   Si falta, queda un recuadro punteado con un texto entre corchetes que detecta check:placeholders.
   Es decorativo (alt vacío): el nombre accesible lo pone quien lo envuelve. */
const files = import.meta.glob<string>('../assets/brand/*.{svg,png}', { eager: true, query: '?url', import: 'default' })

interface LogoProps {
  variant: 'horizontal' | 'simbolo'
  tone: 'color' | 'reversa'
  className?: string
}

export function Logo({ variant, tone, className = '' }: LogoProps) {
  const name = `${variant}-${tone}`
  const src = files[`../assets/brand/${name}.svg`] ?? files[`../assets/brand/${name}.png`]
  if (src) return <img src={src} alt="" className={`block object-contain object-left ${className}`} />
  return (
    <span aria-hidden="true" className={`box-border flex flex-none items-center justify-center overflow-hidden rounded-md border border-dashed border-current text-[10px] leading-none whitespace-nowrap opacity-70 ${className}`}>
      <span className={variant === 'simbolo' ? 'sr-only' : ''}>{`[Logo pendiente: ${variant} ${tone}]`}</span>
    </span>
  )
}
