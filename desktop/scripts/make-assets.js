// Ikon (ico/png) ve kurulum yan gorselini (bmp) www/index.html icindeki logodan uretir.
// Harici paket gerektirmez. Basarisiz olursa uretilen dosyalar silinir (varsayilan ikonla devam edilir).
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const root = path.join(__dirname, '..');
const out = path.join(root, 'build');

// ---- PNG okuma/yazma (8 bit RGBA, interlace yok) ----
const crcTable = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (buf) => { let c = 0xffffffff; for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };

function decodePng(buf) {
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error('PNG degil');
  let pos = 8, w = 0, h = 0, depth = 0, ctype = 0, interlace = 0; const idat = []; let plte = null, trns = null;
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos), type = buf.toString('ascii', pos + 4, pos + 8), data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { w = data.readUInt32BE(0); h = data.readUInt32BE(4); depth = data[8]; ctype = data[9]; interlace = data[12]; }
    else if (type === 'IDAT') idat.push(data);
    else if (type === 'PLTE') plte = data;
    else if (type === 'tRNS') trns = data;
    pos += 12 + len;
  }
  if (depth !== 8 || interlace !== 0) throw new Error('Desteklenmeyen PNG bicimi');
  const ch = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[ctype];
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = w * ch, px = Buffer.alloc(h * stride);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)];
    for (let x = 0; x < stride; x++) {
      const v = raw[y * (stride + 1) + 1 + x];
      const a = x >= ch ? px[y * stride + x - ch] : 0, b = y > 0 ? px[(y - 1) * stride + x] : 0, c = x >= ch && y > 0 ? px[(y - 1) * stride + x - ch] : 0;
      let r;
      if (f === 0) r = v; else if (f === 1) r = v + a; else if (f === 2) r = v + b; else if (f === 3) r = v + ((a + b) >> 1);
      else { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); r = v + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c); }
      px[y * stride + x] = r & 255;
    }
  }
  const rgba = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    let r, g, b, a = 255;
    if (ctype === 6) { r = px[i * 4]; g = px[i * 4 + 1]; b = px[i * 4 + 2]; a = px[i * 4 + 3]; }
    else if (ctype === 2) { r = px[i * 3]; g = px[i * 3 + 1]; b = px[i * 3 + 2]; }
    else if (ctype === 0) { r = g = b = px[i]; }
    else if (ctype === 4) { r = g = b = px[i * 2]; a = px[i * 2 + 1]; }
    else { const k = px[i]; r = plte[k * 3]; g = plte[k * 3 + 1]; b = plte[k * 3 + 2]; a = trns && k < trns.length ? trns[k] : 255; }
    rgba[i * 4] = r; rgba[i * 4 + 1] = g; rgba[i * 4 + 2] = b; rgba[i * 4 + 3] = a;
  }
  return { w, h, data: rgba };
}

function encodePng(img) {
  const { w, h, data } = img;
  const raw = Buffer.alloc(h * (w * 4 + 1));
  for (let y = 0; y < h; y++) { raw[y * (w * 4 + 1)] = 0; data.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4); }
  const chunk = (type, d) => { const b = Buffer.alloc(12 + d.length); b.writeUInt32BE(d.length, 0); b.write(type, 4, 'ascii'); d.copy(b, 8); b.writeUInt32BE(crc32(b.subarray(4, 8 + d.length)), 8 + d.length); return b; };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

// ---- yeniden boyutlandirma (alfa agirlikli bilineer / kutu) ----
function resize(img, nw, nh) {
  const { w, h, data } = img; const o = Buffer.alloc(nw * nh * 4);
  const sx = w / nw, sy = h / nh;
  for (let y = 0; y < nh; y++) for (let x = 0; x < nw; x++) {
    let r = 0, g = 0, b = 0, a = 0, wsum = 0;
    const x0 = x * sx, x1 = (x + 1) * sx, y0 = y * sy, y1 = (y + 1) * sy;
    if (sx > 1 || sy > 1) { // kucultme: kutu ortalamasi
      for (let yy = Math.floor(y0); yy < Math.ceil(y1); yy++) for (let xx = Math.floor(x0); xx < Math.ceil(x1); xx++) {
        const wx = Math.min(xx + 1, x1) - Math.max(xx, x0), wy = Math.min(yy + 1, y1) - Math.max(yy, y0), wt = wx * wy;
        const i = (Math.min(yy, h - 1) * w + Math.min(xx, w - 1)) * 4, al = data[i + 3] / 255;
        r += data[i] * al * wt; g += data[i + 1] * al * wt; b += data[i + 2] * al * wt; a += al * wt; wsum += wt;
      }
    } else { // buyutme: bilineer
      const fx = Math.max(0, (x + 0.5) * sx - 0.5), fy = Math.max(0, (y + 0.5) * sy - 0.5);
      const xa = Math.floor(fx), ya = Math.floor(fy), tx = fx - xa, ty = fy - ya;
      for (const [dx, dy, wt] of [[0, 0, (1 - tx) * (1 - ty)], [1, 0, tx * (1 - ty)], [0, 1, (1 - tx) * ty], [1, 1, tx * ty]]) {
        const i = (Math.min(ya + dy, h - 1) * w + Math.min(xa + dx, w - 1)) * 4, al = data[i + 3] / 255;
        r += data[i] * al * wt; g += data[i + 1] * al * wt; b += data[i + 2] * al * wt; a += al * wt; wsum += wt;
      }
    }
    const j = (y * nw + x) * 4;
    if (a > 0) { o[j] = Math.round(r / a); o[j + 1] = Math.round(g / a); o[j + 2] = Math.round(b / a); o[j + 3] = Math.round((a / wsum) * 255); }
  }
  return { w: nw, h: nh, data: o };
}

