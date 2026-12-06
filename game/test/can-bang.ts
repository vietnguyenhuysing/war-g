// Bảng mục tiêu cân bằng (I-687, D-154). Mỗi mục tiêu là một câu "phải đúng" về đánh nhau, kiểm bằng đúng luật của game (rules.ts):
// đủ quân, đứng trên sàn trơn, có né, giả lập nhiều lần với số ngẫu nhiên cố định (chạy lại ra y hệt).
// Đổi chỉ số ở trang Chỉ số đơn vị rồi chạy: npm run can-bang (game/) để cập nhật bảng trong doc/thiet-ke/can-bang.md,
// và npm test để bài thử báo mục tiêu nào bị vỡ.
import { SIDES, SPECIES, speciesById } from '../src/core/data';
import { MapDef, stateFromMap } from '../src/core/mapdef';
import { State, Unit, attack, canHit, forecast, maxHp, spawn } from '../src/core/rules';
import { seeded } from '../src/core/ai';

const N = 2000; // số lần giả lập mỗi trận

/** Bản đồ toàn sàn trơn, không nhà, để đánh thử. */
function field(): State {
  const m: MapDef = {
    id: 'can-bang', name: 'Sàn thử', region: null, stage: null, variant: 'chung', w: 9, h: 9,
    terrain: Array.from({ length: 9 }, () => '.'.repeat(9)), buildings: [], units: [],
    startFood: { 'trong-nha': 0, 'ngoai-vuon': 0 }, startFuel: { 'trong-nha': 0, 'ngoai-vuon': 0 },
    turnLimit: 99, canBuild: { 'trong-nha': [], 'ngoai-vuon': [] }, aiBuy: false, win: '', note: '',
  };
  const s = stateFromMap(m);
  s.fog = false;
  return s;
}

/** Cho a đánh d (đặt lượt đúng phe a). Trả về false nếu a không đánh được d. */
function hitOnce(s: State, a: Unit, d: Unit, rng: () => number): boolean {
  if (!canHit(a, d)) return false;
  s.side = a.side; a.done = false; a.fresh = false;
  return !!attack(s, a, d, rng);
}

/** Đấu tay đôi tới chết (tối đa 30 đòn). first đánh trước. Trả về tỉ lệ first thắng (0 đến 1). */
export function duel(first: string, second: string): number {
  let win = 0;
  for (let i = 0; i < N; i++) {
    const rng = seeded(i + 1), s = field();
    const a = spawn(s, first, 'trong-nha', 3, 4), b = spawn(s, second, 'ngoai-vuon', 4, 4);
    let turn = 0;
    while (a.hp > 0 && b.hp > 0 && turn < 30) {
      const [x, y] = turn % 2 === 0 ? [a, b] : [b, a];
      hitOnce(s, x, y, rng);
      turn++;
    }
    if (b.hp <= 0 && a.hp > 0) win++;
  }
  return win / N;
}

/** k đội loài att (đủ quân) đánh lần lượt 1 đội def (đủ quân) trong cùng một lượt. Trả về tỉ lệ hạ được. */
export function gangKill(att: string, k: number, def: string): number {
  let kill = 0;
  const spots = [[3, 4], [5, 4], [4, 3], [4, 5]];
  for (let i = 0; i < N; i++) {
    const rng = seeded(i + 1), s = field();
    const d = spawn(s, def, 'ngoai-vuon', 4, 4);
    for (let j = 0; j < k && d.hp > 0; j++) hitOnce(s, spawn(s, att, 'trong-nha', spots[j][0], spots[j][1]), d, rng);
    if (d.hp <= 0) kill++;
  }
  return kill / N;
}

/** k đội loài att đánh 1 đội def qua nhiều lượt (def đánh lại đội yếu nhất giữa các lượt). Trả về tỉ lệ hạ được trong `rounds` lượt của att. */
export function gangKillIn(att: string, k: number, def: string, rounds: number): number {
  let kill = 0;
  const spots = [[3, 4], [5, 4], [4, 3], [4, 5]];
  for (let i = 0; i < N; i++) {
    const rng = seeded(i + 1), s = field();
    const d = spawn(s, def, 'ngoai-vuon', 4, 4);
    const as = Array.from({ length: k }, (_, j) => spawn(s, att, 'trong-nha', spots[j][0], spots[j][1]));
    for (let r = 0; r < rounds && d.hp > 0; r++) {
      for (const a of as) if (a.hp > 0 && d.hp > 0) hitOnce(s, a, d, rng);
      const alive = as.filter(a => a.hp > 0).sort((x, y) => x.hp - y.hp);
      if (d.hp > 0 && alive[0]) hitOnce(s, d, alive[0], rng);
    }
    if (d.hp <= 0) kill++;
  }
  return kill / N;
}

