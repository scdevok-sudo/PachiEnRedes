# Lo que falta para publicar

Qué tiene que entregar Paz para que el sitio salga con contenido real. Es lo que hoy marca `npm run check:placeholders` (textos entre corchetes, recuadros de imagen vacíos, WhatsApp sin número, endpoint del formulario, SEO) más la imagen para compartir en redes. Para ver el estado en cualquier momento: `npm run build:staging` o `npm run check:placeholders:staging`.

Regla del proyecto: **no se inventan datos ni métricas**. Todo lo que aparece en el sitio lo confirma Paz.

## Pendientes de la Fase B (contenido real de Paz)

- ~~Descriptor~~: **confirmado, "Comunicadora estratégica"** en todo el sitio.
- ~~Número de WhatsApp~~: **confirmado.** Va en `VITE_WHATSAPP_NUMBER` (variable de build, no se versiona). Los mensajes arrancan con "Hola Paz, te escribo desde tu web." para distinguir estas consultas.
- ~~Correo~~: **confirmado, frisenbergpaz@gmail.com** (público y de recepción). Falta cargarlo en la propiedad `NOTIFY_EMAIL` del Apps Script (ver `docs/formulario-setup.md`).
- ~~PDF del currículum~~: **recibido** (`public/cv-paz-frisenberg.pdf`, versionado: el repo es privado). A corregir en el original: dice "Estratega de comunicación" y "Eduación", se ve un recuadro de selección sobre el nombre. La licenciatura desde 2022 está bien: Paz lo confirmó y el sitio ya lo dice.
- ~~Instagram~~: **confirmado, el personal @pazfrisenberg** (reemplaza a @pachionline). Va en contacto y en `sameAs` del JSON-LD.
- **Rangos de inversión del formulario**: ¿son por mes o por proyecto?, y si los quiere visibles así. Hasta que lo confirme el sitio solo dice "inversión aproximada".
- ~~Foto para Sobre mí~~: **recibida y publicada.** Hay tres fotos más ya procesadas y sin usar en `src/assets/fotos/` (retrato beige, perfil y serio).
- ~~Material de los proyectos~~: **recibido y publicado** en las cinco ventanas (ver "Proyectos").
- **Logos en SVG, y licencia de Blacker Sans Text (o OK a EB Garamond).**

## Fotos e imágenes

| Qué | Detalle | Dónde se carga | Hoy |
|---|---|---|---|
| ~~Retrato del hero~~ | **Recibido.** Retrato vertical (1792 × 2392 px) con fondo transparente. El hero lo usa a color sobre un panel ciruela (`npm run images`). | Hero (`src/components/Hero.tsx`) | Listo |
| ~~Foto para Sobre mí~~ | **Recibida.** `paz-trabajando-sonriendo`, recorte 4:5 (`npm run images`). El original va en `src/assets/originals/`, fuera de git. | Sobre mí (`src/components/About.tsx`) | Listo |
| ~~Material de los proyectos~~ | **Recibido.** Originales en `src/assets/originals/clientes/`; `npm run images` genera `src/assets/proyectos/`. Los procesados se versionan (el repo es privado); los originales no. | Ventanas de Proyectos (`src/data/works.ts` y `src/data/media.ts`) | Listo |
| Imagen para compartir en redes | 1200 × 630 px. Es la que se ve al pegar el link en WhatsApp o Instagram. | `public/og-image.png` (se genera con `npm run brand`) | Generada con la identidad; Paz puede reemplazarla por una con foto |
| Logo en SVG | Los originales en SVG: color, reversa y símbolo. Hoy se usan PNG de baja resolución extraídos del manual (alcanzan hasta unos 240 px de ancho a 2x). El símbolo reversa es un derivado nuestro: que Paz lo apruebe. | `src/assets/brand/` y `src/components/Logo.tsx` | PNG provisorios, no bloquea |

## Proyectos

Los cinco proyectos (Cruz del Sur Consultorios, Grow Prevención, Mirey, Dermoestética City Bell y Balance) tienen el texto de Paz en `src/data/works.ts` y su material. No se publican resultados numéricos: solo datos que ella confirme.

A confirmar con Paz:

