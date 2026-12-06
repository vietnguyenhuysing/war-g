// Theo dõi máy bay vận chuyển của máy địch qua từng lượt (I-867): ngỗng đứng đâu, đang chở ai, nhà còn của ai.
//   cd game && npx vite-node scripts/theo-doi-cho-quan.ts -- 8 --ban=thuong --van=1 --vong=20
import { runAiTurn, seeded } from '../src/core/ai';
import { STAGES, Tier, newGame, stageTier } from '../src/core/maps';
import { sp } from '../src/core/rules';

const args = process.argv.slice(2).filter(a => a !== '--');
const n = Number(args.find(a => /^\d+$/.test(a)) ?? 8);
const tier = (args.find(a => a.startsWith('--ban='))?.slice(6) ?? 'thuong') as Tier;
const vong = Number(args.find(a => a.startsWith('--vong='))?.slice(7) ?? 20);
const seed = Number(args.find(a => a.startsWith('--seed='))?.slice(7) ?? 1000);
const s = newGame(stageTier(STAGES[n - 1], tier));
const rng = seeded(seed);
const may = 'ngoai-vuon';
for (let i = 0; i < 2 * vong && !s.winner; i++) {
  const side = s.side;
  runAiTurn(s, rng);
  if (side !== may) continue;
  const nha = (o: string | null) => s.buildings.filter(b => b.owner === o).length;
  const planes = s.units.filter(u => u.side === may && sp(u).cho).map(u => `${u.sp}#${u.uid}${u.ai ?? ""}(${u.x},${u.y})[${(u.cargo ?? []).map(c => c.sp).join(',')}]`);
  const dat = s.units.filter(u => u.side === may && !sp(u).cho && sp(u).kieuDi !== 'Bay').map(u => `${u.sp}(${u.x},${u.y})`);
  console.log(`vòng ${s.round - (s.side === may ? 1 : 0)}: nhà máy ${nha(may)}, người ${nha('trong-nha')}, trống ${nha(null)}; lương ${s.food[may]}; máy bay ${planes.join(' ') || '-'}; mặt đất ${dat.join(' ')}`);
}
console.log('kết quả:', s.winner ?? 'chưa xong', 'vòng', s.round);
