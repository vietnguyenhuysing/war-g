// Bảng độ khó (D-186, D-195): giả lập từng màn, từng bản (Thường, Khó, Siêu khó) với "người chơi chuẩn", so với tỉ lệ thắng mục tiêu,
// tỉ lệ hoà tối đa và số vòng tối đa của ván thắng,
// ghi bảng vào doc/thiet-ke/do-kho.md giữa hai dấu <!--ket-qua--> và <!--/ket-qua-->.
//   cd game && npm run do-kho                  (mặc định màn 2 đến 10, 40 ván mỗi bản)
//   cd game && npm run do-kho -- 4 5 --van=60   (chỉ chạy vài màn: các màn khác giữ dòng cũ trong bảng)
//   cd game && npm run do-kho -- 4 5 --muc=2    (thử mọi bản ở một mức máy (D-187), chỉ in ra, không ghi vào trang)
//   cd game && npm run do-kho -- 4 5 --muc=2 --so=armyLead:2,buysPerTurn:1   (thử đổi số của mức đó, chỉ in ra)
//   cd game && npm run do-kho -- 6 --tu=5        (thử cho máy chỉ gọi quân từ vòng 5, chỉ in ra)
//   cd game && npm run do-kho -- 4 5 --cap=1       (đo như chưa có cấp địch: mọi bản địch cấp 1, chỉ in ra)
//   cd game && npm run do-kho -- 4 5 --nguoi=thieu  (người chơi chưa nâng cấp gì, đánh với địch có cấp, chỉ in ra)
// Người chơi chuẩn: máy chơi thay người, nâng cấp vừa phải (D-186): quân mình được cộng máu và Công đúng bằng phần cấp địch của bản (D-082, D-108),
// nên bản Thường (địch cấp 1) là không nâng cấp gì. Mỗi lượt gọi tối đa 1 quân, không giới hạn tổng số quân.
// Từ khi đã thắng thế (giữ từ 3/4 số nhà) thì gọi thả cửa, như người thật dồn quân kết thúc ván (D-197).
// (Thêm giới hạn "không đông hơn địch quá N con" thì hai bên máy ghìm nhau tới hết 99 vòng, không giống người thật.)
// Đây là ước lượng: người thật chơi khác máy, nên số chính xác vẫn phải chơi thử.
import fs from 'node:fs';
import path from 'node:path';
import { AI_CONFIG, runAiTurn, seeded } from '../src/core/ai';
import { SPECIES, capDichPhanTram, emptyBoost } from '../src/core/data';
import { STAGES, TIERS, TIER_NAME, Tier, hasTiers, isStandIn, stageTier } from '../src/core/maps';
import { capDichOf, levelOf, stateFromMap } from '../src/core/mapdef';

/** Tỉ lệ thắng mục tiêu của từng bản (D-186), tính theo phần trăm. */
export const TARGET: Record<Tier, { aim: number; lo: number; hi: number }> = {
  thuong: { aim: 90, lo: 85, hi: 95 },
  kho: { aim: 80, lo: 75, hi: 85 },
  'sieu-kho': { aim: 50, lo: 40, hi: 60 },
};
/** Hoà (hết lượt mà chưa ai thắng) tối đa, theo phần trăm (D-195, I-758): hoà nhiều là ván lê thê, không phải ván khó. */
export const DRAW_MAX = 10;
/** Số vòng trung bình tối đa của ván thắng, từng bản (D-195, I-759). Bản khó được dài hơn một chút, không được lê thê. */
export const ROUNDS_MAX: Record<Tier, number> = { thuong: 20, kho: 25, 'sieu-kho': 30 };
/** Vòng ngã ngũ (D-196, I-763): vòng đầu tiên bên mình giữ từ chừng này phần số nhà trở lên. Chỉ đo, không chấm đạt hay không. */
export const DECIDED_SHARE = 0.75;
const PLAYER = { buysPerTurn: 1, armyLead: 99 }; // người chơi chuẩn
const PLAYER_AHEAD = { buysPerTurn: 99, armyLead: 99 }; // người chơi chuẩn đã thắng thế (giữ từ DECIDED_SHARE số nhà): gọi thả cửa như người thật (D-197)