function makeIco(frames) { // PNG sikistirmali ICO
  const n = frames.length; const head = Buffer.alloc(6 + 16 * n); head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(n, 4);
  let off = head.length; const bodies = [];
  frames.forEach((f, i) => {
    const png = encodePng(f); const e = 6 + 16 * i;
    head[e] = f.w >= 256 ? 0 : f.w; head[e + 1] = f.h >= 256 ? 0 : f.h; head[e + 2] = 0; head[e + 3] = 0;
    head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6); head.writeUInt32LE(png.length, e + 8); head.writeUInt32LE(off, e + 12);
    off += png.length; bodies.push(png);
  });
  return Buffer.concat([head, ...bodies]);
}

function makeSidebarBmp(logo) { // 164x314, 24 bit
  const W = 164, H = 314; const px = Buffer.alloc(W * H * 3);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const t = Math.pow(y / H, 2); let r = 20 + 48 * t, g = 17 + 34 * t, b = 11 + 8 * t;
    if (x < 6) { r = 245; g = 178; b = 27; }
    px[(y * W + x) * 3] = r; px[(y * W + x) * 3 + 1] = g; px[(y * W + x) * 3 + 2] = b;
  }
  const L = resize(logo, 120, 120), ox = Math.round((W - 120) / 2) + 3, oy = 70;
  for (let y = 0; y < 120; y++) for (let x = 0; x < 120; x++) {
    const i = (y * 120 + x) * 4, a = L.data[i + 3] / 255, j = ((oy + y) * W + ox + x) * 3;
    px[j] = px[j] * (1 - a) + L.data[i] * a; px[j + 1] = px[j + 1] * (1 - a) + L.data[i + 1] * a; px[j + 2] = px[j + 2] * (1 - a) + L.data[i + 2] * a;
  }
  const rowSize = Math.ceil((W * 3) / 4) * 4, size = 54 + rowSize * H; const bmp = Buffer.alloc(size);
  bmp.write('BM', 0); bmp.writeUInt32LE(size, 2); bmp.writeUInt32LE(54, 10); bmp.writeUInt32LE(40, 14); bmp.writeInt32LE(W, 18); bmp.writeInt32LE(H, 22);
  bmp.writeUInt16LE(1, 26); bmp.writeUInt16LE(24, 28); bmp.writeUInt32LE(rowSize * H, 34);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { // BMP: alttan uste, BGR
    const s = ((H - 1 - y) * W + x) * 3, d = 54 + y * rowSize + x * 3;
    bmp[d] = Math.round(px[s + 2]); bmp[d + 1] = Math.round(px[s + 1]); bmp[d + 2] = Math.round(px[s]);
  }
  return bmp;
}

try {
  const html = fs.readFileSync(path.join(root, '..', 'www', 'index.html'), 'utf8');
  const m = html.match(/const LOGO="data:image\/png;base64,([^"]+)"/);
  if (!m) throw new Error('LOGO bulunamadi');
  const logo = decodePng(Buffer.from(m[1], 'base64'));
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'icon.png'), encodePng(resize(logo, 512, 512)));
  fs.writeFileSync(path.join(out, 'icon.ico'), makeIco([256, 64, 48, 32, 16].map((s) => resize(logo, s, s))));
  fs.writeFileSync(path.join(out, 'installerSidebar.bmp'), makeSidebarBmp(logo));
  console.log('Ikonlar uretildi:', fs.readdirSync(out).join(', '));
} catch (e) {
  console.log('UYARI: ikon uretilemedi, varsayilan ikon kullanilacak:', e.message);
  for (const f of ['icon.png', 'icon.ico', 'installerSidebar.bmp']) { try { fs.unlinkSync(path.join(out, f)); } catch (_) {} }
}
