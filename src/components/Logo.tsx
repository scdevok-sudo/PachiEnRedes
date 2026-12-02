/* Logo oficial (PNG extraídos del manual, ver src/assets/brand/LEEME.txt; pendientes los SVG de Paz).
   `className` fija la altura; el ancho sale de la proporción del archivo, así no hay deformación ni
   salto de layout. Área de seguridad (2x) la deja quien lo ubica.
   Es decorativo (alt vacío): el nombre accesible lo pone quien lo envuelve. */
import horizontalColor from '../assets/brand/paz-logo-horizontal-color.png'
import horizontalReversa from '../assets/brand/paz-logo-horizontal-reversa.png'
import simboloColor from '../assets/brand/paz-simbolo-color.png'
import simboloReversa from '../assets/brand/paz-simbolo-reversa.png'

const FILES = {
  horizontal: {
    color: { src: horizontalColor, width: 600, height: 138 },
    reversa: { src: horizontalReversa, width: 480, height: 111 },
  },
  simbolo: {
    color: { src: simboloColor, width: 227, height: 303 },
    reversa: { src: simboloReversa, width: 227, height: 303 },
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
