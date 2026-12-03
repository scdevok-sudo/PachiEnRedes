import type { ServiceIcon } from '../data/services'

interface IconProps {
  size?: number
  strokeWidth?: number
  className?: string
}

export function ChatIcon({ size = 20, strokeWidth = 2, className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" className={className} aria-hidden="true">
      <path pathLength="1" d="M4 5h16v11H9l-5 4z" />
    </svg>
  )
}

function VideoIcon({ size = 36, strokeWidth = 1.8, className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" className={`icon ${className ?? ''}`} aria-hidden="true">
      <rect pathLength="1" x="3" y="5" width="18" height="14" rx="3" />
      <path pathLength="1" d="M10 9.5v5l4.5-2.5z" />
    </svg>
  )
}

function CompassIcon({ size = 36, strokeWidth = 1.8, className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" className={`icon ${className ?? ''}`} aria-hidden="true">
      <circle pathLength="1" cx="12" cy="12" r="9" />
      <path pathLength="1" d="M15.5 8.5l-2 5-5 2 2-5z" />
    </svg>
  )
}

function RouteIcon({ size = 36, strokeWidth = 1.8, className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round" className={`icon ${className ?? ''}`} aria-hidden="true">
      <circle pathLength="1" cx="6" cy="18" r="2.2" />
      <circle pathLength="1" cx="18" cy="6" r="2.2" />
      <path pathLength="1" d="M8.2 18h5.8a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h5.8" />
    </svg>
  )
}

export function ServiceIconView({ name, className }: { name: ServiceIcon; className?: string }) {
  switch (name) {
    case 'chat':
      return <ChatIcon size={36} strokeWidth={1.8} className={`icon ${className ?? ''}`} />
    case 'video':
      return <VideoIcon className={className} />
    case 'compass':
      return <CompassIcon className={className} />
    case 'route':
      return <RouteIcon className={className} />
  }
}

/** Pictograma de WhatsApp en línea: globo de diálogo con auricular. Trazo de 3 px a tamaño 28. */
export function WhatsAppIcon({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 28 28" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={3 * 28 / size} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M14 3.5a10.5 10.5 0 0 0-9 15.8L3.5 24.5l5.3-1.4A10.5 10.5 0 1 0 14 3.5z" />
      <path d="M10.6 9.6c-.5.9-.4 2.5 1.2 4.4s3.4 2.6 4.3 2.3l1-1.1-1.9-1.4-.9.7c-.8-.4-1.6-1.2-2-2l.7-.9-1.3-1.9z" strokeWidth="1.6" />
    </svg>
  )
}
