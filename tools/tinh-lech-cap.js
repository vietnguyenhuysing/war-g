#!/usr/bin/env node
// Ước lượng sức mạnh quân mình so với địch khi địch cao hơn vài cấp, có tính kỹ năng mang theo và nhánh thăng hạng
// (doc/thiet-ke/nang-cap.md, I-547). Sức mạnh = (Công x máu) theo cấp, nhân phần cộng của kỹ năng và nhánh. Chỉ là phép nhân, không giả lập trận.
// Số kỹ năng là ước lượng: Răng sắc +5%/+8% Công, Da dày +5/+8 Thủ (với Thủ khoảng 15 thì bền hơn 6%/10%),
// ô 3 Thổ địa khi đứng đúng ô (tính trung bình 5%), ô 4 kinh tế (tính 2-3%).
//   node tools/tinh-lech-cap.js
'use strict';
const MAN = [10, 7, 10, 10, 10, 10, 12, 12, 12, 12, 12, 14, 14, 14, 14, 14, 15, 15, 15, 15];
const G = [40, 25, 30, 30, 30, 35, 35, 35, 35];
const tl = [0, 0]; for (let c = 2; c <= 10; c++) tl[c] = tl[c - 1] + G[c - 2];
const capTu = nl => { let c = 1; while (c + 1 <= 10 && tl[c + 1] <= nl) c++; return c; };
const lech = v => v == 1 ? 0 : v <= 3 ? 1 : v <= 5 ? 2 : v <= 13 ? 3 : 4;
const dich = v => Math.ceil(v / 2) + lech(v);
const o = v => v < 2 ? 0 : v < 3 ? 1 : v < 5 ? 2 : v < 8 ? 3 : 4;
const b1 = [1, 1.05, 1.0625, 1.05, 1.02], b2 = [1, 1.08, 1.10, 1.05, 1.03];
const ky = (v, bac) => (bac == 2 ? b2 : b1).slice(0, o(v) + 1).reduce((a, x) => a * x, 1);
const nhanh = p => p >= 7 ? 1.10 : p >= 4 ? 1.05 : 1;
const sm = c => (1 + 0.03 * (c - 1)) ** 2;
console.log('vùng địch | cấp 0/1/2/4 | không cày: kỹ năng bậc 1, không nhánh | chơi lại 1/2/4: bậc 2, có nhánh');
let man = 0;
MAN.forEach((m, i) => {
  const v = i + 1; man += m; const d = dich(v);
  const ps = [0, 1, 2, 4].map(k => Math.min(Math.max(1, d - 1), 10, capTu(man * (5 + k) / 5)));
  const r = ps.map((p, j) => (sm(p) * (j == 0 ? ky(v, 1) : ky(v, 2) * nhanh(p)) / sm(d)).toFixed(2));
  console.log(`${String(v).padStart(4)} ${String(d).padStart(4)} | ${ps.join(' / ')} | ${r.join('  ')}`);
});
