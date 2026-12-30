import zlib from 'node:zlib';
import { PNG } from 'pngjs';
import jpeg from 'jpeg-js';

const W = 1200;
const H = 630;

const FONT = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01111', '10000', '10000', '10111', '10001', '10001', '01110'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  J: ['00111', '00010', '00010', '00010', '10010', '10010', '01100'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
  '0': ['01110', '10011', '10101', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['01110', '10000', '11110', '10001', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00001', '01110'],
  '@': ['01110', '10001', '10111', '10101', '10111', '10000', '01110'],
  '.': ['00000', '00000', '00000', '00000', '00000', '01100', '01100'],
  ',': ['00000', '00000', '00000', '00000', '00100', '00100', '01000'],
  '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000'],
  '_': ['00000', '00000', '00000', '00000', '00000', '00000', '11111'],
  '&': ['01100', '10010', '10100', '01000', '10101', '10010', '01101'],
  '/': ['00001', '00010', '00100', '00100', '01000', '10000', '00000'],
  '+': ['00000', '00100', '00100', '11111', '00100', '00100', '00000'],
  '!': ['00100', '00100', '00100', '00100', '00100', '00000', '00100'],
  ':': ['00000', '01100', '01100', '00000', '01100', '01100', '00000'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
};

const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c;
}

function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i++) {
    c = (c >>> 8) ^ CRC_TABLE[(c ^ buf[i]) & 0xff];
  }
  return (c ^ -1) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crc]);
}

function clamp(v) {
  return Math.max(0, Math.min(255, Math.round(v)));
}

function sanitizeAscii(text, maxLen) {
  const cleaned = String(text || '')
    .toUpperCase()
    .replace(/[^A-Z0-9@.,\-_&/+!: ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return cleaned.length > maxLen ? `${cleaned.slice(0, maxLen - 3).trim()}...` : cleaned;
}

function decodeImageBuffer(buf) {
  if (!buf || buf.length < 8) return null;
  // PNG signature: 89 50 4E 47
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    const decoded = PNG.sync.read(buf);
    return { width: decoded.width, height: decoded.height, data: decoded.data };
  }
  // JPEG signature: FF D8
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    const decoded = jpeg.decode(buf, { useTArray: true });
    return { width: decoded.width, height: decoded.height, data: decoded.data };
  }
  return null;
}

async function loadAvatarPixels(photoUrl) {
  const raw = String(photoUrl || '').trim();
  if (!raw) return null;

  try {
    const dataMatch = raw.match(/^data:image\/(?:png|jpeg|jpg);base64,([A-Za-z0-9+/=]+)$/i);
    if (dataMatch) {
      return decodeImageBuffer(Buffer.from(dataMatch[1], 'base64'));
    }

    if (/^https?:\/\//i.test(raw)) {
      const parsed = new URL(raw);
      if (['localhost', '127.0.0.1', '0.0.0.0', '::1'].includes(parsed.hostname)) {
        return null;
      }
      const res = await fetch(raw, { signal: AbortSignal.timeout(3000) });
      if (!res.ok) return null;
      const arr = await res.arrayBuffer();
      if (arr.byteLength > 3 * 1024 * 1024) return null;
      return decodeImageBuffer(Buffer.from(arr));
    }
  } catch {
    return null;
  }
  return null;
}

