#!/usr/bin/env node
// Sinh doc/html/units.html (bản xem bằng trình duyệt của doc/thiet-ke/units.md).
//
//   node tools/gen-units-html.js
//
// Lưu ý: nội dung phần 1 đến 12 của units.html được viết ngay trong file này, không đọc từ units.md.
// Sửa phần 1 đến 12 của units.md thì sửa luôn chỗ tương ứng ở đây rồi chạy lại.
// Phần 13 (con vật theo vùng) lấy từ units-fauna.js, chung nguồn với units.md.
// Đừng sửa tay units.html. Chỉ cần Node. Liên quan: I-392.
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, '..', 'doc', 'html', 'units.html');
const faunaSection = require('./units-fauna-section.js');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fmt = n => Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0+$/, '').replace('.', ',');

// ---------- Dữ liệu ----------
const ARMORS = [
  { key: 'khong', name: 'Không giáp' },
  { key: 'nhe', name: 'Giáp nhẹ' },
  { key: 'nang', name: 'Giáp nặng' },
  { key: 'bay', name: 'Trên không' },
];
const WEAPONS = [
  { key: 'sungtruong', name: 'Súng trường', real: 'Súng trường bộ binh', look: 'Súng đồ chơi', who: 'Bộ binh súng', range: '1', dmg: [110, 30, 5, null] },
  { key: 'sungmay', name: 'Súng máy', real: 'Súng máy', look: 'Súng bắn nước liên thanh', who: 'Bộ binh súng máy, xe trinh sát', range: '1', dmg: [150, 50, 10, 30] },
  { key: 'bazooka', name: 'Bazooka', real: 'Súng chống tăng, tên lửa chống tăng vác vai', look: 'Ống bazooka bằng ống nước', who: 'Bộ binh chống giáp', range: '1', dmg: [60, 160, 150, null] },
  { key: 'tenlua', name: 'Tên lửa vác vai', real: 'Tên lửa phòng không vác vai', look: 'Pháo hoa cầm tay (I-348)', who: 'Bộ binh phòng không', range: '1', dmg: [null, null, null, 90] },
  { key: 'sungcoi', name: 'Súng cối', real: 'Súng cối, bắn vòng cầu', look: 'Ống nhựa bắn hạt đậu (I-348)', who: 'Bộ binh súng cối', range: '2', dmg: [120, 60, 20, null] },
  { key: 'phaoxetang', name: 'Pháo xe tăng', real: 'Pháo xe tăng', look: 'Pháo trên robot hút bụi', who: 'Xe tăng', range: '1', dmg: [150, 170, 110, null] },
  { key: 'phaopk', name: 'Pháo phòng không', real: 'Pháo và tên lửa phòng không trên xe', look: 'Giàn pháo hoa trên xe đẩy (I-378)', who: 'Xe phòng không', range: '1', dmg: [160, 70, 20, 240] },
  { key: 'maybanda', name: 'Máy bắn đá', real: 'Pháo binh', look: 'Máy bắn đá làm từ cái muỗng và dây thun (I-378)', who: 'Pháo binh', range: '2 đến 3', dmg: [150, 130, 90, null] },
  { key: 'bom', name: 'Bom', real: 'Bom và tên lửa của máy bay cường kích', look: 'Thả bóng nước, thả trứng', who: 'Máy bay', range: '1', dmg: [120, 150, 140, null] },
];
const W = Object.fromEntries(WEAPONS.map(w => [w.key, w]));
const MOVES = { chan: 'Chân', banh: 'Bánh', xich: 'Xích', bay: 'Bay' };

const G = {
  inf: { c: 'var(--c-gameplay)' },
  arm: { c: 'var(--c-armor)' },
  air: { c: 'var(--c-art)' },
};
const UNITS = [
  { key: 'bbsung', name: 'Bộ binh súng', short: 'BB súng', g: 'inf', kicker: 'Bộ binh · chiếm nhà', animal: 'Kiến cầm súng', role: 'Rẻ, đông con, chiếm nhà nhanh nhất', when: 'Prototype',
    count: 30, hpPer: 10, armor: 'khong', weapon: 'sungtruong', range: 1, rangeText: '1', steps: 3, move: 'chan', food: 1, fuel: 0, capture: true, dodge: 2, reduce: 50,
    trait: 'Chiếm nhà nhanh nhất vì đông con nhất', strong: 'Bộ binh chống giáp: đánh mất 37%, chỉ bị phản 13%', weak: 'Mọi loại xe, máy bay', tags: ['I-334', 'I-338'] },
  { key: 'bbcg', name: 'Bộ binh chống giáp', short: 'BB chống giáp', g: 'inf', kicker: 'Bộ binh · chiếm nhà', animal: 'Chó vác bazooka', role: 'Chậm, chiếm nhà, săn xe', when: 'Prototype',
    count: 15, hpPer: 20, armor: 'khong', weapon: 'bazooka', range: 1, rangeText: '1', steps: 2, move: 'chan', food: 2, fuel: 0, capture: true, dodge: 1, reduce: 50,
    trait: 'Chiếm nhà. Chậm', strong: 'Mọi loại xe: 42% đến 67%', weak: 'Bộ binh súng, súng máy, máy bay', tags: ['I-334', 'I-338'] },
  { key: 'xetang', name: 'Xe tăng', short: 'Xe tăng', g: 'arm', kicker: 'Giáp binh · tốn xăng', animal: 'Mèo lái xe tăng, mèo ngồi robot hút bụi', role: 'Trâu, mạnh với bộ binh và xe nhẹ', when: 'Prototype',
    count: 3, hpPer: 120, armor: 'nang', weapon: 'phaoxetang', range: 1, rangeText: '1', steps: 4, move: 'xich', food: 5, fuel: 2, capture: false, dodge: 1, reduce: 30,
    trait: 'Giáp nặng: súng trường gần như không làm gì được', strong: 'Bộ binh súng (50%, gần như không bị phản), xe nhẹ (63% đến 71%)', weak: 'Bộ binh chống giáp, máy bay', tags: ['I-334', 'I-338'] },
  { key: 'maybay', name: 'Máy bay', short: 'Máy bay', g: 'air', kicker: 'Không binh · tốn xăng', animal: 'Bồ câu lái máy bay', role: 'Đánh xe từ trên cao, không bị phản đòn', when: 'Prototype',
    count: 3, hpPer: 100, armor: 'bay', weapon: 'bom', range: 1, rangeText: '1', steps: 6, move: 'bay', food: 6, fuel: 3, capture: false, dodge: 5, reduce: 60,
    trait: 'Bay qua mọi ô trừ gầm tủ và lỗ tường. Không được che chắn của địa hình (I-352). Không đánh được quân bay khác', strong: 'Mọi xe, không bị phản đòn', weak: 'Xe phòng không (80%), bộ binh phòng không', tags: ['I-334', 'I-338'] },
  { key: 'xepk', name: 'Xe phòng không', short: 'Xe phòng không', g: 'arm', kicker: 'Giáp binh · phòng không · tốn xăng', animal: 'Nhím ngồi xe bắn gai (I-359)', role: 'Chuyên bắn máy bay, bắn bộ binh cũng tốt', when: 'Sau prototype',
    count: 3, hpPer: 90, armor: 'nhe', weapon: 'phaopk', range: 1, rangeText: '1', steps: 4, move: 'xich', food: 4, fuel: 1, capture: false, dodge: 2, reduce: 40,
    trait: 'Bắn máy bay mạnh nhất game', strong: 'Máy bay (80%), bộ binh (53%)', weak: 'Xe tăng, bộ binh chống giáp, pháo binh', tags: ['I-334', 'I-359'] },
  { key: 'trinhsat', name: 'Xe trinh sát', short: 'Xe trinh sát', g: 'arm', kicker: 'Giáp binh · tốn xăng', animal: 'Mèo lái moto', role: 'Nhanh nhất mặt đất, né cao, dọn bộ binh', when: 'Sau prototype',
    count: 4, hpPer: 60, armor: 'nhe', weapon: 'sungmay', range: 1, rangeText: '1', steps: 6, move: 'banh', food: 3, fuel: 1, capture: false, dodge: 10, reduce: 50,
    trait: 'Nhanh nhất mặt đất, né cao nhất', strong: 'Bộ binh (50%), và nhanh nên chặn đường, đuổi pháo', weak: 'Xe tăng, bộ binh chống giáp, máy bay', tags: ['I-334'] },
  { key: 'phaobinh', name: 'Pháo binh', short: 'Pháo binh', g: 'arm', kicker: 'Pháo binh · bắn xa · tốn xăng', animal: 'Sóc ngồi máy bắn đá bắn hạt dẻ (I-341)', role: 'Bắn xa 2 đến 3 ô, giáp mỏng', when: 'Sau prototype',
    count: 3, hpPer: 80, armor: 'nhe', weapon: 'maybanda', range: 3, minRange: 2, rangeText: '2 đến 3', steps: 3, move: 'xich', food: 4, fuel: 1, capture: false, dodge: 1, reduce: 40,
    trait: 'Bắn xa: không phản đòn, không bị phản đòn. Không vừa đi vừa bắn trong một lượt (I-354). Không đánh được quân đứng sát', strong: 'Mọi quân mặt đất từ xa, không bị phản', weak: 'Bất cứ thứ gì áp sát được: xe trinh sát, xe tăng, máy bay', tags: ['I-341', 'I-354'] },
  { key: 'bbsm', name: 'Bộ binh súng máy', short: 'BB súng máy', g: 'inf', kicker: 'Bộ binh · chiếm nhà', animal: 'Bọ hung ôm súng máy (I-359)', role: 'Ít con hơn, đánh bộ binh mạnh hơn, chậm', when: 'Các vùng sau',
    count: 20, hpPer: 15, armor: 'khong', weapon: 'sungmay', range: 1, rangeText: '1', steps: 2, move: 'chan', food: 2, fuel: 0, capture: true, dodge: 1, reduce: 50,
    trait: 'Chiếm nhà. Bắn được máy bay ở mức yếu', strong: 'Bộ binh (50%)', weak: 'Mọi loại xe, máy bay', tags: ['I-345', 'I-359'] },
  { key: 'bbpk', name: 'Bộ binh phòng không', short: 'BB phòng không', g: 'inf', kicker: 'Bộ binh · chiếm nhà', animal: 'Ếch vác pháo hoa cầm tay (I-348, I-359)', role: 'Chỉ bắn được quân bay, ở mức yếu', when: 'Các vùng sau',
    count: 15, hpPer: 20, armor: 'khong', weapon: 'tenlua', range: 1, rangeText: '1', steps: 3, move: 'chan', food: 2, fuel: 0, capture: true, dodge: 2, reduce: 50,
    trait: 'Chiếm nhà. Chỉ bắn được quân bay', strong: 'Máy bay, ở mức yếu (30%)', weak: 'Mọi quân mặt đất, vì không bắn được ai', tags: ['I-345', 'I-346', 'I-359'] },
  { key: 'bbcoi', name: 'Bộ binh súng cối', short: 'BB súng cối', g: 'inf', kicker: 'Bộ binh · bắn xa · chiếm nhà', animal: 'Hamster với ống nhựa bắn hạt đậu (I-348, I-359)', role: 'Bắn vòng cầu tầm 2 vào bộ binh', when: 'Các vùng sau',
    count: 15, hpPer: 20, armor: 'khong', weapon: 'sungcoi', range: 2, minRange: 2, rangeText: '2', steps: 2, move: 'chan', food: 2, fuel: 0, capture: true, dodge: 2, reduce: 50,
    trait: 'Chiếm nhà. Bắn xa tầm 2, luật như pháo binh nhưng yếu hơn', strong: 'Bộ binh từ xa (40%)', weak: 'Xe trinh sát, máy bay', tags: ['I-345', 'I-359'] },
].map(u => ({ ...u, hp: u.count * u.hpPer, word: u.g === 'inf' ? 'con' : 'chiếc' }));
const U = Object.fromEntries(UNITS.map(u => [u.key, u]));
const armorIdx = k => ARMORS.findIndex(a => a.key === k);
const armorName = k => ARMORS[armorIdx(k)].name;

