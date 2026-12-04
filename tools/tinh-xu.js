#!/usr/bin/env node
// Tính nhánh xu của trang Nâng cấp (doc/thiet-ke/nang-cap.md, I-571): xu kiếm được qua từng vùng so với xu cần để năm binh chủng
// cùng đạt trần cấp của vùng, và phải chơi lại thêm bao nhiêu lần. Chỉ là phép cộng, không giả lập trận.
//   node tools/tinh-xu.js
'use strict';
// Số màn của 20 vùng (regions.md, D-046)
const MAN = [10, 7, 10, 10, 10, 10, 12, 12, 12, 12, 12, 14, 14, 14, 14, 14, 15, 15, 15, 15];
const BINH_CHUNG = 5;
// Xu mỗi lần thắng (lần đầu hay chơi lại như nhau); quét nhanh nhận như thắng Khó
const XU = { de: 100, thuong: 150, kho: 200 };
// Giá lên cấp 2..10 của một binh chủng; giá cấp 4 và cấp 7 đã gồm thăng hạng (D-077)
const GIA = [900, 1400, 1800, 2000, 2200, 2400, 2500, 2600, 2700];
const THANG_HANG = {};
// Trần cấp binh chủng theo vùng
const TRAN = [2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 10, 10, 10];

const can1 = c => { let x = 0; for (let k = 2; k <= c; k++) x += GIA[k - 2] + (THANG_HANG[k] || 0); return x; };
console.log(`Một binh chủng lên cấp 10 (kể cả thăng hạng): ${can1(10)} xu; cả năm binh chủng: ${can1(10) * BINH_CHUNG} xu`);

function chay(ten, xuMoiMan, xuChoiLai) {
  console.log(`\n${ten} (mỗi màn thắng lần đầu được ${xuMoiMan} xu, mỗi lần chơi lại ${xuChoiLai} xu)`);
  console.log('Vùng | trần | xu kiếm được | xu cần (5 binh chủng bằng trần) | phải chơi lại thêm | mỗi màn của vùng');
  let man = 0, xu = 0, choiLai = 0;
  MAN.forEach((m, i) => {
    man += m; xu += m * xuMoiMan;
    const can = can1(TRAN[i]) * BINH_CHUNG;
    const thieu = Math.max(0, can - xu - choiLai * xuChoiLai);
    const lan = Math.ceil(thieu / xuChoiLai);
    choiLai += lan;
    console.log(`${String(i + 1).padStart(4)} | ${String(TRAN[i]).padStart(4)} | ${String(xu + choiLai * xuChoiLai).padStart(12)} | ${String(can).padStart(31)} | ${String(lan).padStart(18)} | ${(lan / m).toFixed(1)}`);
  });
  console.log(`Tổng chơi lại thêm cả game: ${choiLai} lần`);
}
chay('Chỉ thắng Dễ, cày ở Dễ', XU.de, XU.de);
chay('Thắng Dễ và Thường, cày ở Thường', XU.de + XU.thuong, XU.thuong);
chay('Thắng cả ba, quét nhanh', XU.de + XU.thuong + XU.kho, XU.kho);
