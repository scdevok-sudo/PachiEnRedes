# Formulario de contacto: puesta en marcha

El formulario de la sección de contacto (tres pasos: qué necesita resolver, sobre el proyecto, cómo contactarla) guarda cada consulta en una planilla de Google Sheets y le avisa a Paz por correo. El backend es un Apps Script (`apps-script/Code.gs`) publicado como aplicación web. Esto lo despliega Santi; el repo no toca ninguna cuenta de Google.

```
Sitio (VITE_FORM_ENDPOINT)  --POST text/plain + JSON-->  Apps Script (doPost)
                                                           |-- agrega una fila a "Consultas"
                                                           '-- manda un correo a NOTIFY_EMAIL
```

Qué necesitás de Paz antes de empezar (ver `docs/pendientes-cliente.md`): el correo donde quiere recibir los avisos y su número de WhatsApp. Conviene crear la planilla y el script **con la cuenta de Google que va a quedar a cargo** (si es la de Paz, mejor: los avisos salen desde esa cuenta).

## 1. Crear la planilla

1. En Google Drive: **Nuevo > Hojas de cálculo**. Nombre sugerido: `Consultas portfolio Paz`.
2. Copiá el **ID** de la planilla: es el tramo largo de la URL, entre `/d/` y `/edit`.
   `https://docs.google.com/spreadsheets/d/`**`ESTE_ES_EL_ID`**`/edit`
3. No hace falta crear la hoja "Consultas" ni los encabezados: lo hace `setup()` en el paso 4.

## 2. Pegar el script

1. En la planilla: **Extensiones > Apps Script**. (También sirve un proyecto suelto en script.google.com; el script abre la planilla por ID.)
2. Borrá el contenido de `Código.gs` y pegá el de `apps-script/Code.gs` de este repo.
3. Guardá (Ctrl+S). Poné un nombre al proyecto, por ejemplo `Consultas portfolio Paz`.

## 3. Configurar las propiedades (el ID y el correo no van en el código)

1. En Apps Script: **Configuración del proyecto** (el engranaje) > **Propiedades de la secuencia de comandos** > **Agregar propiedad**.
2. Cargá dos:

| Propiedad | Valor |
|---|---|
| `SPREADSHEET_ID` | el ID del paso 1 |
| `NOTIFY_EMAIL` | el correo de Paz donde llegan los avisos |

3. Guardá las propiedades.

## 4. Autorizar y crear la hoja

1. En el editor, elegí la función `setup` en el desplegable y tocá **Ejecutar**.
2. Google pide autorización la primera vez (acceso a la planilla y envío de correo). Aceptá con la cuenta dueña del script. Si aparece "Google no verificó esta app", es el aviso normal de un script propio: **Configuración avanzada > Ir a (proyecto)**.
3. Resultado esperado: en la planilla aparece la hoja **Consultas** con los encabezados `Fecha, Nombre, Correo, WhatsApp, Necesidades, Etapa, Sitio o redes, Inversión, Mensaje, Origen, Estado`. Si falta `NOTIFY_EMAIL`, el registro avisa que no se enviarán correos.

## 5. Desplegar como aplicación web

1. **Implementar > Nueva implementación > tipo: Aplicación web**.
2. Configuración:
   - **Ejecutar como:** yo (la cuenta dueña del script).
   - **Quién tiene acceso:** **Cualquier persona** (sin esto, el sitio no puede escribir; la URL es la única barrera, y el script valida y descarta spam).
3. **Implementar** y copiá la **URL de la aplicación web** (termina en `/exec`).
4. Cuando cambies `Code.gs` en el futuro hay que publicar una versión nueva (ver "Publicar una nueva versión" más abajo). Si se crea una implementación nueva, cambia la URL.

## 6. Conectar el sitio

La URL va como variable de build (se inlinea en el JS: no es un secreto, pero tampoco se commitea):

```
# .env.production.local (ignorado por git)
VITE_FORM_ENDPOINT=https://script.google.com/macros/s/XXXXXXXXXXXX/exec
VITE_WHATSAPP_NUMBER=549XXXXXXXXXX
```

Después `npm run build`. En desarrollo (`npm run dev`) sin `VITE_FORM_ENDPOINT` el envío se simula con un mock local y la consola avisa; para probar contra el script real, definí la variable en `.env.local`.

## 7. Probar con curl

Reemplazá `URL` por la de `/exec`. El `-L` es necesario: Apps Script responde con una redirección.

```bash
curl -L -X POST "URL" \
  -H "Content-Type: text/plain;charset=utf-8" \
  -d '{"necesidades":["Consultoría o asesoramiento"],"etapa":"Estoy comenzando","web":"","inversion":"Prefiero conversarlo","nombre":"Prueba","correo":"","whatsapp":"11 2345 6789","mensaje":"Prueba de integración","origen":"curl"}'
```

Respuesta esperada: `{"ok":true}`.