const base = (atk, tgt) => W[atk.weapon].dmg[armorIdx(tgt.armor)];
const dmg = (atk, tgt, frac = 1, cover = 0) => {
  const b = base(atk, tgt);
  if (b == null) return null;
  return Math.round(b * frac * (1 - 0.1 * (tgt.move === 'bay' ? 0 : cover)));
};
const exchange = (a, t) => {
  const d = dmg(a, t);
  if (d == null) return null;
  const tLeft = Math.max(0, t.hp - d);
  const tCnt = Math.ceil(tLeft / t.hpPer);
  let back = 0;
  if (a.range === 1 && t.range === 1 && tCnt > 0) back = dmg(t, a, tCnt / t.count) ?? 0;
  const aLeft = Math.max(0, a.hp - back);
  return { d, back, aLeft, aCnt: Math.ceil(aLeft / a.hpPer), tLeft, tCnt };
};

// Kiểm tra vài số đã ghi trong units.md
const check = (got, want, what) => { if (got !== want) { throw new Error(`${what}: ${got} != ${want}`); } };
check(exchange(U.xetang, U.bbsung).tLeft, 150, 'xe tăng đánh kiến');
check(exchange(U.bbcg, U.xetang).back, 100, 'phản đòn xe tăng');
check(exchange(U.bbcg, U.bbsung).back, 88, 'phản đòn kiến');
check(Math.round(100 * dmg(U.xepk, U.maybay) / U.maybay.hp), 80, 'phòng không bắn máy bay');
check(dmg(U.xetang, U.bbsung, 1, 1), 135, 'ví dụ 1');

const level = v => (v == null || v < 15) ? 'none' : (v <= 100 ? 'weak' : 'strong');
const LEVEL_NAME = { none: 'không làm được', weak: 'yếu', strong: 'mạnh' };
const bin = p => p == null ? 0 : p < 15 ? 1 : p < 30 ? 2 : p < 45 ? 3 : p < 60 ? 4 : 5;

// ---------- Các mảnh HTML ----------
const tags = list => `<div class="tags">${list.map(t => `<span class="tag">${t}</span>`).join('')}</div>`;

const unitCard = u => {
  const price = u.fuel ? `${u.food} lương thực, ${u.fuel} xăng` : `${u.food} lương thực`;
  return `        <li class="unit" style="--c: ${G[u.g].c}">
          <div class="unit-top"><span class="k">${esc(u.kicker)}</span><span class="when">${esc(u.when)}</span></div>
          <h4>${esc(u.name)}</h4>
          <p class="animal">${esc(u.animal)}</p>
          <p class="role">${esc(u.role)}</p>
          <dl>
            <dt>Đội</dt><dd>${u.count} ${u.word} × ${u.hpPer} máu = ${u.hp}</dd>
            <dt>Giáp</dt><dd>${armorName(u.armor)}</dd>
            <dt>Vũ khí</dt><dd>${W[u.weapon].name}, tầm ${u.rangeText}</dd>
            <dt>Đi</dt><dd>${u.steps} bước, kiểu ${MOVES[u.move].toLowerCase()}</dd>
            <dt>Giá</dt><dd>${price}</dd>
            <dt>Né</dt><dd>gốc ${u.dodge}%, né được thì giảm ${u.reduce}%</dd>
            <dt>Chiếm nhà</dt><dd>${u.capture ? 'Có' : 'Không'}</dd>
          </dl>
          <p class="trait">${esc(u.trait)}</p>
          <p class="vs"><b>Mạnh với:</b> ${esc(u.strong)}</p>
          <p class="vs"><b>Sợ:</b> ${esc(u.weak)}</p>
          ${tags(u.tags)}
        </li>`;
};

const weaponInfoRows = WEAPONS.map(w => `            <tr><th scope="row">${w.name}</th><td>${esc(w.real)}</td><td>${esc(w.look)}</td><td>${esc(w.who)}</td><td class="num">${w.range}</td></tr>`).join('\n');

const dmgRows = WEAPONS.map(w => `            <tr><th scope="row">${w.name}</th>${w.dmg.map((v, i) => {
  const lv = level(v);
  const tip = `${w.name} vào ${ARMORS[i].name.toLowerCase()}: ${v == null ? 'không đánh tới' : v + ' máu'}, mức ${LEVEL_NAME[lv]}`;
  return `<td class="cell lv-${lv}" title="${esc(tip)}">${v == null ? '–' : v}</td>`;
}).join('')}</tr>`).join('\n');

const statRows = UNITS.map(u => `            <tr><th scope="row">${u.name}</th><td class="num">${u.count}</td><td class="num">${u.hpPer}</td><td class="num">${u.hp}</td><td>${armorName(u.armor)}</td><td>${W[u.weapon].name}</td><td class="num">${u.rangeText}</td><td class="num">${u.steps}</td><td>${MOVES[u.move]}</td><td class="num">${u.food}</td><td class="num">${u.fuel}</td><td>${u.capture ? 'Có' : 'Không'}</td><td class="num">${u.dodge}%</td><td class="num">${u.reduce}%</td></tr>`).join('\n');

const P4 = ['bbsung', 'bbcg', 'xetang', 'maybay'];
const exRows = [];
for (const a of P4) for (const t of P4) {
  const r = exchange(U[a], U[t]);
  if (!r) continue;
  exRows.push(`            <tr><th scope="row">${U[a].name}</th><td>${U[t].name}</td><td class="num">${r.d}</td><td class="num">${r.back}</td><td class="num">${r.aLeft} (${r.aCnt} ${U[a].word})</td><td class="num">${r.tLeft} (${r.tCnt} ${U[t].word})</td></tr>`);
}

const pctHead = UNITS.map(u => `<th scope="col" class="ctr">${u.short}</th>`).join('');
const pctRows = UNITS.map(a => `            <tr><th scope="row">${a.short}</th>${UNITS.map(t => {
  const d = dmg(a, t);
  const p = d == null ? null : Math.round(100 * d / t.hp);
  const tip = d == null ? `${a.name} không đánh tới ${t.name.toLowerCase()}` : `${a.name} đánh ${t.name.toLowerCase()}: mất ${d} máu trên ${t.hp}, tức ${p}%`;
  return `<td class="cell h${bin(p)}" title="${esc(tip)}">${p == null ? '–' : p + '%'}</td>`;
}).join('')}</tr>`).join('\n');

const TERRAIN = [
  { name: 'Sàn', cost: [1, 1, 1, 1], cover: '0' },
  { name: 'Thảm', cost: [1, 2, 1, 1], cover: '1' },
  { name: 'Gầm tủ, gầm ghế', cost: [2, null, null, 'bay qua (1), không đáp'], cover: '2' },
  { name: 'Đồ đạc (bàn, tủ)', cost: [2, null, null, 1], cover: '2' },
  { name: 'Nhà (cứ điểm)', cost: [1, 1, 1, 1], cover: 'Theo bảng nhà, 1 đến 4' },
  { name: 'Lỗ tường', cost: [1, null, null, null], cover: '0' },
  { name: 'Nước (vũng nước, chậu, bồn tắm)', cost: [2, null, null, 1], cover: '0' },
];
const moveRows = TERRAIN.map(t => `            <tr><th scope="row">${t.name}</th>${t.cost.map(c => c == null ? '<td class="num blocked" title="Không vào được">–</td>' : `<td class="num">${c}</td>`).join('')}<td>${t.cover}</td></tr>`).join('\n');

const ANIMALS = [
  { name: 'Mặc định', steps: 3, cost: [1, 1, 2, 3, 3], good: '–', bad: '–', base: true },
  { name: 'Kiến', steps: 3, cost: [1, 1, 1, 2, null], good: 'Chui gầm, leo đồ đạc dễ', bad: 'Không xuống nước' },
  { name: 'Rùa', steps: 4, cost: [2, 2, 2, null, 1], good: 'Bơi: 4 ô dưới nước', bad: 'Chậm trên cạn, không leo' },
  { name: 'Chó', steps: 4, cost: [1, 1, 3, null, 2], good: 'Chạy: 4 ô trên sàn', bad: 'Không leo, chui gầm khó' },
  { name: 'Mèo (không dùng, D-037)', steps: 3, cost: [1, 1, 2, 1, null], good: 'Leo: đồ đạc như sàn', bad: 'Không xuống nước', unused: true },
  { name: 'Gián (phe địch)', steps: 3, cost: [1, 1, 1, 2, 3], good: 'Đứng ở lỗ tường thì sang lỗ tường khác tốn 1 bước (I-141)', bad: 'Chỉ phe địch có' },
];
const animalRows = ANIMALS.map(a => `            <tr${a.base ? ' class="base"' : a.unused ? ' class="unused"' : ''}><th scope="row">${a.name}</th><td class="num">${a.steps}</td>${a.cost.map(c => c == null ? '<td class="num blocked" title="Không vào được">–</td>' : `<td class="num">${c}</td>`).join('')}<td>${esc(a.good)}</td><td>${esc(a.bad)}</td></tr>`).join('\n');

// Dải ô cho ví dụ con rùa
const strip = (label, tiles, result) => {
  const cells = tiles.map(t => {
    if (t.start) return `<li class="tile ${t.kind} start" aria-label="Rùa đứng ở ô ${t.kind === 'water' ? 'nước' : 'cạn'}">Rùa</li>`;
    return `<li class="tile ${t.kind}${t.reach ? ' reach' : ''}" aria-label="Ô ${t.kind === 'water' ? 'nước' : 'cạn'}, tốn ${t.cost} bước${t.reach ? ', tới được' : ', hết bước'}"><span>${t.kind === 'water' ? 'nước' : 'cạn'}</span><b>${t.cost}</b></li>`;
  }).join('');
  return `        <div class="strip">
          <p class="strip-label">${label}</p>
          <ol class="tiles">${cells}</ol>
          <p class="strip-result">${result}</p>
        </div>`;
};
const L = (cost, reach) => ({ kind: 'land', cost, reach });
const Wt = (cost, reach) => ({ kind: 'water', cost, reach });
const strips = [
  strip('Toàn trên cạn', [{ start: true, kind: 'land' }, L(2, true), L(2, true), L(2, false)], '2 + 2 = 4 bước · đi được <b>2 ô</b>'),
  strip('Toàn dưới nước', [{ start: true, kind: 'water' }, Wt(1, true), Wt(1, true), Wt(1, true), Wt(1, true), Wt(1, false)], '1 + 1 + 1 + 1 = 4 bước · đi được <b>4 ô</b>'),
  strip('1 ô cạn rồi xuống nước', [{ start: true, kind: 'land' }, L(2, true), Wt(1, true), Wt(1, true), Wt(1, false)], '2 + 1 + 1 = 4 bước · đi được <b>3 ô</b>'),
].join('\n');

