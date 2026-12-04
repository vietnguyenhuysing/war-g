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
const SRC = path.join(ROOT, 'doc', 'art', 'mockup-app.html');
const OUT = path.join(ROOT, 'doc', 'html', 'mockup-app.html');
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

function build() {
  let html = fs.readFileSync(SRC, 'utf8');
  // Nhúng mọi hình (bản đồ trong trang dựng tên class bằng script nên không lọc theo chữ trong file được)
  const css = svgFiles(ART).map(([name, p]) =>
    `.a-${name}{background-image:url("data:image/svg+xml;base64,${fs.readFileSync(p).toString('base64')}")}`).join('\n');
  html = html.replace('/*{{art-css}}*/', css);
  html = html.replace('<!--{{nguon}}-->', '<!-- Sinh từ doc/art/mockup-app.html bằng: node tools/gen-mockup-html.js. Đừng sửa tay. -->');
  fs.writeFileSync(OUT, links.finish(html, 'mockup-app.html'));
  console.log('wrote doc/html/mockup-app.html');
}

build();