Verificá:
1. **La fila:** aparece en la hoja `Consultas` con la fecha (hora de Buenos Aires), los datos y `Estado = Nuevo`.
2. **El correo:** llega a `NOTIFY_EMAIL` con asunto `Nueva consulta de Prueba`. Si el payload trae `correo`, al responder el aviso la respuesta va a ese correo (`replyTo`).
3. **Los rechazos:** sin `nombre`, sin `necesidades` o sin `whatsapp` ni `correo`, responde `{"ok":false,"error":"..."}` y no agrega fila. Un body de más de 8000 caracteres también se rechaza. Si el JSON trae `"hp":"x"` responde `{"ok":true}` pero no guarda nada (honeypot).
4. **Borrá la fila de prueba** de la planilla.

Después, una prueba de punta a punta desde el sitio publicado (o `npm run preview` con la variable cargada): completar los 3 pasos, "Enviar consulta" y comprobar fila y correo. Ojo: el formulario descarta envíos hechos en menos de 3 segundos desde que se abrió, así que un test automatizado tiene que esperar.

## Publicar una nueva versión del Apps Script (sin cambiar la URL)

> **Pendiente ahora:** hay que publicar el `Code.gs` con esta versión final **antes o a la vez** que el sitio. Cambió el texto de una necesidad: "Trabajar la comunicación interna de mi organización" pasó a "Trabajar la comunicación interna". El script nuevo acepta los dos (el viejo queda como alias, `NECESIDADES_ALIAS`, y se guarda con el texto nuevo). Si el sitio sale antes que el script, quien elija solo esa opción recibe "Falta elegir qué necesita resolver". Cuando el sitio y el script estén publicados se puede borrar `NECESIDADES_ALIAS`.

Hay que hacerlo cada vez que cambia `apps-script/Code.gs` (por ejemplo, al pasar del formulario anterior a este). Si solo se guarda el código en el editor, la URL `/exec` sigue sirviendo la versión vieja.

1. Abrí el proyecto en script.google.com (o desde la planilla: **Extensiones > Apps Script**) con la cuenta dueña.
2. Reemplazá el contenido de `Código.gs` por el de `apps-script/Code.gs` y guardá (Ctrl+S).
3. Si la hoja `Consultas` ya existe con las columnas de la versión anterior (`Fecha, Nombre, WhatsApp, Correo, Servicios, Marca…`), **renombrala** (por ejemplo `Consultas v1`) y ejecutá `setup()` de nuevo: crea una hoja nueva con las columnas actuales. El script no mezcla ordenes: con encabezados distintos rechaza el guardado y el sitio ofrece seguir por WhatsApp.
4. **Implementar > Administrar implementaciones**.
5. Elegí la implementación existente (tipo "Aplicación web") y tocá el **lápiz (editar)**.
6. En **Versión** elegí **Nueva versión** (agrega una descripción, por ejemplo `Formulario nuevo` o `Texto nuevo de comunicación interna`) y tocá **Implementar**.
7. La URL `/exec` **no cambia**: no hace falta tocar `VITE_FORM_ENDPOINT` ni volver a compilar el sitio. No uses "Nueva implementación": esa sí genera una URL distinta.
8. Probá con el `curl` de arriba y borrá la fila de prueba.

Si el cambio agrega permisos (por ejemplo un servicio de Google nuevo), Google pide volver a autorizar: ejecutá `setup()` desde el editor y aceptá.

## Si se cambian las opciones del formulario

- La lista de necesidades vive en `src/data/form.ts` y se repite en `apps-script/Code.gs` (`NECESIDADES`): mantenerlas iguales, o el script descarta las que no conoce. Si se renombra una opción, dejar el texto anterior en `NECESIDADES_ALIAS` hasta que el sitio y el script estén publicados, y publicar el script primero.
- Los rangos de inversión viven solo en `src/data/form.ts`.
- El formulario reserva su alto en el HTML (`.consulta-stage` en `src/styles/consulta.css`) para que la página no se mueva al activarse. Si cambian textos u opciones, hay que medir el paso más alto a varios anchos y actualizar esos mínimos; si no, aparece un salto de layout (CLS).

## Cómo se comporta (para el soporte)

- El sitio manda `Content-Type: text/plain` con el JSON en el body: es una "request simple" y no dispara preflight CORS, que Apps Script no soporta.
- Si el guardado falla (script caído, cuota, sin conexión), el sitio muestra el error y ofrece **seguir por WhatsApp** con el mensaje armado, así la consulta no se pierde. "Enviar y abrir WhatsApp" abre el chat aunque el guardado falle.
- La inversión, la etapa y el sitio son opcionales: ninguno bloquea el guardado. La regla es nombre, al menos una necesidad y un medio de contacto (correo o WhatsApp). La excepción es el botón "Enviarlo por WhatsApp": la columna Origen dice `pop-up · WhatsApp` y el contacto es opcional. Con "Enviar consulta" dice `pop-up · correo`.
- Las celdas que empiezan con `=`, `+`, `-` o `@` se guardan con un apóstrofo delante para que Sheets no las interprete como fórmulas (un WhatsApp con `+54` se ve igual).
- Cuota del correo: una cuenta gratuita de Google envía hasta ~100 correos por día desde Apps Script; sobra para este volumen. Si el correo falla, la fila igual se guarda.
- La columna **Estado** arranca en `Nuevo`; Paz la puede cambiar a mano (por ejemplo `Contactado`, `Cerrado`).
