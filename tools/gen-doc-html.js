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
const stat = require('./stat-cards.js');

// Nguồn (tính từ doc/) -> trang HTML (trong doc/html/). README.md là mục lục cho dev;
// trang gốc để đọc là brainstorm.html.
const PAGES = [
  ['tong-quan.md', 'tong-quan.html'],
  ['../CLAUDE.md', 'quy-tac.html'],
  ['../CHANGELOG.md', 'changelog.html'],
  ['ideas.md', 'ideas.html'],
  ['decisions.md', 'decisions.html'],
  ['design-principles.md', 'design-principles.html'],
  ['thiet-ke/game-design.md', 'game-design.html'],
  ['thiet-ke/gameplay.md', 'gameplay.html'],
  ['thiet-ke/regions.md', 'regions.html'],
  ['roadmap.md', 'roadmap.html'],
  ['thiet-ke/chi-so-dot-dau.md', 'chi-so-dot-dau.html'],
  ['thiet-ke/can-bang.md', 'can-bang.html'],
  ['thiet-ke/do-kho.md', 'do-kho.html'],
  ['thiet-ke/may-danh.md', 'may-danh.html'],
  ['choi-thu.md', 'choi-thu.html'],
  ['thiet-ke/vung-1.md', 'vung-1.html'],
  ['thiet-ke/cong-trinh.md', 'cong-trinh.html'],
  ['thiet-ke/nang-cap.md', 'nang-cap.html'],
  ['reference/README.md', 'reference.html'],
  ['tham-khao-mobile.md', 'tham-khao-mobile.html'],
  ['toi-uu-mobile.md', 'toi-uu-mobile.html'],
  ['art/prompt-hinh-quan.md', 'prompt-hinh-quan.html'],
  ['art/thiet-ke-art.md', 'thiet-ke-art.html'],
  ['art/sa-ban-trong-game.md', 'sa-ban-trong-game.html'],
  ['art/quy-chuan-art.md', 'quy-chuan-art.html'],
  ['art/cong-cu-art.md', 'cong-cu-art.html'],
  ['art/hinh-anh-vung-1.md', 'hinh-anh-vung-1.html'],
  ['art/so-do-man-hinh.md', 'so-do-man-hinh.html'],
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
  // Ảnh SVG trong kho: nhúng thẳng vào trang (data URI), vì máy chủ xem tài liệu chỉ phục vụ doc/
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+\.svg)\)/g, (m, alt, h) => {
    const data = fs.readFileSync(path.resolve(__dirname, '..', 'doc', ctx.srcDir, h)).toString('base64');
    return hold(`<img class="art-img" alt="${esc(alt)}" src="data:image/svg+xml;base64,${data}">`);
  });
  // Ảnh chụp màn hình (jpg, png): cũng nhúng thẳng, hiện cỡ to
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+\.(jpg|png))\)/g, (m, alt, h, ext) => {
    const data = fs.readFileSync(path.resolve(__dirname, '..', 'doc', ctx.srcDir, h)).toString('base64');
    return hold(`<img class="shot-img" alt="${esc(alt)}" src="data:image/${ext === 'jpg' ? 'jpeg' : 'png'};base64,${data}">`);
  });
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

// ---------- Sơ đồ màn hình (doc/art/so-do-man-hinh.md) ----------
// Mỗi mục danh sách viết: "Tên · mốc · ghi chú". Mốc quyết định màu ô: "đã có", "sớm", "phase 4", "phase 6",
// "phase 7", "phase 8", "vùng 2" (khi có vùng 2). Ghi chú có thể bỏ trống.
const MOC = [
  ['đã có', 'm-co', 'Đã có trong game'],
  ['sớm', 'm-som', 'Làm được sớm, trước phase 4'],
  ['phase 4', 'm-p4', 'Phase 4: hình và tiếng'],
  ['phase 6', 'm-p6', 'Phase 6: giữ chân lớp 1'],
  ['phase 7', 'm-p7', 'Phase 7: phát hành thử'],
  ['phase 8', 'm-p8', 'Phase 8: giữ chân lớp 2'],
  ['vùng 2', 'm-v2', 'Khi có vùng 2'],
];
function nodeParts(text, ctx) {
  const [name, moc = '', ...rest] = text.split(' · ');
  const key = moc.trim().toLowerCase();
  const m = MOC.find(([k]) => key.startsWith(k));
  return { name: inline(name.trim(), ctx), moc: inline(moc.trim(), ctx), cls: m ? m[1] : 'm-none', note: inline(rest.join(' · ').trim(), ctx) };
}
function legendHtml(items) {
  const used = new Set(items.map(it => it.cls));
  return `<div class="sd-legend">${MOC.filter(([, c]) => used.has(c)).map(([, c, t]) => `<span class="sd-key ${c}">${esc(t)}</span>`).join('')}</div>`;
}
function treeHtml(lines, ctx) {
  const parts = lines.map(l => nodeParts(l.text, ctx));
  let i = 0;
  function walk(level) {
    let out = '<ul>';
    while (i < lines.length && lines[i].indent >= level) {
      if (lines[i].indent > level) { out = out.replace(/<\/li>$/, '') + walk(lines[i].indent) + '</li>'; continue; }
      const p = parts[i];
      out += `<li><div class="sd-node ${p.cls}"><div class="sd-top"><strong>${p.name}</strong>${p.moc ? `<span class="sd-moc">${p.moc}</span>` : ''}</div>${p.note ? `<div class="sd-note">${p.note}</div>` : ''}</div></li>`;
      i++;
    }
    return out + '</ul>';
  }
  let html = '';
  while (i < lines.length) html += walk(lines[i].indent);
  return legendHtml(parts) + `<div class="sd-tree">${html}</div>`;
}
function flowHtml(lines, ctx) {
  const parts = lines.map(l => nodeParts(l.text, ctx));
  return `<div class="sd-flow">${parts.map(p => `<div class="sd-step ${p.cls}"><strong>${p.name}</strong>${p.note ? `<span>${p.note}</span>` : ''}</div>`).join('<div class="sd-arrow" aria-hidden="true">→</div>')}</div>`;
}

