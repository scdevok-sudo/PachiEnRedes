/* Años de experiencia. Se calculan con el año en que se hace el build (no el de quien visita), así el HTML
   prerenderizado y el JavaScript dicen siempre lo mismo: para que cambie hay que volver a publicar el sitio. */
export const INICIO_EXPERIENCIA = 2020
export const ANIOS_EXPERIENCIA = __BUILD_YEAR__ - INICIO_EXPERIENCIA
