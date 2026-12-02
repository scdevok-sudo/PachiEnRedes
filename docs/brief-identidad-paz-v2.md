# Brief v2: llevar el portfolio de Paz a su identidad definitiva

Fuentes: Manual de identidad de marca V1.0 (noviembre 2026, 27 páginas, PDF de Canva) y craftstudio.com.ar (inspiración que mandó Paz). El PDF pesa 41 MB: va en `docs/identidad/` (ignorado por git). Páginas clave para mirar a ojo: 5 a 9 (logo, tipografía, color), 11 y 12 (jerarquías y recursos), 15 a 17 (Liquid Glass y notificaciones), 24 (piezas digitales).

## 0. Reglas de trabajo

- Es un cambio de identidad sobre un sitio P1 terminado. No se rehace desde cero: se reemplazan tokens, tipografías, logo y se ajustan secciones.
- NO tocar: la lógica de la animación de mensajes (timing, indicador de escribiendo, stack de 3, loop, pausa fuera de pantalla, reduced-motion, hidratación), el backend de Apps Script, los scripts de staging y los `check:*`. Esa animación le encantó a Paz: se conserva tal cual y cambia solo su piel y su copy (sección 6).
- No empezar P2. No tocar el formulario más que lo indicado en la sección 10.
- Trabajo en dos fases con un checkpoint (sección 12). Commits atómicos. `tsc --noEmit` y `npm run build` en cada commit.
- Presupuestos que siguen vigentes: JS inicial ≤110 KB gzip, CLS 0, Performance ≥90, A11y ≥95, SEO ≥95.

## 1. Qué cambió en la marca

Antes: "diseñadora y community manager" para marcas en general, tono creativo, paleta grafito + naranja.
Ahora: **Paz Frisenberg, Comunicadora estratégica**, comunicación para empresas B2B. Lema: "Criterio con método". Mensaje central: "Antes de comunicar, hay que entender." Sensaciones: serenidad, sofisticación, calidez, frescura, solvencia. Universo visual: elegancia editorial, minimalismo cálido, precisión con libertad expresiva.

Consecuencia: el naranja, el grafito, el marquee naranja y los textos actuales del hero dejan de valer. La estructura y la animación de mensajes se mantienen.

## 2. Color (un único punto de cambio en CSS)

| Token | Hex | Uso |
|---|---|---|
| ciruela | #3D0031 | principal: fondos oscuros, texto sobre claro |
| blanco-rosado | #F6F5F5 | principal: fondos claros, texto sobre oscuro |
| lima | #E5EF94 | acento: un único foco por pantalla |
| ciruela-medio | #46172F | fondos y capas |
| musgo | #9CA963 | gráficos, líneas (apoyo) |
| verde-bosque | #333623 | fondos oscuros (apoyo) |
| crema | #F8F2D8 | fondo cálido |
| maiz-palido | #E2D798 | detalle suave |
| ciruela-noche | #210209 | sombras y texto oscuro |
| lima-logo | #DCE082 | solo el punto del logo |

Reglas obligatorias del manual:
- Máximo 3 colores principales por pieza, más tonos secundarios. Musgo y verde bosque solo de apoyo.
- El lima ocupa superficie reducida: **un solo foco lima por pantalla** (por ejemplo el botón principal; si el botón es lima, nada más lo es salvo el punto del logo). Nunca como color dominante.
- Combinaciones permitidas: ciruela + blanco rosado, ciruela + lima, blanco rosado + ciruela. **Prohibidas**: lima sobre blanco (1,1:1), blanco sobre musgo (2,3:1), ciruela sobre ciruela medio (1,1:1).
- Texto de cuerpo: contraste mínimo 4,5:1; títulos grandes 3:1. Verificá cada par que uses y reportá los ratios.
- Alternar secciones claras y oscuras.
- Texto sobre lima: siempre ciruela.

Mapeo de los tokens actuales: ink → ciruela-noche o ciruela según la sección, graphite → ciruela-medio, line → blanco-rosado al 12-20 % sobre oscuro, paper → blanco-rosado, accent → lima. Conservá el principio de "un solo lugar de cambio" (variables CSS) y borrá los tokens que queden sin uso.

## 3. Tipografía

