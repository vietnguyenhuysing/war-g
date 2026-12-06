#!/usr/bin/env node
// Tính nhánh hạt giống của trang Nâng cấp (doc/thiet-ke/nang-cap.md, I-571): hạt giống kiếm được qua từng vùng so với số cần
// để năm binh chủng cùng đạt trần cấp của vùng, và phải chơi lại thêm bao nhiêu lần. Chỉ là phép cộng, không giả lập trận.
// Số theo game hiện tại: hạt giống mỗi lần thắng D-236, trần D-238, giá gấp ba D-086 (D-239), ba màn làm quen vùng 1 chỉ có bản Thường (D-095).
// Quét nhanh mở khi đã thắng bản Khó (D-240), nhận và tốn thể lực như bản cao nhất đã thắng.
// Thể lực: bản Thường 6, Khó 8, Siêu khó 10; hồi 240 mỗi ngày (D-090, chuyển theo ba bản mới của D-183).
//   node tools/tinh-xu.js        (giá lên cấp như trong game)
//   node tools/tinh-xu.js 2      (thử giá trong game nhân thêm 2)
'use strict';
// Số màn của 20 vùng (regions.md, D-046)
const MAN = [10, 7, 10, 10, 10, 10, 12, 12, 12, 12, 12, 14, 14, 14, 14, 14, 15, 15, 15, 15];
// Màn chỉ có bản Thường (ba màn làm quen đầu vùng 1)
const CHI_THUONG = [3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
const BINH_CHUNG = 5;
// Hạt giống mỗi lần thắng máy, lần đầu hay chơi lại như nhau (D-236)
const HG = { thuong: 100, kho: 150, sieuKho: 200 };
const THE_LUC = { thuong: 6, kho: 8, sieuKho: 10 };
const HOI_NGAY = 240;
// Giá lên cấp 2..10 của một binh chủng (D-239); giá cấp 4 và cấp 7 đã gồm thăng hạng (D-077)
const NHAN = Number(process.argv[2]) || 1; // thử nhân thêm giá lên cấp
const GIA = [2700, 4200, 5400, 6000, 6600, 7200, 7500, 7800, 8100].map(g => g * NHAN);
// Trần cấp binh chủng theo vùng (D-238): vùng 1 là 3, rồi cứ hai vùng thêm 1, tối đa 10
const TRAN = MAN.map((_, i) => Math.min(10, Math.floor((i + 1) / 2) + 3));

const can1 = c => { let x = 0; for (let k = 2; k <= c; k++) x += GIA[k - 2]; return x; };
const n = v => v.toLocaleString('vi-VN');
if (NHAN !== 1) console.log(`Thử giá trong game nhân thêm ${NHAN}`);
console.log(`Một binh chủng lên cấp 10: ${n(can1(10))} hạt giống; cả năm binh chủng: ${n(can1(10) * BINH_CHUNG)}`);

// banThang: các bản người chơi thắng một lần mỗi màn; cay: bản dùng để chơi lại; quet: chơi lại bằng quét nhanh
function chay(ten, banThang, cay, quet) {
  console.log(`\n${ten} (chơi lại bằng ${quet ? 'quét nhanh' : 'đánh thật'} ở bản ${cay}, mỗi lần ${HG[cay]} hạt giống, ${THE_LUC[cay]} thể lực)`);
  console.log('Vùng | màn | trần | thắng lần đầu | hạt giống lần đầu | cần thêm cho trần | chơi lại thêm | mỗi màn | ngày thể lực cho chơi lại | tổng lượt của vùng');
  let du = 0, tongLai = 0, tongLuot = 0, tongCan = 0;
  MAN.forEach((m, i) => {
    let luot = 0, hg = 0;
    for (const b of banThang) { const so = b === 'thuong' ? m : m - CHI_THUONG[i]; luot += so; hg += so * HG[b]; }
    const can = (can1(TRAN[i]) - (i ? can1(TRAN[i - 1]) : 0)) * BINH_CHUNG; // phần cần thêm khi trần tăng
    tongCan += can;
    du += hg - can; // dư mang sang vùng sau, thiếu thì phải chơi lại
    const lai = du < 0 ? Math.ceil(-du / HG[cay]) : 0;
    du += lai * HG[cay];
    tongLai += lai; tongLuot += luot + lai;
    console.log([i + 1, m, TRAN[i], luot, n(hg), n(can), lai, (lai / m).toFixed(1), (lai * THE_LUC[cay] / HOI_NGAY).toFixed(1), luot + lai].map(String).join(' | '));
  });
  console.log(`Cả game: cần ${n(tongCan)}, chơi lại thêm ${tongLai} lần (${Math.round(tongLai * THE_LUC[cay] / HOI_NGAY)} ngày thể lực), tổng ${tongLuot} lượt thắng`);
}
chay('Chỉ thắng Thường', ['thuong'], 'thuong', false);
chay('Thắng Thường và Khó', ['thuong', 'kho'], 'kho', true);
chay('Thắng cả ba bản', ['thuong', 'kho', 'sieuKho'], 'sieuKho', true);
