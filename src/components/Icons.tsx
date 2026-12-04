/** Pictograma de WhatsApp en línea: globo de diálogo con auricular. Trazo de 3 px a tamaño 28. */
export function WhatsAppIcon({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 28 28" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={3 * 28 / size} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M14 3.5a10.5 10.5 0 0 0-9 15.8L3.5 24.5l5.3-1.4A10.5 10.5 0 1 0 14 3.5z" />
      <path d="M10.6 9.6c-.5.9-.4 2.5 1.2 4.4s3.4 2.6 4.3 2.3l1-1.1-1.9-1.4-.9.7c-.8-.4-1.6-1.2-2-2l.7-.9-1.3-1.9z" strokeWidth="1.6" />
    </svg>
  )
}
