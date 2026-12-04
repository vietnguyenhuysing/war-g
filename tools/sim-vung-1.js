#!/usr/bin/env node
// Giả lập các trận đụng độ chính của vùng 1 ở ba độ khó (D-082) và ba mức nâng cấp của người chơi (D-094).
//   node tools/sim-vung-1.js
// Lấy số các loài và khắc chế từ doc/thiet-ke/chi-so-dot-dau.md (như tools/sim-man-1.js, tools/sim-trum-1.js).
// Chỉ tính đánh nhau thuần: không bản đồ, không gọi quân, không chiếm nhà (xem doc/thiet-ke/vung-1.md phần 3).
// Địch: Dễ cấp 1, Thường cấp 3 (+6% máu và Công), Khó cấp 5 (+12%).
// Mình: không cày (+0), nâng cấp bình thường (+5%), cày đầy vùng 1 (+8%: binh chủng cấp 2 là +3%, ô sao tầng 1 là +5%; D-086, D-087).
'use strict';
const fs = require('fs');
const stat = require('./stat-cards.js');
const N = 3000;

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
for (const sp of stat.species()) {
  const phan = sp.v('Sức phản đòn');
  U[sp.name] = {
    name: sp.name, kind: sp.kind, con: v(sp, 'Số cá thể'), mau: v(sp, 'Máu mỗi cá thể'), cong: v(sp, 'Công mỗi cá thể'),
    thu: v(sp, 'Thủ gốc'), ne: v(sp, 'Né gốc'), giam: v(sp, 'Giảm khi né'), phan: /Không/.test(phan) ? 0 : stat.num(phan),
    xuyen: v(sp, 'Xuyên che chắn'),
  };
}
// Trùm vùng 1 (doc/thiet-ke/vung-1.md màn 10): xe tăng 3 x 250, Công 60, súng máy bắn quân bay khắc chế 50% (D-066 đến D-068)
U['Đầu đàn'] = { ...U['Gấu mèo'], name: 'Đầu đàn', con: 3, mau: 250, cong: 60 };
U['Đầu đàn 900'] = { ...U['Đầu đàn'], name: 'Đầu đàn', mau: 300 };
const kc = (a, d) => (a.u.name === 'Đầu đàn' && d.u.kind === 'Trực thăng' ? 50 : KC[a.u.kind] && KC[a.u.kind][d.u.kind]);

// p: phần trăm cộng máu và Công; o: Thủ của ô đang đứng
const unit = (name, p = 0, o = 0) => {
  const b = U[name], u = { ...b, mau: b.mau * (1 + p / 100), cong: b.cong * (1 + p / 100) };
  return { u, hp: u.con * u.mau, ne: u.ne, o };
};
const alive = s => s.hp > 0.5;
const conCon = s => Math.ceil(s.hp / s.u.mau - 1e-9);
function hit(att, def, mult) {
  const k = kc(att, def);
  if (!k || !att.u.cong) return;
  const thu = Math.min(60, def.u.thu + Math.max(0, def.o - att.u.xuyen));
  let d = conCon(att) * att.u.cong * k / 100 * (100 - thu) / 100 * mult;
  if (Math.random() * 100 < def.ne) { d *= (100 - def.u.giam) / 100; def.ne = def.u.ne; } else def.ne = Math.min(40, def.ne + def.u.ne);
  def.hp = Math.max(0, def.hp - Math.round(d));
}
const attack = (a, d) => { hit(a, d, 1); if (alive(d)) hit(d, a, d.u.phan / 100); };

// Nhiều đơn vị mình đánh một đơn vị địch tới khi một bên hết (hoặc quá maxR vòng).
// Mỗi vòng: mình lần lượt đánh; rồi địch đánh đơn vị mình nó gây đau nhất. enemyFirst: địch ra đòn trước.
// heal: phần mười tổng máu địch hồi đầu mỗi lượt của địch (0 là không hồi).
function fight(mine, enemy, pMine, pEnemy, oEnemy, enemyFirst, maxR = 10, heal = 0) {
  let win = 0, lost = 0, rounds = 0;
  for (let i = 0; i < N; i++) {
    const ms = mine.map(n => unit(n, pMine)), e = unit(enemy, pEnemy, oEnemy);
    const enemyTurn = () => {
      const t = ms.filter(m => alive(m) && kc(e, m)).sort((a, b) => a.hp - b.hp)[0];
      if (t) attack(e, t);
    };
    if (enemyFirst) enemyTurn();
    let r = 0;
    while (alive(e) && ms.some(alive) && r < maxR) {
      r++;
      for (const m of ms) if (alive(m) && alive(e)) attack(m, e);
      if (alive(e) && heal) e.hp = Math.min(e.u.con * e.u.mau, e.hp + Math.round(e.u.con * e.u.mau * heal / 10));
      if (alive(e)) enemyTurn();
    }
    if (!alive(e)) { win++; rounds += r; }
    lost += ms.filter(m => !alive(m)).length;
  }
  return { win: Math.round(win / N * 100), lost: (lost / N).toFixed(1), rounds: win ? (rounds / win).toFixed(1) : '-' };
}

