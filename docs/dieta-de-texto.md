# Dieta de texto y propuesta de movimiento

Estado: **propuesta, sin código aplicado**. Espera el OK de Santi.

## A. Dieta de texto

### Criterios

- Nada se borra. Lo que sale de la vista queda en el HTML (`<details>` cerrado), así que funciona sin JS, lo lee el SEO y es accesible por teclado.
- **No se escribe copy nuevo.** El texto visible es una frase o un párrafo que ya existe. Lo demás pasa a "Leer más". Así no hay que volver a validar el texto con Paz.
- Voseo y ortografía ya corregida, sin cambios.
- Meta: cada sección con un titular y una o dos líneas visibles. Donde hay una lista (situaciones, método, servicios, proyectos), cada ítem muestra solo su nombre y una línea.
- Recuento: palabras visibles sin interactuar, medidas sobre el HTML compilado (sin `<details>` cerrados ni `<noscript>`). El del hero es una estimación manual. Las cifras de "propuesta" son estimadas.

### Tabla por sección

| Sección | Texto actual (resumido) | Visibles hoy | Propuesta corta (visible) | Detrás de "Leer más" | Visibles después |
|---|---|---|---|---|---|
| **Hero** | Titular "No todo está dicho", bajada "Tu marca tiene algo propio. Hagamos que se sepa.", 2 párrafos (descubrir, dar dirección; analizo, planifico, desarrollo), 2 botones | ~70 | Titular, bajada, 1ª oración del párrafo ("Cada marca y organización tiene algo que la hace diferente."), botones | Resto del 1er párrafo y el 2º | ~35 |
| **Situaciones** | Titular, 5 preguntas, frase "A veces, el problema no es la falta de contenido…", cierre "Ahí es donde empieza mi trabajo" | 122 | Titular, las 2 primeras preguntas y el cierre "Ahí es donde empieza mi trabajo" | Las otras 3 preguntas y la frase "A veces, el problema…" ("Ver las otras situaciones") | ~50 |
| **Método** | Titular, 2 párrafos de intro, 4 etapas (nombre, bajada, párrafo, "Leer más" ya existente, "Qué obtenemos"), cierre | 252 | Titular, 1er párrafo de intro, y por etapa solo número, nombre y bajada ("Entender. Primero, conocer."), cierre | 2º párrafo de intro; por etapa: párrafo, "Leer más" actual y "Qué obtenemos" | ~70 |
| **Servicios** | Titular-lead, 2 párrafos de intro, 4 servicios (para quién, descripción, resultado, "Incluye" ya en desplegable), cierre | 348 | Titular-lead, 1er párrafo de intro, y por servicio número, título y "Consultar" | 2º párrafo de intro y cierre; por servicio: "Para…", descripción, resultado e "Incluye" ("Ver detalle") | ~50 |
| **Proyectos** | Titular, 2 párrafos de intro, 4 ventanas (la 1ª abierta con desafío y mi trabajo), chips, cierre | 236 | Titular, 1er párrafo de intro, y por ventana nombre y subtítulo, todas cerradas | 2º párrafo de intro; chips, desafío, mi trabajo y rol dentro de cada ventana; cierre | ~75 |
| **Sobre mí** | 3 cifras de respaldo, línea de recorrido, titular, 4 párrafos de bio, formación, tarjeta de Balance, CV | 266 | Cifras, titular, 1er párrafo de bio, enlace "Conocé mi agencia" y CV | Línea de recorrido, bio 2 a 4, formación, texto de la tarjeta de Balance | ~80 |
| **Preguntas** | Titular y 8 preguntas en desplegables | 58 | Sin cambios: ya es la forma buscada | Respuestas (ya están ocultas) | 58 |
| **Contacto** | Titular, 2 párrafos, botón, 4 enlaces, firma | 80 | Titular, 2º párrafo ("Contame un poco sobre tu proyecto…"), botón, enlaces, firma | 1er párrafo ("Si sentís que tu comunicación necesita una dirección…") | ~50 |
| **Total** | | **~1430** | | | **~470** |

### Cómo se implementa (cuando haya OK)

- Un solo patrón, el `<details class="more">` que ya usa Método. Estilo único para todas las secciones, así no se agregan componentes.
- Proyectos: el cierre y el 2º párrafo pasan a un `<details>` bajo la lista. Las ventanas arrancan cerradas. Esto cambia el comportamiento actual (la 1ª abierta) y también es más corto en mobile.
- Servicios: el cuerpo de cada fila pasa a "Ver detalle" y se une con el "Incluye" actual en un solo desplegable, así quedan dos niveles menos.
- Sin JS todo funciona (`<details>` es nativo). CLS: abrir un `<details>` empuja contenido hacia abajo por acción del usuario, que no cuenta como CLS.
- Costo en JS: 0 KB. Es solo marcado y CSS.

### Preguntas para Santi

1. ¿Alcanza con acortar por "Leer más", o preferís que algunos textos (bio, formación) vayan al pop-up?
2. Proyectos con todas las ventanas cerradas al cargar: ¿OK?
3. En Situaciones, ¿las 2 preguntas que quedan visibles son las dos primeras, o elegís otras? Esto puede requerir confirmar con Paz.

---

## B. Ideas de movimiento

