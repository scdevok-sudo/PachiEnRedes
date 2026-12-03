# Brief Fase B: contenido real de Paz, secciones completas y formulario nuevo

Complementa a `docs/brief-identidad-paz-v2.md` (la identidad, los tokens, el vidrio, el logo y las reglas del manual siguen valiendo tal cual). Fuente del contenido: `docs/contenido-paz-fuente.md` (el texto que mandó Paz, sin editar). Si algo de este brief contradice al brief de identidad, manda este.

## 0. Reglas de trabajo

- Operá sobre el repo https://github.com/scdevok-sudo/PachiEnRedes (sección 1). Es el repo definitivo del proyecto.
- No tocar: la lógica de la animación de mensajes (solo su copy si hiciera falta, y no hace falta), los scripts de staging y los `check:*` (se amplían, no se debilitan). No empezar P2.
- Commits atómicos, `tsc --noEmit` y `npm run build` en cada uno. Presupuestos que siguen: JS inicial ≤110 KB gzip, CLS 0, Performance ≥90, A11y ≥95, SEO ≥95.
- Todo lo que Paz mandó y no estaba en la cotización se incluye (ella ya pagó). No se recorta por alcance, pero sí se ordena para que la página se lea (sección 2).
- Trabajo en dos tramos con un checkpoint: B1 (estructura y secciones) y después B2 y B3 (contacto, formulario, SEO y QA).

## 1. Repo y respaldo de lo que existe

Antes de tocar nada:
1. Verificá `git status` limpio (commiteá lo pendiente).
2. Identificá el último commit anterior al primer commit de la identidad v2 (la Fase A) y marcalo con el tag anotado `v1-identidad-naranja`. Marcá el HEAD actual con el tag anotado `fase-a-identidad`.
3. Apuntá `origin` a `https://github.com/scdevok-sudo/PachiEnRedes.git` (si ya existe otro remoto, avisame antes de cambiarlo).
4. Antes del primer push revisá qué va a subir: nada de `.env`, PDFs pesados, el original del retrato ni las capturas de `docs/`. Si algún archivo pesado o secreto ya está en el historial, frená y avisame, no lo subas. El repo debería ser privado: avisame si no lo es.
5. Si el repo remoto no está vacío, no hagas force push: avisame.
6. Subí `main` y los tags. Después creá la rama `fase-b` y trabajá ahí. No reescribas historia ni muevas los tags. No mergees `fase-b` a `main` sin mi OK.

Resultado esperado: con `git checkout fase-a-identidad` o `v1-identidad-naranja` se vuelve exactamente a cada estado anterior.

## 2. Decisiones de contenido (qué entra, qué no y por qué)

Paz dijo "fijate qué sirve y qué no". Decisión:

- **Entra casi todo, con divulgación progresiva** (acordeones y ventanas) para que la página no sea una pared de texto: lo corto a la vista y el detalle a un clic. Nada de su copy se descarta sin pasar por acá.
- **Proyectos:** usá la versión breve (desafío, mi trabajo, áreas de trabajo) en la ventana de cada caso. De la versión extendida solo se rescatan datos duros como una línea de rol: Grow Prevención "desde 2021", Cruz del Sur "responsable de comunicación y contenidos digitales". El resto del texto extendido repite al breve y queda en `docs/contenido-paz-fuente.md` para el CV o una futura página de detalle. Balance (que ella co-creó) va en Sobre mí, no como caso.
- **Respaldo profesional** (+6 años, +20 redes, formación, sectores) entra como una franja de 3 datos.
- **Formación académica** entra (2 renglones). **Formación complementaria, herramientas, habilidades e idiomas NO van en la página** (listar Canva, CapCut o IA baja el posicionamiento de "estratega"): quedan para el CV descargable.
- **Botón "Descargar mi currículum":** entra en Sobre mí, pero se oculta hasta que exista el PDF (`public/cv-paz-frisenberg.pdf`). Que `check:placeholders` lo liste como pendiente.
- **FAQ:** entran las 8 preguntas, con `<details>` nativo y datos estructurados FAQPage.
- **Instagram (@pachionline):** no aparece en su documento. Se saca del sitio hasta que confirme (pendiente).
- **Presupuesto de inversión en el formulario:** lo pidió ella, entra como pregunta opcional con la opción "Prefiero conversarlo" (sección 7).

## 3. Estructura final

