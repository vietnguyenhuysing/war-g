#!/usr/bin/env node
// Tách nền các hình nhà chủ dự án để trong art/Vung_1/ thành PNG trong suốt, mỗi nhà một file,
// ghi ra doc/art/nha-vung-1/ cho trang mock (doc/art/mock-nha-vung-1.html, I-907).
// Đổi hình gốc thì chạy lại:  node tools/tach-nha-vung-1.js  rồi  node tools/gen-doc-html.js
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const { chromium } = require(path.join(ROOT, 'game', 'node_modules', '@playwright', 'test'));

const SRC = path.join(ROOT, 'art', 'Vung_1');
const OUT = path.join(ROOT, 'doc', 'art', 'nha-vung-1');

// bg: nền của ảnh gốc. toi = đen, trang = trắng, caro = ô caro giả trong suốt.
// cells: [tên file, x nhỏ nhất, y nhỏ nhất, x lớn nhất, y lớn nhất] theo tâm của mảnh hình (ảnh 1024).
const grid = (names) => names.map((n, i) => {
  const xs = [0, 278, 522, 760, 4000], ys = [0, 350, 682, 4000];
  return [n, xs[i % 4], ys[Math.floor(i / 4)], xs[i % 4 + 1], ys[Math.floor(i / 4) + 1]];
});
const SHEETS = [
  { file: 'nhà quân sự.png', bg: 'toi', size: 256, cells: grid([
    'banh-anh-dao', 'banh-dau-radar', 'banh-ran-ri', 'banh-tra-xanh',
    'donut', 'ly-hong', 'chai-soda', 'banh-tang',
    'binh-dau', 'ly-mam-xoi', 'ly-nho-xanh', 'binh-cam']) },
  { file: 'bánh kem dau.png', bg: 'toi', size: 384, cells: [['phao-dai-dau', 0, 0, 4000, 4000]], bo: [850, 850] },
  { file: 'bánh socola.png', bg: 'trang', size: 384, cells: [['phao-dai-kem', 0, 0, 4000, 4000]] },
  { file: 'bánh kem.png', bg: 'caro', size: 384, cells: [['phao-dai-tra-xanh', 0, 0, 4000, 4000]] },
  { file: 'trạm xăng.png', bg: 'caro', tol: 8, size: 256, cells: [
    ['xang-ca-phe-den', 0, 0, 370, 520], ['xang-latte', 370, 0, 690, 520], ['xang-tra-sua', 690, 0, 4000, 520],
    ['xang-capuccino', 0, 520, 515, 4000], ['xang-socola', 515, 520, 4000, 4000]] },
  // 5 căn, ảnh đã trong suốt sẵn; chữ ở dưới và dấu ✦ nằm ngoài dải y chứa nhà
  { file: 'nha_v2.png', bg: 'trong', dai: [440, 1000], minPart: 1500, size: 384, cells: [
    ['v2-chi-huy', 0, 0, 562, 4000], ['v2-nha-linh', 562, 0, 1095, 4000], ['v2-may-bay', 1095, 0, 1628, 4000],
    ['v2-kho-dan', 1628, 0, 2160, 4000], ['v2-bon-xang', 2160, 0, 4000, 4000]] },
  // bản không nền đất; minPart nhỏ để giữ que diêm, quả sồi nằm rời
  { file: 'nha_v3.png', bg: 'trong', dai: [470, 995], minPart: 150, size: 384, cells: [
    ['v3-chi-huy', 0, 0, 530, 4000], ['v3-nha-linh', 530, 0, 1088, 4000], ['v3-may-bay', 1088, 0, 1642, 4000],
    ['v3-kho-dan', 1642, 0, 2190, 4000], ['v3-bon-xang', 2190, 0, 4000, 4000]] },
];

