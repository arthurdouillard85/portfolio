// Generates the apple-touch icon as PNG (public/og-image.png is the final, hand-made image),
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

// 180x180 apple-touch icon: dark square with a white bar and an accent dot.
writeFileSync(
  'public/apple-touch-icon.png',
  png(180, 180, (x, y) => {
    if (x >= 40 && x <= 140 && y >= 74 && y <= 94) return C.white
    if (dist(x, y, 130, 130) < 10) return C.accent
    return C.text
  }),
)

console.log('Generated public/apple-touch-icon.png')
