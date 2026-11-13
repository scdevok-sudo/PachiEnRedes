# Portfolio de Paz · Brief v1: de maqueta a sitio premium (animación, interacción y vida)

Cliente: Paz, Marketing y Comunicación Digital (Instagram `@pachionline`). Apellido pendiente de confirmar, no lo uses en ningún texto todavía.
Objetivo del sitio: atraer clientes nuevos. Tiene que verse moderno, tener vida y sentirse innovador, pero sin perder claridad: quien entra entiende en 10 segundos qué hace Paz y cómo contactarla.

## 0. Material de partida

Están adjuntos `paz-maqueta-main.dc.html` y `paz-maqueta-sistema.dc.html`. Son la maqueta aprobada por Santi y la usás como **fuente de verdad de diseño**: copy, jerarquía, colores, tipografías, paddings, radios y tamaños exactos. No son código para portar tal cual (usan un formato propio de editor). Reconstruí cada sección en React y copiá los valores numéricos sin redondear.

Antes de escribir código, leé estas skills: `scdev-motion-design` (criterio y patrones de movimiento), `taste-anti-slop-frontend` (que no se vea hecho por IA), `emil-design-eng` (easing, duraciones y microinteracciones) e `impeccable-design-direction`. Si algo del brief choca con una skill, avisame en el checkpoint, no lo resuelvas solo.

## 1. Stack y alcance

- **React + Vite + Tailwind + TypeScript.** Una sola página con anclas (`#servicios`, `#trabajos`, `#sobre-mi`, `#contacto`). Sin backend.
- Deploy en el VPS de SCdev (build estático). Sin dependencias de servicios pagos.
- Secciones, en este orden: header, hero, franja de servicios (marquee), servicios, trabajos (ventanas), sobre mí, contacto, footer.
- Datos de trabajos en `src/data/works.ts` (nombre, formato, desafío, qué hizo, resultado, piezas). Ningún texto de caso hardcodeado en componentes.
- El acento (`--accent`) es un único punto de cambio: todavía no hay logo ni identidad final.

## 2. Tokens (de la maqueta)

| Token | Valor | Uso |
|---|---|---|
| `--ink` | `#111214` | fondo principal |
| `--graphite` | `#1B1D21` | tarjetas y ventanas |
| `--line` | `#2C2F35` | bordes sobre oscuro |
| `--paper` | `#EDEDEA` | secciones claras |
| `--paper-line` | `#CFCDC7` | bordes sobre claro |
| `--muted` | `#A3A6AD` | texto secundario sobre oscuro |
| `--muted-ink` | `#55575C` | texto secundario sobre claro |
| `--accent` | `#FF5A1F` | acción y acento |

Tipografías: títulos **Bricolage Grotesque** (variable: `opsz`, `wdth`, `wght`), texto **DM Sans**, voz de Paz **Instrument Serif** cursiva (una sola frase por sección, no más).
Reglas de color: el naranja va de relleno o en texto grande sobre tinta; **el texto sobre naranja es siempre tinta** (blanco sobre naranja no pasa contraste). Un solo botón naranja principal por pantalla.
Autohosteá las fuentes con `@fontsource-variable` (subset latin y latin-ext) para no depender de Google Fonts y evitar saltos de layout.

## 3. Lenguaje de movimiento

El concepto de la página tiene dos ideas. **Todo movimiento tiene que pertenecer a una de las dos y lo que no encaje se descarta**:

- **Mensajes:** la conversación. Notificaciones que llegan, burbujas que se escriben solas, respuestas rápidas.
- **Ventanas:** los trabajos como ventanas que se abren, se mueven y se despliegan.

Reglas fijas:

- Solo animar `transform`, `opacity`, `clip-path` y `filter` leve. Nunca `width`, `height`, `top`, `left` ni `box-shadow` en scroll.
- Máximo **un momento orquestado por pantalla**. El resto está quieto.
- El contenido se lee completo sin JS y sin que termine ninguna animación (nada queda en `opacity: 0` esperando).
- `prefers-reduced-motion`: estado final estático, sin parallax, sin marquee en movimiento (queda en dos filas), sin spotlight, sin conteos.
- Mobile: sin efectos de puntero, un solo nivel de parallax, sin cursor custom.
- Prohibido: un componente `Reveal` genérico aplicado a cada bloque, scroll-jacking, 3D/WebGL, video de fondo, preloader, sonido, cursor custom fuera de Trabajos.
- Duraciones: microinteracciones 150 a 250 ms, entradas 500 a 900 ms, easing expo out o `cubic-bezier(.2,.8,.2,1)`. Nada de `ease-in` en UI.

## 4. Catálogo (con prioridad)

