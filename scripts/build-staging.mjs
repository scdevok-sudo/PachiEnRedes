// npm run build:staging
// Igual que el build de producción, pero para un sitio de prueba que no debe indexarse:
//  - <meta name="robots" content="noindex, nofollow"> en el HTML
//  - robots.txt con Disallow: /  (y sin sitemap ni canonical)
//  - Plausible desactivado (VITE_STAGING apaga analytics aunque haya VITE_PLAUSIBLE_DOMAIN)
// Al final corre check:placeholders en modo --staging: lista lo pendiente sin fallar por eso.
import { spawnSync } from 'node:child_process'

const env = { ...process.env, VITE_STAGING: '1' }
delete env.VITE_PLAUSIBLE_DOMAIN

const run = (cmd) => spawnSync(cmd, { stdio: 'inherit', env, shell: true }).status ?? 1

const build = run('npm run build')
if (build !== 0) process.exit(build)
process.exit(run('node scripts/check-placeholders.mjs --staging'))