Concepto de la página: **mensajes y ventanas**. Presupuesto vigente: JS inicial ≤110 KB gzip (hoy 105,0), todo lo nuevo lazy, CLS 0, funcionar en mobile y sin JS, `prefers-reduced-motion` respetado.

**Advertencia de presupuesto.** El brief de portfolio puso un tope de ≤35 KB gzip entre todos los chunks lazy de movimiento, con 45 KB solo si el chat de P2 lo necesitaba. Hoy `motionFeatures` pesa unos 34,3 KB y `extras` unos 0,9 KB: **ya estamos en el tope**. Todo lo de abajo está pensado para viajar en `extras` con CSS y poco JS. Si se hacen las 5, el total nuevo es de ~3 a 4 KB, y hace falta que confirmes subir el tope a ~40 KB. (`motionFeatures` solo se pide al acercarse a Proyectos; `extras` carga en idle.)

| # | Idea | Qué hace | JS nuevo (gzip, lazy) | Riesgo de performance | Mobile y sin JS |
|---|---|---|---|---|---|
| 1 | **Conversación que aparece** (Situaciones y Método) | Las preguntas y las etapas llegan como burbujas de chat: con el scroll aparecen una a una y un "escribiendo…" de 3 puntos precede a cada una. El texto se revela con `clip-path`/opacidad, sin reescribir el DOM. | ~1,2 a 1,8 KB (un `IntersectionObserver` + clases) | **Bajo/medio.** CLS 0 solo si las burbujas ya ocupan su alto desde el HTML (se anima opacidad y transform, nunca la altura). TBT: un observer, sin scroll listeners. | Mobile funciona igual. Sin JS: todas visibles, sin animación. |
| 2 | **Titular gigante que cambia de peso con el scroll** | Una frase grande (por ejemplo "No todo está dicho" o el cierre del Método) pasa de peso 300 a 800 mientras cruza la pantalla. | ~0,5 KB (rAF que escribe una variable CSS) | **Medio.** Cambiar el peso reflowea el texto y puede mover el layout. Se mitiga con ancho reservado y una sola línea, o animando `transform: scale` en vez de peso. Necesita el eje variable de Raleway, que hoy se carga; el display (EB Garamond) no es variable. | Mobile: se reduce el rango para no saltar de línea. Sin JS: peso fijo. |
| 3 | **Vista previa al pasar el mouse en Servicios** | Al pasar por una fila aparece una tarjeta-ventana junto al cursor con el "Para…" y el resultado. La lógica ya existe en `WorksCursor`, que se reutiliza. | ~0,3 a 0,8 KB | **Bajo.** Solo con puntero fino (`hover: hover`), sin trabajo fuera del hover. | **En mobile no existe el hover**: queda el desplegable "Ver detalle" de la dieta. Sin JS: igual. |
| 4 | **Entrada: una ventana que se abre** | Al cargar, la píldora y el hero se arman como una ventana de chat (barra, puntos y el titular que entra). Una vez por sesión. Hoy ya hay una entrada simple por línea. | ~0,3 KB (o 0 si es solo CSS con la clase que el HTML ya trae) | **Medio.** Es la que más cerca está del LCP (1,5 s). Regla: no ocultar el hero ni la imagen principal, máximo ~600 ms y solo con transform/opacidad. Se descarta si el LCP sube más de 0,1 s. | Mobile igual. Sin JS y con reduced-motion: el hero ya está en su estado final. |
| 5 | **Contacto como redacción de un mensaje** | En Contacto, la frase de cierre se "escribe" en un campo de mensaje falso y el botón pasa a "Enviar", que abre el pop-up de contacto. | ~0,6 a 0,9 KB | **Bajo.** Solo se activa al entrar la sección. El campo es decorativo (`aria-hidden`), el botón real sigue igual. | Mobile funciona igual. Sin JS: el texto completo ya está escrito y el botón lleva a WhatsApp. |

**Total de las 5:** ~3 a 5 KB gzip lazy. JS inicial: +0 (todo en `extras`), se mantiene en 105,0 KB.

### Recomendación

Hacer **3, 1 y 5** primero: son las de menor riesgo y las que más cuentan el concepto de mensajes y ventanas. Dejar **4** para después, con medición de LCP antes y después. **2** solo si se resuelve sin reflow (escala, no peso).

### Descartado

| Idea | Por qué no |
|---|---|
| WebGL / three.js (fondos 3D) | Entre 100 y 150 KB gzip: rompe el tope y el TBT en mobile. |
| Lottie / animaciones vectoriales exportadas | ~60 KB para el reproductor, más el archivo. No entra en el tope lazy. |
| GSAP + ScrollTrigger | ~45 KB: por sí solo supera el tope de movimiento y duplica lo que ya hace Motion. |
| Scroll suave tipo Lenis | Cambia la sensación del scroll nativo, y en mobile empeora la inercia y el teclado. |
| Scroll horizontal con pin | Hostil en mobile y para teclado, y suele generar CLS. |
| Cursor personalizado global | Solo desktop, sin aporte al concepto, y es accesibilidad en contra. |

### Preguntas para Santi

1. ¿OK subir el tope lazy de movimiento de 35 a ~40 KB para estas ideas?
2. ¿Cuáles de las 5 aprobás? Mi orden: 3, 1, 5, 4, 2.
3. Para la idea 1: ¿las burbujas van en Situaciones, en Método o en ambas?