**P1 es el núcleo y entra en el alcance cotizado. P2 y P3 se hacen solo si P1 está terminado y medido.** Si el tiempo aprieta, se recorta de abajo hacia arriba.

### P1 · A. Hero: una entrada orquestada
- Título que entra **línea por línea** con máscara (`overflow: clip`, escalonado de 70 ms). Sin fade genérico.
- La palabra "idioma." cambia a Instrument Serif cursiva en naranja con un trazo que se dibuja debajo.
- Las tres notificaciones llegan en secuencia: primero aparece el indicador de "escribiendo…" (tres puntos) y después el mensaje, una por una. Después quedan quietas.
- La foto de Paz se ve desde el primer paint (no animar su aparición, protege el LCP). Lleva un asentado lento de `scale(1.05)` a `1`.
- Solo en la primera carga de la sesión (`sessionStorage` con try/catch).

### P1 · B. Tipografía cinética en títulos
- Los `h2` animan `font-variation-settings` (peso 300 a 800) **una vez** al entrar al viewport, con `animation-timeline: view()` dentro de `@supports` y fallback con `IntersectionObserver`.
- Cero cambio de layout: reservá el ancho para que no haya CLS.
- En el `h1`, hover por palabra solo con `transform` y color (como en la maqueta). No animar `wdth` en hover, porque reflowea el texto.

### P1 · C. Franja de servicios con velocidad atada al scroll
- El marquee corre lento y **acelera según la velocidad de scroll**, y cambia de dirección al scrollear hacia arriba. Pausa con hover o foco.

### P1 · D. Trabajos: las ventanas
Es la pieza central y la que Paz pidió, así que acá se gasta el movimiento.
- Cada proyecto es una ventana con barra de título. Al abrir: despliegue con spring (Motion, `layout`) y el contenido interno entra escalonado (60 ms): la imagen con `clip-path`, luego desafío, qué hice y resultado.
- En desktop pueden quedar varias abiertas. En mobile, acordeón exclusivo (una sola).
- Los puntos de la barra son decorativos (`aria-hidden`). El control real es un `<button>` con `aria-expanded` y `aria-controls`.
- Teclado: Enter y Espacio abren, `Esc` cierra, flechas arriba y abajo mueven el foco entre barras.
- Hover en una barra cerrada (desktop, puntero fino): una **vista previa flotante** de la pieza sigue al cursor con un retraso suave (rAF). Un cursor circular con la palabra "Abrir" solo dentro de esta sección.

### P1 · E. Íconos y tarjetas de servicios
- Los íconos **dibujan su trazo** (`stroke-dashoffset`) al entrar a pantalla. Una vez.
- Tarjetas con hover de `translateY(-2px)` y borde, sin tilt. En desktop, entrada escalonada de 80 ms entre las cuatro.

### P1 · F. Progreso de scroll
- Línea fina de naranja bajo el header (`transform: scaleX`), decorativa y `aria-hidden`.

### P2 · G. Contacto como conversación
- El bloque de contacto simula un chat: al entrar a pantalla, una burbuja se "escribe" sola ("¿Contame qué necesitás?") y aparecen **tres respuestas rápidas** (por ejemplo "Gestión de mis redes", "Contenido para mi marca", "Una consultoría").
- Elegir una arma el mensaje y el botón de WhatsApp abre `https://wa.me/<numero>?text=<mensaje prellenado>`. Sin chip elegido, el botón manda el mensaje genérico.
- Es un enlace real (`<a href>`) y funciona sin JS con el mensaje genérico.

### P2 · H. Foto con revelado de color
- La foto del hero es blanco y negro. En desktop, un círculo que sigue al puntero (`mask-image` radial con variable CSS) **revela la versión a color**. En táctil queda fija en blanco y negro.
- Solo se implementa si Paz entrega retrato en color. Si no, se omite.

### P2 · I. Sobre mí
- La foto se revela con `clip-path` al entrar. La frase en cursiva ("Todavía estás a tiempo.") dibuja su subrayado una vez.

### P3 · J. Ventana de caso completo
- Botón "Ver caso" que abre un `<dialog>` con aspecto de ventana grande: galería de piezas (carruseles con swipe, reels con póster y `preload="none"`), apertura con escala 0,96 a 1 y desenfoque del fondo.

### P3 · K. Prueba con números
- Si Paz entrega métricas reales, cuentan de 0 al valor en 900 ms al entrar. **Solo datos que ella confirme.** El valor final está siempre en el HTML.

## 5. Herramientas permitidas

