# CLAUDE.md — mitextil.com (landing)

- **Se edita `build.mjs`, nunca `index.html` ni `demo.html` a mano** (se regeneran con `node build.mjs`).
- Después de cada cambio, correr:
  - `node scripts/capturas.mjs 360x800 320x600 360x640 390x844 1366x720 1440x810 1280x650`: nada cortado ni de
    costado, y cada tramo entra entero en la pantalla. Mirar las capturas de `shots/`.
  - `node scripts/demos.mjs`: las 4 demos del celular y la de la tienda llegan al final sin errores.
  - `node scripts/calculadora.mjs`: las cuentas cambian y el número de Precios es el mismo.
  - Los tres usan el Playwright de `c:\proyectos\agendajuridica`.
- **El scroll va de tramo en tramo** (scroll-snap). Cada sección (`.sl`) entra entera en una pantalla, con aire
  arriba y abajo (`--aire`). Si algo no entra, se acorta el texto o se esconde lo secundario en pantallas bajas;
  nunca se deja una sección más alta que la pantalla.
- **Orden de secciones:** inicio (celular) → calculadora → demos (celular) → precios → tu tienda (celular) → cómo arrancás → final.
  Se alterna celular / sin celular para que no aparezca el teléfono en dos tramos seguidos.
- **Cada texto en una sola línea.** La letra se achica sola hasta 60% (`una()` en el JS, lista `UNA`). Si un texto
  nuevo puede no entrar, sumarlo a `UNA` y al chequeo de `capturas.mjs`.
- El celular muestra la app de verdad (mismos colores por sección que `app.mitextil.com`). Si la app cambia una
  pantalla que sale en una demo, actualizar acá su copia (`V` y `H` en build.mjs).
- **Cada toque de una demo lleva su texto**: `x.tap(sel, 'Tocá +')` ilumina lo que se toca (`.foco` difumina el resto),
  saca el globo al lado sin taparlo y lo suelta después del toque; `x.tap(sel, txt, true)` lo deja (para escribir) y
  `x.mirar` apunta sin tocar. El texto va con el toque que corresponde, nunca adelantado. En celular la lista `.pasos`
  se esconde; en la compu queda al costado.
- En celular la letra va más chica (bloque `@media (max-width:959px)` "minimalista"): no agrandarla.
- **`demo.html`** es una demo sola (`#pedido`, `#contar`, `#taller`, `#cobrar`) que la app muestra en "Así se hace".
  `build.mjs` la copia también a `../mitextil/public/demo.html`: si cambia una demo, hay que subir también la app.
- **`video.html`** es la misma demo armada para grabar (1080×1920, título arriba, pasos abajo, placa final). No se publica.
  `node scripts/videos.mjs [pedido contar taller cobrar tienda entregar gaste]` deja un MP4 por tarea en `videos/` (fuera de git; usa ffmpeg), con música de `scripts/musica.mjs` (generada, sin derechos de terceros; `--sin-musica` para mudos).
  `node scripts/tiktok.mjs` graba los 3 TikTok para vender (`tiktok.html`, guiones en `mitextil/docs/TIKTOK.md`) en `videos/tiktok/`.
  Si cambia una demo, se vuelven a grabar.
- **La calculadora** usa supuestos prudentes, comentados en `build.mjs`:
  - pierde el 2% de lo que vende;
  - 15 minutos por persona por día;
  - 8 minutos por pedido;
  - la hora vale $6.000.

  Si cambia un supuesto, corregir el comentario y `calculadora.mjs`.
- Los logos de marca van solo donde se nombra la marca: el de Google en "con Google" y el de WhatsApp en
  "Hablar por WhatsApp".
- La pestaña y la vista previa del enlace llevan `miTextil | …`, con una barra vertical y no con un guion largo.
- Español rioplatense, voseo, frases cortas. Sin promesas que no se puedan respaldar ("usado por…", "funciona sin
  conexión"). El precio Pro (`PRECIO`) tiene que ser igual al de `src/lib/plan.js` de la app. La prueba es de
  30 días, como en la app.
- Cada push a `main` publica (Vercel).
- **La letra es propia** (`fonts/dm-sans.woff2`, DM Sans variable latin): nada de Google Fonts (dos conexiones menos).
  `build.mjs` la copia también a `../mitextil/public/fonts/` para `demo.html`. `vercel.json` la cachea un año.
- Las pruebas sirven la carpeta por http (`scripts/servidor.mjs`): por file:// el navegador bloquea la letra.
- En Cómo se usa, al terminar una demo pasa sola a la siguiente (`siguiente()`); `demo.html` (una sola) se repite.
- **Tu tienda** (`#tienda`): el celular muestra lo que ve el cliente en `tienda.mitextil.com/<negocio>` (sin la barra de
  la app) y el pedido que llega por WhatsApp. El negocio de la demo es inventado (`TIENDA`): nunca el nombre de un
  cliente real. Si cambia la tienda en la app (`src/pages/TiendaPublica.jsx`), actualizar `V.tienda`, `H.prenda` y
  `H.carrito`. Las pestañas de Cómo se usa solo tocan su sección (`#como ...`).