const args = process.argv.slice(2).filter(a => a !== '--');
const van = Number(args.find(a => a.startsWith('--van='))?.slice(6) ?? 40);
const muc = Number(args.find(a => a.startsWith('--muc='))?.slice(6) ?? 0) as 0 | 1 | 2 | 3;
const so = args.find(a => a.startsWith('--so='))?.slice(5);
if (so && muc) for (const kv of so.split(",")) { const [k, v] = kv.split(":"); ((AI_CONFIG.levels[muc] ??= {} as never) as Record<string, number>)[k] = Number(v); }
const tu = Number(args.find(a => a.startsWith('--tu='))?.slice(5) ?? 0); // thử: máy chỉ gọi quân từ vòng này
const banOnly = args.find(a => a.startsWith('--ban='))?.slice(6) as Tier | undefined; // thử: chỉ đo bản này
const buoc = Number(args.find(a => a.startsWith('--buoc='))?.slice(7) ?? 0); // thử: mọi quân (trừ trùm) đi thêm chừng này ô, chỉ in ra
if (buoc) for (const S of SPECIES) if (!S.boss && (!args.includes('--cham') || S.buoc <= 4)) S.buoc += buoc; // --cham: chỉ quân đi tối đa 4 ô
const them = args.find(a => a.startsWith('--them='))?.slice(7);
const bo = args.find(a => a.startsWith('--bo='))?.slice(5);
const chiem = args.find(a => a.startsWith('--chiem='))?.slice(8);
const nguoi = args.find(a => a.startsWith('--nguoi='))?.slice(8) ?? 'chuan'; // chuan: nâng cấp bằng phần địch cộng; thieu: chưa nâng cấp gì
/** Người chơi nâng cấp vừa phải: máu và Công mọi binh chủng cộng đúng phần cấp địch của bản đồ (D-082, D-108). */
const nguoiBoost = (cap: number) => {
  const b = emptyBoost(), p = nguoi === 'thieu' ? 0 : capDichPhanTram(cap);
  for (const k of ['Bộ binh', 'Xe jeep', 'Xe tăng', 'Trực thăng', 'Máy bay vận chuyển']) { b.mau[k] = p; b.cong[k] = p; }
  return b;
};
const capGhi = args.find(a => a.startsWith('--cap='))?.slice(6); // thử: ép cấp địch của mọi bản đồ
const only = args.filter(a => /^\d+$/.test(a)).map(Number);
const stages = only.length ? only : [2, 3, 4, 5, 6, 7, 8, 9, 10];
const BASE = { armyLead: AI_CONFIG.armyLead, buysPerTurn: AI_CONFIG.buysPerTurn };

type Row = { key: string; line: string };
const rows: Row[] = [];
for (const n of stages) {
  const base = STAGES[n - 1];
  for (const tier of TIERS) {
    if (tier !== 'thuong' && !hasTiers(base)) continue;
    if (banOnly && tier !== banOnly) continue; // --ban=kho: chỉ đo một bản
    const m0 = stageTier(base, tier);
    const m1 = capGhi ? { ...m0, capDich: Number(capGhi) } : m0;
    let m = muc ? { ...m1, aiLevel: muc, aiTune: undefined } : m1; // thử mức máy: bỏ chỉnh tay của bản đồ, để --so có tác dụng
    if (them) m = { ...m, units: [...m.units, ...them.split(";").map(t => { const [sp, xy] = t.split("@"); const [x, y] = xy.split(",").map(Number); return { sp, x, y }; })] }; // thử thêm quân: loài@x,y;...
    if (bo) m = { ...m, units: m.units.filter(u => !bo.split(";").includes(`${u.x},${u.y}`)) }; // thử bỏ quân ở ô: x,y;...
    if (chiem) m = { ...m, buildings: m.buildings.map(b => (chiem.split(";").includes(`${b.x},${b.y}`) ? { ...b, owner: "ngoai-vuon" as const } : b)) }; // thử cho địch giữ sẵn nhà ở ô: x,y;...
    if (tu) { // thử cho máy chỉ gọi quân từ vòng tu (mọi binh chủng)
      const from = { ...(m.rules?.enemyBuildFrom ?? {}) };
      for (const k of m.canBuild['ngoai-vuon']) from[k] = Math.max(from[k] ?? 1, tu);
      m = { ...m, rules: { ...m.rules, enemyBuildFrom: from } };
    }
    let win = 0, lose = 0, draw = 0, winRounds = 0, decided = 0, decidedN = 0;
    const t0 = Date.now();
    for (let g = 0; g < van; g++) {
      const s = stateFromMap(m, nguoiBoost(capDichOf(m)), []);
      const rng = seeded(5000 + g);
      let firm = 0; // vòng ngã ngũ (D-196, I-763): vòng đầu tiên bên mình giữ từ DECIDED_SHARE số nhà trở lên
      for (let i = 0; i < 2 * 120 && !s.winner; i++) {
        const me = s.side === 'trong-nha';
        Object.assign(AI_CONFIG, me ? (firm ? PLAYER_AHEAD : PLAYER) : BASE);
        runAiTurn(s, rng);
        if (!firm && s.buildings.length && s.buildings.filter(b => b.owner === 'trong-nha').length >= DECIDED_SHARE * s.buildings.length) firm = s.round;
      }
      if (s.winner === 'trong-nha') {
        win++; winRounds += s.round;
        if (firm) { decided += firm; decidedN++; }
      } else if (s.winner === 'ngoai-vuon') lose++; else draw++;
    }
    Object.assign(AI_CONFIG, BASE);
    const pc = (x: number) => Math.round((x / van) * 100);
    const T = TARGET[tier], w = pc(win), d = pc(draw), len = win ? winRounds / win : NaN;
    // Ba tiêu chí (D-186, D-195): tỉ lệ thắng trong khoảng, hoà không quá DRAW_MAX, ván thắng không dài quá ROUNDS_MAX
    const miss = [w > T.hi ? 'dễ quá' : w < T.lo ? 'khó quá' : '', d > DRAW_MAX ? 'hoà nhiều' : '', len > ROUNDS_MAX[tier] ? 'dài quá' : ''].filter(Boolean);
    const verdict = miss.length ? miss.join(', ') : 'đạt';
    const mapNote = tier === 'thuong' ? 'bản đồ thường' : isStandIn(m0) ? 'tạm dùng bản đồ thường' : 'bản đồ riêng';
    // Ngã ngũ: trung bình trên các ván thắng có lúc giữ đủ nhà; quá nửa số ván thắng không tới mức đó (màn thủ, màn câu đố) thì để trống
    const firmAvg = decidedN && decidedN * 2 >= win ? (decided / decidedN).toFixed(1) : '-';
    const line = `| ${n} | ${TIER_NAME[tier]} | ${mapNote} | ${levelOf(m)} | ${w}% | ${pc(lose)}% | ${d}% | ${firmAvg} | ${win ? len.toFixed(1) : '-'} | ${miss.length ? `✗ ${verdict}` : '✓'} |`;
    rows.push({ key: `${n}|${tier}`, line });
    console.log(`Màn ${n} ${TIER_NAME[tier]} (${mapNote}, mức máy ${levelOf(m)}, địch cấp ${capDichOf(m)}): thắng ${w}%, thua ${pc(lose)}%, hoà ${d}%, ngã ngũ vòng ${firmAvg}, ván thắng ${win ? len.toFixed(1) : '-'} vòng, ${verdict} [${((Date.now() - t0) / 1000).toFixed(0)}s]`);
  }
}

