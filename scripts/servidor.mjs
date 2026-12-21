// Sirve la carpeta de la landing por http (como Vercel): por file:// el navegador no deja cargar la letra.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join } from 'node:path'
const TIPOS = { '.html': 'text/html; charset=utf-8', '.woff2': 'font/woff2', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json' }
export async function servir(dir = process.cwd()) {
  const srv = createServer(async (req, res) => {
    const ruta = decodeURIComponent(new URL(req.url, 'http://x').pathname)
    try { const f = join(dir, ruta === '/' ? 'index.html' : ruta), cuerpo = await readFile(f); res.writeHead(200, { 'content-type': TIPOS[extname(f)] || 'application/octet-stream' }); res.end(cuerpo) }
    catch { res.writeHead(404); res.end() }
  })
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok))
  srv.unref()
  return 'http://127.0.0.1:' + srv.address().port
}
