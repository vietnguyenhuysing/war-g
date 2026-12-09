// Tìm lời giải màn 7 (màn câu đố, I-684): mỗi lượt của người chơi, thử nhiều cách đi (máy đánh với độ nhiễu khác nhau),
// mỗi cách đánh tiếp tới hết ván nhiều lần với số ngẫu nhiên khác nhau, chọn cách thắng nhiều nhất. Né ngẫu nhiên lúc chọn
// và lúc đi thật là khác nhau, nên không "chọn may".
//   cd game && npx vite-node scripts/giai-man-7.ts -- [số ván=10] [số cách mỗi lượt=40] [số lần đánh thử=8] [--ban=kho|sieu-kho]
import { AI_CONFIG, AiAction, applyAction, nextAction, seeded } from '../src/core/ai';
import { capDichPhanTram, emptyBoost } from '../src/core/data';
import { STAGES, Tier, stageTier } from '../src/core/maps';
import { capDichOf, stateFromMap } from '../src/core/mapdef';
import { Rng, State, clone, endTurn, sp } from '../src/core/rules';

const num = process.argv.slice(2).filter(a => /^\d+$/.test(a)).map(Number);
const [GAMES = 10, K = 40, R = 8] = num;
const ban = (process.argv.find(a => a.startsWith('--ban='))?.slice(6) ?? 'thuong') as Tier;
const luot = Number(process.argv.find(a => a.startsWith("--luot="))?.slice(7) ?? 0); // thử giới hạn lượt khác
const m0 = stageTier(STAGES.find(x => x.stage === 7)!, ban); // bản Khó, Siêu khó: bản đồ riêng nếu có
const them = process.argv.find(a => a.startsWith("--them="))?.slice(7); // thử thêm quân địch giữ chỗ: loài@x,y;loài@x,y
const bo = process.argv.find(a => a.startsWith("--bo="))?.slice(5); // thử bỏ quân ở ô: x,y;x,y
let m = luot ? { ...m0, turnLimit: luot } : m0;
if (bo) m = { ...m, units: m.units.filter(u => !bo.split(";").includes(`${u.x},${u.y}`)) };
if (them) m = { ...m, units: [...m.units, ...them.split(";").map(t => { const [sp, xy] = t.split("@"); const [x, y] = xy.split(",").map(Number); return { sp, x, y, ai: "giu-cho" as const }; })] };
// Người chơi nâng cấp vừa phải (như bảng độ khó, D-270): quân mình cộng máu và Công đúng bằng phần cấp địch; --nguoi=thieu: chưa nâng cấp
const nguoi = process.argv.find(a => a.startsWith('--nguoi='))?.slice(8) ?? 'chuan';
const nguoiBoost = (cap: number) => {
  const b = emptyBoost(), p = nguoi === 'thieu' ? 0 : capDichPhanTram(cap);
  for (const k of ['Bộ binh', 'Xe jeep', 'Xe tăng', 'Trực thăng', 'Máy bay vận chuyển']) { b.mau[k] = p; b.cong[k] = p; }
  return b;
};
console.log(`Bản đồ: ${m.id}`);
const ME = 'trong-nha';
const JITTERS = [25, 120, 300, 700, 1500];

/** Máy chơi trọn lượt của phe đang đi với độ nhiễu cho trước; trả về các nước đã đi. */
function playTurn(s: State, rng: Rng, jitter: number): AiAction[] {
  const keep = AI_CONFIG.jitter;
  AI_CONFIG.jitter = jitter;
  const side = s.side, acts: AiAction[] = [];
  try {
    for (let i = 0; i < 100 && !s.winner && s.side === side; i++) {
      const a = nextAction(s, rng);
      acts.push(a);
      applyAction(s, a, rng);
      if (a.k === 'end') break;
    }
    if (!s.winner && s.side === side) endTurn(s);
  } finally { AI_CONFIG.jitter = keep; }
  return acts;
}

/** Đi lại các nước đã chọn (nước nào không còn hợp lệ thì quân đó đứng chờ, xem applyAction). */
function replay(s: State, acts: AiAction[], rng: Rng, log?: string[]) {
  const side = s.side;
  for (const a of acts) {
    if (s.winner || s.side !== side) break;
    if (log && a.k === 'unit') {
      const u = s.units.find(x => x.uid === a.uid);
      const t = a.then, d = t.t === 'attack' ? s.units.find(x => x.uid === t.target) : undefined;
      if (u) log.push(`${sp(u).name} (${u.x + 1},${u.y + 1}) → (${a.x + 1},${a.y + 1})` + (t.t === 'attack' && d ? `, đánh ${sp(d).name} ở (${d.x + 1},${d.y + 1})` : t.t === 'capture' ? ', chiếm nhà' : ', chờ'));
    }
    applyAction(s, a, rng);
    if (a.k === 'end') break;
  }
  if (!s.winner && s.side === side) endTurn(s);
}

const rollout = (s: State, rng: Rng) => { for (let i = 0; i < 40 && !s.winner; i++) playTurn(s, rng, 25); return s.winner === ME; };
const progress = (s: State) => s.buildings.reduce((t, b) => t + (b.owner === ME ? 1 : (45 - b.hp) / 45 * 0.6), 0);

let seedN = 1;
function plan(s: State): AiAction[] {
  let best: { acts: AiAction[]; score: number } | null = null;
  for (let k = 0; k < K; k++) {
    const c = clone(s);
    const acts = playTurn(c, seeded(seedN++), JITTERS[k % JITTERS.length]);
    let wins = 0, prog = 0;
    for (let r = 0; r < R; r++) {
      const t = clone(s), rng = seeded(seedN++);
      replay(t, acts, rng);
      prog += progress(t);
      if (rollout(t, rng)) wins++;
    }
    const score = wins / R + 0.02 * prog / R;
    if (!best || score > best.score) best = { acts, score };
  }
  return best!.acts;
}

let won = 0;
const t0 = Date.now();
let sample: string[] | null = null;
for (let g = 0; g < GAMES; g++) {
  const s = stateFromMap(m, nguoiBoost(capDichOf(m)), []), real = seeded(900000 + g), log: string[] = [];
  while (!s.winner) {
    if (s.side === ME) {
      log.push(`— Vòng ${s.round}`);
      replay(s, plan(s), real, log);
    } else playTurn(s, real, 25);
  }
  if (s.winner === ME) { won++; if (!sample) sample = [...log, `Thắng ở vòng ${s.round}`]; }
  console.log(`ván ${g + 1}: ${s.winner === ME ? 'thắng' : 'thua'} ở vòng ${s.round} [${((Date.now() - t0) / 1000).toFixed(0)}s]`);
}
console.log(`\nBộ giải thắng ${won}/${GAMES} ván (${Math.round((won / GAMES) * 100)}%)`);
if (sample) console.log('\nMột ván thắng:\n' + sample.join('\n'));
