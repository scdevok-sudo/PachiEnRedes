import type { ComponentType } from 'react'

/** Lo completa entry-server.tsx antes de renderizar. El cliente nunca lo llena, así el formulario
    queda en un chunk aparte (ver ConsultaIsland). */
export const ssrSlot: { form: ComponentType | null } = { form: null }
