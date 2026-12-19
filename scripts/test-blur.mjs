/* Mide getComputedStyle().filter del contenido tapado en cada costura, en 4 posiciones de scroll, nativo y con el respaldo forzado. Instalar aparte: npm i playwright. Uso: npm run preview y node scripts/test-blur.mjs */
import { chromium, webkit, devices } from 'playwright'
const url = 'http://localhost:4173/'
const seams = [ // [nombre, elemento que marca el pie, elementos a leer]
  ['hero+franja', '.mq', ['.hero-in', '.mq-in']], ['situaciones', '#situaciones', ['#situaciones > :first-child']], ['metodo', '#metodo', ['#metodo > :first-child']],
  ['servicios', '#servicios', ['#servicios > :first-child']], ['proyectos', '#proyectos', ['#proyectos > :first-child']], ['sobre-mi', '#sobre-mi', ['#sobre-mi > :first-child']], ['preguntas', '#preguntas', ['#preguntas > :first-child']] ]
const modes = { nativo: null, fallback: () => { const o = CSS.supports.bind(CSS); CSS.supports = (...a) => (String(a[0]).includes('animation-timeline') ? false : o(...a)) } }
const fr = [1.15, 0.5, 0.2, -0.05]
const shortF = (f) => f.replace(/blur\(([\d.]+)px\)/, (m, n) => `blur(${(+n).toFixed(2)}px)`)
for (const [name, eng, dev, launch] of [['WebKit', webkit, devices['iPhone 13'], {}], ['Chromium', chromium, devices['Pixel 7'], {}]]) {
  for (const [mname, init] of Object.entries(modes)) {
    const b = await eng.launch(launch); const ctx = await b.newContext({ ...dev, viewport: { width: 390, height: 844 } }); const p = await ctx.newPage()
    if (init) await p.addInitScript(init)
    await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(800)
    console.log(`\n== ${name} ${b.version()} | ${mname}`)
    for (const [sn, foot, targets] of seams) {
      const row = []
      for (const f of fr) {
        const y = await p.evaluate(([s, f]) => document.querySelector(s).getBoundingClientRect().bottom + scrollY - innerHeight * f, [foot, f])
        const cur = await p.evaluate(() => scrollY)
        for (let i = 1; i <= 8; i++) { await p.evaluate((v) => scrollTo(0, v), cur + (y - cur) * i / 8); await p.waitForTimeout(50) }
        await p.waitForTimeout(250)
        row.push(shortF((await p.evaluate((t) => t.map((s) => getComputedStyle(document.querySelector(s)).filter).join(' | '), targets))))
        if (f === 0.2 && mname === 'nativo') await p.screenshot({ path: `./${name}-${sn}.png` })
      }
      console.log(sn.padEnd(12), row.join('  →  '))
    }
    await b.close()
  }
}