// Dữ liệu cho phần "Thử một đòn"
const calcData = {
  armors: ARMORS.map(a => a.name),
  weapons: Object.fromEntries(WEAPONS.map(w => [w.key, { name: w.name, dmg: w.dmg }])),
  units: UNITS.map(u => ({ key: u.key, name: u.name, count: u.count, hpPer: u.hpPer, armor: armorIdx(u.armor), weapon: u.weapon, range: u.range, move: u.move, reduce: u.reduce, word: u.word })),
  terrain: [
    { name: 'Sàn', cover: 0, cell: 'san' },
    { name: 'Thảm', cover: 1, cell: 'tham' },
    { name: 'Gầm tủ, gầm ghế', cover: 2, cell: 'gam' },
    { name: 'Đồ đạc', cover: 2, cell: 'dodac' },
    { name: 'Nước', cover: 0, cell: 'nuoc' },
    { name: 'Nhà thường nhỏ', cover: 1, cell: 'nha' },
    { name: 'Nhà thường to', cover: 2, cell: 'nha' },
    { name: 'Nhà lớn', cover: 3, cell: 'nha' },
    { name: 'Nhà cứu thương', cover: 1, cell: 'nha' },
    { name: 'Nhà phòng thủ', cover: 4, cell: 'nha' },
  ],
  // bước tốn theo kiểu di chuyển; null là không vào được
  cells: {
    san: { chan: 1, banh: 1, xich: 1, bay: 1 },
    tham: { chan: 1, banh: 2, xich: 1, bay: 1 },
    gam: { chan: 2, banh: null, xich: null, bay: null },
    dodac: { chan: 3, banh: null, xich: null, bay: 1 },
    nuoc: { chan: 3, banh: null, xich: null, bay: 1 },
    nha: { chan: 1, banh: 1, xich: 1, bay: 1 },
  },
};
const unitOptions = sel => UNITS.map(u => `<option value="${u.key}"${u.key === sel ? ' selected' : ''}>${u.name}</option>`).join('');
const terrainOptions = sel => calcData.terrain.map((t, i) => `<option value="${i}"${i === sel ? ' selected' : ''}>${t.name} (che chắn ${t.cover})</option>`).join('');

// SVG khắc chế, lấy từ chủ đề 14 của bảng brainstorm
const kmap = `      <svg viewBox="0 0 640 400" role="img" aria-label="Sơ đồ khắc chế giữa sáu binh chủng chính. Mũi tên chỉ từ bên thắng sang bên thua. Máy bay thắng xe tăng và bộ binh chống giáp. Xe phòng không thắng máy bay. Xe tăng thắng xe phòng không, xe trinh sát và bộ binh súng. Bộ binh chống giáp thắng xe tăng và xe trinh sát. Xe trinh sát thắng bộ binh súng. Bộ binh súng thắng bộ binh chống giáp.">
        <defs>
          <marker id="k-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" class="k-head"/></marker>
        </defs>
        <g marker-end="url(#k-arrow)">
          <path d="M455 70H193" class="k-line"/>
          <path d="M478 94 388 180" class="k-line"/>
          <path d="M530 326V102" class="k-line"/>
          <path d="M382 234 476 320" class="k-line"/>
          <path d="M255 210H193" class="k-line"/>
          <path d="M280 234 194 320" class="k-line"/>
          <path d="M160 94 274 180" class="k-line"/>
          <path d="M110 94V178" class="k-line"/>
          <path d="M110 234V318" class="k-line"/>
          <path d="M35 344C4 300 4 120 31 80" class="k-line"/>
        </g>
        <rect x="35" y="46" width="150" height="48" rx="10" class="k-node k-inf"/><text x="110" y="67" class="k-name">Chống giáp</text><text x="110" y="85" class="k-sub">chó vác bazooka</text>
        <rect x="35" y="186" width="150" height="48" rx="10" class="k-node k-arm"/><text x="110" y="207" class="k-name">Xe trinh sát</text><text x="110" y="225" class="k-sub">mèo lái moto</text>
        <rect x="35" y="326" width="150" height="48" rx="10" class="k-node k-inf"/><text x="110" y="347" class="k-name">Bộ binh súng</text><text x="110" y="365" class="k-sub">kiến cầm súng</text>
        <rect x="255" y="186" width="150" height="48" rx="10" class="k-node k-arm"/><text x="330" y="207" class="k-name">Xe tăng</text><text x="330" y="225" class="k-sub">mèo lái xe tăng</text>
        <rect x="455" y="46" width="150" height="48" rx="10" class="k-node k-air"/><text x="530" y="67" class="k-name">Máy bay</text><text x="530" y="85" class="k-sub">bồ câu lái máy bay</text>
        <rect x="455" y="326" width="150" height="48" rx="10" class="k-node k-arm"/><text x="530" y="347" class="k-name">Phòng không</text><text x="530" y="365" class="k-sub">nhím ngồi xe bắn gai</text>
      </svg>`;

const vsRows = UNITS.map(u => `            <tr><th scope="row">${u.name}</th><td>${esc(u.strong)}</td><td>${esc(u.weak)}</td></tr>`).join('\n');

const byWhen = w => UNITS.filter(u => u.when === w).map(unitCard).join('\n');

// ---------- Trang ----------
const html = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Binh chủng chi tiết</title>
<!--
  Bản xem bằng trình duyệt của units.md. Nguồn số liệu là units.md:
  sửa số ở đó thì sửa cả bảng ở đây và khối dữ liệu UNITS_DATA ở cuối file.
