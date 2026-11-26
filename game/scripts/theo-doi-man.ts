// Theo dõi một ván máy đấu máy trên một màn: mỗi vòng phe Ngoài vườn gọi gì, chiếm nhà nào, tiền còn bao nhiêu, vì sao không gọi.
//   cd game && npx vite-node scripts/theo-doi-man.ts -- 6 [--van=1] [--khong-goi] [--seed=1000]
import { AI_CONFIG, runAiTurn, seeded } from '../src/core/ai';
import { BUILDING } from '../src/core/data';
import { STAGES, newGame } from '../src/core/maps';

const args = process.argv.slice(2).filter(a => a !== '--');
const n = Number(args.find(a => /^\d+$/.test(a)) ?? 6);
const seed = Number(args.find(a => a.startsWith('--seed='))?.slice(7) ?? 1000);
const noBuy = args.includes('--khong-goi');
const m = STAGES[n - 1];
const s = newGame(m);
const rng = seeded(seed);
const BASE = { armyLead: AI_CONFIG.armyLead, buysPerTurn: AI_CONFIG.buysPerTurn };
const p = (x: number, y: number) => `(${x + 1},${y + 1})`;
const owners = () => s.buildings.map(b => `${BUILDING[b.kind].name}${p(b.x, b.y)}:${b.owner === 'ngoai-vuon' ? 'địch' : b.owner === 'trong-nha' ? 'mình' : '-'}${b.capBy ? `[đang bị chiếm ${b.hp}]` : ''}`).join(' ');
console.log('Đầu ván:', owners());
for (let i = 0; i < 240 && !s.winner; i++) {
  const me = s.side === 'trong-nha';
  s.aiBuy = me ? !noBuy : (m.aiBuy ?? true);
  AI_CONFIG.armyLead = me ? 99 : BASE.armyLead;
  AI_CONFIG.buysPerTurn = me ? 99 : BASE.buysPerTurn;
  const round = s.round;
  const before = s.buildings.map(b => b.owner);
  const nMine = s.units.filter(u => u.side === 'ngoai-vuon').length, nThem = s.units.filter(u => u.side === 'trong-nha').length;
  const food = s.food['ngoai-vuon'];
  const acts = runAiTurn(s, rng);
  if (me) continue;
  const buys = acts.filter(a => a.k === 'buy').map(a => a.k === 'buy' ? `${a.sp}${p(a.x, a.y)}` : '');
  const caps = acts.filter(a => a.k === 'unit' && a.then.t === 'capture').length;
  const got = s.buildings.filter((b, j) => b.owner === 'ngoai-vuon' && before[j] !== 'ngoai-vuon').map(b => BUILDING[b.kind].name + p(b.x, b.y));
  if (args.includes('--quan')) console.log('   quân địch:', s.units.filter(u => u.side === 'ngoai-vuon').map(u => `${u.sp}${p(u.x, u.y)}${u.hp}`).join(' '), '| quân mình:', s.units.filter(u => u.side === 'trong-nha').map(u => `${u.sp}${p(u.x, u.y)}`).join(' '));
  console.log(`Vòng ${round}: địch ${nMine} quân / mình ${nThem} quân, lương thực ${food}; gọi: ${buys.join(', ') || '-'}; lượt chiếm: ${caps}; chiếm xong: ${got.join(', ') || '-'}`);
}
Object.assign(AI_CONFIG, BASE);
console.log('Cuối ván:', s.winner, '|', owners());
