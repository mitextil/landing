# CLAUDE.md — mitextil.com (landing)

- **Se edita `build.mjs`, nunca `index.html` a mano** (se regenera con `node build.mjs`).
- Después de cada cambio: `node scripts/capturas.mjs` (360x800, 320x600, 1366x720: nada cortado ni de costado;
  mirar las capturas de `shots/`) y `node scripts/demos.mjs` (las 4 demos del celular llegan al final sin errores).
  Usan el Playwright de `c:\proyectos\agendajuridica`.
- El celular muestra la app de verdad (mismos colores por sección que `app.mitextil.com`). Si la app cambia una
  pantalla que sale en una demo, actualizar acá su copia (`V` y `H` en build.mjs).
- Español rioplatense, voseo, frases cortas. Sin promesas que no se puedan respaldar ("usado por…", "funciona sin
  conexión"). Precio Pro igual a `src/lib/plan.js` de la app; prueba de 30 días como la app.
- Cada push a `main` publica (Vercel).