-->
<style>
  :root {
    --bg: #f6f3ea;
    --dot: #dcd6c6;
    --ink: #23211c;
    --muted: #6a6558;
    --line: #b9b2a0;
    --line-soft: #e4ddca;
    --panel: #fffdf7;
    --note-ink: #23211c;
    --c-gameplay: #ffe27a;
    --c-story: #ffc2cf;
    --c-art: #b9dcff;
    --c-ux: #c3ecb2;
    --c-progress: #dccbff;
    --c-armor: #ffd0a1;
    --shadow: 0 1px 1px rgba(40, 34, 20, .10), 0 6px 14px rgba(40, 34, 20, .10);
    /* Bảng vũ khí x lớp giáp: ba mức, một màu xanh từ nhạt tới đậm */
    --lv-weak-bg: #86b6ef;   --lv-weak-fg: #0b0b0b;
    --lv-strong-bg: #256abf; --lv-strong-fg: #ffffff;
    /* Bảng phần trăm: năm bậc, một màu xanh từ nhạt tới đậm */
    --h1-bg: #86b6ef; --h1-fg: #0b0b0b;
    --h2-bg: #5598e7; --h2-fg: #0b0b0b;
    --h3-bg: #2a78d6; --h3-fg: #ffffff;
    --h4-bg: #1c5cab; --h4-fg: #ffffff;
    --h5-bg: #104281; --h5-fg: #ffffff;
  }
  @media (prefers-color-scheme: dark) {
    :root:not([data-theme="light"]) {
      --bg: #1d1e22;
      --dot: #30323a;
      --ink: #ecebe6;
      --muted: #a5a39b;
      --line: #575962;
      --line-soft: #33353c;
      --panel: #26282e;
      --c-gameplay: #e6cc66;
      --c-story: #e6a8b6;
      --c-art: #a2c4e6;
      --c-ux: #a8d199;
      --c-progress: #c3b2e8;
      --c-armor: #e6b88a;
      --shadow: 0 1px 1px rgba(0, 0, 0, .35), 0 6px 14px rgba(0, 0, 0, .35);
      --lv-weak-bg: #1c5cab;   --lv-weak-fg: #f0efec;
      --lv-strong-bg: #6da7ec; --lv-strong-fg: #0b0b0b;
      --h1-bg: #1c5cab; --h1-fg: #f0efec;
      --h2-bg: #2a78d6; --h2-fg: #ffffff;
      --h3-bg: #5598e7; --h3-fg: #0b0b0b;
      --h4-bg: #86b6ef; --h4-fg: #0b0b0b;
      --h5-bg: #b7d3f6; --h5-fg: #0b0b0b;
    }
  }
  :root[data-theme="dark"] {
    --bg: #1d1e22;
    --dot: #30323a;
    --ink: #ecebe6;
    --muted: #a5a39b;
    --line: #575962;
    --line-soft: #33353c;
    --panel: #26282e;
    --c-gameplay: #e6cc66;
    --c-story: #e6a8b6;
    --c-art: #a2c4e6;
    --c-ux: #a8d199;
    --c-progress: #c3b2e8;
    --c-armor: #e6b88a;
    --shadow: 0 1px 1px rgba(0, 0, 0, .35), 0 6px 14px rgba(0, 0, 0, .35);
    --lv-weak-bg: #1c5cab;   --lv-weak-fg: #f0efec;
    --lv-strong-bg: #6da7ec; --lv-strong-fg: #0b0b0b;
    --h1-bg: #1c5cab; --h1-fg: #f0efec;
    --h2-bg: #2a78d6; --h2-fg: #ffffff;
    --h3-bg: #5598e7; --h3-fg: #0b0b0b;
    --h4-bg: #86b6ef; --h4-fg: #0b0b0b;
    --h5-bg: #b7d3f6; --h5-fg: #0b0b0b;
  }

  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    background-color: var(--bg);
    background-image: radial-gradient(var(--dot) 1.2px, transparent 1.2px);
    background-size: 22px 22px;
    color: var(--ink);
    font: 16px/1.5 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  }
  a { color: inherit; }
  .page { max-width: 90%; margin: 0 auto; padding: 20px 16px 64px; }
  @media (max-width: 700px) { .page { max-width: none; } }

  /* Thanh trên cùng */
  .top { padding-bottom: 14px; border-bottom: 2px dashed var(--line); }
  .top-row { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 16px; }
  .top h1 { margin: 0; font-size: clamp(26px, 5vw, 40px); line-height: 1.15; }
  .back { font-size: 14px; font-weight: 600; color: var(--muted); }
  .stamp {
    display: inline-block; margin-top: 10px; padding: 2px 10px;
    border: 1.5px solid var(--muted); border-radius: 6px;
    color: var(--muted); font-size: 13px; font-weight: 600; rotate: -1deg;
  }
  .topics { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0 0; padding: 0; list-style: none; }
  .topics a {
    display: inline-block; padding: 4px 12px; border-radius: 999px; white-space: nowrap;
    border: 1.5px solid var(--ink); text-decoration: none; font-size: 14px; font-weight: 600;
  }
  .topics a:hover { background: var(--ink); color: var(--bg); }
  @media (max-width: 700px) {
    .topics { flex-wrap: nowrap; overflow-x: auto; padding-bottom: 6px; }
  }

  /* Phần */
  .topic { padding-top: 28px; scroll-margin-top: 96px; }
  .topic + .topic { margin-top: 40px; border-top: 2px dashed var(--line); }
  .topic-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 14px; }
  .topic-num { font-size: 14px; font-weight: 700; color: var(--muted); letter-spacing: .08em; }
  .topic-head h2 { margin: 0; font-size: clamp(24px, 4vw, 34px); line-height: 1.2; text-wrap: balance; }
  .topic h3 { margin: 26px 0 0; font-size: 19px; }
  .topic > p, .lead { margin: 12px 0 0; max-width: 75ch; }
  .topic ul.plain, .topic ol.plain { margin: 12px 0 0; padding-left: 22px; max-width: 75ch; }
  .topic ul.plain li + li, .topic ol.plain li + li { margin-top: 6px; }
  .muted { color: var(--muted); }

  /* Hộp tóm tắt */
  .answer {
    margin-top: 18px; padding: 18px; background: var(--panel);
    border: 2px solid var(--ink); border-radius: 14px; box-shadow: var(--shadow);
  }
  .label { margin: 0 0 10px; font-size: 13px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
  .chain { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; margin: 0; padding: 0; list-style: none; }
  .chain li { display: flex; align-items: center; gap: 10px; font-size: clamp(16px, 2.4vw, 20px); font-weight: 700; }
  .chain li span { padding: 6px 14px; border-radius: 10px; background: var(--c, var(--c-gameplay)); color: var(--note-ink); }
  .chain li + li::before { content: "+"; color: var(--muted); font-weight: 400; }
  .answer p { margin: 12px 0 0; max-width: 75ch; }

  /* Bảng */
  .scroll {
    margin-top: 14px; overflow-x: auto; background: var(--panel);
    border: 1.5px solid var(--line); border-radius: 12px;
  }
  table { border-collapse: collapse; width: 100%; font-size: 14px; }
  caption { caption-side: top; text-align: left; padding: 10px 12px 0; font-size: 13px; color: var(--muted); }
  th, td { padding: 7px 10px; text-align: left; vertical-align: top; border-bottom: 1px solid var(--line-soft); }
  thead th { font-size: 13px; color: var(--muted); font-weight: 700; vertical-align: bottom; border-bottom: 1.5px solid var(--line); }
  tbody tr:last-child th, tbody tr:last-child td { border-bottom: 0; }
  tbody th { font-weight: 700; }
  th.ctr { text-align: center; }
  .num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .sticky th:first-child, .sticky td:first-child { position: sticky; left: 0; background: var(--panel); z-index: 1; }
  .nowrap th, .nowrap td, th.nowrap { white-space: nowrap; }
  td.blocked { color: var(--muted); background: repeating-linear-gradient(135deg, transparent 0 5px, var(--line-soft) 5px 7px); }
  tr.base th, tr.base td { color: var(--muted); font-style: italic; }
  tr.unused th, tr.unused td { color: var(--muted); }

  /* Ô màu trong hai bảng khắc chế */
  td.cell { text-align: center; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; border: 2px solid var(--panel); }
  td.lv-none, td.h0 { color: var(--muted); font-weight: 400; }
  td.lv-weak { background: var(--lv-weak-bg); color: var(--lv-weak-fg); }
  td.lv-strong { background: var(--lv-strong-bg); color: var(--lv-strong-fg); }
  td.h1 { background: var(--h1-bg); color: var(--h1-fg); }
  td.h2 { background: var(--h2-bg); color: var(--h2-fg); }
  td.h3 { background: var(--h3-bg); color: var(--h3-fg); }
  td.h4 { background: var(--h4-bg); color: var(--h4-fg); }
  td.h5 { background: var(--h5-bg); color: var(--h5-fg); }
  .legend { display: flex; flex-wrap: wrap; gap: 8px 18px; margin: 12px 0 0; padding: 0; list-style: none; font-size: 14px; color: var(--muted); }
  .legend li { display: flex; align-items: center; gap: 8px; }
  .sw { display: inline-block; width: 26px; height: 18px; border-radius: 4px; border: 1px solid var(--line); }

  /* Thẻ binh chủng */
  .units {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 18px; margin: 16px 0 0; padding: 0; list-style: none;
  }
  .unit {
    padding: 14px; background: var(--c); color: var(--note-ink);
    border-radius: 3px 3px 14px 3px; box-shadow: var(--shadow);
  }
  .unit-top { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 8px; }
  .unit .k { font-size: 12px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; opacity: .75; }
  .when { padding: 0 8px; border-radius: 999px; border: 1.5px solid var(--note-ink); font-size: 12px; font-weight: 700; white-space: nowrap; }
  .unit h4 { margin: 4px 0 0; font-size: 20px; line-height: 1.2; }
  .unit .animal { margin: 2px 0 0; font-style: italic; font-size: 14px; }
  .unit .role { margin: 6px 0 0; font-size: 14px; font-weight: 600; }
  .unit dl {
    display: grid; grid-template-columns: max-content 1fr; gap: 3px 10px;
    margin: 10px 0 0; padding: 10px 0 0; border-top: 1.5px dashed rgba(0, 0, 0, .25); font-size: 14px;
  }
  .unit dt { opacity: .7; }
  .unit dd { margin: 0; font-weight: 600; }
  .unit .trait { margin: 10px 0 0; padding: 8px 10px; border-radius: 8px; background: rgba(255, 255, 255, .45); font-size: 14px; }
  .unit .vs { margin: 6px 0 0; font-size: 14px; }
  .tags { margin-top: 8px; display: flex; flex-wrap: wrap; gap: 4px; }
  .tag { padding: 0 7px; border-radius: 5px; background: rgba(0, 0, 0, .12); font: 600 12px/1.7 ui-monospace, Consolas, monospace; }
  .unit.open { background: transparent; color: var(--ink); border: 2px dashed var(--c); box-shadow: none; border-radius: 12px; }
  .unit.open .tag { background: var(--c); color: var(--note-ink); }
  .unit.open .when { border-color: var(--muted); color: var(--muted); }

  /* Ghi chú nhỏ */
  .notes { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 16px; margin: 16px 0 0; padding: 0; list-style: none; }
  .note { padding: 14px; background: var(--c, var(--c-gameplay)); color: var(--note-ink); border-radius: 3px 3px 14px 3px; box-shadow: var(--shadow); }
  .note .k { display: block; font-size: 12px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; opacity: .7; }
  .note h4 { margin: 2px 0 6px; font-size: 17px; line-height: 1.25; }
  .note p { margin: 0; font-size: 14px; line-height: 1.45; }
  .note p + p { margin-top: 6px; }
  .note.open { background: transparent; color: var(--ink); border: 2px dashed var(--c, var(--line)); box-shadow: none; border-radius: 12px; }
  .note.open h4::before { content: "? "; font-weight: 800; }
  .note.open .tag { background: var(--c, var(--line)); color: var(--note-ink); }

  /* Các bước tính */
  .steps { counter-reset: s; display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 12px; margin: 14px 0 0; padding: 0; list-style: none; }
  .steps li { counter-increment: s; padding: 12px 14px; background: var(--panel); border: 1.5px solid var(--line); border-radius: 12px; font-size: 15px; }
  .steps li::before {
    content: counter(s); display: inline-grid; place-items: center;
    width: 24px; height: 24px; margin-right: 8px; border-radius: 50%;
    background: var(--ink); color: var(--bg); font-size: 13px; font-weight: 700;
  }
  .two { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; }
  .two > div > p { margin: 10px 0 0; font-size: 15px; }

  /* Thử một đòn */
  .calc { margin-top: 16px; padding: 16px; background: var(--panel); border: 2px solid var(--ink); border-radius: 14px; box-shadow: var(--shadow); }
  .calc-sides { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; }
  .calc fieldset { margin: 0; padding: 12px; border: 1.5px solid var(--line); border-radius: 12px; min-width: 0; }
  .calc legend { padding: 0 6px; font-weight: 700; }
  .field { display: grid; gap: 4px; margin-top: 8px; font-size: 14px; }
  .field:first-of-type { margin-top: 0; }
  .calc select, .calc input[type="number"] {
    width: 100%; min-height: 40px; padding: 6px 8px; font: inherit; font-size: 15px;
    color: var(--ink); background: var(--bg); border: 1.5px solid var(--line); border-radius: 8px;
  }
  .check { display: flex; align-items: center; gap: 8px; margin-top: 10px; font-size: 14px; }
  .check input { width: 18px; height: 18px; }
  .hint { font-size: 13px; color: var(--muted); }
  .result { margin-top: 14px; padding: 14px; border-radius: 12px; background: var(--bg); border: 1.5px dashed var(--line); }
  .result h4 { margin: 0; font-size: 16px; }
  .result h4 + ol { margin-top: 6px; }
  .result ol { margin: 0; padding-left: 22px; font-size: 15px; }
  .result ol + h4 { margin-top: 14px; }
  .result .sum { font-weight: 700; }
  .warn { margin: 10px 0 0; padding: 8px 10px; border-radius: 8px; border: 1.5px solid var(--c-armor); font-size: 14px; }

  /* Sơ đồ khắc chế */
  .k-map { margin: 18px 0 0; }
  .k-map .k-scroll { overflow-x: auto; }
  .k-map svg { display: block; width: 100%; min-width: 520px; max-width: 640px; height: auto; margin: 0 auto; }
  .k-map figcaption { margin-top: 8px; font-size: 14px; color: var(--muted); text-align: center; }
  .k-map text { font-family: inherit; }
  .k-node { stroke: var(--ink); stroke-width: 1.5; }
  .k-inf { fill: var(--c-gameplay); }
  .k-arm { fill: var(--c-armor); }
  .k-air { fill: var(--c-art); }
  .k-name { font-size: 15px; font-weight: 700; text-anchor: middle; fill: var(--note-ink); }
  .k-sub { font-size: 12px; text-anchor: middle; fill: var(--note-ink); opacity: .75; }
  .k-line { fill: none; stroke: var(--ink); stroke-width: 2; }
  .k-head { fill: var(--ink); }

  /* Ví dụ con rùa */
  .strips { display: grid; gap: 12px; margin-top: 14px; }
  .strip { padding: 12px; background: var(--panel); border: 1.5px solid var(--line); border-radius: 12px; }
  .strip-label { margin: 0; font-weight: 700; }
  .tiles { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0 0; padding: 0; list-style: none; }
  .tile {
    display: grid; place-items: center; align-content: center; width: 54px; height: 54px;
    border: 1.5px solid var(--ink); border-radius: 8px; color: var(--note-ink); font-size: 12px; line-height: 1.2;
  }
  .tile b { font-size: 17px; }
  .tile.land { background: var(--c-ux); }
  .tile.water { background: var(--c-art); }
  .tile.start { font-weight: 800; font-size: 14px; outline: 3px solid var(--ink); outline-offset: 2px; }
  .tile:not(.start):not(.reach) { opacity: .35; border-style: dashed; }
  .strip-result { margin: 8px 0 0; font-size: 14px; color: var(--muted); }
  .strip-result b { color: var(--ink); }
  .considering { margin-top: 18px; padding: 16px; border: 2px dashed var(--c-progress); border-radius: 14px; }
  .considering > h3:first-child { margin-top: 0; }

  /* Con vật theo vùng */
  .chip { display: inline-block; padding: 0 7px; border-radius: 6px; font-size: 12px; font-weight: 700; line-height: 1.7; white-space: nowrap; color: var(--note-ink); border: 1px solid rgba(0, 0, 0, .25); }
  .chip.inf { background: var(--c-gameplay); }
  .chip.arm { background: var(--c-armor); }
  .chip.air { background: var(--c-art); }
  .chips { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 4px; }
  th.g-inf { box-shadow: inset 0 -4px 0 var(--c-gameplay); }
  th.g-arm { box-shadow: inset 0 -4px 0 var(--c-armor); }
  th.g-air { box-shadow: inset 0 -4px 0 var(--c-art); }
  /* Điện thoại: cột tên vùng của bảng phủ hẹp lại, chừa chỗ cho tên loài để bấm */
  @media (max-width: 700px) { .cover .rg { display: block; width: 7.5em; white-space: normal; } }
  .regions { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; margin: 16px 0 0; padding: 0; list-style: none; }
  .region { padding: 14px; background: var(--panel); border: 1.5px solid var(--line); border-radius: 12px; }
  .region.home { border: 2.5px solid var(--c-ux); }
  .region.enemy { border: 2.5px solid var(--c-story); }
  .region .k { font-size: 12px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); }
  .region h4 { margin: 2px 0 0; font-size: 19px; line-height: 1.25; }
  .region .scene { margin: 2px 0 0; font-size: 14px; color: var(--muted); }
  .sp { display: grid; gap: 8px; margin: 10px 0 0; padding: 0; list-style: none; }
  .sp li { padding-top: 8px; border-top: 1px dashed var(--line); }
  .sp-top { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; }
  .sp-name { font-weight: 700; }
  .joined { padding: 0 8px; border-radius: 999px; border: 1.5px solid var(--ink); font-size: 11px; font-weight: 700; }
  .sp-look { margin: 4px 0 0; font-size: 13px; }
  .sp-extra { margin: 2px 0 0; font-size: 12px; font-style: italic; color: var(--muted); }

  footer { margin-top: 48px; padding-top: 14px; border-top: 2px dashed var(--line); font-size: 14px; color: var(--muted); }
  footer p { margin: 6px 0 0; }

  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
