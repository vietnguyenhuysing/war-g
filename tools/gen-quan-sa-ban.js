#!/usr/bin/env node
// Chép hình quân mini để trên sa bàn (media/sa-ban-11-loai-svg-128px/) vào game/public/art/saban/ (D-250).
// Hai thứ được bỏ khỏi bản chép:
//  - đế phe vẽ sẵn trong hình: game tự vẽ đế, tròn là Trong nhà, vuông là Ngoài vườn (I-629);
//  - cử động bằng CSS (thở, cánh quạt): game nạp SVG thành ảnh tĩnh nên không chạy được.
// Đổi hình gốc thì chạy lại:  node tools/gen-quan-sa-ban.js
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'media', 'sa-ban-11-loai-svg-128px');
const OUT = path.join(ROOT, 'game', 'public', 'art', 'saban');

fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(SRC).sort()) {
  if (!f.endsWith('-mini-128px.svg')) continue;
  const id = f.replace('-mini-128px.svg', '');
  const src = fs.readFileSync(path.join(SRC, f), 'utf8');
  const base = /<g><ellipse cx="32" cy="55\.5"[^>]*><\/ellipse><\/g>/;
  if (!base.test(src)) throw new Error(`${f}: không thấy đế phe để bỏ`);
  const out = src.replace(base, '').replace(/<style>[\s\S]*?<\/style>/, '').replace(/ style="[^"]*"/g, '');
  fs.writeFileSync(path.join(OUT, id + '.svg'), out);
  console.log(`wrote game/public/art/saban/${id}.svg`);
}

// Trang bản mẫu Sa bàn 2.5D nhúng hình quân trong biến SPRITE_DATA; trang không tự vẽ đế phe nên dùng hình còn đế
const PAGE = path.join(ROOT, 'doc', 'html', 'sa-ban-2-5d.html');
const data = {};
for (const f of fs.readdirSync(SRC).sort()) {
  if (f.endsWith('-mini-128px.svg')) data[f.replace('-mini-128px.svg', '')] = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(SRC, f)).toString('base64');
}
const html = fs.readFileSync(PAGE, 'utf8');
const re = /SPRITE_DATA\s*=\s*\{[\s\S]*?\};/;
if (!re.test(html)) throw new Error('sa-ban-2-5d.html: không thấy SPRITE_DATA');
fs.writeFileSync(PAGE, html.replace(re, () => `SPRITE_DATA=${JSON.stringify(data)};`));
console.log('wrote doc/html/sa-ban-2-5d.html (hình quân)');