| # | Sección | Tono | Notas |
|---|---|---|---|
| 1 | Hero | oscuro | titular, bajada, 2 botones, retrato y notificaciones |
| 2 | Situaciones familiares + frase de cierre | claro | 5 preguntas y la frase destacada con revelado por palabras |
| 3 | Método (Entender, Mapear, Decir, Ajustar) | oscuro | hilo y nodos; último nodo lima |
| 4 | Servicios (4) | claro | tarjetas con "Incluye" desplegable |
| 5 | Proyectos (4) | oscuro | ventanas desplegables, "01 / 04" |
| 6 | Respaldo + Sobre mí | crema | 3 datos, bio, formación académica, Balance, CV |
| 7 | Preguntas frecuentes | claro | `<details>` |
| 8 | Contacto | oscuro | formulario, "Qué pasa después", datos de contacto, cierre |

Menú (píldora): Método, Servicios, Proyectos, Sobre mí, más botones (sección 6). Alternar claro y oscuro como en el brief de identidad; el hilo con nodo lima va sobre fondo oscuro. Un solo foco lima por pantalla. Usá `content-visibility: auto` con `contain-intrinsic-size` en las secciones bajo el pliegue para cuidar el TBT, sin generar CLS.

## 4. Reglas del copy

- El texto es de Paz: **usalo literal**. Corregí solo ortografía y voseo evidentes y listá cada corrección en el reporte. Casos conocidos: "Cree Balance" → "Creé Balance"; "¿También te encargás" (con tilde en "encargás"); "Cuánto estas dispuesto a invertir?" → "¿Cuánto estás dispuesto a invertir?"; "conoce mi agencia" → "Conocé mi agencia"; "¿Trabajás..." revisá tildes; guiones y mayúsculas iniciales.
- Los títulos de su documento vienen en MAYÚSCULAS. El manual permite versales solo en etiquetas: los titulares van en mayúscula inicial normal ("No todo está dicho.") y las versales quedan para etiquetas (eyebrows como "Método", "Servicios").
- Una sola palabra en cursiva por titular. Sugeridas: "No todo está *dicho*." · "Situaciones que quizás te resulten *familiares*." · "Antes de comunicar, hay que *entender*." · "Soy Paz. Me interesa lo que pasa *antes* de comunicar." · "Tu marca tiene algo propio. Empecemos por descubrir cómo *comunicarlo*." · cierre del método: "Se trata de hacer con *sentido*."
- Voz del manual: sin exclamaciones, sin emojis, sin superlativos. No reescribas ni resumas su copy; si algo es largo, usá divulgación progresiva.
- Descriptor: el logo dice "Comunicadora estratégica" (obligatorio) y su documento dice "Estratega de comunicación" en la etiqueta del hero y el cierre. Usá su texto en la etiqueta del hero y el cierre y dejá el logo como está. Anotá la inconsistencia en `docs/pendientes-cliente.md` para que Paz elija una.

## 5. Contenido por sección