</style>
</head>
<body>
<div class="page">

  <header class="top">
    <div class="top-row">
      <h1>Binh chủng chi tiết</h1>
      <a class="back" href="brainstorm.html#binh-chung-that">← Bảng brainstorm, chủ đề 14</a>
    </div>
    <span class="stamp">Bản nháp · 14/11/2026 · chưa chốt · số là số khởi điểm, đổi được khi chơi thử</span>
    <ul class="topics">
      <li><a href="#mot-quan">1 · Một quân</a></li>
      <li><a href="#chi-so">2 · Chỉ số</a></li>
      <li><a href="#danh-sach">3 · Binh chủng</a></li>
      <li><a href="#vu-khi">4 · Vũ khí</a></li>
      <li><a href="#thong-so">5 · Thông số</a></li>
      <li><a href="#tinh-don">6 · Tính đòn</a></li>
      <li><a href="#di-chuyen">7 · Di chuyển</a></li>
      <li><a href="#khac-che">8 · Khắc chế</a></li>
      <li><a href="#item">9 · Item</a></li>
      <li><a href="#hoi-mau">10 · Hồi máu</a></li>
      <li><a href="#bo-ngo">11 · Còn bỏ ngỏ</a></li>
      <li><a href="#dac-tinh">12 · Đặc tính con vật</a></li>
      <li><a href="#con-vat-vung">13 · Con vật theo vùng</a></li>
    </ul>
  </header>

  <!-- ===================== 1 ===================== -->
  <section class="topic" id="mot-quan">
    <div class="topic-head"><span class="topic-num">PHẦN 1</span><h2>Một quân gồm những gì</h2></div>

    <div class="answer">
      <p class="label">Một quân trên bản đồ (I-333)</p>
      <ul class="chain">
        <li><span>Binh chủng: quyết định luật</span></li>
        <li><span style="--c: var(--c-art)">Con vật: chỉ là hình ảnh</span></li>
      </ul>
      <p><b>Binh chủng</b> quyết định chỉ số, vũ khí, lớp giáp, cách di chuyển, có chiếm nhà không, tốn xăng không. <b>Con vật</b> là hình ảnh và giọng điệu: phe mình mèo lái xe tăng, phe địch gián lái xe tăng. Thêm con vật mới không phải cân bằng lại gì.</p>
      <p class="muted">Đang xét (I-361): riêng với bộ binh, con vật có thêm đặc tính về di chuyển. Xem <a href="#dac-tinh">phần 12</a>.</p>
    </div>

    <p>Khắc chế tính theo <b>vũ khí × lớp giáp</b> (I-344): mỗi binh chủng mang một vũ khí và có một lớp giáp. Bảng sát thương chỉ cần một ô cho mỗi cặp vũ khí và lớp giáp, không cần một ô cho mỗi cặp binh chủng. Thêm binh chủng mới chỉ việc chọn vũ khí và giáp cho nó. Người chơi đoán được kết quả bằng lẽ thường: súng trường không xuyên được giáp xe tăng.</p>

    <h3>Chia hai tầng, giống quân đội (I-340)</h3>
    <div class="scroll">
      <table>
        <thead><tr><th scope="col">Tầng</th><th scope="col">Câu hỏi nó trả lời</th><th scope="col">Các nhóm</th></tr></thead>
        <tbody>
          <tr><th scope="row">Môi trường</th><td>Ai với tới ai, đi được đâu</td><td>Mặt đất, trên không. Dưới nước để sau</td></tr>
          <tr><th scope="row">Binh chủng</th><td>Mạnh với ai, sợ ai</td><td>Bộ binh, giáp binh (xe), pháo binh, phòng không, không binh</td></tr>
        </tbody>
      </table>
    </div>

    <h3>Những gì đã chốt mà trang này dựa vào</h3>
    <div class="scroll">
      <table>
        <thead><tr><th scope="col">Quyết định</th><th scope="col">Nội dung</th></tr></thead>
        <tbody>
          <tr><th scope="row" class="nowrap">D-035</th><td>Binh chủng mô phỏng đời thực (bộ binh, giáp binh, không binh). Con vật chỉ là hình ảnh. Khắc chế là giữa các binh chủng</td></tr>
          <tr><th scope="row" class="nowrap">D-033</th><td>Máu và số con là hai chỉ số riêng. Máu hết thì quân bị diệt; số con dùng khi chiếm nhà và giảm theo máu</td></tr>
          <tr><th scope="row" class="nowrap">D-034</th><td>Sức đánh của đội giảm theo số con còn lại</td></tr>
          <tr><th scope="row" class="nowrap">D-026, D-027</th><td>Chỉ bộ binh chiếm được nhà; mỗi lượt chiếm trừ máu nhà bằng số con của đội</td></tr>
          <tr><th scope="row" class="nowrap">D-019</th><td>Né là xác suất cộng dồn, quân nào cũng có; hai chỉ số là tỷ lệ né và mức giảm sát thương</td></tr>
          <tr><th scope="row" class="nowrap">D-021</th><td>Quân có máy móc tốn thêm xăng khi gọi; item cũng tốn xăng</td></tr>
          <tr><th scope="row" class="nowrap">D-014</th><td>Không có bạo kích</td></tr>
        </tbody>
      </table>
    </div>
    <p class="muted">Phần còn lại của trang là đề xuất. Số hiệu I-xxx trỏ về <a href="ideas.md">ideas.md</a>, D-xxx trỏ về <a href="decisions.md">decisions.md</a>.</p>
  </section>

  <!-- ===================== 2 ===================== -->
  <section class="topic" id="chi-so">
    <div class="topic-head"><span class="topic-num">PHẦN 2</span><h2>Các chỉ số của một binh chủng</h2></div>
    <div class="scroll">
      <table>
        <thead><tr><th scope="col">Chỉ số</th><th scope="col">Nghĩa</th><th scope="col">Ghi chú</th></tr></thead>
        <tbody>
          <tr><th scope="row">Số con</th><td>Số con (hoặc số chiếc xe, máy bay) lúc đội đủ quân</td><td>Dùng khi chiếm nhà và để tính sức đánh (D-033, D-034)</td></tr>
          <tr><th scope="row">Máu mỗi con</th><td>Máu của một con</td><td>Bộ binh đông con, ít máu mỗi con; xe và máy bay ít chiếc, nhiều máu mỗi chiếc (I-337)</td></tr>
          <tr><th scope="row">Tổng máu</th><td>Số con × máu mỗi con</td><td>Hết là đội bị diệt</td></tr>
          <tr><th scope="row">Lớp giáp</th><td>Không giáp, giáp nhẹ, giáp nặng hoặc trên không</td><td>Quyết định đòn nào đánh đau</td></tr>
          <tr><th scope="row">Vũ khí</th><td>Một vũ khí trong bảng ở <a href="#vu-khi">phần 4</a></td><td>Hai binh chủng dùng chung một vũ khí được (I-356)</td></tr>
          <tr><th scope="row">Tầm đánh</th><td>Số ô tính từ quân tới mục tiêu</td><td>1 là đánh gần; từ 2 trở lên là bắn xa</td></tr>
          <tr><th scope="row">Bước đi</th><td>Số điểm di chuyển mỗi lượt</td><td>Mỗi ô tốn số điểm tuỳ địa hình và kiểu di chuyển</td></tr>
          <tr><th scope="row">Kiểu di chuyển</th><td>Chân, bánh, xích, bay</td><td>Bảng ở <a href="#di-chuyen">phần 7</a> (I-353)</td></tr>
          <tr><th scope="row">Giá</th><td>Lương thực, và xăng nếu là quân có máy móc</td><td>Xăng chỉ có từ phase 5 (I-196); trước đó bỏ qua cột xăng</td></tr>
          <tr><th scope="row">Chiếm nhà</th><td>Có hoặc không</td><td>Chỉ bộ binh (D-026)</td></tr>
          <tr><th scope="row">Tỷ lệ né gốc</th><td>Tỷ lệ né lúc đầu, cộng dồn mỗi lần bị đánh mà không né được (D-019)</td><td>Quân né cao thì các chỉ số khác thấp</td></tr>
          <tr><th scope="row">Mức giảm khi né</th><td>Né được thì đòn giảm bao nhiêu phần trăm</td><td></td></tr>
          <tr><th scope="row">Đặc điểm</th><td>Luật riêng, ví dụ "bay không được che chắn"</td><td>Tối đa hai dòng, để người chơi nhớ được</td></tr>
        </tbody>
      </table>
    </div>
    <p><b>Còn chỉ số công và thủ (câu hỏi I-323)?</b> Với cách tính vũ khí × giáp thì không cần hai con số riêng. "Công" chính là hàng của vũ khí trong bảng sát thương; "thủ" là lớp giáp cộng che chắn của ô đang đứng cộng né. Trang chi tiết binh chủng trong game vẫn có thể vẽ hai thanh công và thủ cho dễ nhìn, nhưng chúng được tính ra từ bảng, không phải con số điền tay.</p>
    <p><b>Loạt gợi ý về chỉ số (I-394 đến I-418).</b> Bốn cách làm công và thủ, các chỉ số có thể thêm, cách đặt con số và cách hiện cho người chơi nằm ở <a href="brainstorm.html#chi-so">brainstorm.html, chủ đề 15</a>. Chưa ý nào được chốt, nên bảng thông số ở phần 5 chưa đổi theo các gợi ý đó.</p>
  </section>

  <!-- ===================== 3 ===================== -->
  <section class="topic" id="danh-sach">
    <div class="topic-head"><span class="topic-num">PHẦN 3</span><h2>Mười binh chủng</h2></div>
    <p>Mỗi thẻ là một binh chủng với đủ thông số. Màu thẻ theo nhóm: vàng là bộ binh, cam là xe (giáp binh và pháo binh), xanh là không binh. Con vật chỉ là gợi ý hình ảnh.</p>

    <h3>Bốn quân của prototype (I-338)</h3>
    <p>Giữ nguyên bốn con vật cũ của vùng 1. Đủ để thử hai vòng khắc chế: bộ binh súng thắng chống giáp, chống giáp thắng xe tăng, xe tăng thắng bộ binh súng; và máy bay thắng xe tăng.</p>
    <ul class="units">
${byWhen('Prototype')}
    </ul>

    <h3>Thêm sau prototype</h3>
    <ul class="units">
${byWhen('Sau prototype')}
    </ul>

    <h3>Mở ở các vùng sau</h3>
    <ul class="units">
${byWhen('Các vùng sau')}
    </ul>

    <h3>Để dành, chưa có số</h3>
    <ul class="units">
        <li class="unit open" style="--c: var(--c-gameplay)">
          <div class="unit-top"><span class="k">Bộ binh</span><span class="when">Để dành</span></div>
          <h4>Công binh</h4>
          <p class="animal">Hải ly</p>
          <p class="role">Sửa cầu, dựng chướng ngại, gỡ bẫy</p>
          ${tags(['I-342'])}
        </li>
        <li class="unit open" style="--c: var(--c-gameplay)">
          <div class="unit-top"><span class="k">Bộ binh</span><span class="when">Để dành</span></div>
          <h4>Bộ binh cơ giới</h4>
          <p class="animal">Kiến ngồi xe đồ chơi</p>
          <p class="role">Bộ binh ngồi xe: vừa nhanh vừa chiếm được nhà</p>
          ${tags(['I-342'])}
        </li>
        <li class="unit open" style="--c: var(--c-art)">
          <div class="unit-top"><span class="k">Không binh</span><span class="when">Để dành</span></div>
          <h4>Trực thăng</h4>
          <p class="animal">Chuồn chuồn</p>
          <p class="role">Quân bay thấp: đánh được cả bộ binh và xe; bộ binh súng bắn tới được ở mức yếu</p>
          ${tags(['I-355'])}
        </li>
        <li class="unit open" style="--c: var(--c-art)">
          <div class="unit-top"><span class="k">Dưới nước</span><span class="when">Câu hỏi mở</span></div>
          <h4>Thuỷ binh</h4>
          <p class="animal">Vịt lái xuồng</p>
          <p class="role">Câu hỏi mở; cần map có nước</p>
          ${tags(['I-169', 'I-339'])}
        </li>
    </ul>
  </section>

  <!-- ===================== 4 ===================== -->
  <section class="topic" id="vu-khi">
    <div class="topic-head"><span class="topic-num">PHẦN 4</span><h2>Vũ khí</h2></div>
    <p>Mười binh chủng dùng chín vũ khí. Xe trinh sát dùng chung súng máy với bộ binh súng máy (I-356).</p>
    <div class="scroll">
      <table class="sticky">
        <thead><tr><th scope="col">Vũ khí</th><th scope="col">Ngoài đời</th><th scope="col">Hình ảnh trong game</th><th scope="col">Ai mang</th><th scope="col" class="num">Tầm</th></tr></thead>
        <tbody>
