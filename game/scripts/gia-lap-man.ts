// Giả lập máy đấu máy trên các màn: máy chơi thay người chơi (cùng bộ não máy địch), đếm tỉ lệ thắng.
//   cd game && npx vite-node scripts/gia-lap-man.ts -- 2 3 4      (số màn; mặc định 2 3 4; thêm --van=100 để đổi số ván; --ban=kho hoặc --ban=sieu-kho để giả lập bản Khó, Siêu khó)
// Mặc định phe người chơi gọi quân thoải mái như người thật (không chịu giới hạn D-130 của máy địch).
// Thêm --gioi-han thì phe người chơi gọi quân dè dặt: mỗi lượt 1 con, không hơn quân địch quá 1 con (như máy địch trước D-179).
// Thêm --khong-goi thì phe người chơi không gọi quân, chỉ đánh bằng quân có sẵn.
import { AI_CONFIG, runAiTurn, seeded } from '../src/core/ai';
import { STAGES, TIER_NAME, Tier, isStandIn, newGame, stageTier } from '../src/core/maps';

const args = process.argv.slice(2).filter(a => a !== '--');
const van = Number(args.find(a => a.startsWith('--van='))?.slice(6) ?? 100);
const mans = args.filter(a => /^\d+$/.test(a)).map(Number);
const list = mans.length ? mans : [2, 3, 4];
const lim = args.includes('--gioi-han'), noBuy = args.includes('--khong-goi');
const freeAi = args.includes('--may-khong-gioi-han');
import { BUILDING } from '../src/core/data';
const startHp = (ks: { kind: keyof typeof BUILDING }[]) => Math.min(...ks.map(b => BUILDING[b.kind].hp));
const BASE = { armyLead: AI_CONFIG.armyLead, buysPerTurn: AI_CONFIG.buysPerTurn };

for (const n of list) {
  const tier = (args.find(a => a.startsWith('--ban='))?.slice(6) ?? 'thuong') as Tier; // --ban=kho, --ban=sieu-kho: giả lập bản Khó, Siêu khó (D-183)
  const m = stageTier(STAGES[n - 1], tier);
  let win = 0, lose = 0, draw = 0, roundsWin = 0, buyMe = 0, buyAi = 0;
  const reasons = new Map<string, number>();
  let leftFood = 0, leftFuel = 0, earnFood = 0, maxLeft = 0; // lương thực, xăng máy địch còn dư cuối ván; tổng lương thực máy nhận cả ván
  let hit = 0, sumMinHp = 0, sumNear = 0, keyed = 0; // màn thủ: nhà phải giữ bị chiếm dở bao nhiêu ván, máu thấp nhất, địch tới gần nhất
  const t0 = Date.now();
  for (let g = 0; g < van; g++) {
    const s = newGame(m);
    const enemyBuy = !args.includes('--may-khong-goi') && (s.aiBuy || args.includes('--may-goi')); // --may-goi: thử cho máy địch gọi quân dù màn không cho; --may-khong-goi: thử cấm
    const rng = seeded(1000 + g);
    const h = s.rules?.holdAt;
    const keys = h ? s.buildings.filter(b => b.x === h.x && b.y === h.y) : s.rules?.loseIfLostLon ? s.buildings.filter(b => b.kind === 'lon' && b.owner === 'trong-nha') : [];
    let minHp = Infinity, near = Infinity;
    const watch = () => { for (const b of keys) { minHp = Math.min(minHp, b.owner === 'trong-nha' ? b.hp : 0); for (const u of s.units) if (u.side === 'ngoai-vuon') near = Math.min(near, Math.abs(u.x - b.x) + Math.abs(u.y - b.y)); } };
    for (let i = 0; i < 2 * 120 && !s.winner; i++) {
      const me = s.side === 'trong-nha';
      s.aiBuy = me ? !noBuy : enemyBuy;
      AI_CONFIG.armyLead = me ? (lim ? 1 : 99) : freeAi ? 99 : BASE.armyLead; // --may-khong-gioi-han: bỏ giới hạn D-130 'không hơn quân người chơi quá 1 con' cho máy địch
      AI_CONFIG.buysPerTurn = me ? (lim ? 1 : 99) : BASE.buysPerTurn;
      const f0 = s.food['ngoai-vuon'];
      const bought = runAiTurn(s, rng).filter(a => a.k === 'buy').length;
      if (s.side === 'ngoai-vuon' && !s.winner) earnFood += Math.max(0, s.food['ngoai-vuon'] - f0); // vừa sang lượt máy: phần nhận đầu lượt
      if (me) buyMe += bought; else buyAi += bought;
      watch();
    }
    if (keys.length) { keyed++; if (minHp < startHp(keys)) hit++; sumMinHp += minHp; sumNear += near; }
    leftFood += s.food['ngoai-vuon']; leftFuel += s.fuel['ngoai-vuon']; maxLeft = Math.max(maxLeft, s.food['ngoai-vuon']);
    if (s.winner === 'trong-nha') { win++; roundsWin += s.round; } else if (s.winner === 'ngoai-vuon') lose++; else draw++;
    const why = `${s.winner === 'trong-nha' ? 'thắng' : s.winner === 'ngoai-vuon' ? 'thua' : 'hoà'}: ${s.log[s.log.length - 1] ?? ''}`; // lý do kết thúc ván (thủ đủ lượt, chiếm nhà, mất nhà lớn...)
    reasons.set(why, (reasons.get(why) ?? 0) + 1);
  }
  Object.assign(AI_CONFIG, BASE);
  const pc = (x: number) => `${Math.round((x / van) * 100)}%`;
  console.log(`Màn ${n}${tier === 'thuong' ? '' : ` ${TIER_NAME[tier]}${isStandIn(m) ? ' (tạm dùng bản đồ thường)' : ''}`} (${m.name}): ${van} ván, người chơi thắng ${pc(win)}, thua ${pc(lose)}, hết lượt ${pc(draw)}` +
    (win ? `; ván thắng xong ở vòng ${(roundsWin / win).toFixed(1)}` : '') +
    `; mỗi ván gọi thêm: người chơi ${(buyMe / van).toFixed(1)}, máy ${(buyAi / van).toFixed(1)} [${((Date.now() - t0) / 1000).toFixed(0)}s]`);
  for (const [why, k] of [...reasons].sort((a, b) => b[1] - a[1])) console.log(`    ${pc(k)} ${why}`);
  console.log(`    máy địch cuối ván còn dư: lương thực ${Math.round(leftFood / van)} (nhiều nhất ${maxLeft}), xăng ${Math.round(leftFuel / van)}; cả ván nhận khoảng ${Math.round(earnFood / van)} lương thực`);
  if (keyed) console.log(`    nhà phải giữ: bị chiếm dở ${pc(hit)} số ván, máu thấp nhất trung bình ${(sumMinHp / keyed).toFixed(0)}, quân địch tới gần nhất trung bình ${(sumNear / keyed).toFixed(1)} ô`);
}
