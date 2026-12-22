// Landing de miTextil (mitextil.com). Se edita ESTE archivo y se corre `node build.mjs`:
// escribe index.html (no editarlo a mano). Mismo método que agendajuridica.com: el celular
// con la app de verdad (los mismos colores por sección) y un dedo que la usa, paso a paso.
import { writeFileSync, existsSync, copyFileSync, mkdirSync } from 'node:fs'

const APP = 'https://app.mitextil.com'
const WHATSAPP = '1150945709' // el mismo número de contacto que agendajuridica.com
const WA = (t) => `https://wa.me/549${WHATSAPP}?text=${encodeURIComponent(t)}`
const AFUERA = 'target="_blank" rel="noopener"'

// ── Íconos (Tabler, trazo) ──
const P = {
  home: ['M5 12l-2 0l9 -9l9 9l-2 0', 'M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7', 'M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6'],
  ventas: ['M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2', 'M9 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z', 'M9 12h.01', 'M13 12h2', 'M9 16h.01', 'M13 16h2'],
  mas: ['M12 5l0 14', 'M5 12l14 0'],
  caja: ['M9 9h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2z', 'M12 14a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M17 9v-2a2 2 0 0 0 -2 -2h-10a2 2 0 0 0 -2 2v6a2 2 0 0 0 2 2h2'],
  grilla: ['M5 4h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1z', 'M15 4h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1z', 'M5 14h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1z', 'M15 14h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1z'],
  check: ['M5 12l5 5l10 -10'],
  maquina: ['M3 20h18', 'M5 20v-2a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v2', 'M17 17v-10a2 2 0 0 0 -2 -2h-9a2 2 0 0 0 -2 2v2.5a1.5 1.5 0 0 0 1.5 1.5h7.5v6', 'M6 11v4', 'M8 7h4', 'M18 9.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0'],
  contar: ['M11 6h9', 'M11 12h9', 'M12 18h8', 'M4 16a2 2 0 1 1 4 0c0 .591 -.5 1 -1 1.5l-3 2.5h4', 'M6 10v-6l-2 2'],
  camion: ['M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M5 17h-2v-11a1 1 0 0 1 1 -1h9v12m-4 0h6m4 0h2v-6h-8m0 -5h5l3 5'],
  caja2: ['M12 3l8 4.5v9l-8 4.5l-8 -4.5v-9l8 -4.5', 'M12 12l8 -4.5', 'M12 12v9', 'M12 12l-8 -4.5'],
  alerta: ['M12 9v4', 'M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z', 'M12 16h.01'],
  wa: ['M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9', 'M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1'],
  x: ['M18 6l-12 12', 'M6 6l12 12'],
  flecha: ['M5 12l14 0', 'M13 18l6 -6', 'M13 6l6 6'],
  entro: ['M17 7l-10 10', 'M16 17h-9v-9'],
  salio: ['M7 7l10 10', 'M17 8v9h-9'],
  buscar: ['M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0', 'M21 21l-6 -6'],
  lapiz: ['M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4', 'M13.5 6.5l4 4'],
  usuarios: ['M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0', 'M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2', 'M16 3.13a4 4 0 0 1 0 7.75', 'M21 21v-2a4 4 0 0 0 -3 -3.85'],
  tienda: ['M3 21l18 0', 'M3 7v1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1h-18l2 -4h14l2 4', 'M5 21l0 -10.15', 'M19 21l0 -10.15', 'M9 21v-4a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v4'],
  bolsa: ['M6.331 8h11.339a2 2 0 0 1 1.977 2.304l-1.255 8.152a3 3 0 0 1 -2.966 2.544h-6.852a3 3 0 0 1 -2.965 -2.544l-1.255 -8.152a2 2 0 0 1 1.977 -2.304z', 'M9 11v-5a3 3 0 0 1 6 0v5'],
  google: [],
}
const ic = (n, c = 'ic') => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n].map(d => `<path d="${d}"/>`).join('')}</svg>`
// La prenda dibujada como en la app (src/components/base.jsx, FORMAS): buzo con capucha, pantalón o remera,
// pintada de su color. Si cambia una forma allá, se copia acá.
const FORMAS = {
  remera: { cuerpo: ['M8 3 L4 5.5 L2 9.5 L5 11 L6 9.8 V21 H18 V9.8 L19 11 L22 9.5 L20 5.5 L16 3 C15.3 4.6 13.8 5.5 12 5.5 C10.2 5.5 8.7 4.6 8 3 Z'], detalle: [] },
  buzo: {
    cuerpo: ['M9 5.5 L5 7 L3 11 L2.5 19.5 H5 L6 12.5 V21.5 H18 V12.5 L19 19.5 H21.5 L21 11 L19 7 L15 5.5 Z',
      'M8.5 7 C8 4 9.6 2 12 2 C14.4 2 16 4 15.5 7 C14.5 8.4 13.3 9 12 9 C10.7 9 9.5 8.4 8.5 7 Z'],
    detalle: ['M10 6.4 C10.5 7.3 11.2 7.7 12 7.7 C12.8 7.7 13.5 7.3 14 6.4', 'M8.5 15.5 H15.5 L16.5 19 H7.5 Z', 'M6 20 H18', 'M10.6 9 V11.5', 'M13.4 9 V11.5'],
  },
  pantalon: {
    cuerpo: ['M6 2.5 H18 L19 20 L18.6 21.5 H13.4 L13 20 L12 9.5 L11 20 L10.6 21.5 H5.4 L5 20 Z'],
    detalle: ['M6 5 H18', 'M5.2 19.6 H10.8', 'M13.2 19.6 H18.8', 'M11 5 L10.6 7.4', 'M13 5 L13.4 7.4'],
  },
}
const remera = (color, talle = '', forma = 'remera') => { const fm = FORMAS[forma], claro = color === BLANCO
  return `<span class="prenda"><svg viewBox="0 0 24 24" aria-hidden="true" fill="${color}" stroke-linejoin="round" stroke-linecap="round">${fm.cuerpo.map(d => `<path d="${d}" stroke="${claro ? 'rgba(28,28,30,.4)' : 'rgba(0,0,0,.18)'}" stroke-width="1"/>`).join('')}${fm.detalle.map(d => `<path d="${d}" fill="none" stroke="${claro ? 'rgba(28,28,30,.35)' : 'rgba(255,255,255,.38)'}" stroke-width="1"/>`).join('')}</svg>${talle ? `<em>${talle}</em>` : ''}</span>` }
const NEGRO = '#22242b', AZUL = '#2f5fb3', BLANCO = '#f4f2ec', BORDO = '#7d2331'

// Logos oficiales: el de Google en lo que dice "con Google", el de WhatsApp en "Hablar por WhatsApp".
const GOOGLE = '<svg class="logo-g" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>'
const WHATS = '<svg class="logo-w" viewBox="0 0 24 24" aria-hidden="true"><path fill="#25D366" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>'

// ── Calculadora: lo que pierde por mes a una fábrica sin orden. Tres preguntas de un toque.
// Supuestos prudentes (el resultado lleva ≈): se pierde el PERDIDA de lo que vende (cobros que se olvidan y ventas
// que se caen por no saber qué hay), cada persona pierde MIN_PERSONA min por día buscando en WhatsApp y el cuaderno,
// y cada pedido MIN_PEDIDO min (anotarlo, buscarlo, armar la cuenta). La hora vale HORA. Por defecto ≈ $590.000 y 28 h.
const PRECIO = 69000 // igual que src/lib/plan.js de la app
const PERDIDA = 0.02, MIN_PERSONA = 15, MIN_PEDIDO = 8, HORA = 6000
const PREG = [
  { k: 'ped', t: 'Pedidos por semana', i: 'ventas', c: 'ventas', ops: [['Hasta 10', 6], ['10 a 30', 20], ['30 a 60', 45], ['Más de 60', 70]], d: 1 },
  { k: 'val', t: 'Lo que vale un pedido', i: 'caja', c: 'caja', ops: [['$100 mil', 100000], ['$250 mil', 250000], ['$500 mil', 500000], ['$1 millón', 1000000]], d: 1 },
  { k: 'per', t: 'Personas en la fábrica', i: 'usuarios', c: 'clientes', ops: [['Solo yo', 1], ['2 a 5', 3], ['6 a 10', 8], ['Más de 10', 12]], d: 1 },
]

// ── Pantallas de la app (a 300 px de ancho) ──
const cab = (titulo, { num, accion, marca } = {}) => `<div class="cab"><b>${titulo}</b>${num != null ? `<span class="cnt">${num}</span>` : ''}<span class="sp"></span>${accion || ''}<i class="av">SR</i>${marca ? `<span class="agua">${ic(marca)}</span>` : ''}</div>`
const tabs = (lista) => `<div class="tabs">${lista.map(([t, n, on, c]) => `<span class="tab${on ? ' on' : ''}" style="--c:var(--${c})">${t}${n != null ? ` <em>${n}</em>` : ''}</span>`).join('')}</div>`
const fila = ({ cls = '', franja, nombre, sub, chip, chipT = 'rojo', cuando = '', cuandoT = 'rojo', accion, accionT = '', icono = 'check', izq = '' }) => `
<div class="fila ${cls}" style="--f:var(--${franja})">${izq}<div class="fi"><b>${nombre}</b>${sub ? `<small>${sub}</small>` : ''}${chip ? `<span class="lin"><em class="chip ${chipT}">${chip}</em>${cuando ? `<small class="${cuandoT}">${cuando}</small>` : ''}</span>` : ''}</div>${accion ? `<span class="acc ${accionT}"><i class="red">${ic(icono)}</i><small>${accion}</small></span>` : ''}</div>`
const barra = () => `<nav class="barra">
  <span class="bi b-hoy">${ic('home')}<small>Hoy</small></span>
  <span class="bi b-ventas">${ic('ventas')}<small>Ventas</small><i class="bdg">9+</i></span>
  <span class="bi b-mas"><i class="masb">${ic('mas')}</i></span>
  <span class="bi b-stock">${ic('caja2')}<small>Stock</small><i class="bdg">3</i></span>
  <span class="bi b-masmenu">${ic('grilla')}<small>Más</small></span>
