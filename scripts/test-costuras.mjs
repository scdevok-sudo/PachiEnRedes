/* Prueba de las costuras entre secciones (.stack): mide transform y velo en 3 posiciones de scroll, nativo, sin soporte, con soporte que no anima y con reduced-motion. Instalar aparte: npm i playwright. Uso: npm run preview y node scripts/test-costuras.mjs */
import { chromium, webkit, devices } from 'playwright'
const url = 'http://localhost:4173/'
const modes = {
  nativo: {},
  'sin soporte (CSS.supports=false)': { init: () => { const o = CSS.supports.bind(CSS); CSS.supports = (...a) => (String(a[0]).includes('animation-timeline') ? false : o(...a)) } },
  'soporte que no anima (animation:none forzado)': { init: () => { document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '.stack>:first-child,.stack::before{animation:none!important}'; document.head.append(s) }) }, noAnim: true },
  'reduced-motion': { reduced: 'reduce' },
}
for (const [name, eng, dev] of [['WebKit', webkit, devices['iPhone 13']], ['Chromium', chromium, devices['Pixel 7']]]) {
  for (const [mname, m] of Object.entries(modes)) {
    const b = await eng.launch()
    const ctx = await b.newContext({ ...dev, reducedMotion: m.reduced ?? 'no-preference' }); const p = await ctx.newPage()
    if (m.init) await p.addInitScript(m.init)
    const errs = []; p.on('pageerror', (e) => errs.push(e.message))
    await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(800)
    const out = []
    // costura de #servicios (tercera .stack), 3 posiciones; scroll en pasos para que el probe vea varios eventos
    for (const f of [1.15, 0.6, -0.05]) {
      const y = await p.evaluate(([f]) => { const s = document.querySelector('#servicios'); return s.getBoundingClientRect().bottom + scrollY - innerHeight * f }, [f])
      const cur = await p.evaluate(() => scrollY); const steps = 8
      for (let i = 1; i <= steps; i++) { await p.evaluate((v) => scrollTo(0, v), cur + (y - cur) * i / steps); await p.waitForTimeout(60) }
      await p.waitForTimeout(300)
      out.push(await p.evaluate((f) => { const s = document.querySelector('#servicios'); return { f, filter: getComputedStyle(s.firstElementChild).filter, transform: getComputedStyle(s.firstElementChild).transform.replace(/matrix\(([\d.]+),.*/, 's=$1'), veil: getComputedStyle(s, '::before').opacity, '--blur-p': s.style.getPropertyValue('--blur-p') || '-' } }, f))
    }
    const flag = await p.evaluate(() => document.documentElement.dataset.stackJs ?? 'no')
    console.log(`${name} ${b.version()} | ${mname} | data-stack-js=${flag} | errores=${errs.length}`); out.forEach((o) => console.log('   ', JSON.stringify(o)))
    await b.close()
  }
}
