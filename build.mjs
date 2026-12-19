// Landing de miTextil (mitextil.com). Se edita ESTE archivo y se corre `node build.mjs`:
// escribe index.html (no editarlo a mano). Mismo método que agendajuridica.com: el celular
// con la app de verdad (los mismos colores por sección) y un dedo que la usa, paso a paso.
import { writeFileSync } from 'node:fs'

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
  google: [],
}
const ic = (n, c = 'ic') => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n].map(d => `<path d="${d}"/>`).join('')}</svg>`
// La prenda dibujada como en la app: la remera pintada de su color.
const remera = (color, talle = '') => `<span class="prenda"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l6 2v5h-3v8a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1v-8h-3v-5l6 -2a3 3 0 0 0 6 0" fill="${color}" stroke="${color === '#f4f2ec' ? '#b9b6ad' : color}" stroke-width="1.4" stroke-linejoin="round"/></svg>${talle ? `<em>${talle}</em>` : ''}</span>`
const NEGRO = '#22242b', AZUL = '#2f5fb3', BLANCO = '#f4f2ec', BORDO = '#7d2331'

// ── Pantallas de la app (a 300 px de ancho) ──
const cab = (titulo, { num, accion, marca } = {}) => `<div class="cab"><b>${titulo}</b>${num != null ? `<span class="cnt">${num}</span>` : ''}<span class="sp"></span>${accion || ''}<i class="av">SR</i>${marca ? `<span class="agua">${ic(marca)}</span>` : ''}</div>`
const tabs = (lista) => `<div class="tabs">${lista.map(([t, n, on, c]) => `<span class="tab${on ? ' on' : ''}" style="--c:var(--${c})">${t}${n != null ? ` <em>${n}</em>` : ''}</span>`).join('')}</div>`
const fila = ({ cls = '', franja, nombre, sub, chip, chipT = 'rojo', cuando = '', cuandoT = 'rojo', accion, accionT = '', icono = 'check', izq = '' }) => `
<div class="fila ${cls}" style="--f:var(--${franja})">${izq}<div class="fi"><b>${nombre}</b>${sub ? `<small>${sub}</small>` : ''}${chip ? `<span class="lin"><em class="chip ${chipT}">${chip}</em>${cuando ? `<small class="${cuandoT}">${cuando}</small>` : ''}</span>` : ''}</div>${accion ? `<span class="acc ${accionT}"><i class="red">${ic(icono)}</i><small>${accion}</small></span>` : ''}</div>`
const barra = () => `<nav class="barra">
  <span class="bi b-hoy">${ic('home')}<small>Hoy</small></span>
  <span class="bi b-ventas">${ic('ventas')}<small>Ventas</small><i class="bdg">9+</i></span>
  <span class="bi b-mas"><i class="masb">${ic('mas')}</i></span>
  <span class="bi b-caja">${ic('caja')}<small>Caja</small></span>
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
    ${tabs([['Fabricar', 3, 1, 'taller'], ['Entregar', 2, 0, 'verde'], ['Clientes', 5, 0, 'clientes']])}
    <div class="hoja">
      ${conNuevo ? fila({ cls: 'nuevo oculto', franja: 'ventas', nombre: 'Moda Sur', sub: '10 u. · Buzo canguro Negro', chip: 'Falta $195.000', cuando: 'nuevo', cuandoT: 'suave', accion: 'Listo' }) : ''}
      ${fila({ cls: 'f-moda', franja: 'ventas', nombre: conNuevo ? 'Textiles del Once' : 'Moda Sur', sub: conNuevo ? '15 u. · Campera inflable' : '10 u. · Buzo canguro Negro', chip: conNuevo ? 'Falta $275.000' : 'Falta $195.000', cuando: 'hoy', accion: 'Listo' })}
      ${fila({ franja: 'sem-amar', nombre: 'Mayorista El Abasto', sub: '20 u. · Buzo medio cierre', chip: 'Falta $420.000', cuando: 'mar 22', cuandoT: 'suave', accion: 'Listo' })}
      ${fila({ franja: 'borde', nombre: 'Indumentaria Flores', sub: '12 u. · Remera oversize', chip: 'Pagado', chipT: 'verde', accion: 'Listo' })}
    </div></div>`,
  entregar: () => `<div class="vista" data-v="entregar" data-m="ventas">
    ${cab('Ventas', { num: 13, marca: 'ventas' })}
    ${tabs([['Fabricar', 3, 0, 'taller'], ['Entregar', 2, 1, 'verde'], ['Clientes', 5, 0, 'clientes']])}
    <div class="hoja">
      ${fila({ cls: 'f-moda', franja: 'ventas', nombre: 'Moda Sur', sub: '10 u. · Buzo canguro Negro', chip: 'Debe $195.000', cuando: 'hoy', accion: 'Entregar', icono: 'camion', accionT: 'verdeacc' })}
      ${fila({ franja: 'borde', nombre: 'Local La Ganga', sub: '8 u. · Remera oversize', chip: 'Pagado', chipT: 'verde', accion: 'Entregar', icono: 'camion', accionT: 'verdeacc' })}
    </div></div>`,
  stock: () => `<div class="vista" data-v="stock" data-m="stock">
    ${cab('Stock', { accion: `<span class="hb">${ic('entro')}Entró</span>`, marca: 'caja2' })}
    ${tabs([['Qué hay', 8, 1, 'stock'], ['Productos', 3, 0, 'stock'], ['Saldos', 0, 0, 'stock']])}
    <div class="hoja">
      <div class="busca"><span class="bx">${ic('buscar')}</span><span class="rep">${ic('alerta')}Para reponer 2</span></div>
      ${fila({ cls: 'f-buzo', franja: 'sem-rojo', izq: remera(NEGRO, 'M'), nombre: 'Buzo canguro friza', chip: 'Falta', cuando: 'Negro · M · Taller', cuandoT: 'suave', accion: '' }).replace('</div></div>', `</div><span class="num rojo"><b class="nb">0</b><small>quedan</small></span></div>`)}
      ${fila({ franja: 'sem-amar', izq: remera(AZUL, 'L'), nombre: 'Campera rompeviento', chip: 'Poco', chipT: 'ambar', cuando: 'Azul · L · Taller', cuandoT: 'suave' }).replace('</div></div>', `</div><span class="num"><b>3</b><small>quedan</small></span></div>`)}
      ${fila({ franja: 'borde', izq: remera(BLANCO, 'S'), nombre: 'Remera oversize', chip: 'Hay', chipT: 'verde', cuando: 'Blanco · S · Local', cuandoT: 'suave' }).replace('</div></div>', `</div><span class="num"><b>24</b><small>quedan</small></span></div>`)}
      <div class="atajos"><span class="at at-contar"><i>${ic('contar')}</i>Contar</span><span class="at"><i>${ic('mas')}</i>Producto</span><span class="at"><i>${ic('caja2')}</i>Lugar</span></div>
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

// Hojas que suben desde abajo, como en la app.
const H = {
  menu: () => `<div class="hj s-menu"><p class="ht">¿Qué hacés?</p><div class="ops">
    <span class="op op-ped" style="--c:var(--ventas)"><i>${ic('ventas')}</i>Pedido</span>
    <span class="op" style="--c:var(--caja)"><i>${ic('entro')}</i>Cobré</span>
    <span class="op" style="--c:var(--rojo)"><i>${ic('salio')}</i>Gasté</span></div></div>`,
  pedido: () => `<div class="hj s-ped"><p class="ht">Pedido nuevo<i class="cx">${ic('x')}</i></p>
    <small class="lb">¿Quién?</small><span class="campo f-cli" data-ph="Nombre del cliente"></span>
    <small class="lb">¿Qué lleva?</small>
    <div class="renglon oculto">${remera(NEGRO, 'M')}<b>Buzo canguro · Negro M</b><span class="cant"></span></div>
    <span class="mas-prenda">${ic('mas')}Prenda</span>
    <div class="total oculto"><small>Total</small><b>$195.000</b></div>
    <span class="bt guardar" style="--c:var(--ventas)">${ic('check')}Guardar</span></div>`,
  contar: () => `<div class="hj s-contar"><p class="ht">Contar lo que hay<i class="cx">${ic('x')}</i></p>
    <div class="c1"><small class="lb">¿Qué prenda contás?</small><div class="tiles">
      <span class="tl t-buzo">${remera(NEGRO)}<span><b>Buzo</b><small>Había 31</small></span></span>
      <span class="tl">${remera(AZUL)}<span><b>Campera</b><small>Había 36</small></span></span>
      <span class="tl">${remera(BLANCO)}<span><b>Remera</b><small>Había 20</small></span></span>
      <span class="tl nueva">${ic('mas')}Prenda nueva</span></div></div>
    <div class="c2"><div class="cp">${remera(NEGRO)}<span><b>Buzo canguro friza</b><small>Negro</small></span></div>
      <div class="talles"><span class="tc c-m"><small>M</small><b>0</b></span><span class="tc c-l"><small>L</small><b>4</b></span><span class="tc c-xl"><small>XL</small><b>2</b></span></div>
      <span class="bt guardar" style="--c:var(--stock)">${ic('check')}Guardar</span></div></div>`,
  ficha: (modo) => `<div class="hj s-ficha"><p class="ht">Moda Sur<i class="cx">${ic('x')}</i></p>
    <div class="tres"><span><small>Total</small><b>$195.000</b></span><span class="vd"><small>Cobrado</small><b>$0</b></span><span class="rj"><small>Debe</small><b>$195.000</b></span></div>
    <div class="renglon">${remera(NEGRO)}<b><em>10</em> Buzo canguro Negro</b><small>$195.000</small></div>
    ${modo === 'fabricar' ? `<span class="bt mandar" style="--c:var(--taller)">${ic('maquina')}Mandar al taller</span>` : ''}
    <div class="dos"><span class="bt cobrar" style="--c:var(--caja)">${ic('caja')}Cobrar</span><span class="bt claro">${ic('lapiz')}Editar</span></div></div>`,
  mandar: () => `<div class="hj s-mandar"><p class="ht">Mandar al taller<i class="cx">${ic('x')}</i></p>
    <div class="espara"><i>${ic('ventas')}</i><span><small>Es para</small><b>Moda Sur</b></span></div>
    <small class="lb">¿Qué y cuántas?</small>
    <div class="renglon">${remera(NEGRO, 'M')}<b>Buzo canguro · Negro M</b><span class="cant">10</span></div>
    <span class="bt mandar" style="--c:var(--taller)">${ic('maquina')}Mandar</span></div>`,
  cobrar: () => `<div class="hj s-cobrar"><p class="ht">Cobrar a Moda Sur<i class="cx">${ic('x')}</i></p>
    <small class="lb">¿Cuánto te dio?</small><div class="monto">$<b></b></div>
    <div class="formas"><span class="fo ef">Efectivo</span><span class="fo">Transferencia</span></div>
    <span class="bt guardar" style="--c:var(--caja)">${ic('check')}Guardar</span></div>`,
}

const celular = ({ id, vistas, hojas = [], f = '0.62', fd = '0.78' }) => `
<div class="celw" data-f="${f}" data-fd="${fd}"><div class="cel" id="${id}"><div class="pant" data-m="hoy">
  <div class="estado"><span class="hr">9:41</span><span class="se"><i></i><i></i><i></i><b></b></span></div><div class="isla"></div>
  ${vistas.join('')}
  ${barra()}
  <div class="velo"></div>${hojas.join('')}
  <div class="aviso"></div><div class="dedo"></div><div class="home"></div>
