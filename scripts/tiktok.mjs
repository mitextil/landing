// Videos de TikTok para vender (docs/TIKTOK.md de la app): node scripts/tiktok.mjs [plata cuaderno mensajes]
// Graba tiktok.html a 1080×1920 (mismo método que videos.mjs: screencast de Chrome + ffmpeg a 30 cuadros) y le
// pone música hecha acá (scripts/musica.mjs, estilo 'pulso'). Deja los MP4 en videos/tiktok/ (fuera de git).
import { createRequire } from 'node:module'
import { spawn } from 'node:child_process'
import { mkdirSync, statSync, writeFileSync, rmSync } from 'node:fs'
import { servir } from './servidor.mjs'
import { musica } from './musica.mjs'
const { chromium } = createRequire('C:/proyectos/agendajuridica/package.json')('playwright')
const TODOS = ['plata', 'cuaderno', 'mensajes']
const NOMBRE = { plata: '1-a-donde-se-fue-la-plata', cuaderno: '2-el-cuaderno-que-te-debe', mensajes: '3-87-mensajes-sin-leer' }
const elegidos = process.argv.slice(2).filter(k => TODOS.includes(k))
const BASE = await servir()
mkdirSync('videos/tiktok', { recursive: true })
const b = await chromium.launch({ channel: 'chrome' })
for (const k of elegidos.length ? elegidos : TODOS) {
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } })
  const errores = []; p.on('pageerror', e => errores.push(e.message)); p.on('console', m => m.type() === 'error' && errores.push(m.text()))
  await p.goto(BASE + '/tiktok.html#' + k)
  await p.waitForFunction(() => window.LISTO)
  await p.waitForTimeout(400)
  const cdp = await p.context().newCDPSession(p)
  const cuadros = []
  cdp.on('Page.screencastFrame', f => { cuadros.push({ t: f.metadata.timestamp, img: Buffer.from(f.data, 'base64') }); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}) })
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1080, maxHeight: 1920, everyNthFrame: 1 })
  await p.waitForTimeout(200)
  await p.evaluate(() => window.empezar())
  await p.waitForFunction(() => window.TERMINO, null, { timeout: 90000 })
  await cdp.send('Page.stopScreencast')
  await p.close()
  if (errores.length) console.log(k, 'ERRORES:', errores)
  const t0 = cuadros[0].t, fin = cuadros.at(-1).t - t0 + 0.3, fps = 30
  const sal = `videos/tiktok/${NOMBRE[k]}.mp4`, wav = `videos/tiktok/.${k}.wav`
  writeFileSync(wav, musica(fin, 'pulso'))
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    '-i', wav, '-map', '0:v', '-map', '1:a', '-c:a', 'aac', '-b:a', '160k', '-filter:a', 'volume=0.85', '-shortest',
    '-vf', 'scale=1080:1920,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-r', String(fps), '-movflags', '+faststart', sal], { stdio: ['pipe', 'inherit', 'inherit'] })
  let j = 0
  for (let n = 0; n * (1 / fps) <= fin; n++) {
    const t = t0 + n / fps
    while (j + 1 < cuadros.length && cuadros[j + 1].t <= t) j++
    if (!ff.stdin.write(cuadros[j].img)) await new Promise(ok => ff.stdin.once('drain', ok))
  }
  ff.stdin.end()
  const codigo = await new Promise(ok => ff.on('close', ok))
  rmSync(wav, { force: true })
  console.log(k, codigo === 0 ? 'OK' : 'ffmpeg falló', sal, fin.toFixed(1) + ' s', cuadros.length + ' cuadros', codigo === 0 ? (statSync(sal).size / 1e6).toFixed(1) + ' MB' : '')
}
await b.close()