El manual se contradice: la página 6 dice Raleway para títulos y Blacker Sans Text para textos, y la página 11 (tabla de jerarquías) dice lo contrario. Seguimos la tabla de la página 11, que además es consistente con sus alternativas (todas serif). Hay que confirmarlo con Paz.

- **Raleway** (variable, pesos 300, 400, 600): texto corrido, subtítulos, etiquetas, interfaz, botones.
- **Blacker Sans Text** (itálica incluida): titulares, destacados y citas. Es una fuente comercial: hace falta el archivo y la licencia web de Paz. **Hasta que llegue, usá EB Garamond** (alternativa del propio manual) con una variable `--font-display` única para cambiarla después sin tocar componentes.
- Máximo 2 familias. Se eliminan Bricolage Grotesque, DM Sans e Instrument Serif (menos bytes que antes). Self-host con Fontsource, subset latino, `font-display: swap` y preload solo de las críticas.

Jerarquía web: título de portada serif 44 a 72 px con **una palabra en cursiva**; título de sección serif 28 a 36 px; subtítulo Raleway Light 16 a 20 px; etiqueta Raleway SemiBold, versales, 11 a 13 px con tracking amplio; cita serif 20 a 28 px; texto corrido Raleway Light o Regular 16 a 18 px, interlineado 1,5; notas 12 px. Versales solo en etiquetas. Texto siempre alineado a la izquierda, nunca justificado.

## 4. Logotipo

- Versión horizontal (símbolo F plegada + "Paz Frisenberg" + descriptor "Comunicadora estratégica") para header y footer. Símbolo solo para favicon, avatar y tamaños reducidos (también el header en mobile).
- Versión a color sobre fondos claros, versión reversa sobre ciruela. El punto lima solo aparece en color y reversa; en monocromía toma el color del símbolo.
- **El descriptor es obligatorio y no se reescribe.** No deformar, rotar, recolorear, sombrear, recortar ni poner sobre fondos complejos. Área de seguridad de 2x y tamaño mínimo (leer página 7).
- Los archivos oficiales (SVG o PNG con transparencia: color, reversa y símbolo) los tiene que mandar Paz. Hasta entonces: componente `<Logo variant="horizontal|simbolo" tone="color|reversa">` con los archivos en `src/assets/brand/`, y si faltan, un recuadro marcado como pendiente en `check:placeholders`. No redibujes el logo ni lo reemplaces por texto.
- Favicon y og-image salen del símbolo y de la paleta nueva (pendientes hasta tener los archivos).

## 5. Recursos gráficos (máximo 2 por pantalla, sin sombras ni relieves)

- **Hilo y nodos** para procesos: la línea se dibuja y el último punto se enciende en lima. Es el recurso estrella del sitio (sección Método).
- **Patrón de puntos** en fondos secundarios o divisores, máximo 15 % de la superficie.
- **Formas orgánicas**: esquinas curvas con una recta, y una forma que desborde el borde por pantalla (ver páginas 12 y 24 para el gesto).
- **Grano fino** solo sobre ciruela o musgo, nunca bajo texto largo. Tile chico (≤2 KB) al 4 a 6 %, solo en el hero si no pesa.
- Trazo mínimo 0,75 pt. Sin emojis: si hace falta icono, pictograma de línea de 3 px, un color, sin relleno.

## 6. Liquid Glass y notificaciones (la animación que se conserva)

Parámetros del vidrio del manual (páginas 15 a 17):
- Relleno blanco rosado 14 a 30 % sobre fondo oscuro; desenfoque 20 a 32 px; borde 1,5 px blanco rosado al 45 %; brillo de reflejo interior arriba; sombra ciruela noche 30 a 38 %; radio 28 a 40 px.
- Solo sobre fondos de la paleta (ciruela, burdeos, musgo oscuro). Contraste del texto ≥4,5:1. Un único nodo lima; **máximo 3 elementos de vidrio por pantalla y nunca vidrio sobre vidrio**.
- Sobre fondo claro: vidrio teñido de ciruela y texto ciruela.