</nav>`

const V = {
  hoy: () => `<div class="vista" data-v="hoy" data-m="hoy">
    ${cab('¡Hola, Sandra!')}
    <div class="plata"><div><small>Te quedó en diciembre</small><b class="verdeb">$405.500</b></div><div class="pl"><em class="e">${ic('entro')}Entró $1.848.500</em><em class="s">${ic('salio')}Salió $1.443.000</em></div></div>
    <div class="hoja">
      <div class="cifras">
        <span class="cf cf-fab" style="--c:var(--taller)"><i>${ic('maquina')}</i><b>3</b><small>Para fabricar</small></span>
        <span class="cf cf-ent" style="--c:var(--ventas)"><i>${ic('camion')}</i><b>2</b><small>Para entregar</small></span>
        <span class="cf" style="--c:var(--clientes)"><i>${ic('caja')}</i><b>$420.000</b><small>Te deben</small></span>
        <span class="cf" style="--c:var(--stock)"><i>${ic('caja2')}</i><b>2</b><small>Para reponer</small></span>
      </div>
      <p class="tit">Para hoy <em>3</em></p>
      ${fila({ franja: 'ventas', nombre: 'Textiles del Once', chip: 'Entregar', chipT: 'rosa', cuando: 'Flores · hoy', accion: '', icono: 'flecha' })}
      ${fila({ franja: 'taller', nombre: 'Mayorista El Abasto', chip: 'Fabricar', chipT: 'ambar', cuando: 'mañana', cuandoT: 'ambart' })}
    </div></div>`,
  ventas: (conNuevo) => `<div class="vista" data-v="ventas" data-m="ventas">
    ${cab('Ventas', { num: 13, marca: 'ventas' })}
    ${tabs([['Fabricar', 3, 1, 'taller'], ['Entregar', 2, 0, 'verde'], ['Escribirles', 5, 0, 'clientes']])}
    <div class="hoja">
      ${conNuevo ? fila({ cls: 'nuevo oculto', franja: 'ventas', nombre: 'Moda Sur', sub: '10 u. · Buzo canguro Negro', chip: 'Falta $195.000', cuando: 'nuevo', cuandoT: 'suave', accion: 'Listo' }) : ''}
      ${fila({ cls: 'f-moda', franja: 'ventas', nombre: conNuevo ? 'Textiles del Once' : 'Moda Sur', sub: conNuevo ? '15 u. · Campera inflable' : '10 u. · Buzo canguro Negro', chip: conNuevo ? 'Falta $275.000' : 'Falta $195.000', cuando: 'hoy', accion: 'Listo' })}
      ${fila({ franja: 'sem-amar', nombre: 'Mayorista El Abasto', sub: '20 u. · Buzo medio cierre', chip: 'Falta $420.000', cuando: 'mar 22', cuandoT: 'suave', accion: 'Listo' })}
      ${fila({ franja: 'borde', nombre: 'Indumentaria Flores', sub: '12 u. · Remera oversize', chip: 'Pagado', chipT: 'verde', accion: 'Listo' })}
    </div></div>`,
  entregar: () => `<div class="vista" data-v="entregar" data-m="ventas">
    ${cab('Ventas', { num: 13, marca: 'ventas' })}
    ${tabs([['Fabricar', 3, 0, 'taller'], ['Entregar', 2, 1, 'verde'], ['Escribirles', 5, 0, 'clientes']])}
    <div class="hoja">
      ${fila({ cls: 'f-moda', franja: 'ventas', nombre: 'Moda Sur', sub: '10 u. · Buzo canguro Negro', chip: 'Debe $195.000', cuando: 'hoy', accion: 'Entregar', icono: 'camion', accionT: 'verdeacc' })}
      ${fila({ franja: 'borde', nombre: 'Local La Ganga', sub: '8 u. · Remera oversize', chip: 'Pagado', chipT: 'verde', accion: 'Entregar', icono: 'camion', accionT: 'verdeacc' })}
    </div></div>`,
  stock: () => `<div class="vista" data-v="stock" data-m="stock">
    ${cab('Stock', { accion: `<span class="hb">${ic('entro')}Entró</span>`, marca: 'caja2' })}
    ${tabs([['Qué hay', 8, 1, 'stock'], ['Prendas', 3, 0, 'stock'], ['Saldos', 0, 0, 'stock']])}
    <div class="hoja">
      <div class="busca"><span class="bx">${ic('buscar')}</span><span class="rep">${ic('alerta')}Para reponer 2</span></div>
      ${fila({ cls: 'f-buzo', franja: 'sem-rojo', izq: remera(NEGRO, 'M', 'buzo'), nombre: 'Buzo canguro friza', chip: 'Falta', cuando: 'Negro · M · Taller', cuandoT: 'suave', accion: '' }).replace('</div></div>', `</div><span class="num rojo"><b class="nb">0</b><small>quedan</small></span></div>`)}
      ${fila({ franja: 'sem-amar', izq: remera(AZUL, 'L', 'buzo'), nombre: 'Campera rompeviento', chip: 'Poco', chipT: 'ambar', cuando: 'Azul · L · Taller', cuandoT: 'suave' }).replace('</div></div>', `</div><span class="num"><b>3</b><small>quedan</small></span></div>`)}
      ${fila({ franja: 'borde', izq: remera(BLANCO, 'S'), nombre: 'Remera oversize', chip: 'Hay', chipT: 'verde', cuando: 'Blanco · S · Local', cuandoT: 'suave' }).replace('</div></div>', `</div><span class="num"><b>24</b><small>quedan</small></span></div>`)}
      <div class="atajos"><span class="at at-contar">${ic('contar')}Contar lo que hay</span><span class="at"><i>${ic('mas')}</i>Prenda nueva</span><span class="at"><i>${ic('caja2')}</i>Lugar nuevo</span></div>
    </div></div>`,
  taller: () => `<div class="vista" data-v="taller" data-m="taller">
    ${cab('Taller', { accion: `<span class="hb">${ic('mas')}Orden</span>`, marca: 'maquina' })}
    ${tabs([['En el taller', 3, 1, 'taller'], ['Listas', 1, 0, 'verde']])}
    <div class="hoja">
      ${fila({ cls: 'nuevo oculto', franja: 'taller', izq: `<span class="rosca">${ic('maquina')}</span>`, nombre: 'Moda Sur', sub: '10 · Buzo canguro friza', accion: 'Listo', accionT: 'verdeacc' })}
      ${fila({ franja: 'taller', izq: `<span class="rosca r1">${ic('maquina')}</span>`, nombre: 'Textiles del Once', sub: '50 · Campera inflable', accion: 'Listo', accionT: 'verdeacc' })}
      ${fila({ franja: 'taller', izq: `<span class="rosca">${ic('maquina')}</span>`, nombre: 'Para tener en stock', sub: '15 · Remera oversize', accion: 'Listo', accionT: 'verdeacc' })}
    </div></div>`,
  caja: () => `<div class="vista" data-v="caja" data-m="caja">
    ${cab('Caja', { marca: 'caja' })}
    ${tabs([['Hoy', null, 1, 'caja'], ['Semana', null, 0, 'caja'], ['Mes', null, 0, 'caja']])}
    <div class="hoja">
      <div class="saldo"><small>Entró hoy</small><b class="sb">$185.000</b><span class="bar"><i style="width:72%"></i></span><small class="suave">Salió $48.000 · Tela</small></div>
      ${fila({ cls: 'nuevo oculto', franja: 'caja', nombre: '+ $195.000', sub: 'Moda Sur · Efectivo' })}
      ${fila({ franja: 'caja', nombre: '+ $185.000', sub: 'Textiles del Once · Transferencia' })}
      ${fila({ franja: 'rojo', nombre: '− $48.000', sub: 'Tela · Proveedor' })}
    </div></div>`,
}

// La tienda: lo que ve el cliente cuando abre el link (src/pages/TiendaPublica.jsx de la app). El negocio es inventado.
const TIENDA = 'Sol Indumentaria'
const tarjeta = (cls, color, forma, nombre, talles, precio) => `<div class="tcard ${cls}"><span class="tfoto">${remera(color, '', forma)}</span><b>${nombre}</b><small>Talles ${talles}</small><strong>${precio}</strong></div>`
V.tienda = () => `<div class="vista vt" data-v="tienda" data-m="tienda">
    <div class="tcab"><i class="ini">S</i><b>${TIENDA}</b><span class="sp"></span><span class="bolsa">${ic('bolsa')}<em class="nbol oculto">8</em></span></div>
    <div class="tchips"><span class="on">Todo</span><span>Buzos</span><span>Remeras</span><span>Camperas</span><span>Joggings</span></div>
    <div class="tgrid">
      ${tarjeta('tc-buzo', NEGRO, 'buzo', 'Buzo canguro', 'S M L XL', '$19.500')}
      ${tarjeta('', AZUL, 'buzo', 'Campera rompeviento', 'M L XL', '$23.000')}
      ${tarjeta('', BLANCO, 'remera', 'Remera oversize', 'S M L XL', '$11.000')}
      ${tarjeta('', BORDO, 'pantalon', 'Jogging friza', 'S M L', '$15.500')}
    </div>
    <span class="verped oculto">${ic('bolsa')}Ver mi pedido · $156.000</span></div>`
V.wa = () => `<div class="vista vw" data-v="wa" data-m="wa">
    <div class="wcab"><i class="ini">S</i><span><b>${TIENDA}</b><small>en línea</small></span></div>
    <div class="wchat"><div class="msg oculto"><p>Hola! Te hago este pedido desde tu tienda:</p><p><b>Buzo canguro Negro 5M 3L</b></p><p>Total aprox.: $156.000</p><small>${'9:41'}</small></div></div></div>`

// Caja después de un gasto: a dónde fue la plata (src/pages/Caja.jsx, Resumen).
V.gasto = () => `<div class="vista" data-v="gasto" data-m="caja">
    ${cab('Caja', { marca: 'caja' })}
    ${tabs([['Resumen', null, 1, 'caja'], ['Movimientos', null, 0, 'caja'], ['En qué', null, 0, 'caja']])}
    <div class="hoja">
      <div class="saldo"><small>Te quedó en diciembre</small><b class="sb">$525.500</b><small class="suave">¿A dónde fue la plata?</small>
        <span class="barg"><i class="bg-tela" style="--w:30%;background:#2f6fae"></i><i style="--w:22%;background:#e07b39"></i><i style="--w:15%;background:#1aa39a"></i><i style="--w:33%;background:#1f7a45"></i></span>
        <span class="leyg"><em style="--c:#2f6fae">Tela <b class="tela-n">$560.000</b></em><em style="--c:#e07b39">Taller $310.000</em></span></div>
      ${fila({ cls: 'nuevo oculto', franja: 'rojo', nombre: '− $120.000', sub: 'Tela / materia prima · hoy' })}
      ${fila({ franja: 'rojo', nombre: '− $310.000', sub: 'Mano de obra · ayer' })}
      ${fila({ franja: 'caja', nombre: '+ $185.000', sub: 'Textiles del Once · ayer' })}
    </div></div>`

// Hojas que suben desde abajo, como en la app.
const H = {
  menu: () => `<div class="hj s-menu"><p class="ht">¿Qué hacés?</p><div class="ops">
    <span class="op op-ped" style="--c:var(--ventas)"><i>${ic('ventas')}</i>Pedido</span>
    <span class="op" style="--c:var(--caja)"><i>${ic('entro')}</i>Cobré</span>
    <span class="op op-gas" style="--c:var(--rojo)"><i>${ic('salio')}</i>Gasté</span></div></div>`,
  pedido: () => `<div class="hj s-ped"><p class="ht">Pedido nuevo<i class="cx">${ic('x')}</i></p>
    <small class="lb">¿Quién?</small><span class="campo f-cli" data-ph="Nombre del cliente"></span>
    <small class="lb">¿Qué lleva?</small>
    <div class="renglon oculto">${remera(NEGRO, 'M', 'buzo')}<b>Buzo canguro · Negro M</b><span class="cant"></span></div>
    <span class="mas-prenda">${ic('mas')}Prenda</span>
    <div class="total oculto"><small>Total</small><b>$195.000</b></div>
    <span class="bt guardar" style="--c:var(--ventas)">${ic('check')}Guardar</span></div>`,
  contar: () => `<div class="hj s-contar"><p class="ht">Contar lo que hay<i class="cx">${ic('x')}</i></p>
    <div class="c1"><small class="lb">¿Qué prenda contás?</small><div class="tiles">
      <span class="tl t-buzo">${remera(NEGRO, '', 'buzo')}<span><b>Buzo</b><small>Había 31</small></span></span>
      <span class="tl">${remera(AZUL, '', 'buzo')}<span><b>Campera</b><small>Había 36</small></span></span>
      <span class="tl">${remera(BLANCO)}<span><b>Remera</b><small>Había 20</small></span></span>
      <span class="tl nueva">${ic('mas')}Prenda nueva</span></div></div>
    <div class="c2"><div class="cp">${remera(NEGRO, '', 'buzo')}<span><b>Buzo canguro friza</b><small>Negro</small></span></div>
      <div class="talles"><span class="tc c-m"><small>M</small><b>0</b></span><span class="tc c-l"><small>L</small><b>4</b></span><span class="tc c-xl"><small>XL</small><b>2</b></span></div>
      <span class="bt guardar" style="--c:var(--stock)">${ic('check')}Guardar</span></div></div>`,
  ficha: (modo) => `<div class="hj s-ficha"><p class="ht">Moda Sur<i class="cx">${ic('x')}</i></p>
    <div class="tres"><span><small>Total</small><b>$195.000</b></span><span class="vd"><small>Cobrado</small><b>$0</b></span><span class="rj"><small>Debe</small><b>$195.000</b></span></div>
    <div class="renglon">${remera(NEGRO, '', 'buzo')}<b><em>10</em> Buzo canguro Negro</b><small>$195.000</small></div>
    ${modo === 'fabricar' ? `<span class="bt mandar" style="--c:var(--taller)">${ic('maquina')}Mandar al taller</span>` : ''}
    <div class="dos"><span class="bt cobrar" style="--c:var(--caja)">${ic('caja')}Cobrar</span><span class="bt claro">${ic('lapiz')}Editar</span></div></div>`,
  mandar: () => `<div class="hj s-mandar"><p class="ht">Mandar al taller<i class="cx">${ic('x')}</i></p>
    <div class="espara"><i>${ic('ventas')}</i><span><small>Es para</small><b>Moda Sur</b></span></div>
    <small class="lb">¿Qué y cuántas?</small>
    <div class="renglon">${remera(NEGRO, 'M', 'buzo')}<b>Buzo canguro · Negro M</b><span class="cant">10</span></div>
    <span class="bt mandar" style="--c:var(--taller)">${ic('maquina')}Mandar</span></div>`,
  prenda: () => `<div class="hj s-prenda"><p class="ht">Buzo canguro<i class="cx">${ic('x')}</i></p>
    <div class="pf">${remera(NEGRO, '', 'buzo')}<span><b>$19.500</b><small>Negro</small></span></div>
    <small class="lb">¿Cuántas de cada talle?</small>
    <div class="steps">${['S', 'M', 'L', 'XL'].map(t => `<span class="stp st-${t.toLowerCase()}"><small>${t}</small><i class="men">−</i><b>0</b><i class="mas">+</i></span>`).join('')}</div>
    <span class="bt agregar" style="--c:var(--tienda)">${ic('bolsa')}Agregar al pedido</span></div>`,
  carrito: () => `<div class="hj s-carrito"><p class="ht">Tu pedido<i class="cx">${ic('x')}</i></p>
    <div class="renglon">${remera(NEGRO, '', 'buzo')}<b>Buzo canguro Negro</b><small>5 M · 3 L</small></div>
    <div class="total"><small>Total aproximado</small><b>$156.000</b></div>
    <span class="bt wa" style="--c:#1fa855">${ic('wa')}Mandar por WhatsApp</span></div>`,
  cobrar: () => `<div class="hj s-cobrar"><p class="ht">Cobrar a Moda Sur<i class="cx">${ic('x')}</i></p>
    <small class="lb">¿Cuánto te dio?</small><div class="monto">$<b></b></div>
    <div class="formas"><span class="fo ef">Efectivo</span><span class="fo">Transferencia</span></div>
    <span class="bt guardar" style="--c:var(--caja)">${ic('check')}Guardar</span></div>`,
}

// Salió plata (src/components/CargarPlata.jsx): cuánto y en qué. Y Entregar (Pedidos.jsx): ¿te pagó?
H.gasto = () => `<div class="hj s-gasto"><p class="ht">Salió plata<i class="cx">${ic('x')}</i></p>
    <small class="lb">¿Cuánto?</small><div class="monto rojo">$<b></b></div>
    <small class="lb">¿En qué?</small>
    <div class="formas cuatro"><span class="fo fo-tela">Tela</span><span class="fo">Insumos</span><span class="fo">Mano de obra</span><span class="fo">Alquiler</span></div>
    <span class="bt guardar" style="--c:var(--rojo)">${ic('check')}Guardar</span></div>`
H.entregar = () => `<div class="hj s-entregar"><p class="ht">Entregar a Moda Sur<i class="cx">${ic('x')}</i></p>
    <div class="falta"><small>Falta cobrar</small><b>$195.000</b></div>
    <span class="bt pago" style="--c:var(--verde)">Me pagó $195.000</span>
    <span class="bt claro debe">Me queda debiendo</span></div>`

const celular = ({ id, vistas, hojas = [], f = '0.62', fd = '0.78', conBarra = true }) => `
<div class="celw" data-f="${f}" data-fd="${fd}"><div class="cel" id="${id}"><div class="pant" data-m="hoy">
  <div class="estado"><span class="hr">9:41</span><span class="se"><i></i><i></i><i></i><b></b></span></div><div class="isla"></div>
  ${vistas.join('')}
  ${conBarra ? barra() : ''}
  <div class="velo"></div>${hojas.join('')}
  <div class="aviso"></div><div class="foco"></div><div class="dedo"></div><div class="home"></div>
</div></div></div>`

// ── Las demos: qué se ve en el celular y los 3 pasos que lo cuentan ──
const DEMOS = [
  { k: 'pedido', t: 'Anotar un pedido', corto: 'Vender', c: 'ventas', icono: 'ventas',
    pasos: [['Tocás +', 'El botón rojo de abajo.'], ['Elegís quién y qué', 'El cliente y las prendas.'], ['Guardás', 'Queda en Ventas.']],
    cel: { vistas: [V.hoy(), V.ventas(true)], hojas: [H.menu(), H.pedido()] } },
  { k: 'contar', t: 'Contar el stock', corto: 'Contar', c: 'stock', icono: 'contar',
    pasos: [['Tocás Contar', 'En Stock, abajo.'], ['Elegís la prenda', 'Se ve dibujada.'], ['Escribís cuántas hay', 'Talle por talle.']],
    cel: { vistas: [V.stock()], hojas: [H.contar()] } },
  { k: 'taller', t: 'Mandar al taller', corto: 'Fabricar', c: 'taller', icono: 'maquina',
    pasos: [['Abrís el pedido', 'El que hay que fabricar.'], ['Tocás Mandar', 'Las prendas ya están puestas.'], ['Cuando vuelve, Listo', 'Pasa solo a Entregar.']],
    cel: { vistas: [V.ventas(false), V.taller()], hojas: [H.ficha('fabricar'), H.mandar()] } },
  { k: 'cobrar', t: 'Cobrar', corto: 'Cobrar', c: 'caja', icono: 'caja',
    pasos: [['Abrís el pedido', 'En Entregar.'], ['Ponés cuánto te dio', 'Efectivo o transferencia.'], ['Entra a la Caja', 'Y baja lo que te debe.']],
    cel: { vistas: [V.entregar(), V.caja()], hojas: [H.ficha('entregar'), H.cobrar()] } },
]

const CSS = `
@font-face{font-family:'DM Sans';font-style:normal;font-weight:100 1000;font-display:swap;src:url(fonts/dm-sans.woff2) format('woff2-variations'),url(fonts/dm-sans.woff2) format('woff2')}
/* VOICE  fabricante a fabricante, voseo, frases cortas, nada de jerga
   PICTURE el celular con la app real y un dedo que la usa; cada sección de la app con su color
   COLOUR el oscuro de la app (tinta azulada con la luz del logo) y el crema de la hoja; un color por módulo
   TYPE   DM Sans en todo (la de la app) */
