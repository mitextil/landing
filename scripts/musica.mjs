// Música de fondo para los videos, hecha acá (sin derechos de nadie): node scripts/musica.mjs <segundos> <salida.wav> [estilo]
// Estilos: 'alegre' (cómo se usa: Do–Sol–Lam–Fa, 100 bpm) y 'pulso' (TikTok: Lam–Fa–Do–Sol, 112 bpm, más batería).
// Acordes con pad suave, arpegio de cuerda pulsada (Karplus-Strong), bajo, bombo y platillo. Entra y sale con fundido.
import { writeFileSync } from 'node:fs'

export function musica(segundos, estilo = 'alegre') {
  const SR = 44100, N = Math.ceil(segundos * SR)
  const L = new Float32Array(N), R = new Float32Array(N)
  const E = estilo === 'pulso'
    ? { bpm: 112, acordes: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], bat: 1 }
    : { bpm: 100, acordes: [[48, 52, 55], [55, 59, 62], [57, 60, 64], [53, 57, 60]], bat: 0.55 }
  const beat = 60 / E.bpm, compas = beat * 4
  const hz = m => 440 * 2 ** ((m - 69) / 12)
  const sumar = (t0, muestras, gan = 1, pan = 0) => {
    const i0 = Math.round(t0 * SR), gl = gan * Math.cos((pan + 1) * Math.PI / 4), gr = gan * Math.sin((pan + 1) * Math.PI / 4)
    for (let i = 0; i < muestras.length && i0 + i < N; i++) { if (i0 + i < 0) continue; L[i0 + i] += muestras[i] * gl; R[i0 + i] += muestras[i] * gr }
  }
  let semilla = 7
  const azar = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647) * 2 - 1
  // cuerda pulsada
  const pulsar = (f, dur) => {
    const n = Math.floor(dur * SR), p = Math.max(2, Math.round(SR / f)), buf = Float32Array.from({ length: p }, azar), out = new Float32Array(n)
    for (let i = 0; i < n; i++) { const j = i % p, k = (i + 1) % p; out[i] = buf[j]; buf[j] = 0.996 * 0.5 * (buf[j] + buf[k]) }
    return out
  }
  const pad = (fs, dur) => {
    const n = Math.floor(dur * SR), out = new Float32Array(n)
    for (let i = 0; i < n; i++) {
      const t = i / SR, env = Math.min(1, t / 0.5) * Math.min(1, (dur - t) / 0.6)
      let v = 0; for (const f of fs) v += Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(2 * Math.PI * f * 2.003 * t)
      out[i] = v * env / fs.length
    }
    return out
  }
  const bajo = (f, dur) => Float32Array.from({ length: Math.floor(dur * SR) }, (_, i) => { const t = i / SR; return (Math.sin(2 * Math.PI * f * t) + 0.25 * Math.sin(4 * Math.PI * f * t)) * Math.exp(-t * 3) * Math.min(1, t / 0.005) })
  const bombo = () => { let fase = 0; return Float32Array.from({ length: Math.floor(0.35 * SR) }, (_, i) => { const t = i / SR, f = 45 + 80 * Math.exp(-t * 30); fase += 2 * Math.PI * f / SR; return Math.sin(fase) * Math.exp(-t * 9) }) }
  const ruido = (dur, caida, brillo) => { let a = 0; return Float32Array.from({ length: Math.floor(dur * SR) }, (_, i) => { const x = azar(); const h = x - a; a = x * brillo + a * (1 - brillo); return h * Math.exp(-(i / SR) * caida) }) }
  const BOMBO = bombo()
  for (let c = 0; c * compas < segundos; c++) {
    const t0 = c * compas, ac = E.acordes[c % 4]
    sumar(t0, pad(ac.map(m => hz(m + 12)), compas + 0.3), 0.07)
    // arpegio en corcheas: subiendo y bajando por el acorde, dos octavas
    const notas = [...ac, ...ac.map(m => m + 12), ac[0] + 24, ...ac.map(m => m + 12).reverse()].slice(0, 8)
    notas.forEach((m, k) => sumar(t0 + k * beat / 2, pulsar(hz(m + 12), beat * 1.6), 0.16, k % 2 ? 0.35 : -0.35))
    sumar(t0, bajo(hz(ac[0] - 12), beat * 1.8), 0.3); sumar(t0 + beat * 2.5, bajo(hz(ac[0] - 12), beat), 0.22); sumar(t0 + beat * 3, bajo(hz(ac[2] - 24), beat), 0.18)
    for (let b = 0; b < 4; b++) {
      if (b % 2 === 0 || E.bat > 0.8) sumar(t0 + b * beat, BOMBO, 0.42 * E.bat * (b % 2 ? 0.7 : 1))
      if (b % 2 === 1) sumar(t0 + b * beat, ruido(0.18, 22, 0.35), 0.10 * E.bat)
      for (const m of [0, 0.5]) sumar(t0 + (b + m) * beat, ruido(0.05, 70, 0.9), (m ? 0.028 : 0.018) * E.bat, 0.2)
    }
  }
  // fundidos, saturación suave y volumen
  let pico = 0
  for (let i = 0; i < N; i++) {
    const t = i / SR, g = Math.min(1, t / 0.4) * Math.min(1, (segundos - t) / 1.6)
    L[i] = Math.tanh(L[i] * 1.2) * g; R[i] = Math.tanh(R[i] * 1.2) * g
    pico = Math.max(pico, Math.abs(L[i]), Math.abs(R[i]))
  }
  const k = 0.85 / (pico || 1)
  const wav = Buffer.alloc(44 + N * 4)
  wav.write('RIFF', 0); wav.writeUInt32LE(36 + N * 4, 4); wav.write('WAVEfmt ', 8); wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(2, 22)
  wav.writeUInt32LE(SR, 24); wav.writeUInt32LE(SR * 4, 28); wav.writeUInt16LE(4, 32); wav.writeUInt16LE(16, 34); wav.write('data', 36); wav.writeUInt32LE(N * 4, 40)
  for (let i = 0; i < N; i++) { wav.writeInt16LE(Math.round(L[i] * k * 32767), 44 + i * 4); wav.writeInt16LE(Math.round(R[i] * k * 32767), 46 + i * 4) }
  return wav
}

if (process.argv[1]?.endsWith('musica.mjs')) {
  const [seg, sal, estilo] = process.argv.slice(2)
  writeFileSync(sal || 'musica.wav', musica(Number(seg) || 20, estilo))
  console.log('ok', sal)
}
