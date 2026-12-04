#!/usr/bin/env node
// Sinh dữ liệu loài và bảng khắc chế cho game (game/src/data/units.json) từ doc/thiet-ke/chi-so-dot-dau.md (D-032, D-111).
//   node tools/gen-game-data.js
// Đổi số ở trang Chỉ số đơn vị thì chạy lại script này; game đọc file JSON, không chép số bằng tay.
'use strict';
const fs = require('fs');
const path = require('path');
const stat = require('./stat-cards.js');

const OUT = path.join(__dirname, '..', 'game', 'src', 'data', 'units.json');
const v = (sp, label) => stat.parse(sp.v(label)).val;
const n = (sp, label) => stat.num(v(sp, label));

const species = stat.species().map(sp => {
  const phan = v(sp, 'Sức phản đòn');
  const chiem = v(sp, 'Chiếm nhà');
  return {
    id: sp.animal,
    name: sp.name,
    icon: v(sp, 'Biểu tượng'),
    side: sp.side, // trong-nha | ngoai-vuon
    kind: sp.kind,
    con: n(sp, 'Số cá thể'),
    mauCon: n(sp, 'Máu mỗi cá thể'),
    cong: n(sp, 'Công mỗi cá thể'),
    thu: n(sp, 'Thủ gốc'),
    buoc: n(sp, 'Bước đi'),
    ne: n(sp, 'Né gốc'),
    giamNe: n(sp, 'Giảm khi né'),
    phan: /Không/.test(phan) ? 0 : stat.num(phan),
    xuyen: n(sp, 'Xuyên che chắn'),
    tam: n(sp, 'Tầm đánh') || 0,
    nhin: n(sp, 'Tầm nhìn (để dành)'), // tầm nhìn khi bản đồ có sương mù (I-669, I-670)
    kieuDi: v(sp, 'Kiểu đi'),
    nhanThuO: /^Có/.test(v(sp, 'Nhận Thủ từ ô')),
    chiemNha: /^Có/.test(chiem),
    gia: n(sp, 'Giá: lương thực'),
    xang: n(sp, 'Giá: xăng (từ vùng 1 màn 3)'),
    coTuMan: n(sp, 'Có từ màn'),
  };
});

// Bảng khắc chế: hàng là bên đánh, cột là bên bị đánh; '–' là không với tới (null)
const md = fs.readFileSync(stat.SRC, 'utf8').replace(/\r\n/g, '\n').split('\n');
const ki = md.findIndex(l => l.startsWith('| Đánh \\ Bị đánh |'));
if (ki < 0) throw new Error('Không thấy bảng khắc chế');
const head = md[ki].split('|').slice(2, -1).map(s => s.trim());
const counter = {};
for (let i = ki + 2; md[i] && md[i].startsWith('|'); i++) {
  const c = md[i].split('|').slice(1, -1).map(s => s.trim().replace(/\*/g, ''));
  counter[c[0]] = Object.fromEntries(head.map((h, j) => [h, c[j + 1] === '–' ? null : Number(c[j + 1])]));
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify({ nguon: 'doc/thiet-ke/chi-so-dot-dau.md', species, counter }, null, 2) + '\n');
console.log(`wrote ${path.relative(process.cwd(), OUT)}: ${species.length} loài, ${Object.keys(counter).length} hàng khắc chế`);
