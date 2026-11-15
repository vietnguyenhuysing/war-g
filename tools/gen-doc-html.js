#!/usr/bin/env node
// Sinh bản HTML dễ đọc cho các file md trong doc/ (và CLAUDE.md) vào doc/html/.
// File md là bản gốc cho dev: sửa md rồi chạy lại lệnh dưới. Đừng sửa tay các file HTML sinh ra.
// Lệnh này cũng gắn thanh liên kết chung vào doc/html/brainstorm.html (trang gốc, viết tay).
//
//   node tools/gen-doc-html.js
//
// units.md và animals/ đã có trang riêng (units.html, animals.html, sinh bằng script khác),
// nên link tới chúng được trỏ về các trang đó. Chỉ cần Node. Liên quan: D-043, I-433.
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DOC = path.join(ROOT, 'doc');
const OUT = path.join(DOC, 'html');
const links = require('./doc-links.js');

// Nguồn (tính từ doc/) -> trang HTML (trong doc/html/). README.md là mục lục cho dev;
// trang gốc để đọc là brainstorm.html.
const PAGES = [
  ['tong-quan.md', 'tong-quan.html'],
  ['../CLAUDE.md', 'quy-tac.html'],
  ['ideas.md', 'ideas.html'],
  ['decisions.md', 'decisions.html'],
  ['design-principles.md', 'design-principles.html'],
  ['game-design.md', 'game-design.html'],
  ['gameplay.md', 'gameplay.html'],
  ['regions.md', 'regions.html'],
  ['roadmap.md', 'roadmap.html'],
  ['chi-so-dot-dau.md', 'chi-so-dot-dau.html'],
  ['vung-1.md', 'vung-1.html'],
  ['reference/README.md', 'reference.html'],
];

const STATUS = {
  'mới': 'new', 'đang xét': 'review', 'đã chốt': 'fixed', 'đã làm': 'done', 'gác lại': 'hold',
  'loại': 'drop', 'đề xuất': 'draft', 'đã thay': 'hold', '?': 'ask', 'để dành': 'hold',
};

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
const slug = s => plain(s.replace(/<[^>]+>/g, '')).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'muc';

