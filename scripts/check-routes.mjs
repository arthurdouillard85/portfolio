// Post-build check of every pre-rendered route:
// file exists, <html lang>, title, description, canonical, Open Graph image, h1,
// no forbidden term, and every internal link points to an existing page.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const dist = join(process.cwd(), 'dist')
const SITE = 'https://arthurdouillard.eu'
// SHA-256 of the lowercase words that must never appear on the site.
// Stored as hashes so the public repository does not name them.
const FORBIDDEN = new Set([
  '253f1f4b7ed83451402813c72b2e1444b790d99fe513dad0fc023f1bb5a75aa8',
  'a43d926a1ea3b387ad02a42252f6a3343f3cf05e1e1b7f0deec19684e3f0f4ab',
  'e5e949e654ef4e5a14fd81179c032928412232dac8d95e2f35996239a54a87ab',
])
const sha256 = (text) => createHash('sha256').update(text).digest('hex')
const forbiddenWords = (html) =>
  [...new Set(html.toLowerCase().match(/[a-z0-9]+/g) ?? [])].filter((word) =>
    FORBIDDEN.has(sha256(word)),
  )

const routes = [
  '/',
  '/projects',
  '/projects/le-temps-d-un-jeu',
  '/projects/spinach',
  '/services',
  '/about',
  '/contact',
  '/legal-notice',
]

const fileFor = (route) => join(dist, `${route === '/' ? 'index' : route.replace(/^\//, '')}.html`)
const errors = []
const check = (ok, message) => ok || errors.push(message)

for (const route of routes) {
  const file = fileFor(route)
  if (!existsSync(file)) {
    errors.push(`${route}: missing ${file}`)
    continue
  }
  const html = readFileSync(file, 'utf8')
  check(html.includes('<html lang="en"'), `${route}: wrong <html lang>`)
  check(/<title>[^<]{5,}<\/title>/.test(html), `${route}: missing title`)
  check(/<meta name="description" content="[^"]{20,}"/.test(html), `${route}: missing description`)
  check(html.includes(`<link rel="canonical" href="${SITE}${route}"`), `${route}: wrong canonical`)
  check(!html.includes('hreflang='), `${route}: unexpected hreflang`)
  check(html.includes('property="og:image"'), `${route}: missing og:image`)
  check(/<h1[\s>]/.test(html), `${route}: missing h1`)
  for (const word of forbiddenWords(html)) errors.push(`${route}: forbidden term ${word}`)

  for (const [, href] of html.matchAll(/<a[^>]+href="(\/[^"#]*)"/g)) {
    check(
      existsSync(fileFor(href)) || existsSync(join(dist, href)),
      `${route}: broken link ${href}`,
    )
  }
}

check(existsSync(join(dist, '404.html')), 'missing 404.html')
check(existsSync(join(dist, 'sitemap.xml')), 'missing sitemap.xml')
check(existsSync(join(dist, 'robots.txt')), 'missing robots.txt')
check(readFileSync(fileFor('/'), 'utf8').includes('application/ld+json'), '/: missing JSON-LD')

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n- ${errors.join('\n- ')}`)
  process.exit(1)
}
console.log(`✓ ${routes.length} routes checked, 404, sitemap, robots`)