</div></div></div>`

// ── Las demos: qué se ve en el celular y los 3 pasos que lo cuentan ──
const DEMOS = [
  { k: 'pedido', t: 'Anotar un pedido', corto: 'Vender', c: 'ventas', icono: 'ventas',
    pasos: [['Tocás +', 'El botón rojo de abajo, siempre a mano.'], ['Elegís quién y qué', 'El cliente y las prendas, con talle y color.'], ['Guardás', 'Ya está en Ventas, con lo que falta cobrar.']],
    cel: { vistas: [V.hoy(), V.ventas(true)], hojas: [H.menu(), H.pedido()] } },
  { k: 'contar', t: 'Contar el stock', corto: 'Contar', c: 'stock', icono: 'contar',
    pasos: [['Tocás Contar', 'En Stock, abajo.'], ['Elegís la prenda', 'Se ve dibujada, con su color.'], ['Escribís cuántas hay', 'Talle por talle. La cuenta la hace la app.']],
    cel: { vistas: [V.stock()], hojas: [H.contar()] } },
  { k: 'taller', t: 'Mandar al taller', corto: 'Fabricar', c: 'taller', icono: 'maquina',
    pasos: [['Abrís el pedido', 'El que hay que fabricar.'], ['Tocás Mandar al taller', 'Las prendas ya vienen puestas.'], ['Cuando vuelve, Listo', 'El pedido pasa solo a Entregar.']],
    cel: { vistas: [V.ventas(false), V.taller()], hojas: [H.ficha('fabricar'), H.mandar()] } },
  { k: 'cobrar', t: 'Cobrar', corto: 'Cobrar', c: 'caja', icono: 'caja',
    pasos: [['Abrís el pedido', 'En Entregar ves quién te debe.'], ['Ponés cuánto te dio', 'Efectivo o transferencia.'], ['Listo, entró a la Caja', 'Y la deuda del cliente se descuenta.']],
    cel: { vistas: [V.entregar(), V.caja()], hojas: [H.ficha('entregar'), H.cobrar()] } },
]

const CSS = `
/* VOICE  fabricante a fabricante, voseo, frases cortas, nada de jerga
   PICTURE el celular con la app real y un dedo que la usa; cada sección de la app con su color
   COLOUR el oscuro de la app (tinta azulada con la luz del logo) y el crema de la hoja; un color por módulo
   TYPE   DM Sans en todo (la de la app) */
