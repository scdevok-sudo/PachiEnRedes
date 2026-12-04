# Lo que falta para publicar

Qué tiene que entregar Paz para que el sitio salga con contenido real. Es lo que hoy marca `npm run check:placeholders` (textos entre corchetes, recuadros de imagen vacíos, WhatsApp sin número, endpoint del formulario, SEO) más la imagen para compartir en redes. Para ver el estado en cualquier momento: `npm run build:staging` o `npm run check:placeholders:staging`.

Regla del proyecto: **no se inventan datos ni métricas**. Todo lo que aparece en el sitio lo confirma Paz.

## Pendientes de la Fase B (contenido real de Paz)

- **Descriptor**: el documento de Paz dice "Estratega de comunicación" (etiqueta del hero y cierre) y el logo y el manual dicen "Comunicadora estratégica". El sitio usa su texto en la etiqueta y deja el logo como está. Paz tiene que elegir uno para todo.
- **Número de WhatsApp**: es el WhatsApp Business compartido con Balance. Se carga en `VITE_WHATSAPP_NUMBER`. Los mensajes arrancan con "Hola Paz, te escribo desde tu web." para distinguir estas consultas.
- **Instagram @pachionline**: no figura en su documento y se sacó del sitio. Confirmar si va o no.
- **Rangos de inversión del formulario**: ¿son por mes o por proyecto?, y si los quiere visibles así. Hasta que lo confirme el sitio solo dice "inversión aproximada".
- **Correo de aviso de las consultas**: propuesto Frisenbergpaz@gmail.com, a confirmar. Ese mismo correo figura hoy en los datos estructurados (JSON-LD) del sitio: si Paz prefiere otro o no quiere publicarlo, se cambia en `src/data/site.ts`.
- **PDF del currículum** (`public/cv-paz-frisenberg.pdf`): el botón "Descargar mi currículum" se muestra solo cuando el archivo existe. Formación complementaria, herramientas, habilidades e idiomas van en el CV, no en la página.
- **Foto para Sobre mí**: un retrato distinto del hero, según la dirección fotográfica del manual.
- **Capturas de los proyectos**: opcionales y con permiso de cada cliente. Hoy las ventanas no llevan imágenes.
- **Logos en SVG, licencia de Blacker Sans Text (o OK a EB Garamond) y política de privacidad.**

## Fotos e imágenes

| Qué | Detalle | Dónde se carga | Hoy |
|---|---|---|---|
| ~~Retrato del hero~~ | **Recibido.** Retrato vertical (1792 × 2392 px) con fondo transparente. El hero lo usa a color sobre un panel ciruela (`npm run images`). | Hero (`src/components/Hero.tsx`) | Listo |
| Foto para Sobre mí | Vertical 4:5. Para "Soy Paz. Me interesa lo que pasa antes de comunicar.". | Sobre mí (`src/components/About.tsx`) | Recuadro "Foto de Paz · trabajando" |
| Capturas de los proyectos (opcional) | Con permiso de cada cliente. Vertical 4:5 sirve mejor. | `src/data/works.ts` (hoy sin campo de imagen) | No hay recuadros: las ventanas van sin imágenes |
| Imagen para compartir en redes | 1200 × 630 px. Es la que se ve al pegar el link en WhatsApp o Instagram. | `public/og-image.png` (se genera con `npm run brand`) | Generada con la identidad; Paz puede reemplazarla por una con foto |
| Logo en SVG | Los originales en SVG: color, reversa y símbolo. Hoy se usan PNG de baja resolución extraídos del manual (alcanzan hasta unos 240 px de ancho a 2x). El símbolo reversa es un derivado nuestro: que Paz lo apruebe. | `src/assets/brand/` y `src/components/Logo.tsx` | PNG provisorios, no bloquea |

## Proyectos

Los cuatro proyectos (Cruz del Sur Consultorios, Grow Prevención, Bye Henry 44 y Dermoestética City Bell) ya tienen el texto de Paz en `src/data/works.ts`. No se publican resultados numéricos: solo datos que ella confirme.

## Textos

- ~~Apellido confirmado~~: **recibido, es Frisenberg.**
- **Política de privacidad o texto de uso de datos**: el formulario dice "Uso tus datos solo para responderte." y deja el enlace a la política como pendiente (`[Enlace a la política de privacidad: pendiente]`, en `placeholders.privacy` de `src/data/site.ts`). Hace falta el texto, o confirmar que alcanza con esa línea.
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
| Confirmar el número de WhatsApp, con código de país y sin signos ni espacios (para Argentina móvil: 549 + área + número) | Paz | Botones de WhatsApp y mensaje armado del formulario. Hoy el enlace va a `https://wa.me/` sin número | Variable `VITE_WHATSAPP_NUMBER` (ver `.env.example`) |
| Correo donde Paz quiere recibir las consultas | Paz | Aviso por correo de cada consulta nueva del formulario | Propiedad `NOTIFY_EMAIL` del Apps Script (ver `docs/formulario-setup.md`) |
| Planilla de Google y Apps Script desplegado | Santi | Guardar las consultas del formulario | Variable `VITE_FORM_ENDPOINT`, con la URL `/exec` (ver `docs/formulario-setup.md`) |
| Dominio definitivo | Paz y Santi | Canonical, sitemap, imagen para redes y publicación | Variable `VITE_SITE_URL` (ver `.env.example`) |
| Dominio dado de alta en Plausible | Santi | Medición de visitas, clics en WhatsApp y aperturas de trabajos | Variable `VITE_PLAUSIBLE_DOMAIN`, o se toma del host de `VITE_SITE_URL` |
| Acceso a DNS (Cloudflare) y al VPS | Santi | Publicar el staging y después producción | Ver `docs/deploy-staging.md` |

## Cómo se revisa que esté todo

1. Se carga lo entregado en los archivos de la columna "Dónde se carga".
2. Cuando Paz confirme el descriptor y el correo de recepción, pasar a `true` lo que corresponda en `scripts/confirmaciones-paz.json`.
3. `npm run build:prod` con las variables reales de producción (`VITE_SITE_URL`, `VITE_WHATSAPP_NUMBER`, `VITE_FORM_ENDPOINT`). Corre el build y `check:placeholders`; tiene que terminar en **"sin pendientes"**. Si lista algo, es que falta, y el comando sale con error.
4. Si cambia el logo o el ícono: `npm run brand` regenera favicon, apple-touch-icon e `og-image.png` desde `src/assets/brand/`.