function mapHref(href, srcDir, outName) {
  if (/^(https?:|mailto:|#)/.test(href)) return href;
  const [p, hash] = href.split('#');
  let rel = path.posix.normalize(path.posix.join(srcDir, p));
  if (rel.endsWith('/')) rel = rel.slice(0, -1);
  const out = links.mapRel(rel, hash);
  if (hash && out === outName + '#' + hash) return '#' + hash;
  return out;
}

// Mã I-xxx, D-xxx thành link tới dòng tương ứng
function linkCodes(html, outName) {
  return html.replace(/\b([ID])-(\d{3})\b/g, (m, k) => {
    const page = k === 'I' ? 'ideas.html' : 'decisions.html';
    const href = page === outName ? '#' + m : page + '#' + m;
    return `<a class="code" href="${href}">${m}</a>`;
  });
}

function inline(src, ctx) {
  const keep = [];
  const hold = h => { keep.push(h); return `\u0000${keep.length - 1}\u0000`; };
  let s = src.replace(/`([^`]+)`/g, (m, c) => hold(`<code>${esc(c)}</code>`));
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, h) => {
    const href = mapHref(h, ctx.srcDir, ctx.outName);
    const ext = /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '';
    return hold(`<a href="${esc(href)}"${ext}>${inlineText(t)}</a>`);
  });
  s = esc(s);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  s = linkCodes(s, ctx.outName);
  return s.replace(/\u0000(\d+)\u0000/g, (m, i) => keep[+i]);
}
const inlineText = t => esc(t).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

function splitRow(line) {
  let l = line.trim();
  if (l.startsWith('|')) l = l.slice(1);
  if (l.endsWith('|')) l = l.slice(0, -1);
  const cells = []; let cur = '';
  for (let i = 0; i < l.length; i++) {
    if (l[i] === '\\' && l[i + 1] === '|') { cur += '|'; i++; continue; }
    if (l[i] === '|') { cells.push(cur.trim()); cur = ''; continue; }
    cur += l[i];
  }
  cells.push(cur.trim());
  return cells;
}

function cellHtml(raw, ctx, isMatrix) {
  const key = raw.replace(/`/g, '').trim().toLowerCase();
  if (STATUS[key]) return { html: `<span class="pill p-${STATUS[key]}">${esc(raw.replace(/`/g, ''))}</span>`, cls: 'c-status' };
  if (isMatrix && /^\d+%?$/.test(raw)) return { html: esc(raw), num: parseFloat(raw) };
  if (raw === '–' || raw === '-') return { html: '–', cls: 'c-none' };
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return { html: raw, cls: 'c-date' };
  return { html: inline(raw, ctx) };
}

function table(lines, ctx) {
  const head = splitRow(lines[0]);
  const rows = lines.slice(2).map(splitRow);
  const isMatrix = head[0].includes('\\');
  const body = rows.map(r => r.map(c => cellHtml(c, ctx, isMatrix)));
  let max = 0;
  if (isMatrix) for (const r of body) for (const c of r) if (c.num != null) max = Math.max(max, c.num);
  const th = head.map(h => `<th>${inline(h, ctx)}</th>`).join('');
  const trs = rows.map((r, i) => {
    const id = /^[ID]-\d{3}$/.test(r[0]) ? ` id="${r[0]}"` : '';
    const tds = body[i].map((c, j) => {
      let cls = c.cls || '';
      if (c.num != null && max > 0) cls = 'heat h' + Math.max(0, Math.min(5, Math.ceil(c.num / max * 5)));
      if (j === 0 && /^[ID]-\d{3}$/.test(r[0])) return `<td class="c-code"><a href="#${r[0]}">${r[0]}</a></td>`;
      return `<td${cls ? ` class="${cls}"` : ''}>${c.html}</td>`;
    }).join('');
    return `<tr${id}>${tds}</tr>`;
  }).join('\n');
  const wide = head.length >= 5 ? ' wide' : '';
  return `<div class="tw${wide}"><table${isMatrix ? ' class="matrix"' : ''}><thead><tr>${th}</tr></thead><tbody>\n${trs}\n</tbody></table></div>`;
}

// Bảng có dòng <!--the-loai--> ngay trên: mỗi cột (trừ cột đầu) thành một thẻ, xếp theo cặp cùng binh chủng.
// Ô bắt đầu bằng ▲ hoặc ▼ là điểm mạnh hoặc yếu so với số gốc; "(gốc x)" là số gốc. Liên quan: D-048.
function cards(lines, ctx) {
  const head = splitRow(lines[0]);
  const rows = lines.slice(2).map(splitRow);
  const cell = (label, col) => { const r = rows.find(x => x[0] === label); return r ? r[col] : ''; };
  const parse = raw => {
    const m = raw.match(/^([▲▼])\s*(.*?)(?:\s*\(gốc ([^)]*)\))?(?::\s*(.*))?$/);
    return m ? { mark: m[1] === '▲' ? 'up' : 'down', val: m[2], base: m[3] || '', rest: m[4] || '' } : { mark: '', val: raw, base: '', rest: '' };
  };
  const arrow = mk => (mk === 'up' ? '▲ ' : mk === 'down' ? '▼ ' : '');
  const META = ['Biểu tượng', 'Phe', 'Binh chủng', 'Có từ màn', 'Nét riêng'];
  const TILES = [['Tổng máu', 'Máu'], ['Công mỗi cá thể', 'Công'], ['Thủ gốc', 'Thủ'], ['Bước đi', 'Bước'], ['Né gốc', 'Né'], ['Giá: lương thực', 'Giá']];
  const HIDE = new Set([...META, ...TILES.map(t => t[0]), 'Số cá thể', 'Máu mỗi cá thể']);
  const SHORT = { 'Công mỗi cá thể': 'Công', 'Thủ gốc': 'Thủ', 'Bước đi': 'Bước', 'Né gốc': 'Né', 'Máu mỗi cá thể': 'Máu mỗi con' };
  const groups = [];
  head.slice(1).forEach((name, j) => {
    const col = j + 1;
    const kind = cell('Binh chủng', col);
    let g = groups.find(x => x.kind === kind);
    if (!g) groups.push(g = { kind, cards: [] });
    const up = [], down = [];
    for (const r of rows) {
      if (META.includes(r[0]) || /^(Tổng máu|Sức đánh)/.test(r[0])) continue;
      const c = parse(r[col]);
      if (c.mark) (c.mark === 'up' ? up : down).push(`${SHORT[r[0]] || r[0]} ${c.val}`);
    }
    const tiles = TILES.map(([label, short]) => {
      const c = parse(cell(label, col));
      let sub = c.base ? 'gốc ' + c.base : '';
      if (label === 'Tổng máu') sub = `${parse(cell('Số cá thể', col)).val} con × ${parse(cell('Máu mỗi cá thể', col)).val}` + (c.base ? ', gốc ' + c.base : '');
      return `<div class="lc-tile${c.mark ? ' lc-' + c.mark : ''}"><span>${short}</span><b>${arrow(c.mark)}${inline(c.val, ctx)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</div>`;
    }).join('');
    const kv = rows.filter(r => !HIDE.has(r[0]) && r[col] && r[col] !== '–').map(r => {
      const c = parse(r[col]);
      const note = [c.base ? 'gốc ' + c.base : '', c.rest].filter(Boolean).join('; ');
      return `<li><span>${inline(r[0], ctx)}</span><b class="${c.mark ? 'lc-' + c.mark : ''}">${arrow(c.mark)}${inline(c.val, ctx)}</b>${note ? `<small>${inline(note, ctx)}</small>` : ''}</li>`;
    }).join('');
    const side = slug(cell('Phe', col));
    g.cards.push({ name, id: 'loai-' + slug(name), icon: cell('Biểu tượng', col), html:
      `<article class="lc-card lc-${side}" id="loai-${slug(name)}">` +
      `<header><span class="lc-ic">${esc(cell('Biểu tượng', col))}</span><div><h4>${esc(name)}</h4>` +
      `<span class="lc-sub">${esc(kind)} · ${esc(cell('Phe', col))} · có từ màn ${esc(cell('Có từ màn', col))}</span></div></header>` +
      `<p class="lc-trait">${inline(cell('Nét riêng', col), ctx)}</p>` +
      `<p class="lc-pm">${up.map(t => `<span class="lc-up">▲ ${inline(t, ctx)}</span>`).join('')}${down.map(t => `<span class="lc-down">▼ ${inline(t, ctx)}</span>`).join('')}` +
      `${!up.length && !down.length ? '<span>Đúng số gốc của binh chủng</span>' : ''}</p>` +
      `<div class="lc-tiles">${tiles}</div><ul class="lc-kv">${kv}</ul></article>` });
  });
  const jump = `<nav class="lc-jump">${groups.flatMap(g => g.cards).map(c => `<a href="#${c.id}"><span>${esc(c.icon)}</span>${esc(c.name)}</a>`).join('')}</nav>`;
  return '<div class="lc-wrap">' + jump + groups.map(g => `<section class="lc-pair"><div class="lc-pair-h">${esc(g.kind)}</div><div class="lc-pair-g">${g.cards.map(c => c.html).join('')}</div></section>`).join('\n') + '</div>';
}

function list(lines, ctx) {
  // lines: {indent, ordered, text}
  let html = '', i = 0;
  function walk(level) {
    const ordered = lines[i].ordered;
    let out = ordered ? '<ol>' : '<ul>';
    while (i < lines.length && lines[i].indent >= level) {
      if (lines[i].indent > level) { out = out.replace(/<\/li>$/, '') + walk(lines[i].indent) + '</li>'; continue; }
      out += `<li>${inline(lines[i].text, ctx)}</li>`;
      i++;
    }
    return out + (ordered ? '</ol>' : '</ul>');
  }
  while (i < lines.length) html += walk(lines[i].indent);
  return html;
}

function render(md, ctx) {
  const L = md.replace(/\r\n/g, '\n').split('\n');
  const out = [], toc = [], used = {};
  let title = '';
  let i = 0, asCards = false;
  while (i < L.length) {
    const line = L[i];
    if (!line.trim()) { i++; continue; }
    if (line.trim() === '<!--the-loai-->') { asCards = true; i++; continue; }
    if (line.startsWith('```')) {
      const buf = []; i++;
      while (i < L.length && !L[i].startsWith('```')) buf.push(L[i++]);
      i++; out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`); continue;
    }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const lv = h[1].length, text = inline(h[2], ctx);
      if (lv === 1 && !title) { title = h[2].replace(/[*`]/g, ''); i++; continue; }
      let id = slug(text); if (used[id]) id += '-' + (++used[id]); else used[id] = 1;
      if (lv <= 3) toc.push({ lv, id, text: text.replace(/<a [^>]*>|<\/a>/g, '') });
      out.push(`<h${lv} id="${id}"><a class="anchor" href="#${id}">#</a>${text}</h${lv}>`);
      i++; continue;
    }
    if (/^---+\s*$/.test(line)) { out.push('<hr>'); i++; continue; }
    if (line.trim().startsWith('|') && L[i + 1] && /^\s*\|?\s*:?-{2,}/.test(L[i + 1])) {
      const buf = [];
      while (i < L.length && L[i].trim().startsWith('|')) buf.push(L[i++]);
      out.push(asCards ? cards(buf, ctx) : table(buf, ctx)); asCards = false; continue;
    }
    if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
      const buf = [];
      while (i < L.length && (/^\s*([-*]|\d+\.)\s+/.test(L[i]) || (L[i].trim() && /^\s{2,}\S/.test(L[i]) && buf.length))) {
        const m = L[i].match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
        if (m) buf.push({ indent: m[1].length, ordered: /\d/.test(m[2]), text: m[3] });
        else buf[buf.length - 1].text += ' ' + L[i].trim();
        i++;
      }
      out.push(list(buf, ctx)); continue;
    }
    if (line.startsWith('>')) {
      const buf = [];
      while (i < L.length && L[i].startsWith('>')) buf.push(L[i++].replace(/^>\s?/, ''));
      out.push(`<blockquote><p>${inline(buf.join(' '), ctx)}</p></blockquote>`); continue;
    }
    const buf = [];
    while (i < L.length && L[i].trim() && !/^(#{1,4}\s|```|\s*\||\s*([-*]|\d+\.)\s|>|---+\s*$)/.test(L[i])) buf.push(L[i++].trim());
    out.push(`<p>${inline(buf.join(' '), ctx)}</p>`);
  }
  return { title, body: out.join('\n'), toc };
}