const DO_KHO = [['Dễ', 0], ['Thường', 6], ['Khó', 12]];
const MINH = [['không cày', 0], ['bình thường', 5], ['cày đầy', 8]];
const CANH = [
  ['Màn 1: 3 kiến đánh 1 chuột nấp nhà nhỏ, kiến đánh trước', ['Kiến', 'Kiến', 'Kiến'], 'Chuột', 10, false, 10],
  ['Màn 1: như trên, chuột đánh trước', ['Kiến', 'Kiến', 'Kiến'], 'Chuột', 10, true, 10],
  ['Màn 2: 2 kiến đánh 1 chuột ngoài sàn, chuột đánh trước', ['Kiến', 'Kiến'], 'Chuột', 0, true, 10],
  ['Màn 3: chó đánh 1 chuột nấp gầm ghế (Thủ +10)', ['Chó'], 'Chuột', 10, false, 10],
  ['Màn 3: chó đụng sóc, sóc đánh trước', ['Chó'], 'Sóc', 0, true, 10],
  ['Màn 4: 2 mèo đánh gấu mèo giữ nhà to (Thủ +20), gấu mèo đánh trước', ['Mèo', 'Mèo'], 'Gấu mèo', 20, true, 10],
  ['Màn 5: 2 vẹt nhỏ đánh gấu mèo (gấu mèo không bắn được quân bay)', ['Vẹt nhỏ', 'Vẹt nhỏ'], 'Gấu mèo', 0, false, 3],
  ['Màn 6: chó bắn chim sẻ, chim sẻ đánh trước', ['Chó'], 'Chim sẻ', 0, true, 10],
  ['Màn 10: 2 mèo + 2 vẹt nhỏ đánh trùm trong ổ (Thủ +30)', ['Mèo', 'Mèo', 'Vẹt nhỏ', 'Vẹt nhỏ'], 'Đầu đàn', 30, false, 4],
  ['Màn 10: mèo + 2 vẹt nhỏ đánh trùm trong ổ', ['Mèo', 'Vẹt nhỏ', 'Vẹt nhỏ'], 'Đầu đàn', 30, false, 6],
  ['Điều kiện thử cho bản Khó màn 1: chỉ 2 đội kiến, kiến đánh trước', ['Kiến', 'Kiến'], 'Chuột', 10, false, 10],
  ['Điều kiện thử cho bản Khó màn 1: chỉ 2 đội kiến, chuột đánh trước', ['Kiến', 'Kiến'], 'Chuột', 10, true, 10],
  ['Điều kiện thử cho bản Khó màn 10: trùm 3 x 300 = 900 máu, 2 mèo + 2 vẹt nhỏ', ['Mèo', 'Mèo', 'Vẹt nhỏ', 'Vẹt nhỏ'], 'Đầu đàn 900', 30, false, 4],
  ['Điều kiện thử cho bản Khó màn 10: trùm 900 máu, mèo + 2 vẹt nhỏ', ['Mèo', 'Vẹt nhỏ', 'Vẹt nhỏ'], 'Đầu đàn 900', 30, false, 6],
  ['Điều kiện thử cho bản Khó màn 10: trùm 750 máu hồi 1 phần mười mỗi lượt, mèo + 2 vẹt nhỏ', ['Mèo', 'Vẹt nhỏ', 'Vẹt nhỏ'], 'Đầu đàn', 30, false, 6, 1],
  ['Điều kiện thử cho bản Khó màn 10: trùm hồi máu, 2 mèo + 2 vẹt nhỏ', ['Mèo', 'Mèo', 'Vẹt nhỏ', 'Vẹt nhỏ'], 'Đầu đàn', 30, false, 4, 1],
  ['Điều kiện thử cho bản Khó màn 10: trùm hồi máu, mèo + 3 vẹt nhỏ', ['Mèo', 'Vẹt nhỏ', 'Vẹt nhỏ', 'Vẹt nhỏ'], 'Đầu đàn', 30, false, 4, 1],
  ['Điều kiện thử cho bản Khó màn 5: vẹt nhỏ đánh xe jeep sóc canh hai xe tăng', ['Vẹt nhỏ'], 'Sóc', 0, false, 3],
  ['Điều kiện thử cho bản Khó màn 5: mèo dọn xe jeep sóc trước', ['Mèo'], 'Sóc', 0, false, 3],
];
console.log('Mỗi ô: thắng % / mất trung bình mấy đơn vị / thắng sau mấy vòng. Cột: mức nâng cấp của mình.');
for (const [ten, mine, enemy, o, ef, maxR, heal = 0] of CANH) {
  console.log('\n' + ten + (maxR < 10 ? ` (tối đa ${maxR} vòng)` : ''));
  for (const [dk, pe] of DO_KHO) {
    const cells = MINH.map(([, pm]) => { const r = fight(mine, enemy, pm, pe, o, ef, maxR, heal); return `${String(r.win).padStart(3)}% / ${r.lost} / ${r.rounds}`; });
    console.log(`  ${dk.padEnd(6)} | ` + cells.map((c, i) => `${MINH[i][0]}: ${c}`).join(' | '));
  }
}
