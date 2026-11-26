// Máy địch còn tiền mà không gọi quân thì vì sao: đếm lý do ở cuối mỗi lượt máy, trên nhiều ván máy đấu máy.
//   cd game && npx vite-node scripts/vi-sao-khong-goi.ts -- 2 3 4 5 6 [--van=40]
import { AI_CONFIG, runAiTurn, seeded } from '../src/core/ai';
import { BUILDING, SPECIES } from '../src/core/data';
import { STAGES, newGame } from '../src/core/maps';
import { buildable, unitAt } from '../src/core/rules';

const args = process.argv.slice(2).filter(a => a !== '--');
const van = Number(args.find(a => a.startsWith('--van='))?.slice(6) ?? 40);
const list = args.filter(a => /^\d+$/.test(a)).map(Number);
const BASE = { armyLead: AI_CONFIG.armyLead, buysPerTurn: AI_CONFIG.buysPerTurn };
const cheapest = Math.min(...SPECIES.filter(x => x.side === 'ngoai-vuon').map(x => x.gia));

for (const n of (list.length ? list : [2, 3, 4, 5, 6])) {
  const m = STAGES[n - 1];
  const why = new Map<string, number>();
  let turns = 0;
  for (let g = 0; g < van; g++) {
    const s = newGame(m);
    const rng = seeded(1000 + g);
    const attacker = !!(s.rules?.holdAt || s.rules?.loseIfLostLon);
    for (let i = 0; i < 240 && !s.winner; i++) {
      const me = s.side === 'trong-nha';
      AI_CONFIG.armyLead = me ? 99 : BASE.armyLead;
      AI_CONFIG.buysPerTurn = me ? 99 : BASE.buysPerTurn;
      const acts = runAiTurn(s, rng);
      if (me || s.winner) continue;
      // lượt máy vừa xong (s.side đã sang người chơi): xét lại thế lúc cuối lượt máy
      const side = 'ngoai-vuon' as const;
      const food = s.food[side];
      if (food < cheapest) continue;
      turns++;
      const mine = s.units.filter(u => u.side === side), them = s.units.filter(u => u.side !== side);
      const bought = acts.filter(a => a.k === 'buy').length;
      const save = s.side; s.side = side;
      const free = s.buildings.filter(b => b.owner === side && BUILDING[b.kind].build && !unitAt(s, b.x, b.y) && buildable(s, b).some(x => x.gia <= food));
      s.side = save;
      const C = s.aiAggro ? { ...AI_CONFIG, ...BASE, ...AI_CONFIG.aggro } : { ...AI_CONFIG, ...BASE }; // màn máy hung hăng dùng bộ số aggro (D-180)
      let r: string;
      if (!s.aiBuy) r = 'màn không cho máy gọi quân';
      else if (mine.length >= C.maxUnits) r = `đã đủ ${C.maxUnits} quân (trần maxUnits)`;
      else if (bought >= (attacker ? C.attackerBuysPerTurn : C.buysPerTurn)) r = `đã gọi đủ ${attacker ? C.attackerBuysPerTurn : C.buysPerTurn} quân trong lượt (D-130)`;
      else if (!attacker && mine.length >= them.length + C.armyLead) r = 'đã đông hơn người chơi (D-130)';
      else if (!free.length) r = 'không còn nhà gọi quân trống (có quân đứng)';
      else r = 'điểm thấp, không muốn gọi';
      why.set(r, (why.get(r) ?? 0) + 1);
    }
  }
  console.log(`Màn ${n}: ${turns} lượt máy còn đủ tiền gọi ít nhất 1 quân lúc cuối lượt`);
  for (const [r, k] of [...why].sort((a, b) => b[1] - a[1])) console.log(`    ${Math.round((k / turns) * 100)}% ${r}`);
}
Object.assign(AI_CONFIG, BASE);