const CSS = `
:root{--bg:#f6f3ea;--ink:#23211c;--muted:#6a6558;--line:#d6cfbc;--panel:#fffdf7;--head:#efe9d9;--link:#1c5cab;--hl:#fff3b0;
--p-new:#dbe9fb;--p-new-i:#1c4f8f;--p-review:#fde7c2;--p-review-i:#8a5300;--p-fixed:#cfeccf;--p-fixed-i:#1f6a1f;--p-done:#a9dba9;--p-done-i:#174f17;
--p-hold:#e6e2d8;--p-hold-i:#5c574b;--p-drop:#f6d0d0;--p-drop-i:#8c2020;--p-draft:#e4dcf9;--p-draft-i:#4b3290;--p-ask:#ffe27a;--p-ask-i:#5a4600;
--h1:#dbe9fb;--h2:#a9cbf3;--h3:#6fa5e8;--h4:#2a78d6;--h5:#1c5cab;--h0:#f2efe6}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#1d1e22;--ink:#ecebe6;--muted:#a5a39b;--line:#3c3e46;--panel:#26282e;--head:#2e3037;--link:#86b6ef;--hl:#4a4320;
--p-new:#1d3557;--p-new-i:#b9d4f7;--p-review:#4a3713;--p-review-i:#f5d08a;--p-fixed:#1f3d22;--p-fixed-i:#a8dfa8;--p-done:#2b5a2b;--p-done-i:#d4f2d4;
--p-hold:#36363a;--p-hold-i:#c4c1b8;--p-drop:#4a2222;--p-drop-i:#f2b3b3;--p-draft:#33295a;--p-draft-i:#d2c6f7;--p-ask:#5a4a10;--p-ask-i:#ffe9a0;
--h1:#1d3557;--h2:#1c4f8f;--h3:#2a78d6;--h4:#5598e7;--h5:#a9cbf3;--h0:#2a2b30}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:1100px;margin:0 auto;padding:16px 16px 48px}
h1{font-size:28px;line-height:1.25;margin:16px 0 8px}
h2{font-size:22px;margin:36px 0 10px;padding-bottom:6px;border-bottom:2px solid var(--line)}
h3{font-size:18px;margin:26px 0 8px}h4{font-size:16px;margin:20px 0 6px}
h2,h3,h4,tr{scroll-margin-top:100px}
.anchor{opacity:0;margin-left:-18px;width:18px;display:inline-block;color:var(--muted);text-decoration:none}
h2:hover .anchor,h3:hover .anchor,h4:hover .anchor{opacity:1}
a{color:var(--link)}a.code{font-variant-numeric:tabular-nums;white-space:nowrap;text-decoration:none;border-bottom:1px dotted var(--link)}
code{background:var(--head);padding:1px 5px;border-radius:4px;font-size:.9em}
pre{background:var(--panel);border:1px solid var(--line);padding:12px;border-radius:8px;overflow-x:auto}
pre code{background:none;padding:0}
blockquote{margin:12px 0;padding:4px 14px;border-left:4px solid var(--line);color:var(--muted)}
hr{border:0;border-top:1px dashed var(--line);margin:32px 0}
ul,ol{padding-left:24px}li{margin:3px 0}
.tw{overflow-x:auto;margin:12px 0 18px;border:1px solid var(--line);border-radius:8px;background:var(--panel)}
table{border-collapse:separate;border-spacing:0;width:100%;font-size:15px}
th,td{padding:7px 10px;text-align:left;vertical-align:top;border-bottom:1px solid var(--line)}
th{position:sticky;top:0;background:var(--head);font-weight:700;z-index:1}
tbody tr:last-child td{border-bottom:0}
tbody tr:hover td{background:color-mix(in srgb,var(--head) 60%,transparent)}
tr:target td{background:var(--hl)!important}
.tw.wide table{min-width:760px}
td.c-code{white-space:nowrap;font-weight:600}td.c-code a{text-decoration:none}
td.c-date{white-space:nowrap;font-variant-numeric:tabular-nums}
td.c-none{color:var(--muted);text-align:center}
.pill{display:inline-block;padding:1px 9px;border-radius:999px;font-size:13px;font-weight:600;white-space:nowrap}
.p-new{background:var(--p-new);color:var(--p-new-i)}.p-review{background:var(--p-review);color:var(--p-review-i)}
.p-fixed{background:var(--p-fixed);color:var(--p-fixed-i)}.p-done{background:var(--p-done);color:var(--p-done-i)}
.p-hold{background:var(--p-hold);color:var(--p-hold-i)}.p-drop{background:var(--p-drop);color:var(--p-drop-i)}
.p-draft{background:var(--p-draft);color:var(--p-draft-i)}.p-ask{background:var(--p-ask);color:var(--p-ask-i)}
table.matrix td,table.matrix th{text-align:center}table.matrix td:first-child,table.matrix th:first-child{text-align:left}
td.heat{font-weight:700;font-variant-numeric:tabular-nums}
.h0{background:var(--h0)}.h1{background:var(--h1)}.h2{background:var(--h2)}.h3{background:var(--h3);color:#fff}.h4{background:var(--h4);color:#fff}.h5{background:var(--h5);color:#fff}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .h4,:root:not([data-theme="light"]) .h5{color:#0b0b0b}}
details.toc{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:8px 14px;margin:12px 0}
details.toc summary{cursor:pointer;font-weight:700}
details.toc ul{list-style:none;padding-left:0;margin:8px 0;columns:2 280px}
details.toc li{break-inside:avoid}details.toc li.l3{padding-left:16px;font-size:14px}
details.toc a{text-decoration:none}
.filter{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:12px 0;position:sticky;top:50px;z-index:4;background:var(--bg);padding:6px 0}
.filter input,.filter select{font:inherit;padding:6px 10px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--ink)}
.filter input{flex:1;min-width:180px}.filter .n{color:var(--muted);font-size:14px}
.hide{display:none}
footer{max-width:1100px;margin:0 auto;padding:0 16px 32px;color:var(--muted);font-size:13px}
@media (max-width:600px){body{font-size:15px}h1{font-size:24px}h2{font-size:20px}table{font-size:14px}th,td{padding:6px 8px}}
`;

