#!/usr/bin/env node
// Đề xuất đường cấp địch qua 20 vùng (doc/thiet-ke/nang-cap.md phần 7, D-078, D-094).
//   node tools/duong-cap-dich.js
// Chỉ là phép cộng, không giả lập trận. Tính sức mạnh người chơi (phần trăm máu và Công cộng thêm trên một binh chủng chiến đấu)
// ở đầu mỗi vùng cho ba kiểu người chơi, rồi đặt cấp địch bản Dễ sao cho người không cày vẫn ngang địch.
// Phần hơn của người chơi đến từ Thủ, nhánh thăng hạng và kỹ năng mang theo, không tính ở đây.
'use strict';
// Số màn của 20 vùng (regions.md, D-046), như tools/tinh-xu.js và tools/tinh-sao.js
const MAN = [10, 7, 10, 10, 10, 10, 12, 12, 12, 12, 12, 14, 14, 14, 14, 14, 15, 15, 15, 15];
const LAM_QUEN = 3; // màn 1 tới 3 vùng 1: một độ khó, 3 sao (D-095)

// Nhánh xu (D-086)
const XU = { de: 100, thuong: 150, kho: 200 };
const GIA = [900, 1400, 1800, 2000, 2200, 2400, 2500, 2600, 2700];
const TRAN = [2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 10, 10, 10];
const BINH_CHUNG = 4; // người chơi dồn xu cho 4 binh chủng chiến đấu trước, máy bay vận chuyển sau
const capTuXu = (xu, tran) => { let c = 1; while (c < tran && xu >= GIA[c - 1]) { xu -= GIA[c - 1]; c++; } return c; };

// Nhánh sao (D-085, D-087)
const GIA_CAP = [[15, 2], [25, 6], [35, 9], [45, 12], [55, 15], [70, 19]];
const T = [0];
for (let n = 1; n <= 70; n++) T[n] = T[n - 1] + GIA_CAP.find(([den]) => n <= den)[1];
const capTuSao = s => { let n = 0; while (n < 70 && T[n + 1] <= s) n++; return n; };
const GIA_O = [1, 1, 1, 2, 2, 2, 3, 3, 3, 3]; // giá mỗi lần nâng một ô
const PHAN_MAU_CONG = 168 / 399; // phần sao rơi vào 8 ô Máu, Công của 4 binh chủng nếu nâng đều cả bảng
// Ô Máu, Công mở dần: tầng 1 của đủ 4 binh chủng mở ở khoảng cấp 13 (vùng 1, phần 4); tầng 2 mở dần ở cấp 28 tới 50
const tranO = cap => Math.min(1, cap / 13) * 5 + Math.max(0, Math.min(1, (cap - 27) / 23)) * 5;
function phanTramSao(sao) {
  const cap = capTuSao(sao), tran = tranO(cap);
  let moiO = sao * PHAN_MAU_CONG / 8, lan = 0;
  while (lan < 10 && moiO >= GIA_O[lan]) { moiO -= GIA_O[lan]; lan++; }
  return Math.min(lan, tran);
}

// Ba kiểu người chơi. choiLai: số lần chơi lại mỗi màn (xu như thắng độ khó đó); tranDay: binh chủng luôn chạm trần
const KIEU = [
  { ten: 'Không cày (chỉ thắng Dễ một lần)', sao: 1, xu: XU.de, choiLai: 0 },
  { ten: 'Bình thường (thắng Dễ và Thường, không chơi lại thêm)', sao: 2, xu: XU.de + XU.thuong, choiLai: 0 },
  { ten: 'Cày nhiều (thắng cả ba, binh chủng chạm trần)', sao: 3, xu: 0, tranDay: true },
];

// Sức mạnh ở đầu mỗi vùng (sau khi xong vùng trước); trần cấp binh chủng tính theo vùng đang vào
function sucManh(k, vung) {
  const manXong = MAN.slice(0, vung - 1).reduce((a, b) => a + b, 0);
  const sao = manXong * k.sao + (manXong >= LAM_QUEN ? LAM_QUEN * (3 - k.sao) : 0);
  const capBc = k.tranDay ? TRAN[vung - 1] : capTuXu(manXong * k.xu / BINH_CHUNG, TRAN[vung - 1]);
  const pXu = 3 * (capBc - 1), pSao = phanTramSao(sao);
  return { capBc, pXu, pSao, tong: pXu + pSao, capSao: capTuSao(sao) };
}

const capNgang = p => 1 + Math.floor(p / 3); // cấp địch cao nhất mà không vượt mức cộng p%
const e = n => 3 * (n - 1);
const o = x => `cấp ${x.capBc}, ${x.pXu}+${x.pSao}=${x.tong}%`;

// Cách 1: khoảng cách cố định (D-082): Thường = Dễ + 2, Khó = Dễ + 4; Dễ ngang người không cày
// Cách 2 (đề xuất I-607): mỗi độ khó ngang một kiểu người chơi, khoảng cách giãn dần nhưng không nhỏ hơn D-082
//   Dễ ngang người không cày; Thường ngang người bình thường (ít nhất Dễ + 2); Khó ngang người cày nhiều (ít nhất Thường + 2)
const dong = [];
for (let v = 1; v <= 20; v++) {
  const s = KIEU.map(k => sucManh(k, v));
  const de = capNgang(s[0].tong);
  const c1 = [de, de + 2, de + 4];
  const th = Math.max(de + 2, capNgang(s[1].tong));
  const c2 = [de, th, Math.max(th + 2, capNgang(s[2].tong))];
  dong.push({ v, s, c1, c2 });
}
console.log('Sức mạnh đầu mỗi vùng: cấp binh chủng, phần trăm máu và Công từ xu + từ sao');
console.log('Vùng | Không cày | Bình thường | Cày nhiều');
for (const { v, s } of dong) console.log(`${String(v).padStart(4)} | ${o(s[0]).padEnd(18)} | ${o(s[1]).padEnd(18)} | ${o(s[2])}`);

const chenh = (s, c) => [s[0].tong - e(c[0]), s[1].tong - e(c[1]), s[2].tong - e(c[2])].map(x => (x >= 0 ? '+' : '') + x).join(' / ');
for (const [ten, k] of [['Cách 1: khoảng cách cố định Thường +2, Khó +4 (D-082)', 'c1'], ['Cách 2: khoảng cách giãn dần (đề xuất I-607)', 'c2']]) {
  console.log(`\n${ten}`);
  console.log('Vùng | cấp địch Dễ / Thường / Khó | người chơi hơn địch: không cày vs Dễ / bình thường vs Thường / cày nhiều vs Khó');
  for (const d of dong) console.log(`${String(d.v).padStart(4)} | ${d[k].join(' / ').padEnd(26)} | ${chenh(d.s, d[k])}`);
}
console.log('\nPhần hơn của người chơi chưa tính Thủ (tối đa +5), nhánh thăng hạng và kỹ năng mang theo.');