/** Đòn đau nhất (đủ quân, không né, trên sàn) giữa mọi cặp loài thường: phần trăm máu bên bị đánh. */
export function hardestHit(): { pct: number; who: string } {
  const ids = ['kien', 'chuot-cong', 'cho', 'soc', 'meo', 'gau-meo', 'vet', 'chim-se', 'bo-cau', 'ngong'];
  let best = { pct: 0, who: '' };
  for (const a of ids) for (const d of ids) {
    if (speciesById(a).side === speciesById(d).side) continue; // cùng phe thì không bao giờ đánh nhau (ví dụ vẹt nhỏ và bồ câu đều của Trong nhà)
    const s = field();
    const x = spawn(s, a, 'trong-nha', 3, 4), y = spawn(s, d, 'ngoai-vuon', 4, 4);
    if (!canHit(x, y)) continue;
    const f = forecast(s, x, y), pct = (f.dmg / maxHp(speciesById(d))) * 100;
    if (pct > best.pct) best = { pct, who: `${speciesById(a).name} đánh ${speciesById(d).name}` };
  }
  return best;
}

/**
 * Loài id sau khi nâng cấp: máu mỗi con và Công +p%, Thủ +t (trang Nâng cấp: phe mình tối đa +37% và Thủ +5, nhánh Lì của bộ binh thêm Thủ +5;
 * địch mỗi cấp +3%, cấp 14 là +39%). Thêm tạm vào danh sách loài dưới một id riêng, trả về id đó.
 */
export function boosted(id: string, p: number, t = 0): string {
  const S = speciesById(id), nid = `${id}+${p}+${t}`;
  if (!SPECIES.some(x => x.id === nid)) SPECIES.push({ ...S, id: nid, mauCon: S.mauCon * (1 + p / 100), cong: S.cong * (1 + p / 100), thu: S.thu + t });
  return nid;
}

const name = (id: string) => speciesById(id.split('+')[0]).name;
const pct = (v: number) => `${Math.round(v * 100)}%`;

export interface Goal {
  nhom: string;
  text: string; // câu mục tiêu
  can: string; // ngưỡng, ghi bằng lời
  run: () => { ok: boolean; now: string };
}

/** Mọi trận "bên này đánh trước phải thắng ít nhất p" giữa các loài trong hai danh sách. */
const allWin = (a: string[], b: string[], p: number) => () => {
  const r = a.flatMap(x => b.map(y => ({ x, y, v: duel(x, y) })));
  const worst = r.reduce((m, t) => (t.v < m.v ? t : m));
  return { ok: worst.v >= p, now: `thấp nhất ${pct(worst.v)} (${name(worst.x)} đánh ${name(worst.y)})` };
};
const allLose = (a: string[], b: string[], p: number) => () => {
  const r = a.flatMap(x => b.map(y => ({ x, y, v: duel(x, y) })));
  const worst = r.reduce((m, t) => (t.v > m.v ? t : m));
  return { ok: worst.v <= p, now: `cao nhất ${pct(worst.v)} (${name(worst.x)} đánh ${name(worst.y)})` };
};

const BO_BINH = ['kien', 'chuot-cong'], JEEP = ['cho', 'soc'], TANG = ['meo', 'gau-meo'], BAY = ['vet', 'chim-se'];

