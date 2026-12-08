#!/usr/bin/env node
// Sinh doc/html/mockup-app.html từ bản gốc doc/art/mockup-app.html (viết tay).
// Bản gốc dùng hình tạm của game trong game/public/art/ qua class: a-kien, a-meo, a-nha-lon, a-gara-san, ...
// (đường dẫn file bỏ ".svg", dấu "/" thành "-"). Lệnh này nhúng các hình đó vào trang thành CSS
// (data URI) ở chỗ /*{{art-css}}*/, để trang mở được cả khi bấm đúp lẫn qua tools/serve-doc.js
// (máy chủ đó chỉ phục vụ doc/), rồi gắn thanh liên kết chung.
//
//   node tools/gen-mockup-html.js        (gen-doc-html.js cũng gọi lệnh này)
//
// Liên quan: I-776 (sơ đồ màn hình), I-820 (bộ mock màn hình app).
'use strict';
const fs = require('fs');
const path = require('path');
const links = require('./doc-links.js');

const ROOT = path.resolve(__dirname, '..');
const ART = path.join(ROOT, 'game', 'public', 'art');

function svgFiles(dir, base = '') {
  const out = [];
  for (const f of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) out.push(...svgFiles(p, base + f + '-'));
    else if (f.endsWith('.svg')) out.push([base + f.slice(0, -4), p]);
  }
  return out;
}

// Các trang mock viết tay trong doc/art/: [tên file, ảnh png nhúng thay cho chữ {{tên}} trong trang]
const PAGES = [
  ['mockup-app.html', {}],
  ['mock-su-kien.html', { nen: 'mock-su-kien-nen.png' }], // mock dải sự kiện (I-863, I-865)
  // mock nhà vùng 1 (I-907): quân lấy hình đang dùng trong game, nhà trỏ thẳng ../art/nha-vung-1/
  ['mock-nha-vung-1.html', Object.fromEntries(
    [['kien', 'kien'], ['chuot', 'chuot-cong'], ['meo', 'meo'], ['cho', 'cho'], ['ngong', 'ngong'], ['soc', 'soc']]
      .map(([k, f]) => [k, `../../game/public/art/quan/${f}.png`]))],
];

function build(page, imgs) {
  let html = fs.readFileSync(path.join(ROOT, 'doc', 'art', page), 'utf8');
  // Nhúng mọi hình (bản đồ trong trang dựng tên class bằng script nên không lọc theo chữ trong file được)
  const css = svgFiles(ART).map(([name, p]) =>
    `.a-${name}{background-image:url("data:image/svg+xml;base64,${fs.readFileSync(p).toString('base64')}")}`).join('\n');
  html = html.replace('/*{{art-css}}*/', css);
  for (const [k, f] of Object.entries(imgs)) html = html.split(`{{${k}}}`).join(`data:image/png;base64,${fs.readFileSync(path.join(ROOT, 'doc', 'art', f)).toString('base64')}`);
  html = html.replace('<!--{{nguon}}-->', `<!-- Sinh từ doc/art/${page} bằng: node tools/gen-mockup-html.js. Đừng sửa tay. -->`);
  fs.writeFileSync(path.join(ROOT, 'doc', 'html', page), links.finish(html, page));
  console.log(`wrote doc/html/${page}`);
}

for (const [page, imgs] of PAGES) build(page, imgs);
