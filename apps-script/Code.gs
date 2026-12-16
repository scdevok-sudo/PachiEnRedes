/**
 * Backend del formulario "armá tu consulta" (portfolio de Paz).
 * Web App de Google Apps Script: recibe un POST con JSON (text/plain), valida, agrega una fila a la
 * hoja "Consultas" (columnas: Fecha, Nombre, Correo, WhatsApp, Necesidades, Etapa, Sitio o redes, Inversión,
 * Mensaje, Origen, Estado = "Nuevo") y avisa por correo. Instrucciones de despliegue: docs/formulario-setup.md
 *
 * Script Properties (Configuración del proyecto > Propiedades de la secuencia de comandos):
 *   SPREADSHEET_ID  ID de la planilla (el tramo largo de la URL entre /d/ y /edit)
 *   NOTIFY_EMAIL    correo de Paz donde llegan los avisos
 * Nada de eso va en el código.
 */

var SHEET_NAME = 'Consultas';
var HEADERS = [
  'Fecha', 'Nombre', 'Correo', 'WhatsApp', 'Necesidades', 'Etapa',
  'Sitio o redes', 'Inversión', 'Mensaje', 'Origen', 'Estado',
];
var ESTADO_INICIAL = 'Nuevo';
var TIMEZONE = 'America/Argentina/Buenos_Aires';
var MAX_BODY = 8000; // caracteres; el formulario real manda menos de 2000

// Mismos límites que src/lib/consulta.ts
var LIMITS = { nombre: 80, whatsapp: 30, correo: 120, web: 160, etapa: 80, inversion: 40, mensaje: 600, origen: 200 };
// Mismas opciones que NECESIDADES en src/data/form.ts. Si se cambian allá, cambiarlas acá.
var NECESIDADES = [
  'Diagnosticar y ordenar mi comunicación',
  'Definir una estrategia de comunicación',
  'Desarrollar un manual de comunicación',
  'Trabajar la comunicación interna',
  'Gestión de redes',
  'Consultoría o asesoramiento',
  'Propuesta laboral o colaboración profesional',
  'Otro',
];

// Textos anteriores que se siguen aceptando y se guardan con el texto nuevo. Sirve mientras el sitio viejo siga en
// circulación (páginas abiertas o en caché que todavía mandan el texto anterior). Se puede quitar cuando el sitio
// nuevo y esta versión del script estén publicados.
var NECESIDADES_ALIAS = {
  'Trabajar la comunicación interna de mi organización': 'Trabajar la comunicación interna',
};

/** Recibe la consulta. Siempre responde JSON: {ok: true} o {ok: false, error}. */
function doPost(e) {
  try {
    var raw = e && e.postData && e.postData.contents ? String(e.postData.contents) : '';
    if (!raw) return json_({ ok: false, error: 'Body vacío' });
    if (raw.length > MAX_BODY) return json_({ ok: false, error: 'Body demasiado grande' });

    var d;
    try {
      d = JSON.parse(raw);
    } catch (parseErr) {
      return json_({ ok: false, error: 'JSON inválido' });
    }
    if (!d || typeof d !== 'object' || Array.isArray(d)) return json_({ ok: false, error: 'JSON inválido' });

    // Honeypot: si viene lleno es un bot. Se responde ok para no darle pistas y no se guarda nada.
    if (d.hp || d.sitio_web) return json_({ ok: true });

    var c = {
      nombre: text_(d.nombre, LIMITS.nombre),
      correo: text_(d.correo, LIMITS.correo),
      whatsapp: text_(d.whatsapp, LIMITS.whatsapp),
      necesidades: necesidades_(d.necesidades),
      etapa: text_(d.etapa, LIMITS.etapa),
      web: text_(d.web, LIMITS.web),
      inversion: text_(d.inversion, LIMITS.inversion),
      mensaje: text_(d.mensaje, LIMITS.mensaje),
      origen: text_(d.origen, LIMITS.origen),
    };

    var error = validate_(c);
    if (error) return json_({ ok: false, error: error });

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var row = [
        Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm:ss'),
        c.nombre, c.correo, c.whatsapp, c.necesidades.join(', '), c.etapa,
        c.web, c.inversion, c.mensaje, c.origen, ESTADO_INICIAL,
      ].map(safeCell_);
      getSheet_(false).appendRow(row);
    } finally {
      lock.releaseLock();
    }

    // Si falla el correo, la consulta ya está guardada: no se le devuelve error a quien la mandó.
    try {
      notify_(c);
    } catch (mailErr) {
      console.error('No se pudo enviar el aviso por correo: ' + mailErr);
    }
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'Error interno' });
  }
}