export const GOALS: Goal[] = [
  // ---- Vòng khắc chế: đúng với mọi con, kể cả con nhẹ ----
  { nhom: 'Vòng khắc chế', text: 'Xe tăng (mèo, gấu mèo) đánh trước thì thắng xe jeep (chó, sóc)', can: 'mọi trận từ 95%', run: allWin(TANG, JEEP, 0.95) },
  { nhom: 'Vòng khắc chế', text: 'Xe jeep (chó, sóc) đánh trước thì thắng trực thăng (vẹt nhỏ, chim sẻ)', can: 'mọi trận từ 90%', run: allWin(JEEP, BAY, 0.9) },
  { nhom: 'Vòng khắc chế', text: 'Trực thăng (vẹt nhỏ, chim sẻ) đánh trước thì thắng xe tăng (mèo, gấu mèo), vì xe tăng không bắn được quân bay', can: 'mọi trận từ 95%', run: allWin(BAY, TANG, 0.95) },
  { nhom: 'Vòng khắc chế', text: 'Xe jeep (chó, sóc) đánh trước thì thắng bộ binh (kiến, chuột)', can: 'mọi trận từ 95%', run: allWin(JEEP, BO_BINH, 0.95) },
  { nhom: 'Vòng khắc chế', text: 'Bộ binh (kiến, chuột) một đội đánh trước cũng không thắng nổi xe (xe jeep, xe tăng)', can: 'mọi trận tới 10%', run: allLose(BO_BINH, [...JEEP, ...TANG], 0.1) },
  // ---- Trong cặp: con nặng thắng khi đụng mặt (D-054), trừ cặp đã chốt là "ai đánh trước thắng" ----
  { nhom: 'Trong cặp', text: 'Chó đánh trước thì thắng sóc (chó là con nặng)', can: 'từ 90%', run: () => { const v = duel('cho', 'soc'); return { ok: v >= 0.9, now: pct(v) }; } },
  { nhom: 'Trong cặp', text: 'Vẹt nhỏ đánh trước thì thắng chim sẻ (vẹt nhỏ là con nặng)', can: 'từ 90%', run: () => { const v = duel('vet', 'chim-se'); return { ok: v >= 0.9, now: pct(v) }; } },
  { nhom: 'Trong cặp', text: 'Gấu mèo đánh trước thì thắng mèo (gấu mèo là con nặng)', can: 'từ 70%', run: () => { const v = duel('gau-meo', 'meo'); return { ok: v >= 0.7, now: pct(v) }; } },
  { nhom: 'Trong cặp', text: 'Kiến và chuột: bên nào đánh trước thì thắng (D-151)', can: 'cả hai chiều từ 85%', run: () => { const a = duel('kien', 'chuot-cong'), b = duel('chuot-cong', 'kien'); return { ok: a >= 0.85 && b >= 0.85, now: `kiến trước ${pct(a)}, chuột trước ${pct(b)}` }; } },
  // ---- Bu đông, số đòn ----
  { nhom: 'Bu đông', text: '2 đội kiến đủ quân hạ được 1 đội chuột đủ quân đứng trên sàn trong 1 lượt (D-151)', can: 'từ 85% (phần thiếu là chuột né)', run: () => { const v = gangKill('kien', 2, 'chuot-cong'); return { ok: v >= 0.85, now: pct(v) }; } },
  { nhom: 'Bu đông', text: '3 đội kiến hạ được 1 đội chuột trong 1 lượt (màn 1)', can: 'từ 95%', run: () => { const v = gangKill('kien', 3, 'chuot-cong'); return { ok: v >= 0.95, now: pct(v) }; } },
  { nhom: 'Bu đông', text: '2 đội mèo hạ được 1 gấu mèo trong 2 lượt của mèo (màn 4, D-069)', can: 'từ 95%', run: () => { const v = gangKillIn('meo', 2, 'gau-meo', 2); return { ok: v >= 0.95, now: pct(v) }; } },
  { nhom: 'Bu đông', text: '1 đội mèo không hạ nổi gấu mèo một mình trong 2 lượt (con nhẹ phải đánh dồn)', can: 'tới 10%', run: () => { const v = gangKillIn('meo', 1, 'gau-meo', 2); return { ok: v <= 0.1, now: pct(v) }; } },
  // ---- Sau nâng cấp: nâng tối đa cũng không phá vòng khắc chế ----
  { nhom: 'Sau nâng cấp', text: 'Kiến nâng tối đa (+37% máu và Công, Thủ +5) đánh trước vẫn không thắng xe tăng (mèo, gấu mèo) chưa nâng cấp', can: 'mọi trận tới 10%', run: allLose([boosted('kien', 37, 5)], TANG, 0.1) },
  { nhom: 'Sau nâng cấp', text: 'Kiến nâng tối đa đánh trước vẫn không thắng chó chưa nâng cấp', can: 'tới 10%', run: allLose([boosted('kien', 37, 5)], ['cho'], 0.1) },
  { nhom: 'Sau nâng cấp', text: 'Kiến nâng đầy ở vùng 1 (+8% máu và Công, Thủ +5) đánh trước vẫn không thắng xe jeep, xe tăng bản Dễ', can: 'mọi trận tới 10%', run: allLose([boosted('kien', 8, 5)], [...JEEP, ...TANG], 0.1) },
  // ---- Giới hạn chung ----
  { nhom: 'Giới hạn', text: 'Không đòn nào (đủ quân, không né, trên sàn) hạ trọn một đội đầy máu', can: 'đòn đau nhất dưới 100%', run: () => { const h = hardestHit(); return { ok: h.pct < 100, now: `${Math.round(h.pct)}% (${h.who})` }; } },
  {
    nhom: 'Giá', text: 'Trong mỗi cặp đánh nhau, con nhẹ rẻ hơn con nặng (máy bay vận chuyển không chia nặng nhẹ, bồ câu và ngỗng cùng giá, D-223)', can: 'cả 4 cặp',
    run: () => {
      const pairs = [['kien', 'chuot-cong'], ['soc', 'cho'], ['meo', 'gau-meo'], ['chim-se', 'vet']];
      const bad = pairs.filter(([l, h]) => speciesById(l).gia >= speciesById(h).gia).map(([l, h]) => `${name(l)} ${speciesById(l).gia} / ${name(h)} ${speciesById(h).gia}`);
      return { ok: bad.length === 0, now: bad.length ? 'sai: ' + bad.join('; ') : 'đúng cả 4 cặp' };
    },
  },
];

void SIDES;
