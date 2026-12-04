#!/usr/bin/env node
// Giả lập màn 1 vùng 1: vài đội kiến (phe mình) đánh 1 đội chuột, không ai gọi thêm quân.
//   node tools/sim-man-1.js
// Lấy số kiến, chuột và khắc chế từ doc/thiet-ke/chi-so-dot-dau.md (như tools/sim-loai.js).
// Mỗi vòng: các đội kiến còn sống lần lượt đánh chuột (chuột đánh trả sau mỗi đòn),
// rồi chuột đánh đội kiến ít máu nhất (đội đó đánh trả). Né cộng dồn (D-019), tối đa 40% (D-050).
// "Kiến đánh trước": kiến áp sát được trong lượt mình. "Chuột đánh trước": chuột bước 4, kiến bước 3,
// nên chuột thường là bên ra đòn trước khi hai bên tiến lại gần nhau.
'use strict';
const fs = require('fs');
const stat = require('./stat-cards.js');
const N = 4000;

const md = fs.readFileSync(stat.SRC, 'utf8').replace(/\r\n/g, '\n').split('\n');
const ki = md.findIndex(l => l.startsWith('| Đánh \\ Bị đánh |'));
const kHead = md[ki].split('|').slice(2, -1).map(s => s.trim());
const KC = {};
for (let i = ki + 2; md[i] && md[i].startsWith('|'); i++) {
  const c = md[i].split('|').slice(1, -1).map(s => s.trim().replace(/\*/g, ''));
  KC[c[0]] = Object.fromEntries(kHead.map((h, j) => [h, c[j + 1] === '–' ? null : Number(c[j + 1])]));
}
const v = (sp, label) => stat.num(stat.parse(sp.v(label)).val);
const U = {};
for (const sp of stat.species()) {
  const phan = sp.v('Sức phản đòn');
  U[sp.name] = {
    name: sp.name, kind: sp.kind, con: v(sp, 'Số cá thể'), mau: v(sp, 'Máu mỗi cá thể'), cong: v(sp, 'Công mỗi cá thể'),
    thu: v(sp, 'Thủ gốc'), ne: v(sp, 'Né gốc'), giam: v(sp, 'Giảm khi né'), phan: /Không/.test(phan) ? 0 : stat.num(phan),
  };
}
const fresh = (u, thuO = 0) => ({ u, hp: u.con * u.mau, ne: u.ne, thuO });
const alive = s => s.hp > 0;
const conCon = s => Math.ceil(s.hp / s.u.mau);
function hit(att, def, mult) {
  const k = KC[att.u.kind][def.u.kind];
  let d = conCon(att) * att.u.cong * k / 100 * (100 - Math.min(60, def.u.thu + def.thuO)) / 100 * mult;
  if (Math.random() * 100 < def.ne) { d *= (100 - def.u.giam) / 100; def.ne = def.u.ne; } else def.ne = Math.min(40, def.ne + def.u.ne);
  def.hp = Math.max(0, def.hp - Math.round(d));
}
const attack = (a, d) => { hit(a, d, 1); if (alive(d)) hit(d, a, d.u.phan / 100); };

function run(nKien, ratFirst, ratThuO, ratCon) {
  let win = 0, lost = 0, rounds = 0, ratHpLeft = 0;
  for (let i = 0; i < N; i++) {
    const ants = Array.from({ length: nKien }, () => fresh(U['Kiến']));
    const rat = fresh(U['Chuột'], ratThuO);
    if (ratCon) rat.hp = ratCon * U['Chuột'].mau;
    let r = 0;
    const ratTurn = () => { const t = ants.filter(alive).sort((a, b) => a.hp - b.hp)[0]; if (t) attack(rat, t); };
    if (ratFirst) ratTurn();
    while (alive(rat) && ants.some(alive) && r < 30) {
      r++;
      for (const a of ants) if (alive(a) && alive(rat)) attack(a, rat);
      if (alive(rat)) ratTurn();
    }
    if (!alive(rat)) { win++; rounds += r; } else ratHpLeft += rat.hp;
    lost += ants.filter(a => !alive(a)).length;
  }
  const w = win / N;
  return `kiến thắng ${String(Math.round(w * 100)).padStart(3)}%  mất trung bình ${(lost / N).toFixed(1)} đội  ` +
    (win ? `thắng sau ${(rounds / win).toFixed(1)} vòng` : '') + (win < N ? `  (khi thua, chuột còn ${Math.round(ratHpLeft / (N - win))} máu)` : '');
}

console.log('Kiến:', JSON.stringify(U['Kiến']));
console.log('Chuột:', JSON.stringify(U['Chuột']));
for (const [lab, thuO, con] of [['Chuột đủ quân, đứng sàn', 0, 0], ['Chuột đủ quân, nấp nhà nhỏ (Thủ +10)', 10, 0], ['Chuột còn 10 con, nấp nhà nhỏ', 10, 10]]) {
  console.log('\n' + lab);
  for (const n of [1, 2, 3]) for (const rf of [false, true]) {
    console.log(`  ${n} đội kiến, ${rf ? 'chuột đánh trước' : 'kiến đánh trước '}: ${run(n, rf, thuO, con)}`);
  }
}