Notificaciones (la tira del manual):
- Ícono: símbolo reversa sobre ciruela, esquinas de 20 px. Radio de la tira 40 px. Título "Paz Frisenberg" en semibold, hora en tono suave ("ahora", "hace 1 min"). Texto de hasta 2 líneas, voseo, sin emojis.
- Mantener exactamente la mecánica actual (3 mensajes máximo, escritura, entrada y salida, loop, pausa, reduced-motion con los 3 estáticos, alto fijo y CLS 0). Duraciones dentro de 400 a 600 ms.
- Copy de los 3 mensajes del loop: tomados del propio manual (página 17), así que ya son voz de Paz:
  1. "Te escribo porque vi que están por lanzar su nueva línea."
  2. "Te dejo tres preguntas para ordenar la reunión del jueves."
  3. "Propuesta enviada: diagnóstico, definición y ejecución."
- Rendimiento: `backdrop-filter` es caro. Limitarlo al contenedor de las notificaciones, sin vidrio en el header ni en otras secciones (el header de Craft es vidrio, el nuestro no, para respetar el máximo de 3 y cuidar el TBT). Fallback sólido ciruela-medio con borde cuando no hay soporte o con `prefers-reduced-transparency`, y verificar legibilidad así (el manual lo pide).
- Reportar el costo en Lighthouse mobile antes y después.

## 7. Fotografía

- Retrato sobre fondo ciruela o blanco grisáceo, plano medio o 3/4, luz natural lateral suave, contraste suave, grano fino, negros levantados, sin filtros saturados ni HDR.
- Cambia respecto de la versión actual: el hero deja el blanco y negro. Usá el retrato a color (original en `src/assets/originals/paz-retrato-color.png`, recorte con fondo transparente) sobre un panel ciruela-medio con un degradé suave. Actualizar el script de imágenes (`npm run images`) para generar AVIF y WebP a color en 640, 960 y 1280 px, conservar las metas actuales de peso, y retirar el paso de escala de grises. Sin EXIF.
- Las notificaciones siguen cubriendo solo el tercio inferior (nunca el rostro). Revisar contraste del texto de las tiras sobre el torso.
- Alt del retrato sin cambios de fondo. Sin bancos de imágenes.

## 8. Estructura de la página y qué se toma de craftstudio.com.ar

Se toma:
- **Hero inmersivo con titular grande y una palabra en cursiva**, y un par de botones claros (primario y fantasma).
- **Navegación en píldora flotante** centrada y fija, compacta y limpia (sólida, ciruela noche con borde fino, sin vidrio). En mobile, símbolo + menú. Ítems: Servicios, Casos, Método, Sobre mí y el botón "Conversemos".
- **Manifiesto**: una frase grande a pantalla casi completa cuyas palabras se van revelando con el scroll (CSS scroll-driven con fallback). Sin fotos flotantes hasta tener fotos reales de Paz.
- **Portafolio**: tarjetas con número "01 / 04", línea de tipo de trabajo y año, y chips de servicio. Seguimos con las **ventanas desplegables** actuales (Paz las pidió); no usar carrusel horizontal.
- **Servicios como lista editorial** numerada (01 a 05) con un renglón de descripción y flecha, en vez de las tarjetas actuales.
- **Cierre con llamada a agendar** ("Conversemos").

No se toma: logos de clientes, "Craft Lab", fotos flotantes tipo polaroid, carrusel full-bleed del hero (no hay banco de fotos propio y el manual prohíbe bancos genéricos).

Orden y alternancia claro/oscuro: Hero (oscuro) → Manifiesto (claro) → Servicios (oscuro) → Casos (claro) → Método (oscuro, con el hilo y el nodo lima) → Sobre mí (claro, crema) → Contacto (oscuro). El marquee naranja se elimina (el lima no puede ser dominante). El botón de volver arriba se adapta a la paleta (ciruela-medio con borde), sin lima.

Método (4 pasos del manual): Analizar, Definir, Construir, Ejecutar. El hilo se dibuja con el scroll y el último nodo se enciende en lima. Sin movimiento con reduced-motion.

## 9. Copy (borradores salidos del manual, pendientes de aprobación de Paz)

Voz: clara, serena, con criterio, cercana, curiosa. Voseo, frases de 12 a 22 palabras, conclusión primero, datos concretos antes que adjetivos, sin exclamaciones, sin emojis. Usar: criterio, mapa, hilo, estructura, mirada, claridad, sostener, ordenar, entender, "por qué". Evitar: sinergia, disruptivo, hackear, viral, gurú, superlativos y promesas absolutas.

