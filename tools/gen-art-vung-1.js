// Sinh hình thử cho các ô địa hình theo phòng của vùng 1 (doc/art/hinh-anh-vung-1.md).
// Mỗi phòng một thư mục trong game/public/art/<phong>/ gồm san, tham, gam, dodac, nuoc (.svg).
// Phòng bếp (màn 1) dùng các file ở thẳng game/public/art/, không sinh ở đây.
// ĐÃ THAY (D-255): ô của 9 phòng giờ là bộ tự nối, chép bằng tools/gen-o-dia-hinh.js. Script này dừng ngay để không đè mất.
console.error('Đã thay bằng tools/gen-o-dia-hinh.js (D-255). Không sinh gì.');
process.exit(1);
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'game', 'public', 'art');
const svg = (body, note) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">\n  <!-- ${note} (sinh bằng tools/gen-art-vung-1.js) -->\n${body}\n</svg>\n`;

// ---------- sàn ----------
function gachBong(p) {
  const c4 = (r, f) => [0, 100].flatMap(x => [0, 100].map(y => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`)).join('');
  return `  <rect width="100" height="100" fill="${p.base}"/>
  ${c4(24, p.ring)}${c4(15, p.base)}${c4(7, p.dot)}
  <g transform="translate(50 50)">
    <ellipse rx="5" ry="14" transform="rotate(45)" fill="${p.petal2}"/><ellipse rx="5" ry="14" transform="rotate(-45)" fill="${p.petal2}"/>
    <ellipse rx="8" ry="18" fill="${p.dot}"/><ellipse rx="18" ry="8" fill="${p.dot}"/>
    <circle r="6" fill="${p.ring}"/><circle r="2.5" fill="${p.base}"/>
  </g>
  <rect x="0.75" y="0.75" width="98.5" height="98.5" fill="none" stroke="${p.grout}" stroke-width="1.5"/>`;
}

function vanGo(p) { // sàn ván gỗ: ba tấm ván, mối nối lệch nhau
  const knots = p.nails ? `<g fill="${p.seam}"><circle cx="6" cy="16" r="1.6"/><circle cx="94" cy="16" r="1.6"/><circle cx="6" cy="50" r="1.6"/><circle cx="94" cy="50" r="1.6"/><circle cx="6" cy="83" r="1.6"/><circle cx="94" cy="83" r="1.6"/></g>` : '';
  return `  <rect width="100" height="100" fill="${p.a}"/>
  <rect y="33.3" width="100" height="33.4" fill="${p.b}"/>
  <g fill="none" stroke="${p.grain}" stroke-width="1.4" stroke-linecap="round" opacity="0.8">
    <path d="M8 12 Q40 9 70 13"/><path d="M30 24 Q60 27 92 23"/><path d="M5 45 Q35 49 62 45"/><path d="M50 58 Q75 55 96 58"/><path d="M10 78 Q45 75 80 79"/><path d="M20 90 Q50 93 88 90"/>
    <ellipse cx="78" cy="47" rx="4" ry="2"/>
  </g>
  <g stroke="${p.seam}" stroke-width="2"><path d="M0 33.3 H100 M0 66.6 H100"/><path d="M32 0 V33.3 M74 33.3 V66.6 M46 66.6 V100"/></g>
  ${knots}
  <rect x="0.75" y="0.75" width="98.5" height="98.5" fill="none" stroke="${p.seam}" stroke-width="1.5"/>`;
}

function xiMang(p) {
  const dots = [[14, 20, 1.6], [70, 12, 1.2], [40, 44, 1.4], [86, 60, 1.8], [22, 76, 1.2], [58, 88, 1.5], [90, 30, 1], [8, 52, 1.3]];
  return `  <rect width="100" height="100" fill="${p.base}"/>
  <g fill="${p.speck}">${dots.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
  ${p.stain ? `<ellipse cx="62" cy="64" rx="16" ry="9" fill="#2d2f33" opacity="0.12"/><ellipse cx="54" cy="70" rx="6" ry="4" fill="#2d2f33" opacity="0.1"/>` : ''}
  <rect x="0.75" y="0.75" width="98.5" height="98.5" fill="none" stroke="${p.joint}" stroke-width="1.5"/>`;
}

function mosaic(p) { // gạch men ô nhỏ 4 x 4
  let s = `  <rect width="100" height="100" fill="${p.grout}"/>\n  `;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) s += `<rect x="${1 + i * 25}" y="${1 + j * 25}" width="23" height="23" rx="2" fill="${(i * 3 + j * 5) % 7 === 0 ? p.b : p.a}"/>`;
  return s;
}

function gachTau(p) { // gạch tàu đỏ 2 x 2
  return `  <rect width="100" height="100" fill="${p.grout}"/>
  <rect x="1.5" y="1.5" width="46" height="46" rx="1.5" fill="${p.a}"/><rect x="51.5" y="1.5" width="47" height="46" rx="1.5" fill="${p.b}"/>
  <rect x="1.5" y="51.5" width="46" height="47" rx="1.5" fill="${p.b}"/><rect x="51.5" y="51.5" width="47" height="47" rx="1.5" fill="${p.a}"/>
  <g fill="${p.wear}" opacity="0.5"><ellipse cx="20" cy="30" rx="7" ry="4"/><ellipse cx="76" cy="74" rx="8" ry="5"/></g>`;
}

function caro(p) { // gạch ca-rô hai màu
  return `  <rect width="100" height="100" fill="${p.a}"/>
  <rect width="50" height="50" fill="${p.b}"/><rect x="50" y="50" width="50" height="50" fill="${p.b}"/>
  <rect x="0.75" y="0.75" width="98.5" height="98.5" fill="none" stroke="${p.grout}" stroke-width="1.5"/>`;
}

function co(p) { // cỏ
  const tufts = [[16, 20], [64, 14], [38, 46], [84, 44], [12, 72], [56, 78], [86, 88], [30, 92]];
  return `  <rect width="100" height="100" fill="${p.base}"/>
  <g fill="${p.light}" opacity="0.6"><ellipse cx="30" cy="30" rx="18" ry="10"/><ellipse cx="74" cy="70" rx="20" ry="11"/></g>
  <g fill="none" stroke="${p.blade}" stroke-width="2" stroke-linecap="round">${tufts.map(([x, y]) => `<path d="M${x - 4} ${y + 3} L${x - 2} ${y - 4} M${x} ${y + 3} L${x} ${y - 6} M${x + 4} ${y + 3} L${x + 2} ${y - 4}"/>`).join('')}</g>
  <circle cx="48" cy="22" r="2.4" fill="#fff6c8"/><circle cx="48" cy="22" r="1" fill="#f2c94c"/>`;
}

// ---------- thảm ----------
function thamThoi(p) {
  return `  <rect width="100" height="100" fill="${p.base}"/>
  <polygon points="50,2 98,50 50,98 2,50" fill="${p.mid}" stroke="${p.line}" stroke-width="3"/>
  <polygon points="50,24 76,50 50,76 24,50" fill="${p.inner}"/>
  <polygon points="50,38 62,50 50,62 38,50" fill="${p.mid}"/>
  <g fill="${p.line}"><circle cx="12" cy="12" r="3"/><circle cx="88" cy="12" r="3"/><circle cx="12" cy="88" r="3"/><circle cx="88" cy="88" r="3"/></g>`;
}
function thamSoc(p) { // thảm sọc: thảm cao su, thảm chạy, thảm xơ dừa
  let s = `  <rect width="100" height="100" fill="${p.base}"/>\n  <g fill="${p.stripe}">`;
  for (let y = p.gap; y < 100; y += p.gap * 2) s += `<rect y="${y}" width="100" height="${p.gap}"/>`;
  return s + `</g>${p.edge ? `\n  <rect x="4" y="0" width="5" height="100" fill="${p.edge}"/><rect x="91" y="0" width="5" height="100" fill="${p.edge}"/>` : ''}`;
}
function thamChamBi(p) {
  const d = [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75], [0, 50], [100, 50], [50, 0], [50, 100]];
  return `  <rect width="100" height="100" fill="${p.base}"/>
  <g fill="${p.dot}">${d.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g>
  <g fill="none" stroke="${p.fluff}" stroke-width="1.5" opacity="0.7"><path d="M10 40 q4 -4 8 0"/><path d="M60 12 q4 -4 8 0"/><path d="M84 90 q4 -4 8 0"/></g>`;
}
function thamSong(p) {
  return `  <rect width="100" height="100" fill="${p.base}"/>
  <g fill="none" stroke="${p.wave}" stroke-width="4" stroke-linecap="round">
    <path d="M0 22 Q12.5 12 25 22 T50 22 T75 22 T100 22"/><path d="M0 52 Q12.5 42 25 52 T50 52 T75 52 T100 52"/><path d="M0 82 Q12.5 72 25 82 T50 82 T75 82 T100 82"/>
  </g>`;
}
function chanChapVa(p) {
  return `  <rect width="50" height="50" fill="${p.c[0]}"/><rect x="50" width="50" height="50" fill="${p.c[1]}"/>
  <rect y="50" width="50" height="50" fill="${p.c[2]}"/><rect x="50" y="50" width="50" height="50" fill="${p.c[3]}"/>
  <g fill="none" stroke="${p.stitch}" stroke-width="2" stroke-dasharray="4 4"><path d="M50 2 V98 M2 50 H98"/><rect x="3" y="3" width="94" height="94"/></g>
  <circle cx="25" cy="25" r="6" fill="${p.c[3]}" opacity="0.7"/><circle cx="75" cy="75" r="6" fill="${p.c[0]}" opacity="0.7"/>`;
}
function luongDat(p) {
  return `  <rect width="100" height="100" fill="${p.base}"/>
  <g fill="${p.ridge}"><rect y="8" width="100" height="14" rx="7"/><rect y="42" width="100" height="14" rx="7"/><rect y="76" width="100" height="14" rx="7"/></g>
  <g fill="#6ab04c" stroke="#2f6b1f" stroke-width="1.2">
    <path d="M22 12 q-6 -8 -1 -12 q4 4 1 12Z"/><path d="M22 12 q6 -8 1 -12"/><path d="M62 46 q-6 -8 -1 -12 q4 4 1 12Z"/><path d="M80 80 q-6 -8 -1 -12 q4 4 1 12Z"/><path d="M40 80 q6 -8 1 -12 q-4 4 -1 12Z"/>
  </g>`;
}

// ---------- gầm: nền tối, mép đồ ở trên ----------
function gam(p) {
  const legs = p.legs === false ? '' : `<rect x="6" y="17" width="10" height="16" rx="2" fill="${p.leg}"/><rect x="84" y="17" width="10" height="16" rx="2" fill="${p.leg}"/>`;
  const edge = p.edge === 'chan' // mép chăn có tua
    ? `<rect width="100" height="14" fill="${p.top}"/><path d="M0 14 ${Array.from({ length: 10 }, (_, i) => `q5 8 10 0`).join(' ')} V0 H0Z" fill="${p.top}"/>`
    : p.edge === 'la' // bụi rậm: mép lá
      ? `<rect width="100" height="10" fill="${p.top}"/>${[0, 16, 32, 48, 64, 80, 96].map(x => `<ellipse cx="${x}" cy="12" rx="10" ry="8" fill="${p.top}"/>`).join('')}${[8, 40, 72].map(x => `<ellipse cx="${x}" cy="8" rx="6" ry="4" fill="${p.lip}"/>`).join('')}`
      : `<rect width="100" height="13" fill="${p.top}"/><rect y="13" width="100" height="4" fill="${p.lip}"/>`;
  return `  <defs><linearGradient id="bong" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.dark}"/><stop offset="1" stop-color="${p.floor}"/></linearGradient></defs>
  <rect width="100" height="100" fill="url(#bong)"/>
  ${edge}
  ${legs}
  <g fill="#d8d0c0" opacity="0.35"><circle cx="34" cy="74" r="2"/><circle cx="66" cy="82" r="1.6"/><circle cx="58" cy="48" r="1.4"/></g>`;
}

// ---------- đồ đạc: mặt trên và mặt trước ----------
function matTu(p) {
  return `  <rect width="100" height="100" fill="${p.top}"/>
  <rect width="100" height="5" fill="${p.hi}"/>
  <g fill="none" stroke="${p.grain}" stroke-width="2" stroke-linecap="round"><path d="M4 20 Q30 14 52 21 T98 18"/><path d="M2 38 Q24 44 50 37 T96 40"/><path d="M6 56 Q34 50 60 57 T98 54"/></g>
  <rect y="70" width="100" height="30" fill="${p.front}"/><rect y="70" width="100" height="3" fill="${p.edge}"/>
  <circle cx="50" cy="86" r="4.5" fill="${p.knob}" stroke="${p.edge}" stroke-width="1.5"/>
  ${p.extra ?? ''}`;
}
function khanCaro(p) { // bàn phủ khăn ca-rô
  let s = `  <rect width="100" height="100" fill="${p.light}"/>\n  <g fill="${p.check}" opacity="0.55">`;
  for (let i = 0; i < 100; i += 20) s += `<rect x="${i}" y="0" width="10" height="72"/><rect x="0" y="${i}" width="100" height="10"/>`;
  s += `</g>\n  <rect y="72" width="100" height="28" fill="${p.front}"/>`;
  s += `<path d="M0 72 ${Array.from({ length: 5 }, () => 'q10 10 20 0').join(' ')}" fill="${p.light}"/>`;
  return s + `\n  <rect y="92" width="100" height="8" fill="#3b2a1a" opacity="0.35"/>`;
}
function keSat(p) {
  return `  <rect width="100" height="100" fill="#8e969f"/>
  <g stroke="#6b737c" stroke-width="2"><path d="M0 33 H100 M0 66 H100"/></g>
  <g stroke="#3a3d42" stroke-width="1.5">
    <circle cx="24" cy="22" r="13" fill="#c0392b"/><ellipse cx="24" cy="20" rx="10" ry="3" fill="#e57368"/>
    <circle cx="54" cy="22" r="11" fill="#2e86c1"/><ellipse cx="54" cy="20" rx="8" ry="3" fill="#6fb1e0"/>
    <rect x="66" y="40" width="30" height="20" rx="2" fill="#e67e22"/><rect x="76" y="36" width="10" height="5" rx="1.5" fill="none"/>
    <circle cx="20" cy="52" r="9" fill="#f1c40f"/>
  </g>
  <rect y="72" width="100" height="28" fill="#5d646c"/><rect y="72" width="100" height="3" fill="#3a3d42"/>
  <g fill="#3a3d42"><circle cx="8" cy="86" r="2.5"/><circle cx="92" cy="86" r="2.5"/></g>`;
}
function ruong(p) {
  return `  <rect width="100" height="100" fill="#7a5230"/>
  <rect x="4" y="6" width="92" height="62" rx="6" fill="#9c6b3f" stroke="#4e3219" stroke-width="2.5"/>
  <g fill="#4e3219"><rect x="22" y="6" width="8" height="62"/><rect x="70" y="6" width="8" height="62"/></g>
  <g fill="#c9a24a"><rect x="21" y="30" width="10" height="8" rx="1.5"/><rect x="69" y="30" width="10" height="8" rx="1.5"/></g>
  <rect y="72" width="100" height="28" fill="#5c3c20"/><rect y="72" width="100" height="3" fill="#3a2513"/>
  <rect x="44" y="80" width="12" height="12" rx="2" fill="#c9a24a" stroke="#3a2513" stroke-width="1.5"/>`;
}
function chauCay(floor) { // chậu cây đặt trên sàn của phòng đó
  return `${floor}
  <ellipse cx="50" cy="90" rx="34" ry="7" fill="#000" opacity="0.18"/>
  <path d="M20 54 L80 54 L72 92 L28 92Z" fill="#c0663c" stroke="#6e3418" stroke-width="2.5" stroke-linejoin="round"/>
  <rect x="16" y="48" width="68" height="10" rx="3" fill="#d2774a" stroke="#6e3418" stroke-width="2.5"/>
  <g stroke="#2f6b1f" stroke-width="2" stroke-linejoin="round">
    <ellipse cx="34" cy="34" rx="16" ry="10" fill="#5aa845" transform="rotate(-30 34 34)"/>
    <ellipse cx="66" cy="34" rx="16" ry="10" fill="#5aa845" transform="rotate(30 66 34)"/>
    <ellipse cx="50" cy="24" rx="10" ry="18" fill="#6cbf55"/>
  </g>
  <path d="M50 44 V14" stroke="#2f6b1f" stroke-width="1.5"/>`;
}

// ---------- nước ----------
function vung(floor, p) {
  return `${floor}
  <path d="M10 30 Q8 8 34 10 Q52 2 70 12 Q96 10 92 36 Q102 58 88 74 Q86 96 60 90 Q40 100 24 88 Q2 84 8 62 Q-2 46 10 30Z" fill="${p.water}" stroke="${p.edge}" stroke-width="2.5"/>
  <path d="M26 30 Q36 20 50 24" fill="none" stroke="#e6f4fb" stroke-width="5" stroke-linecap="round" opacity="0.9"/>
  <circle cx="64" cy="64" r="4" fill="#e6f4fb" opacity="0.9"/>`;
}
function nuocTran() { // nước phủ kín ô, các ô liền nhau thành một dải
  return `  <rect width="100" height="100" fill="#7fbfe6"/>
  <g fill="none" stroke="#b9e0f5" stroke-width="3" stroke-linecap="round">
    <path d="M8 22 q8 -6 16 0 t16 0"/><path d="M56 40 q8 -6 16 0 t16 0"/><path d="M18 66 q8 -6 16 0 t16 0"/><path d="M62 84 q8 -6 16 0"/>
  </g>
  <g fill="#ffffff" opacity="0.8"><circle cx="82" cy="18" r="3"/><circle cx="88" cy="24" r="1.8"/><circle cx="12" cy="88" r="2.4"/></g>`;
}

// ---------- các phòng ----------
const P = {
  'phong-an': {
    note: 'Phòng ăn (màn 2)',
    san: gachBong({ base: '#e6ecdf', ring: '#cfe0d6', dot: '#e8d6b8', petal2: '#dfe6d6', grout: '#cbd6c6' }),
    tham: thamThoi({ base: '#5f7d5a', mid: '#557352', inner: '#c9b06a', line: '#d9c27c' }),
    gam: gam({ dark: '#2a2620', floor: '#5d6458', top: '#7b5634', lip: '#4f3520', leg: '#6b4a2c' }),
    dodac: khanCaro({ light: '#f6efe2', check: '#d64a3b', front: '#c94436' }),
    nuoc: p => vung(p, { water: '#8cc4e4', edge: '#5b9cc4' }),
  },
  'phong-khach': {
    note: 'Phòng khách (màn 3)',
    san: vanGo({ a: '#e2b979', b: '#d9ad6b', grain: '#c99a58', seam: '#b0843f' }),
    tham: thamThoi({ base: '#b4695e', mid: '#a65c52', inner: '#c48a5c', line: '#d6ae6c' }),
    gam: gam({ dark: '#262119', floor: '#7a6247', top: '#6f7d52', lip: '#4c5737', leg: '#4b3420' }),
    dodac: matTu({ top: '#7b5236', hi: '#946545', grain: '#65412a', front: '#5a3a24', edge: '#3d2717', knob: '#d9b77a' }),
    nuoc: p => vung(p, { water: '#8cc4e4', edge: '#5b9cc4' }),
  },
  gara: {
    note: 'Gara (màn 4)',
    san: xiMang({ base: '#c9cbc8', speck: '#b0b3b0', joint: '#adb0ad', stain: true }),
    tham: thamSoc({ base: '#3f4246', stripe: '#2c2e31', gap: 8 }),
    gam: gam({ dark: '#1f2124', floor: '#7c7f7c', top: '#8e969f', lip: '#5d646c', leg: '#5d646c' }),
    dodac: keSat(),
    nuoc: p => vung(p, { water: '#86b9d6', edge: '#5a8aa6' }),
  },
  'gac-mai': {
    note: 'Gác mái (màn 5)',
    san: vanGo({ a: '#b38a5e', b: '#a67e53', grain: '#8f6b44', seam: '#6f5133', nails: true }),
    tham: chanChapVa({ c: ['#a86b5b', '#7d8f6a', '#c2a46a', '#6d7f99'], stitch: '#efe2c8' }),
    gam: gam({ dark: '#1c1712', floor: '#6b5640', top: '#6e4c2e', lip: '#422d1a', leg: '#4e3520' }),
    dodac: ruong(),
    nuoc: p => vung(p, { water: '#86b5cf', edge: '#5a86a0' }),
  },
  'phong-ngu': {
    note: 'Phòng ngủ (màn 6)',
    san: vanGo({ a: '#efd9b6', b: '#e8cfa8', grain: '#d9bb8d', seam: '#c9a876' }),
    tham: thamChamBi({ base: '#e8b7c2', dot: '#f6dde3', fluff: '#ffffff' }), // hồng: thảm xanh nhạt trông như vũng nước
    gam: gam({ dark: '#221f24', floor: '#8c7d68', top: '#8fb3d9', lip: '#6b8fb8', leg: '#a08060', edge: 'chan', legs: false }),
    dodac: matTu({ top: '#f2efe8', hi: '#ffffff', grain: '#e2ddd2', front: '#d9d3c6', edge: '#a8a091', knob: '#c9a24a' }),
    nuoc: p => vung(p, { water: '#8cc4e4', edge: '#5b9cc4' }),
  },
  'hanh-lang': {
    note: 'Hành lang (màn 7)',
    san: caro({ a: '#e8e2d4', b: '#b9b2a2', grout: '#a39c8c' }),
    tham: thamSoc({ base: '#8e3b36', stripe: '#a5524a', gap: 10, edge: '#d6ae6c' }),
    gam: gam({ dark: '#1d1a17', floor: '#7d776b', top: '#8a6a4a', lip: '#5a4430', leg: '#5a4430' }),
    dodac: matTu({ top: '#9b7752', hi: '#b08a62', grain: '#84633f', front: '#755636', edge: '#4f3a24', knob: '#e3c38c',
      extra: '<g stroke="#2d2f33" stroke-width="2"><ellipse cx="34" cy="38" rx="9" ry="20" fill="#3d7be0" transform="rotate(-12 34 38)"/><ellipse cx="60" cy="36" rx="9" ry="20" fill="#3d7be0" transform="rotate(10 60 36)"/></g><g fill="#ffffff" opacity="0.6"><rect x="30" y="22" width="8" height="3" rx="1.5" transform="rotate(-12 34 38)"/><rect x="56" y="20" width="8" height="3" rx="1.5" transform="rotate(10 60 36)"/></g>' }),
    nuoc: p => vung(p, { water: '#8cc4e4', edge: '#5b9cc4' }),
  },
  'phong-tam': {
    note: 'Phòng tắm (màn 8)',
    san: mosaic({ a: '#eef5f7', b: '#bfe0ea', grout: '#c8d3d6' }),
    tham: thamSong({ base: '#8fbf7a', wave: '#b5d9a3' }), // xanh lá: phòng tắm có nước thật, thảm không được xanh lam
    gam: gam({ dark: '#1f2527', floor: '#8fa2a8', top: '#e9eef0', lip: '#b8c4c8', leg: '#b8c4c8' }),
    dodac: matTu({ top: '#f4f8f9', hi: '#ffffff', grain: '#e1e9ec', front: '#dbe4e7', edge: '#9fb0b5', knob: '#9fb0b5',
      extra: '<ellipse cx="50" cy="34" rx="28" ry="18" fill="#dfeef3" stroke="#9fb0b5" stroke-width="2.5"/><circle cx="50" cy="36" r="3" fill="#9fb0b5"/><rect x="46" y="8" width="8" height="10" rx="2" fill="#c0c8cc" stroke="#7d8a8f" stroke-width="1.5"/>' }),
    nuoc: () => nuocTran(),
  },
  'hien-sau': {
    note: 'Hiên sau (màn 9)',
    san: gachTau({ a: '#d98a62', b: '#d1805a', grout: '#b8a58c', wear: '#e8a988' }),
    tham: thamSoc({ base: '#b88a4e', stripe: '#a37840', gap: 5, edge: '#7a5428' }),
    gam: gam({ dark: '#241c16', floor: '#8e6a52', top: '#8a6440', lip: '#5c4126', leg: '#5c4126' }),
    dodac: f => chauCay(f),
    nuoc: p => vung(p, { water: '#8cbfdc', edge: '#5b92b4' }),
  },
  'goc-vuon': {
    note: 'Góc vườn (màn 10)',
    san: co({ base: '#a9cf7e', light: '#bbdb92', blade: '#6f9f45' }),
    tham: luongDat({ base: '#8a6440', ridge: '#a37a50' }),
    gam: gam({ dark: '#16220f', floor: '#5d7a3e', top: '#3f7a2c', lip: '#5a9a3e', edge: 'la', legs: false }),
    dodac: f => chauCay(f),
    nuoc: p => vung(p, { water: '#8fae9a', edge: '#6b7f52' }),
  },
};

let n = 0;
for (const [id, t] of Object.entries(P)) {
  const dir = path.join(OUT, id);
  fs.mkdirSync(dir, { recursive: true });
  const floor = t.san;
  const files = {
    san: t.san, tham: t.tham, gam: t.gam,
    dodac: typeof t.dodac === 'function' ? t.dodac(floor) : t.dodac,
    nuoc: t.nuoc(floor),
  };
  for (const [k, body] of Object.entries(files)) {
    fs.writeFileSync(path.join(dir, k + '.svg'), svg(body, `${t.note}: ${k}`));
    n++;
  }
}
console.log(`Đã sinh ${n} file trong ${path.relative(process.cwd(), OUT)}`);
module.exports = { THEMES: Object.keys(P) };
