#!/usr/bin/env node
// Giả lập kiến đấu chuột (I-463). Chạy: node tools/sim-kien-chuot.js
// Luật: sát thương = số con còn x Công mỗi con x khắc chế % x (100 - Thủ) % (I-425);
// số con còn = máu còn chia máu mỗi con, làm tròn lên (D-033); bị đánh thì đánh trả 100% (bộ binh);
// né cộng dồn (D-019): không né được thì tỷ lệ né cộng thêm tỷ lệ gốc, né được thì về gốc, tối đa 40% (D-050);
// né được thì giảm 50% sát thương. Mỗi trận chạy 20000 lần.
'use strict';
const N = 20000;
const K = 1.0; // bộ binh đánh bộ binh 100%

const UNITS = {
  kien: { name: 'Kiến', con: 30, mau: 10, cong: 5, thu: 10, ne: 6, giam: 50, buoc: 3, chiem: 1 },
  chuot: { name: 'Chuột', con: 10, mau: 26, cong: 30, thu: 20, ne: 4, giam: 50, buoc: 4, chiem: 1 },
};

// Thử số khác: node tools/sim-kien-chuot.js chuot.cong=25 kien.thu=0
for (const arg of process.argv.slice(2)) {
  const m = arg.match(/^(kien|chuot)\.(\w+)=([\d.]+)$/);
  if (m) UNITS[m[1]][m[2]] = parseFloat(m[3]);
}

const fresh = u => ({ u, hp: u.con * u.mau, ne: u.ne });
const alive = s => s.hp > 0;
const conCon = s => Math.ceil(s.hp / s.u.mau);
function hit(att, def, rnd) {
  let d = conCon(att) * att.u.cong * K * (100 - def.u.thu) / 100;
  if (rnd) {
    if (Math.random() * 100 < def.ne) { d *= (100 - def.u.giam) / 100; def.ne = def.u.ne; }
    else def.ne = Math.min(40, def.ne + def.u.ne);
  }
  def.hp = Math.max(0, def.hp - Math.round(d));
}
// Một lượt đánh: att đánh, def còn sống thì đánh trả
function attack(att, def, rnd) { hit(att, def, rnd); if (alive(def)) hit(def, att, rnd); }

// 1 đấu 1, hai bên thay phiên ra đòn tới khi một bên chết
function duel(first, second, rnd) {
  const a = fresh(UNITS[first]), b = fresh(UNITS[second]);
  let turns = 0;
  while (alive(a) && alive(b) && turns < 50) {
    attack(a, b, rnd); turns++;
    if (alive(a) && alive(b)) { attack(b, a, rnd); turns++; }
  }
  return { winner: alive(a) ? first : alive(b) ? second : 'hoà', turns, a, b };
}

// Một chuột lần lượt gặp nhiều đội kiến đầy quân (không hồi máu); kienFirst: mỗi đội kiến mới tới thì ra đòn trước
function gauntlet(kienFirst, rnd) {
  const c = fresh(UNITS.chuot);
  let killed = 0;
  while (alive(c) && killed < 10) {
    const k = fresh(UNITS.kien);
    let t = 0;
    let kTurn = kienFirst;
    while (alive(c) && alive(k)) { if (kTurn) attack(k, c, rnd); else attack(c, k, rnd); kTurn = !kTurn; t++; }
    if (!alive(k)) killed++;
  }
  return killed;
}

// Nhiều đội kiến đầy quân cùng đánh một chuột đầy máu trong một lượt
function gang(n, rnd) {
  const c = fresh(UNITS.chuot);
  const ks = Array.from({ length: n }, () => fresh(UNITS.kien));
  for (const k of ks) if (alive(c)) attack(k, c, rnd);
  return { chuotHp: c.hp, kienHp: ks.map(k => k.hp) };
}

const pct = x => (x * 100).toFixed(0) + '%';
const avg = a => a.reduce((s, x) => s + x, 0) / a.length;