- **CSS scroll-driven animations** como opción por defecto (`animation-timeline: view()` / `scroll()` en `@supports`), con fallback de `IntersectionObserver`.
- **Motion** (`motion/react`) con `LazyMotion` + `domMax` (el `layout` que mueve las ventanas vive en `domMax`, no en `domAnimation`), para las ventanas, el chat y el diálogo. Cargado lazy.
- **GSAP, ScrollTrigger y Lenis quedan fuera del proyecto** (decisión del checkpoint 1). El hero es CSS, el marquee es `requestAnimationFrame` directo y el resto del movimiento P1 es CSS puro.
- Nada más. Si necesitás otra dependencia, la proponés en el checkpoint antes de instalarla.

## 6. Performance y accesibilidad (bloquea la entrega)

Metas con **todo el movimiento puesto**, medidas en `vite build` + `vite preview`, Lighthouse mobile con throttling por defecto, mediana de 5 corridas:
- Performance ≥ 90, Accesibilidad ≥ 95, SEO ≥ 95, CLS = 0, LCP < 2,5 s.
- JS inicial ≤ 110 KB gzip. El código de movimiento extra va en chunks lazy, ≤ 35 KB gzip entre todos (si el chat de P2 lo necesita, el tope sube a 45 KB, siempre que el JS inicial siga ≤ 110 KB y Performance ≥ 95 con Plausible activo).
- TBT ≤ 200 ms.
- Imágenes con `sharp`: WebP, dimensiones explícitas, `srcset`, la del hero con `fetchpriority="high"` y preload, el resto `loading="lazy"` y `decoding="async"`.
- Skip link primero, foco visible en todo, targets táctiles de 44 px, contraste 4,5:1, un solo `h1`, `alt` en imágenes, `lang="es"`.
- Antes de entregar, pasá el checklist de `references/performance-accessibility.md` de la skill `scdev-motion-design`.

Si algo del catálogo compromete performance o accesibilidad, se recorta y se avisa. No se defiende.

## 7. Contenido pendiente del cliente

Hasta que lo entregue, los placeholders quedan marcados entre corchetes y visibles. No inventes datos ni métricas.
- Retrato en blanco y negro y uno a color, y una foto trabajando.
- 3 o 4 casos: cliente, formato, desafío, qué hizo, resultado con un dato real, y las piezas (capturas o videos).
- Bio breve.
- Número de WhatsApp.
- Testimonios (si tiene).
- Logo y apellido confirmado.

Agregá `npm run check:placeholders`: falla si queda algún texto entre corchetes, el href `https://wa.me/` sin número o un `[Cliente N]` en el build de producción. En desarrollo solo avisa.

## 8. SEO y medición

- `title`, `description`, Open Graph con imagen, `canonical`, `sitemap.xml`, `robots.txt`.
- Schema.org `ProfessionalService` con `Person` (sin apellido hasta confirmarlo).
- Analytics: **Plausible** (decidido en el checkpoint 1; GA4 se descartó porque con el script activo Performance bajaba de 90). El script se carga con `defer` después del evento `load`, solo si existe `VITE_PLAUSIBLE_DOMAIN` o, en su defecto, `VITE_SITE_URL` (se usa su host). Sin ninguna de las dos no se carga nada. `track()` encola los eventos hasta que el script esté listo.
- Eventos: `whatsapp_click`, `work_open` y `chat_chip` (este último se conecta en P2).

## 9. Reglas de trabajo

- Commits atómicos. Después de cada bloque corré `tsc --noEmit` y `npm run build`.
- No cambies paleta, tipografías ni copy aprobado sin preguntar. No toques nada fuera de este proyecto.
- Frená y preguntá ante cualquier decisión de diseño explícita que el brief no resuelva.
- El `.gitignore` excluye todo archivo con "claude" en el nombre.

## 10. Orden de trabajo y checkpoints

1. Proyecto base, tokens, fuentes y estructura de secciones con el contenido de la maqueta, sin movimiento. **Medí Lighthouse acá**: es tu línea base.
2. P1 · A (hero), D (ventanas) y C (marquee). **Checkpoint 1.**
3. P1 · B, E y F.
4. P2 si el checkpoint 1 pasó las metas.
5. P3 solo con contenido real entregado.
6. **Checkpoint final**, con:
   - Lighthouse mobile de la versión compilada (Performance, Accesibilidad, SEO, CLS, TBT, LCP).
   - Grabaciones en video o GIF de la entrada del hero, las ventanas, el marquee, y el chat si se hizo, en desktop y mobile. Las capturas estáticas no muestran si el movimiento funciona.
   - Las mismas pantallas con `prefers-reduced-motion: reduce`.
   - Lista de qué animaciones del catálogo quedaron, cuáles se recortaron y por qué.
   - `tsc`, `build` y `check:placeholders` ejecutados.