${weaponInfoRows}
        </tbody>
      </table>
    </div>

    <h3>Bảng sát thương: vũ khí × lớp giáp (I-350)</h3>
    <p>Số máu mục tiêu mất khi bên đánh còn đủ quân, mục tiêu đứng trên ô không có che chắn và không né. Dấu gạch là không đánh tới. Màu là ba mức khả năng (I-170, I-346).</p>
    <div class="scroll">
      <table class="sticky">
        <thead><tr><th scope="col">Vũ khí</th>${ARMORS.map(a => `<th scope="col" class="ctr">${a.name}</th>`).join('')}</tr></thead>
        <tbody>
${dmgRows}
        </tbody>
      </table>
    </div>
    <ul class="legend" aria-label="Chú giải mức khả năng">
      <li><span class="sw" style="background: var(--panel)"></span>Không làm được: – hoặc dưới 15</li>
      <li><span class="sw" style="background: var(--lv-weak-bg)"></span>Yếu: 15 đến 100</li>
      <li><span class="sw" style="background: var(--lv-strong-bg)"></span>Mạnh: trên 100</li>
    </ul>
    <p>Bộ binh khắc chế ở mức yếu, quân chuyên dụng ở mức mạnh. Ví dụ tên lửa vác vai bắn máy bay 90 (yếu), pháo phòng không bắn máy bay 240 (mạnh). Nếu bộ binh nào cũng bắn máy bay mạnh thì không ai gọi máy bay nữa.</p>
  </section>

  <!-- ===================== 5 ===================== -->
  <section class="topic" id="thong-so">
    <div class="topic-head"><span class="topic-num">PHẦN 5</span><h2>Thông số từng binh chủng</h2></div>
    <p>Cùng số với các thẻ ở <a href="#danh-sach">phần 3</a>, xếp thành một bảng để so. Trên điện thoại, kéo ngang bảng để xem hết cột.</p>
    <div class="scroll">
      <table class="sticky nowrap">
        <thead><tr><th scope="col">Binh chủng</th><th scope="col" class="num">Số con</th><th scope="col" class="num">Máu mỗi con</th><th scope="col" class="num">Tổng máu</th><th scope="col">Lớp giáp</th><th scope="col">Vũ khí</th><th scope="col" class="num">Tầm</th><th scope="col" class="num">Bước</th><th scope="col">Kiểu đi</th><th scope="col" class="num">Lương thực</th><th scope="col" class="num">Xăng</th><th scope="col">Chiếm nhà</th><th scope="col" class="num">Né gốc</th><th scope="col" class="num">Giảm khi né</th></tr></thead>
        <tbody>
${statRows}
        </tbody>
      </table>
    </div>
    <h3>Cách đặt số (I-357)</h3>
    <ul class="plain">
      <li><b>Tổng máu giữ quanh 240 đến 360</b> để các con số trong bảng sát thương so được với nhau bằng mắt. Khác biệt giữa các binh chủng nằm ở số con, lớp giáp và vũ khí, không nằm ở tổng máu.</li>
      <li><b>Bộ binh đông con thì chiếm nhà nhanh.</b> Bộ binh súng 30 con chiếm nhà nhỏ 45 máu (I-327) mất 2 lượt; bộ binh chống giáp 15 con mất 3 lượt. Đây là lý do vẫn cần gọi bộ binh súng dù nó yếu.</li>
      <li><b>Giá</b> theo thang nhỏ hiện tại: quân rẻ nhất giá 1, nhà cho 1 đến 3 lương thực mỗi lượt. Nếu nhân nền kinh tế lên 10 lần (I-281) thì nhân mọi giá lên 10.</li>
      <li><b>Né:</b> xe trinh sát né cao nhất (10%) nên giáp nhẹ và đánh xe yếu. Theo bảng của D-019, tỷ lệ gốc 10% cho tỷ lệ né thực tế khoảng 27%; gốc 1% đến 2% gần như không ai thấy né.</li>
    </ul>
  </section>

  <!-- ===================== 6 ===================== -->
  <section class="topic" id="tinh-don">
    <div class="topic-head"><span class="topic-num">PHẦN 6</span><h2>Tính một đòn đánh</h2></div>
    <p>Các bước, theo thứ tự (I-351):</p>
    <ol class="steps">
      <li><b>Lấy số gốc</b> trong bảng vũ khí × lớp giáp.</li>
      <li><b>Nhân theo số con còn lại</b> của bên đánh: × số con còn / số con lúc đủ (D-034, I-330).</li>
      <li><b>Trừ che chắn</b> của ô bên bị đánh đang đứng: mỗi điểm giảm 10%. Quân bay không được che chắn (I-352).</li>
      <li><b>Né:</b> bên bị đánh tung tỷ lệ né hiện tại (D-019). Né được thì giảm thêm theo mức giảm khi né.</li>
      <li><b>Làm tròn</b> tới số nguyên gần nhất. Trừ vào tổng máu.</li>
      <li><b>Tính lại số con:</b> máu còn chia máu mỗi con, làm tròn lên (I-325). Còn 165 máu với 10 máu mỗi con là 17 con.</li>
      <li><b>Phản đòn:</b> nếu cả hai đều đánh gần, bên bị đánh còn sống và vũ khí của nó với tới bên đánh, nó đánh lại theo đúng các bước trên với số con vừa bị giảm.</li>
    </ol>
    <p>Phần xem trước khi xác nhận đòn hiện hai kết quả: "không né" và "nếu né được", kèm tỷ lệ né hiện tại của mục tiêu.</p>

    <div class="two">
      <div>
        <h3>Ví dụ 1: xe tăng đánh kiến cầm súng</h3>
        <p>Xe tăng đủ 3 chiếc đánh đội bộ binh súng 30 con đứng trên thảm (che chắn 1). Kiến không né được.</p>
        <div class="scroll">
          <table>
            <thead><tr><th scope="col">Bước</th><th scope="col">Tính</th><th scope="col" class="num">Kết quả</th></tr></thead>
            <tbody>
              <tr><th scope="row">Số gốc</th><td>Pháo xe tăng vào không giáp</td><td class="num">150</td></tr>
              <tr><th scope="row">Số con bên đánh</th><td>3 / 3</td><td class="num">150</td></tr>
              <tr><th scope="row">Che chắn</th><td>150 × 0,9</td><td class="num">135</td></tr>
              <tr><th scope="row">Kiến còn</th><td>300 − 135</td><td class="num">165 máu, 17 con</td></tr>
              <tr><th scope="row">Phản đòn</th><td>Súng trường vào giáp nặng: 5 × 17 / 30</td><td class="num">3</td></tr>
              <tr><th scope="row">Xe tăng còn</th><td>360 − 3</td><td class="num">357 máu, 3 chiếc</td></tr>
            </tbody>
          </table>
        </div>
        <p>Kiến mất gần nửa đội và gần như không làm xước xe tăng. Muốn hạ xe tăng phải gọi chó vác bazooka hoặc máy bay.</p>
      </div>
      <div>
        <h3>Ví dụ 2: chó vác bazooka đánh xe tăng</h3>
        <p>Đội bộ binh chống giáp đủ 15 con đánh xe tăng đủ 3 chiếc đứng trên sàn. Không ai né.</p>
        <div class="scroll">
          <table>
            <thead><tr><th scope="col">Bước</th><th scope="col" class="num">Kết quả</th></tr></thead>
            <tbody>
              <tr><th scope="row">Bazooka vào giáp nặng</th><td class="num">150</td></tr>
              <tr><th scope="row">Xe tăng còn</th><td class="num">210 máu, 2 chiếc</td></tr>
              <tr><th scope="row">Phản đòn: pháo xe tăng vào không giáp, 150 × 2 / 3</th><td class="num">100</td></tr>
              <tr><th scope="row">Chó còn</th><td class="num">200 máu, 10 con</td></tr>
            </tbody>
          </table>
        </div>
        <p>Đội chó giá 2 đổi được hơn 40% máu của xe tăng giá 5. Nếu xe tăng đánh trước thì ngược lại: chó mất 150 máu, còn 8 con, phản lại chỉ 80. Ai đánh trước rất lợi (I-331).</p>
      </div>
    </div>

    <h3>Kết quả một lần đánh giữa bốn quân prototype</h3>
    <p>Hai bên đều đủ quân, đứng trên sàn, không ai né. Hai cột cuối là máu còn lại sau đòn và đòn phản.</p>
    <div class="scroll">
      <table class="sticky nowrap">
        <thead><tr><th scope="col">Bên đánh</th><th scope="col">Bên bị đánh</th><th scope="col" class="num">Gây ra</th><th scope="col" class="num">Phản lại</th><th scope="col" class="num">Bên đánh còn</th><th scope="col" class="num">Bên bị đánh còn</th></tr></thead>
        <tbody>
${exRows.join('\n')}
        </tbody>
      </table>
    </div>
    <p>Không ai trong bốn quân prototype bắn được máy bay. Ở prototype đó là chủ ý để thử máy bay mạnh cỡ nào; nếu máy bay quá mạnh thì thêm xe phòng không sớm hơn.</p>

    <h3 id="thu-don">Thử một đòn</h3>
    <p>Chọn hai quân, máu còn lại và ô đang đứng; trang tính theo đúng các bước ở trên. Mở ra đang là ví dụ 1.</p>
    <noscript><p class="warn">Phần này cần bật JavaScript.</p></noscript>
    <form class="calc" id="calc" hidden>
      <div class="calc-sides">
        <fieldset>
          <legend>Bên đánh</legend>
          <label class="field">Binh chủng<select id="a-unit">${unitOptions('xetang')}</select></label>
          <label class="field"><span>Máu còn <span class="hint" id="a-hint"></span></span><input type="number" id="a-hp" min="1" step="1" inputmode="numeric"></label>
          <label class="field">Đứng trên<select id="a-cell">${terrainOptions(0)}</select></label>
          <label class="check"><input type="checkbox" id="a-dodge">Né được đòn phản</label>
        </fieldset>
        <fieldset>
          <legend>Bên bị đánh</legend>
          <label class="field">Binh chủng<select id="d-unit">${unitOptions('bbsung')}</select></label>
          <label class="field"><span>Máu còn <span class="hint" id="d-hint"></span></span><input type="number" id="d-hp" min="1" step="1" inputmode="numeric"></label>
          <label class="field">Đứng trên<select id="d-cell">${terrainOptions(1)}</select></label>
          <label class="check"><input type="checkbox" id="d-dodge">Né được đòn này</label>
        </fieldset>
      </div>
      <div class="result" id="calc-out" aria-live="polite"></div>
    </form>
  </section>

  <!-- ===================== 7 ===================== -->
  <section class="topic" id="di-chuyen">
    <div class="topic-head"><span class="topic-num">PHẦN 7</span><h2>Di chuyển và địa hình</h2></div>
    <p>Bốn kiểu di chuyển (I-353), thay cho phần di chuyển trong bảng khả năng theo loài (I-192). Số trong ô là số bước tốn để vào ô đó; ô gạch chéo là không vào được. Địa hình lấy theo bản nháp trong nhà (I-160).</p>
    <div class="scroll">
      <table class="sticky">
        <thead><tr><th scope="col">Ô</th><th scope="col" class="num">Chân</th><th scope="col" class="num">Bánh</th><th scope="col" class="num">Xích</th><th scope="col" class="num">Bay</th><th scope="col">Che chắn</th></tr></thead>
        <tbody>