/** Ping para comprobar que la Web App está desplegada. No devuelve datos. */
function doGet() {
  return json_({ ok: true, service: 'consultas' });
}

/** Ejecutar una vez a mano desde el editor: crea la hoja y los encabezados si no existen. */
function setup() {
  var sheet = getSheet_(true);
  console.log('Hoja lista: "' + sheet.getName() + '" en ' + sheet.getParent().getUrl());
  if (!PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL')) {
    console.warn('Falta la propiedad NOTIFY_EMAIL: no se van a enviar avisos por correo.');
  }
}

// ---- Internas -----------------------------------------------------------------------------

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** String recortado y sin caracteres de control (los saltos de línea se conservan). */
function text_(v, max) {
  if (v === null || v === undefined) return '';
  var s = String(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim();
  return s.length > max ? s.substring(0, max) : s;
}

/** Solo se aceptan las necesidades conocidas (sin duplicados). Los textos anteriores se pasan al nuevo. */
function necesidades_(v) {
  if (!Array.isArray(v)) return [];
  var out = [];
  for (var i = 0; i < v.length && i < NECESIDADES.length; i++) {
    var s = String(v[i]);
    if (Object.prototype.hasOwnProperty.call(NECESIDADES_ALIAS, s)) s = NECESIDADES_ALIAS[s];
    if (NECESIDADES.indexOf(s) !== -1 && out.indexOf(s) === -1) out.push(s);
  }
  return out;
}

function validate_(c) {
  if (!c.nombre) return 'Falta el nombre';
  // Por WhatsApp (Origen "pop-up · WhatsApp") el contacto es opcional: el número llega con el mensaje.
  if (!c.whatsapp && !c.correo && !/WhatsApp$/.test(c.origen)) return 'Falta un medio de contacto (WhatsApp o correo)';
  if (c.whatsapp) {
    var digits = c.whatsapp.replace(/\D/g, '').length;
    if (!/^\+?[\d\s().-]+$/.test(c.whatsapp) || digits < 8 || digits > 15) return 'WhatsApp inválido';
  }
  if (c.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.correo)) return 'Correo inválido';
  if (c.necesidades.length === 0) return 'Falta elegir qué necesita resolver';
  // La inversión, la etapa y el sitio son opcionales: nunca bloquean el guardado.
  return '';
}

/** Evita que una celda que empieza con = + - @ se interprete como fórmula (se antepone un apóstrofo). */
function safeCell_(v) {
  var s = String(v);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

/** Devuelve la hoja "Consultas". Con create=true la crea (y escribe los encabezados) si no existe. */
function getSheet_(create) {
  var id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (!id) throw new Error('Falta la propiedad SPREADSHEET_ID');
  var ss = SpreadsheetApp.openById(id);
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    if (!create) throw new Error('No existe la hoja "' + SHEET_NAME + '": ejecutá setup() una vez');
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  } else if (!headersOk_(sheet)) {
    // Una hoja con las columnas de la versión anterior: agregar filas con el orden nuevo las desalinearía.
    throw new Error('Los encabezados de "' + SHEET_NAME + '" no coinciden con los de esta versión. Renombrá la hoja vieja (por ejemplo "Consultas v1") y ejecutá setup() otra vez.');
  }
  return sheet;
}

function headersOk_(sheet) {
  var row = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  for (var i = 0; i < HEADERS.length; i++) {
    if (String(row[i]) !== HEADERS[i]) return false;
  }
  return true;
}

function notify_(c) {
  var to = PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL');
  if (!to) return;
  var oneLine = function (s) { return String(s).replace(/[\r\n]+/g, ' '); };
  var lines = [
    'Nueva consulta desde el portfolio.',
    '',
    'Nombre: ' + c.nombre,
    'Correo: ' + (c.correo || '-'),
    'WhatsApp: ' + (c.whatsapp || '-'),
    'Necesidades: ' + c.necesidades.join(', '),
    'Etapa: ' + (c.etapa || '-'),
    'Sitio o redes: ' + (c.web || '-'),
    'Inversión: ' + (c.inversion || '-'),
    'Mensaje: ' + (c.mensaje || '-'),
    '',
    'Origen: ' + (c.origen || '-'),
  ];
  var opts = {
    to: to,
    subject: 'Nueva consulta de ' + oneLine(c.nombre),
    body: lines.join('\n'),
    name: 'Portfolio Paz',
  };
  if (c.correo) opts.replyTo = c.correo; // al responder el aviso, la respuesta va a quien consultó
  MailApp.sendEmail(opts);
}