if (muc || tu || buoc || them || bo || chiem || capGhi || nguoi === 'thieu') process.exit(0); // thử mức máy: không ghi vào trang
// Ghi vào trang: chạy vài màn thì giữ dòng cũ của các màn khác
const DOC = path.resolve(__dirname, '../../doc/thiet-ke/do-kho.md');
const doc = fs.readFileSync(DOC, 'utf8').replace(/\r\n/g, '\n');
const a = doc.indexOf('<!--ket-qua-->'), b = doc.indexOf('<!--/ket-qua-->');
if (a < 0 || b < 0) throw new Error('doc/thiet-ke/do-kho.md thiếu dấu <!--ket-qua-->');
const old = new Map<string, string>();
for (const l of doc.slice(a, b).split('\n')) { const c = l.match(/^\| (\d+) \| ([^|]+) \|/); if (c && l.split('|').length === 12) { /* dòng kiểu cũ (khác số cột) thì bỏ */ const t = TIERS.find(x => TIER_NAME[x] === c[2].trim()); if (t) old.set(`${c[1]}|${t}`, l); } }
for (const r of rows) old.set(r.key, r.line);
const order = (k: string) => { const [n, t] = k.split('|'); return Number(n) * 10 + TIERS.indexOf(t as Tier); };
const lines = [...old].sort((x, y) => order(x[0]) - order(y[0])).map(x => x[1]);
const ok = lines.filter(l => l.includes('| ✓ |')).length;
const today = new Date().toISOString().slice(0, 10);
const table = [
  '<!--ket-qua-->', '',
  `Lần chạy gần nhất: ${today}, ${van} ván mỗi bản. **${ok}/${lines.length} bản đạt mục tiêu.**`, '',
  '| Màn | Bản | Bản đồ | Mức máy | Thắng | Thua | Hoà (hết lượt) | Vòng ngã ngũ | Vòng khi thắng | Đạt |',
  '|---|---|---|---|---|---|---|---|---|---|',
  ...lines, '',
].join('\n');
fs.writeFileSync(DOC, doc.slice(0, a) + table + doc.slice(b));
console.log(`Đã ghi ${DOC}: ${ok}/${lines.length} bản đạt`);
