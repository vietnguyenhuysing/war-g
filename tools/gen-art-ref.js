#!/usr/bin/env node
// Chụp hình quân và nhà đang có trong game (game/public/art/*.svg) thành PNG để đính kèm làm hình mẫu cho công cụ tạo hình AI.
// Ra doc/art/art-mau/: từng quân 1024 x 1024 nền hồng cánh sen (dễ tách nền), và một bảng chung bang-mau.png.
//   node tools/gen-art-ref.js     (cần đã cài gói trong game/: Playwright)
// Chạy lại khi đổi hình quân trong game (D-214: hình trong game là bản chuẩn).
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = require(path.resolve(__dirname, '../game/node_modules/@playwright/test'));
const units = require('./art-prompt-quan.json');

const ROOT = path.resolve(__dirname, '..');
const ART = path.join(ROOT, 'game', 'public', 'art');
const OUT = path.join(ROOT, 'doc', 'art', 'art-mau');
const data = id => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(ART, id + '.svg')).toString('base64');
const BUILDINGS = [['nha-nho', 'Nhà nhỏ'], ['nha-to', 'Nhà to'], ['nha-lon', 'Nhà lớn'], ['nha-xang', 'Nguồn xăng']];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
  const shot = async (html, w, h, file) => {
    await page.setViewportSize({ width: w, height: h });
    await page.setContent('<!doctype html><body style="margin:0">' + html + '</body>');
    await page.evaluate(() => Promise.all([...document.images].map(i => i.decode())));
    await page.screenshot({ path: path.join(OUT, file) });
  };
  for (const u of units) await shot(`<div style="width:1024px;height:1024px;background:#ff00ff;display:grid;place-items:center"><img src="${data(u.id)}" style="width:900px;height:900px"></div>`, 1024, 1024, u.id + '.png');
  const cell = ([id, name]) => `<div style="text-align:center;font:600 26px Segoe UI,sans-serif;color:#23211c"><img src="${data(id)}" style="width:280px;height:280px;display:block;margin:auto">${name}</div>`;
  const grid = list => `<div style="display:grid;grid-template-columns:repeat(5,300px);gap:14px">${list.map(cell).join('')}</div>`;
  const inside = units.filter(u => u.team === 'Trong nhà').map(u => [u.id, u.name]);
  const outside = units.filter(u => u.team === 'Ngoài vườn' && !u.boss).map(u => [u.id, u.name]);
  const rest = [...units.filter(u => u.boss).map(u => [u.id, 'Trùm']), ...BUILDINGS];
  await shot(`<div style="width:1560px;height:1040px;background:#e8e0cc;padding:20px 17px;box-sizing:border-box;display:flex;flex-direction:column;gap:18px">${grid(inside)}${grid(outside)}${grid(rest)}</div>`, 1560, 1040, 'bang-mau.png');
  await browser.close();
  console.log('wrote doc/art/art-mau/ (' + (units.length + 1) + ' hình)');
})().catch(e => { console.error(e); process.exit(1); });