${moveRows}
        </tbody>
      </table>
    </div>
    <ul class="plain">
      <li><b>Bộ binh</b> đi được mọi chỗ, kể cả leo đồ đạc (chậm) và chui gầm tủ. Gầm tủ là chỗ bộ binh trốn xe và máy bay.</li>
      <li><b>Xe bánh</b> nhanh trên sàn nhưng sa lầy trên thảm. <b>Xe xích</b> đi thảm bình thường nhưng không leo được gì.</li>
      <li><b>Quân bay</b> bay qua đồ đạc nhưng không chui gầm được, và không được che chắn.</li>
      <li><b>Nước</b> (I-365): bộ binh thường lội được, tốn 2 như đồ đạc (D-162, giống núi và sông với bộ binh ở game gốc; trước là 3); xe không vào được. Con vật có đặc tính bơi thì khác, xem <a href="#dac-tinh">phần 12</a>.</li>
      <li>So với bản nháp cũ: trước đây chỉ mèo leo được đồ đạc. Sau D-035 leo trèo là việc của kiểu di chuyển, không của loài.</li>
    </ul>
  </section>

  <!-- ===================== 8 ===================== -->
  <section class="topic" id="khac-che">
    <div class="topic-head"><span class="topic-num">PHẦN 8</span><h2>Khắc chế</h2></div>

    <h3>Ai đánh ai mất bao nhiêu phần trăm máu</h3>
    <p>Tính từ bảng vũ khí × lớp giáp và tổng máu ở phần 5. Bên đánh đủ quân, mục tiêu đứng trên sàn, không né. <b>Hàng là bên đánh, cột là bên bị đánh.</b> BB là bộ binh. Đây là thứ tab Khắc chế ở trang chi tiết binh chủng trong game lấy ra để hiện (I-318).</p>
    <div class="scroll">
      <table class="sticky nowrap">
        <thead><tr><th scope="col">Đánh ↓ · Bị đánh →</th>${pctHead}</tr></thead>
        <tbody>
${pctRows}
        </tbody>
      </table>
    </div>
    <ul class="legend" aria-label="Chú giải phần trăm máu mất">
      <li><span class="sw" style="background: var(--panel)"></span>– không đánh tới</li>
      <li><span class="sw" style="background: var(--h1-bg)"></span>dưới 15%</li>
      <li><span class="sw" style="background: var(--h2-bg)"></span>15% đến 29%</li>
      <li><span class="sw" style="background: var(--h3-bg)"></span>30% đến 44%</li>
      <li><span class="sw" style="background: var(--h4-bg)"></span>45% đến 59%</li>
      <li><span class="sw" style="background: var(--h5-bg)"></span>từ 60%</li>
    </ul>

    <h3>Các vòng khắc chế chính</h3>
    <figure class="k-map">
      <div class="k-scroll">
${kmap}
      </div>
      <figcaption>Sáu binh chủng chính (I-335). Mũi tên chỉ từ bên thắng sang bên thua. Vàng là bộ binh, cam là xe, xanh là không binh.</figcaption>
    </figure>
    <ul class="plain">
      <li><b>Vòng bộ binh và xe:</b> bộ binh súng thắng bộ binh chống giáp, bộ binh chống giáp thắng xe tăng, xe tăng thắng bộ binh súng.</li>
      <li><b>Vòng trên không:</b> máy bay thắng xe tăng, xe phòng không thắng máy bay, xe tăng thắng xe phòng không.</li>
      <li><b>Vòng bắn xa:</b> pháo binh thắng mọi quân đứng yên ở xa; xe trinh sát và máy bay lao tới hạ pháo binh.</li>
    </ul>
    <p>Không binh chủng nào thắng tất cả; mỗi loại có một khắc tinh rõ ràng.</p>

    <h3>Mạnh với ai, sợ ai</h3>
    <div class="scroll">
      <table class="sticky">
        <thead><tr><th scope="col">Binh chủng</th><th scope="col">Mạnh với</th><th scope="col">Sợ</th></tr></thead>
        <tbody>
${vsRows}
        </tbody>
      </table>
    </div>
    <p class="warn"><b>Một chỗ cần thử:</b> máy bay đánh trước xe phòng không thì sau đòn và đòn phản máy bay còn 140 máu, xe phòng không còn 120. Máy bay chỉ lời trong một đòn; tới lượt sau xe phòng không bắn lại 160 và hạ máy bay. Nếu chơi thử thấy máy bay vẫn quá mạnh thì giảm bom vào giáp nhẹ.</p>
  </section>

  <!-- ===================== 9 ===================== -->
  <section class="topic" id="item">
    <div class="topic-head"><span class="topic-num">PHẦN 9</span><h2>Vũ khí làm item (phase 5)</h2></div>
    <p>Theo ý item (I-171) và I-347: trong trận, mua cho một đội một món vũ khí để nó làm được việc vốn không làm được. Item tốn xăng (D-021). Mỗi quân một ô item (I-195). Số nháp (I-358):</p>
    <ul class="notes">
      <li class="note" style="--c: var(--c-story)">
        <span class="k">Tên lửa phòng không vác vai · 2 lần · 1 xăng</span>
        <h4>Pháo hoa cầm tay</h4>
        <p>Đội bộ binh bắn được quân bay như bộ binh phòng không.</p>
      </li>
      <li class="note" style="--c: var(--c-story)">
        <span class="k">Lựu đạn · 1 lần · 1 xăng</span>
        <h4>Trứng thối</h4>
        <p>Đòn kế tiếp bỏ qua che chắn của nhà mà mục tiêu đang đứng.</p>
      </li>
      <li class="note" style="--c: var(--c-story)">
        <span class="k">Mìn · 1 lần · 1 xăng</span>
        <h4>Bẫy chuột</h4>
        <p>Đặt ở một ô kề; quân mặt đất của địch đi vào thì dừng lại và mất 60 máu. Địch không thấy bẫy.</p>
      </li>
    </ul>
    <p class="muted">Hiệp đồng binh chủng (I-349) để dành: chỉ xét nếu chơi thử thấy người chơi hay cho từng quân đi lẻ.</p>
  </section>

  <!-- ===================== 10 ===================== -->
  <section class="topic" id="hoi-mau">
    <div class="topic-head"><span class="topic-num">PHẦN 10</span><h2>Hồi máu trên nhà theo thang mới</h2></div>
    <p>D-029 nói mỗi máu hồi tốn 10% giá quân. Thang cũ là đội 10 máu, nên "2 máu" là 2/10 đội. Thang mới là đội 300 máu, nên luật cần đổi đơn vị (I-327). Đề xuất (I-360): hồi theo phần mười tổng máu.</p>
    <ul class="plain">
      <li>Mỗi đầu lượt, quân đứng trên nhà phe mình hồi tối đa 2 phần mười tổng máu (nhà cứu thương 4 phần mười).</li>
      <li>Mỗi phần mười tốn 10% giá quân. Đây đúng là D-029 đổi sang thang mới.</li>
      <li>Ví dụ: xe tăng 360 máu giá 5 còn 210 máu, đứng trên nhà thường: hồi 72 máu lên 282, tốn 1 lương thực.</li>
      <li>Với giá theo thang nhỏ, 10% của giá 1 không ra số nguyên. Muốn tính gọn phải nhân nền kinh tế lên 10 lần (I-281).</li>
    </ul>
  </section>

  <!-- ===================== 11 ===================== -->
  <section class="topic" id="bo-ngo">
    <div class="topic-head"><span class="topic-num">PHẦN 11</span><h2>Còn bỏ ngỏ</h2></div>
    <ul class="notes">
      <li class="note open"><h4>Có thuỷ binh không, map nào có nước</h4>${tags(['I-169', 'I-339'])}</li>
      <li class="note open"><h4>Có tách trực thăng khỏi máy bay không</h4>${tags(['I-355'])}</li>
      <li class="note open"><h4>Số con làm tròn lên hay theo cách khác</h4>${tags(['I-325'])}</li>
      <li class="note open"><h4>Máu của nhà theo thang mới</h4>${tags(['I-327'])}</li>
      <li class="note open"><h4>Có nhân nền kinh tế lên 10 lần không</h4>${tags(['I-281', 'I-360'])}</li>
      <li class="note open"><h4>Con vật nào cho xe phòng không và các binh chủng mới</h4>${tags(['I-359'])}</li>
      <li class="note open"><h4>Tab Cường hoá cộng vào chỉ số nào, có trần không</h4>${tags(['I-185', 'I-201'])}</li>
      <li class="note open"><h4>Phe địch dùng binh chủng nào</h4>${tags(['I-142', 'I-143'])}</li>
      <li class="note open"><h4>Có thêm đặc tính con vật cho bộ binh không; bản gọn hay bản rộng</h4>${tags(['I-361', 'I-362'])}</li>
      <li class="note open"><h4>Bầy có nhiều loài cùng làm một binh chủng bộ binh thì loài nào ra trận</h4>${tags(['I-387', 'D-037'])}</li>
      <li class="note open"><h4>Công và thủ làm theo cách nào; có thêm chỉ số nào không</h4>${tags(['I-323', 'I-394 đến I-406'])}</li>
    </ul>
  </section>

  <!-- ===================== 12 ===================== -->
  <section class="topic" id="dac-tinh">
    <div class="topic-head"><span class="topic-num">PHẦN 12</span><h2>Đặc tính con vật cho bộ binh</h2></div>
    <span class="stamp">Đang xét · chưa chốt</span>

    <div class="answer" style="border-style: dashed">
      <p class="label">Ý tưởng (I-361)</p>
      <p style="margin-top: 0">Thêm đặc tính của con vật, chỉ cho bộ binh. Ví dụ rùa làm bộ binh: trên cạn mỗi lượt đi 2 ô, xuống nước đi 4 ô.</p>
      <p class="muted">Vì sao chỉ bộ binh là hợp lý: lính đi bộ thì cơ thể quyết định đi nhanh hay chậm, bơi hay leo. Lính ngồi trong xe tăng thì xe quyết định, con vật chỉ là người lái.</p>
    </div>

    <h3>Quy tắc đề xuất</h3>
    <ol class="steps">
      <li><b>Không đụng vào chiến đấu</b> (I-362). Vũ khí, lớp giáp, bảng sát thương giữ nguyên theo binh chủng. Rùa cầm bazooka đánh xe tăng y như chó cầm bazooka.</li>
      <li><b>Là một hàng bước tốn riêng</b> (I-363), thay hàng "Chân" ở phần 7. Không cần luật mới.</li>
      <li><b>Con nào cũng có đánh đổi</b> (I-364). Không con nào hơn hẳn con khác ở mọi map.</li>
      <li><b>Bản gọn trước:</b> con vật chỉ đổi di chuyển. <b>Bản rộng để sau:</b> đổi thêm số con × máu mỗi con, tức đổi tốc độ chiếm nhà. Nên làm bản gọn.</li>
    </ol>

    <h3>Ví dụ rùa viết thành số</h3>
    <p>Rùa có 4 bước. Ô cạn tốn 2, ô nước tốn 1. Ô sáng là tới được trong một lượt, ô mờ viền đứt là hết bước.</p>
    <div class="strips">
${strips}
    </div>
    <p>Đường lẫn cạn và nước tự tính được, không cần luật riêng. Khi chọn quân trong game, các ô đi tới được sáng lên, nên người chơi không phải tự nhẩm.</p>

    <h3>Bảng đặc tính nháp (I-367)</h3>
    <p>Số trong ô là bước tốn; ô gạch chéo là không vào được. Hàng đầu là bộ binh không có đặc tính, để so.</p>
    <div class="scroll">
      <table class="sticky">
        <thead><tr><th scope="col">Con vật</th><th scope="col" class="num">Bước</th><th scope="col" class="num">Sàn</th><th scope="col" class="num">Thảm</th><th scope="col" class="num">Gầm tủ</th><th scope="col" class="num">Đồ đạc</th><th scope="col" class="num">Nước</th><th scope="col">Giỏi</th><th scope="col">Đánh đổi</th></tr></thead>
        <tbody>