console.log('Số dùng:');
for (const u of Object.values(UNITS)) console.log(`  ${u.name}: ${u.con} con x ${u.mau} máu = ${u.con * u.mau}, Công ${u.cong}/con (sức đánh ${u.con * u.cong}), Thủ ${u.thu}, né ${u.ne}%, bước ${u.buoc}`);

console.log('\n1. Một đòn đầu, không tính né:');
for (const [x, y] of [['kien', 'chuot'], ['chuot', 'kien']]) {
  const a = fresh(UNITS[x]), b = fresh(UNITS[y]);
  hit(a, b, false); const hp1 = b.hp; hit(b, a, false);
  console.log(`  ${UNITS[x].name} đánh ${UNITS[y].name}: ${UNITS[y].name} còn ${hp1}/${UNITS[y].con * UNITS[y].mau} máu (${conCon(b)} con), đánh trả làm ${UNITS[x].name} còn ${a.hp} máu (${conCon(a)} con)`);
}

console.log('\n2. Đấu tay đôi tới chết (có né, ' + N + ' lần):');
for (const [x, y] of [['kien', 'chuot'], ['chuot', 'kien']]) {
  const r = Array.from({ length: N }, () => duel(x, y, true));
  const w = r.filter(o => o.winner === x).length / N;
  const d0 = duel(x, y, false);
  const hpLeft = r.filter(o => o.winner === 'chuot').map(o => (x === 'chuot' ? o.a : o.b).hp);
  console.log(`  ${UNITS[x].name} đánh trước: ${UNITS[x].name} thắng ${pct(w)}, ${UNITS[y].name} thắng ${pct(1 - w)}; số lượt đánh trung bình ${avg(r.map(o => o.turns)).toFixed(1)}. Không né thì ${UNITS[d0.winner] ? UNITS[d0.winner].name : 'hoà'} thắng sau ${d0.turns} lượt đánh` +
    (hpLeft.length ? `; khi chuột thắng, chuột còn trung bình ${avg(hpLeft).toFixed(0)} máu` : ''));
}

console.log('\n3. Một chuột gặp lần lượt các đội kiến đầy quân, không hồi máu (' + N + ' lần):');
for (const kf of [true, false]) {
  const r = Array.from({ length: N }, () => gauntlet(kf, true));
  const dist = [0, 1, 2, 3, 4].map(n => pct(r.filter(x => x === n).length / N));
  console.log(`  ${kf ? 'Kiến' : 'Chuột'} ra đòn trước mỗi trận: chuột hạ trung bình ${avg(r).toFixed(2)} đội kiến (0: ${dist[0]}, 1: ${dist[1]}, 2: ${dist[2]}, 3: ${dist[3]}, 4+: ${pct(r.filter(x => x >= 4).length / N)}); không né: ${gauntlet(kf, false)}`);
}

console.log('\n4. Nhiều đội kiến đầy quân cùng đánh một chuột đầy máu trong một lượt (không né):');
for (const n of [1, 2, 3]) {
  const g = gang(n, false);
  console.log(`  ${n} đội kiến: chuột còn ${g.chuotHp} máu (${Math.ceil(g.chuotHp / UNITS.chuot.mau)} con); kiến còn ${g.kienHp.join(', ')} máu`);
}
const g3 = Array.from({ length: N }, () => gang(3, true));
console.log(`  3 đội kiến, có né: chuột chết ${pct(g3.filter(g => g.chuotHp === 0).length / N)} số lần`);

console.log('\n5. Chiếm nhà khi đủ quân (mỗi lượt trừ máu nhà = số con x hệ số chiếm):');
for (const [n, hp] of [['nhỏ', 45], ['to', 60], ['lớn', 90]]) {
  console.log(`  Nhà ${n} ${hp} máu: kiến ${Math.ceil(hp / (UNITS.kien.con * UNITS.kien.chiem))} lượt, chuột ${Math.ceil(hp / (UNITS.chuot.con * UNITS.chuot.chiem))} lượt`);
}
