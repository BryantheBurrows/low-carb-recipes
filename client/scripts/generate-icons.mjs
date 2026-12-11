// client/scripts/generate-icons.mjs
/**
 * Generates PLACEHOLDER PNG icons for the web app manifest with zero
 * dependencies (raw PNG encoding via zlib). Replace the output in
 * public/icons/ with real artwork before shipping.
 *
 *   node scripts/generate-icons.mjs
 *
 * Draws an orange tile with a white "plate". The maskable variant keeps the
 * artwork inside the central 80% safe zone and fills the full square.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../public/icons');
const ORANGE = [234, 88, 12];
const WHITE = [255, 255, 255];

// --- PNG encoding -------------------------------------------------------------
const CRC_TABLE = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
function encodePng(size, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0; // filter: none
    rgba.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

// --- Drawing (4x4 supersampling for smooth edges) -----------------------------
function render(size, { maskable }) {
  const rgba = Buffer.alloc(size * size * 4);
  const S = 4;
  const radius = maskable ? 0 : 0.22; // rounded tile corners (fraction of size)
  const scale = maskable ? 0.72 : 1; // shrink artwork into the maskable safe zone

  const sample = (u, v) => {
    // u, v in [0,1]; returns [color, alpha] or null when outside the tile.
    if (radius > 0) {
      const cx = Math.min(Math.max(u, radius), 1 - radius);
      const cy = Math.min(Math.max(v, radius), 1 - radius);
      if ((u - cx) ** 2 + (v - cy) ** 2 > radius ** 2) return null;
    }
    const x = (u - 0.5) / scale;
    const y = (v - 0.53) / scale;
    const d = Math.hypot(x, y);
    if (d < 0.16) return WHITE; // food
    if (d > 0.25 && d < 0.31) return WHITE; // plate rim
    const fork = Math.abs(x + 0.4) < 0.025 && y > -0.36 && y < -0.04;
    const knife = Math.abs(x - 0.4) < 0.025 && y > -0.36 && y < -0.04;
    if (fork || knife) return WHITE;
    return ORANGE;
  };

  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let sy = 0; sy < S; sy++) {
        for (let sx = 0; sx < S; sx++) {
          const c = sample((px + (sx + 0.5) / S) / size, (py + (sy + 0.5) / S) / size);
          if (!c) continue;
          r += c[0]; g += c[1]; b += c[2]; a += 255;
        }
      }
      const n = S * S;
      const i = (py * size + px) * 4;
      const cover = a / 255;
      rgba[i] = cover ? Math.round(r / cover) : 0;
      rgba[i + 1] = cover ? Math.round(g / cover) : 0;
      rgba[i + 2] = cover ? Math.round(b / cover) : 0;
      rgba[i + 3] = Math.round(a / n);
    }
  }
  return encodePng(size, rgba);
}

fs.mkdirSync(outDir, { recursive: true });
const targets = [
  ['icon-192.png', 192, false],
  ['icon-512.png', 512, false],
  ['maskable-512.png', 512, true],
  ['apple-touch-icon.png', 180, true], // iOS adds its own rounding; full-bleed looks best
];
for (const [name, size, maskable] of targets) {
  fs.writeFileSync(path.join(outDir, name), render(size, { maskable }));
  console.log(`wrote public/icons/${name}`);
}
