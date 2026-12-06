#!/usr/bin/env node
// Sinh doc/html/animals.html (bản xem bằng trình duyệt của thư mục doc/animals/) từ các file md.
// Nguồn là các file md: sửa md rồi chạy lại lệnh dưới. Đừng sửa tay animals.html.
//
//   node tools/gen-animals-html.js
//
// Chỉ cần Node, không cài thêm gì. Liên quan: D-036, I-391.
'use strict';
const fs = require('fs');
const path = require('path');
const stat = require('./stat-cards.js');

const ROOT = path.resolve(__dirname, '..');
const DOC = path.join(ROOT, 'doc');
const DIR = path.join(DOC, 'animals');
const OUT = path.join(DOC, 'html', 'animals.html');

// Mã binh chủng (xem animals/README.md) -> tên ngắn và nhóm màu, khớp units.html phần 13
const ROLES = {
  'bo-binh-sung': { name: 'Bộ binh súng', short: 'BB súng', g: 'inf' },
  'bo-binh-sung-may': { name: 'Bộ binh súng máy', short: 'BB súng máy', g: 'inf' },
  'bo-binh-chong-giap': { name: 'Bộ binh chống giáp', short: 'Chống giáp', g: 'inf' },
  'bo-binh-phong-khong': { name: 'Bộ binh phòng không', short: 'BB phòng không', g: 'inf' },
  'bo-binh-sung-coi': { name: 'Bộ binh súng cối', short: 'Súng cối', g: 'inf' },
  'xe-trinh-sat': { name: 'Xe trinh sát', short: 'Trinh sát', g: 'arm' },
  'xe-tang': { name: 'Xe tăng', short: 'Xe tăng', g: 'arm' },
  'xe-phong-khong': { name: 'Xe phòng không', short: 'Xe phòng không', g: 'arm' },
  'phao-binh': { name: 'Pháo binh', short: 'Pháo binh', g: 'arm' },
  'may-bay': { name: 'Máy bay', short: 'Máy bay', g: 'air' },
};
const FACTION = { 'bay-nha': 'Bầy nhà', 'ban-dia': 'Bản địa', 'bay-cong': 'Bầy Cống' };
const STATUS = { nhap: 'Nháp', 'da-chot': 'Đã chốt' };
const PILL = { 'Chưa có': 'none', 'Phác thảo': 'sketch', 'Đang vẽ': 'wip', 'Xong': 'done', 'Dùng chung': 'shared' };

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
const read = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');

// ---------- Đọc file ----------
function frontMatter(text, file) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) throw new Error(file + ': thiếu front matter');
  const fm = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([a-z_]+):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v.startsWith('[')) v = v.slice(1, -1).split(',').map(s => s.trim()).filter(Boolean);
    fm[kv[1]] = v;
  }
  return { fm, body: text.slice(m[0].length) };
}

