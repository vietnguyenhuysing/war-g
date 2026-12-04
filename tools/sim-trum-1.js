#!/usr/bin/env node
// Giả lập trùm vùng 1 (gấu mèo đầu đàn) đứng yên trong ổ (nhà lớn), không rời ổ.
//   node tools/sim-trum-1.js
// Lấy số các loài và khắc chế từ doc/thiet-ke/chi-so-dot-dau.md (như tools/sim-loai.js).
// Mỗi vòng: các đơn vị phe mình đứng sát ổ lần lượt đánh trùm (trùm đánh trả nếu với tới);
// rồi tới lượt địch: trùm hồi máu (nếu bật), đánh đơn vị mặt đất đứng sát mà nó gây đau nhất, đơn vị đó đánh trả.
// Trùm là xe tăng nên không bắn được quân bay (I-429). Ổ là nhà lớn: Thủ +30 cho trùm, xe tăng xuyên 20 (I-436).
// Né cộng dồn (D-019), tối đa 40% (D-050). Phe mình không rút lui, không hồi máu.
// Phần 2: chỉ dùng vẹt nhỏ, trùm có hoặc không có súng máy bắn quân bay (I-507). Phần 3: đội hình trộn khi trùm có súng máy.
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
const v = (sp, l) => stat.num(stat.parse(sp.v(l)).val);
const U = {};
for (const sp of stat.species()) {
  const phan = sp.v('Sức phản đòn');
  U[sp.name] = {
    name: sp.name, kind: sp.kind, con: v(sp, 'Số cá thể'), mau: v(sp, 'Máu mỗi cá thể'), cong: v(sp, 'Công mỗi cá thể'),
    thu: v(sp, 'Thủ gốc'), ne: v(sp, 'Né gốc'), giam: v(sp, 'Giảm khi né'), phan: /Không/.test(phan) ? 0 : stat.num(phan),
    xuyen: v(sp, 'Xuyên che chắn'), bay: /Không \(bay\)/.test(sp.v('Nhận Thủ từ ô')),
  };
}
const bossOf = mau => ({ ...U['Gấu mèo'], name: 'Đầu đàn', con: 3, mau, cong: 60 });

const fresh = (u, o = 0) => ({ u, hp: u.con * u.mau, max: u.con * u.mau, ne: u.ne, o });
const alive = s => s.hp > 0;
const conCon = s => Math.ceil(s.hp / s.u.mau);
let AA = null; // khắc chế súng máy của trùm lên trực thăng, dùng ở phần 3
const kc = (a, d) => (a.u.name === "Đầu đàn" && d.u.kind === "Trực thăng" ? AA : KC[a.u.kind] && KC[a.u.kind][d.u.kind]);
function hit(att, def, mult) {
  const k = kc(att, def);
  if (!k || !att.u.cong) return 0;
  const thu = Math.min(60, def.u.thu + Math.max(0, def.o - att.u.xuyen));
  let d = conCon(att) * att.u.cong * k / 100 * (100 - thu) / 100 * mult;
  if (Math.random() * 100 < def.ne) { d *= (100 - def.u.giam) / 100; def.ne = def.u.ne; } else def.ne = Math.min(40, def.ne + def.u.ne);
  d = Math.round(d); def.hp = Math.max(0, def.hp - d); return d;
}
const attack = (a, d) => { hit(a, d, 1); if (alive(d)) hit(d, a, d.u.phan / 100); };

function run(team, bossMau, healTenths) {
  let win = 0, rounds = 0, lost = 0;
  for (let i = 0; i < N; i++) {
    const boss = fresh(bossOf(bossMau), 30);
    const mine = team.map(n => fresh(U[n]));
    let r = 0;
    while (alive(boss) && mine.some(alive) && r < 20) {
      r++;
      for (const m of mine) if (alive(m) && alive(boss)) attack(m, boss);
      if (!alive(boss)) break;
      boss.hp = Math.min(boss.max, boss.hp + Math.round(boss.max * healTenths / 10));
      const tgt = mine.filter(m => alive(m) && kc(boss, m)).map(m => {
        const thu = Math.min(60, m.u.thu);
        return [m, conCon(boss) * boss.u.cong * kc(boss, m) / 100 * (100 - thu) / 100];
      }).sort((a, b) => b[1] - a[1])[0];
      if (tgt) attack(boss, tgt[0]);
    }
    if (!alive(boss)) { win++; rounds += r; }
    lost += mine.filter(m => !alive(m)).length;
  }
  return `hạ được ${String(Math.round(win / N * 100)).padStart(3)}%` + (win ? `, sau ${(rounds / win).toFixed(1)} vòng` : '') + `, mất trung bình ${(lost / N).toFixed(1)} đơn vị`;
}