function cut({ url, bg, cells, size, bo, tol = 16, dai, minPart = 220 }) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const w = img.width, h = img.height;
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const g = c.getContext('2d');
      g.drawImage(img, 0, 0);
      const data = g.getImageData(0, 0, w, h);
      const d = data.data;
      const isBg = (i) => {
        const r = d[i * 4], gg = d[i * 4 + 1], b = d[i * 4 + 2];
        const hi = Math.max(r, gg, b), lo = Math.min(r, gg, b);
        if (bg === 'toi') return hi < 16;
        if (bg === 'trang') return lo > 236;
        if (bg === 'trong') return d[i * 4 + 3] < 128; // bỏ cả quầng mờ quanh đế
        // Ô caro là xám trung tính; màu kem của đĩa, ly ấm hơn nên ngưỡng hẹp là giữ được
        return lo > 132 && hi - lo < tol;
      };
      // Loang từ mép ảnh vào: chỉ bỏ nền thông với mép, không đụng màu giống nền nằm trong hình
      const gone = new Uint8Array(w * h);
      const stack = [];
      const push = (i) => { if (!gone[i] && isBg(i)) { gone[i] = 1; stack.push(i); } };
      for (let x = 0; x < w; x++) { push(x); push((h - 1) * w + x); }
      for (let y = 0; y < h; y++) { push(y * w); push(y * w + w - 1); }
      while (stack.length) {
        const i = stack.pop(), x = i % w, y = (i - x) / w;
        if (x > 0) push(i - 1);
        if (x < w - 1) push(i + 1);
        if (y > 0) push(i - w);
        if (y < h - 1) push(i + w);
      }
      // Ảnh trong suốt sẵn thì bỏ mọi điểm trong, kể cả khe kín giữa các phần của nhà
      if (bg === 'trong') for (let i = 0; i < w * h; i++) if (isBg(i)) gone[i] = 1;
      if (dai) for (let i = 0; i < w * h; i++) { const y = Math.floor(i / w); if (y < dai[0] || y > dai[1]) gone[i] = 1; }
      // Gom các mảnh còn lại, xếp mỗi mảnh vào nhà chứa tâm của nó
      const owner = new Int16Array(w * h).fill(-1);
      const seen = new Uint8Array(w * h);
      for (let s = 0; s < w * h; s++) {
        if (seen[s] || gone[s]) continue;
        const part = [s]; seen[s] = 1;
        let sx = 0, sy = 0;
        for (let k = 0; k < part.length; k++) {
          const i = part[k], x = i % w, y = (i - x) / w;
          sx += x; sy += y;
          for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
            const nx = x + dx, ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
            const j = ny * w + nx;
            if (!seen[j] && !gone[j]) { seen[j] = 1; part.push(j); }
          }
        }
        const cx = sx / part.length, cy = sy / part.length;
        if (part.length < minPart) continue; // hạt bụi do nén ảnh
        if (bo && cx > bo[0] && cy > bo[1]) continue; // dấu ✦ của công cụ tạo ảnh ở góc
        const k = cells.findIndex((q) => cx >= q[1] && cy >= q[2] && cx < q[3] && cy < q[4]);
        for (const i of part) owner[i] = k;
      }
      const out = cells.map((cell, k) => {
        let x0 = w, y0 = h, x1 = -1, y1 = -1;
        for (let i = 0; i < w * h; i++) {
          if (owner[i] !== k) continue;
          const x = i % w, y = (i - x) / w;
          if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        }
        const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
        const one = document.createElement('canvas');
        one.width = bw; one.height = bh;
        const og = one.getContext('2d');
        const od = og.createImageData(bw, bh);
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
          const i = y * w + x, j = (y - y0) * bw + (x - x0);
          if (owner[i] !== k) continue;
          od.data.set([d[i * 4], d[i * 4 + 1], d[i * 4 + 2], bg === 'trong' ? d[i * 4 + 3] : 255], j * 4);
        }
        og.putImageData(od, 0, 0);
        // Khung vuông, đáy hình sát đáy khung để các nhà đứng thẳng hàng; thu nhỏ từng nửa cho đỡ răng cưa
        const side = Math.max(bw, bh);
        let cur = document.createElement('canvas');
        cur.width = side; cur.height = side;
        cur.getContext('2d').drawImage(one, (side - bw) / 2, side - bh);
        while (cur.width > size) {
          const n = Math.max(size, Math.floor(cur.width / 2));
          const next = document.createElement('canvas');
          next.width = n; next.height = n;
          const ng = next.getContext('2d');
          ng.imageSmoothingQuality = 'high';
          ng.drawImage(cur, 0, 0, n, n);
          cur = next;
        }
        return [cell[0], cur.toDataURL('image/png').split(',')[1]];
      });
      resolve(out);
    };
    img.src = url;
  });
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const s of SHEETS) {
    const buf = fs.readFileSync(path.join(SRC, s.file));
    const mime = buf[0] === 0xff ? 'image/jpeg' : 'image/png';
    const url = `data:${mime};base64,${buf.toString('base64')}`;
    for (const [name, b64] of await page.evaluate(cut, { url, bg: s.bg, cells: s.cells, size: s.size, bo: s.bo, tol: s.tol, dai: s.dai, minPart: s.minPart })) {
      fs.writeFileSync(path.join(OUT, name + '.png'), Buffer.from(b64, 'base64'));
      console.log(`wrote doc/art/nha-vung-1/${name}.png`);
    }
  }
  await browser.close();
  // Bộ nhà đang dùng trong game (D-251): doanh trại bản không nền đất
  const GAME = path.join(ROOT, 'game', 'public', 'art', 'nha-trai');
  fs.mkdirSync(GAME, { recursive: true });
  for (const [to, from] of [['nha-nho', 'v3-nha-linh'], ['nha-to', 'v3-may-bay'], ['nha-lon', 'v3-chi-huy'], ['nha-xang', 'v3-bon-xang']]) {
    fs.copyFileSync(path.join(OUT, from + '.png'), path.join(GAME, to + '.png'));
    console.log(`wrote game/public/art/nha-trai/${to}.png`);
  }
})();