${animalRows}
        </tbody>
      </table>
    </div>
    <p>Bộ binh chống giáp, bộ binh súng máy và bộ binh súng cối có 2 bước thay vì 3. Khi ghép, giữ nguyên hàng bước tốn của con vật và trừ đi 1 bước, ví dụ rùa cầm bazooka có 3 bước.</p>
    <p>Mèo chỉ làm xe trinh sát và xe tăng (D-037) nên hàng mèo không dùng tới. Gợi ý chuyển đặc tính leo sang các loài vốn biết leo: thạch sùng, nhện, tắc kè hoa, khỉ (I-388).</p>

    <h3>Loài nào làm bộ binh (D-037)</h3>
    <div class="answer">
      <p class="label">Đã chốt</p>
      <p style="margin-top: 0"><b>Bầy mình không chọn con vật cho bộ binh trước trận. Mỗi loài giữ cố định binh chủng của nó ở mọi nơi</b> (I-372): kiến luôn là bộ binh súng và bộ binh phòng không, chó luôn là bộ binh chống giáp và xe phòng không, mèo luôn là xe trinh sát và xe tăng.</p>
      <p class="muted">Hai cách của I-366 (chọn con vật trước trận, mỗi cặp con vật và vũ khí là một quân riêng) đã loại.</p>
    </div>
    <ul class="plain">
      <li><b>Chỉ loài có binh chủng bộ binh mới cần đặc tính.</b> Mèo không bao giờ làm bộ binh nên hàng mèo ở bảng trên không dùng tới (I-388).</li>
      <li><b>Đặc tính thành công cụ của người làm màn, không còn là lựa chọn của người chơi.</b> Map nhiều nước mà quân mình có rùa thì người chơi tận dụng được, nhưng không tự đổi kiến thành rùa được.</li>
    </ul>

    <h3>Còn bỏ ngỏ: loài nào ra trận (I-387)</h3>
    <p>Bầy có nhiều loài cùng làm một binh chủng bộ binh thì loài nào ra trận? Cuối game bầy có 26 cặp loài và binh chủng bộ binh: bộ binh súng có kiến và chim sẻ; súng máy, chống giáp, phòng không, súng cối mỗi binh chủng 6 loài.</p>
    <div class="scroll">
      <table>
        <thead><tr><th scope="col">Cách</th><th scope="col">Luật</th><th scope="col">Nhận xét</th></tr></thead>
        <tbody>
          <tr><th scope="row">Màn chơi quyết định (nên chọn)</th><td>Cấu hình của mỗi màn ghi loài nào đảm nhận từng binh chủng. Mặc định là loài bầy nhà (kiến, vẹt, chó, hamster); loài vừa gia nhập được đưa vào các màn sau đó, trên map hợp với đặc tính của nó</td><td>Không thêm màn hình chọn nào. Loài mới gia nhập có đất dụng võ (I-369)</td></tr>
          <tr><th scope="row">Loài mới thay hẳn loài cũ</th><td>Chim sẻ gia nhập thì từ đó bộ binh súng là chim sẻ</td><td>Đơn giản, nhưng mất dần các loài quen như kiến</td></tr>
          <tr><th scope="row">Mỗi cặp là một quân trong menu gọi quân</th><td>Bộ binh súng kiến, bộ binh súng chim sẻ, ... là các quân riêng</td><td>Người chơi lại được chọn, ngược với D-037; menu dài tới 26 dòng bộ binh</td></tr>
        </tbody>
      </table>
    </div>

    <h3>Cần để ý</h3>
    <ul class="plain">
      <li><b>Map phải có đất cho đặc tính</b> (I-369). Map không có nước thì rùa chỉ là bộ binh chậm. Vùng nào mở con vật nào thì map của vùng đó nên có nhiều loại ô hợp với nó.</li>
      <li><b>Gặp đặc tính ở phe địch trước</b> (I-389). Loài giữ cố định binh chủng ở mọi nơi, nên ở vùng 13, rùa của phe bản địa vác bazooka bơi nhanh trong nước; thắng vùng thì rùa gia nhập và bơi cho mình. Người chơi học đặc tính khi bị nó đánh, rồi mới được dùng.</li>
      <li><b>Hiện đặc tính rõ:</b> một biểu tượng nhỏ trên quân (sóng nước cho rùa) và một dòng "Giỏi / Đánh đổi" ở trang chi tiết.</li>
      <li><b>Đặc tính theo nhóm</b> (I-390): leo, bơi, chạy, chui; mỗi loài bộ binh thuộc một nhóm hoặc không có. Bảng nháp ở trên đã khớp: kiến chui, rùa bơi, chó chạy, mèo leo. Người chơi chỉ nhớ bốn biểu tượng thay vì từng loài.</li>
      <li><b>Để dành (I-368):</b> đặc tính chiến đấu gắn với địa hình, ví dụ rùa đứng trong nước được thêm 2 điểm che chắn. Chỉ xét sau khi thử đặc tính di chuyển.</li>
      <li><b>Chạm tới D-035:</b> D-035 nói con vật chỉ là hình ảnh. Nếu chốt ý này thì cần một quyết định mới: với bộ binh, con vật có thêm đặc tính di chuyển, khắc chế vẫn giữa các binh chủng.</li>
    </ul>
  </section>

${faunaSection(esc)}  <footer>
    <p>Bản xem bằng trình duyệt của <a href="thiet-ke/units.md">units.md</a>. Nguồn số liệu là units.md: sửa số thì sửa cả hai file.</p>
    <p>Liên quan: <a href="brainstorm.html#binh-chung-that">bảng brainstorm, chủ đề 14</a> · <a href="animals.html">thẻ từng con vật</a> · <a href="ideas.md">sổ ý tưởng</a> · <a href="decisions.md">nhật ký quyết định</a> · <a href="thiet-ke/game-design.md">bản thiết kế tổng</a></p>
  </footer>
</div>

<script>
// Dữ liệu cho phần "Thử một đòn". Cùng số với các bảng ở trên và với units.md.
const UNITS_DATA = ${JSON.stringify(calcData, null, 0)};

(function () {
  const D = UNITS_DATA;
  const $ = id => document.getElementById(id);
  const unitOf = key => D.units.find(u => u.key === key);
  const num = n => Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0+$/, '').replace(/\\.$/, '').replace('.', ',');
  const lower = s => s.charAt(0).toLowerCase() + s.slice(1);
  const countOf = (u, hp) => Math.ceil(hp / u.hpPer);

  // Một đòn: trả về các dòng giải thích và sát thương
  function hit(att, attHp, def, cell, dodged) {
    const w = D.weapons[att.weapon];
    const base = w.dmg[def.armor];
    const lines = [];
    if (base == null) return { none: true, lines: [w.name + ' không đánh tới quân ' + lower(D.armors[def.armor]) + '.'] };
    lines.push('Số gốc: ' + w.name + ' vào ' + lower(D.armors[def.armor]) + ' = ' + base);
    const n = countOf(att, attHp);
    let v = base * n / att.count;
    lines.push('Theo số ' + att.word + ': × ' + n + ' / ' + att.count + ' = ' + num(v));
    if (def.move === 'bay') {
      lines.push('Che chắn: quân bay không được che chắn');
    } else if (cell.cover > 0) {
      v = v * (1 - 0.1 * cell.cover);
      lines.push('Che chắn: ' + lower(cell.name) + ' ' + cell.cover + ' điểm, × ' + num(1 - 0.1 * cell.cover) + ' = ' + num(v));
    } else {
      lines.push('Che chắn: ' + lower(cell.name) + ' không có');
    }
    if (dodged) {
      v = v * (1 - def.reduce / 100);
      lines.push('Né được: giảm ' + def.reduce + '%, còn ' + num(v));
    } else {
      lines.push('Không né');
    }
    const d = Math.round(v);
    lines.push('Làm tròn: ' + d);
    return { d: d, lines: lines };
  }

  function left(u, hp, d) {
    const rest = Math.max(0, hp - d);
    if (rest === 0) return u.name + ' bị diệt.';
    const pct = Math.round(100 * d / hp);
    return u.name + ' mất ' + d + ' máu (' + pct + '% máu đang có), còn ' + rest + ' máu, ' + countOf(u, rest) + ' ' + u.word + '.';
  }

  function cellWarn(u, cell) {
    const cost = D.cells[cell.cell][u.move];
    return cost == null ? u.name + ' không vào được ô ' + lower(cell.name) + '; số dưới đây chỉ để tham khảo.' : '';
  }

  function list(lines) {
    const ol = document.createElement('ol');
    lines.forEach(t => { const li = document.createElement('li'); li.textContent = t; ol.appendChild(li); });
    return ol;
  }
  function para(text, cls) {
    const p = document.createElement('p');
    p.textContent = text;
    if (cls) p.className = cls;
    return p;
  }
  function head(text) {
    const h = document.createElement('h4');
    h.textContent = text;
    return h;
  }

  function syncHp(side) {
    const u = unitOf($(side + '-unit').value);
    const total = u.count * u.hpPer;
    const input = $(side + '-hp');
    input.max = total;
    let hp = parseInt(input.value, 10);
    if (!(hp >= 1)) hp = total;
    if (hp > total) hp = total;
    input.value = hp;
    $(side + '-hint').textContent = '(tối đa ' + total + ', đang là ' + countOf(u, hp) + ' ' + u.word + ')';
    return hp;
  }

  function render() {
    const att = unitOf($('a-unit').value);
    const def = unitOf($('d-unit').value);
    const aHp = syncHp('a');
    const dHp = syncHp('d');
    const aCell = D.terrain[+$('a-cell').value];
    const dCell = D.terrain[+$('d-cell').value];
    const out = $('calc-out');
    out.replaceChildren();

    [cellWarn(att, aCell), cellWarn(def, dCell)].filter(Boolean).forEach(t => out.appendChild(para(t, 'warn')));

    out.appendChild(head(att.name + ' đánh ' + lower(def.name)));
    const first = hit(att, aHp, def, dCell, $('d-dodge').checked);
    out.appendChild(list(first.lines));
    if (first.none) return;
    out.appendChild(para(left(def, dHp, first.d), 'sum'));

    const dRest = Math.max(0, dHp - first.d);
    out.appendChild(head('Phản đòn'));
    let why = '';
    if (dRest === 0) why = def.name + ' đã bị diệt nên không phản đòn.';
    else if (att.range > 1) why = att.name + ' bắn xa nên không bị phản đòn.';
    else if (def.range > 1) why = def.name + ' bắn xa, không đánh được quân đứng sát nên không phản đòn.';
    if (why) { out.appendChild(para(why)); return; }
    const back = hit(def, dRest, att, aCell, $('a-dodge').checked);
    out.appendChild(list(back.lines));
    if (back.none) { out.appendChild(para(def.name + ' không phản đòn được.')); return; }
    out.appendChild(para(left(att, aHp, back.d), 'sum'));
  }

  ['a-unit', 'd-unit'].forEach(id => $(id).addEventListener('change', () => {
    $(id.charAt(0) + '-hp').value = '';
    render();
  }));
  ['a-hp', 'd-hp', 'a-cell', 'd-cell', 'a-dodge', 'd-dodge'].forEach(id => $(id).addEventListener('change', render));
  ['a-hp', 'd-hp'].forEach(id => $(id).addEventListener('input', () => { if ($(id).value !== '') render(); }));
  $('calc').addEventListener('submit', e => e.preventDefault());
  $('calc').hidden = false;
  render();
})();
</script>
</body>
</html>
`;

fs.writeFileSync(OUT, require('./doc-links.js').finish(html, 'units.html'));
console.log('wrote', OUT, html.length, 'chars');