:root{--tinta:#1b1d24;--suave:#5d5f68;--fondo:#f5f4f0;--borde:#e4e2dc;--papel:#fff;--crema:#f4f1ea;--marca:#dc3f4a;
--ventas:#c8333d;--stock:#2f6fae;--taller:#a86400;--caja:#1f7a45;--clientes:#6d4aa8;--verde:#1f7a45;--rojo:#c62828;
--sem-rojo:#d32f2f;--sem-amar:#e0a100;--curva:cubic-bezier(.22,1,.36,1)}
*{box-sizing:border-box;min-width:0}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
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
.sl{position:relative;isolation:isolate;min-height:100vh;min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding:80px 18px 28px;overflow:hidden}
.osc{color:var(--crema);background:radial-gradient(120% 90% at 50% 0%,#262b3d 0%,#11141d 62%,#0a0c12 100%)}
.osc::before{content:"";position:absolute;inset:-20%;z-index:-1;background:radial-gradient(28% 24% at 22% 26%,rgba(255,107,107,.22),transparent 70%),radial-gradient(30% 26% at 80% 70%,rgba(66,165,245,.2),transparent 70%),radial-gradient(22% 20% at 60% 18%,rgba(181,139,234,.16),transparent 70%);animation:deriva 18s ease-in-out infinite alternate}
@keyframes deriva{to{transform:translate(4%,-3%) rotate(4deg) scale(1.06)}}
.in{width:100%;max-width:1140px;margin:0 auto;position:relative}
h1,h2,h3{margin:0;text-wrap:balance;letter-spacing:-.025em}
h1{font-size:clamp(34px,9.4vw,64px);line-height:1.02;font-weight:800}
h2{font-size:clamp(30px,7.6vw,50px);line-height:1.05;font-weight:800}
h1 .ln,h2 .ln{display:block;white-space:nowrap}
.grad{background:linear-gradient(90deg,#FF8A80,#C3A2F2 50%,#6FB6F7);-webkit-background-clip:text;background-clip:text;color:transparent}
.lead{margin:14px 0 0;font-size:clamp(17px,4.4vw,20px);color:rgba(244,241,234,.72);max-width:520px}
.k{display:inline-block;font-size:12.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--suave);margin-bottom:10px}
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
.chipf{position:absolute;display:none;align-items:center;gap:10px;padding:11px 15px;border-radius:16px;background:rgba(255,255,255,.96);color:var(--tinta);font-weight:700;font-size:15px;box-shadow:0 18px 40px -12px rgba(0,0,0,.55);animation:flota 6s ease-in-out infinite;z-index:3;white-space:nowrap}
.chipf i{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;color:#fff;background:var(--c)}
.chipf i .ic{width:18px;height:18px}
.chipf small{display:block;font-weight:500;color:var(--suave);font-size:12.5px;line-height:1.2}
@keyframes flota{50%{transform:translateY(-12px)}}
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
.atajos{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:auto;padding-bottom:8px}
.at{display:flex;align-items:center;justify-content:center;gap:6px;height:40px;border-radius:14px;background:#fff;box-shadow:0 0 0 1px var(--borde);font-weight:800;font-size:12.5px;transition:transform .2s}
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
.pant[data-m=hoy] .b-hoy,.pant[data-m=ventas] .b-ventas,.pant[data-m=caja] .b-caja,.pant[data-m=stock] .b-masmenu,.pant[data-m=taller] .b-masmenu{background:rgba(255,255,255,.12);color:#fff}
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
@keyframes onda{from{opacity:1;transform:scale(.6)}to{opacity:0;transform:scale(2.1)}}
/* cómo se usa */
.como{background:var(--fondo)}
.como .in{display:grid;gap:14px;justify-items:center}
.como .cab2{text-align:center}
.pest{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;max-width:440px}
.pe{display:flex;align-items:center;gap:9px;height:50px;padding:0 12px;border:0;border-radius:16px;background:#fff;box-shadow:0 0 0 1px var(--borde);font:700 15px 'DM Sans',sans-serif;color:var(--tinta);cursor:pointer;text-align:left;white-space:nowrap;transition:background .3s,color .3s,box-shadow .3s,transform .2s}
.pe i{width:30px;height:30px;border-radius:10px;display:grid;place-items:center;background:color-mix(in srgb,var(--c) 12%,#fff);color:var(--c);flex:none;transition:background .3s,color .3s}.pe i .ic{width:17px;height:17px}
.pe:hover{transform:translateY(-1px)}
.pe.on{background:var(--c);color:#fff;box-shadow:0 12px 24px -12px var(--c)}.pe.on i{background:rgba(255,255,255,.2);color:#fff}
.escena{display:grid;justify-items:center}
.escena>.celw{grid-area:1/1;opacity:0;transform:translateY(10px);transition:opacity .45s,transform .45s var(--curva);pointer-events:none}
.escena>.celw.on{opacity:1;transform:none}
.pasos{list-style:none;margin:0;padding:0;display:grid;gap:6px;width:100%;max-width:440px}
.pasos li{display:none;grid-template-columns:auto 1fr;gap:12px;align-items:center;padding:10px 14px;border-radius:16px;transition:background .4s,box-shadow .4s}
.pasos li.on{display:grid;background:#fff;box-shadow:0 0 0 1px var(--borde),0 10px 24px -16px rgba(0,0,0,.3)}
.pasos .n{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:15px;color:#fff;background:var(--c)}
.pasos b{display:block;font-size:17px;line-height:1.25}.pasos small{display:block;color:var(--suave);font-size:14.5px;line-height:1.35}
.pe .lg{display:none}
@media (min-width:520px){.pe .lg{display:inline}.pe .cr{display:none}}
.grupo-pasos{display:none}.grupo-pasos.on{display:grid}
/* arrancar */
.arr{background:#fff}
.arr .in{display:grid;gap:26px;justify-items:center;text-align:center}
.tres-pasos{display:grid;gap:12px;width:100%;max-width:980px}
.tp{display:flex;align-items:center;gap:14px;padding:16px;border-radius:22px;background:var(--fondo);text-align:left}
.tp i{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:var(--c);color:#fff;flex:none;box-shadow:0 10px 22px -12px var(--c)}.tp i .ic{width:26px;height:26px}
.tp b{display:block;font-size:18px}.tp small{display:block;color:var(--suave);font-size:15px;line-height:1.4}
.tp .nn{font-size:13px;font-weight:800;color:var(--c);letter-spacing:.08em}
/* precios */
.precios{background:var(--fondo)}
.precios .in{display:grid;gap:22px;justify-items:center;text-align:center}
.planes{display:grid;gap:12px;width:100%;max-width:1020px}
.plan{position:relative;display:flex;flex-direction:column;gap:6px;padding:22px;border-radius:24px;background:#fff;box-shadow:0 0 0 1px var(--borde);text-align:left}
.plan.dest{background:linear-gradient(160deg,#262b3d,#11141d);color:var(--crema);box-shadow:0 30px 60px -30px rgba(17,20,29,.8)}
.plan .tag{position:absolute;top:18px;right:18px;font-size:12px;font-weight:800;padding:4px 10px;border-radius:99px;background:var(--marca);color:#fff}
.plan h3{font-size:18px}.plan .pr{font-size:38px;font-weight:800;letter-spacing:-.03em;line-height:1.1}.plan .pr small{font-size:16px;font-weight:600;opacity:.7}
.plan p{margin:0;color:var(--suave);font-size:15px}.plan.dest p{color:rgba(244,241,234,.7)}
.plan ul{list-style:none;margin:8px 0 14px;padding:0;display:grid;gap:7px;font-size:15px}
.plan li{display:flex;gap:8px;align-items:center}.plan li .ic{width:18px;height:18px;color:var(--verde);stroke-width:2.6}.plan.dest li .ic{color:#5ee0a0}
.plan .cta,.plan .sec{margin-top:auto;width:100%}
.plan .sec{border-color:var(--borde);color:var(--tinta)}
.fin .in{display:grid;gap:18px;justify-items:center;text-align:center}
footer{padding:26px 18px 34px;text-align:center;color:rgba(244,241,234,.55);font-size:14px;background:#0a0c12}
footer .logo{font-size:18px}
@media (min-width:640px){.tres-pasos{grid-template-columns:repeat(3,1fr)}.tp{flex-direction:column;text-align:center;padding:24px 18px}.planes{grid-template-columns:repeat(3,1fr)}}
@media (min-width:960px){
  .top nav{display:flex}.top .cta{margin-left:0}
  .hero{grid-template-columns:1.1fr .9fr;text-align:left;justify-items:start;gap:40px;align-items:center}
  .hero .lead{margin-left:0}.hero .ctas{justify-content:flex-start}
  .hero .celw{justify-self:center}
  .chipf{display:flex}
  .como .in{grid-template-columns:minmax(0,480px) auto;justify-content:center;align-items:center;justify-items:start;column-gap:110px;row-gap:16px}
  .como .cab2{text-align:left;grid-column:1}
  .como .escena{grid-column:2;grid-row:1/span 3}
  .pasos li{display:grid}.pasos li:not(.on){opacity:.55}
  .pest,.pasos{max-width:470px;grid-column:1}
}
@media (max-width:959px) and (max-height:700px){.sl{padding-top:70px;padding-bottom:16px}.como .k,.hero .k{display:none}.pe{height:44px}.como .in{gap:10px}h2{font-size:28px}}
@media (max-width:380px){.cta{padding:0 20px;font-size:16px}.sec{padding:0 16px;font-size:15px}.pe{font-size:14px;padding:0 9px;gap:7px}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.rv{opacity:1;transform:none}}
`

const pasosHTML = (d) => `<ol class="pasos grupo-pasos${d.k === 'pedido' ? ' on' : ''}" data-demo="${d.k}" style="--c:var(--${d.c})">${d.pasos.map(([t, s], i) => `<li${i === 0 ? ' class="on"' : ''}><span class="n">${i + 1}</span><span><b>${t}</b><small>${s}</small></span></li>`).join('')}</ol>`

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>miTextil — Tu fábrica ordenada, en el celular</title>
<meta name="description" content="Pedidos, stock, taller y caja de tu fábrica de ropa, en el celular. Tan simple que lo usás desde el primer día. 30 días gratis.">
<meta property="og:title" content="miTextil — Tu fábrica ordenada, en el celular">
<meta property="og:description" content="Pedidos, stock, taller y caja, en un solo lugar. 30 días gratis.">
<meta property="og:url" content="https://mitextil.com">
<meta name="theme-color" content="#11141d">
<link rel="icon" type="image/png" href="${APP}/icons/icon-192.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400..800&display=swap" rel="stylesheet">
<style>${CSS.replace(/\n\s*/g, '\n').trim()}</style>
</head>
<body>
<header class="top">
  <a class="logo" href="/">mi<span>Textil</span></a>
  <nav aria-label="Secciones"><a href="#como">Cómo se usa</a><a href="#arrancar">Cómo arrancás</a><a href="#precios">Precios</a></nav>
  <a class="cta chica" href="${APP}">Probar gratis</a>
</header>
<main>
<section class="sl osc" id="inicio">
  <div class="in hero">
    <div>
      <span class="k rv">Para fábricas y talleres de ropa</span>
      <h1 class="rv" style="--d:.08s"><span class="ln">Tu fábrica ordenada,</span><span class="ln grad">en el celular.</span></h1>
      <p class="lead rv" style="--d:.16s">Pedidos, stock, taller y caja.<br>Fácil desde el primer día.</p>
      <div class="ctas rv" style="--d:.24s"><a class="cta" href="${APP}">Probar gratis 30 días</a><a class="sec dsk" href="#como">Ver cómo se usa</a></div>
    </div>
    <div class="rv" style="--d:.2s;position:relative">
      <span class="chipf" style="--c:var(--ventas);left:-215px;top:20%"><i>${ic('ventas')}</i><span>Pedido anotado<small>Moda Sur · 10 buzos</small></span></span>
      <span class="chipf" style="--c:var(--caja);right:-150px;top:58%;animation-delay:-3s"><i>${ic('entro')}</i><span>Entró $195.000<small>Efectivo</small></span></span>
      ${celular({ id: 'cel-hero', vistas: [V.hoy(), V.ventas(false), V.stock(), V.caja()], f: '0.5', fd: '0.8' })}
    </div>
  </div>
</section>

<section class="sl como" id="como">
  <div class="in">
    <div class="cab2"><span class="k rv">Mirá cómo se usa</span><h2 class="rv" style="--d:.08s"><span class="ln">Cada cosa,</span><span class="ln">en tres toques.</span></h2></div>
    <div class="pest rv" style="--d:.14s" role="tablist" aria-label="Qué querés hacer">
      ${DEMOS.map((d, i) => `<button class="pe${i === 0 ? ' on' : ''}" role="tab" aria-selected="${i === 0}" data-demo="${d.k}" style="--c:var(--${d.c})"><i>${ic(d.icono)}</i><span class="lg">${d.t}</span><span class="cr">${d.corto}</span></button>`).join('')}
    </div>
    <div class="escena rv" style="--d:.2s">
      ${DEMOS.map((d, i) => celular({ id: 'cel-' + d.k, ...d.cel, f: '0.5', fd: '0.8' }).replace('class="celw"', `class="celw${i === 0 ? ' on' : ''}" data-demo="${d.k}"`)).join('')}
    </div>
    ${DEMOS.map(pasosHTML).join('')}
  </div>
</section>

<section class="sl arr" id="arrancar">
  <div class="in">
    <div><span class="k rv">Cómo arrancás</span><h2 class="rv" style="--d:.08s"><span class="ln">Hoy mismo,</span><span class="ln">sin instalar nada.</span></h2></div>
    <div class="tres-pasos">
      <div class="tp rv" style="--c:var(--marca);--d:.12s"><i>${ic('usuarios')}</i><span><span class="nn">PASO 1</span><b>Entrás con Google</b><small>Desde el celular o la compu. Sin tarjeta.</small></span></div>
      <div class="tp rv" style="--c:var(--stock);--d:.2s"><i>${ic('contar')}</i><span><span class="nn">PASO 2</span><b>Contás lo que tenés</b><small>Prenda por prenda, talle por talle.</small></span></div>
      <div class="tp rv" style="--c:var(--ventas);--d:.28s"><i>${ic('ventas')}</i><span><span class="nn">PASO 3</span><b>Anotás tu primer pedido</b><small>Y ya sabés qué entregar y quién te debe.</small></span></div>
    </div>
    <a class="cta rv" style="--d:.34s" href="${APP}">Empezar gratis</a>
  </div>
</section>

<section class="sl precios" id="precios">
  <div class="in">
    <div><span class="k rv">Precios</span><h2 class="rv" style="--d:.08s"><span class="ln">Simple,</span><span class="ln">sin sorpresas.</span></h2></div>
    <div class="planes">
      <div class="plan rv" style="--d:.1s"><h3>Prueba</h3><div class="pr">$0</div><p>30 días con todo, sin tarjeta.</p>
        <ul><li>${ic('check')}Pedidos, stock, taller y caja</li><li>${ic('check')}En el celular y en la compu</li><li>${ic('check')}Tus datos quedan si seguís</li></ul>
        <a class="sec" href="${APP}">Probar gratis</a></div>
      <div class="plan dest rv" style="--d:.18s"><span class="tag">El más elegido</span><h3>Pro</h3><div class="pr">$69.000 <small>/mes</small></div><p>Un precio por fábrica, todo incluido.</p>
        <ul><li>${ic('check')}Todo lo de la prueba</li><li>${ic('check')}Tu equipo, cuando quieras sumarlo</li><li>${ic('check')}Ayuda por WhatsApp</li><li>${ic('check')}Cancelás cuando quieras</li></ul>
        <a class="cta" href="${APP}">Empezar 30 días gratis</a></div>
      <div class="plan rv" style="--d:.26s"><h3>Llave en mano</h3><div class="pr">A medida</div><p>Lo dejamos andando por vos.</p>
        <ul><li>${ic('check')}Cargamos tus prendas y tu stock</li><li>${ic('check')}Te enseñamos en tu fábrica</li><li>${ic('check')}Ayuda directa</li></ul>
        <a class="sec" href="${WA('Hola, quiero info sobre el plan Llave en mano de miTextil.')}" ${AFUERA}>${ic('wa')}Hablar por WhatsApp</a></div>
    </div>
  </div>
</section>

<section class="sl osc fin" style="min-height:70svh">
  <div class="in">
    <h2 class="rv"><span class="ln">Dejá el cuaderno.</span><span class="ln grad">Probalo hoy.</span></h2>
    <p class="lead rv" style="--d:.1s;margin-left:auto;margin-right:auto">30 días gratis. Sin tarjeta.</p>
    <a class="cta rv" style="--d:.18s" href="${APP}">Empezar gratis con Google</a>
  </div>
</section>
</main>
<footer><a class="logo" href="/">mi<span>Textil</span></a><div>© 2026 miTextil · Para fábricas de ropa</div></footer>
<script>${JS()}</script>
</body>
</html>
`

function JS() {
  return String.raw`
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
// el celular se achica según el alto de la pantalla
function fit(){const d=innerWidth>=960;$$('.celw').forEach(c=>{const f=parseFloat(d?c.dataset.fd:c.dataset.f);const s=Math.min(d?1:.92,(innerHeight*f*(!d&&innerHeight<700?.84:1))/650,(innerWidth-36)/320);c.style.setProperty('--s',s.toFixed(3))})}
fit();addEventListener('resize',fit);
// aparece al llegar
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('vis')}),{threshold:.18});$$('.sl').forEach(s=>io.observe(s));
// la hora del celular es la de quien mira
(function hora(){const d=new Date(),t=d.getHours()+':'+String(d.getMinutes()).padStart(2,'0');$$('.hr').forEach(e=>e.textContent=t);setTimeout(hora,60000-d.getSeconds()*1000)})();

// ── el motor de las demos: un guion por celular, que se repite mientras se ve ──
function motor(cel,guion,onPaso){
  const pant=cel.querySelector('.pant'),orig=pant.innerHTML;let tk={v:false};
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
      aviso(txt){const a=q('.aviso');a.textContent=txt;setTimeout(()=>a.classList.add('on'),q('.hj.on')?0:380);setTimeout(()=>a.classList.remove('on'),2600)},
      async tap(s){const el=q(s),d=q('.dedo');const r=el.getBoundingClientRect(),p=pant.getBoundingClientRect(),k=p.width/pant.offsetWidth||1;
        d.style.opacity=1;d.style.transform='translate('+((r.left+r.width/2-p.left)/k).toFixed(1)+'px,'+((r.top+r.height/2-p.top)/k).toFixed(1)+'px)';
        await x.esp(780);d.classList.remove('toca');void d.offsetWidth;d.classList.add('toca');el.classList.add('apretado');await x.esp(220);el.classList.remove('apretado');await x.esp(180)},
      async escribir(s,txt,ms=95){const el=q(s);el.classList.add('escribe');el.textContent='';for(const ch of txt){el.textContent+=ch;await x.esp(ms)}await x.esp(250);el.classList.remove('escribe')},
    };return x}
  return{
    start(){if(tk.v)return;tk={v:true};const t=tk;(async()=>{while(t.v){pant.innerHTML=orig;const x=api(t);try{await guion(x);await x.esp(2400)}catch(e){if(e!=='fin')console.error('demo',e);return}}})()},
    stop(){tk.v=false;pant.innerHTML=orig;const v=pant.querySelector('.vista');if(v){v.classList.add('on');pant.dataset.m=v.dataset.m}},
  }
}

const GUION={
  hero:async x=>{x.ver('hoy');await x.esp(2600);await x.tap('.cf-ent');x.ver('ventas');await x.esp(2400);await x.tap('.b-masmenu');x.ver('stock');await x.esp(2400);await x.tap('.b-caja');x.ver('caja');await x.esp(2400);await x.tap('.b-hoy')},
  pedido:async x=>{x.ver('hoy');x.paso(0);await x.esp(900);await x.tap('.b-mas .masb');x.abrir('.s-menu');await x.esp(650);await x.tap('.op-ped');x.cerrar('.s-menu');x.abrir('.s-ped');x.paso(1);await x.esp(650);
    await x.tap('.f-cli');await x.escribir('.f-cli','Moda Sur');await x.tap('.mas-prenda');x.mostrar('.s-ped .renglon');await x.esp(350);await x.tap('.s-ped .cant');await x.escribir('.s-ped .cant','10',160);x.mostrar('.total');
    x.paso(2);await x.esp(500);await x.tap('.s-ped .guardar');x.cerrar('.s-ped');x.ver('ventas');await x.esp(350);x.mostrar('.vista[data-v=ventas] .nuevo');x.aviso('Pedido de Moda Sur anotado');await x.esp(1800)},
  contar:async x=>{x.ver('stock');x.paso(0);await x.esp(900);await x.tap('.at-contar');x.abrir('.s-contar');x.paso(1);await x.esp(700);await x.tap('.t-buzo');x.q('.s-contar').classList.add('paso2');x.paso(2);await x.esp(500);
    for(const [c,n] of [['.c-m','12'],['.c-l','8'],['.c-xl','5']]){await x.tap(c);x.q(c).classList.add('cambio');await x.escribir(c+' b',n,170)}
    await x.esp(300);await x.tap('.s-contar .guardar');x.cerrar('.s-contar');const nb=x.q('.f-buzo .nb');nb.textContent='12';nb.parentNode.classList.remove('rojo');x.q('.f-buzo').style.setProperty('--f','var(--borde)');x.q('.f-buzo .chip').className='chip verde';x.q('.f-buzo .chip').textContent='Hay';x.aviso('Buzo canguro: hay 25');await x.esp(1800)},
  taller:async x=>{x.ver('ventas');x.paso(0);await x.esp(900);await x.tap('.f-moda');x.abrir('.s-ficha');await x.esp(700);x.paso(1);await x.tap('.s-ficha .mandar');x.cerrar('.s-ficha');x.abrir('.s-mandar');await x.esp(900);await x.tap('.s-mandar .mandar');x.cerrar('.s-mandar');
    x.ver('taller');await x.esp(300);x.mostrar('.vista[data-v=taller] .nuevo');x.aviso('Moda Sur: va para el taller');x.paso(2);await x.esp(1800);await x.tap('.vista[data-v=taller] .nuevo .red');x.q('.vista[data-v=taller] .nuevo').classList.add('lista');x.aviso('Lista · Moda Sur pasó a Entregar');await x.esp(1800)},
  cobrar:async x=>{x.ver('entregar');x.paso(0);await x.esp(900);await x.tap('.f-moda');x.abrir('.s-ficha');await x.esp(700);await x.tap('.s-ficha .cobrar');x.cerrar('.s-ficha');x.abrir('.s-cobrar');x.paso(1);await x.esp(650);
    await x.escribir('.monto b','195.000',120);await x.tap('.fo.ef');x.q('.fo.ef').classList.add('on');x.paso(2);await x.esp(400);await x.tap('.s-cobrar .guardar');x.cerrar('.s-cobrar');x.ver('caja');await x.esp(350);x.mostrar('.vista[data-v=caja] .nuevo');x.q('.sb').textContent='$380.000';x.aviso('Entró $195.000 de Moda Sur');await x.esp(1800)},
};

// cada celular corre solo mientras se ve (y, en Cómo se usa, si es el de la pestaña elegida)
const M={};
function pasoDe(k){return i=>{const ol=document.querySelector('.pasos[data-demo="'+k+'"]');ol&&$$('li',ol).forEach((l,j)=>l.classList.toggle('on',j===i))}}
M.hero=motor(document.getElementById('cel-hero'),GUION.hero);
['pedido','contar','taller','cobrar'].forEach(k=>M[k]=motor(document.getElementById('cel-'+k),GUION[k],pasoDe(k)));
$$('.pant').forEach(p=>{const v=p.querySelector('.vista');v&&v.classList.add('on')});
let activa='pedido';const vis={};
function actualizar(){if(RM)return;M.hero[vis.hero?'start':'stop']();['pedido','contar','taller','cobrar'].forEach(k=>M[k][vis.como&&k===activa?'start':'stop']())}
const io2=new IntersectionObserver(es=>{es.forEach(e=>vis[e.target.dataset.mira]=e.isIntersecting);actualizar()},{threshold:.35});
document.getElementById('inicio').dataset.mira='hero';document.getElementById('como').dataset.mira='como';
io2.observe(document.getElementById('inicio'));io2.observe(document.getElementById('como'));
$$('.pe').forEach(b=>b.addEventListener('click',()=>{activa=b.dataset.demo;
  $$('.pe').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});
  $$('.escena>.celw').forEach(c=>c.classList.toggle('on',c.dataset.demo===activa));
  $$('.grupo-pasos').forEach(o=>o.classList.toggle('on',o.dataset.demo===activa));
  pasoDe(activa)(0);M[activa].stop();actualizar()}));
`
}

writeFileSync(new URL('./index.html', import.meta.url), html)
console.log('index.html', (html.length / 1024).toFixed(1), 'KB')
