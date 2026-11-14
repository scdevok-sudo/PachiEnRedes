# Lo que falta para publicar

Qué tiene que entregar Paz para que el sitio salga con contenido real. Es lo que hoy marca `npm run check:placeholders` (textos entre corchetes, recuadros de imagen vacíos, WhatsApp sin número, SEO) más la imagen para compartir en redes. Para ver el estado en cualquier momento: `npm run build:staging` o `npm run check:placeholders:staging`.

Regla del proyecto: **no se inventan datos ni métricas**. Todo lo que aparece en el sitio lo confirma Paz.

## Fotos e imágenes

| Qué | Detalle | Dónde se carga | Hoy |
|---|---|---|---|
| ~~Retrato en blanco y negro~~ | **Recibido.** Llegó un retrato a color, vertical (1792 × 2392 px) y con fondo transparente. El blanco y negro del hero se genera desde ese archivo (`npm run images`), no hace falta que lo mande de nuevo. | Hero (`src/components/Hero.tsx`) | Listo |
| Foto trabajando | Cuadrada, 1:1. Para "Hola, soy Paz.". | Sobre mí (`src/components/About.tsx`) | Recuadro "Foto de Paz · trabajando" |
| Piezas de cada caso | Capturas de reels, carruseles o publicaciones. Vertical 4:5 sirve mejor. Si son videos, un póster y el archivo. | `pieces` de cada caso en `src/data/works.ts` | Recuadro "Captura del contenido" |
| Imagen para compartir en redes | 1200 × 630 px. Es la que se ve al pegar el link en WhatsApp o Instagram. | `public/og-image.png` (o `.jpg`/`.webp`) | Falta. `check:placeholders` la pide |
| Logo | Pendiente de identidad. Mientras tanto se usa "Paz" con punto naranja. | Header y footer | Provisorio, no bloquea |
| Retrato a color | **Solo si Paz quiere el efecto de revelado de color (P2).** Ya está el original a color recibido (queda guardado fuera de git, en `src/assets/originals/`), así que el efecto se podría hacer con esa misma foto. Si no se hace P2, no hace falta nada más. | Hero | Opcional, sin pendiente |

## Casos

Entre 3 y 4 trabajos. Hoy hay 4 ventanas con "[Cliente 1]" a "[Cliente 4]". Por cada caso hace falta:

- **Cliente**: nombre de la marca, con su permiso para mostrarla.
- **Formato**: qué se trabajó (reels y contenido, carruseles, estrategia, gestión de redes u otro).
- **El desafío**: qué necesitaba la marca antes de trabajar juntas.
- **Lo que hice**: estrategia, formatos y cadencia que se armaron.
- **El resultado**: **un dato real** (alcance, crecimiento o un comentario del cliente). Sin dato confirmado, no se publica número.
- **Las piezas**: ver la tabla de fotos.

Se cargan en `src/data/works.ts`. Cada texto pendiente hoy es un placeholder entre corchetes:

- `[Contar qué necesitaba la marca antes de trabajar juntas.]`
- `[Estrategia, formatos y cadencia que se armaron.]`
- `[Un dato real: alcance, crecimiento o un comentario del cliente.]`

## Textos

- **Bio breve** (`[Bio breve: tu recorrido, con qué tipo de marcas trabajás y cómo es tu forma de comunicar.]`): recorrido, con qué tipo de marcas trabaja y cómo es su forma de comunicar. Dos o tres frases. Va en "Hola, soy Paz." (`src/data/site.ts`).
- ~~Apellido confirmado~~: **recibido, es Frisenberg.** Está en los datos de SEO (JSON-LD), en los metadatos y en el alt del retrato; en pantalla el sitio sigue diciendo "Paz".
- **Testimonios**: solo si tiene. Con nombre y permiso de quien lo dio.
- **Métricas o cifras de prueba**: solo datos que ella confirme (por ejemplo, años de trabajo o cantidad de marcas). Si no hay, no se muestra ninguna.

## Accesos y datos

| Qué | Quién | Para qué | Dónde se carga |
|---|---|---|---|
| Número de WhatsApp, con código de país y sin signos ni espacios | Paz | Botón "Escribir por WhatsApp". Hoy el enlace va a `https://wa.me/` sin número | `whatsappNumber` en `src/data/site.ts` |
| Confirmar que el Instagram es `@pachionline` | Paz | Botón y datos del sitio | `src/data/site.ts` |
| Dominio definitivo | Paz y Santi | Canonical, sitemap, imagen para redes y publicación | Variable `VITE_SITE_URL` (ver `.env.example`) |
| Dominio dado de alta en Plausible | Santi | Medición de visitas, clics en WhatsApp y aperturas de trabajos | Variable `VITE_PLAUSIBLE_DOMAIN`, o se toma del host de `VITE_SITE_URL` |
| Acceso a DNS (Cloudflare) y al VPS | Santi | Publicar el staging y después producción | Ver `docs/deploy-staging.md` |

## Cómo se revisa que esté todo

1. Se carga lo entregado en los archivos de la columna "Dónde se carga".
2. `npm run build` con las variables reales de producción.
3. `npm run check:placeholders`: tiene que decir **"sin pendientes"**. Si lista algo, es que falta.
