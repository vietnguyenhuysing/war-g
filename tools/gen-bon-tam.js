#!/usr/bin/env node
// Vẽ các mảnh bồn tắm màn 8 vào game/public/art/phong-tam/bon-*.svg (D-258).
// Bồn cao 4 ô: thành trên (đứng được), 2 hàng nước, thành dưới; cầu ván bắc qua cả 4 ô.
// Màu và nét (sứ, nước, vịt, bọt, xà phòng, vòi, ván cầu) lấy theo media/art-9-phong-25d-autotile/phong-tam/bon-tam.svg.
// Mỗi mảnh là một ô 100 x 100, game chồng các lớp lên nhau (art.ts, tubTile). Chạy: node tools/gen-bon-tam.js
'use strict';
const fs = require('fs');
const path = require('path');
const OUT = path.resolve(__dirname, '..', 'game', 'public', 'art', 'phong-tam');

const LINE = '#293E4A', LINE2 = '#4D6E7D';
const grad = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c, a]) => `<stop offset="${o}%" stop-color="${c}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`;
const DEFS = '<defs>' +
  grad('rim', [[0, '#FFFFFF'], [100, '#DCECF2']]) +
  grad('inner', [[0, '#9EB9C5'], [68, '#C8DFE8'], [100, '#E2F1F6']]) +
  grad('skirt', [[0, '#F6FCFE'], [48, '#D5E6EE'], [84, '#ACC6D2'], [100, '#87A4B2']]) +
  grad('ao', [[0, '#0B6D9E', 0.46], [60, '#0B6D9E', 0.14], [100, '#0B6D9E', 0]]) +
  grad('chrome', [[0, '#FFFFFF'], [45, '#C8D7DF'], [100, '#6B8391']]) +
  '</defs>';
const files = {};
const add = (name, body) => { files[name] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">\n<!-- Bồn tắm màn 8: ${name} (sinh bằng tools/gen-bon-tam.js) -->\n${DEFS}\n${body}\n</svg>\n`; };

const bubbles = (list) => `<g stroke="#7EC2DC" stroke-width="1.3">${list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF"/>`).join('')}</g>`;
const waves = (list) => list.map(([x, y, w]) => `<path d="M ${x} ${y} Q ${x + w / 2} ${y - 4} ${x + w} ${y}" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.62"/>`).join('');
const GRID = '#2B6C86'; // vạch ô mờ trên sứ và nước, để đếm được ô

// ---------- thành bồn: mặt sứ rộng, có vân chống trượt để thấy là đứng lên được ----------
// l, r: đầu thành bo tròn (bên cạnh là sàn); không bo thì chạy tiếp sang ô kề hoặc đâm vào khung gỗ.
function rim(top, l, r) {
  const x0 = l ? 5 : -20, x1 = r ? 95 : 120, w = x1 - x0;
  const deckY = top ? 5 : 3, deckH = top ? 73 : 66;
  let s = '';
  if (!top) s += `<rect x="${x0}" y="82" width="${w}" height="16" rx="8" fill="#162832" opacity="0.28"/>` + // bóng đổ xuống sàn
    `<rect x="${x0}" y="40" width="${w}" height="52" rx="16" fill="url(#skirt)" stroke="${LINE}" stroke-width="2.6"/>`; // mặt đứng phía trước
  else s += `<rect x="${x0}" y="52" width="${w}" height="60" rx="14" fill="url(#inner)" stroke="${LINE2}" stroke-width="2.2"/>`; // lòng bồn phía xa
  s += `<rect x="${x0}" y="${deckY}" width="${w}" height="${deckH}" rx="18" fill="url(#rim)" stroke="${LINE}" stroke-width="2.6"/>`;
  s += `<path d="M ${l ? 20 : -2} ${deckY + 5} H ${r ? 80 : 102}" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" opacity="0.95"/>`;
  const dots = [];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) dots.push(`<circle cx="${20 + i * 20}" cy="${deckY + 20 + j * 16}" r="3.2"/>`);
  s += `<g fill="#A9C6D3" opacity="0.8">${dots.join('')}</g>`;
  s += `<path d="${l ? '' : `M 0 ${deckY + 3} V ${deckY + deckH - 3}`}" stroke="${GRID}" stroke-width="1.6" opacity="0.3"/>`;
  return s;
}
for (const [half, top] of [['t', true], ['b', false]]) {
  for (const [suffix, l, r] of [['', false, false], ['-trai', true, false], ['-phai', false, true], ['-hai', true, true]]) add(`bon-thanh-${half}${suffix}`, rim(top, l, r));
}

// ---------- nước ----------
const water = (top) => `<rect width="100" height="100" fill="#38C4F2"/>` +
  (top ? `<rect width="100" height="30" fill="url(#ao)"/><path d="M 0 2 H 100" stroke="#FFFFFF" stroke-width="2" opacity="0.88"/>`
    : `<path d="M 0 96 H 100" stroke="#E8FAFF" stroke-width="3" opacity="0.85"/>`) +
  waves(top ? [[16, 46, 50], [44, 76, 38]] : [[26, 26, 50], [12, 62, 36]]) +
  bubbles(top ? [[22, 24, 4.5], [30, 20, 3.2]] : [[70, 74, 4.8], [79, 78, 3.4]]) +
  `<path d="M 0 0 V 100 ${top ? '' : 'M 0 0 H 100'}" stroke="${GRID}" stroke-width="1.6" opacity="0.22"/>`;
add('bon-nuoc-t', water(true));
add('bon-nuoc-b', water(false));