function render(md, ctx) {
  const L = md.replace(/\r\n/g, '\n').split('\n');
  const out = [], toc = [], used = {};
  let title = '';
  let i = 0, asCards = false, asDiagram = '';
  while (i < L.length) {
    const line = L[i];
    if (!line.trim()) { i++; continue; }
    if (line.trim() === '<!--the-loai-->') { asCards = true; i++; continue; }
    // <!--so-do--> trước một danh sách lồng nhau: vẽ thành cây màn hình; <!--luong-->: vẽ thành chuỗi ô có mũi tên
    if (line.trim() === '<!--so-do-->' || line.trim() === '<!--luong-->') { asDiagram = line.trim().slice(4, -3); i++; continue; }
    if (/^<!--[^]*-->$/.test(line.trim())) { i++; continue; } // dòng chỉ có chú thích (dấu để script ghi đè một đoạn, ví dụ <!--ket-qua--> ở can-bang.md): không hiện ra trang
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
      out.push(asCards ? stat.cardsHtml() : table(buf, ctx)); asCards = false; continue;
    }
    if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
      const buf = [];
      while (i < L.length && (/^\s*([-*]|\d+\.)\s+/.test(L[i]) || (L[i].trim() && /^\s{2,}\S/.test(L[i]) && buf.length))) {
        const m = L[i].match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
        if (m) buf.push({ indent: m[1].length, ordered: /\d/.test(m[2]), text: m[3] });
        else buf[buf.length - 1].text += ' ' + L[i].trim();
        i++;
      }
      out.push(asDiagram === 'so-do' ? treeHtml(buf, ctx) : asDiagram === 'luong' ? flowHtml(buf, ctx) : list(buf, ctx));
      asDiagram = ''; continue;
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
main{max-width:90%;margin:0 auto;padding:16px 16px 48px}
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
.shot-img{width:100%;max-width:300px;height:auto;display:block;border:1px solid #cbbf9f;border-radius:12px}
.art-img{width:96px;height:96px;display:block;background:#e8e0cc;border-radius:10px}
.copybox{position:relative}.copybox pre{padding-top:40px;max-height:320px;overflow:auto;white-space:pre-wrap}
.copy{position:absolute;top:8px;right:8px;font:600 13px system-ui,sans-serif;padding:5px 14px;border-radius:999px;border:1px solid var(--line);background:var(--head);color:var(--ink);cursor:pointer}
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
.filter{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:12px 0;position:sticky;top:90px;z-index:4;background:var(--bg);padding:6px 0}
.filter input,.filter select{font:inherit;padding:6px 10px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--ink)}
.filter input{flex:1;min-width:180px}.filter .n{color:var(--muted);font-size:14px}
.hide{display:none}
footer{max-width:90%;margin:0 auto;padding:0 16px 32px;color:var(--muted);font-size:13px}
.m-co{--mc:#2f8f3a;--mb:#dff2df}.m-som{--mc:#2a78d6;--mb:#dbe9fb}.m-p4{--mc:#7b52c9;--mb:#ebe3fb}.m-p6{--mc:#c27a00;--mb:#fdecc8}
.m-p7{--mc:#11868f;--mb:#d4f0f1}.m-p8{--mc:#c23b3b;--mb:#f8dcdc}.m-v2{--mc:#7d786c;--mb:#ebe8e0}.m-none{--mc:var(--line);--mb:var(--panel)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) :is(.m-co,.m-som,.m-p4,.m-p6,.m-p7,.m-p8,.m-v2){--mb:color-mix(in srgb,var(--mc) 22%,var(--panel))}
:root:not([data-theme="light"]) .m-co{--mc:#5fbf68}:root:not([data-theme="light"]) .m-som{--mc:#5598e7}:root:not([data-theme="light"]) .m-p4{--mc:#a585e8}
:root:not([data-theme="light"]) .m-p6{--mc:#e0a030}:root:not([data-theme="light"]) .m-p7{--mc:#3cb7bf}:root:not([data-theme="light"]) .m-p8{--mc:#e87070}:root:not([data-theme="light"]) .m-v2{--mc:#a5a39b}}
.sd-legend{display:flex;flex-wrap:wrap;gap:6px 14px;margin:12px 0;font-size:14px}
.sd-key{display:inline-flex;align-items:center;gap:6px}.sd-key::before{content:'';width:14px;height:14px;border-radius:4px;background:var(--mb);border:2px solid var(--mc)}
.sd-tree{--sl:color-mix(in srgb,var(--muted) 60%,var(--bg))}.sd-tree ul{list-style:none;margin:0;padding:0}
.sd-tree ul ul{margin-left:14px;padding-left:18px;border-left:2px solid var(--sl)}
.sd-tree li{position:relative;margin:8px 0;padding:0}
.sd-tree ul ul>li::before{content:'';position:absolute;left:-18px;top:22px;width:16px;border-top:2px solid var(--sl)}
.sd-tree ul ul>li:last-child::after{content:'';position:absolute;left:-20px;top:24px;bottom:-8px;border-left:2px solid var(--bg)}
.sd-node{max-width:640px;background:var(--mb);border:1px solid var(--line);border-left:6px solid var(--mc);border-radius:8px;padding:6px 12px}
.sd-top{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px}
.sd-moc{font-size:13px;font-weight:600;color:var(--mc);white-space:nowrap}
.sd-note{font-size:14px;color:var(--muted);line-height:1.45;margin-top:2px}
.sd-flow{display:flex;flex-wrap:wrap;align-items:stretch;gap:6px;margin:14px 0}
.sd-step{flex:1 1 130px;max-width:220px;background:var(--mb);border:1px solid var(--line);border-top:6px solid var(--mc);border-radius:8px;padding:8px 10px;display:flex;flex-direction:column;gap:2px}
.sd-step span{font-size:13px;color:var(--muted);line-height:1.4}
.sd-arrow{align-self:center;font-size:22px;color:var(--muted)}
@media (max-width:600px){.sd-tree ul ul{margin-left:6px;padding-left:12px}.sd-tree ul ul>li::before{left:-12px;width:10px}.sd-tree ul ul>li:last-child::after{left:-14px}.sd-step{max-width:none}}
@media (max-width:700px){main,footer{max-width:none}}
@media (max-width:600px){body{font-size:15px}h1{font-size:24px}h2{font-size:20px}table{font-size:14px}th,td{padding:6px 8px}}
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

const COPY_JS = `
for (const pre of document.querySelectorAll('pre')) {
  const box = document.createElement('div'); box.className = 'copybox';
  pre.before(box); box.append(pre);
  const b = document.createElement('button'); b.type = 'button'; b.className = 'copy'; b.textContent = 'Chép';
  b.onclick = async () => {
    const text = pre.innerText;
    try { await navigator.clipboard.writeText(text); }
    catch { const r = document.createRange(); r.selectNodeContents(pre); const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand('copy'); }
    b.textContent = 'Đã chép'; setTimeout(() => { b.textContent = 'Chép'; }, 1500);
  };
  box.append(b);
}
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
<style>${CSS}${stat.CARD_CSS}</style>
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
${body.includes('<pre>') ? `<script>${COPY_JS}</script>` : ''}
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
    const html = stat.cardsHtml();
    bsHtml = bsHtml.replace(/<!--lc-cards-->[\s\S]*?<!--\/lc-cards-->/,
      () => '<!--lc-cards--><!-- Sinh từ bảng thẻ trong doc/thiet-ke/chi-so-dot-dau.md bằng tools/gen-doc-html.js. Đừng sửa tay. -->\n<style>' + stat.CARD_CSS + '</style>\n' + html + '\n<!--/lc-cards-->');
  }
  fs.writeFileSync(bs, links.finish(bsHtml, 'brainstorm.html'));
  console.log('updated doc/html/brainstorm.html');
}

// Trang mock màn hình app: bản gốc viết tay doc/art/mockup-app.html, nhúng hình tạm của game (I-820)
require('./gen-mockup-html.js');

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
