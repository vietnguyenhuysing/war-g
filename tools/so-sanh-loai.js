#!/usr/bin/env node
// So sánh lợi thế giữa các loài vùng 1, lấy số từ doc/thiet-ke/chi-so-dot-dau.md (như tools/sim-loai.js).
//   node tools/so-sanh-loai.js
// A, B: đấu tay đôi tới chết (đủ quân, đứng sàn, có né), bên ở hàng ra đòn trước; dấu ~ là hay hoà sau 40 đòn.
// C: theo giá: máu hiệu dụng (máu chia cho phần không bị Thủ chặn) và đòn trung bình lên các loài phe kia, chia cho giá lương thực (tính mỗi 1.000 lương thực, D-071).
'use strict';
const fs = require('fs');
const stat = require('./stat-cards.js');
const N = 2000;
const md = fs.readFileSync(stat.SRC, 'utf8').replace(/\r\n/g, '\n').split('\n');
const ki = md.findIndex(l => l.startsWith('| Đánh \\ Bị đánh |'));
const kHead = md[ki].split('|').slice(2, -1).map(s => s.trim());
const KC = {};
for (let i = ki + 2; md[i] && md[i].startsWith('|'); i++) {
  const c = md[i].split('|').slice(1, -1).map(s => s.trim().replace(/\*/g, ''));
  KC[c[0]] = Object.fromEntries(kHead.map((h, j) => [h, c[j + 1] === '–' ? null : Number(c[j + 1])]));
}
const v = (sp, l) => stat.num(stat.parse(sp.v(l)).val);
const U = {};
for (const sp of stat.species()) { const phan = sp.v('Sức phản đòn'); U[sp.name] = { name: sp.name, kind: sp.kind, side: /Trong/.test(sp.v('Phe')) ? 'T' : 'N', con: v(sp, 'Số cá thể'), mau: v(sp, 'Máu mỗi cá thể'), cong: v(sp, 'Công mỗi cá thể'), thu: v(sp, 'Thủ gốc'), ne: v(sp, 'Né gốc'), giam: v(sp, 'Giảm khi né'), phan: /Không/.test(phan) ? 0 : stat.num(phan), buoc: v(sp, 'Bước đi'), gia: v(sp, 'Giá: lương thực'), xang: v(sp, 'Giá: xăng (từ vùng 1 màn 3)') }; }
const fresh = u => ({ u, hp: u.con * u.mau, ne: u.ne });
const alive = s => s.hp > 0, cc = s => Math.ceil(s.hp / s.u.mau);
const kc = (a, d) => KC[a.u.kind] && KC[a.u.kind][d.u.kind];
function hit(a, d, m, rnd) { const k = kc(a, d); if (!k || !a.u.cong) return 0; let x = cc(a) * a.u.cong * k / 100 * (100 - Math.min(60, d.u.thu)) / 100 * m; if (rnd) { if (Math.random() * 100 < d.ne) { x *= (100 - d.u.giam) / 100; d.ne = d.u.ne; } else d.ne = Math.min(40, d.ne + d.u.ne); } x = Math.round(x); d.hp = Math.max(0, d.hp - x); return x; }
const atk = (a, d) => { hit(a, d, 1, true); if (alive(d)) hit(d, a, d.u.phan / 100, true); };
function duel(x, y) { let w = 0, l = 0; for (let i = 0; i < N; i++) { const a = fresh(U[x]), b = fresh(U[y]); for (let t = 0; t < 40 && alive(a) && alive(b); t++) { if (t % 2 === 0) atk(a, b); else atk(b, a); } if (alive(a) && !alive(b)) w++; else if (alive(b) && !alive(a)) l++; } return [w / N, l / N]; }
const names = Object.keys(U);
const T = names.filter(n => U[n].side === 'T'), Ng = names.filter(n => U[n].side === 'N');
// Bảng đánh trước: phe mình đánh trước địch, và địch đánh trước phe mình
const pad = (s, n) => String(s).padEnd(n);
console.log('A. Phe mình đánh trước (hàng) vs địch (cột): % thắng / % hoà (cả hai còn sống sau 40 đòn)');
console.log(pad('', 9) + Ng.map(n => pad(n, 9)).join(''));
for (const x of T) console.log(pad(x, 9) + Ng.map(y => { const [w, l] = duel(x, y); return pad(Math.round(w * 100) + (1 - w - l > 0.05 ? '~' : '') , 9); }).join(''));
console.log('\nB. Địch đánh trước (hàng) vs phe mình (cột): % địch thắng');
console.log(pad('', 9) + T.map(n => pad(n, 9)).join(''));
for (const x of Ng) console.log(pad(x, 9) + T.map(y => { const [w, l] = duel(x, y); return pad(Math.round(w * 100) + (1 - w - l > 0.05 ? '~' : ''), 9); }).join(''));
// Hiệu quả theo giá
console.log('\nC. Theo giá (đủ quân):');
for (const n of names) {
  const u = U[n]; const hp = u.con * u.mau, sd = u.con * u.cong;
  // sát thương trung bình một đòn lên các loài phe kia mà nó đánh được (không né)
  const foes = names.filter(m => U[m].side !== u.side);
  const ds = foes.map(m => { const a = fresh(u), b = fresh(U[m]); hit(a, b, 1, false); return (U[m].con * U[m].mau - b.hp); });
  const hitable = foes.filter((m, i) => ds[i] > 0).length;
  const avg = ds.reduce((t, d) => t + d, 0) / foes.length;
  // máu hiệu dụng: máu / (1 - Thủ)
  const ehp = hp / (1 - u.thu / 100);
  console.log(`  ${pad(n, 8)} ${pad(u.kind, 19)} giá ${u.gia}+${u.xang}x  máu ${pad(hp, 4)} máu hiệu dụng ${pad(Math.round(ehp), 4)} (${pad(Math.round(ehp / (u.gia / 1000)), 4)}/giá)  đòn TB lên địch ${pad(Math.round(avg), 4)} (${pad(Math.round(avg / (u.gia / 1000)), 3)}/giá)  đánh được ${hitable}/5  bước ${u.buoc}`);
}
