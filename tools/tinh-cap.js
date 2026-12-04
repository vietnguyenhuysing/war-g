#!/usr/bin/env node
// Tính đường cấp của trang Nâng cấp (doc/thiet-ke/nang-cap.md): nguyên liệu kiếm được qua từng vùng so với nguyên liệu cần
// để năm binh chủng cùng đạt cấp của địch. Chỉ là phép cộng, không giả lập trận.
//   node tools/tinh-cap.js
'use strict';
// Số màn của 20 vùng (regions.md, D-046)
const MAN = [10, 7, 10, 10, 10, 10, 12, 12, 12, 12, 12, 14, 14, 14, 14, 14, 15, 15, 15, 15];
const BINH_CHUNG = 5;
const LAN_DAU = 5; // thắng lần đầu 3, sao 2 và sao 3 mỗi cái thêm 1 (I-536)

function chay(ten, giaLen, capDich, choiLaiMoiMan) {
  // giaLen[c] = nguyên liệu để từ cấp c lên c+1 (c bắt đầu từ 1); capDich(v) = cấp địch ở màn cuối vùng v (v từ 1)
  const tichLuy = [0]; for (let c = 1; c <= giaLen.length; c++) tichLuy[c] = tichLuy[c - 1] + giaLen[c - 1];
  const canDeDat = c => tichLuy[c - 1] * BINH_CHUNG;
  console.log(`\n${ten} (tổng để mọi binh chủng lên cấp ${giaLen.length + 1}: ${canDeDat(giaLen.length + 1)})`);
  console.log('  Vùng | cấp địch | kiếm được nếu chỉ thắng lần đầu đủ sao | + chơi lại ' + choiLaiMoiMan + ' lần mỗi màn | cần | thiếu phải chơi lại thêm');
  let kiem = 0, kiemCo = 0;
  MAN.forEach((m, i) => {
    const v = i + 1;
    kiem += m * LAN_DAU; kiemCo += m * (LAN_DAU + choiLaiMoiMan);
    const c = capDich(v), can = canDeDat(c);
    const thieu = Math.max(0, can - kiemCo);
    console.log(`  ${String(v).padStart(4)} | ${String(c).padStart(8)} | ${String(kiem).padStart(38)} | ${String(kiemCo).padStart(22)} | ${String(can).padStart(4)} | ${thieu ? thieu + ' lần' : '-'}`);
  });
}

// Bản nháp đầu ở nang-cap.md: giá tăng dốc, địch lên 1 cấp mỗi vùng, tới cấp 10 ở vùng 10
chay('Bản nháp đầu', [5, 10, 15, 25, 35, 50, 70, 95, 125], v => Math.min(10, Math.max(1, v)), 1);
// Đề xuất: địch lên 1 cấp mỗi 2 vùng (cấp 10 ở vùng 19, 20), giá mỗi cấp gần đều
chay('Đề xuất: cấp rải đều 20 vùng', [40, 25, 30, 30, 30, 35, 35, 35, 35], v => Math.min(10, Math.ceil(v / 2)), 1);