// thành đầu bồn: chỉ cần khi bồn dừng giữa sàn (không chạm khung gỗ)
const end = (x) => `<rect x="${x}" y="-6" width="24" height="112" fill="url(#rim)" stroke="${LINE}" stroke-width="2.6"/><path d="M ${x + 8} 0 V 100" stroke="#FFFFFF" stroke-width="3.4" opacity="0.95"/>`;
add('bon-dau-trai', end(0));
add('bon-dau-phai', end(76));

// ---------- đồ trang trí ----------
add('bon-vit', `<g transform="translate(52 52) scale(1.9)">
  <ellipse cx="0" cy="11" rx="20" ry="6.5" fill="none" stroke="#E8FAFF" stroke-width="2" opacity="0.88"/>
  <path d="M -14 5 Q -16 -3 -9 -3 L -4 -2 Q 8 -3 13 3 Q 15 11 4 12 L -7 12 Q -15 12 -14 5 Z" fill="#FACC15" stroke="#3E2A0F" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M -5 3 Q 2 1 5 6 Q 1 9 -5 7" fill="#EAB308" stroke="#3E2A0F" stroke-width="1" stroke-linecap="round"/>
  <circle cx="6" cy="-7" r="8.5" fill="#FDE047" stroke="#3E2A0F" stroke-width="1.5"/>
  <path d="M 13 -8 Q 20 -7 19 -4 Q 15 -2 12 -4 Z" fill="#F97316" stroke="#3E2A0F" stroke-width="1.2" stroke-linejoin="round"/>
  <circle cx="9.5" cy="-8.2" r="1.8" fill="#1F160D"/>
</g>`);
add('bon-bot', bubbles([[16, 22, 15], [38, 36, 11], [14, 52, 13], [30, 70, 16], [10, 84, 10], [52, 58, 7], [46, 84, 6]]));
add('bon-voi', `<path d="M 40 52 Q 33 58 33 82" fill="none" stroke="#8EE5FF" stroke-width="9" stroke-linecap="round" opacity="0.74"/>
<path d="M 40 52 Q 33 58 33 82" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.94"/>
${bubbles([[32, 86, 9], [46, 90, 7], [20, 91, 6]])}
<rect x="72" y="14" width="26" height="72" rx="12" fill="url(#chrome)" stroke="${LINE}" stroke-width="2.4"/>
<circle cx="85" cy="28" r="8" fill="url(#chrome)" stroke="${LINE}" stroke-width="2"/><circle cx="85" cy="28" r="3.2" fill="#EF4444"/>
<circle cx="85" cy="72" r="8" fill="url(#chrome)" stroke="${LINE}" stroke-width="2"/><circle cx="85" cy="72" r="3.2" fill="#2563EB"/>
<path d="M 85 50 H 55 Q 40 50 40 42" fill="none" stroke="${LINE}" stroke-width="15" stroke-linecap="round"/>
<path d="M 85 50 H 55 Q 40 50 40 42" fill="none" stroke="#DCE8EE" stroke-width="10" stroke-linecap="round"/>
<circle cx="85" cy="50" r="7" fill="url(#chrome)" stroke="${LINE}" stroke-width="2"/>`);
add('bon-xa-phong', `<g transform="translate(20 24) rotate(-16)">
  <rect x="2" y="5" width="52" height="29" rx="13" fill="#293E4A" opacity="0.22"/>
  <rect x="0" y="0" width="52" height="29" rx="13" fill="#FB9FA4" stroke="#7C323B" stroke-width="2.6"/>
  <rect x="8" y="5" width="30" height="8" rx="4" fill="#FFD9DC" opacity="0.9"/>
</g>`);

// ---------- cầu ván: 't' đầu trên (gác lên thành), 'giua' đoạn trên nước, 'b' đầu dưới ----------
function bridge(part) {
  const y0 = part === 't' ? 6 : 0, y1 = part === 'b' ? 90 : 100, h = y1 - y0;
  let s = `<rect x="86" y="${y0 + 8}" width="10" height="${y1 - y0 - (part === 'b' ? 0 : 8)}" fill="#0A4F73" opacity="0.28"/>`;
  s += `<rect x="16" y="${y0}" width="68" height="${h}" fill="#D4A366"/>`;
  s += '<g stroke="#996934" stroke-width="2">' + [16, 32, 48, 64, 80, 96].filter(y => y > y0 && y < y1).map(y => `<path d="M 16 ${y} H 84"/>`).join('') + '</g>';
  for (const x of [10, 81.5]) s += `<rect x="${x}" y="${y0}" width="8.5" height="${h}" fill="#F4E2C6" stroke="#2B1D12" stroke-width="2"/>`;
  const posts = part === 't' ? [y0, 62] : part === 'b' ? [26, y1 - 12] : [44];
  for (const y of posts) for (const x of [8, 79.5]) s += `<rect x="${x}" y="${y}" width="12.5" height="12" rx="2" fill="#8C5D2E" stroke="#2B1D12" stroke-width="1.8"/>`;
  if (part === 't') s += `<path d="M 16 ${y0} H 84" stroke="#2B1D12" stroke-width="2.4"/>`;
  if (part === 'b') s += `<rect x="16" y="${y1}" width="68" height="7" fill="#9C6B38" stroke="#2B1D12" stroke-width="2"/>`;
  return s;
}
for (const part of ['t', 'giua', 'b']) add(`bon-cau-${part}`, bridge(part));

for (const f of fs.readdirSync(OUT)) if (f.startsWith('bon-')) fs.unlinkSync(path.join(OUT, f));
for (const [name, body] of Object.entries(files)) fs.writeFileSync(path.join(OUT, `${name}.svg`), body);
console.log(`wrote ${Object.keys(files).length} mảnh vào game/public/art/phong-tam/`);
