/* Logo oficial en SVG (provisorio: trazado del manual, ver src/assets/brand/svg/LEEME.txt; si Paz entrega el original, reemplazar).
   `?no-inline` los emite siempre como archivo (el símbolo pesa menos de 4 KB y Vite lo metería en el JS).
   `className` fija la altura; el ancho sale de la proporción del archivo, así no hay deformación ni
   salto de layout. Área de seguridad (2x) la deja quien lo ubica.
   Es decorativo (alt vacío): el nombre accesible lo pone quien lo envuelve. */
import horizontalColor from '../assets/brand/svg/paz-logo-horizontal-color.svg?no-inline'
import horizontalReversa from '../assets/brand/svg/paz-logo-horizontal-reversa.svg?no-inline'
import simboloColor from '../assets/brand/svg/paz-simbolo-color.svg?no-inline'
import simboloReversa from '../assets/brand/svg/paz-simbolo-reversa.svg?no-inline'

const FILES = {
  horizontal: {
    color: { src: horizontalColor, width: 1196, height: 272 },
    reversa: { src: horizontalReversa, width: 1196, height: 272 },
  },
  simbolo: {
    color: { src: simboloColor, width: 205, height: 272 },
    reversa: { src: simboloReversa, width: 205, height: 272 },
  },
}

interface LogoProps {
  variant: 'horizontal' | 'simbolo'
  tone: 'color' | 'reversa'
  className?: string
}

export function Logo({ variant, tone, className = '' }: LogoProps) {
  // lazy: el que está oculto por breakpoint no se descarga
  return <img {...FILES[variant][tone]} alt="" loading="lazy" decoding="async" className={`w-auto flex-none ${className}`} />
}
