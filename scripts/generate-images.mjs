// Generates the placeholder Open Graph image and the apple-touch icon as PNG,
// using the Mid-Century shapes. Run with: node scripts/generate-images.mjs
import { writeFileSync } from 'node:fs'
import { deflateSync } from 'node:zlib'

const C = {
  beige: [0xf2, 0xe8, 0xd5],
  olive: [0x5f, 0x6b, 0x2a],
  oliveDeep: [0x46, 0x50, 0x1c],
  orange: [0xd4, 0x64, 0x2a],
  tint: [0xf3, 0xc9, 0xa5],
  ink: [0x2b, 0x26, 0x1a],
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

// 1200x630 Open Graph placeholder.
writeFileSync(
  'public/og-image.png',
  png(1200, 630, (x, y) => {
    // Olive slab on the right with concentric beige arcs (bottom-right corner).
    if (x >= 900) {
      const d = dist(x, y, 1200, 630)
      for (const r of [110, 170, 230]) if (Math.abs(d - r) < 8) return C.beige
      return C.olive
    }
    if (dist(x, y, 690, 220) < 180) return C.orange
    if (x >= 470 && y >= 630 - 220 && dist(x, y, 470, 630) < 220) return C.oliveDeep
    if (x >= 730 && x <= 880 && (y >= 560 || dist(x, y, 805, 560) < 75) && y <= 630) return C.tint
    // Ink baseline bars hinting at a title block.
    if (x >= 80 && x <= 420 && y >= 400 && y <= 440) return C.ink
    if (x >= 80 && x <= 320 && y >= 470 && y <= 490) return C.olive
    return C.beige
  }),
)

// 180x180 apple-touch icon, same mark as favicon.svg.
writeFileSync(
  'public/apple-touch-icon.png',
  png(180, 180, (x, y) => {
    if (dist(x, y, 68, 68) < 50) return C.orange
    if (x >= 80 && x <= 170 && y <= 170 && (y >= 125 || dist(x, y, 125, 125) < 45) && y >= 80)
      return C.olive
    return C.beige
  }),
)

console.log('Generated public/og-image.png and public/apple-touch-icon.png')
