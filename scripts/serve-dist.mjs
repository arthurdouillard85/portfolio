// Minimal static server for dist/ that mimics Vercel: cleanUrls, "/" -> "/fr", 404.html.
// Usage: node scripts/serve-dist.mjs [port]
import { createServer } from 'node:http'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { extname, join, normalize } from 'node:path'

const root = join(process.cwd(), 'dist')
const port = Number(process.argv[2] ?? 4173)
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
}

export function resolveFile(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath.split('?')[0])).replace(/^([/\\])+/, '')
  const candidates = [join(root, clean), join(root, `${clean}.html`)]
  return candidates.find((file) => existsSync(file) && statSync(file).isFile())
}

createServer((req, res) => {
  const url = req.url ?? '/'
  if (url === '/' || url === '') {
    res.writeHead(307, { Location: '/fr' }).end()
    return
  }
  const file = resolveFile(url)
  if (!file) {
    res.writeHead(404, { 'Content-Type': types['.html'] }).end(readFileSync(join(root, '404.html')))
    return
  }
  res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' })
  res.end(readFileSync(file))
}).listen(port, () => console.log(`Serving dist on http://localhost:${port}`))
