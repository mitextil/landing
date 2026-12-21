// Videos de "cómo se usa": node scripts/videos.mjs [pedido contar taller cobrar tienda]
// Graba video.html (la misma demo de la landing) a 1080×1920 y deja un MP4 por tarea en videos/.
// Captura con el screencast de Chrome (más nítido que el video de Playwright) y arma 30 cuadros por segundo con ffmpeg.
import { createRequire } from 'node:module'
import { spawn } from 'node:child_process'
import { mkdirSync, statSync } from 'node:fs'
import { servir } from './servidor.mjs'
const { chromium } = createRequire('C:/proyectos/agendajuridica/package.json')('playwright')
const TODAS = ['pedido', 'contar', 'taller', 'cobrar', 'tienda']
const NOMBRE = { pedido: '1-anotar-un-pedido', contar: '2-contar-el-stock', taller: '3-mandar-al-taller', cobrar: '4-cobrar', tienda: '5-tu-tienda' }
const elegidas = process.argv.slice(2).filter(k => TODAS.includes(k))
const BASE = await servir()
mkdirSync('videos', { recursive: true })
const b = await chromium.launch({ channel: 'chrome' })
for (const k of elegidas.length ? elegidas : TODAS) {
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } })
  const errores = []; p.on('pageerror', e => errores.push(e.message)); p.on('console', m => m.type() === 'error' && errores.push(m.text()))
  await p.goto(BASE + '/video.html#' + k)
  await p.waitForFunction(() => window.LISTO)
  await p.waitForTimeout(400)
  const cdp = await p.context().newCDPSession(p)
  const cuadros = []
  cdp.on('Page.screencastFrame', f => { cuadros.push({ t: f.metadata.timestamp, img: Buffer.from(f.data, 'base64') }); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}) })
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1080, maxHeight: 1920, everyNthFrame: 1 })
  await p.waitForTimeout(300)
  await p.evaluate(() => window.empezar())
  await p.waitForFunction(() => window.TERMINO, null, { timeout: 90000 })
  await cdp.send('Page.stopScreencast')
  await p.close()
  if (errores.length) console.log(k, 'ERRORES:', errores)
  // cuadros a 30 por segundo: en cada instante, el último que mandó Chrome (si no cambió nada, repite)
  const t0 = cuadros[0].t, fin = cuadros.at(-1).t - t0 + 0.4, fps = 30
  const sal = 'videos/' + NOMBRE[k] + '.mp4'
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    '-vf', 'scale=1080:1920,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-r', String(fps), '-movflags', '+faststart', sal], { stdio: ['pipe', 'inherit', 'inherit'] })
  let j = 0
  for (let n = 0; n * (1 / fps) <= fin; n++) {
    const t = t0 + n / fps
    while (j + 1 < cuadros.length && cuadros[j + 1].t <= t) j++
    if (!ff.stdin.write(cuadros[j].img)) await new Promise(ok => ff.stdin.once('drain', ok))
  }
  ff.stdin.end()
  const codigo = await new Promise(ok => ff.on('close', ok))
  console.log(k, codigo === 0 ? 'OK' : 'ffmpeg falló', sal, fin.toFixed(1) + ' s', cuadros.length + ' cuadros', codigo === 0 ? (statSync(sal).size / 1e6).toFixed(1) + ' MB' : '')
}
await b.close()
