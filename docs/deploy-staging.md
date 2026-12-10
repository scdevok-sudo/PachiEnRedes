# Publicar el staging (CyberPanel + OpenLiteSpeed detrás de Cloudflare)

El sitio es estático: `dist/` se sube tal cual a un virtualhost. No hay backend, base de datos ni Node en el servidor.

> **Qué está probado y qué no.** El build, `robots.txt`, el `noindex` y los chequeos de `check:placeholders` se probaron en local. El `.htaccess` y los pasos de CyberPanel y Cloudflare **no se pudieron probar** (no hay acceso al VPS). Los nombres de menú pueden variar según la versión de CyberPanel. Por eso el paso 6 verifica todo con `curl`.

## Qué necesitás

| Dato | Ejemplo | Para qué |
|---|---|---|
| Dominio del staging | `staging.midominio.com` | virtualhost y `VITE_SITE_URL` |
| Acceso SSH/SFTP al VPS | usuario + clave | subir `dist/` |
| Acceso a Cloudflare | la zona del dominio | DNS, SSL, caché y protección |

## 1. Cloudflare: DNS y SSL

1. **DNS**: registro `A` de `staging` apuntando a la IP del VPS, con la nube naranja (proxied).
2. **SSL/TLS > Overview**: modo **Full (strict)**. Eso exige un certificado válido en el origen (paso 3).
3. **Speed > Optimization**: dejá **Brotli** activado. Cloudflare comprime en el borde aunque el origen no lo haga.
4. **Caching > Configuration**: **Browser Cache TTL = Respect Existing Headers**. Así Cloudflare respeta el `Cache-Control` del `.htaccess`.

## 2. CyberPanel: crear el sitio

1. **Websites > Create Website** con el dominio del staging. Paquete y dueño por defecto. PHP no se usa: dejá la versión que venga.
2. Anotá el usuario del sitio y la raíz de documentos. Suele ser `/home/<dominio>/public_html/`.

## 3. Certificado en el origen

Elegí una de las dos:

- **Let's Encrypt desde CyberPanel** (SSL > Manage SSL > emitir para el dominio). Con el proxy de Cloudflare activo la emisión puede fallar: si pasa, pausá el proxy (nube gris) mientras se emite y volvé a activarlo.
- **Certificado de origen de Cloudflare** (SSL/TLS > Origin Server > Create Certificate). Pegá certificado y clave en CyberPanel (SSL > Hostname/Manage SSL > pegar manualmente).

## 4. Generar el build

Desde la raíz del proyecto. La URL es la del staging, sin barra final.

PowerShell:

```powershell
$env:VITE_SITE_URL = "https://staging.midominio.com"
npm run build:staging
```

Bash:

```bash
VITE_SITE_URL=https://staging.midominio.com npm run build:staging
```

`build:staging` hace un build igual al de producción, pero:

- agrega `<meta name="robots" content="noindex, nofollow">`;
- escribe `robots.txt` con `Disallow: /` (sin sitemap ni canonical);
- **desactiva Plausible**, aunque exista `VITE_PLAUSIBLE_DOMAIN`.

Al final corre `check:placeholders --staging`: lista lo que todavía falta del cliente (no bloquea) y **falla si el build no quedó protegido**. Si falla, no subas nada.

`dist/` contiene: `index.html`, `404.html`, `robots.txt`, `.htaccess` y `assets/` (con su propio `.htaccess`). Los archivos que empiezan con punto son necesarios: asegurate de que tu cliente SFTP o `rsync` los incluya.

## 5. Subir `dist/`

Hacé una copia de lo que haya antes de pisar nada.

```bash
# en el VPS
cp -a /home/staging.midominio.com/public_html /home/staging.midominio.com/backup-$(date +%Y%m%d-%H%M)
```

Subida con `rsync` (desde la raíz del proyecto):

```bash
rsync -av --delete --exclude '.well-known' dist/ usuario@IP_DEL_VPS:/home/staging.midominio.com/public_html/
```

- `--delete` borra lo que ya no existe en `dist/` (por ejemplo, los JS con hash viejos).
- `--exclude '.well-known'` protege la validación y renovación del certificado.

Después, en el VPS, devolvé los permisos al usuario del sitio:

```bash
chown -R <usuario_del_sitio>:<usuario_del_sitio> /home/staging.midominio.com/public_html
find /home/staging.midominio.com/public_html -type d -exec chmod 755 {} \; 
find /home/staging.midominio.com/public_html -type f -exec chmod 644 {} \;
```

Si subís con SFTP en vez de `rsync`: vaciá `public_html` (menos `.well-known`) y subí el **contenido** de `dist/`, no la carpeta `dist` en sí.

## 6. Verificar el servidor

El `.htaccess` solo tiene efecto si OpenLiteSpeed lo lee. En CyberPanel suele venir activo. Si los encabezados de abajo no aparecen, en el WebAdmin de OpenLiteSpeed (puerto 7080) revisá **Virtual Hosts > tu sitio > Rewrite**: *Enable Rewrite = Yes* y *Auto Load from .htaccess = Yes*, y hacé un *Graceful Restart*.

