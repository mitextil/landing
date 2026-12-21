// Que cada demo llegue al final (su último aviso) sin errores: node scripts/demos.mjs
import { createRequire } from 'node:module'
import { servir } from './servidor.mjs'
const BASE = await servir()
const { chromium } = createRequire('C:/proyectos/agendajuridica/package.json')('playwright')
const FIN = { pedido: 'Pedido de Moda Sur anotado', contar: 'Buzo canguro: hay 25', taller: 'Lista · Moda Sur pasó a Entregar', cobrar: 'Entró $195.000 de Moda Sur' }
const b = await chromium.launch({ channel: 'chrome' })
for (const [w, h] of [[360, 800], [1366, 720]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } })
  const errores = []; p.on('pageerror', e => errores.push(e.message)); p.on('console', m => m.type() === 'error' && errores.push(m.text()))
  await p.goto(BASE + '/index.html'); await p.waitForTimeout(800)
  await p.evaluate(() => document.getElementById('como').scrollIntoView()); await p.waitForTimeout(700)
  for (const [k, txt] of Object.entries(FIN)) {
    // tocar sin que Playwright mueva la página (con el scroll de tramo en tramo, se iba a la sección siguiente)
    await p.evaluate(k => document.querySelector(`.pe[data-demo="${k}"]`).click(), k)
    const t0 = Date.now(); let ok = false
    while (Date.now() - t0 < 40000) { if (await p.locator(`#cel-${k} .aviso.on`).filter({ hasText: txt }).count()) { ok = true; break } await p.waitForTimeout(250) }
    await p.screenshot({ path: `shots/demo-${k}-${w}.png` })
    console.log(ok ? 'OK  ' : 'FALLA', w, k, ok ? `${((Date.now() - t0) / 1000).toFixed(1)} s` : '')
  }
  // la tienda corre sola mientras se ve
  await p.evaluate(() => document.getElementById('tienda').scrollIntoView())
  { const t0 = Date.now(); let ok = false
    while (Date.now() - t0 < 40000) { if (await p.locator('#cel-tienda .aviso.on').filter({ hasText: 'Te llegó un pedido de $156.000' }).count()) { ok = true; break } await p.waitForTimeout(250) }
    await p.screenshot({ path: `shots/demo-tienda-${w}.png` })
    console.log(ok ? 'OK  ' : 'FALLA', w, 'tienda', ok ? `${((Date.now() - t0) / 1000).toFixed(1)} s` : '') }
  await p.evaluate(() => document.getElementById('inicio').scrollIntoView()); await p.waitForTimeout(12000)
  console.log(errores.length ? 'FALLA errores ' + JSON.stringify(errores) : 'OK   sin errores ' + w)
  await p.close()
}
await b.close()
