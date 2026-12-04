// Thẻ chỉ số từng loài, dùng chung cho ba trang: chi-so-dot-dau.html, brainstorm.html (chủ đề 15) và animals.html.
// Số lấy từ hai bảng trong doc/thiet-ke/chi-so-dot-dau.md:
//   - bảng nằm ngay dưới dòng <!--the-loai-->: mỗi cột là một loài, ô có ▲/▼ là điểm mạnh/yếu, "(gốc x)" là số gốc;
//   - bảng nằm ngay dưới dòng <!--muc-toi-da-->: mức tối đa của các chỉ số tính bằng phần trăm, vẽ thành thanh.
// Liên quan: D-048, D-049, I-450 đến I-456.
'use strict';
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'doc', 'thiet-ke', 'chi-so-dot-dau.md');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
const slug = s => plain(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const txt = s => esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
const splitRow = l => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());

function tableAfter(L, marker) {
  let k = L.findIndex(l => l.trim() === marker);
  if (k < 0) return null;
  k++;
  while (k < L.length && !L[k].trim()) k++;
  const buf = [];
  while (k < L.length && L[k].trim().startsWith('|')) buf.push(L[k++]);
  return { head: splitRow(buf[0]), rows: buf.slice(2).map(splitRow) };
}

let cache;
function load() {
  if (cache) return cache;
  const L = fs.readFileSync(SRC, 'utf8').replace(/\r\n/g, '\n').split('\n');
  const t = tableAfter(L, '<!--the-loai-->');
  if (!t) throw new Error('chi-so-dot-dau.md: thiếu bảng dưới <!--the-loai-->');
  const m = tableAfter(L, '<!--muc-toi-da-->');
  const max = [];
  if (m) for (const r of m.rows) max.push({ key: r[0], label: r[1], n: parseFloat(r[1]) });
  return (cache = { head: t.head, rows: t.rows, max });
}

