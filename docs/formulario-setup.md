# Formulario "armá tu consulta": puesta en marcha

El formulario de la sección de contacto guarda cada consulta en una planilla de Google Sheets y le avisa a Paz por correo. El backend es un Apps Script (`apps-script/Code.gs`) publicado como aplicación web. Esto lo despliega Santi; el repo no toca ninguna cuenta de Google.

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
3. Resultado esperado: en la planilla aparece la hoja **Consultas** con los encabezados `Fecha, Nombre, WhatsApp, Correo, Servicios, Marca, Instagram/web, Etapa, Plazo, Mensaje, Origen, Estado`. Si falta `NOTIFY_EMAIL`, el registro avisa que no se enviarán correos.

## 5. Desplegar como aplicación web

1. **Implementar > Nueva implementación > tipo: Aplicación web**.
2. Configuración:
   - **Ejecutar como:** yo (la cuenta dueña del script).
   - **Quién tiene acceso:** **Cualquier persona** (sin esto, el sitio no puede escribir; la URL es la única barrera, y el script valida y descarta spam).
3. **Implementar** y copiá la **URL de la aplicación web** (termina en `/exec`).
4. Cuando cambies `Code.gs` en el futuro hay que publicar una versión nueva: **Implementar > Administrar implementaciones > editar (lápiz) > Versión: Nueva versión**. Si se crea una implementación nueva, cambia la URL.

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
  -d '{"servicios":["Consultoría"],"marca":"Marca de prueba","web":"","etapa":"Recién empiezo","plazo":"Estoy explorando","nombre":"Prueba","whatsapp":"11 2345 6789","correo":"","mensaje":"Prueba de integración","origen":"curl"}'
```

Respuesta esperada: `{"ok":true}`.

Verificá:
1. **La fila:** aparece en la hoja `Consultas` con la fecha (hora de Buenos Aires), los datos y `Estado = Nuevo`.
2. **El correo:** llega a `NOTIFY_EMAIL` con asunto `Nueva consulta: Prueba (Marca de prueba)`. Si el payload trae `correo`, al responder el aviso la respuesta va a ese correo (`replyTo`).
3. **Los rechazos:** sin `nombre`, o sin `whatsapp` ni `correo`, responde `{"ok":false,"error":"..."}` y no agrega fila. Un body de más de 8000 caracteres también se rechaza. Si el JSON trae `"hp":"x"` responde `{"ok":true}` pero no guarda nada (honeypot).
4. **Borrá la fila de prueba** de la planilla.

Después, una prueba de punta a punta desde el sitio publicado (o `npm run preview` con la variable cargada): completar los 3 pasos, "Enviar consulta" y comprobar fila y correo. Ojo: el formulario descarta envíos hechos en menos de 3 segundos desde que se abrió, así que un test automatizado tiene que esperar.

## Cómo se comporta (para el soporte)

- El sitio manda `Content-Type: text/plain` con el JSON en el body: es una "request simple" y no dispara preflight CORS, que Apps Script no soporta.
- Si el guardado falla (script caído, cuota, sin conexión), el sitio muestra el error y ofrece **seguir por WhatsApp** con el mensaje armado, así la consulta no se pierde. "Enviar y abrir WhatsApp" abre el chat aunque el guardado falle.
- Las celdas que empiezan con `=`, `+`, `-` o `@` se guardan con un apóstrofo delante para que Sheets no las interprete como fórmulas (un WhatsApp con `+54` se ve igual).
- Cuota del correo: una cuenta gratuita de Google envía hasta ~100 correos por día desde Apps Script; sobra para este volumen. Si el correo falla, la fila igual se guarda.
- La columna **Estado** arranca en `Nuevo`; Paz la puede cambiar a mano (por ejemplo `Contactado`, `Cerrado`).
