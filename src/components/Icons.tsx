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