// CSS của thẻ từng loài: dùng chung cho trang sinh từ md và brainstorm.html (chủ đề 15).
// Chỉ dựa vào các biến --bg, --ink, --muted, --line, --panel mà cả hai trang đều có.
const CARD_CSS = `
.lc-wrap{--lc-in:#2a78d6;--lc-out:#3f8a3a;--lc-up:#1f6a1f;--lc-up-bg:#e3f4e1;--lc-down:#a12d2d;--lc-down-bg:#fbe5e3}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .lc-wrap{--lc-in:#5598e7;--lc-out:#6dbb66;--lc-up:#9fdc98;--lc-up-bg:#1f3d22;--lc-down:#f2a7a7;--lc-down-bg:#4a2222}}
:root[data-theme="dark"] .lc-wrap{--lc-in:#5598e7;--lc-out:#6dbb66;--lc-up:#9fdc98;--lc-up-bg:#1f3d22;--lc-down:#f2a7a7;--lc-down-bg:#4a2222}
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
.lc-tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}
.lc-tile{border:1px solid var(--line);border-radius:8px;padding:5px 8px;background:var(--bg)}
.lc-tile span{display:block;font-size:12px;color:var(--muted)}
.lc-tile b{display:block;font-size:20px;font-variant-numeric:tabular-nums}
.lc-tile small{display:block;font-size:12px;color:var(--muted)}
.lc-tile.lc-up{background:var(--lc-up-bg);border-color:var(--lc-up)}.lc-tile.lc-down{background:var(--lc-down-bg);border-color:var(--lc-down)}
.lc-kv{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:1fr 1fr;column-gap:16px;font-size:14px}
.lc-kv li{display:flex;flex-wrap:wrap;gap:0 8px;justify-content:space-between;border-bottom:1px dotted var(--line);padding:3px 0;margin:0}
.lc-kv li span{color:var(--muted)}.lc-kv li small{flex-basis:100%;color:var(--muted);font-size:12px}
@media (max-width:760px){.lc-pair-g{grid-template-columns:1fr}}
@media (max-width:420px){.lc-kv{grid-template-columns:1fr}}
`;

