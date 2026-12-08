#!/usr/bin/env node
// Chép hình quân mini để trên sa bàn (media/sa-ban-11-loai-svg-128px/) vào game/public/art/saban/ (D-250).
// Đế phe vẽ sẵn trong hình bị bỏ: game tự vẽ đế, tròn là Trong nhà, vuông là Ngoài vườn (I-629). Mỗi loài ra hai file:
//  - <loài>.svg: hình đứng yên (các trang mock dùng);
//  - <loài>.webp: dải khung hình cử động cho game (D-261). Game nạp SVG thành ảnh tĩnh nên cử động bằng CSS của hình gốc
//    được chụp sẵn thành SHEET.frames khung (cỡ và số khung khớp với game/src/scene/art.ts).
// Đổi hình gốc thì chạy lại:  node tools/gen-quan-sa-ban.js
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'media', 'sa-ban-11-loai-svg-128px');
const OUT = path.join(ROOT, 'game', 'public', 'art', 'saban');

const SHEET = { size: 160, frames: 32, cols: 8, fps: 10 };
const LOOP = SHEET.frames / SHEET.fps; // giây: một vòng cử động
const moving = {}; // hình còn cử động, đã bỏ đế, để chụp khung

fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(SRC).sort()) {
  if (!f.endsWith('-mini-128px.svg')) continue;
  const id = f.replace('-mini-128px.svg', '');
  const src = fs.readFileSync(path.join(SRC, f), 'utf8');
  const base = /<g><ellipse cx="32" cy="55\.5"[^>]*><\/ellipse><\/g>/;
  if (!base.test(src)) throw new Error(`${f}: không thấy đế phe để bỏ`);
  // kéo giãn thời lượng mỗi cử động cho tròn số lần trong một vòng, để hết vòng nối lại không giật
  moving[id] = src.replace(base, '').replace(/(animation:[\w-]+ )([\d.]+)s/g, (_, head, d) => `${head}${(LOOP / Math.max(1, Math.round(LOOP / d))).toFixed(4)}s`);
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

// Chụp khung cử động: dừng mọi cử động tại từng mốc thời gian, chụp nền trong, rồi ghép thành một tấm
(async () => {
  const { chromium } = require(path.join(ROOT, 'game', 'node_modules', '@playwright', 'test'));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: SHEET.size, height: SHEET.size } });
  // chỉ chụp cho loài game đang đứng trên sa bàn (BOARD_UNITS trong art.ts)
  const used = fs.readFileSync(path.join(ROOT, 'game', 'src', 'scene', 'art.ts'), 'utf8').match(/BOARD_UNITS = \[([^\]]*)\]/)[1].match(/[a-z-]+/g);
  for (const [id, svg] of Object.entries(moving).filter(([id]) => used.includes(id))) {
    await page.setContent('<body style="margin:0">' + svg.replace(/<\?xml[^>]*>/, '').replace('width="128" height="128"', `width="${SHEET.size}" height="${SHEET.size}"`));
    const frames = [];
    for (let i = 0; i < SHEET.frames; i++) {
      await page.evaluate((ms) => { for (const a of document.getAnimations()) { a.pause(); a.currentTime = ms; } }, (i * 1000) / SHEET.fps);
      frames.push((await page.screenshot({ omitBackground: true })).toString('base64'));
    }
    const webp = await page.evaluate(async ({ frames, SHEET }) => {
      const c = document.createElement('canvas');
      c.width = SHEET.cols * SHEET.size;
      c.height = Math.ceil(frames.length / SHEET.cols) * SHEET.size;
      const g = c.getContext('2d');
      for (const [i, data] of frames.entries()) {
        const img = new Image();
        img.src = 'data:image/png;base64,' + data;
        await img.decode();
        g.drawImage(img, (i % SHEET.cols) * SHEET.size, Math.floor(i / SHEET.cols) * SHEET.size);
      }
      return c.toDataURL('image/webp', 0.92).split(',')[1];
    }, { frames, SHEET });
    fs.writeFileSync(path.join(OUT, id + '.webp'), Buffer.from(webp, 'base64'));
    console.log(`wrote game/public/art/saban/${id}.webp (${SHEET.frames} khung)`);
  }
  await browser.close();
})();