function sections(body) {
  const parts = body.split(/^## /m);
  const head = parts.shift();
  const list = parts.map(p => {
    const nl = p.indexOf('\n');
    return { title: p.slice(0, nl).trim(), md: p.slice(nl + 1).trim() };
  });
  const get = prefix => (list.find(s => s.title.startsWith(prefix)) || { md: '' }).md;
  return { head, list, get };
}

const cells = row => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
const tableRows = md => md.split('\n').filter(l => l.startsWith('|')).slice(2).map(cells);

// Mã phần của units.html theo số phần, để link "units.md phần 5" tới đúng chỗ
const UNITS_IDS = {};
if (fs.existsSync(path.join(DOC, 'html', 'units.html'))) {
  for (const m of read(path.join(DOC, 'html', 'units.html')).matchAll(/id="([a-z0-9-]+)">\s*<div class="topic-head"><span class="topic-num">PHẦN (\d+)/g)) UNITS_IDS[m[2]] = m[1];
}

const files = fs.readdirSync(DIR).filter(f => f.endsWith('.md') && f !== 'README.md' && !f.startsWith('_')).sort();
const animals = files.map(f => {
  const { fm, body } = frontMatter(read(path.join(DIR, f)), f);
  if (fm.id + '.md' !== f) throw new Error(f + ': id trong front matter không khớp tên file');
  return { fm, sec: sections(body) };
});
const byId = new Map(animals.map(a => [a.fm.id, a]));

// ---------- Markdown gọn: đủ cho các file loài ----------
function href(url, part) {
  if (/^(https?:|#)/.test(url)) return url;
  const rel = path.relative(DOC, path.resolve(DIR, url)).split(path.sep).join('/');
  if (rel === 'units.md') return 'units.html' + (part && UNITS_IDS[part] ? '#' + UNITS_IDS[part] : '');
  const m = rel.match(/^animals\/([a-z0-9-]+)\.md$/);
  if (m && byId.has(m[1])) return '#' + m[1];
  return rel;
}

function inline(s) {
  const keep = [];
  let t = esc(s).replace(/`([^`]+)`/g, (_, c) => { keep.push(`<code>${c}</code>`); return `\u0000${keep.length - 1}\u0000`; });
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)( phần (\d+))?/g, (_, text, url, tail, part) =>
    `<a href="${esc(href(url.replace(/&amp;/g, '&'), part))}">${text}${tail || ''}</a>`);
  t = nw(t.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'));
  return t.replace(/\u0000(\d+)\u0000/g, (_, i) => keep[i]);
}

// Mã ý tưởng, quyết định (I-361, D-037) không bị ngắt dòng ở dấu gạch
function nw(s) { return s.replace(/\b([DI]-\d{3})\b/g, '<span class="nw">$1</span>'); }

function table(rows) {
  const head = cells(rows[0]);
  const body = rows.slice(2).map(cells);
  const st = head.indexOf('Trạng thái');
  const th = `<thead><tr>${head.map(h => `<th scope="col">${inline(h)}</th>`).join('')}</tr></thead>`;
  const tb = body.map(r => '<tr>' + r.map((c, j) => {
    if (j === 0) return `<th scope="row">${inline(c)}</th>`;
    if (j === st) return `<td>${pill(c)}</td>`;
    return `<td>${inline(c)}</td>`;
  }).join('') + '</tr>').join('');
  return `<div class="scroll"><table>${th}<tbody>${tb}</tbody></table></div>`;
}

const pill = s => PILL[s] ? `<span class="pill st-${PILL[s]}">${esc(s)}</span>` : inline(s);

function blocks(md) {
  const lines = md.split('\n');
  let html = '';
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
      html += table(rows);
    } else if (l.startsWith('- ')) {
      const items = [];
      while (i < lines.length && lines[i].startsWith('- ')) items.push(lines[i++].slice(2));
      html += '<ul>' + items.map(t => `<li>${inline(t)}</li>`).join('') + '</ul>';
    } else if (l.startsWith('> ')) {
      const q = [];
      while (i < lines.length && lines[i].startsWith('> ')) q.push(lines[i++].slice(2));
      html += `<blockquote>${inline(q.join(' '))}</blockquote>`;
    } else if (/^#{1,6} /.test(l)) {
      i++;
    } else {
      const p = [];
      while (i < lines.length && lines[i].trim() && !/^(\||- |> |#{1,6} )/.test(lines[i])) p.push(lines[i++]);
      html += `<p>${inline(p.join(' '))}</p>`;
    }
  }
  return html;
}

// ---------- Mục lục theo vùng (lấy từ README) và thông tin vùng ----------
const readme = read(path.join(DIR, 'README.md'));
const REGIONS = tableRows(readme.split('## Mục lục theo vùng')[1] || '').map(([r, list]) => {
  const m = r.match(/^(\d+) · (.+)$/);
  return { n: Number(m[1]), name: m[2], ids: [...list.matchAll(/\]\(([a-z0-9-]+)\.md\)/g)].map(x => x[1]) };
});
const REGION = new Map(REGIONS.map(r => [r.n, r]));
for (const a of animals) {
  for (const m of a.sec.get('Vùng và cốt truyện').matchAll(/^- \*\*Vùng (\d+) · (.+?)\.\*\* (.*)$/gm)) {
    const r = REGION.get(Number(m[1]));
    if (r && !r.desc) r.desc = m[3].replace(/ (Bầy nhà \(phe mình\)|Bản địa|Sào huyệt của Bầy Cống|Bầy Cống bản tinh nhuệ).*$/, '');
  }
}
const indexed = new Set(REGIONS.flatMap(r => r.ids));
for (const a of animals) if (!indexed.has(a.fm.id)) console.warn('Cảnh báo: ' + a.fm.id + ' chưa có trong mục lục của README');
for (const id of indexed) if (!byId.has(id)) console.warn('Cảnh báo: mục lục README có ' + id + ' nhưng không có file');

// Thứ tự trong vùng theo mục lục README
const orderIn = n => (REGION.get(n) || { ids: [] }).ids;

// ---------- Tiến độ hình, tiếng ----------
function progress(a) {
  const anim = tableRows(a.sec.get('Hoạt ảnh cần có')).map(r => r[r.length - 1]);
  const fx = tableRows(a.sec.get('Hiệu ứng và âm thanh')).map(r => r[r.length - 1]).filter(s => s !== 'Dùng chung');
  const media = tableRows(a.sec.get('Hình ảnh và clip đã có')).filter(r => r[0] !== '–');
  return {
    anim: anim.length, animDone: anim.filter(s => s === 'Xong').length,
    fx: fx.length, fxDone: fx.filter(s => s === 'Xong').length,
    media: media.length,
  };
}

function portrait(id) {
  const dir = path.join(DIR, 'media', id);
  if (!fs.existsSync(dir)) return null;
  const f = fs.readdirSync(dir).filter(n => n.startsWith(id + '-chan-dung') && /\.(png|jpe?g|webp|gif|svg)$/i.test(n)).sort()[0];
  return f ? `animals/media/${id}/${f}` : null;
}

// ---------- Thẻ một loài ----------
const isInf = a => a.fm.roles.some(r => ROLES[r] && ROLES[r].g === 'inf');
const chip = r => ROLES[r] ? `<span class="chip ${ROLES[r].g}" title="${esc(ROLES[r].name)}">${esc(ROLES[r].short)}</span>` : `<span class="chip">${esc(r)}</span>`;

function card(a) {
  const { fm, sec } = a;
  const sum = Object.fromEntries(tableRows(sec.get('Tóm tắt')).map(([k, v]) => [k, v]));
  const quote = (sec.head.match(/^> (.*)$/m) || [])[1] || '';
  const p = progress(a);
  a.p = p;
  const pic = portrait(fm.id);
  const trait = fm.trait ? 'Có, xem mục bên dưới' : (isInf(a) ? 'Chưa có (I-361)' : 'Không áp dụng: không làm bộ binh (D-037)');
  const groups = [fm.faction, fm.joins_at !== '' && fm.joins_at !== undefined ? 'quan-minh' : ''].filter(Boolean).join(' ');
  const personality = sec.get('Tính cách').split('\n').filter(l => !l.startsWith('- **Câu giới thiệu**')).join('\n').replace(/^- \*\*Tính cách:\*\* /m, '- ');
  const fold = (title, md, extra) => md ? `
        <details><summary>${nw(esc(title))}${extra ? ` <span class="prog">${extra}</span>` : ''}</summary><div class="md">${blocks(md)}</div></details>` : '';
  const traitTitle = (sec.list.find(s => s.title.startsWith('Đặc tính')) || { title: 'Đặc tính khi làm bộ binh' }).title;
  return `
      <article class="sp-card f-${esc(fm.faction)}" id="${esc(fm.id)}" data-name="${esc(norm(fm.name))}" data-full="${esc(fm.name.toLowerCase().normalize('NFC'))}" data-roles="${esc(fm.roles.join(' '))}" data-group="${esc(groups)}">
        <div class="sp-head">
          <div class="pic" aria-hidden="true">${pic ? `<img src="${esc(pic)}" alt="">` : esc(fm.name.charAt(0))}</div>
          <div class="sp-title">
            <span class="k">${esc(FACTION[fm.faction] || fm.faction)} · vùng ${esc(fm.regions.join(', '))}</span>
            <h3><a href="#${esc(fm.id)}">${esc(fm.name)}</a></h3>
            <div class="chips">${fm.roles.map(chip).join('')}</div>
          </div>
          <span class="status">${esc(STATUS[fm.status] || fm.status)}</span>
        </div>
        ${quote ? `<blockquote>${inline(quote)}</blockquote>` : ''}
        <dl class="facts">
          <dt>Gia nhập</dt><dd>${inline(sum['Gia nhập'] || '–')}</dd>
          ${sum['Để dành'] && sum['Để dành'] !== '–' ? `<dt>Để dành</dt><dd>${inline(sum['Để dành'])}</dd>` : ''}
          <dt>Đặc tính</dt><dd>${nw(esc(trait))}</dd>
        </dl>${stat.embedHtml(fm.id) ? `
        <h4>Chỉ số</h4>
        ${stat.embedHtml(fm.id)}` : ''}
        <h4>Tính cách</h4>
        <div class="md">${blocks(personality)}</div>
        <h4>Hình ảnh</h4>
        <div class="md">${blocks(sec.get('Hình ảnh').replace(/^Khi làm từng binh chủng\..*$/m, 'Khi làm từng binh chủng:'))}</div>${fold('Hoạt ảnh cần có', sec.get('Hoạt ảnh cần có'), `${p.animDone}/${p.anim} xong`)}${fold('Hiệu ứng và âm thanh', sec.get('Hiệu ứng và âm thanh'), `${p.fxDone}/${p.fx} xong`)}${fold(traitTitle, sec.get('Đặc tính'))}${fold('Vùng và cốt truyện', sec.get('Vùng và cốt truyện'))}${fold('Hình ảnh và clip đã có', sec.get('Hình ảnh và clip đã có'), `${p.media} file`)}${fold('Ý tưởng liên quan', sec.get('Ý tưởng liên quan'))}
        <p class="src">File gốc cho dev: doc/animals/${esc(fm.id)}.md</p>
      </article>`;
}

// ---------- Nhóm: bầy nhà, bản địa theo vùng đầu tiên, Bầy Cống ----------
const firstRegion = a => Math.min(...a.fm.regions.map(Number));
const sortIn = (list, n) => list.sort((x, y) => {
  const o = orderIn(n);
  return (o.indexOf(x.fm.id) + 1 || 999) - (o.indexOf(y.fm.id) + 1 || 999);
});
const GROUPS = [];
GROUPS.push({ id: 'bay-nha', title: 'Bầy nhà', sub: `Phe mình, có từ vùng 1 · ${REGION.get(1) ? REGION.get(1).name : ''}.`, list: sortIn(animals.filter(a => a.fm.faction === 'bay-nha'), 1) });
for (const r of REGIONS) {
  const list = animals.filter(a => a.fm.faction === 'ban-dia' && firstRegion(a) === r.n);
  if (!list.length) continue;
  const also = animals.filter(a => a.fm.faction === 'ban-dia' && firstRegion(a) !== r.n && a.fm.regions.map(Number).includes(r.n));
  GROUPS.push({ id: 'vung-' + r.n, title: `Vùng ${r.n} · ${r.name}`, sub: r.desc || '', also, list: sortIn(list, r.n) });
}
GROUPS.push({ id: 'bay-cong', title: 'Bầy Cống', sub: 'Phe địch xuyên suốt: gặp từ vùng 1, làm chủ vùng 19 và 20.', list: sortIn(animals.filter(a => a.fm.faction === 'bay-cong'), 19) });
const grouped = GROUPS.flatMap(g => g.list);
if (grouped.length !== animals.length) throw new Error('Có loài không vào nhóm nào: ' + animals.filter(a => !grouped.includes(a)).map(a => a.fm.id).join(', '));

const groupHtml = g => `
    <section class="group" id="${g.id}" aria-labelledby="${g.id}-h">
      <div class="group-head">
        <h2 id="${g.id}-h">${esc(g.title)}</h2>
        <span class="count">${g.list.length} loài</span>
      </div>
      ${g.sub ? `<p class="group-sub">${inline(g.sub)}</p>` : ''}
      ${g.also && g.also.length ? `<p class="group-sub">Cũng có ở vùng này: ${g.also.map(a => `<a href="#${a.fm.id}">${esc(a.fm.name)}</a> (thẻ ở vùng ${firstRegion(a)})`).join(', ')}.</p>` : ''}
      <div class="cards">${g.list.map(card).join('')}
      </div>
    </section>`;
const body = GROUPS.map(groupHtml).join('\n');

// ---------- Số liệu tổng ----------
const total = k => animals.reduce((s, a) => s + a.p[k], 0);
const count = f => animals.filter(a => a.fm.faction === f).length;
const tocRows = REGIONS.map(r => `
          <tr><th scope="row">${r.n} · ${esc(r.name)}</th><td>${r.ids.filter(id => byId.has(id)).map(id => `<a href="#${id}">${esc(byId.get(id).fm.name)}</a>`).join(', ')}</td></tr>`).join('');
const roleOptions = Object.entries(ROLES).map(([id, r]) => `<option value="${id}">${esc(r.name)}</option>`).join('');

// ---------- Trang ----------
const html = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Con vật</title>
<!--
  Sinh tự động từ doc/animals/*.md bằng tools/gen-animals-html.js. Đừng sửa tay:
  sửa file md rồi chạy lại "node tools/gen-animals-html.js".
-->
<style>
  :root {
    --bg: #f6f3ea; --dot: #dcd6c6; --ink: #23211c; --muted: #6a6558;
    --line: #b9b2a0; --line-soft: #e4ddca; --panel: #fffdf7; --note-ink: #23211c;
    --c-gameplay: #ffe27a; --c-story: #ffc2cf; --c-art: #b9dcff; --c-ux: #c3ecb2; --c-progress: #dccbff; --c-armor: #ffd0a1;
    --shadow: 0 1px 1px rgba(40, 34, 20, .10), 0 6px 14px rgba(40, 34, 20, .10);
  }
  @media (prefers-color-scheme: dark) {
    :root:not([data-theme="light"]) {
      --bg: #1d1e22; --dot: #30323a; --ink: #ecebe6; --muted: #a5a39b;
      --line: #575962; --line-soft: #33353c; --panel: #26282e;
      --c-gameplay: #e6cc66; --c-story: #e6a8b6; --c-art: #a2c4e6; --c-ux: #a8d199; --c-progress: #c3b2e8; --c-armor: #e6b88a;
      --shadow: 0 1px 1px rgba(0, 0, 0, .35), 0 6px 14px rgba(0, 0, 0, .35);
    }
  }
  :root[data-theme="dark"] {
    --bg: #1d1e22; --dot: #30323a; --ink: #ecebe6; --muted: #a5a39b;
    --line: #575962; --line-soft: #33353c; --panel: #26282e;
    --c-gameplay: #e6cc66; --c-story: #e6a8b6; --c-art: #a2c4e6; --c-ux: #a8d199; --c-progress: #c3b2e8; --c-armor: #e6b88a;
    --shadow: 0 1px 1px rgba(0, 0, 0, .35), 0 6px 14px rgba(0, 0, 0, .35);
  }

  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0; background-color: var(--bg);
    background-image: radial-gradient(var(--dot) 1.2px, transparent 1.2px); background-size: 22px 22px;
    color: var(--ink); font: 16px/1.5 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  }
  a { color: inherit; }
  code { font: 13px ui-monospace, Consolas, monospace; padding: 0 4px; border-radius: 4px; background: var(--line-soft); }
  .page { max-width: 90%; margin: 0 auto; padding: 20px 16px 64px; }
  @media (max-width: 700px) { .page { max-width: none; } }

  /* Thanh trên cùng */
  .top { padding-bottom: 14px; border-bottom: 2px dashed var(--line); }
  .top-row { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 16px; }
  .top h1 { margin: 0; font-size: clamp(26px, 5vw, 40px); line-height: 1.15; }
  .back { font-size: 14px; font-weight: 600; color: var(--muted); }
  .stamp {
    display: inline-block; margin-top: 10px; padding: 2px 10px;
    border: 1.5px solid var(--muted); border-radius: 6px; color: var(--muted); font-size: 13px; font-weight: 600; rotate: -1deg;
  }
  .lead { margin: 12px 0 0; max-width: 75ch; }
  .muted { color: var(--muted); }
  .nw { white-space: nowrap; }
  .topics { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0 0; padding: 0; list-style: none; }
  .topics a {
    display: inline-block; padding: 4px 12px; border-radius: 999px; white-space: nowrap;
    border: 1.5px solid var(--ink); text-decoration: none; font-size: 14px; font-weight: 600;
  }
  .topics a:hover { background: var(--ink); color: var(--bg); }
  .stats { display: flex; flex-wrap: wrap; gap: 6px 18px; margin: 14px 0 0; padding: 0; list-style: none; font-size: 14px; color: var(--muted); }
  .stats b { color: var(--ink); font-variant-numeric: tabular-nums; }

  /* Lọc */
  .filters {
    display: grid; grid-template-columns: 2fr 1.5fr 1.5fr; gap: 10px; align-items: end;
    margin-top: 16px; padding: 14px; background: var(--panel); border: 2px solid var(--ink); border-radius: 14px; box-shadow: var(--shadow);
  }
  .field { display: grid; gap: 4px; font-size: 14px; font-weight: 600; min-width: 0; }
  .field input, .field select {
    width: 100%; min-height: 40px; padding: 6px 8px; font: inherit; font-weight: 400; font-size: 15px;
    color: var(--ink); background: var(--bg); border: 1.5px solid var(--line); border-radius: 8px;
  }
  .filters .hint { grid-column: 1 / -1; margin: 0; font-size: 13px; color: var(--muted); }
  @media (max-width: 700px) { .filters { grid-template-columns: 1fr; } }

  /* Bảng */
  .scroll { margin-top: 10px; overflow-x: auto; background: var(--panel); border: 1.5px solid var(--line); border-radius: 12px; }
  table { border-collapse: collapse; width: 100%; font-size: 14px; }
  th, td { padding: 7px 10px; text-align: left; vertical-align: top; border-bottom: 1px solid var(--line-soft); }
  thead th { font-size: 13px; color: var(--muted); font-weight: 700; vertical-align: bottom; border-bottom: 1.5px solid var(--line); }
  tbody tr:last-child th, tbody tr:last-child td { border-bottom: 0; }
  tbody th { font-weight: 700; }
  .toc th { white-space: nowrap; }
  .toc td a { white-space: nowrap; }

  /* Nhóm và thẻ */
  .topic { padding-top: 28px; scroll-margin-top: 96px; }
  .topic h2 { margin: 0; font-size: clamp(22px, 4vw, 30px); }
  .group { padding-top: 28px; margin-top: 28px; border-top: 2px dashed var(--line); scroll-margin-top: 96px; }
  .group-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; }
  .group-head h2 { margin: 0; font-size: clamp(22px, 4vw, 30px); line-height: 1.2; text-wrap: balance; }
  .count { font-size: 14px; font-weight: 700; color: var(--muted); }
  .group-sub { margin: 6px 0 0; max-width: 75ch; color: var(--muted); font-size: 15px; }
  .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 420px), 1fr)); gap: 18px; margin-top: 16px; align-items: start; }
  .sp-card {
    padding: 16px; background: var(--panel); border: 1.5px solid var(--line); border-top: 6px solid var(--fc);
    border-radius: 12px; box-shadow: var(--shadow); scroll-margin-top: 100px; min-width: 0;
  }
  .sp-card.f-bay-nha { --fc: var(--c-ux); }
  .sp-card.f-ban-dia { --fc: var(--c-progress); }
  .sp-card.f-bay-cong { --fc: var(--c-story); }
  .sp-card:target { outline: 3px solid var(--ink); outline-offset: 3px; }
  .sp-head { display: grid; grid-template-columns: auto 1fr auto; gap: 12px; align-items: start; }
  .pic {
    display: grid; place-items: center; width: 64px; height: 64px; overflow: hidden;
    border-radius: 50%; background: var(--fc); color: var(--note-ink); border: 1.5px solid var(--ink);
    font-size: 28px; font-weight: 800;
  }
  .pic img { width: 100%; height: 100%; object-fit: cover; }
  .sp-title { min-width: 0; }
  .sp-title .k { font-size: 12px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--muted); }
  .sp-title h3 { margin: 0; font-size: 22px; line-height: 1.2; }
  .sp-title h3 a { text-decoration: none; }
  .sp-title h3 a:hover { text-decoration: underline; }
  .status { padding: 0 8px; border-radius: 999px; border: 1.5px solid var(--muted); color: var(--muted); font-size: 12px; font-weight: 700; white-space: nowrap; }
  .chip { display: inline-block; padding: 0 7px; border-radius: 6px; font-size: 12px; font-weight: 700; line-height: 1.7; white-space: nowrap; color: var(--note-ink); border: 1px solid rgba(0, 0, 0, .25); }
  .chip.inf { background: var(--c-gameplay); }
  .chip.arm { background: var(--c-armor); }
  .chip.air { background: var(--c-art); }
  .chips { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 4px; }
  .sp-card blockquote { margin: 12px 0 0; padding: 8px 12px; border-left: 4px solid var(--fc); background: var(--bg); border-radius: 0 8px 8px 0; font-style: italic; }
  .facts { display: grid; grid-template-columns: max-content 1fr; gap: 3px 12px; margin: 12px 0 0; padding: 10px 0 0; border-top: 1.5px dashed var(--line); font-size: 14px; }
  .facts dt { color: var(--muted); }
  .facts dd { margin: 0; }
  .sp-card h4 { margin: 14px 0 0; font-size: 15px; }
  .md { font-size: 15px; }
  .md p { margin: 6px 0 0; }
  .md ul { margin: 6px 0 0; padding-left: 20px; }
  .md li + li { margin-top: 4px; }
  .md blockquote { margin: 6px 0 0; }
  .md table { font-size: 13px; }
  details { margin-top: 10px; border-top: 1px dashed var(--line); padding-top: 8px; }
  summary { cursor: pointer; font-weight: 700; font-size: 15px; }
  summary .prog { font-weight: 600; font-size: 13px; color: var(--muted); }
  .pill { display: inline-block; padding: 0 8px; border-radius: 999px; font-size: 12px; font-weight: 700; white-space: nowrap; border: 1.5px solid var(--line); }
  .pill.st-none { color: var(--muted); border-style: dashed; }
  .pill.st-sketch { background: var(--c-gameplay); color: var(--note-ink); border-color: transparent; }
  .pill.st-wip { background: var(--c-armor); color: var(--note-ink); border-color: transparent; }
  .pill.st-done { background: var(--c-ux); color: var(--note-ink); border-color: transparent; }
  .pill.st-shared { background: var(--c-art); color: var(--note-ink); border-color: transparent; }
  .src { margin: 12px 0 0; font-size: 13px; color: var(--muted); }
  .empty { margin-top: 20px; padding: 16px; border: 2px dashed var(--line); border-radius: 12px; color: var(--muted); }

  footer { margin-top: 48px; padding-top: 14px; border-top: 2px dashed var(--line); font-size: 14px; color: var(--muted); }
  footer p { margin: 6px 0 0; }
  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
${stat.CARD_CSS}
</style>
</head>
<body>
<div class="page">

  <header class="top">
    <div class="top-row">
      <h1>Con vật</h1>
      <a class="back" href="units.html#con-vat-vung">← Binh chủng chi tiết, phần 13</a>
    </div>
    <span class="stamp">Bản nháp · chưa chốt · sinh tự động từ các file md trong animals/</span>
    <p class="lead">${nw('Mỗi loài một thẻ, lấy từ file md của loài đó (D-036). Con vật chỉ là hình ảnh (D-035): chỉ số nằm ở binh chủng, xem <a href="units.html#thong-so">units.html phần 5</a>. Mỗi loài giữ cố định binh chủng của nó ở mọi nơi (D-037). Xe và vũ khí vẽ một lần dùng chung cho mọi loài, mỗi loài chỉ thêm phần con vật (I-376, I-378).')}</p>
    <ul class="stats">
      <li><b>${animals.length}</b> loài</li>
      <li><b>${count('bay-nha')}</b> bầy nhà</li>
      <li><b>${count('ban-dia')}</b> bản địa</li>
      <li><b>${count('bay-cong')}</b> Bầy Cống</li>
      <li>Hoạt ảnh xong <b>${total('animDone')} / ${total('anim')}</b></li>
      <li>Âm thanh riêng xong <b>${total('fxDone')} / ${total('fx')}</b></li>
      <li>File hình, clip đã gắn <b>${total('media')}</b></li>
    </ul>
    <ul class="topics">
      <li><a href="#muc-luc">Mục lục theo vùng</a></li>
      <li><a href="#bay-nha">Bầy nhà</a></li>
      <li><a href="#${GROUPS[1].id}">Bản địa</a></li>
      <li><a href="#bay-cong">Bầy Cống</a></li>
    </ul>
    <div class="filters" role="search">
      <label class="field">Tìm tên loài<input type="search" id="q" placeholder="Ví dụ: kiến, rua" autocomplete="off"></label>
      <label class="field">Binh chủng<select id="role"><option value="">Mọi binh chủng</option>${roleOptions}</select></label>
      <label class="field">Nhóm<select id="grp"><option value="">Mọi loài</option><option value="quan-minh">Quân mình: bầy nhà và loài gia nhập</option><option value="ban-dia">Bản địa</option><option value="bay-cong">Bầy Cống</option></select></label>
      <p class="hint" id="count" aria-live="polite">Đang hiện ${animals.length} / ${animals.length} loài</p>
    </div>
  </header>

  <section class="topic" id="muc-luc">
    <h2>Mục lục theo vùng</h2>
    <div class="scroll">
      <table class="toc">
        <thead><tr><th scope="col">Vùng</th><th scope="col">Loài</th></tr></thead>
        <tbody>${tocRows}
        </tbody>
      </table>
    </div>
  </section>
${body}
  <p class="empty" id="empty" hidden>Không có loài nào khớp bộ lọc.</p>

  <footer>
    <p>Bản xem bằng trình duyệt của thư mục <a href="animals/README.md">animals/</a>. Nguồn là các file md: sửa md rồi chạy <code>node tools/gen-animals-html.js</code>.</p>
    <p>Liên quan: <a href="units.html">binh chủng chi tiết</a> · <a href="ideas.md">sổ ý tưởng</a> · <a href="decisions.md">nhật ký quyết định</a></p>
  </footer>
</div>
<script>
(() => {
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/đ/g, 'd');
  const q = document.getElementById('q');
  const role = document.getElementById('role');
  const grp = document.getElementById('grp');
  const out = document.getElementById('count');
  const empty = document.getElementById('empty');
  const cards = [...document.querySelectorAll('.sp-card')];
  const groups = [...document.querySelectorAll('.group')];
  const toc = document.getElementById('muc-luc');
  function apply() {
    // Gõ có dấu thì so có dấu ("bọ" không ra "bồ câu"); gõ không dấu thì so không dấu ("bo" ra cả hai)
    const raw = q.value.trim().toLowerCase().normalize('NFC');
    const t = norm(raw);
    const marked = t !== raw;
    const r = role.value;
    const g = grp.value;
    let n = 0;
    for (const c of cards) {
      const ok = (!t || (marked ? c.dataset.full.includes(raw) : c.dataset.name.includes(t)))
        && (!r || c.dataset.roles.split(' ').includes(r))
        && (!g || c.dataset.group.split(' ').includes(g));
      c.hidden = !ok;
      if (ok) n++;
    }
    for (const s of groups) s.hidden = !s.querySelector('.sp-card:not([hidden])');
    toc.hidden = Boolean(t || r || g);
    empty.hidden = n > 0;
    out.textContent = 'Đang hiện ' + n + ' / ' + cards.length + ' loài';
  }
  for (const el of [q, role, grp]) el.addEventListener('input', apply);
})();
</script>
</body>
</html>
`;

fs.writeFileSync(OUT, require('./doc-links.js').finish(html, 'animals.html'));
console.log('Đã ghi ' + path.relative(ROOT, OUT) + ': ' + animals.length + ' loài, ' + GROUPS.length + ' nhóm, ' + html.length + ' ký tự');
