import { useEffect, useState } from 'react'

/** matchMedia resuelto después de hidratar (arranca en `initial` para no desajustar el HTML prerenderizado). */
export function useMedia(query: string, initial = false): boolean {
  const [matches, setMatches] = useState(initial)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setMatches(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [query])
  return matches
}
