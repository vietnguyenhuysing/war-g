#!/usr/bin/env node
// Tính bảng sao của trang Nâng cấp (doc/thiet-ke/nang-cap.md, I-570): mỗi vùng người chơi có bao nhiêu sao, lên cấp mấy,
// và bao giờ thì nâng đầy bảng ô. Ba kiểu người chơi: chỉ thắng Dễ (1 sao mỗi màn), thắng Dễ và Thường (2), thắng cả ba (3).
// Chỉ là phép cộng, không giả lập trận.
//   node tools/tinh-sao.js
'use strict';
// Số màn của 20 vùng (regions.md, D-046)
const MAN = [10, 7, 10, 10, 10, 10, 12, 12, 12, 12, 12, 14, 14, 14, 14, 14, 15, 15, 15, 15];
// Giá mỗi cấp (sao), theo số thứ tự của cấp: vùng 1 là 2 sao một cấp (D-079), sau đó giãn dần
const GIA_CAP = [[15, 2], [25, 6], [35, 9], [45, 12], [55, 15], [70, 19]];
const giaCap = n => GIA_CAP.find(([den]) => n <= den)[1];
const CAP_TOI_DA = GIA_CAP[GIA_CAP.length - 1][0];
// Bảng ô (D-087, D-088): 15 ô nâng 10 lần, 12 ô nâng 5 lần; giá mỗi lần nâng 1, 1, 1, 2, 2 | 2, 3, 3, 3, 3
const O_10 = 15, O_5 = 12, TANG_1 = 7, TANG_2 = 14;
const SAO_DAY_BANG = (O_10 + O_5) * TANG_1 + O_10 * TANG_2;
const CAP_MO_HET = 42; // cấp mở tầng 2 cuối cùng (D-234: tầng 2 mở ở cấp 28 tới 42)
const LAM_QUEN = 3; // số màn làm quen ở đầu vùng 1 (D-095) // cấp mở tầng 2 cuối cùng

const T = [0];
for (let n = 1; n <= CAP_TOI_DA; n++) T[n] = T[n - 1] + giaCap(n);
const capTu = s => { let n = 0; while (n < CAP_TOI_DA && T[n + 1] <= s) n++; return n; };

console.log(`Bảng ô: ${O_10 + O_5} ô, nâng đầy tốn ${SAO_DAY_BANG} sao; tầng 2 cuối cùng mở ở cấp ${CAP_MO_HET}`);
console.log(`Tổng sao để đạt cấp 15, 25, 35, 45, 50, 55, 70: ${[15, 25, 35, 45, 50, 55, 70].map(n => T[n]).join(', ')}`);
console.log('\nVùng | sao (Dễ / Dễ+Thường / cả ba) | cấp (Dễ / Dễ+Thường / cả ba)');
let man = 0;
const dayLuc = [null, null, null];
MAN.forEach((m, i) => {
  man += m;
  // Màn 1 tới 3 vùng 1 là màn làm quen: thắng một lần là 3 sao với mọi kiểu người chơi (D-095)
  const sao = [1, 2, 3].map(k => man * k + LAM_QUEN * (3 - k)), cap = sao.map(capTu);
  sao.forEach((s, j) => { if (dayLuc[j] === null && s >= SAO_DAY_BANG && cap[j] >= CAP_MO_HET) dayLuc[j] = i + 1; });
  console.log(`${String(i + 1).padStart(4)} | ${sao.join(' / ').padEnd(18)} | ${cap.join(' / ')}`);
});
console.log('\nNâng đầy bảng ô ở vùng: ' + ['Dễ', 'Dễ+Thường', 'cả ba'].map((t, j) => `${t} ${dayLuc[j] ?? 'không bao giờ'}`).join(', '));