- Descriptor y etiqueta del hero: "Comunicación estratégica para empresas".
- Titular del hero: "Antes de comunicar, hay que *entender*." (una sola palabra en cursiva).
- Bajada: "Entiendo tu empresa antes de tocar una publicación: analizo, defino público y objetivo, construyo el mensaje y lo ejecuto con una mirada propia."
- Botones: "Conversemos" (primario lima) y "Ver casos".
- Manifiesto: "Tu marca tiene algo propio. Hagamos que se *sepa*."
- Servicios (los cinco del manual): Dirección de comunicación, Consultoría, Gestión de redes, Producción de contenido, Diseño gráfico. Una línea descriptiva por servicio, redactada en la voz de arriba y marcada como pendiente de aprobación. No inventar resultados ni promesas.
- Método: Analizar, Definir, Construir, Ejecutar, con un renglón por paso.
- Sobre mí: "Paz Frisenberg acompaña a empresas a comunicar con criterio: entiende el negocio, define el mensaje y lo ejecuta con una mirada propia." Más la bio real que mande Paz.
- Meta title: "Paz Frisenberg | Comunicadora estratégica". JSON-LD (Person y ProfessionalService): jobTitle "Comunicadora estratégica". Actualizar description y og.
- Todo texto nuevo que no venga literal del manual se anota en `docs/pendientes-cliente.md` como "copy a aprobar".

## 10. Formulario (solo reskin y datos)

- Mismo flujo y backend. Cambiar el piel a la paleta y las opciones al público B2B.
- Paso 1, servicios (chips): Dirección de comunicación, Consultoría, Gestión de redes, Producción de contenido, Diseño gráfico, Todavía no sé (excluyente).
- Paso 2: "Nombre de la empresa" en vez de marca o emprendimiento; el resto igual. Reemplazar "etapa" por un contexto de empresa: "Lanzamiento", "Reposicionamiento", "Expansión", "Ordenar lo que ya hacemos" (opciones a confirmar con Paz).
- Título de la sección: "Conversemos". Mensaje de WhatsApp ajustado al nuevo tono (el helper `whatsappLink` sigue siendo único).
- Si Paz ofrece un diagnóstico inicial de 30 minutos, ponerlo como pendiente de confirmación y no afirmarlo en el sitio hasta que lo valide.
- Actualizar las columnas del Apps Script solo si cambia algún campo, y reportarlo para que Santi re-despliegue.

## 11. Accesibilidad y rendimiento

- Contraste AA en todo (ver la sección 2, y reportar los ratios del lima y de cualquier gris sobre ciruela). Foco visible en la paleta nueva.
- Targets táctiles de 44 px, `prefers-reduced-motion` y `prefers-reduced-transparency`, teclado completo, skip link.
- Medir Lighthouse mobile antes y después de cada fase y reportar el delta. Si el vidrio o las fuentes empeoran el TBT o el LCP, avisar antes de seguir.

## 12. Fases

**Fase A (hacer y pausar para el OK de Santi):** tokens de color, tipografía nueva, componente de logo con slots, píldora de navegación, hero nuevo (titular, bajada, botones, panel con retrato a color), notificaciones con la piel de vidrio y el copy del manual, botones, footer y botón de volver arriba. Sin tocar el resto de las secciones más que lo necesario para que no se vean rotas. Capturas en 1440, 1024, 768 y 390 en `docs/` (ignorado), y medición de Lighthouse.

**Fase B (solo cuando Santi lo pida):** manifiesto, servicios, casos con la piel nueva, método con el hilo, sobre mí, contacto y formulario, favicon y og-image, checks y QA final.

## 13. Pendientes de Paz (cargar en `docs/pendientes-cliente.md`)

- Archivos oficiales del logo (SVG o PNG con transparencia: color, reversa, símbolo).
- Archivo y licencia web de Blacker Sans Text, o confirmar el uso de EB Garamond.
- Confirmar qué familia va en títulos y cuál en texto (la contradicción entre las páginas 6 y 11).
- Aprobar el copy de la sección 9 y las opciones del formulario.
- Confirmar si sigue @pachionline como Instagram principal y si ofrece diagnóstico inicial de 30 minutos.
- Fotos nuevas con la dirección fotográfica del manual (retrato con fondo ciruela o blanco grisáceo, escenas de proceso, detalles), casos reales con resultado, testimonios y bio.
