// La calculadora: arranca en ≈ $598.000 y 28 h; tocar opciones cambia el número; el de Precios es el mismo.
// Uso: node scripts/calculadora.mjs
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
const { chromium } = createRequire('C:/proyectos/agendajuridica/package.json')('playwright')
const b = await chromium.launch({ channel: 'chrome' }); let mal = 0
for (const [w, h] of [[360, 800], [1366, 720]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } }); const err = []; p.on('pageerror', e => err.push(e.message))
  await p.goto(pathToFileURL(process.cwd() + '/index.html').href)
  await p.evaluate(() => document.getElementById('cuenta').scrollIntoView()); await p.waitForTimeout(1400)
  const leer = () => p.evaluate(() => ['plata', 'horas', 'ancV'].map(k => document.querySelector(`[data-k="${k}"]`).textContent))
  const a = await leer()
  await p.click('[data-q=ped] .opq >> nth=3'); await p.click('[data-q=val] .opq >> nth=3'); await p.click('[data-q=per] .opq >> nth=3'); await p.waitForTimeout(900)
  const z = await leer()
  await p.click('[data-q=ped] .opq >> nth=0'); await p.click('[data-q=val] .opq >> nth=0'); await p.click('[data-q=per] .opq >> nth=0'); await p.waitForTimeout(900)
  const m = await leer()
  const num = t => +t.replace(/\D/g, '')
  const ok = a[0] === '$598.000' && a[1] === '28 h' && num(z[0]) > num(a[0]) && num(m[0]) < num(a[0]) && num(m[0]) > 69000 && z[0] === z[2] && m[0] === m[2] && !err.length
  if (!ok) mal++
  console.log(w, ok ? 'ok' : 'FALLA', 'inicio', a.join(' '), '· lo más', z.join(' '), '· lo menos', m.join(' '), err.join(' | '))
  await p.close()
}
await b.close(); process.exit(mal ? 1 : 0)
