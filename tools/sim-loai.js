#!/usr/bin/env node
// Giả lập đánh nhau giữa 10 loài đợt đầu, lấy số từ bảng thẻ và bảng khắc chế trong doc/thiet-ke/chi-so-dot-dau.md.
//   node tools/sim-loai.js                  dùng số đang có trong md
//   node tools/sim-loai.js thu.json         thử số khác: {"Chó": {"con": 4, "mau": 70, "cong": 50}, ...}
// Khoá thử được: con, mau, cong, thu, ne, giam, phan, xuyen, buoc, gia.
// Luật như tools/sim-kien-chuot.js: sát thương = số con còn x Công x khắc chế % x (100 - Thủ) %;
// đánh trả theo sức phản đòn; né cộng dồn (D-019), tối đa 40% (D-050); đứng trên sàn, không có Thủ từ ô.
'use strict';
const fs = require('fs');
const stat = require('./stat-cards.js');
const N = 4000;

// ---------- Đọc số ----------
const md = fs.readFileSync(stat.SRC, 'utf8').replace(/\r\n/g, '\n').split('\n');
const ki = md.findIndex(l => l.startsWith('| Đánh \\ Bị đánh |'));
const kHead = md[ki].split('|').slice(2, -1).map(s => s.trim());
const KC = {};
for (let i = ki + 2; md[i] && md[i].startsWith('|'); i++) {
  const c = md[i].split('|').slice(1, -1).map(s => s.trim().replace(/\*/g, ''));
  KC[c[0]] = Object.fromEntries(kHead.map((h, j) => [h, c[j + 1] === '–' ? null : Number(c[j + 1])]));
}
const v = (sp, label) => stat.num(stat.parse(sp.v(label)).val);
const U = {};
for (const sp of stat.species()) {
  const phan = sp.v('Sức phản đòn');
  U[sp.name] = {
    name: sp.name, kind: sp.kind, side: sp.v('Phe'),
    con: v(sp, 'Số cá thể'), mau: v(sp, 'Máu mỗi cá thể'), cong: v(sp, 'Công mỗi cá thể'), thu: v(sp, 'Thủ gốc'),
    ne: v(sp, 'Né gốc'), giam: v(sp, 'Giảm khi né'), phan: /Không/.test(phan) ? 0 : stat.num(phan),
    xuyen: v(sp, 'Xuyên che chắn'), buoc: v(sp, 'Bước đi'), gia: v(sp, 'Giá: lương thực'),
  };
}
if (process.argv[2]) {
  const o = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  for (const [n, ch] of Object.entries(o)) { if (!U[n]) throw new Error('Không có loài ' + n); Object.assign(U[n], ch); }
}

// ---------- Luật ----------
const fresh = u => ({ u, hp: u.con * u.mau, ne: u.ne });
const alive = s => s.hp > 0;
const conCon = s => Math.ceil(s.hp / s.u.mau);
const kc = (a, d) => KC[a.kind] && KC[a.kind][d.kind];
function hit(att, def, mult, rnd) {
  const k = kc(att.u, def.u);
  if (!k || !att.u.cong) return;
  let d = conCon(att) * att.u.cong * k / 100 * (100 - Math.min(60, def.u.thu)) / 100 * mult;
  if (rnd) {
    if (Math.random() * 100 < def.ne) { d *= (100 - def.u.giam) / 100; def.ne = def.u.ne; }
    else def.ne = Math.min(40, def.ne + def.u.ne);
  }
  def.hp = Math.max(0, def.hp - Math.round(d));
}
function attack(a, d, rnd) { hit(a, d, 1, rnd); if (alive(d)) hit(d, a, d.u.phan / 100, rnd); }
function duel(x, y, rnd) {
  const a = fresh(U[x]), b = fresh(U[y]);
  for (let t = 0; t < 40 && alive(a) && alive(b); t++) { if (t % 2 === 0) attack(a, b, rnd); else attack(b, a, rnd); }
  return { a, b };
}

// ---------- In kết quả ----------
const names = Object.keys(U);
const pad = (s, n) => String(s).padEnd(n);
console.log('Số đang dùng:');
for (const u of Object.values(U)) {
  const issues = [];
  if (u.con > 30) issues.push('số con > 30');
  if (u.con * u.mau > 600) issues.push('máu > 600');
  if (u.con * u.cong > 300) issues.push('sức đánh > 300');
  if (u.thu > 60) issues.push('Thủ > 60');
  if (u.ne > 40) issues.push('né > 40');
  console.log(`  ${pad(u.name, 8)} ${pad(u.kind, 19)} ${pad(u.con + ' x ' + u.mau + ' = ' + u.con * u.mau, 15)} sức đánh ${pad(u.con * u.cong, 4)} Thủ ${pad(u.thu, 3)} né ${pad(u.ne + '%', 4)} bước ${pad(u.buoc, 2)} giá ${u.gia}${issues.length ? '  VƯỢT TRẦN: ' + issues.join(', ') : ''}`);
}

console.log('\n1. Một đòn đầu khi đủ quân, không né (% máu bên bị đánh; ! là hạ trọn trong một đòn):');
console.log('  ' + pad('đánh \\ bị', 9) + names.map(n => pad(n.slice(0, 7), 8)).join(''));
for (const x of names) {
  const row = names.map(y => {
    const a = fresh(U[x]), b = fresh(U[y]);
    if (!kc(U[x], U[y]) || !U[x].cong) return pad('–', 8);
    hit(a, b, 1, false);
    const p = Math.round((1 - b.hp / (U[y].con * U[y].mau)) * 100);
    return pad(p + '%' + (b.hp === 0 ? '!' : ''), 8);
  });
  console.log('  ' + pad(x.slice(0, 8), 9) + row.join(''));
}

console.log('\n2. Đấu tay đôi tới chết, ' + N + ' lần (bên đứng trước ra đòn trước): bên trước thắng bao nhiêu %, bên thắng còn bao nhiêu % máu');
const pairs = [];
const by = k => names.filter(n => U[n].kind === k);
for (const k of ['Bộ binh', 'Xe jeep', 'Xe tăng', 'Trực thăng']) { const [p, q] = by(k); pairs.push([p, q], [q, p]); }
for (const [att, def] of [['Xe tăng', 'Xe jeep'], ['Xe jeep', 'Trực thăng'], ['Trực thăng', 'Xe tăng'], ['Xe jeep', 'Bộ binh'], ['Xe tăng', 'Bộ binh']]) {
  for (const p of by(att)) for (const q of by(def)) pairs.push([p, q], [q, p]);
}
for (const [x, y] of pairs) {
  let w = 0, hpW = 0;
  for (let i = 0; i < N; i++) {
    const { a, b } = duel(x, y, true);
    if (alive(a) && !alive(b)) { w++; hpW += a.hp / (U[x].con * U[x].mau); }
    else if (alive(b)) hpW += b.hp / (U[y].con * U[y].mau);
  }
  console.log(`  ${pad(x + ' đánh ' + y, 22)} bên trước thắng ${pad(Math.round(w / N * 100) + '%', 5)} bên thắng còn ${Math.round(hpW / N * 100)}% máu`);
}