La **compresión** se activa en el servidor, no en el `.htaccess`: **Server Configuration > Tuning**, *Enable Compression = Yes* y *Enable Brotli* si tu versión lo ofrece.

Chequeos (cambiá el dominio):

```bash
# 1. HTML: se revalida siempre, comprimido y con noindex
curl -sI -H "Accept-Encoding: br, gzip" https://staging.midominio.com/ | grep -iE "HTTP/|cache-control|content-encoding"
curl -s https://staging.midominio.com/ | grep -o '<meta name="robots"[^>]*>'

# 2. robots.txt
curl -s https://staging.midominio.com/robots.txt        # debe decir Disallow: /

# 3. Asset con hash: un año e immutable
curl -sI https://staging.midominio.com/assets/$(curl -s https://staging.midominio.com/ | grep -oE 'index-[A-Za-z0-9_-]+\.js' | head -1) | grep -iE "cache-control|content-encoding"

# 4. Política de privacidad: /privacidad redirige a /privacidad/ (200)
curl -sI -L https://staging.midominio.com/privacidad | grep -iE "HTTP/|location"

# 5. 404 propia
curl -s -o /dev/null -w "%{http_code}\n" https://staging.midominio.com/no-existe     # 404
curl -s https://staging.midominio.com/no-existe | grep -o "<title>[^<]*</title>"
```

Resultado esperado:

| Recurso | `Cache-Control` | Compresión |
|---|---|---|
| `/` (HTML), `robots.txt` | `no-cache` | `br` o `gzip` |
| `/assets/*.js`, `*.css`, `*.woff2` | `public, max-age=31536000, immutable` | `br` o `gzip` (las fuentes `.woff2` ya vienen comprimidas) |
| `/no-existe` | — | código `404` y la página "No encontramos esa página" |

Con Cloudflare por delante, `cf-cache-status` puede mostrar `HIT` en los assets a partir del segundo pedido: es lo esperado. El HTML no se cachea en el borde por defecto.

## 7. Proteger el staging

`noindex` y `Disallow: /` piden a los buscadores que no lo indexen, pero **no impiden que lo vea cualquiera con la URL**. Mientras tenga placeholders:

- **Recomendado: Cloudflare Access** (Zero Trust > Access > Applications > Self-hosted) sobre el dominio del staging, con una política que permita solo los correos de quienes lo revisan.
- Alternativa: autenticación básica en OpenLiteSpeed (contexto con *Authorization Name* y archivo de usuarios).

## 8. Después de cada deploy

1. En Cloudflare: **Caching > Configuration > Purge Everything** (o purgá solo `/` y `/robots.txt`). Los assets con hash nuevo no necesitan purga.
2. Abrí el sitio en una ventana privada y revisá la consola: no tiene que haber errores.
3. En la pestaña Red no debe aparecer ningún pedido a `plausible.io`.
4. Probá en el celular: ventanas de Trabajos, marquee, el pop-up de contacto (abre desde cualquier botón "Contactar" y con `#contacto`) el botón de WhatsApp (que abra el chat con el número correcto) y la descarga del currículum.

## 9. Volver atrás

Restaurá la copia del paso 5:

```bash
rsync -av --delete --exclude '.well-known' /home/staging.midominio.com/backup-AAAAMMDD-HHMM/ /home/staging.midominio.com/public_html/
```

y purgá la caché de Cloudflare.

## 10. Pasar a producción

El build de producción **no es** el de staging: se compila sin `build:staging`, con la URL real y, si corresponde, el dominio de Plausible.

```bash
VITE_SITE_URL=https://www.midominio.com VITE_FORM_ENDPOINT=https://script.google.com/macros/s/XXXX/exec VITE_PLAUSIBLE_DOMAIN=midominio.com npm run build:prod
```

`build:prod` hace `npm run build` y después `check:placeholders`, y **sale con error** si queda algún pendiente: textos entre corchetes, `VITE_WHATSAPP_NUMBER` o `VITE_FORM_ENDPOINT` sin definir, `VITE_SITE_URL`, `og-image`, logos SVG, currículum, y las decisiones de Paz sin confirmar en `scripts/confirmaciones-paz.json`. También falla si el build trae `noindex` o `Disallow: /`, para no publicar por error uno de staging.

**El número de WhatsApp va en las variables de build**: `VITE_WHATSAPP_NUMBER`, definida en `.env.local` o `.env.production.local` (ignorados por git) o en el entorno donde se compila. No se escribe en ningún archivo versionado. Vale igual para `build:staging`.

**El currículum y el material de los proyectos están en git** (el repo es privado y tiene que seguir así: el CV trae el teléfono de Paz). Un build desde un clon limpio ya sale completo. Los originales no se versionan: solo hacen falta para volver a correr `npm run images`.

`VITE_FORM_ENDPOINT` y `VITE_WHATSAPP_NUMBER` se incrustan en el JS al compilar: si cambian, hay que volver a compilar. Para ver el estado sin publicar, `npm run build:staging` lista lo pendiente sin bloquear. Lo que falta del cliente está en `docs/pendientes-cliente.md`.

El mismo `.htaccess` sirve para producción, y los pasos 5 a 8 son iguales con el dominio definitivo.