- **Permiso de cada cliente** para mostrar su material.
- **Cruz del Sur, grilla de Instagram**: se ven las visualizaciones de cada publicación (el ojo con el número). ¿Se pueden mostrar? Si no, hace falta otra captura.
- **Grow, última lámina (la 7): oculta.** Dice "08 / 08" y el carrusel tiene 7. ¿Falta una? También muestra el número de WhatsApp del centro.
- **Balance, lámina de llamados a la acción (la 5): oculta.** Dice "Escríbinos" (va "Escribinos"). Se corrige en el diseño original.
- **Las portadas (mockups) se recompusieron** para no mostrarlas (`scripts/mockups.mjs`): a la de Grow se le sacaron las dos tarjetas de las puntas y en la de Balance la tarjeta de la derecha ahora es "01 Biografía". Si Paz manda portadas corregidas, reemplazar los originales y quitar `compose` en `scripts/build-images.mjs`.
- Para reactivar una lámina: agregar su número en `src/data/visible-slides.json` y correr `npm run images`. Las ocultas no se generan ni se publican. Si Paz manda el archivo corregido, reemplazar antes el original.
- **Reels recortados** por peso: el de Mirey (15 s) une el comienzo con el resultado final con un fundido; el de Dermoestética (11 s) termina al final de la primera frase ("…cambios en la calidad de piel."). La frase siguiente, sobre fotorejuvenecimiento, terminaba a los 18 s y no entraba en 1,5 MB. Si prefiere otros tramos, se cambian en `scripts/build-images.mjs` (`cuts`).
- **Reel de Mirey**: el archivo llegó con el último medio segundo dañado. No afecta (queda fuera del recorte).

**Para publicar desde otra máquina** hay que copiar `src/assets/originals/clientes/` y correr `npm run images`; si falta, `check:placeholders` lo marca.

## Textos

- ~~Apellido confirmado~~: **recibido, es Frisenberg.**
- ~~Política de privacidad~~: **recibida y publicada** en `/privacidad/`, enlazada desde el pie y el paso 3 del formulario. Si cambia el texto, actualizar también la fecha (`privacy.updated` en `src/data/site.ts`).
- **Textos nuevos del formulario**: los pasos, las preguntas y los mensajes (confirmación, errores, mensaje de WhatsApp) los redactó el desarrollo siguiendo el brief; Paz los tiene que aprobar. Están en `src/components/ConsultaForm.tsx` y `src/lib/consulta.ts`.
- **Testimonios**: solo si tiene. Con nombre y permiso de quien lo dio.
- **Métricas o cifras de prueba**: solo datos que ella confirme (por ejemplo, años de trabajo o cantidad de marcas). Si no hay, no se muestra ninguna.

## Identidad nueva (manual V1.0)

- **Tipografía de títulos**: archivo y licencia web de Blacker Sans Text, o confirmar que se queda EB Garamond (la alternativa del manual, en uso hoy).
- **Qué familia va en títulos y cuál en texto**: la página 6 del manual y la tabla de la página 11 se contradicen. Se siguió la página 11 (serif en títulos, Raleway en texto).
- **Logo**: cuánto es "x" en el área de seguridad de 2x y cuál es el tamaño mínimo. El manual los menciona sin dar valores; se tomó x = diámetro del punto.
- **Copy a aprobar** (sale de borradores, no está literal en el manual): la etiqueta, el titular, la bajada y los botones del hero; "Casos" como nombre de la sección y del enlace; la meta description que se ve en Google y al compartir. Los 3 mensajes de las notificaciones son de la página 17.
- **Copy y formulario de la Fase B**: manifiesto, servicios, método, sobre mí, opciones del formulario.
- Si ofrece un diagnóstico inicial de 30 minutos (el sitio no lo menciona).
- Fotos nuevas con la dirección fotográfica del manual, casos reales con resultado, testimonios y bio.

## Accesos y datos

| Qué | Quién | Para qué | Dónde se carga |
|---|---|---|---|
| Planilla de Google y Apps Script desplegado | Santi | Guardar las consultas del formulario | Variable `VITE_FORM_ENDPOINT`, con la URL `/exec` (ver `docs/formulario-setup.md`) |
| Dominio definitivo | Paz y Santi | Canonical, sitemap, imagen para redes y publicación | Variable `VITE_SITE_URL` (ver `.env.example`) |
| Dominio dado de alta en Plausible | Santi | Medición de visitas, clics en WhatsApp y aperturas de trabajos | Variable `VITE_PLAUSIBLE_DOMAIN`, o se toma del host de `VITE_SITE_URL` |
| Acceso a DNS (Cloudflare) y al VPS | Santi | Publicar el staging y después producción | Ver `docs/deploy-staging.md` |

## Cómo se revisa que esté todo

1. Se carga lo entregado en los archivos de la columna "Dónde se carga".
2. Cuando Paz confirme algo, pasar a `true` lo que corresponda en `scripts/confirmaciones-paz.json`.
3. `npm run build:prod` con las variables reales de producción (`VITE_SITE_URL`, `VITE_WHATSAPP_NUMBER`, `VITE_FORM_ENDPOINT`). Corre el build y `check:placeholders`; tiene que terminar en **"sin pendientes"**. Si lista algo, es que falta, y el comando sale con error.
4. Si cambia el logo o el ícono: `npm run brand` regenera favicon, apple-touch-icon e `og-image.png` desde `src/assets/brand/`.

## Años de experiencia

- El sitio calcula el número: año del build menos `INICIO_EXPERIENCIA` (2020, en `src/data/experiencia.ts`). En 2026 muestra **6**, sin "+".
- **Se actualiza solo con cada build.** El sitio publicado no cambia por sí mismo: al empezar el año hay que volver a compilar y publicar para que sume uno.
