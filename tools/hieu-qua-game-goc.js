#!/usr/bin/env node
// node tools/hieu-qua-game-goc.js
// Cùng phép đo "theo giá" cho game gốc (Advance Wars 2), lấy bảng sát thương ở doc/reference/README.md.
const fs = require('fs');
const s = fs.readFileSync(require('path').join(__dirname, '../doc/reference/README.md'), 'utf8').replace(/\r\n/g, '\n').split('\n');
const hi = s.findIndex(l => l.startsWith('| Đánh \\ Bị đánh | Inf |'));
const head = s[hi].split('|').slice(2, -1).map(x => x.trim());
const D = {};
for (let i = hi + 2; s[i] && s[i].startsWith('|'); i++) {
  const c = s[i].split('|').slice(1, -1).map(x => x.trim().replace(/\*/g, ''));
  D[c[0]] = Object.fromEntries(head.map((h, j) => [h, c[j + 1] === '–' ? 0 : Number(c[j + 1])]));
}
const COST = { Inf: 1000, Mech: 3000, Recon: 4000, Tank: 7000, Md: 16000, Neo: 22000, APC: 5000, Arty: 6000, Rkt: 15000, AA: 8000, Msl: 12000, BCop: 9000, TCop: 5000 };
const NAME = { Inf: 'Bộ binh', Mech: 'Bộ binh nặng', Recon: 'Xe trinh sát', Tank: 'Xe tăng', Md: 'Xe tăng hạng trung', Neo: 'Xe tăng mới', APC: 'Xe chở quân', Arty: 'Pháo', Rkt: 'Rốc két', AA: 'Xe phòng không', Msl: 'Tên lửa phòng không', BCop: 'Trực thăng chiến đấu', TCop: 'Trực thăng chở quân' };
const U = Object.keys(COST);
const rows = U.map(a => {
  const out = U.map(t => Math.min(100, D[a][t]));
  const avgOut = out.reduce((x, y) => x + y, 0) / U.length;
  const reach = out.filter(x => x > 0).length;
  const inn = U.map(t => Math.min(100, D[t][a]));
  const avgIn = inn.reduce((x, y) => x + y, 0) / U.length;
  const k = COST[a] / 1000;
  return { a, k, avgOut, perK: avgOut / k, reach, avgIn, hitsPerK: (100 / Math.max(1, avgIn)) / k };
});
rows.sort((x, y) => y.perK - x.perK);
console.log('Quân (giá nghìn G) | đòn TB lên 13 loại (%) | mỗi 1000 G | đánh được | bị đánh TB (%) | số đòn chịu được mỗi 1000 G');
for (const r of rows) console.log(`${(NAME[r.a] + ' (' + r.a + ')').padEnd(32)} ${String(r.k).padStart(4)}  ${r.avgOut.toFixed(0).padStart(4)}  ${r.perK.toFixed(1).padStart(5)}  ${String(r.reach).padStart(2)}/13  ${r.avgIn.toFixed(0).padStart(4)}  ${r.hitsPerK.toFixed(2).padStart(5)}`);