const JS = `
(function(){
  var box=document.getElementById('q');if(!box)return;
  var sel=document.getElementById('st'),cnt=document.getElementById('n');
  var rows=[].slice.call(document.querySelectorAll('main tbody tr'));
  var norm=function(s){return s.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();};
  var txt=rows.map(function(r){return norm(r.textContent);});
  function run(){
    var q=norm(box.value.trim()),s=sel?sel.value:'',n=0;
    rows.forEach(function(r,i){
      var ok=(!q||txt[i].indexOf(q)>=0)&&(!s||r.querySelector('.pill.'+s));
      r.classList.toggle('hide',!ok);if(ok)n++;
    });
    document.querySelectorAll('main .tw').forEach(function(t){
      t.classList.toggle('hide',!t.querySelector('tbody tr:not(.hide)'));
    });
    cnt.textContent=(q||s)?n+' dòng khớp':rows.length+' dòng';
  }
  box.addEventListener('input',run);if(sel)sel.addEventListener('change',run);run();
})();
`;

function page(src, outName) {
  const srcPath = path.join(DOC, src);
  const md = fs.readFileSync(srcPath, 'utf8');
  const ctx = { srcDir: path.posix.dirname(src), outName };
  const { title, body, toc } = render(md, ctx);
  const rowCount = (body.match(/<tr[ >]/g) || []).length;
  const pills = [...new Set([...body.matchAll(/class="pill (p-[a-z]+)">([^<]+)</g)].map(m => m[1] + '|' + m[2].toLowerCase()))];
  let filter = '';
  if (rowCount > 60) {
    const opts = pills.map(p => { const [c, t] = p.split('|'); return `<option value="${c}">${esc(t)}</option>`; }).join('');
    filter = `<div class="filter"><input id="q" type="search" placeholder="Tìm trong các bảng (gõ không dấu cũng được)" autocomplete="off">` +
      (pills.length ? `<select id="st"><option value="">Mọi trạng thái</option>${opts}</select>` : '') +
      `<span class="n" id="n"></span></div>`;
  }
  const tocHtml = toc.filter(t => t.lv >= 2).length >= 3
    ? `<details class="toc"${toc.length <= 30 ? ' open' : ''}><summary>Các phần trong trang</summary><ul>${toc.filter(t => t.lv >= 2).map(t => `<li class="l${t.lv}"><a href="#${t.id}">${t.text}</a></li>`).join('')}</ul></details>`
    : '';
  const srcLabel = src.startsWith('../') ? src.slice(3) : 'doc/' + src;
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<!-- Sinh từ ${srcLabel} bằng: node tools/gen-doc-html.js. Đừng sửa tay. -->
<style>${CSS}${CARD_CSS}</style>
</head>
<body>
<main>
<h1>${esc(title)}</h1>
${tocHtml}
${filter}
${body}
</main>
<footer>Trang này sinh tự động từ ${esc(srcLabel)}. Nội dung chỉ sửa ở file gốc rồi chạy lại <code>node tools/gen-doc-html.js</code>.</footer>
${filter ? `<script>${JS}</script>` : ''}
</body>
</html>
`;
}

fs.mkdirSync(OUT, { recursive: true });
for (const [src, out] of PAGES) {
  fs.writeFileSync(path.join(OUT, out), links.finish(page(src, out), out));
  console.log('wrote doc/html/' + out);
}
// Trang gốc viết tay: chỉ gắn lại thanh liên kết và đổi link md
const bs = path.join(OUT, 'brainstorm.html');
if (fs.existsSync(bs)) {
  let bsHtml = fs.readFileSync(bs, 'utf8');
  if (bsHtml.includes('<!--lc-cards-->')) {
    const L = fs.readFileSync(path.join(DOC, 'chi-so-dot-dau.md'), 'utf8').replace(/\r\n/g, '\n').split('\n');
    let k = L.findIndex(l => l.trim() === '<!--the-loai-->') + 1;
    while (!L[k].trim()) k++;
    const buf = [];
    while (k < L.length && L[k].trim().startsWith('|')) buf.push(L[k++]);
    const html = cards(buf, { srcDir: '.', outName: 'brainstorm.html' });
    bsHtml = bsHtml.replace(/<!--lc-cards-->[\s\S]*?<!--\/lc-cards-->/,
      () => '<!--lc-cards--><!-- Sinh từ bảng thẻ trong doc/chi-so-dot-dau.md bằng tools/gen-doc-html.js. Đừng sửa tay. -->\n<style>' + CARD_CSS + '</style>\n' + html + '\n<!--/lc-cards-->');
  }
  fs.writeFileSync(bs, links.finish(bsHtml, 'brainstorm.html'));
  console.log('updated doc/html/brainstorm.html');
}

// ---------- Dữ liệu cho ô tìm kiếm chung (search-index.js) ----------
// Cắt mỗi trang thành các đoạn (tiêu đề, đoạn văn, mục danh sách, dòng bảng), mỗi đoạn nhớ id gần nhất để nhảy tới.
const ENT = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' };
const text = h => h.replace(/<[^>]+>/g, ' ').replace(/&(amp|lt|gt|quot|#39|nbsp);/g, m => ENT[m]).replace(/\s+/g, ' ').trim();
function chunks(file, html) {
  html = html.replace(/<!--dl-nav-->[\s\S]*?<!--\/dl-nav-->/g, '').replace(/<!--dl-codes-->[\s\S]*?<!--\/dl-codes-->/g, '')
    .replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<svg[\s\S]*?<\/svg>/g, '')
    .replace(/<details class="toc"[\s\S]*?<\/details>/g, '').replace(/<footer[\s\S]*?<\/footer>/g, '').replace(/<(select|form)[\s\S]*?<\/\1>/g, '');
  const body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/) || [, html])[1];
  const re = /<(h[1-4]|p|li|tr|figcaption|section|article)\b([^>]*)>/g;
  const marks = [];
  let m;
  while ((m = re.exec(body))) marks.push({ tag: m[1], attrs: m[2], start: m.index, end: re.lastIndex });
  const out = [];
  let anchor = '', head = '';
  marks.forEach((mk, i) => {
    const id = (mk.attrs.match(/\bid="([^"]+)"/) || [])[1];
    if (id) anchor = id;
    if (mk.tag === 'section' || mk.tag === 'article') return;
    const raw = body.slice(mk.end, i + 1 < marks.length ? marks[i + 1].start : body.length);
    let t = text(raw);
    if (/^h[2-4]$/.test(mk.tag)) { head = t.replace(/^#\s*/, '').slice(0, 80); }
    if (t.length < 3) return;
    if (t.length > 400) t = t.slice(0, 400) + '…';
    out.push([file, links.INFO[file] ? links.INFO[file].t : file, mk.tag === 'h1' ? '' : head, anchor, t]);
  });
  return out;
}
const index = [];
for (const f of fs.readdirSync(OUT).filter(f => f.endsWith('.html')).sort((a, b) => (a === 'tong-quan.html' ? -1 : b === 'tong-quan.html' ? 1 : 0))) {
  index.push(...chunks(f, fs.readFileSync(path.join(OUT, f), 'utf8')));
}
const js = '// Sinh bằng tools/gen-doc-html.js. Dữ liệu cho ô tìm kiếm chung: [trang, tên trang, mục, id, đoạn chữ].\nwindow.DOC_INDEX=' + JSON.stringify(index) + ';\n';
fs.writeFileSync(path.join(OUT, 'search-index.js'), js);
console.log('wrote doc/html/search-index.js: ' + index.length + ' đoạn, ' + Math.round(js.length / 1024) + ' KB');
