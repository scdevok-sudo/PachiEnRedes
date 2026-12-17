/* Prueba del marquee en WebKit (iPhone) y Chromium (Pixel), con y sin prefers-reduced-motion.
   Mide cuántos px por segundo se mueve la franja, que pausar/reanudar con un toque funcione, que con reduced-motion
   quede quieta sin botón y el CLS de la carga (solo Chromium: WebKit no expone layout-shift).
   No es dependencia del proyecto: instalar aparte (npm i playwright && npx playwright install webkit chromium).
   Uso: levantar `npm run preview` y correr `node scripts/test-marquee.mjs [url]`. */
import { chromium, webkit, devices } from 'playwright'
const url = process.argv[2] ?? 'http://localhost:4173/'
const cases = [['WebKit iPhone', webkit, devices['iPhone 13'], { width: 390, height: 844 }], ['Chromium Pixel', chromium, devices['Pixel 7'], { width: 320, height: 640 }]]
for (const reduced of ['no-preference', 'reduce'])
for (const [name, eng, dev, vp] of cases) {
  const b = await eng.launch(); const ctx = await b.newContext({ ...dev, viewport: vp, reducedMotion: reduced }); const p = await ctx.newPage()
  await p.goto(url, { waitUntil: 'load' }); await p.locator('.mq').scrollIntoViewIfNeeded(); await p.waitForTimeout(1200)
  const tx = () => p.evaluate(() => +new DOMMatrix(getComputedStyle(document.querySelector('.mq-track')).transform).m41)
  const info = () => p.evaluate(() => { const bt = document.querySelector('.mq-toggle'); return { btn: getComputedStyle(bt).display, pressed: bt.getAttribute('aria-pressed'), label: bt.getAttribute('aria-label'), w: Math.round(document.querySelector('.mq-track').scrollWidth/2) } })
  const speed = async () => { const a = await tx(); await p.waitForTimeout(1500); return ((await tx()) - a) / 1.5 }
  const out = { motor: name, vw: vp.width, reduced, ...(await info()), pxPorSeg: +(await speed()).toFixed(1) }
  if (reduced === 'no-preference') {
    await p.tap('.mq-toggle'); await p.waitForTimeout(300); out.trasPausa = { ...(await info()), pxPorSeg: +(await speed()).toFixed(1) }
    await p.tap('.mq-toggle'); await p.waitForTimeout(300); out.trasReanudar = { ...(await info()), pxPorSeg: +(await speed()).toFixed(1) }
  }
  if (name.startsWith('Chromium') && reduced === 'no-preference') {
    const p2 = await ctx.newPage()
    await p2.addInitScript(() => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value }).observe({ type: 'layout-shift', buffered: true }) })
    await p2.goto(url, { waitUntil: 'load' }); await p2.waitForTimeout(2500); out.cls = +(await p2.evaluate(() => window.__cls)).toFixed(4)
  }
  const ok = reduced === 'reduce' ? out.btn === 'none' && out.pxPorSeg === 0 : out.pxPorSeg !== 0 && out.trasPausa.pxPorSeg === 0 && out.trasReanudar.pxPorSeg !== 0
  console.log(ok ? 'OK ' : 'FALLA', JSON.stringify(out)); if (!ok) process.exitCode = 1; await b.close()
}
