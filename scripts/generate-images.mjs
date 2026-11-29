// Generates the placeholder Open Graph image and the apple-touch icon as PNG,
// using the Portfolio design system palette. Run with: node scripts/generate-images.mjs
import { writeFileSync } from 'node:fs'
import { deflateSync } from 'node:zlib'

const C = {
  white: [0xff, 0xff, 0xff],
  surface: [0xf7, 0xf7, 0xf5],
  border: [0xe8, 0xe8, 0xe4],
  text: [0x11, 0x11, 0x11],
  text2: [0x4a, 0x4a, 0x46],
  muted: [0x6b, 0x6b, 0x66],
  accent: [0x1f, 0x4f, 0xe0],
}

function crc32(buf) {
  let c = ~0
  for (const byte of buf) {
    c ^= byte
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1))
  }
  return ~c >>> 0
}

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([len, body, crc])
}

function png(width, height, paint) {
  const raw = Buffer.alloc((width * 3 + 1) * height)
  for (let y = 0; y < height; y++) {
    raw[y * (width * 3 + 1)] = 0
    for (let x = 0; x < width; x++) {
      const [r, g, b] = paint(x + 0.5, y + 0.5)
      const i = y * (width * 3 + 1) + 1 + x * 3
      raw[i] = r
      raw[i + 1] = g
      raw[i + 2] = b
    }
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8
  ihdr[9] = 2
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

const dist = (x, y, cx, cy) => Math.hypot(x - cx, y - cy)

const inPill = (x, y, x0, y0, w, h) => {
  const r = h / 2
  if (y < y0 || y > y0 + h || x < x0 || x > x0 + w) return false
  if (x < x0 + r) return dist(x, y, x0 + r, y0 + r) <= r
  if (x > x0 + w - r) return dist(x, y, x0 + w - r, y0 + r) <= r
  return true
}

// 1200x630 Open Graph placeholder: white page, title and lead blocks, accent CTA pill.
writeFileSync(
  'public/og-image.png',
  png(1200, 630, (x, y) => {
    if (x >= 112 && x <= 200 && y >= 150 && y <= 162) return C.muted // overline
    if (x >= 112 && x <= 760 && y >= 200 && y <= 270) return C.text // title
    if (x >= 112 && x <= 640 && y >= 300 && y <= 330) return C.text2 // subtitle
    if (x >= 112 && x <= 900 && y >= 370 && y <= 382) return C.border // lead
    if (x >= 112 && x <= 820 && y >= 400 && y <= 412) return C.border
    if (inPill(x, y, 112, 460, 220, 56)) return C.accent // CTA
    if (inPill(x, y, 352, 460, 220, 56)) return inPill(x, y, 354, 462, 216, 52) ? C.white : C.border
    if (y >= 590) return C.surface
    return C.white
  }),
)

// 180x180 apple-touch icon: dark square with a white bar and an accent dot.
writeFileSync(
  'public/apple-touch-icon.png',
  png(180, 180, (x, y) => {
    if (x >= 40 && x <= 140 && y >= 74 && y <= 94) return C.white
    if (dist(x, y, 130, 130) < 10) return C.accent
    return C.text
  }),
)

console.log('Generated public/og-image.png and public/apple-touch-icon.png')