console.log('Một đòn vào trùm trong ổ (đủ quân, không né):');
for (const n of ['Kiến', 'Chó', 'Mèo', 'Vẹt nhỏ']) {
  const a = fresh(U[n]), b = fresh(bossOf(200), 30);
  console.log(`  ${n.padEnd(8)} gây ${hit(a, b, 1)} máu`);
}
// ---------- Phần 2: chỉ dùng vẹt nhỏ, trùm có hoặc không có súng máy bắn quân bay ----------
// aa: khắc chế của súng máy trùm lên trực thăng (null là không bắn được quân bay).
// adj: số ô sát ổ đứng được (ổ ở giữa bản đồ: 4; ổ sát mép trên: 3), tức số đơn vị đánh trùm được mỗi lượt.
function runVet(nVet, aa, adj, mau = 250) {
  const n = Math.min(nVet, adj);
  const killBy = Array(9).fill(0); let lost = 0;
  for (let i = 0; i < N; i++) {
    const boss = fresh(bossOf(mau), 30);
    const kcBoss = d => (d.u.kind === 'Trực thăng' ? aa : KC[boss.u.kind][d.u.kind]);
    const vets = Array.from({ length: n }, () => fresh(U['Vẹt nhỏ']));
    const bossHit = (def, mult) => {
      const k = kcBoss(def); if (!k) return;
      let d = conCon(boss) * boss.u.cong * k / 100 * (100 - Math.min(60, def.u.thu)) / 100 * mult;
      if (Math.random() * 100 < def.ne) { d *= (100 - def.u.giam) / 100; def.ne = def.u.ne; } else def.ne = Math.min(40, def.ne + def.u.ne);
      def.hp = Math.max(0, def.hp - Math.round(d));
    };
    let r = 0;
    while (alive(boss) && vets.some(alive) && r < 8) {
      r++;
      for (const v of vets) if (alive(v) && alive(boss)) { hit(v, boss, 1); if (alive(boss)) bossHit(v, boss.u.phan / 100); }
      if (!alive(boss)) { killBy[r]++; break; }
      const t = vets.filter(alive).sort((a, b) => a.hp - b.hp)[0];
      if (t && aa) { bossHit(t, 1); if (alive(t)) hit(t, boss, t.u.phan / 100); if (!alive(boss)) { killBy[r]++; break; } }
    }
    lost += vets.filter(v => !alive(v)).length;
  }
  let acc = 0; const by = [];
  for (let t = 1; t <= 4; t++) { acc += killBy[t]; by.push(`${t} lượt ${String(Math.round(acc / N * 100)).padStart(3)}%`); }
  return by.join(', ') + `; mất trung bình ${(lost / N).toFixed(1)} vẹt`;
}
console.log('\nChỉ dùng vẹt nhỏ đánh trùm 750 máu trong ổ (cột: hạ được trùm trong vòng mấy lượt, cộng dồn):');
for (const [lab, aa] of [['Trùm không bắn được quân bay (như hiện tại)', null], ['Súng máy bắn quân bay, khắc chế 30% (như bộ binh)', 30], ['Súng máy, khắc chế 50%', 50], ['Súng máy, khắc chế 80% (như xe jeep)', 80]]) {
  console.log('  ' + lab + ':');
  for (const n of [1, 2, 3, 4]) console.log(`    ${n} vẹt nhỏ: ${runVet(n, aa, 4)}`);
}

const teams = [['Mèo', 'Vẹt nhỏ'], ['Mèo', 'Vẹt nhỏ', 'Vẹt nhỏ'], ['Mèo', 'Mèo', 'Vẹt nhỏ', 'Vẹt nhỏ'], ['Kiến', 'Chó', 'Mèo', 'Vẹt nhỏ']];
for (const [mau, heal] of [[200, 0], [200, 2], [250, 0], [250, 2]]) {
  console.log(`\nTrùm 3 x ${mau} = ${3 * mau} máu, ${heal ? 'hồi ' + heal + ' phần mười máu mỗi lượt trong ổ' : 'không hồi máu'}:`);
  for (const t of teams) console.log(`  ${t.join(' + ').padEnd(32)} ${run(t, mau, heal)}`);
}

console.log('\nTrùm 750 máu, không hồi máu, có súng máy bắn quân bay khắc chế 50%:');
AA = 50;
for (const t of teams) console.log(`  ${t.join(' + ').padEnd(32)} ${run(t, 250, 0)}`);
AA = null;