**Hero.** Etiqueta: "Estratega de comunicación". Titular: "No todo está *dicho*." Subtítulo: "Tu marca tiene algo propio. Hagamos que se sepa." Párrafo 1: "Cada marca y organización tiene algo que la hace diferente. Mi trabajo es descubrirlo, darle dirección y convertirlo en una comunicación con identidad, estrategia y creatividad." Párrafo 2: "Analizo, planifico y desarrollo estrategias de comunicación que conectan lo que una organización es con lo que necesita transmitir." Botones: "Contactar" (lima, a #contacto) y "Ver cómo trabajo" (fantasma, a #metodo). Conserva el retrato a color y las notificaciones como están.

**Situaciones.** Etiqueta "Situaciones que quizás te resulten familiares". Las 5 preguntas como lista o tarjetas livianas (una por renglón, sin iconos de relleno). Cierre como frase destacada con revelado por palabras: "A veces, el problema no es la falta de contenido, de canales o de presencia. Es que todavía no encontramos qué queremos comunicar, a quién y para qué." y debajo "Ahí es donde empieza mi trabajo". Revelado con CSS scroll-driven (fallback con IntersectionObserver), sin JS pesado, sin movimiento con reduced-motion.

**Método.** Titular "Antes de comunicar, hay que *entender*." más el párrafo introductorio. 4 pasos con hilo: 01 Entender, 02 Mapear, 03 Decir, 04 Ajustar. De cada paso: la bajada ("Primero, conocer."), el primer párrafo y "Qué obtenemos" siempre visibles; el resto de los párrafos detrás de "Leer más" (`<details>`). El hilo se dibuja con el scroll y el último nodo se enciende en lima; reduced-motion lo muestra completo. Cierre: "No se trata de hacer más. Se trata de hacer con sentido."

**Servicios.** Etiqueta "Servicios". Bajada: "Estrategia para saber qué decir. Identidad para saber cómo expresarlo. Planificación para hacerlo posible." y los dos párrafos que siguen. Cuatro tarjetas numeradas: 01 Diagnóstico y consultoría, 02 Identidad de marca, 03 Estrategia y planificación, 04 Acompañamiento y gestión. En cada una, visible: "Para..." , el párrafo de descripción y "El resultado"; la lista "Incluye" desplegable. Identidad de marca lleva las dos dimensiones (visual y comunicacional) y el párrafo del manual de identidad dentro del desplegable. Cierre: "Cada propuesta se adapta a las necesidades, los objetivos y los recursos de cada proyecto. Los servicios pueden contratarse de manera independiente o integrarse en un proceso de trabajo más amplio."

**Proyectos.** Intro: "Cada proyecto es un desafío diferente..." (los dos párrafos cortos de su documento) y cierre "Cada proyecto tiene su propio contexto...". Ventanas con "01 / 04": Cruz del Sur Consultorios, Grow Prevención, Bye Henry 44, Dermoestética City Bell. Tarjeta cerrada: nombre, subtítulo (ej. "Comunicación institucional en el sector de la salud") y chips con las áreas de trabajo (se separan por "·"). Ventana abierta: "El desafío", "Mi trabajo" y la línea de rol rescatada de la versión extendida. Sin imágenes todavía (las capturas, con permiso del cliente, quedan como pendiente opcional). Mantené las ventanas actuales (Motion en chunk diferido) y su comportamiento accesible.

**Respaldo y Sobre mí.** Franja con 3 datos: "+6 años de experiencia en comunicación digital", "+20 redes sociales administradas", "Experiencia en salud, deporte, bienestar, gastronomía, comercio y servicios". Sobre mí: "Soy Paz. Me interesa lo que pasa antes de comunicar." y sus párrafos. Formación académica en 2 renglones (Tecnicatura Superior Universitaria en Comunicación Digital, UNLP, finalizada; Licenciatura en Comunicación Social, UNLP, en curso desde 2023). Un bloque corto sobre Balance: "Creé Balance junto a dos colegas, una agencia que integra comunicación, marketing, estrategia de marca y tecnología" con link a https://www.somosbalance.com.ar (se abre en pestaña nueva). Botón "Descargar mi currículum" (oculto hasta que exista el PDF). Foto: recuadro marcado como pendiente en `check:placeholders` hasta que Paz mande una (retrato distinto del hero, según la dirección fotográfica).

**FAQ.** Las 8 preguntas de su documento, con `<details>` nativo, una abierta a la vez no es necesario. Teclado y lector de pantalla correctos.

**Contacto.** Titular "Tu marca tiene algo propio. Empecemos por descubrir cómo *comunicarlo*." y sus dos párrafos. Formulario (sección 7). "¿Qué pasa después?" con los 3 pasos numerados. Datos: correo Frisenbergpaz@gmail.com (mailto), LinkedIn https://linkedin.com/in/mpazfrisenberg, "Conocé mi agencia" a somosbalance.com.ar, y el WhatsApp. Cierre de página: "Paz Frisenberg · Estratega de comunicación · No todo está *dicho*." Footer: logo reversa, links, "Diseño y desarrollo: SCdev" (pestaña nueva, ya hecho).

## 6. Botones arriba de todo (pedido de Paz)

- Píldora de navegación: botón con pictograma de WhatsApp (línea de 3 px, sin emoji, objetivo táctil de 44 px, `aria-label` "Escribime por WhatsApp") y botón "Contactar" (relleno blanco rosado con texto ciruela, para que el único lima de la pantalla siga siendo el del hero). En mobile: símbolo, WhatsApp, "Contactar" y menú: verificá que entre en 390 px sin romper la píldora.
- Hero: "Contactar" en lima lleva a #contacto. El menú abierto en mobile también muestra los dos accesos.
- Eventos Plausible: whatsapp_click con origen (header, hero, formulario, contacto) y form_start como hoy.
- El número sale de `VITE_WHATSAPP_NUMBER` (es el WhatsApp Business compartido con Balance, pendiente). El mensaje prellenado empieza con "Hola Paz, te escribo desde tu web." para que ella distinga estas consultas entre los chats de trabajo.

## 7. Formulario nuevo (mismo flujo de 3 pasos, mismo backend, nuevos campos)

Título de la sección y de las opciones: copy de Paz, sin cambios de redacción.

- **Paso 1, "¿Qué necesitás resolver?"** (casillas, múltiple, al menos una): Diagnosticar y ordenar mi comunicación · Definir una estrategia de comunicación · Desarrollar un manual de comunicación · Trabajar la comunicación interna de mi organización · Gestión de redes · Consultoría o asesoramiento · Propuesta laboral o colaboración profesional · Otro.
- **Paso 2, sobre el proyecto:** "¿En qué etapa se encuentra tu proyecto?" (opciones de radio, opcional): Estoy comenzando · Mi marca u organización ya está en funcionamiento · Estoy atravesando un cambio o reposicionamiento · Tengo un equipo de comunicación y necesito apoyo externo. "Sitio web o redes sociales de tu marca u organización" (opcional). "¿Cuánto estás dispuesto a invertir?" (radio, opcional): 150 a 250 mil · 250 a 350 mil · 350 a 450 mil · 450 a 550 mil · 550 a 650 mil · "Prefiero conversarlo". Los rangos viven en una constante única (`src/data/form.ts`) porque en pesos se desactualizan; aclará en el pendiente si son por mes o por proyecto (Paz no lo dijo; no lo afirmes en el sitio hasta confirmarlo, usá el texto neutro "inversión aproximada").
- **Paso 3, contacto:** nombre y apellido (obligatorio), correo, WhatsApp (conservar: es la salida del flujo) y "Contame un poco más sobre tu proyecto (opcional)". Regla: nombre y al menos un medio de contacto (correo o WhatsApp).
- Salidas: las que ya existen ("Enviar consulta", "Enviar y abrir WhatsApp", "Prefiero seguir por WhatsApp"), con el mensaje armado en primera persona, voseo, sin emojis, omitiendo las partes vacías. Ejemplo: "Hola Paz, te escribo desde tu web. Soy [nombre]. Necesito [necesidades]. Mi proyecto está en etapa: [etapa]. Mi sitio o redes: [sitio]. Mi inversión aproximada: [rango]. [mensaje]".
- Apps Script: columnas nuevas Fecha, Nombre, Correo, WhatsApp, Necesidades, Etapa, Sitio o redes, Inversión, Mensaje, Origen, Estado ("Nuevo"). Actualizá `apps-script/Code.gs`, `setup()` y `docs/formulario-setup.md`, incluyendo cómo re-desplegar una nueva versión (Implementar, Administrar implementaciones, Nueva versión) sin cambiar la URL. Correo de aviso sugerido: Frisenbergpaz@gmail.com (a confirmar con Paz).
- Mantené honeypot, tiempo mínimo, límites de tamaño, accesibilidad y estados. Sin presupuesto como obligatorio: nunca bloquear el envío por ese campo.
- Política de privacidad: sigue pendiente; el enlace queda marcado como pendiente.

## 8. SEO y datos estructurados

- Title "Paz Frisenberg | Comunicadora estratégica" ya está; actualizá description y og para reflejar el hero real sin inventar. JSON-LD: Person (name, jobTitle, email, sameAs LinkedIn, alumniOf Universidad Nacional de La Plata), ProfessionalService con los **4 servicios nuevos**, y FAQPage con las 8 preguntas y respuestas literales. Una sola fuente del texto de la descripción (`site.ts`); `index.html` debe tomarla de ahí en el prerender, no duplicarla.
- Favicon, apple-touch-icon y og-image con la identidad nueva (los logos ya están en `src/assets/brand/`). La og-image se genera con la paleta y el logo, sin banco de imágenes.

## 9. Rendimiento y accesibilidad

- Mucho más contenido: priorizá HTML estático prerenderizado, `<details>` nativo donde se pueda, y el chunk diferido de Motion solo para las ventanas de Proyectos. El hilo y el revelado van con CSS.
- Medí Lighthouse mobile antes y después de B1 y de B3, y reportá el delta de TBT, LCP, CLS y de bundle. Si el DOM extra empeora el TBT, avisá antes de seguir.
- AA en todo, foco visible, teclado completo, `prefers-reduced-motion` y `prefers-reduced-transparency`, objetivos de 44 px.

## 10. Entregas

**B1:** respaldo y rama (sección 1), estructura nueva de secciones 1 a 7 con el copy de Paz, píldora y hero actualizados (botones de la sección 6). Capturas en 1440, 1024, 768 y 390 en `docs/checkpoint-3/` (ignorado), medición de Lighthouse y la lista de correcciones ortográficas aplicadas. **Pausá y esperá mi OK.**

**B2:** Contacto, formulario nuevo, Apps Script y documentación.
**B3:** SEO, JSON-LD, FAQPage, favicon, og-image, `check:placeholders` ampliado y QA final (Lighthouse, contraste, teclado, reduced-motion, mobile real si hay).

## 11. Pendientes de Paz (agregar a `docs/pendientes-cliente.md`)

- Descriptor: "Estratega de comunicación" (su texto) o "Comunicadora estratégica" (logo y manual).
- Número de WhatsApp (Business compartido con Balance).
- Si el Instagram @pachionline va o no en el sitio.
- Rangos de inversión: ¿por mes o por proyecto?, y si los quiere visibles así.
- Correo donde recibe las consultas (propuesto: Frisenbergpaz@gmail.com).
- PDF del currículum y una foto para Sobre mí.
- Logos en SVG, licencia de Blacker Sans Text (o OK a EB Garamond) y política de privacidad.