export async function generatePortfolioOgPng({
  fullName = 'Portfolio Owner',
  username = 'portfolio',
  professionalTitle = 'Developer & Creator',
  profilePhotoUrl = '',
  projectCount = 0,
  skillCount = 0,
  certCount = 0,
}) {
  const raw = Buffer.alloc(H * (1 + W * 4));
  const avatar = await loadAvatarPixels(profilePhotoUrl);

  function setPixel(x, y, r, g, b, a = 255) {
    if (x < 0 || x >= W || y < 0 || y >= H) return;
    const idx = y * (1 + W * 4) + 1 + x * 4;
    const alpha = a / 255;
    raw[idx] = clamp(raw[idx] * (1 - alpha) + r * alpha);
    raw[idx + 1] = clamp(raw[idx + 1] * (1 - alpha) + g * alpha);
    raw[idx + 2] = clamp(raw[idx + 2] * (1 - alpha) + b * alpha);
    raw[idx + 3] = 255;
  }

  function drawText(text, startX, startY, scale, colorFn) {
    let cursorX = startX;
    for (const ch of text) {
      const glyph = FONT[ch] || FONT[' '];
      for (let row = 0; row < 7; row++) {
        for (let col = 0; col < 5; col++) {
          if (glyph[row][col] === '1') {
            for (let sy = 0; sy < scale; sy++) {
              for (let sx = 0; sx < scale; sx++) {
                const px = cursorX + col * scale + sx;
                const py = startY + row * scale + sy;
                const [r, g, b] = colorFn(px, py);
                setPixel(px, py, r, g, b, 255);
              }
            }
          }
        }
      }
      cursorX += 6 * scale;
    }
  }

  function drawRoundedRect(x0, y0, w, h, radius, fill, border) {
    for (let y = y0; y < y0 + h; y++) {
      for (let x = x0; x < x0 + w; x++) {
        const dx = Math.max(x0 + radius - x, 0, x - (x0 + w - 1 - radius));
        const dy = Math.max(y0 + radius - y, 0, y - (y0 + h - 1 - radius));
        const dist = Math.hypot(dx, dy);
        if (dist <= radius) {
          if (border && dist >= radius - 1.5) {
            setPixel(x, y, border[0], border[1], border[2], border[3] ?? 255);
          } else if (fill) {
            setPixel(x, y, fill[0], fill[1], fill[2], fill[3] ?? 255);
          }
        }
      }
    }
  }

  // Obsidian background with aurora glows
  for (let y = 0; y < H; y++) {
    raw[y * (1 + W * 4)] = 0;
    for (let x = 0; x < W; x++) {
      const d1 = Math.hypot(x - 220, y - 130);
      const d2 = Math.hypot(x - 940, y - 315);
      const g1 = Math.max(0, 1 - d1 / 460);
      const g2 = Math.max(0, 1 - d2 / 420);
      const idx = y * (1 + W * 4) + 1 + x * 4;
      raw[idx] = clamp(9 + g1 * 34 + g2 * 26);
      raw[idx + 1] = clamp(10 + g1 * 72 + g2 * 92);
      raw[idx + 2] = clamp(16 + g1 * 140 + g2 * 145);
      raw[idx + 3] = 255;
    }
  }

  // Glass card
  drawRoundedRect(64, 68, 1072, 494, 28, [20, 23, 34, 232], [103, 217, 245, 75]);

  // Left side: Handle, Name, Title, Stats
  const handleLabel = sanitizeAscii(`@${username}`, 24) || '@PORTFOLIO';
  const handlePillW = Math.max(180, handleLabel.length * 18 + 44);
  drawRoundedRect(116, 134, handlePillW, 42, 21, [59, 130, 246, 55], [56, 189, 248, 135]);
  drawText(handleLabel, 138, 145, 3, () => [103, 232, 249]);

  const nameLabel = sanitizeAscii(fullName, 14) || 'PORTFOLIO';
  const nameScale = nameLabel.length > 10 ? 8 : 10;
  drawText(nameLabel, 116, 224, nameScale, (px) => {
    const t = Math.max(0, Math.min(1, (px - 116) / 600));
    return [
      clamp(103 + (165 - 103) * t),
      clamp(232 + (180 - 232) * t),
      clamp(249 + (252 - 249) * t),
    ];
  });

  const titleLabel = sanitizeAscii(professionalTitle || 'PORTFOLIO SHOWCASE', 26);
  drawText(titleLabel, 116, 338, 3, () => [203, 213, 225]);

  const badges = [
    { label: `${projectCount} PROJECTS`, fill: [34, 211, 238, 45], border: [34, 211, 238, 120], text: [165, 243, 252] },
    { label: `${skillCount} SKILLS`, fill: [99, 102, 241, 45], border: [129, 140, 248, 120], text: [199, 210, 254] },
    { label: `${certCount} CERTS`, fill: [16, 185, 129, 45], border: [52, 211, 153, 120], text: [167, 243, 208] },
  ];

  let bx = 116;
  for (const b of badges) {
    const bw = b.label.length * 15 + 36;
    drawRoundedRect(bx, 434, bw, 42, 21, b.fill, b.border);
    drawText(b.label, bx + 18, 446, 2, () => b.text);
    bx += bw + 14;
  }

  // Right side: Circular Avatar with cyan-indigo gradient ring
  const cx = 928;
  const cy = 315;
  const innerR = 128;
  const ringR = 136;

  for (let y = cy - ringR - 2; y <= cy + ringR + 2; y++) {
    for (let x = cx - ringR - 2; x <= cx + ringR + 2; x++) {
      const dist = Math.hypot(x - cx, y - cy);
      if (dist <= ringR && dist >= innerR) {
        const t = Math.max(0, Math.min(1, (x - (cx - ringR)) / (ringR * 2)));
        const r = clamp(34 + (99 - 34) * t);
        const g = clamp(211 + (102 - 211) * t);
        const b = clamp(238 + (241 - 238) * t);
        setPixel(x, y, r, g, b, 255);
      } else if (dist < innerR) {
        if (avatar) {
          // Center-square crop mapping
          const srcSide = Math.min(avatar.width, avatar.height);
          const srcX0 = (avatar.width - srcSide) / 2;
          const srcY0 = (avatar.height - srcSide) / 2;
          const u = (x - (cx - innerR)) / (innerR * 2);
          const v = (y - (cy - innerR)) / (innerR * 2);
          const sx = Math.min(avatar.width - 1, Math.max(0, Math.floor(srcX0 + u * srcSide)));
          const sy = Math.min(avatar.height - 1, Math.max(0, Math.floor(srcY0 + v * srcSide)));
          const sIdx = (sy * avatar.width + sx) * 4;
          setPixel(x, y, avatar.data[sIdx], avatar.data[sIdx + 1], avatar.data[sIdx + 2], avatar.data[sIdx + 3]);
        } else {
          setPixel(x, y, 24, 30, 48, 255);
        }
      }
    }
  }

  if (!avatar) {
    const initials = sanitizeAscii(
      String(fullName || 'PH')
        .split(/\s+/)
        .filter(Boolean)
        .map((p) => p[0])
        .join('')
        .slice(0, 2) || 'PH',
      2,
    );
    const scale = 12;
    const textW = initials.length * 6 * scale - scale;
    const textH = 7 * scale;
    drawText(initials, Math.round(cx - textW / 2), Math.round(cy - textH / 2), scale, () => [103, 232, 249]);
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(W, 0);
  ihdr.writeUInt32BE(H, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const idat = zlib.deflateSync(raw, { level: 6 });

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}
