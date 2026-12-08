#!/usr/bin/env node
// Chép bộ ô địa hình tự nối của 9 phòng vùng 1 (media/art-9-phong-25d-autotile/) vào game/public/art/<phong>/ (D-255).
// Chỉ chép ô game đang dùng: sàn, bốn loại nối được (mỗi loại 16 hình) và 4 miếng góc trong của nước.
// Chưa dùng: cau-ngang, cau-doc, bon-tam* (bồn tắm màn 8 cao 4 ô nên vẽ riêng bằng tools/gen-bon-tam.js, D-258).
// Nền sàn vẽ lẫn trong mỗi ô được thay bằng một màu trơn của phòng (FLOOR_COLOR trong art.ts, D-263);
// sàn của sảnh (san.svg) giữ nguyên hoa văn.
// Đổi hình gốc thì chạy lại:  node tools/gen-o-dia-hinh.js
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'media', 'art-9-phong-25d-autotile');
const OUT = path.join(ROOT, 'game', 'public', 'art');

const manifest = JSON.parse(fs.readFileSync(path.join(SRC, 'tileset-manifest.json'), 'utf8'));
const files = ['san', 'nuoc-goc-tl', 'nuoc-goc-tr', 'nuoc-goc-br', 'nuoc-goc-bl'];
for (const t of manifest.connectableTerrains) {
  files.push(t);
  for (let mask = 1; mask <= 15; mask++) files.push(`${t}-${mask}`);
}
const art = fs.readFileSync(path.join(ROOT, 'game', 'src', 'scene', 'art.ts'), 'utf8');
const table = art.slice(art.indexOf('export const FLOOR_COLOR'), art.indexOf('export const floorColor'));
const floorOf = (id) => {
  const m = table.match(new RegExp("'?" + id + "'?: 0x([0-9a-f]{6})"));
  if (!m) throw new Error('thiếu màu sàn của ' + id + ' trong art.ts');
  return '#' + m[1];
};
for (const { id } of manifest.rooms) {
  fs.mkdirSync(path.join(OUT, id), { recursive: true });
  const san = fs.readFileSync(path.join(SRC, id, 'san.svg'), 'utf8');
  const floor = san.slice(san.indexOf('<rect width='), san.lastIndexOf('</svg>')).trim(); // phần vẽ sàn, lặp lại trong mọi ô
  const flat = `<rect width="100" height="100" fill="${floorOf(id)}"/>`;
  for (const f of files) {
    const svg = fs.readFileSync(path.join(SRC, id, `${f}.svg`), 'utf8');
    if (f !== 'san' && !svg.includes(floor)) throw new Error(`${id}/${f}.svg không có phần sàn giống san.svg`);
    fs.writeFileSync(path.join(OUT, id, `${f}.svg`), f === 'san' ? svg : svg.replace(floor, () => flat));
  }
  console.log(`wrote game/public/art/${id}/ (${files.length} hình)`);
}