const parse = raw => {
  // Trong ngoặc: "gốc x" (số gốc của binh chủng) hoặc "tên loài x" (số của con cùng cặp, D-053)
  const m = raw.match(/^([▲▼])\s*(.*?)(?:\s*\(([^)]*?) ([\dx][^)]*)\))?(?::\s*(.*))?$/);
  return m ? { mark: m[1] === '▲' ? 'up' : 'down', val: m[2], bl: m[3] || '', base: m[4] || '', rest: m[5] || '' } : { mark: '', val: raw, bl: '', base: '', rest: '' };
};
// Số viết kiểu Việt: dấu chấm ngăn hàng nghìn (1.000), dấu phẩy là phần thập phân (0,5).
const num = s => { const n = parseFloat(String(s).replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1').replace(',', '.')); return isNaN(n) ? 0 : n; };
const arrow = mk => (mk === 'up' ? '▲ ' : mk === 'down' ? '▼ ' : '');
const mk = c => (c.mark ? ' lc-' + c.mark : '');

const META = ['Biểu tượng', 'Phe', 'Binh chủng', 'Có từ màn', 'Nét riêng', 'Trang con vật'];
const TILES = [['Tổng máu', 'Máu'], ['Công mỗi cá thể', 'Công'], ['Bước đi', 'Bước'], ['Giá: lương thực', 'Giá']];
const SHORT = { 'Tổng máu': 'Máu', 'Số cá thể': 'Số con', 'Giá: lương thực': 'Giá', 'Công mỗi cá thể': 'Công', 'Thủ gốc': 'Thủ', 'Bước đi': 'Bước', 'Né gốc': 'Né', 'Máu mỗi cá thể': 'Máu mỗi con' };
const short = label => SHORT[label] || label;

function species() {
  const d = load();
  const cell = (label, col) => { const r = d.rows.find(x => x[0] === label); return r ? r[col] : ''; };
  return d.head.slice(1).map((name, j) => {
    const col = j + 1;
    const v = label => cell(label, col);
    return { name, col, v, id: 'loai-' + slug(name), animal: v('Trang con vật'), kind: v('Binh chủng'), side: slug(v('Phe')) };
  });
}

// Phần thân thẻ: điểm mạnh/yếu, ô số lớn, thanh phần trăm, các chỉ số còn lại
function body(sp) {
  const d = load();
  const barRows = d.max.map(m => ({ m, row: d.rows.find(r => short(r[0]) === m.key) })).filter(x => x.row);
  const HIDE = new Set([...META, ...TILES.map(t => t[0]), ...barRows.map(x => x.row[0]), 'Số cá thể', 'Máu mỗi cá thể']);
  const up = [], down = [];
  for (const r of d.rows) {
    if (META.includes(r[0]) || /^(Máu mỗi cá thể|Sức đánh)/.test(r[0])) continue;
    const c = parse(r[sp.col]);
    if (c.mark) (c.mark === 'up' ? up : down).push(`${short(r[0])} ${c.val}`);
  }
  const pm = `<p class="lc-pm">${up.map(t => `<span class="lc-up">▲ ${txt(t)}</span>`).join('')}${down.map(t => `<span class="lc-down">▼ ${txt(t)}</span>`).join('')}` +
    `${!up.length && !down.length ? '<span>Đúng số gốc của binh chủng</span>' : ''}</p>`;
  const tiles = TILES.map(([label, s]) => {
    const c = parse(sp.v(label));
    let sub = c.base ? c.bl + ' ' + c.base : '';
    if (label === 'Tổng máu') sub = `${parse(sp.v('Số cá thể')).val} con × ${parse(sp.v('Máu mỗi cá thể')).val}` + (c.base ? ', ' + c.bl + ' ' + c.base : '');
    return `<div class="lc-tile${mk(c)}"><span>${s}</span><b>${arrow(c.mark)}${txt(c.val)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</div>`;
  }).join('');
  const bars = barRows.map(({ m, row }) => {
    const c = parse(row[sp.col]);
    const pct = x => Math.max(0, Math.min(100, (num(x) / m.n) * 100)).toFixed(1);
    const note = (c.base ? c.bl + ' ' + c.base + ' · ' : '') + 'tối đa ' + m.label;
    return `<div class="lc-bar${mk(c)}"><span class="lc-bl">${esc(m.key)}</span>` +
      `<span class="lc-track" role="img" aria-label="${esc(m.key)} ${esc(c.val)} trên tối đa ${esc(m.label)}"><i style="width:${pct(c.val)}%"></i>${c.base ? `<em style="left:${pct(c.base)}%"></em>` : ''}</span>` +
      `<b>${arrow(c.mark)}${txt(c.val)}</b><small>${esc(note)}</small></div>`;
  }).join('');
  const kv = d.rows.filter(r => !HIDE.has(r[0]) && r[sp.col] && r[sp.col] !== '–').map(r => {
    const c = parse(r[sp.col]);
    const note = [c.base ? c.bl + ' ' + c.base : '', c.rest].filter(Boolean).join('; ');
    return `<li><span>${txt(r[0])}</span><b class="${c.mark ? 'lc-' + c.mark : ''}">${arrow(c.mark)}${txt(c.val)}</b>${note ? `<small>${txt(note)}</small>` : ''}</li>`;
  }).join('');
  return pm + `<div class="lc-tiles">${tiles}</div>` + (bars ? `<div class="lc-bars">${bars}</div>` : '') + `<ul class="lc-kv">${kv}</ul>`;
}

// Cả bộ thẻ, xếp theo cặp cùng binh chủng (trang chỉ số và brainstorm)
function cardsHtml() {
  const list = species();
  const groups = [];
  for (const sp of list) {
    let g = groups.find(x => x.kind === sp.kind);
    if (!g) groups.push(g = { kind: sp.kind, list: [] });
    g.list.push(sp);
  }
  const card = sp =>
    `<article class="lc-card lc-${sp.side}" id="${sp.id}">` +
    `<header><span class="lc-ic">${esc(sp.v('Biểu tượng'))}</span><div><h4>${esc(sp.name)}</h4>` +
    `<span class="lc-sub">${esc(sp.kind)} · ${esc(sp.v('Phe'))} · có từ màn ${esc(sp.v('Có từ màn'))}` +
    `${sp.animal ? ` · <a href="animals.html#${esc(sp.animal)}">tính cách, hình ảnh</a>` : ''}</span></div></header>` +
    `<p class="lc-trait">${txt(sp.v('Nét riêng'))}</p>${body(sp)}</article>`;
  const jump = `<nav class="lc-jump">${list.map(sp => `<a href="#${sp.id}"><span>${esc(sp.v('Biểu tượng'))}</span>${esc(sp.name)}</a>`).join('')}</nav>`;
  return '<div class="lc-wrap">' + jump +
    groups.map(g => `<section class="lc-pair"><div class="lc-pair-h">${esc(g.kind)}</div><div class="lc-pair-g">${g.list.map(card).join('')}</div></section>`).join('\n') +
    '</div>';
}

// Khối chỉ số gắn vào thẻ của trang Con vật; '' nếu loài chưa có chỉ số
function embedHtml(animalId) {
  const sp = species().find(s => s.animal === animalId);
  if (!sp) return '';
  return `<div class="lc-wrap lc-embed lc-${sp.side}"><p class="lc-embed-h">Chỉ số đợt đầu: <b>${esc(sp.kind)}</b>, ${esc(sp.v('Phe').toLowerCase())}, có từ màn ${esc(sp.v('Có từ màn'))}. ` +
    `<a href="chi-so-dot-dau.html#${sp.id}">So với con cùng binh chủng</a></p>${body(sp)}</div>`;
}

const DARK = '--lc-in:#5598e7;--lc-out:#6dbb66;--lc-up:#9fdc98;--lc-up-bg:#1f3d22;--lc-down:#f2a7a7;--lc-down-bg:#4a2222;--lc-bar:#7fa3d1';
// Chỉ dựa vào các biến --bg, --ink, --muted, --line, --panel mà các trang đều có
const CARD_CSS = `
.lc-wrap{--lc-in:#2a78d6;--lc-out:#3f8a3a;--lc-up:#1f6a1f;--lc-up-bg:#e3f4e1;--lc-down:#a12d2d;--lc-down-bg:#fbe5e3;--lc-bar:#5b7fae}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .lc-wrap{${DARK}}}
:root[data-theme="dark"] .lc-wrap{${DARK}}
.lc-jump{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}
.lc-jump a{display:inline-flex;gap:5px;align-items:center;padding:3px 10px;border:1px solid var(--line);border-radius:999px;background:var(--panel);text-decoration:none;font-size:14px;color:var(--ink)}
.lc-pair{margin:18px 0}.lc-pair-h{font-weight:700;color:var(--muted);font-size:14px;text-transform:uppercase;letter-spacing:.04em;margin:0 0 6px}
.lc-pair-g{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.lc-card{background:var(--panel);color:var(--ink);border:1px solid var(--line);border-top:4px solid var(--lc-side);border-radius:10px;padding:12px 14px;scroll-margin-top:100px;min-width:0;text-align:left}
.lc-card:target{box-shadow:0 0 0 3px var(--hl,#ffd84d)}
.lc-trong-nha{--lc-side:var(--lc-in)}.lc-ngoai-vuon{--lc-side:var(--lc-out)}
.lc-card header{display:flex;gap:10px;align-items:center}
.lc-ic{font-size:34px;line-height:1}
.lc-card h4{margin:0;font-size:20px;line-height:1.3}
.lc-sub{font-size:13px;color:var(--muted)}
.lc-trait{margin:8px 0 4px;font-style:italic}
.lc-pm{margin:4px 0 10px;display:flex;flex-wrap:wrap;gap:6px;font-size:14px}
.lc-pm span{padding:1px 8px;border-radius:999px;font-weight:600}
.lc-up{color:var(--lc-up)}.lc-down{color:var(--lc-down)}
.lc-pm .lc-up{background:var(--lc-up-bg)}.lc-pm .lc-down{background:var(--lc-down-bg)}
.lc-tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px}
.lc-tile{border:1px solid var(--line);border-radius:8px;padding:5px 8px;background:var(--bg);min-width:0}
.lc-tile span{display:block;font-size:12px;color:var(--muted)}
.lc-tile b{display:block;font-size:20px;font-variant-numeric:tabular-nums}
.lc-tile small{display:block;font-size:12px;color:var(--muted)}
.lc-tile.lc-up{background:var(--lc-up-bg);border-color:var(--lc-up)}.lc-tile.lc-down{background:var(--lc-down-bg);border-color:var(--lc-down)}
.lc-bars{display:grid;gap:7px;margin:0 0 12px}
.lc-bar{display:grid;grid-template-columns:7.2em 1fr auto;align-items:center;column-gap:8px;font-size:14px}
.lc-bl{color:var(--muted)}
.lc-track{position:relative;height:10px;border-radius:999px;background:var(--bg);border:1px solid var(--line);overflow:hidden}
.lc-track i{position:absolute;left:0;top:0;bottom:0;background:var(--lc-bar);border-radius:999px}
.lc-track em{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:var(--ink);opacity:.6}
.lc-bar b{font-variant-numeric:tabular-nums;text-align:right;white-space:nowrap}
.lc-bar small{grid-column:2/4;font-size:12px;color:var(--muted);line-height:1.3}
.lc-bar.lc-up i{background:var(--lc-up)}.lc-bar.lc-down i{background:var(--lc-down)}
.lc-bar.lc-up b{color:var(--lc-up)}.lc-bar.lc-down b{color:var(--lc-down)}
.lc-kv{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:1fr 1fr;column-gap:16px;font-size:14px}
.lc-kv li{display:flex;flex-wrap:wrap;gap:0 8px;justify-content:space-between;border-bottom:1px dotted var(--line);padding:3px 0;margin:0}
.lc-kv li span{color:var(--muted)}.lc-kv li small{flex-basis:100%;color:var(--muted);font-size:12px}
.lc-embed{border:1px solid var(--line);border-left:4px solid var(--lc-side);border-radius:8px;padding:10px 12px;margin:12px 0;background:var(--panel)}
.lc-embed-h{margin:0 0 6px;font-size:14px}
@media (max-width:760px){.lc-pair-g{grid-template-columns:1fr}}
@media (max-width:420px){.lc-kv{grid-template-columns:1fr}.lc-tiles{grid-template-columns:repeat(2,1fr)}}
`;

module.exports = { CARD_CSS, cardsHtml, embedHtml, species, parse, num, SRC };