:root{--tinta:#1b1d24;--suave:#5d5f68;--fondo:#f5f4f0;--borde:#e4e2dc;--papel:#fff;--crema:#f4f1ea;--marca:#dc3f4a;
--ventas:#c8333d;--stock:#2f6fae;--taller:#a86400;--caja:#1f7a45;--clientes:#6d4aa8;--verde:#1f7a45;--rojo:#c62828;
--sem-rojo:#d32f2f;--sem-amar:#e0a100;--tienda:#a52a74;--curva:cubic-bezier(.22,1,.36,1)}
*{box-sizing:border-box;min-width:0}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth;scroll-snap-type:y mandatory}
body{margin:0;background:var(--fondo);color:var(--tinta);font:16px/1.5 'DM Sans',system-ui,sans-serif;overflow-x:clip}
a{color:inherit}
.ic{width:20px;height:20px;flex:none}
:focus-visible{outline:3px solid #6fb6f7;outline-offset:2px}
.logo{font-weight:800;letter-spacing:-.02em;font-size:22px;text-decoration:none;color:var(--crema)}
.logo span{background:linear-gradient(90deg,#FF6B6B,#B58BEA 50%,#6FB6F7);-webkit-background-clip:text;background-clip:text;color:transparent}
.top{position:fixed;inset:0 0 auto;height:62px;z-index:50;display:flex;align-items:center;gap:22px;padding:0 max(16px,4vw);background:rgba(17,20,29,.82);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid rgba(255,255,255,.06)}
.top nav{display:none;gap:26px;margin-left:auto;font-weight:600;font-size:15px}
.top nav a{text-decoration:none;color:rgba(244,241,234,.7)}.top nav a:hover{color:#fff}
.top .cta{margin-left:auto}
.cta{position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:54px;padding:0 26px;border-radius:999px;background:var(--marca);color:#fff;font-weight:700;font-size:17px;text-decoration:none;white-space:nowrap;box-shadow:0 12px 28px -12px rgba(220,63,74,.8);transition:transform .2s}
.cta:hover{transform:translateY(-2px)}
.cta::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 38%,rgba(255,255,255,.35) 50%,transparent 62%);transform:translateX(-110%);animation:brillo 4.5s ease-in-out infinite}
@keyframes brillo{0%,60%{transform:translateX(-110%)}85%,100%{transform:translateX(110%)}}
.cta.chica{min-height:42px;padding:0 18px;font-size:15px}
.sec{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:54px;padding:0 22px;border-radius:999px;border:1px solid rgba(255,255,255,.18);color:var(--crema);font-weight:700;font-size:16px;text-decoration:none;white-space:nowrap}
.sl{--aire:clamp(22px,5.5vh,72px);position:relative;isolation:isolate;min-height:100vh;min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding:calc(62px + var(--aire)) 18px var(--aire);overflow:hidden;scroll-snap-align:start;scroll-snap-stop:always}
.osc{color:var(--crema);background:radial-gradient(120% 90% at 50% 0%,#262b3d 0%,#11141d 62%,#0a0c12 100%)}
.osc::before{content:"";position:absolute;inset:-20%;z-index:-1;background:radial-gradient(28% 24% at 22% 26%,rgba(255,107,107,.22),transparent 70%),radial-gradient(30% 26% at 80% 70%,rgba(66,165,245,.2),transparent 70%),radial-gradient(22% 20% at 60% 18%,rgba(181,139,234,.16),transparent 70%);animation:deriva 18s ease-in-out infinite alternate}
@keyframes deriva{to{transform:translate(4%,-3%) rotate(4deg) scale(1.06)}}
.in{width:100%;max-width:1140px;margin:0 auto;position:relative}
.in>*{max-width:100%}
h1,h2,h3{margin:0;text-wrap:balance;letter-spacing:-.025em}
h1{font-size:clamp(34px,9.4vw,64px);line-height:1.02;font-weight:800}
h2{font-size:clamp(30px,7.6vw,50px);line-height:1.05;font-weight:800}
h1 .ln,h2 .ln{display:block;white-space:nowrap}
.lead,.tp b,.tp small,.pasos b,.pasos small,.plan p,.plan li,.plan h3,footer div{white-space:nowrap}
.grad{background:linear-gradient(90deg,#FF8A80,#C3A2F2 50%,#6FB6F7);-webkit-background-clip:text;background-clip:text;color:transparent}
.tienda .lead{color:var(--suave);margin-left:auto;margin-right:auto}
.lead{margin:14px 0 0;font-size:clamp(17px,4.4vw,20px);color:rgba(244,241,234,.72);max-width:520px}
.k{display:block;font-size:12.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--suave);margin-bottom:10px}
.osc .k{color:#FF8A80}
.rv{opacity:0;transform:translateY(24px);transition:opacity .8s var(--curva),transform .8s var(--curva);transition-delay:var(--d,0s)}
.vis .rv{opacity:1;transform:none}
/* hero */
.hero{display:grid;gap:22px;justify-items:center;text-align:center}
.hero .ctas{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:20px}
.dsk{display:none!important}
@media (min-width:960px){.dsk{display:inline-flex!important}}
.hero{gap:18px}
.hero .lead{margin-left:auto;margin-right:auto}
/* el celular */
.celw{--s:.6;position:relative;width:calc(320px*var(--s));height:calc(650px*var(--s));flex:none}
.cel{position:absolute;left:0;top:0;width:320px;height:650px;transform:scale(var(--s));transform-origin:0 0;border-radius:54px;padding:10px;background:linear-gradient(145deg,#5a5d63 0%,#26272b 22%,#3a3c41 48%,#1b1c1f 74%,#4a4c51 100%);box-shadow:inset 0 0 0 1.5px #8b8e94,inset 0 0 0 3.5px #18191b,0 50px 90px -30px rgba(0,0,0,.65),0 20px 40px -14px rgba(0,0,0,.4)}
.pant{position:relative;text-align:left;height:630px;border-radius:45px;overflow:hidden;background:#11141d;font-family:'DM Sans',system-ui,sans-serif;color:var(--tinta);font-size:13px;line-height:1.3}
.pant::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(115deg,rgba(255,255,255,.1),transparent 30%);pointer-events:none;z-index:30}
.isla{position:absolute;left:50%;top:10px;width:92px;height:27px;margin-left:-46px;background:#050506;border-radius:99px;z-index:25}
.estado{position:absolute;inset:0 0 auto;height:44px;padding:15px 26px 0 32px;display:flex;justify-content:space-between;font-weight:700;font-size:14px;color:#fff;z-index:24}
.se{display:flex;align-items:flex-end;gap:2px;height:11px}.se i{width:3px;background:#fff;border-radius:1px}.se i:nth-child(1){height:5px}.se i:nth-child(2){height:7px}.se i:nth-child(3){height:10px}.se b{width:20px;height:10px;border:1.5px solid #fff;border-radius:3px;margin-left:5px;background:linear-gradient(90deg,#fff 70%,transparent 70%) content-box;padding:1px}
.home{position:absolute;left:50%;bottom:6px;width:110px;height:4px;margin-left:-55px;border-radius:3px;background:#fff;opacity:.8;z-index:26}
.vista{position:absolute;inset:0 0 70px;display:flex;flex-direction:column;opacity:0;transform:scale(.985);transition:opacity .5s,transform .5s var(--curva);--fa:#262b3d;--fb:#11141d;--mod:var(--marca);--modf:var(--fondo);background:radial-gradient(90% 40% at 30% 0%,var(--l1,rgba(255,107,107,.18)),transparent 70%),linear-gradient(180deg,var(--fa),var(--fb) 60%)}
.vista.on{opacity:1;transform:none}
.vista[data-m=ventas]{--fa:#8a2430;--fb:#4d1219;--mod:var(--ventas);--modf:#fbf0ef;--l1:rgba(255,138,128,.3)}
.vista[data-m=stock]{--fa:#22599a;--fb:#112f53;--mod:var(--stock);--modf:#edf3fa;--l1:rgba(108,184,247,.32)}
.vista[data-m=taller]{--fa:#8c5608;--fb:#4f3005;--mod:var(--taller);--modf:#fbf4e7;--l1:rgba(255,205,77,.34)}
.vista[data-m=caja]{--fa:#18693f;--fb:#0c3b24;--mod:var(--caja);--modf:#edf6f0;--l1:rgba(63,212,168,.32)}
.cab{position:relative;display:flex;align-items:center;gap:7px;padding:50px 14px 8px;color:#fff;overflow:hidden}
.cab b{font-size:22px;font-weight:800;letter-spacing:-.02em;white-space:nowrap}
.cab .cnt{font-size:12px;font-weight:700;padding:2px 8px;border-radius:99px;background:rgba(255,255,255,.14)}
.cab .sp{flex:1}
.av{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:12.5px;color:#fff;background:linear-gradient(135deg,#FF8A80,#B58BEA 55%,#6FB6F7);box-shadow:0 0 0 2px rgba(255,255,255,.25);flex:none}
.agua{position:absolute;left:44%;top:26px;color:rgba(255,255,255,.09);transform:rotate(-12deg);pointer-events:none}.agua .ic{width:100px;height:100px;stroke-width:1.6}
.hb{display:inline-flex;align-items:center;gap:5px;height:34px;padding:0 12px;border-radius:99px;background:var(--mod);color:#fff;font-weight:800;font-size:13.5px;box-shadow:0 6px 14px -6px rgba(0,0,0,.5)}.hb .ic{width:16px;height:16px}
.tabs{display:flex;gap:3px;margin:2px 12px 10px;padding:4px;border-radius:99px;background:rgba(255,255,255,.1)}
.tab{flex:1;text-align:center;padding:7px 4px;border-radius:99px;color:rgba(255,255,255,.78);font-weight:700;font-size:12.5px;white-space:nowrap}
.tab em{font-style:normal;font-size:11px;opacity:.75}
.tab.on{background:var(--c);color:#fff;box-shadow:0 4px 10px -4px rgba(0,0,0,.5)}
.hoja{flex:1;background:var(--modf);border-radius:24px 24px 0 0;padding:12px 12px 0;display:flex;flex-direction:column;gap:7px;overflow:hidden}
.fila{position:relative;display:flex;align-items:center;gap:9px;min-height:66px;padding:8px 9px 8px 14px;background:#fff;border-radius:15px;box-shadow:0 1px 2px rgba(0,0,0,.05),0 0 0 1px rgba(228,226,220,.7);overflow:hidden;transition:transform .5s var(--curva),opacity .5s,background .4s}
.fila::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--f)}
.fila .fi{flex:1;display:flex;flex-direction:column;gap:2px}
.fila b{font-size:14.5px;font-weight:800;white-space:nowrap;overflow:hidden}
.fila small{font-size:11.5px;color:var(--suave);white-space:nowrap}
.lin{display:flex;align-items:center;gap:6px}
.chip{font-style:normal;font-size:10.5px;font-weight:800;padding:2px 7px;border-radius:99px;white-space:nowrap}
.chip.rojo{background:#fdecea;color:#b3261e}.chip.rosa{background:#fdecec;color:var(--ventas)}.chip.ambar{background:#fff3dc;color:#7a5600}.chip.verde{background:#e6f4ec;color:#1d6b40}
small.rojo,.rojo{color:#b3261e!important}small.ambart{color:#7a5600!important}small.suave{color:var(--suave)}
.acc{display:flex;flex-direction:column;align-items:center;gap:2px;flex:none}
.acc .red{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--tinta);color:#fff;transition:transform .2s,background .3s}
.acc.verdeacc .red{background:var(--verde)}
.acc small{font-size:10px;font-weight:800;color:var(--tinta)}
.num{display:flex;flex-direction:column;align-items:flex-end;line-height:1}.num b{font-size:20px}.num small{font-size:10px}
.prenda{position:relative;width:36px;height:36px;border-radius:11px;background:var(--modf,#f5f4f0);display:grid;place-items:center;flex:none}
.prenda svg{width:27px;height:27px}
.prenda em{position:absolute;right:-3px;bottom:-3px;min-width:16px;height:16px;padding:0 3px;border-radius:5px;background:var(--tinta);color:#fff;font:800 9.5px/16px 'DM Sans',sans-serif;font-style:normal;text-align:center;box-shadow:0 0 0 2px #fff}
.rosca{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:#fff3dc;color:var(--taller);flex:none;position:relative}
.rosca .ic{width:20px;height:20px}
.rosca.r1::after{content:"";position:absolute;inset:3px;border-radius:50%;border:3.5px solid transparent;border-top-color:var(--taller);border-right-color:var(--taller);transform:rotate(20deg)}
.fila.lista .rosca{background:#e6f4ec;color:var(--verde)}
.fila.lista{background:#f2faf5}
.plata{margin:2px 12px 12px;padding:11px 12px;border-radius:18px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);display:flex;align-items:center;gap:8px;color:#fff}
.plata>div:first-child{flex:1}.plata small{font-size:11px;color:rgba(255,255,255,.65)}
.verdeb{display:block;font-size:25px;font-weight:800;color:#5ee0a0;letter-spacing:-.02em}
.pl{display:flex;flex-direction:column;gap:5px}.pl em{display:flex;align-items:center;gap:4px;font-style:normal;font-size:10.5px;font-weight:800;padding:4px 8px;border-radius:99px;white-space:nowrap}.pl .ic{width:12px;height:12px}
.pl .e{background:rgba(94,224,160,.16);color:#7ef0b6}.pl .s{background:rgba(255,138,128,.16);color:#ffab9f}
.cifras{display:grid;grid-template-columns:1fr 1fr;gap:7px}
.cf{display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:8px;align-items:center;padding:9px;border-radius:15px;background:color-mix(in srgb,var(--c) 9%,#fff);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--c) 28%,transparent);transition:transform .2s}
.cf i{grid-row:span 2;width:32px;height:32px;border-radius:10px;display:grid;place-items:center;background:var(--c);color:#fff}.cf i .ic{width:18px;height:18px}
.cf b{font-size:16px;font-weight:800;color:var(--c);line-height:1.05;white-space:nowrap}.cf small{font-size:11px;color:var(--tinta);white-space:nowrap}
.tit{margin:5px 2px 0;font-weight:800;font-size:14.5px}.tit em{font-style:normal;font-size:11px;padding:1px 7px;border-radius:99px;background:rgba(27,29,36,.07);color:var(--suave)}
.busca{display:flex;gap:6px}.bx{flex:1;height:36px;border-radius:13px;background:#fff;box-shadow:0 0 0 1px var(--borde);display:flex;align-items:center;padding:0 10px;color:var(--suave)}.bx .ic{width:17px;height:17px}
.rep{display:flex;align-items:center;gap:5px;height:36px;padding:0 10px;border-radius:13px;background:#fff5d6;color:#7a5600;font-weight:800;font-size:12px;white-space:nowrap}.rep .ic{width:15px;height:15px}
.atajos{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:auto;padding-bottom:8px}
.at.at-contar{grid-column:1/-1;height:44px;background:var(--stock);color:#fff;box-shadow:0 8px 18px -10px var(--stock);font-size:14px}.at.at-contar .ic{width:19px;height:19px}
.at{display:flex;align-items:center;justify-content:center;gap:6px;height:36px;border-radius:13px;background:#fff;box-shadow:0 0 0 1px var(--borde);font-weight:800;font-size:12px;white-space:nowrap;transition:transform .2s}
.at i{width:24px;height:24px;border-radius:8px;display:grid;place-items:center;background:var(--stock);color:#fff}.at i .ic{width:14px;height:14px}
.saldo{padding:12px 13px;border-radius:16px;background:#fff;box-shadow:0 0 0 1px var(--borde);display:flex;flex-direction:column;gap:3px}
.saldo small{font-size:11.5px;color:var(--suave)}.sb{font-size:26px;font-weight:800;color:var(--caja);letter-spacing:-.02em;line-height:1.1}
.saldo .bar{height:7px;border-radius:99px;background:#fdecea;overflow:hidden;margin:3px 0}.saldo .bar i{display:block;height:100%;background:var(--caja);border-radius:99px}
.barra{position:absolute;left:0;right:0;bottom:0;height:70px;padding:6px 8px 14px;display:flex;align-items:center;justify-content:space-around;background:#0a0c12;transition:background .5s;z-index:3}
.pant[data-m=ventas] .barra{background:#2c090e}.pant[data-m=stock] .barra{background:#0a1c33}.pant[data-m=taller] .barra{background:#2d1b03}.pant[data-m=caja] .barra{background:#062315}
.bi{position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;width:52px;padding:5px 0 3px;border-radius:14px;color:rgba(255,255,255,.7);transition:background .3s,color .3s}
.bi small{font-size:10px;font-weight:700}.bi .ic{width:21px;height:21px}
.bdg{position:absolute;top:-3px;left:30px;min-width:20px;height:16px;padding:0 4px;border-radius:9px;background:var(--marca);color:#fff;font:800 9px/16px 'DM Sans',sans-serif;font-style:normal;text-align:center}
.masb{width:46px;height:46px;border-radius:16px;display:grid;place-items:center;background:var(--marca);color:#fff;box-shadow:0 8px 18px -6px rgba(220,63,74,.8);transition:transform .2s}.masb .ic{width:24px;height:24px;stroke-width:2.6}
.pant[data-m=hoy] .b-hoy,.pant[data-m=ventas] .b-ventas,.pant[data-m=stock] .b-stock,.pant[data-m=caja] .b-masmenu,.pant[data-m=taller] .b-masmenu{background:rgba(255,255,255,.12);color:#fff}
.velo{position:absolute;inset:0;background:rgba(0,0,0,.5);opacity:0;transition:opacity .4s;z-index:10;pointer-events:none}.velo.on{opacity:1}
.hj{position:absolute;left:0;right:0;bottom:0;z-index:11;background:#fff;border-radius:26px 26px 0 0;padding:10px 16px 26px;display:flex;flex-direction:column;gap:8px;transform:translateY(105%);transition:transform .55s var(--curva)}
.hj::before{content:"";align-self:center;width:38px;height:4px;border-radius:3px;background:#dcd9d1;margin-bottom:2px}
.hj.on{transform:none}
.ht{margin:0;display:flex;align-items:center;justify-content:space-between;font-size:18px;font-weight:800;letter-spacing:-.01em}
.cx{width:34px;height:34px;border-radius:50%;background:#f0eee9;display:grid;place-items:center}.cx .ic{width:17px;height:17px}
.lb{font-size:12px;font-weight:700;color:var(--suave);margin-top:2px}
.ops{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:4px}
.op{display:flex;flex-direction:column;align-items:center;gap:7px;padding:14px 4px;border-radius:18px;background:color-mix(in srgb,var(--c) 10%,#fff);color:var(--c);font-weight:800;font-size:14px;transition:transform .2s}
.op i{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:var(--c);color:#fff}
.campo{display:flex;align-items:center;height:42px;padding:0 12px;border-radius:12px;box-shadow:0 0 0 1px var(--borde);font-size:15px;font-weight:700;transition:box-shadow .3s}
.campo:empty::before{content:attr(data-ph);color:#a3a29c;font-weight:500}
.campo.escribe,.cant.escribe,.tc.escribe,.monto.escribe{box-shadow:0 0 0 2px var(--mod,#2f6fae)}
.escribe::after{content:"";display:inline-block;width:2px;height:1.05em;margin-left:1px;background:currentColor;vertical-align:-2px;animation:titila .9s steps(1) infinite}
@keyframes titila{50%{opacity:0}}
.renglon{display:flex;align-items:center;gap:8px;padding:7px 8px;border-radius:13px;background:#f6f5f1;transition:opacity .4s,transform .4s var(--curva)}
.renglon b{flex:1;font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden}.renglon b em{font-style:normal;font-size:15px;margin-right:4px}
.renglon small{font-size:12px;color:var(--suave)}
.cant{min-width:52px;height:36px;border-radius:10px;background:#fff;box-shadow:0 0 0 1px var(--borde);display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:800}
.mas-prenda{align-self:flex-start;display:flex;align-items:center;gap:5px;font-weight:800;font-size:13.5px;color:var(--ventas);padding:4px 8px;border-radius:99px;transition:transform .2s}.mas-prenda .ic{width:16px;height:16px}
.total{display:flex;align-items:baseline;justify-content:space-between;padding:2px 4px;transition:opacity .4s}.total b{font-size:20px;font-weight:800}.total small{font-size:13px;color:var(--suave)}
.bt{display:flex;align-items:center;justify-content:center;gap:7px;height:48px;border-radius:16px;background:var(--c);color:#fff;font-weight:800;font-size:15.5px;transition:transform .2s,filter .2s;white-space:nowrap}
.bt .ic{width:19px;height:19px}.bt.claro{background:#fff;color:var(--tinta);box-shadow:0 0 0 1px var(--borde)}
.dos{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.tres{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.tres span{padding:8px 9px;border-radius:14px;background:#f5f4f0}.tres small{display:block;font-size:11px;color:var(--suave)}.tres b{font-size:14px;font-weight:800;white-space:nowrap}
.tres .vd{background:#e6f4ec}.tres .vd small,.tres .vd b{color:#1d6b40}.tres .rj{background:#fdecea}.tres .rj small,.tres .rj b{color:#b3261e}
.espara{display:flex;align-items:center;gap:10px;padding:9px 11px;border-radius:14px;background:#fbf0ef}.espara i{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:var(--ventas);color:#fff}.espara small{display:block;font-size:11px;color:var(--suave)}.espara b{font-size:15px}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:4px}
.tl{display:flex;align-items:center;gap:7px;height:58px;padding:0 8px;border-radius:15px;box-shadow:0 0 0 1px var(--borde);transition:transform .2s}
.tl b{display:block;font-size:13.5px}.tl small{font-size:11px;color:var(--suave)}
.tl .prenda{--modf:#edf3fa}
.tl.nueva{justify-content:center;gap:4px;box-shadow:none;border:2px dashed rgba(47,111,174,.4);color:var(--stock);font-weight:800;font-size:13px}.tl.nueva .ic{width:17px;height:17px}
.c2{display:none;flex-direction:column;gap:9px}.s-contar.paso2 .c1{display:none}.s-contar.paso2 .c2{display:flex}
.cp{display:flex;align-items:center;gap:9px}.cp b{display:block;font-size:15px}.cp small{font-size:12px;color:var(--suave);font-weight:700}.cp .prenda{--modf:#edf3fa}
.talles{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
.tc{display:flex;flex-direction:column;align-items:center;justify-content:center;height:68px;border-radius:16px;box-shadow:0 0 0 1px var(--borde);transition:box-shadow .3s,background .3s}
.tc small{font-size:12px;font-weight:800;color:var(--suave)}.tc b{font-size:24px;font-weight:800;line-height:1.1}
.tc.cambio{background:#e8f1fa;box-shadow:0 0 0 2px var(--stock)}
.monto{display:flex;align-items:baseline;justify-content:center;gap:2px;height:60px;border-radius:16px;background:#edf6f0;color:var(--caja);font-size:30px;font-weight:800;--mod:var(--caja)}
.monto b{font-weight:800}
.monto.rojo{background:#fdecea;color:var(--rojo);--mod:var(--rojo)}
.cuatro .fo{background:#f5f4f0;color:var(--tinta)}.cuatro .fo.on{background:var(--tinta);color:#fff}
.falta{padding:12px 16px;border-radius:16px;background:#fff1ef;color:#8a2f26}.falta small{display:block;font-size:12px}.falta b{font-size:30px;font-weight:800;letter-spacing:-.02em}
.fila.sale{animation:sale .7s var(--curva) forwards}@keyframes sale{to{opacity:0;transform:translateX(60%);height:0;margin:0;padding:0}}
.barg{display:flex;height:10px;border-radius:99px;overflow:hidden;gap:2px;margin:4px 0 2px}.barg i{width:var(--w);transition:width .9s var(--curva)}
.leyg{display:flex;gap:12px;font-size:11px;color:var(--suave)}.leyg em{font-style:normal;display:flex;align-items:center;gap:4px}.leyg em::before{content:'';width:8px;height:8px;border-radius:3px;background:var(--c)}.leyg b{color:var(--tinta)}
.formas{display:grid;grid-template-columns:1fr 1fr;gap:7px}.fo{display:grid;place-items:center;height:40px;border-radius:99px;background:#edf6f0;color:var(--caja);font-weight:800;font-size:13.5px;transition:background .3s,color .3s}.fo.on{background:var(--caja);color:#fff}
.aviso{position:absolute;left:12px;right:12px;bottom:80px;z-index:15;padding:13px 15px;border-radius:15px;background:var(--tinta);color:#fff;font-weight:700;font-size:13.5px;white-space:nowrap;box-shadow:0 14px 30px -10px rgba(0,0,0,.6);opacity:0;transform:translateY(14px);transition:opacity .35s,transform .45s var(--curva)}
.aviso.on{opacity:1;transform:none}
.oculto{display:none}
.entra{animation:entra .6s var(--curva)}
@keyframes entra{from{opacity:0;transform:translateY(-12px) scale(.97)}}
.apretado{transform:scale(.93)!important;filter:brightness(.95)}
.dedo{position:absolute;left:0;top:0;width:36px;height:36px;margin:-18px 0 0 -18px;border-radius:50%;background:rgba(255,255,255,.38);border:2.5px solid #fff;box-shadow:0 6px 18px rgba(0,0,0,.35),0 0 0 1px rgba(0,0,0,.12);z-index:28;opacity:0;transform:translate(150px,560px);transition:transform .75s var(--curva),opacity .3s;pointer-events:none}
.dedo::after{content:"";position:absolute;inset:-3px;border-radius:50%;border:3px solid rgba(255,255,255,.9);opacity:0}
.dedo.toca::after{animation:onda .5s ease-out}
/* la instrucción: el resto se difumina y queda nítido solo lo que se toca; el globo sale al lado, sin taparlo */
@property --fx{syntax:'<length>';inherits:false;initial-value:150px}
@property --fy{syntax:'<length>';inherits:false;initial-value:560px}
@property --fw{syntax:'<length>';inherits:false;initial-value:40px}
@property --fh{syntax:'<length>';inherits:false;initial-value:40px}
.foco{position:absolute;inset:0;z-index:22;pointer-events:none;background:rgba(8,10,16,.2);-webkit-backdrop-filter:blur(1.2px);backdrop-filter:blur(1.2px);opacity:0;
  -webkit-mask:radial-gradient(var(--fw) var(--fh) at var(--fx) var(--fy),transparent 88%,#000 100%);mask:radial-gradient(var(--fw) var(--fh) at var(--fx) var(--fy),transparent 88%,#000 100%);
  transition:opacity .35s,--fx .7s var(--curva),--fy .7s var(--curva),--fw .7s var(--curva),--fh .7s var(--curva)}
.foco.on{opacity:1}.foco.salta{transition:opacity .35s}
.globo{position:absolute;left:0;top:0;z-index:5;max-width:min(280px,calc(100vw - 16px));padding:7px 12px;border-radius:12px;background:#1b1e29;color:#fff;text-align:left;white-space:nowrap;box-shadow:0 0 0 1px rgba(255,255,255,.1),0 10px 22px -10px rgba(0,0,0,.45);opacity:0;scale:.92;pointer-events:none;transition:opacity .22s,scale .3s var(--curva)}
.globo.arriba{transform-origin:var(--ax,50%) 100%}.globo.abajo{transform-origin:var(--ax,50%) 0}
.globo.on{opacity:1;scale:1}
.globo b{display:block;font-size:13.5px;font-weight:700;line-height:1.25}
.globo::after{content:"";position:absolute;left:var(--ax,50%);width:10px;height:10px;margin-left:-5px;background:#1b1e29;border-radius:2px;transform:rotate(45deg)}
.globo.arriba::after{bottom:-5px}.globo.abajo::after{top:-5px}
@keyframes onda{from{opacity:1;transform:scale(.6)}to{opacity:0;transform:scale(2.1)}}
/* cómo se usa */
.como{background:color-mix(in srgb,var(--cc,var(--ventas)) 14%,#fff);transition:background-color .6s}
.como .in{display:grid;gap:14px;justify-items:center}
.como .cab2{text-align:center}
.pest{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;max-width:440px}
.pe{display:flex;align-items:center;gap:9px;height:50px;padding:0 12px;border:0;border-radius:16px;background:#fff;box-shadow:0 0 0 1px var(--borde);font:700 15px 'DM Sans',sans-serif;color:var(--tinta);cursor:pointer;text-align:left;white-space:nowrap;transition:background .3s,color .3s,box-shadow .3s,transform .2s}
.pe i{width:30px;height:30px;border-radius:10px;display:grid;place-items:center;background:color-mix(in srgb,var(--c) 12%,#fff);color:var(--c);flex:none;transition:background .3s,color .3s}.pe i .ic{width:17px;height:17px}
.pe:hover{transform:translateY(-1px)}
.pe.on{background:var(--c);color:#fff;box-shadow:0 12px 24px -12px var(--c)}.pe.on i{background:rgba(255,255,255,.2);color:#fff}
.escena{display:grid;justify-items:center}
.escena>.celw{grid-area:1/1;opacity:0;transform:translateY(8px);transition:opacity .22s,transform .22s;pointer-events:none}
.escena>.celw.on{opacity:1;transform:none;transition:opacity .35s .22s,transform .45s .22s var(--curva)}
.pasos{list-style:none;margin:0;padding:0;display:grid;gap:6px;width:100%;max-width:440px}
.pasos li{display:none;grid-template-columns:auto 1fr;gap:12px;align-items:center;padding:10px 14px;border-radius:16px;transition:background .4s,box-shadow .4s}
.pasos li.on{display:grid;background:#fff;box-shadow:0 0 0 1px var(--borde),0 10px 24px -16px rgba(0,0,0,.3)}
.pasos .n{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:15px;color:#fff;background:var(--c)}
.pasos b{display:block;font-size:17px;line-height:1.25}.pasos small{display:block;color:var(--suave);font-size:14.5px;line-height:1.35}
.pe .lg{display:none}
@media (min-width:520px){.pe .lg{display:inline}.pe .cr{display:none}}
.grupo-pasos{display:none}.grupo-pasos.on{display:grid}
/* en el celular la instrucción la lleva el globo; la lista queda solo en la compu (o si no hay movimiento) */
@media (max-width:959px) and (prefers-reduced-motion:no-preference){.grupo-pasos.on{display:none}}
/* tu tienda: el celular muestra lo que ve el cliente (sin la barra de la app) */
.tienda{background:color-mix(in srgb,var(--tienda) 11%,#fff)}.tienda .k{color:var(--tienda)}
.tienda .in{display:grid;gap:14px;justify-items:center}.tienda .cab2{text-align:center}
.vista.vt,.vista.vw{inset:0;background:#faf6f8}
.vista[data-m=tienda]{--mod:var(--tienda);--modf:#fbf0f6}
.tcab{display:flex;align-items:center;gap:8px;padding:50px 14px 12px;background:linear-gradient(135deg,#86245f,#4a1234);color:#fff}
.tcab b{font-size:16.5px;font-weight:800;white-space:nowrap}.tcab .sp{flex:1}
.ini{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#fff;color:var(--tienda);font-style:normal;font-weight:800;font-size:14px;flex:none}
.bolsa{position:relative;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.16)}.bolsa .ic{width:19px;height:19px}
.nbol{position:absolute;top:-3px;right:-3px;min-width:18px;height:18px;padding:0 4px;border-radius:9px;background:#fff;color:var(--tienda);font:800 10px/18px 'DM Sans',sans-serif;font-style:normal;text-align:center}
.tchips{display:flex;gap:5px;padding:10px 12px 8px;overflow:hidden}.tchips span{flex:none;padding:5px 10px;border-radius:99px;background:#fff;box-shadow:0 0 0 1px var(--borde);font-weight:700;font-size:12px}.tchips .on{background:var(--tinta);color:#fff;box-shadow:none}
.tgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px 10px;padding:2px 12px}
.tcard{display:flex;flex-direction:column;gap:1px;transition:transform .2s}
.tfoto{display:grid;place-items:center;aspect-ratio:1/1.05;border-radius:14px;background:#f1e6ec;margin-bottom:5px}
.tfoto .prenda{width:100%;height:100%;background:none}.tfoto .prenda svg{width:64%;height:64%}
.tcard b{font-size:12.5px;font-weight:700;white-space:nowrap;overflow:hidden}.tcard small{font-size:10.5px;color:var(--suave);white-space:nowrap}.tcard strong{font-size:13.5px;font-weight:800}
.verped{position:absolute;left:12px;right:12px;bottom:22px;display:flex;align-items:center;justify-content:center;gap:7px;height:46px;border-radius:16px;background:var(--tinta);color:#fff;font-weight:800;font-size:14px;white-space:nowrap;box-shadow:0 12px 24px -10px rgba(0,0,0,.5);transition:transform .2s}.verped .ic{width:18px;height:18px}.verped.oculto{display:none}
.pf{display:flex;align-items:center;gap:10px}.pf .prenda{width:56px;height:56px;border-radius:16px;background:#f1e6ec}.pf .prenda svg{width:40px;height:40px}.pf b{display:block;font-size:19px;font-weight:800}.pf small{font-size:12px;color:var(--suave);font-weight:700}
.steps{display:grid;grid-template-columns:1fr 1fr;gap:7px}
.stp{display:flex;align-items:center;gap:6px;height:46px;padding:0 6px 0 12px;border-radius:14px;box-shadow:0 0 0 1px var(--borde);transition:box-shadow .3s,background .3s}
.stp small{flex:1;font-size:13px;font-weight:800;color:var(--suave)}.stp b{min-width:18px;text-align:center;font-size:17px;font-weight:800}
.stp i{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:17px;background:#f3eef1;color:var(--tienda);transition:transform .2s}.stp i.mas{background:var(--tienda);color:#fff}
.stp.cambio{background:#fbf0f6;box-shadow:0 0 0 2px var(--tienda)}
.s-carrito .renglon .prenda{--modf:#f1e6ec}
.wcab{display:flex;align-items:center;gap:9px;padding:50px 14px 10px;background:#075e54;color:#fff}.wcab b{display:block;font-size:15px;white-space:nowrap}.wcab small{font-size:11px;opacity:.8}
.vista.vw{background:#ece5dd}
.wchat{flex:1;display:flex;flex-direction:column;justify-content:flex-end;padding:14px 12px 140px}
.msg{align-self:flex-end;max-width:94%;padding:9px 11px 6px;border-radius:12px 12px 2px 12px;background:#d9fdd3;box-shadow:0 1px 1px rgba(0,0,0,.1);font-size:12px}
.msg p{margin:0 0 4px;white-space:nowrap}.msg small{display:block;text-align:right;font-size:10px;color:var(--suave)}
/* arrancar */
.arr{background:color-mix(in srgb,var(--stock) 13%,#fff)}.arr .k{color:var(--stock)}
.arr .in{display:grid;gap:26px;justify-items:center;text-align:center}
.tres-pasos{display:grid;gap:12px;width:100%;max-width:980px}
.tp{display:flex;align-items:center;gap:14px;padding:16px;border-radius:22px;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,var(--c) 22%,transparent),0 12px 26px -18px var(--c);text-align:left}
.tp i{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:var(--c);color:#fff;flex:none;box-shadow:0 10px 22px -12px var(--c)}.tp i .ic{width:26px;height:26px}
.tp b{display:block;font-size:18px}.tp small{display:block;color:var(--suave);font-size:15px;line-height:1.4}
.tp .nn{font-size:13px;font-weight:800;color:var(--c);letter-spacing:.08em}
/* calculadora */
.cuenta{background:color-mix(in srgb,var(--clientes) 11%,#fff)}.cuenta .k{color:var(--clientes)}
.cuenta .in{display:grid;gap:18px;justify-items:center;text-align:center}
.calc{display:flex;flex-direction:column;gap:14px;width:100%;max-width:460px;text-align:left}
.cin{display:flex;flex-direction:column;gap:16px;padding:16px;border-radius:24px;background:#fff;box-shadow:0 0 0 1px var(--borde)}
.pq{display:flex;flex-direction:column;gap:8px}
.hl{display:flex;align-items:center;gap:9px;font-weight:700;font-size:16px;white-space:nowrap}
.hl i{width:28px;height:28px;border-radius:9px;display:grid;place-items:center;background:color-mix(in srgb,var(--c) 14%,#fff);color:var(--c);flex:none}.hl i .ic{width:16px;height:16px}
.opc{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px;padding:4px;border-radius:16px;background:color-mix(in srgb,var(--c) 7%,#fff);box-shadow:0 0 0 1px color-mix(in srgb,var(--c) 18%,transparent)}
.opq{display:flex;align-items:center;justify-content:center;height:40px;padding:0 4px;border:0;border-radius:12px;background:transparent;box-shadow:none;font:700 14px 'DM Sans',sans-serif;color:var(--suave);cursor:pointer;white-space:nowrap;transition:background .25s,color .25s,box-shadow .25s,transform .15s}
.opq:active{transform:scale(.95)}
.opq.on{background:var(--c);color:#fff;box-shadow:0 8px 16px -10px var(--c)}
.res{position:relative;overflow:hidden;display:flex;flex-direction:column;gap:14px;padding:18px;border-radius:24px;color:var(--crema);background:radial-gradient(90% 80% at 100% 0%,rgba(255,107,107,.32),transparent 60%),linear-gradient(160deg,#262b3d,#11141d)}
.res::before{content:"";position:absolute;width:220px;height:220px;right:-70px;top:-70px;border-radius:50%;background:radial-gradient(circle,rgba(255,138,128,.3),transparent 65%);animation:late 4s ease-in-out infinite;pointer-events:none}
@keyframes late{50%{transform:scale(1.18);opacity:.6}}
.res>*{position:relative}
.rnum{display:block}
.rh{display:flex;align-items:baseline;gap:10px;padding-top:12px;border-top:1px solid rgba(255,255,255,.12)}.rh .lb{margin:0}
.big{display:block;font-size:38px;font-weight:800;letter-spacing:-.03em;line-height:1;white-space:nowrap;color:#ff9b94}
.hs{display:block;font-size:26px;font-weight:800;letter-spacing:-.02em;line-height:1.05;white-space:nowrap}
.res .lb{display:block;margin-top:6px;font-size:13.5px;color:rgba(244,241,234,.65);white-space:nowrap}
.res .cta{min-height:50px;font-size:16px}
/* precios: lo que se pierde contra lo que cuesta, y un solo plan */
.precios{background:color-mix(in srgb,var(--caja) 13%,#fff)}.precios .k{color:var(--caja)}
.precios .in{display:grid;gap:16px;justify-items:center;text-align:center}
.ancla{display:grid;gap:8px;width:100%;max-width:760px;padding:14px 16px;border-radius:20px;background:#fff;box-shadow:0 0 0 1px var(--borde)}
.ab{display:grid;grid-template-columns:6.2em 1fr auto;align-items:center;gap:10px;font-size:14.5px;text-align:left}
.ab span{font-weight:700;color:var(--suave);white-space:nowrap}.ab b{font-size:17px;white-space:nowrap}
.tr{height:12px;border-radius:99px;background:var(--fondo);overflow:hidden}.tr i{display:block;height:100%;width:var(--p,100%);border-radius:inherit;transition:width .6s var(--curva)}
.ab.v .tr i{background:linear-gradient(90deg,#ff8a80,var(--rojo))}.ab.v b{color:var(--rojo)}
.ab.c .tr i{background:var(--verde)}.ab.c b{color:var(--verde)}
.planes{display:grid;gap:12px;width:100%;max-width:520px}
.ayuda{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border-radius:999px;background:#fff;box-shadow:0 0 0 1px var(--borde);color:var(--tinta);font-weight:700;font-size:14.5px;text-decoration:none;white-space:nowrap}
.ayuda span{min-width:0}
.plan{position:relative;display:flex;flex-direction:column;gap:4px;padding:16px 18px;border-radius:24px;background:#fff;box-shadow:0 0 0 1px var(--borde);text-align:left}
.plan.dest{background:linear-gradient(160deg,#262b3d,#11141d);color:var(--crema);box-shadow:0 30px 60px -30px rgba(17,20,29,.8)}
.plan .pc{display:flex;align-items:center;justify-content:space-between;gap:10px}
.plan h3{display:flex;align-items:center;gap:8px;font-size:19px;white-space:nowrap}
.plan .tag{font-size:11.5px;font-weight:800;padding:3px 9px;border-radius:99px;background:var(--marca);color:#fff;letter-spacing:0}
.plan .pr{font-size:28px;font-weight:800;letter-spacing:-.03em;line-height:1.1;white-space:nowrap}.plan .pr small{font-size:14px;font-weight:600;opacity:.7}
.plan p{margin:0;color:var(--suave);font-size:15px}.plan.dest p{color:rgba(244,241,234,.7)}
.plan ul{list-style:none;margin:6px 0 12px;padding:0;display:grid;gap:5px;font-size:15px}
.plan li{display:flex;gap:8px;align-items:center}.plan li .ic{width:18px;height:18px;color:var(--verde);stroke-width:2.6}.plan.dest li .ic{color:#5ee0a0}
.plan .cta,.plan .sec{margin-top:auto;width:100%;min-height:48px}
.plan .sec{border-color:var(--borde);color:var(--tinta)}
.logo-g,.logo-w{width:20px;height:20px;flex:none}
.cta .g{display:grid;place-items:center;width:30px;height:30px;margin-left:-12px;border-radius:50%;background:#fff;flex:none}.cta .g .logo-g{width:18px;height:18px}
.tp i.gi{background:#fff;box-shadow:0 0 0 1px var(--borde),0 10px 22px -12px rgba(0,0,0,.35)}.tp i.gi .logo-g{width:26px;height:26px}
.fin .in{display:grid;gap:18px;justify-items:center;text-align:center}
.fin footer{position:absolute;left:0;right:0;bottom:0;background:none}
footer{padding:26px 18px 34px;text-align:center;color:rgba(244,241,234,.55);font-size:14px;background:#0a0c12}
footer .logo{font-size:18px}
@media (max-width:639px){.plan.dest p{display:none}}
@media (min-width:640px){.plan{padding:22px 24px}.plan .pr{font-size:34px}}
@media (min-width:960px){.calc{display:grid;grid-template-columns:1fr 1fr;gap:28px;max-width:980px;align-items:stretch}.cin{justify-content:space-between}.res{justify-content:space-between;padding:26px}.big{font-size:52px}.hs{font-size:32px}.hl{font-size:17px}.opq{height:48px;font-size:15px}.cuenta .in{gap:28px}}
/* en el celular, letra más chica y más aire: minimalista */
@media (max-width:959px){
  h1{font-size:clamp(30px,8.4vw,46px)}h2{font-size:clamp(23px,6.3vw,34px)}
  .lead{font-size:clamp(15px,4vw,18px)}.k{font-size:11px;margin-bottom:8px}
  .cta{min-height:48px;padding:0 22px;font-size:15.5px}.sec{min-height:48px;font-size:15px}.cta.chica{min-height:38px;padding:0 16px;font-size:14px}
  .pe{height:44px;font-size:14px}.pe i{width:26px;height:26px}.pe i .ic{width:15px;height:15px}
  .hl{font-size:14.5px}.hl i{width:24px;height:24px;border-radius:8px}.hl i .ic{width:14px;height:14px}.opq{height:38px;font-size:13px}
  .res{padding:16px;gap:12px}.big{font-size:32px}.hs{font-size:21px}.res .lb{font-size:12.5px}.res .cta{min-height:44px;font-size:15px}
  .ancla{padding:12px 14px}.ab{font-size:13px;gap:8px}.ab b{font-size:15px}.tr{height:9px}
  .plan h3{font-size:17px}.plan .pr{font-size:24px}.plan .pr small{font-size:12.5px}.plan p{font-size:13.5px}.plan ul{font-size:13.5px;gap:4px}.plan li .ic{width:16px;height:16px}.plan .cta,.plan .sec{min-height:44px}
  .tp b{font-size:16px}.tp small{font-size:13.5px}.tp i{width:44px;height:44px;border-radius:14px}.tp i .ic,.tp i.gi .logo-g{width:22px;height:22px}.tp .nn{font-size:11.5px}
  .pasos b{font-size:15px}.pasos small{font-size:13px}
  .globo b{font-size:13px}
}
@media (max-height:700px){.precios .in{gap:12px}.plan p{display:none}.hl{font-size:14px}.pq{gap:5px}.cuenta .in{gap:12px}.tp{padding:12px 14px}.arr .in{gap:16px}.precios .k,.cuenta .k{display:none}.plan{padding:13px 16px}.plan ul{margin:4px 0 9px;gap:3px;font-size:14px}.plan .cta,.plan .sec{min-height:44px}.ancla{padding:10px 14px;gap:6px}.opq{height:34px}.cin{gap:8px;padding:10px 12px}.res{padding:12px 14px;gap:8px}.rh{padding-top:8px}.big{font-size:28px}}
@media (min-width:640px){.tres-pasos{grid-template-columns:repeat(3,1fr)}.tp{flex-direction:column;text-align:center;padding:24px 18px}}
@media (min-width:960px){
  .top nav{display:flex}.top .cta{margin-left:0}
  .hero{grid-template-columns:1.1fr .9fr;text-align:left;justify-items:start;gap:40px;align-items:center}
  .hero .lead{margin-left:0}.hero .ctas{justify-content:flex-start}
  .hero .celw{justify-self:center}
  .como .in{grid-template-columns:minmax(0,480px) auto;justify-content:center;align-items:center;justify-items:start;column-gap:110px;row-gap:16px}
  .como .cab2{text-align:left;grid-column:1}
  .como .escena{grid-column:2;grid-row:1/span 3}
  .pasos li{display:grid}.pasos li:not(.on){opacity:.55}
  .pest,.pasos{max-width:470px;grid-column:1}
  .tienda .in{grid-template-columns:auto minmax(0,480px);justify-content:center;align-items:center;justify-items:start;column-gap:110px;row-gap:16px}
  .tienda .cab2{text-align:left;grid-column:2;align-self:end}
  .tienda .escena{grid-column:1;grid-row:1/span 2}
  .tienda .pasos{grid-column:2;align-self:start}
}
@media (max-width:959px) and (max-height:700px){.hero .k{display:none}.pe{height:42px}.como .in{gap:10px}h2{font-size:22px}}
@media (max-width:380px){.cta{padding:0 20px;font-size:16px}.sec{padding:0 16px;font-size:15px}.pe{font-size:14px;padding:0 9px;gap:7px}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.rv{opacity:1;transform:none}}
`

const pasosHTML = (d) => `<ol class="pasos grupo-pasos${d.k === 'pedido' ? ' on' : ''}" data-demo="${d.k}" style="--c:var(--${d.c})">${d.pasos.map(([t, s], i) => `<li${i === 0 ? ' class="on"' : ''}><span class="n">${i + 1}</span><span><b>${t}</b><small>${s}</small></span></li>`).join('')}</ol>`

// Los 3 pasos de la tienda, como los de cada demo.
const TIENDA_PASOS = { k: 'tienda', c: 'tienda', pasos: [['Mandás tu link', 'Por WhatsApp, Instagram o TikTok.'], ['Tu cliente arma el pedido', 'Prendas, colores y talles.'], ['Te llega por WhatsApp', 'Ya armado, con el total.']] }

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>miTextil | Tu fábrica en el celular</title>
<meta name="description" content="Pedidos, stock, taller, caja y tu tienda. 30 días gratis.">
<meta property="og:title" content="miTextil | Tu fábrica en el celular">
<meta property="og:description" content="Pedidos, stock, taller, caja y tu tienda. 30 días gratis.">
<meta property="og:image" content="${APP}/icons/icon-512.png">
<meta property="og:url" content="https://mitextil.com">
<meta name="theme-color" content="#11141d">
<link rel="icon" type="image/png" href="${APP}/icons/icon-192.png">
<link rel="preload" href="fonts/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
<style>${CSS.replace(/\n\s*/g, '\n').trim()}</style>
</head>
<body>
<header class="top">
  <a class="logo" href="/">mi<span>Textil</span></a>
  <nav aria-label="Secciones"><a href="#cuenta">Calculadora</a><a href="#como">Cómo se usa</a><a href="#precios">Precios</a><a href="#tienda">Tienda</a></nav>
  <a class="cta chica" href="${APP}">Probar gratis</a>
</header>
<main>
<section class="sl osc" id="inicio">
  <div class="in hero">
    <div>
      <span class="k rv">Para fábricas y talleres de ropa</span>
      <h1 class="rv" style="--d:.08s"><span class="ln">Tu fábrica ordenada,</span><span class="ln grad">en el celular.</span></h1>
      <p class="lead rv" style="--d:.16s">Pedidos, stock, taller y caja.</p>
      <div class="ctas rv" style="--d:.24s"><a class="cta" href="${APP}">Probar gratis 30 días</a><a class="sec dsk" href="#como">Ver cómo se usa</a></div>
    </div>
    <div class="rv" style="--d:.2s;position:relative">
      ${celular({ id: 'cel-hero', vistas: [V.hoy(), V.ventas(false), V.stock(), V.caja()], f: '0.5', fd: '0.8' })}
    </div>
  </div>
</section>

<section class="sl cuenta" id="cuenta">
  <div class="in">
    <div><span class="k rv">Calculadora</span><h2 class="rv" style="--d:.08s"><span class="ln">¿Cuánto estás perdiendo?</span></h2></div>
    <div class="calc rv" style="--d:.14s">
      <div class="cin">${PREG.map(q => `<div class="pq" style="--c:var(--${q.c})"><span class="hl" id="l-${q.k}"><i>${ic(q.i)}</i>${q.t}</span><div class="opc" role="group" aria-labelledby="l-${q.k}" data-q="${q.k}" style="--c:var(--${q.c})">${q.ops.map(([t, v], i) => `<button class="opq${i === q.d ? ' on' : ''}" type="button" aria-pressed="${i === q.d}" data-v="${v}">${t}</button>`).join('')}</div></div>`).join('')}</div>
      <div class="res" aria-live="polite">
        <div class="rnum"><span class="big">≈ <span data-k="plata">$590.000</span></span><span class="lb">perdés por mes</span></div>
        <div class="rh"><span class="hs">≈ <span data-k="horas">28 h</span></span><span class="lb">por mes, buscando y contando</span></div>
        <a class="cta" href="#precios">Ver cuánto cuesta</a>
      </div>
    </div>
  </div>
</section>

<section class="sl como" id="como">
  <div class="in">
    <div class="cab2"><h2 class="rv"><span class="ln">Mirá algunas funciones</span></h2></div>
    <div class="pest rv" style="--d:.14s" role="tablist" aria-label="Qué querés hacer">
      ${DEMOS.map((d, i) => `<button class="pe${i === 0 ? ' on' : ''}" role="tab" aria-selected="${i === 0}" data-demo="${d.k}" style="--c:var(--${d.c})"><i>${ic(d.icono)}</i><span class="lg">${d.t}</span><span class="cr">${d.corto}</span></button>`).join('')}
    </div>
    <div class="escena rv" style="--d:.2s">
      ${DEMOS.map((d, i) => celular({ id: 'cel-' + d.k, ...d.cel, f: '0.5', fd: '0.8' }).replace('class="celw"', `class="celw${i === 0 ? ' on' : ''}" data-demo="${d.k}"`)).join('')}
    </div>
    ${DEMOS.map(pasosHTML).join('')}
  </div>
</section>

<section class="sl precios" id="precios">
  <div class="in">
    <div><span class="k rv">Precios</span><h2 class="rv" style="--d:.08s"><span class="ln">Cuesta menos que un pedido</span></h2></div>
    <div class="ancla rv" style="--d:.1s">
      <div class="ab v"><span>Lo que perdés</span><span class="tr"><i></i></span><b data-k="ancV">$590.000</b></div>
      <div class="ab c"><span>miTextil</span><span class="tr"><i id="barP" style="--p:12%"></i></span><b>$${PRECIO.toLocaleString('es-AR')}</b></div>
    </div>
    <div class="planes">
      <div class="plan dest rv" style="--d:.16s"><div class="pc"><h3>Pro <span class="tag">30 días gratis</span></h3><div class="pr">$${PRECIO.toLocaleString('es-AR')}<small>/mes</small></div></div><p>Lo usás vos y tu equipo.</p>
        <ul><li>${ic('check')}Ventas, stock, taller y caja</li><li>${ic('check')}Tu tienda con tu link</li><li>${ic('check')}En el celular y en la compu</li><li>${ic('check')}Todo tu equipo, un precio</li></ul>
        <a class="cta" href="${APP}">Probar gratis</a></div>
    </div>
    <a class="ayuda rv" style="--d:.24s" href="${WA('Hola, quiero que me ayuden a cargar mi stock en miTextil.')}" ${AFUERA}>${WHATS}<span>¿Te lo cargamos nosotros? Escribinos</span></a>
  </div>
</section>

<section class="sl tienda" id="tienda">
  <div class="in">
    <div class="cab2"><span class="k rv">Tu tienda</span><h2 class="rv" style="--d:.08s"><span class="ln">Que te pidan solos</span></h2><p class="lead rv" style="--d:.12s">Tus prendas en un link, con precio.</p></div>
    <div class="escena rv" style="--d:.2s">
      ${celular({ id: 'cel-tienda', vistas: [V.tienda(), V.wa()], hojas: [H.prenda(), H.carrito()], f: '0.5', fd: '0.8', conBarra: false }).replace('class="celw"', 'class="celw on" data-demo="tienda"')}
    </div>
    ${pasosHTML(TIENDA_PASOS).replace('class="pasos grupo-pasos"', 'class="pasos grupo-pasos on"')}
  </div>
</section>

<section class="sl arr" id="arrancar">
  <div class="in">
    <div><span class="k rv">Cómo arrancás</span><h2 class="rv" style="--d:.08s"><span class="ln">Empezás en 5 minutos</span></h2></div>
    <div class="tres-pasos">
      <div class="tp rv" style="--c:var(--marca);--d:.12s"><i class="gi">${GOOGLE}</i><span><span class="nn">PASO 1</span><b>Entrás con Google</b><small>Sin tarjeta.</small></span></div>
      <div class="tp rv" style="--c:var(--stock);--d:.2s"><i>${ic('contar')}</i><span><span class="nn">PASO 2</span><b>Contás lo que tenés</b><small>Talle por talle.</small></span></div>
      <div class="tp rv" style="--c:var(--ventas);--d:.28s"><i>${ic('ventas')}</i><span><span class="nn">PASO 3</span><b>Anotás un pedido</b><small>Y ya sabés quién te debe.</small></span></div>
    </div>
    <a class="cta rv" style="--d:.34s" href="${APP}">Empezar gratis</a>
  </div>
</section>

<section class="sl osc fin" id="fin">
  <div class="in">
    <h2 class="rv"><span class="ln">Dejá el cuaderno</span></h2>
    <p class="lead rv" style="--d:.1s;margin-left:auto;margin-right:auto">Probalo 30 días gratis, sin tarjeta.</p>
    <a class="cta rv" style="--d:.18s" href="${APP}"><span class="g">${GOOGLE}</span>Empezar con Google</a>
  </div>
  <footer><a class="logo" href="/">mi<span>Textil</span></a><div>© 2026</div></footer>
</section>
</main>
<script>${JS()}</script>
</body>
</html>
`

function JS() {
  return String.raw`
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
// el celular se achica según el alto de la pantalla
// cada texto en una línea: si no entra, la letra se achica (hasta 60%)
const UNA='h1 .ln,h2 .ln,.lead,.k,.tp b,.tp small,.pasos b,.pasos small,.plan p,.plan li,.plan h3,footer div,.hl,.opq,.lb,.ab span,.ab b,.plan .pr,.big,.hs,.globo b,.ayuda span';
function una(r=document){$$(UNA,r).forEach(e=>{if(!e.offsetParent)return;e.style.fontSize='';let fs=parseFloat(getComputedStyle(e).fontSize);const min=fs*.6;while(e.scrollWidth>e.clientWidth+1&&fs>min){fs-=.5;e.style.fontSize=fs+'px'}})}
// el celular ocupa el lugar que queda en su tramo, dejando aire arriba y abajo
function fit(){const d=innerWidth>=960;$$('.sl').forEach(sec=>{const cs=$$('.celw',sec);if(!cs.length)return;cs.forEach(c=>c.style.setProperty('--s','.5'));
  const st=getComputedStyle(sec),inn=sec.querySelector('.in'),resto=d?0:inn.offsetHeight-cs[0].offsetHeight;
  const lugar=innerHeight-parseFloat(st.paddingTop)-parseFloat(st.paddingBottom)-resto;
  // en el celular, un poco más chico que el lugar: que quede aire arriba y abajo
  const s=Math.max(.34,Math.min(d?.95:.8,(d?lugar:lugar-28)/650*(d?1:.9),(innerWidth-36)/320));cs.forEach(c=>c.style.setProperty('--s',s.toFixed(3)))})}
function acomodar(){una();fit()}
acomodar();addEventListener('resize',acomodar);document.fonts&&document.fonts.ready.then(acomodar);
// aparece al llegar
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('vis')}),{threshold:.18});$$('.sl').forEach(s=>io.observe(s));
// la hora del celular es la de quien mira
(function hora(){const d=new Date(),t=d.getHours()+':'+String(d.getMinutes()).padStart(2,'0');$$('.hr').forEach(e=>e.textContent=t);setTimeout(hora,60000-d.getSeconds()*1000)})();

// ── el motor de las demos: un guion por celular, que se repite mientras se ve ──
function motor(cel,guion,onPaso,onFin){
  const pant=cel.querySelector('.pant'),orig=pant.innerHTML;let tk={v:false};
  // el globo: afuera de la pantalla (la letra no se achica con el celular), al lado de lo que se toca
  const celw=cel.parentNode,ol=celw.dataset.demo&&document.querySelector('.pasos[data-demo="'+celw.dataset.demo+'"]');
  let g=null;
  if(ol){g=document.createElement('div');g.className='globo';g.setAttribute('aria-hidden','true');g.style.setProperty('--c',ol.style.getPropertyValue('--c'));celw.appendChild(g)}
  function ubicar(el){const cw=celw.getBoundingClientRect(),cr=cel.getBoundingClientRect(),r=el.getBoundingClientRect(),s=cr.width/320||1;
    const bw=g.offsetWidth,bh=g.offsetHeight,sep=12,techo=cr.top+56*s;
    let top=r.top-sep-bh,arriba=true;if(top<techo){top=r.bottom+sep;arriba=false}
    const cx=r.left+r.width/2,left=Math.max(8,Math.min(innerWidth-8-bw,cx-bw/2));
    g.classList.toggle('arriba',arriba);g.classList.toggle('abajo',!arriba);
    g.style.setProperty('--ax',Math.max(16,Math.min(bw-16,cx-left)).toFixed(1)+'px');
    g.style.left=(left-cw.left).toFixed(1)+'px';g.style.top=(top-cw.top).toFixed(1)+'px'}
  function iluminar(el){const f=pant.querySelector('.foco');if(!f||!g)return;const r=el.getBoundingClientRect(),p=pant.getBoundingClientRect(),k=p.width/pant.offsetWidth||1;
    const on=f.classList.contains('on');f.classList.toggle('salta',!on);
    const v={fx:(r.left+r.width/2-p.left)/k,fy:(r.top+r.height/2-p.top)/k,fw:(r.width/k*.71+6)/.9,fh:(r.height/k*.71+6)/.9};
    for(const n in v)f.style.setProperty('--'+n,v[n].toFixed(1)+'px');if(!on){void f.offsetWidth;f.classList.remove('salta')}f.classList.add('on')}
  function decir(el,txt){if(!g)return;g.innerHTML='<b>'+txt+'</b>';una(g);ubicar(el);g.classList.add('on')}
  function soltar(){g&&g.classList.remove('on');const f=pant.querySelector('.foco');f&&f.classList.remove('on')}
  const esp=(ms,t)=>new Promise((ok,no)=>setTimeout(()=>t.v?ok():no('fin'),ms));
  function api(t){
    const q=s=>pant.querySelector(s);
    const x={
      q,esp:ms=>esp(ms,t),
      ver(v){$$('.vista',pant).forEach(e=>e.classList.toggle('on',e.dataset.v===v));const e=q('.vista[data-v="'+v+'"]');pant.dataset.m=e?e.dataset.m:'hoy'},
      abrir(s){q(s).classList.add('on');q('.velo').classList.add('on')},
      cerrar(s){q(s).classList.remove('on');if(!q('.hj.on'))q('.velo').classList.remove('on')},
      mostrar(s){const e=q(s);e.classList.remove('oculto');e.classList.add('entra')},
      paso(i){onPaso&&onPaso(i)},
      soltar,
      aviso(txt){soltar();const a=q('.aviso');a.textContent=txt;setTimeout(()=>a.classList.add('on'),q('.hj.on')?0:380);setTimeout(()=>a.classList.remove('on'),2600)},
      // el dedo va hasta s; con txt, antes se ilumina y se explica (y se suelta después, salvo queda)
      async ir(s,txt){const el=q(s),d=q('.dedo');g&&g.classList.remove('on');const r=el.getBoundingClientRect(),p=pant.getBoundingClientRect(),k=p.width/pant.offsetWidth||1;
        if(txt)iluminar(el);else soltar();
        d.style.opacity=1;d.style.transform='translate('+((r.left+r.width/2-p.left)/k).toFixed(1)+'px,'+((r.top+r.height/2-p.top)/k).toFixed(1)+'px)';
        await x.esp(760);if(txt&&g){decir(el,txt);await x.esp(1100)}return el},
      async mirar(s,txt){await x.ir(s,txt)},
      async tap(s,txt,queda){const el=await x.ir(s,txt),d=q('.dedo');
        d.classList.remove('toca');void d.offsetWidth;d.classList.add('toca');el.classList.add('apretado');await x.esp(220);el.classList.remove('apretado');
        if(!queda){g&&g.classList.remove('on');await x.esp(120);soltar()}await x.esp(160)},
      async escribir(s,txt,ms=95){const el=q(s);el.classList.add('escribe');el.textContent='';for(const ch of txt){el.textContent+=ch;await x.esp(ms)}await x.esp(250);el.classList.remove('escribe')},
    };return x}
  return{
    start(){if(tk.v)return;tk={v:true};const t=tk;(async()=>{while(t.v){pant.innerHTML=orig;g&&g.classList.remove('on');const x=api(t);try{await guion(x);await x.esp(onFin?1500:2400)}catch(e){if(e!=='fin')console.error('demo',e);return}if(onFin){onFin();return}}})()},
    stop(){const t=tk;t.v=false;g&&g.classList.remove('on');const f=pant.querySelector('.foco');f&&f.classList.remove('on');
      setTimeout(()=>{if(tk!==t||tk.v)return;pant.innerHTML=orig;const v=pant.querySelector('.vista');if(v){v.classList.add('on');pant.dataset.m=v.dataset.m}},300)},
  }
}

const GUION={
  hero:async x=>{x.ver('hoy');await x.esp(2600);await x.tap('.cf-ent');x.ver('ventas');await x.esp(2400);await x.tap('.b-stock');x.ver('stock');await x.esp(2400);await x.tap('.b-masmenu');x.ver('caja');await x.esp(2400);await x.tap('.b-hoy')},
  pedido:async x=>{x.ver('hoy');x.paso(0);await x.esp(700);await x.tap('.b-mas .masb','Tocá +');x.abrir('.s-menu');await x.esp(650);await x.tap('.op-ped','Elegí Pedido');x.cerrar('.s-menu');x.abrir('.s-ped');x.paso(1);await x.esp(650);
    await x.tap('.f-cli','Escribí el cliente',true);await x.escribir('.f-cli','Moda Sur');await x.tap('.mas-prenda','Sumá la prenda');x.mostrar('.s-ped .renglon');await x.esp(450);await x.tap('.s-ped .cant','Poné cuántas',true);await x.escribir('.s-ped .cant','10',160);x.soltar();x.mostrar('.total');
    x.paso(2);await x.esp(500);await x.tap('.s-ped .guardar','Guardá');x.cerrar('.s-ped');x.ver('ventas');await x.esp(350);x.mostrar('.vista[data-v=ventas] .nuevo');x.aviso('Pedido de Moda Sur anotado');await x.esp(1800)},
  contar:async x=>{x.ver('stock');x.paso(0);await x.esp(700);await x.tap('.at-contar','Tocá Contar');x.abrir('.s-contar');x.paso(1);await x.esp(700);await x.tap('.t-buzo','Elegí la prenda');x.q('.s-contar').classList.add('paso2');x.paso(2);await x.esp(550);
    for(const [c,n,t] of [['.c-m','12','¿Cuántas del M?'],['.c-l','8','Ahora el L'],['.c-xl','5','Y el XL']]){await x.tap(c,t,true);x.q(c).classList.add('cambio');await x.escribir(c+' b',n,170)}
    x.soltar();await x.esp(300);await x.tap('.s-contar .guardar','Guardá');x.cerrar('.s-contar');const nb=x.q('.f-buzo .nb');nb.textContent='12';nb.parentNode.classList.remove('rojo');x.q('.f-buzo').style.setProperty('--f','var(--borde)');x.q('.f-buzo .chip').className='chip verde';x.q('.f-buzo .chip').textContent='Hay';x.aviso('Buzo canguro: hay 25');await x.esp(1800)},
  taller:async x=>{x.ver('ventas');x.paso(0);await x.esp(700);await x.tap('.f-moda','Abrí el pedido');x.abrir('.s-ficha');await x.esp(700);x.paso(1);await x.tap('.s-ficha .mandar','Tocá Mandar');x.cerrar('.s-ficha');x.abrir('.s-mandar');await x.esp(800);await x.tap('.s-mandar .mandar','Confirmá');x.cerrar('.s-mandar');
    x.ver('taller');await x.esp(300);x.mostrar('.vista[data-v=taller] .nuevo');x.aviso('Moda Sur: va para el taller');x.paso(2);await x.esp(1800);await x.tap('.vista[data-v=taller] .nuevo .red','Cuando vuelve, Listo');x.q('.vista[data-v=taller] .nuevo').classList.add('lista');x.aviso('Lista · Moda Sur pasó a Entregar');await x.esp(1800)},
  tienda:async x=>{x.ver('tienda');x.paso(0);await x.esp(1300);x.paso(1);await x.tap('.tc-buzo','Tu cliente elige una prenda');x.abrir('.s-prenda');await x.esp(650);
    for(const [c,n,t] of [['.st-m','5','¿Cuántas del M?'],['.st-l','3','Y del L']]){await x.tap(c+' .mas',t);x.q(c).classList.add('cambio');await x.escribir(c+' b',n,150)}
    await x.tap('.s-prenda .agregar','Lo suma al pedido');x.cerrar('.s-prenda');x.mostrar('.verped');x.mostrar('.nbol');await x.esp(900);
    await x.tap('.verped','Mira su pedido');x.abrir('.s-carrito');x.paso(2);await x.esp(700);await x.tap('.s-carrito .wa','Te lo manda por WhatsApp');x.cerrar('.s-carrito');x.ver('wa');await x.esp(500);x.mostrar('.msg');await x.esp(900);x.aviso('Te llegó un pedido de $156.000');await x.esp(2200)},
  gaste:async x=>{x.ver('hoy');x.paso(0);await x.esp(700);await x.tap('.b-mas .masb','Tocá +');x.abrir('.s-menu');await x.esp(650);await x.tap('.op-gas','Elegí Gasté');x.cerrar('.s-menu');x.abrir('.s-gasto');x.paso(1);await x.esp(650);
    await x.mirar('.s-gasto .monto','¿Cuánto salió?');await x.escribir('.s-gasto .monto b','120.000',120);await x.tap('.fo-tela','¿En qué? Tela');x.q('.fo-tela').classList.add('on');x.paso(2);await x.esp(400);
    await x.tap('.s-gasto .guardar','Guardá');x.cerrar('.s-gasto');x.ver('gasto');await x.esp(350);x.mostrar('.vista[data-v=gasto] .nuevo');x.q('.vista[data-v=gasto] .sb').textContent='$405.500';x.q('.bg-tela').style.setProperty('--w','40%');x.q('.tela-n').textContent='$680.000';x.aviso('Salió $120.000 en Tela');await x.esp(2200)},
  entregar:async x=>{x.ver('entregar');x.paso(0);await x.esp(900);await x.tap('.vista[data-v=entregar] .f-moda .red','Tocá Entregar');x.abrir('.s-entregar');x.paso(1);await x.esp(650);
    await x.mirar('.s-entregar .falta','Te avisa si te debe');await x.esp(300);await x.tap('.s-entregar .pago','¿Te pagó? Tocá');x.cerrar('.s-entregar');await x.esp(300);x.q('.vista[data-v=entregar] .f-moda').classList.add('sale');x.aviso('Entregado a Moda Sur');x.paso(2);await x.esp(1700);
    x.ver('stock');const nb=x.q('.f-buzo .nb');nb.parentNode.classList.remove('rojo');x.q('.f-buzo .chip').className='chip verde';x.q('.f-buzo .chip').textContent='Hay';nb.textContent='22';await x.esp(700);
    await x.mirar('.f-buzo .num','Baja del stock solo');for(let n=21;n>=12;n--){nb.textContent=String(n);await x.esp(70)}x.soltar();x.aviso('Buzo canguro: quedan 12');await x.esp(2000)},
  cobrar:async x=>{x.ver('entregar');x.paso(0);await x.esp(700);await x.tap('.f-moda','Abrí el pedido');x.abrir('.s-ficha');await x.esp(700);await x.tap('.s-ficha .cobrar','Tocá Cobrar');x.cerrar('.s-ficha');x.abrir('.s-cobrar');x.paso(1);await x.esp(650);
    await x.mirar('.monto','Poné cuánto te dio');await x.escribir('.monto b','195.000',120);await x.tap('.fo.ef','¿Efectivo o transferencia?');x.q('.fo.ef').classList.add('on');x.paso(2);await x.esp(400);await x.tap('.s-cobrar .guardar','Guardá');x.cerrar('.s-cobrar');x.ver('caja');await x.esp(350);x.mostrar('.vista[data-v=caja] .nuevo');x.q('.sb').textContent='$380.000';x.aviso('Entró $195.000 de Moda Sur');await x.esp(1800)},
};

// ── la calculadora: pedidos por semana × lo que vale un pedido, y cuántos son ──
const CALC={ped:20,val:250000,per:3},PERD=${PERDIDA},MPER=${MIN_PERSONA},MPED=${MIN_PEDIDO},HORA=${HORA},PRECIO=${PRECIO};
const pesos=v=>'$'+Math.round(v).toLocaleString('es-AR');
const put=(k,v)=>$$('[data-k="'+k+'"]').forEach(e=>{e.textContent=v});
const ya={};function cuenta(k,v,fmt){const a=ya[k]===undefined?v:ya[k];ya[k]=v;const id=(ya[k+'#']||0)+1;ya[k+'#']=id;if(RM||a===v){put(k,fmt(v));return}const t0=performance.now();const paso=n=>{if(ya[k+'#']!==id)return;const q=Math.min(1,(n-t0)/600),e=1-Math.pow(1-q,3);put(k,fmt(a+(v-a)*e));if(q<1)requestAnimationFrame(paso)};requestAnimationFrame(paso)}
function calcular(){const ped=CALC.ped*4.3,min=CALC.per*MPER*22+ped*MPED,plata=Math.round((ped*CALC.val*PERD+min/60*HORA)/1000)*1000;
  cuenta('plata',plata,pesos);cuenta('horas',min/60,h=>Math.round(h)+' h');put('ancV',pesos(plata));
  const b=document.getElementById('barP');b&&b.style.setProperty('--p',Math.max(2,Math.min(100,PRECIO/plata*100)).toFixed(1)+'%')}
$$('.opc').forEach(g=>$$('.opq',g).forEach(b=>b.addEventListener('click',()=>{CALC[g.dataset.q]=+b.dataset.v;$$('.opq',g).forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});calcular()})));
calcular();
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){ya.plata=0;ya.horas=0;calcular();o.disconnect()}}),{threshold:.4}).observe(document.querySelector('.res'));

// cada celular corre solo mientras se ve (y, en Cómo se usa, si es el de la pestaña elegida)
const M={};
function pasoDe(k){return i=>{const ol=document.querySelector('.pasos[data-demo="'+k+'"]');if(!ol)return;$$('li',ol).forEach((l,j)=>l.classList.toggle('on',j===i));una(ol)}}
M.hero=motor(document.getElementById('cel-hero'),GUION.hero);
// al terminar una demo pasa sola a la que sigue (Vender → Contar → Fabricar → Cobrar → Vender)
const ORDEN=['pedido','contar','taller','cobrar'];
function siguiente(k){const b=document.querySelector('.pe[data-demo="'+ORDEN[(ORDEN.indexOf(k)+1)%ORDEN.length]+'"]');b&&b.click()}
ORDEN.forEach(k=>M[k]=motor(document.getElementById('cel-'+k),GUION[k],pasoDe(k),()=>siguiente(k)));
M.tienda=motor(document.getElementById('cel-tienda'),GUION.tienda,pasoDe('tienda'));
$$('.pant').forEach(p=>{const v=p.querySelector('.vista');v&&v.classList.add('on')});
let activa='pedido';const vis={};
function actualizar(){if(RM)return;M.hero[vis.hero?'start':'stop']();M.tienda[vis.tienda?'start':'stop']();['pedido','contar','taller','cobrar'].forEach(k=>M[k][vis.como&&k===activa?'start':'stop']())}
const io2=new IntersectionObserver(es=>{es.forEach(e=>vis[e.target.dataset.mira]=e.isIntersecting);actualizar()},{threshold:.35});
document.getElementById('inicio').dataset.mira='hero';document.getElementById('como').dataset.mira='como';
document.getElementById('tienda').dataset.mira='tienda';
io2.observe(document.getElementById('inicio'));io2.observe(document.getElementById('como'));io2.observe(document.getElementById('tienda'));
$$('.pe').forEach(b=>b.addEventListener('click',()=>{activa=b.dataset.demo;document.getElementById('como').style.setProperty('--cc',b.style.getPropertyValue('--c'));
  $$('.pe').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});
  $$('#como .escena>.celw').forEach(c=>c.classList.toggle('on',c.dataset.demo===activa));
  $$('#como .grupo-pasos').forEach(o=>o.classList.toggle('on',o.dataset.demo===activa));
  pasoDe(activa)(0);M[activa].stop();actualizar()}));
`
}

writeFileSync(new URL('./index.html', import.meta.url), html)

// ── demo.html: UNA demo sola (la de #pedido, #contar, #taller o #cobrar), para mostrarla adentro de la app
// (Así se hace). Mismo celular, mismo guion y mismos 3 pasos que la landing. Se copia a la app (public/demo.html):
// si cambia una demo acá, se vuelve a correr build.mjs y se sube también la app.
const JSs = JS()
const BASE = JSs.slice(0, JSs.indexOf('// el celular ocupa'))
const MOTOR = JSs.slice(JSs.indexOf('// ── el motor de las demos'), JSs.indexOf('// ── la calculadora'))
const demo = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>miTextil | Así se hace</title>
<link rel="preload" href="fonts/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
<style>${CSS.replace(/\n\s*/g, '\n').trim()}
html,body{height:100%;margin:0;background:transparent;scroll-snap-type:none;overflow:hidden}
.dm{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:8px}
.dm>.celw{display:none}.dm>.celw.on{display:block}
.dm .pasos{max-width:420px}
</style>
</head>
<body>
<main class="dm">
${DEMOS.map(d => celular({ id: 'cel-' + d.k, ...d.cel }).replace('class="celw"', 'class="celw" data-demo="' + d.k + '"')).join('')}
${DEMOS.map(pasosHTML).join('')}
</main>
<script>${BASE}
${MOTOR}
const K=['pedido','contar','taller','cobrar'].includes(location.hash.slice(1))?location.hash.slice(1):'pedido';
$$('.dm>.celw').forEach(c=>c.classList.toggle('on',c.dataset.demo===K));$$('.grupo-pasos').forEach(o=>o.classList.toggle('on',o.dataset.demo===K));
$$('.pant').forEach(p=>{const v=p.querySelector('.vista');v&&v.classList.add('on')});
const OL=document.querySelector('.grupo-pasos.on');
function paso(i){$$('li',OL).forEach((l,j)=>l.classList.toggle('on',j===i));una(OL)}
function fit(){const c=document.querySelector('.dm>.celw.on');const s=Math.max(.3,Math.min(1,(innerHeight-16-12-OL.offsetHeight)/650,(innerWidth-16)/320));c.style.setProperty('--s',s.toFixed(3))}
function acomodar(){una();fit()}
acomodar();addEventListener('resize',acomodar);document.fonts&&document.fonts.ready.then(acomodar);
(function hora(){const d=new Date(),t=d.getHours()+':'+String(d.getMinutes()).padStart(2,'0');$$('.hr').forEach(e=>e.textContent=t);setTimeout(hora,60000-d.getSeconds()*1000)})();
const M=motor(document.getElementById('cel-'+K),GUION[K],paso);
if(!RM)M.start();
document.addEventListener('visibilitychange',()=>{if(RM)return;document.hidden?M.stop():M.start()});
</script>
</body>
</html>`
writeFileSync(new URL('./demo.html', import.meta.url), demo)
const APP_PUBLIC = new URL('../mitextil/public/', import.meta.url)
// la letra va en el mismo sitio (sin pedírsela a Google: dos conexiones menos al abrir); demo.html la usa en la app
if (existsSync(APP_PUBLIC)) { writeFileSync(new URL('demo.html', APP_PUBLIC), demo); mkdirSync(new URL('fonts/', APP_PUBLIC), { recursive: true }); copyFileSync(new URL('./fonts/dm-sans.woff2', import.meta.url), new URL('fonts/dm-sans.woff2', APP_PUBLIC)) }
// ── video.html: la página que graba scripts/videos.mjs (un video de "cómo se usa" por tarea, 1080×1920).
// No se publica (.vercelignore). Es la misma demo que la landing y que la app: si cambia una demo, se vuelve
// a correr build.mjs y scripts/videos.mjs. Arriba la tarea, al medio el celular, abajo los pasos; al final, la placa.
const VIDEOS = [
  ...DEMOS.map(d => ({ k: d.k, t: d.t, c: d.c, icono: d.icono, pasos: d.pasos, cel: d.cel })),
  { k: 'entregar', t: 'Entregar', c: 'verde', icono: 'camion',
    pasos: [['Tocás Entregar', 'En Ventas, el pedido listo.'], ['¿Te pagó?', 'Si te debe, queda anotado.'], ['Baja del stock solo', 'Sin contar de nuevo.']],
    cel: { vistas: [V.entregar(), V.stock()], hojas: [H.entregar()] } },
  { k: 'gaste', t: 'Anotar un gasto', c: 'rojo', icono: 'salio',
    pasos: [['Tocás +', 'El botón rojo de abajo.'], ['Cuánto y en qué', 'Tela, taller, alquiler…'], ['Ves a dónde va la plata', 'En Caja, por cosa.']],
    cel: { vistas: [V.hoy(), V.gasto()], hojas: [H.menu(), H.gasto()] } },
  { k: 'tienda', t: 'Que te pidan por tu tienda', c: 'tienda', icono: 'tienda', pasos: TIENDA_PASOS.pasos,
    cel: { vistas: [V.tienda(), V.wa()], hojas: [H.prenda(), H.carrito()], conBarra: false } },
]
const video = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>miTextil | Video</title>
<link rel="icon" href="data:,">
<link rel="preload" href="fonts/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
<style>${CSS.replace(/\n\s*/g, '\n').trim()}
html,body{height:100%;margin:0;scroll-snap-type:none;overflow:hidden}
body{background:color-mix(in srgb,var(--c) 13%,#fff)}
.vv{height:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;padding:96px 56px 80px;gap:36px}
.vc{display:flex;flex-direction:column;align-items:center;gap:18px;text-align:center;width:100%}
.vc .logo{font-size:50px;color:var(--tinta)}
.vc .k{margin:0;font-size:26px;color:var(--c)}
.vc h1{display:flex;align-items:center;justify-content:center;gap:24px;margin:0;font-size:76px;line-height:1.05;letter-spacing:-.02em;white-space:nowrap;max-width:100%}
.vc h1 .ln{white-space:nowrap;overflow:hidden}
.vc h1 i{width:104px;height:104px;border-radius:30px;display:grid;place-items:center;background:var(--c);color:#fff;flex:none;box-shadow:0 22px 44px -22px var(--c)}.vc h1 i .ic{width:56px;height:56px}
.vv .escena{flex:1;min-height:0;width:100%;display:grid;place-items:center}
.vv .celw{display:none}.vv .celw.on{display:block}
.vv .grupo-pasos{display:none!important}.vv .grupo-pasos.on{display:grid!important;max-width:900px;gap:12px}
.vv .pasos li{display:grid;padding:22px 32px;border-radius:36px}.vv .pasos li:not(.on){opacity:.5}
.vv .pasos b{font-size:40px}.vv .pasos small{font-size:30px}.vv .pasos .n{width:72px;height:72px;font-size:34px}.vv .pasos li{gap:26px}
.vv .globo{max-width:none;padding:16px 26px;border-radius:24px}.vv .globo b{font-size:32px}
.vv .globo::after{width:20px;height:20px;margin-left:-10px}.vv .globo.arriba::after{bottom:-10px}.vv .globo.abajo::after{top:-10px}
.placa{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;text-align:center;background:radial-gradient(120% 90% at 50% 0%,#262b3d 0%,#11141d 62%,#0a0c12 100%);opacity:0;transition:opacity .6s}
.placa.on{opacity:1}.placa .logo{font-size:120px}.placa p{margin:0;font-size:48px;font-weight:700;color:rgba(244,241,234,.8)}.placa b{font-size:40px;color:#fff;letter-spacing:.01em}
</style>
</head>
<body>
<main class="vv">
  <div class="vc"><a class="logo">mi<span>Textil</span></a><span class="k">Cómo se usa</span>${VIDEOS.map(v => `<h1 data-video="${v.k}" style="--c:var(--${v.c});display:none"><i>${ic(v.icono)}</i><span class="ln">${v.t}</span></h1>`).join('')}</div>
  <div class="escena">${VIDEOS.map(v => celular({ id: 'cel-' + v.k, ...v.cel }).replace('class="celw"', 'class="celw" data-demo="' + v.k + '"')).join('')}</div>
  ${VIDEOS.map(v => pasosHTML({ k: v.k, c: v.c, pasos: v.pasos })).join('')}
</main>
<div class="placa"><a class="logo">mi<span>Textil</span></a><p>Así de fácil.</p><b>app.mitextil.com</b></div>
<script>${BASE}
${MOTOR}
const COLOR=${JSON.stringify(Object.fromEntries(VIDEOS.map(v => [v.k, v.c])))};
const K=COLOR[location.hash.slice(1)]?location.hash.slice(1):'pedido';
document.body.style.setProperty('--c','var(--'+COLOR[K]+')');
$$('h1[data-video]').forEach(h=>h.style.display=h.dataset.video===K?'flex':'none');
$$('.vv .celw').forEach(c=>c.classList.toggle('on',c.dataset.demo===K));$$('.grupo-pasos').forEach(o=>o.classList.toggle('on',o.dataset.demo===K));
$$('.pant').forEach(p=>{const v=p.querySelector('.vista');v&&v.classList.add('on')});
const OL=document.querySelector('.grupo-pasos.on');
function paso(i){$$('li',OL).forEach((l,j)=>l.classList.toggle('on',j===i));una(OL)}
function fit(){const c=document.querySelector('.vv .celw.on'),e=document.querySelector('.vv .escena');c.style.setProperty('--s','.3');const s=Math.max(.3,Math.min(3,(e.clientHeight-8)/650,(innerWidth-112)/320));c.style.setProperty('--s',s.toFixed(3))}
function acomodar(){una();fit()}
acomodar();addEventListener('resize',acomodar);
$$('.hr').forEach(e=>e.textContent='9:41');
// una sola vez: la demo, la placa y listo (el que graba espera window.TERMINO)
const M=motor(document.getElementById('cel-'+K),GUION[K],paso,()=>{document.querySelector('.placa').classList.add('on');setTimeout(()=>{window.TERMINO=true},2600)});
(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{acomodar();paso(0);window.LISTO=true;window.empezar=()=>setTimeout(()=>M.start(),1200)});
</script>
</body>
</html>`
writeFileSync(new URL('./video.html', import.meta.url), video)
// ── tiktok.html: los 3 videos para vender (docs/TIKTOK.md en la app). No se publica (.vercelignore).
// Cada uno: el gancho (texto gigante que entra en 3D + objetos que se mueven), el dolor, el celular con la app de
// verdad haciendo lo suyo y el cierre. `node scripts/tiktok.mjs` los graba a 1080×1920 con música.
// Clientes: los de la vista "Te deben" (inventados, como todos los de la landing).
V.deben = () => `<div class="vista" data-v="deben" data-m="clientes">
    ${cab('Clientes', { num: 4, marca: 'usuarios' })}
    ${tabs([['Todos', 4, 1, 'clientes'], ['Compraron', 4, 0, 'clientes'], ['Preguntaron', 0, 0, 'clientes']])}
    <div class="hoja">
      <div class="saldo"><small>Te deben</small><b class="sb" style="color:var(--rojo)">$1.200.000</b></div>
      ${fila({ cls: 'f-marta', franja: 'rojo', nombre: 'Marta Gómez', chip: 'Debe $340.000', cuando: 'hace 4 meses', accion: 'Cobrar', icono: 'wa', accionT: 'verdeacc' })}
      ${fila({ franja: 'rojo', nombre: 'Mayorista El Abasto', chip: 'Debe $420.000', cuando: 'hace 1 mes', cuandoT: 'suave', accion: 'Cobrar', icono: 'wa', accionT: 'verdeacc' })}
      ${fila({ franja: 'rojo', nombre: 'Local La Ganga', chip: 'Debe $275.000', cuando: 'hace 2 semanas', cuandoT: 'suave', accion: 'Cobrar', icono: 'wa', accionT: 'verdeacc' })}
      ${fila({ franja: 'rojo', nombre: 'Textiles del Once', chip: 'Debe $165.000', cuando: 'esta semana', cuandoT: 'suave', accion: 'Cobrar', icono: 'wa', accionT: 'verdeacc' })}
    </div></div>`
V.wacob = () => `<div class="vista vw" data-v="wacob" data-m="wa">
    <div class="wcab"><i class="ini">M</i><span><b>Marta Gómez</b><small>en línea</small></span></div>
    <div class="wchat"><div class="msg yo oculto"><p class="tx"></p><small>9:41 ✓✓</small></div></div></div>`

const BILLETES = Array.from({ length: 14 }, (_, i) => {
  const a = (i * 137.5) % 360, r = 700 + (i % 4) * 160
  return `<span class="billete" style="--x:${Math.round(Math.cos(a * Math.PI / 180) * r)}px;--y:${Math.round(Math.sin(a * Math.PI / 180) * r - 300)}px;--z:${200 + (i % 5) * 160}px;--r:${(i % 2 ? 1 : -1) * (180 + i * 40)}deg;--d:${(i * 0.07).toFixed(2)}s"><b>$</b></span>`
}).join('')
const RENGLONES = ['Marta — $340 (agosto)', 'Abasto debe 420 mil', 'Ganga: 275, seña?', 'Once 165 — ¿pagó?', 'Celina taller 50 u.', 'Flores mañana??']
const HOJAS = [0, 1, 2, 3].map(i => `<span class="pg" style="--d:${(0.9 + i * 0.45).toFixed(2)}s">${RENGLONES.slice(i % 3, i % 3 + 4).map(t => `<i>${t}</i>`).join('')}</span>`).join('')
const NOTIS = [['Cliente nuevo', '¿Precio por mayor?'], ['Sofi', '🎤 Audio (0:48)'], ['Local Flores', 'Quiero 20 buzos M'], ['+54 9 11 …', '¿Hacen envíos?'], ['Rocío', '¿Tenés en negro?'], ['Grupo Feria', 'Juan: jaja'], ['Moda Sur', 'Pasame el catálogo'], ['+54 9 351 …', 'Hola, info'], ['Mayorista', '50 remeras L'], ['Lu', '¿Sigue el precio?']]
const TIKTOKS = [
  { k: 'plata', c: 'caja', titulo: 'Sabé a dónde va cada peso', cel: { vistas: [V.gasto(), V.hoy()], hojas: [H.menu(), H.gasto()] },
    gancho: [['Vendiste', ''], ['$3.000.000', 'l-gr l-ve l-cuenta'], ['este mes.', '']], pregunta: '¿Y dónde están?',
    dolor: ['Tela. El taller. El flete.', 'Lo que sacaste vos.', 'Nadie sabe. Ni vos.'],
    escena: `<div class="billetes">${BILLETES}</div>` },
  { k: 'cuaderno', c: 'clientes', titulo: 'Cobrá lo que es tuyo', cel: { vistas: [V.deben(), V.wacob()] },
    gancho: [['Este cuaderno', ''], ['tiene $1.200.000', 'l-gr l-ro'], ['que te deben.', '']], pregunta: '¿Quién? ¿Desde cuándo?',
    dolor: ['La seña, ¿cuánto era?', 'Ella dice que te pagó.', 'Y vos no te acordás.'],
    escena: `<div class="cuaderno"><span class="tapa"></span>${HOJAS}</div>` },
  { k: 'mensajes', c: 'tienda', titulo: 'Que te pidan sin preguntar', cel: { vistas: [V.tienda(), V.wa()], hojas: [H.prenda(), H.carrito()], conBarra: false },
    gancho: [['87 mensajes', 'l-gr'], ['sin leer.', '']], pregunta: '3 eran pedidos.',
    dolor: ['"¿Precio?" "¿Hay en M?"', 'Audios. Stickers. Grupos.', 'Y el pedido se pierde.'],
    escena: `<div class="notis"><span class="contador"><b>0</b></span>${NOTIS.map(([n, t], i) => `<span class="noti" style="--i:${i}"><i>${ic('wa')}</i><span><b>${n}</b><small>${t}</small></span></span>`).join('')}</div>` },
]
const tiktok = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>miTextil | TikTok</title>
<link rel="icon" href="data:,">
<link rel="preload" href="fonts/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
<style>${CSS.replace(/\n\s*/g, '\n').trim()}
html,body{height:100%;margin:0;scroll-snap-type:none;overflow:hidden}
body{background:radial-gradient(130% 90% at 50% 10%,color-mix(in srgb,var(--c) 38%,#1a1d29) 0%,#11141d 58%,#07080c 100%)}
.tk{position:fixed;inset:0;overflow:hidden;perspective:1400px;color:#fff;font-family:inherit}
.esc-gancho{justify-content:flex-start!important;padding-top:230px!important}
.esc{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:26px;text-align:center;padding:0 70px;box-sizing:border-box}
.esc.on{display:flex}
.lin{max-width:940px;font-size:104px;font-weight:800;line-height:1.02;letter-spacing:-.035em;white-space:nowrap}
.lin.l-gr{font-size:150px}.lin.l-ve{color:#5fe39a}.lin.l-ro{color:#ff6b61}
.w{display:block;opacity:0;transform:translateY(80px) rotateX(-80deg) scale(.9);transform-origin:50% 100%;transition:opacity .4s,transform .75s cubic-bezier(.2,1.1,.3,1.15)}
.w.on{opacity:1;transform:none}.w.va{opacity:0;transform:translateY(-120px) rotateX(70deg);transition:opacity .35s,transform .5s ease-in}
.preg{font-size:96px;font-weight:800;color:var(--amar,#ffd36b);letter-spacing:-.03em;opacity:0;transform:scale(.4) rotate(-6deg);transition:opacity .3s,transform .6s cubic-bezier(.2,1.4,.3,1)}
.preg.on{opacity:1;transform:none}
.dolor{display:flex;flex-direction:column;gap:30px}
.dolor .w{font-size:78px;font-weight:700;letter-spacing:-.02em;color:rgba(255,255,255,.92);white-space:nowrap}
.dolor .w:last-child{color:#ff8a80;font-weight:800}
.tiembla{animation:tiembla .5s}@keyframes tiembla{20%{transform:translateX(-14px) rotate(-1deg)}40%{transform:translateX(12px) rotate(1deg)}60%{transform:translateX(-8px)}80%{transform:translateX(5px)}}
/* billetes que se van volando */
.billetes{position:absolute;left:50%;top:70%;transform-style:preserve-3d}
.billete{position:absolute;left:-130px;top:-60px;width:260px;height:124px;border-radius:16px;background:linear-gradient(135deg,#59c487,#1f7a45 70%);box-shadow:inset 0 0 0 6px rgba(255,255,255,.25),0 30px 60px -20px rgba(0,0,0,.6);display:grid;place-items:center;opacity:0}
.billete b{width:76px;height:76px;border-radius:50%;background:rgba(255,255,255,.22);display:grid;place-items:center;font-size:54px;color:#fff}
.vuelan .billete{animation:vuela 2.2s cubic-bezier(.3,.1,.2,1) var(--d) forwards}
@keyframes vuela{0%{opacity:0;transform:translate3d(0,120px,0) rotateX(60deg) scale(.6)}15%{opacity:1;transform:translate3d(0,0,80px) rotateX(10deg)}100%{opacity:0;transform:translate3d(var(--x),var(--y),var(--z)) rotateX(var(--r)) rotateY(var(--r)) rotateZ(calc(var(--r)/3))}}
/* el cuaderno en 3D, con las hojas que pasan */
.cuaderno{position:absolute;left:50%;top:72%;width:560px;height:720px;margin:-360px 0 0 -280px;transform-style:preserve-3d;transform:rotateX(38deg) rotateZ(-8deg);opacity:0;transition:opacity .5s,transform 1s cubic-bezier(.2,1,.3,1)}
.cuaderno.on{opacity:1;transform:rotateX(28deg) rotateZ(-4deg)}
.tapa{position:absolute;inset:-14px -14px -14px -30px;border-radius:18px;background:linear-gradient(135deg,#3b2a6b,#241848);box-shadow:0 60px 90px -30px #000;transform:translateZ(-6px)}
.pg{position:absolute;inset:0;border-radius:6px 14px 14px 6px;background:#fbf8ef repeating-linear-gradient(transparent 0 58px,#c8d6ea 58px 61px);transform-origin:0 50%;display:flex;flex-direction:column;gap:5px;padding:70px 34px 0 76px;box-sizing:border-box;box-shadow:inset 40px 0 0 -38px #e8a0a0}
.pg i{font-style:normal;font-family:'Segoe Print','Comic Sans MS',cursive;font-size:38px;color:#2a3a8f;height:56px;line-height:56px;white-space:nowrap;transform:rotate(-1.5deg)}
.pg i:nth-child(2){text-decoration:line-through;color:#7a2a2a}
.cuaderno.pasa .pg{animation:pasa 1s cubic-bezier(.4,0,.2,1) var(--d) forwards}
@keyframes pasa{to{transform:rotateY(-172deg);filter:brightness(.7)}}
/* las notificaciones que no paran */
.notis{position:absolute;left:50%;top:44%;width:860px;margin-left:-430px;height:1300px}
.noti{position:absolute;left:0;right:0;top:calc(var(--i) * 118px);display:flex;align-items:center;gap:22px;padding:22px 28px;border-radius:30px;background:rgba(255,255,255,.95);color:#111;box-shadow:0 26px 50px -24px #000;opacity:0;transform:translateY(-140px) scale(.9) rotateX(-40deg)}
.noti i{width:72px;height:72px;border-radius:20px;background:#25d366;color:#fff;display:grid;place-items:center;flex:none}.noti i .ic{width:42px;height:42px}
.noti b{display:block;font-size:34px;text-align:left}.noti small{display:block;font-size:30px;color:#555;text-align:left;white-space:nowrap}
.llueven .noti{animation:llueve .5s cubic-bezier(.2,1.2,.3,1) calc(var(--i) * .22s) forwards}
@keyframes llueve{to{opacity:1;transform:none}}
.contador{position:absolute;right:-30px;top:-110px;width:150px;height:150px;border-radius:50%;background:#ff3b30;display:grid;place-items:center;font-size:70px;font-weight:800;color:#fff;box-shadow:0 20px 40px -14px #ff3b30;z-index:2;transform:scale(0);transition:transform .5s cubic-bezier(.2,1.5,.3,1)}
.llueven .contador{transform:scale(1)}
.atenua{opacity:.18;filter:blur(3px);transition:opacity .6s,filter .6s}
/* la app */
.esc-app{justify-content:flex-start;padding-top:96px;gap:34px}
.esc-app .con{font-size:44px;font-weight:700;color:rgba(255,255,255,.7);letter-spacing:.02em}
.esc-app .con b{color:#fff}
.esc-app h2{margin:0;font-size:84px;font-weight:800;letter-spacing:-.03em;line-height:1.02;white-space:nowrap}
.esc-app .celw{--s:2.3;transform:rotateY(32deg) rotateX(14deg) translateZ(-500px);opacity:0;transition:transform 1.1s cubic-bezier(.2,1,.3,1),opacity .5s}
.esc-app .celw.entra3d{transform:none;opacity:1}
.tk .pasos{display:none!important}
.tk .globo{max-width:none;padding:16px 26px;border-radius:24px}.tk .globo b{font-size:32px}
.tk .globo::after{width:20px;height:20px;margin-left:-10px}.tk .globo.arriba::after{bottom:-10px}.tk .globo.abajo::after{top:-10px}
.msg.yo .tx{white-space:normal;max-width:250px;margin:0 0 4px}
.barg.cero i{width:0!important}
/* el cierre */
.esc-fin{gap:34px;justify-content:flex-end;padding-bottom:330px}
.esc-fin .logo{font-size:150px;opacity:0;transform:scale(.6);transition:opacity .5s,transform .9s cubic-bezier(.2,1.4,.3,1)}
.esc-fin .logo.on{opacity:1;transform:none}
.esc-fin .f-cta{font-size:76px;font-weight:800;letter-spacing:-.02em;white-space:nowrap}
.esc-fin .f-url{font-size:64px;font-weight:800;padding:26px 54px;border-radius:999px;background:#fff;color:#11141d}
.esc-fin .orbita{position:absolute;left:0;right:0;top:0;height:52%;pointer-events:none;transform-style:preserve-3d}
.esc-fin .orbita i{position:absolute;left:50%;top:50%;width:120px;height:120px;margin:-60px;border-radius:34px;display:grid;place-items:center;background:var(--c);color:#fff;box-shadow:0 26px 50px -20px #000;animation:orbita 6s linear infinite;animation-delay:calc(var(--n) * -1s)}
.esc-fin .orbita i .ic{width:64px;height:64px}
@keyframes orbita{from{transform:rotateY(0) translateZ(400px) rotateY(0) rotateX(-8deg)}to{transform:rotateY(360deg) translateZ(400px) rotateY(-360deg) rotateX(-8deg)}}
</style>
</head>
<body>
<main class="tk">
${TIKTOKS.map(t => `<div class="tt" data-tt="${t.k}" style="display:none;--c:var(--${t.c})">
  <section class="esc esc-gancho">${t.escena}${t.gancho.map(([x, c]) => `<span class="w lin ${c}">${x}</span>`).join('')}<span class="preg">${t.pregunta}</span></section>
  <section class="esc esc-dolor"><div class="dolor">${t.dolor.map(x => `<span class="w">${x}</span>`).join('')}</div></section>
  <section class="esc esc-app"><span class="con">Con <b>miTextil</b></span><h2>${t.titulo}</h2>
    ${celular({ id: 'cel-' + t.k, ...t.cel }).replace('class="celw"', 'class="celw" data-demo="' + t.k + '"')}
    ${pasosHTML({ k: t.k, c: t.c, pasos: [['', '']] })}</section>
</div>`).join('')}
  <section class="esc esc-fin"><div class="orbita">${['ventas', 'contar', 'maquina', 'caja', 'usuarios', 'tienda'].map((n, i) => `<i style="--n:${i};--c:var(--${['ventas', 'stock', 'taller', 'caja', 'clientes', 'tienda'][i]})">${ic(n)}</i>`).join('')}</div>
    <a class="logo">mi<span>Textil</span></a><span class="w f-cta">Probalo 30 días gratis</span><span class="w f-url">mitextil.com</span></section>
</main>
<script>${BASE}
${MOTOR}
const K=${JSON.stringify(TIKTOKS.map(t => t.k))}.includes(location.hash.slice(1))?location.hash.slice(1):'plata';
const TT=document.querySelector('.tt[data-tt="'+K+'"]');TT.style.display='block';document.body.style.setProperty('--c',TT.style.getPropertyValue('--c'));
$$('.pant').forEach(p=>{const v=p.querySelector('.vista');v&&v.classList.add('on')});
$$('.hr').forEach(e=>e.textContent='9:41');
const esp=ms=>new Promise(ok=>setTimeout(ok,ms));
const esc=s=>{$$('.esc').forEach(e=>e.classList.remove('on'));const e=(s==='.esc-fin'?document:TT).querySelector(s);e.classList.add('on');return e};
function ajustar(){$$('.lin,.preg,.dolor .w,.esc-app h2,.f-cta').forEach(e=>{e.style.fontSize='';let f=parseFloat(getComputedStyle(e).fontSize);while(e.scrollWidth>940&&f>40){f-=4;e.style.fontSize=f+'px'}})}
async function palabras(e,ms=420){for(const w of $$('.w',e)){w.classList.add('on');await esp(ms)}}
function contar(el,a,b,ms,pre='$'){const t0=performance.now();return new Promise(ok=>{const f=n=>{const q=Math.min(1,(n-t0)/ms),v=Math.round(a+(b-a)*(1-Math.pow(1-q,3)));el.textContent=pre+v.toLocaleString('es-AR');q<1?requestAnimationFrame(f):ok()};requestAnimationFrame(f)})}
// lo que hace la app en cada video (con el mismo motor y los mismos globos que la landing)
const APP={
  plata:async x=>{x.ver('gasto');const bg=x.q('.barg');bg.classList.add('cero');await x.esp(900);bg.classList.remove('cero');await x.esp(1000);
    await x.mirar('.vista[data-v=gasto] .saldo','A dónde fue cada peso');await x.esp(1200);x.soltar();
    await x.tap('.b-mas .masb','Gastaste? Tocá +');x.abrir('.s-menu');await x.esp(450);await x.tap('.op-gas');x.cerrar('.s-menu');x.abrir('.s-gasto');await x.esp(450);
    await x.escribir('.s-gasto .monto b','120.000',70);await x.tap('.fo-tela','¿En qué? Tela');x.q('.fo-tela').classList.add('on');await x.tap('.s-gasto .guardar');x.cerrar('.s-gasto');
    await x.esp(300);x.mostrar('.vista[data-v=gasto] .nuevo');x.q('.vista[data-v=gasto] .sb').textContent='$405.500';x.q('.bg-tela').style.setProperty('--w','40%');x.q('.tela-n').textContent='$680.000';x.aviso('Salió $120.000 en Tela');await x.esp(1600)},
  cuaderno:async x=>{x.ver('deben');await x.esp(900);await x.mirar('.vista[data-v=deben] .saldo','Quién te debe, y cuánto');await x.esp(900);
    await x.mirar('.f-marta .chip','Marta: hace 4 meses');await x.esp(700);await x.tap('.f-marta .red','Un toque: WhatsApp');x.ver('wacob');await x.esp(500);x.mostrar('.msg.yo');
    await x.escribir('.msg.yo .tx','Hola Marta! Te escribo por los $340.000 que quedaron del pedido 🙂',38);await x.esp(400);x.aviso('Cobrale sin vueltas');await x.esp(1800)},
  mensajes:async x=>{x.ver('tienda');await x.esp(900);await x.tap('.tc-buzo','Tu cliente elige');x.abrir('.s-prenda');await x.esp(450);
    for(const [c,n] of [['.st-m','5'],['.st-l','3']]){await x.tap(c+' .mas');x.q(c).classList.add('cambio');x.q(c+' b').textContent=n}
    await x.tap('.s-prenda .agregar','Arma su pedido solo');x.cerrar('.s-prenda');x.mostrar('.verped');x.mostrar('.nbol');await x.esp(600);
    await x.tap('.verped');x.abrir('.s-carrito');await x.esp(500);await x.tap('.s-carrito .wa','Y te lo manda');x.cerrar('.s-carrito');x.ver('wa');await x.esp(400);x.mostrar('.msg');await x.esp(700);x.aviso('Pedido de $156.000, ya armado');await x.esp(1900)},
};
async function correr(){
  // 1) el gancho
  const g=esc('.esc-gancho');await esp(300);
  const ws=$$('.w',g);
  for(const w of ws){w.classList.add('on');if(w.classList.contains('l-cuenta'))await contar(w,0,3000000,1100);await esp(520)}
  if(K==='plata'){g.querySelector('.billetes').classList.add('vuelan')}
  if(K==='cuaderno'){const c=g.querySelector('.cuaderno');c.classList.add('on');await esp(400);c.classList.add('pasa')}
  if(K==='mensajes'){const n=g.querySelector('.notis');n.classList.add('llueven');contar(n.querySelector('.contador b'),0,87,2400,'').then(()=>{n.querySelector('.contador b').textContent='87'});n.querySelector('.contador b').textContent='0'}
  await esp(K==='plata'?700:1100);ws.forEach(w=>{w.classList.remove('on');w.classList.add('va')});
  if(K!=='plata')g.querySelector('.cuaderno,.notis').classList.add('atenua');
  await esp(450);const p=g.querySelector('.preg');p.classList.add('on');await esp(1500);
  // 2) el dolor
  const d=esc('.esc-dolor');await esp(200);await palabras(d,650);d.querySelector('.dolor').classList.add('tiembla');await esp(1100);
  // 3) la app
  const a=esc('.esc-app');const cw=a.querySelector('.celw');cw.style.setProperty('--s','2.3');await esp(80);cw.classList.add('entra3d');await esp(1000);
  await new Promise(ok=>{const M=motor(document.getElementById('cel-'+K),APP[K],null,ok);M.start()});
  // 4) el cierre
  const f=esc('.esc-fin');f.querySelector('.logo').classList.add('on');await esp(500);await palabras(f,500);await esp(2600);
  window.TERMINO=true;
}
(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{$$('.esc,.tt').forEach(e=>e.dataset.d=e.style.display);$$('.esc').forEach(e=>e.classList.add('on'));ajustar();$$('.esc').forEach(e=>e.classList.remove('on'));window.LISTO=true;window.empezar=()=>setTimeout(correr,300)});
</script>
</body>
</html>`
writeFileSync(new URL('./tiktok.html', import.meta.url), tiktok)
console.log('tiktok.html', (tiktok.length / 1024).toFixed(1), 'KB')

console.log('video.html', (video.length / 1024).toFixed(1), 'KB')
console.log('demo.html', (demo.length / 1024).toFixed(1), 'KB', existsSync(APP_PUBLIC) ? '(también en la app)' : '')
console.log('index.html', (html.length / 1024).toFixed(1), 'KB')
