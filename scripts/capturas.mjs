// Capturas de la landing en celular y compu: node scripts/capturas.mjs [ancho x alto ...]
// Usa el Playwright de agendajuridica. Guarda en shots/ y avisa si algo se sale de la pantalla o queda cortado.
import { createRequire } from 'node:module'
import { servir } from './servidor.mjs'
const BASE = await servir()
import { mkdirSync } from 'node:fs'
const { chromium } = createRequire('C:/proyectos/agendajuridica/package.json')('playwright')
const tam = (process.argv.slice(2).length ? process.argv.slice(2) : ['360x800', '320x600', '1366x720']).map(s => s.split('x').map(Number))
mkdirSync('shots', { recursive: true })
const b = await chromium.launch({ channel: 'chrome' })
for (const [w, h] of tam) {
  const p = await b.newPage({ viewport: { width: w, height: h } })
  const errores = []; p.on('pageerror', e => errores.push(e.message))
  await p.goto(BASE + '/index.html'); await p.waitForTimeout(1200)
  const ancho = await p.evaluate(() => document.documentElement.scrollWidth)
  if (ancho > w) console.log('FALLA', w, 'se sale de costado', ancho)
  for (const id of ['inicio', 'como', 'cuenta', 'precios', 'tienda', 'arrancar', 'fin']) {
    await p.evaluate(i => document.getElementById(i).scrollIntoView(), id); await p.waitForTimeout(id === 'como' || id === 'inicio' || id === 'tienda' ? 5200 : 1100)
    // Textos que no entran en su caja (se cortan o se salen).
    const cortados = await p.evaluate(() => [...document.querySelectorAll('h1 .ln,h2 .ln,.lead,.k,.pe,.fila b,.chip,.tab,.bt,.aviso,.cf b,.cf small,.tp b,.tp small,.plan li,.plan p,.pasos b,.pasos small,footer div,.hl,.opq,.lb,.big,.hs,.ab span,.ab b,.plan h3,.plan .pr,.globo b,.globo small')]
      .filter(e => e.offsetParent && (e.scrollWidth > e.clientWidth + 1 || e.getBoundingClientRect().left < -1 || e.getBoundingClientRect().right > innerWidth + 1)).map(e => e.textContent.trim().slice(0, 40)))
    if (cortados.length) console.log('FALLA', w, id, 'cortados', JSON.stringify(cortados))
    // Cada tramo entra entero en la pantalla (el scroll va de tramo en tramo).
    const alto = await p.evaluate(i => document.getElementById(i).offsetHeight, id)
    if (alto > h + 1) console.log('FALLA', w, id, 'no entra en la pantalla', alto, '>', h)
    await p.screenshot({ path: `shots/${id}-${w}.png` })
  }
  if (errores.length) console.log('FALLA', w, 'errores', errores)
  console.log('listo', w, h)
  await p.close()
}
await b.close()
