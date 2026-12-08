// Máy đánh (D-116). Không phụ thuộc Phaser, chạy được bằng test và giả lập máy đấu máy.
//
// Nguyên tắc:
//  - Máy chơi đúng luật như người, không có thêm lương thực hay tầm nhìn. Mọi nước đi đều qua các hàm luật của rules.ts.
//  - Mỗi lần gọi nextAction chỉ chọn MỘT nước (một quân đi và làm một việc, hoặc một lần gọi quân). Nhờ vậy thời gian nghĩ
//    bị chặn và màn hình chen được cảnh vẽ giữa các nước, không đứng hình (I-644).
//  - Mỗi nước được chấm điểm bằng "giá trị": máu gây cho địch, hạ quân, chiếm nhà, trừ máu mình mất, trừ rủi ro bị đánh
//    ở ô đứng cuối nước, cộng điểm đi gần mục tiêu hơn. Nước điểm cao nhất của mọi quân chưa đi được chọn.
//  - Ba hành vi cho từng quân (AiMode): tấn công, giữ chỗ (quanh nhà mình), đứng yên (như trùm, D-066).
import { AiMode, BUILDING, KieuDi, SPECIES, Side, Species, TERRAIN, other } from './data';
import {
  AiKhon, AiTune, Building, Rng, State, Unit, attack, buildable, buildingAt, buy, canHit, capture, counterPct, endTurn, forecast, inside, key, mainHouse,
  canBoard, canSee, choCan, choDung, dropCargo, dropTiles, maxHp, moveCost, moveUnit, passCost, rawDamage, reachable, sightOf, soCon, sp, threatOf, unitAt, wait,
} from './rules';

type LevelCfg = { maxUnits: number; buysPerTurn: number; armyLead: number; attackerBuysPerTurn: number; buyCheap: number; buyStrong: number };

/** Mọi số của máy ở một chỗ để chỉnh sau khi chơi thử (D-032). */
export const AI_CONFIG = {
  xangValue: 50, // một điểm xăng tính bằng bao nhiêu lương thực khi định giá quân
  progressPerStep: 140, // thưởng cho mỗi bước đi gần mục tiêu hơn
  killBonus: 0.35, // thêm theo phần trăm giá quân địch hạ được
  defendWeight: 1.5, // đánh kẻ đang đứng trên nhà mình để chiếm: thưởng theo giá nhà bị đe doạ, tỉ lệ với phần máu kẻ đó mất (chiếm chậm đi)
  defendKill: 0.5, // hạ luôn kẻ đang chiếm thì thưởng thêm chừng này phần giá nhà
  mainGoalNear: 0.6, // quân chiếm nhà chia nhà: đường tới nhà chính của bên kia tính bằng chừng này phần (D-248), nhà trung lập gần vẫn chiếm trước
  mainDefend: 6, // kẻ đang chiếm nhà chính của mình (D-248): giá nhà đó tính gấp chừng này lần khi đánh để giữ nhà
  lossWeight: 1.0, // máu mình mất tính nặng bằng bao nhiêu so với máu gây cho địch
  riskWeight: { 'tan-cong': 0.55, 'giu-cho': 0.1, 'dung-yen': 0 } as Record<AiMode, number>, // càng cao càng sợ đứng chỗ nguy hiểm
  healWeight: 0.8, // thưởng cho việc đứng trên nhà mình để hồi máu
  captureStart: 0.25, // phần giá nhà được thưởng ngay khi bắt đầu chiếm
  captureProgress: 0.75, // phần còn lại, theo tỉ lệ máu nhà trừ được trong một lượt
  buildingBase: 3000, // giá nhà = số này + lương thực và xăng nhà cho mỗi lượt
  leash: 3, // quân giữ chỗ không rời ô nhà quá chừng này ô
  dropWeight: 0.6, // máy bay vận chuyển thả quân sát nhà chưa của mình: thưởng chừng này phần giá nhà, giảm theo khoảng cách (D-144)
  maxUnits: 99, // trần số quân của máy; giới hạn thật là đông hơn người chơi bao nhiêu con theo bản độ khó (D-230, D-231)
  buysPerTurn: 99, // mỗi lượt máy gọi tối đa chừng này quân; từ D-231 máy gọi liên tục, chỉ bị chặn theo tổng quân (trước là 1 quân, D-130)
  armyLead: 2, // máy chỉ gọi thêm khi số quân của nó chưa hơn quân người chơi quá chừng này con; bản đồ dùng số theo bản độ khó (ARMY_LEAD trong mapdef.ts, D-230)
  weakHp: 0.25, // quân máy còn dưới chừng này phần máu thì không tính vào số quân khi xét đông hơn người chơi (D-231)
  winBonus: 1_000_000, // chiếm nốt nhà cuối cùng là thắng
  moveCost: 30, // mỗi lần đổi ô tốn chừng này điểm: không có lý do thì đứng yên, khỏi nhích qua nhích lại (lớn hơn nhiễu)
  coverWeight: 3, // thưởng nhẹ theo Thủ của ô đứng (Thảm, Gầm, Nhà) cho quân nhận che chắn (I-775)
  bossGuardWeight: 500, // quân giữ chỗ gần ô phải chiếm của địch (ổ trùm) giữ vòng bảo vệ quanh ổ
  dropRiskWeight: 0.5, // máy bay vận chuyển tránh thả quân vào ô bị đánh chết ngay
  richFoodThreshold: 12_000, // khi dư nhiều lương thực (I-765), ưu tiên gọi quân mạnh thay vì dồn quân rẻ
  blockFactoryCost: 400, // đứng yên trên nhà gọi quân của mình thì bị trừ chừng này khi màn cho máy gọi quân: nhường chỗ để gọi quân mới (nhà có quân đứng thì không gọi được, I-509)
  guardIdleCost: 1500, // quân giữ chỗ đổi ô mà không để đánh, chiếm hay quay về nhà thì bị trừ chừng này: đứng vững ở vị trí, không trốn qua lại
  jitter: 25, // nhiễu nhỏ để máy không đi y hệt mỗi ván và để phá thế hoà điểm
  buyCheap: 0.4, // gọi quân: thưởng cho quân rẻ
  buyStrong: 0, // gọi quân: thưởng cho quân đắt, mạnh
  buyMinScore: 0.05, // điểm tối thiểu để chịu gọi một quân
  giaChuan: 7000, // giá để chia điểm "rẻ" và "mạnh" khi gọi quân; cố định (trước là giá loài đắt nhất, tức vẹt nhỏ 7.000) để đổi giá một loài không làm lệch cách gọi quân của mọi mức máy (D-218)
  patienceFromRound: 8, // từ vòng này, máy bớt sợ rủi ro dần để không đứng nhìn nhau tới hết 99 lượt
  patienceStep: 0.07,
  // Mức máy (D-187, I-719): phe Ngoài vườn gọi quân theo mức của bản đồ (chọn trong công cụ vẽ). Mức 1 dùng các số ở trên; mức 2, 3 dùng các số này thay vào. Từ D-231 mức máy chỉ còn quyết cách chọn quân (rẻ hay mạnh) và số quân gọi mỗi lượt ở màn thủ
  levels: {
    2: { maxUnits: 99, buysPerTurn: 99, armyLead: 2, attackerBuysPerTurn: 3, buyCheap: 0.2, buyStrong: 0.3 }, // nấc giữa: quân rẻ quân mạnh lẫn lộn (gọi liên tục, D-231; màn thủ mỗi lượt 3 quân)
    3: { maxUnits: 99, buysPerTurn: 99, armyLead: 99, attackerBuysPerTurn: 99, buyCheap: 0, buyStrong: 0.6 }, // máy hung hăng (D-179, D-180): bỏ giới hạn gọi quân, gọi quân mạnh nhất hợp khắc chế
  } as Record<number, LevelCfg>,
  // Phe tấn công ở màn thủ (D-172): máy là phe Ngoài vườn, người chơi phải giữ nhà (holdAt hoặc nhà lớn)
  attackerBuysPerTurn: 2, // màn thủ: mỗi lượt gọi tối đa chừng này quân; không bị giới hạn armyLead (D-172)
  forwardRange: 6, // nhà gọi quân chưa của mình cách nhà phải chiếm không quá chừng này ô: cử chuột đi chiếm để gọi quân gần
  detourCapture: 0.1, // chiếm nhà không phải mục tiêu của mình thì chỉ tính chừng này phần: đi thẳng, không dừng dọc đường
  attackerCapturers: 4, // còn ít quân chiếm nhà hơn số này thì gọi quân chiếm nhà trước
  attackerFront: 0.03, // gọi quân ở nhà gần nhà phải chiếm: trừ chừng này điểm cho mỗi ô xa
  attackerRisk: 0.3, // màn thủ (D-176): quân đánh của máy sợ rủi ro chỉ bằng chừng này phần, tấn công liên tục
  attackerCapturerRisk: 0.15, // ... quân chiếm nhà còn liều hơn: lao vào nhà dù bị bắn
  keyCaptureBonus: 20_000, // quân chiếm nhà đứng lên được nhà phải chiếm thì chiếm ngay (D-176)
  escortWeight: 1.0, // đánh kẻ đang đe doạ quân chiếm nhà của mình: thưởng theo giá quân chiếm nhà, tỉ lệ máu gây ra (D-176)
  blockFactoryBonus: 2500, // màn thủ: quân đánh đứng lên nhà gọi quân của người chơi (không phải nhà chuột đang nhắm) để chặn họ gọi quân (D-176)
  blockClaimCost: 100_000, // quân dừng trên nhà mà quân chiếm nhà của mình đang nhắm tới (mà không chiếm) thì bị trừ chừng này: không đứng chắn đường chuột (D-173)
  patienceFloor: 0.3,
  // Chở quân (I-867): quân mặt đất đi bộ không tới đích, hoặc phải đi vòng xa hơn chừng này lần đường chim bay (cộng 2 ô), thì chờ máy bay vận chuyển tới đón
  ferryRatio: 1.8,
  boardBonus: 4000, // quân cần chở lên được máy bay của mình trong lượt này: cộng chừng này điểm
  ferryWait: 4, // máy bay đã chở quân mà còn chỗ, còn quân cần chở trong chừng này ô thì đón thêm rồi mới đi
  loiCost: 5, // tìm đường: một ô phải lội (bộ binh xuống nước, D-227) tính như chừng này bước, vì lội mỗi lượt chỉ được 1 ô
  ferryBuy: 1.5, // có quân cần chở mà máy bay hiện có không đủ chỗ: cộng chừng này điểm khi gọi máy bay vận chuyển
  // Máy khôn (D-198, I-767): chỉ phe Ngoài vườn, từng hành vi bật theo bản đồ (mặc định Khó dồn đòn, Siêu khó dồn đòn và nhử)
  khon: {
    focusWounded: 0.6, // dồn đòn: đánh kẻ đã mất máu thì điểm nhân thêm tới chừng này phần (kẻ còn 0% máu được nhân 1 + 0.6)
    focusSetup: 0.25, // dồn đòn: đòn này chưa hạ được nhưng quân mình chưa đi còn đủ sức hạ nốt ngay trong lượt thì thưởng chừng này phần giá kẻ đó
    retreatHp: 0.3, // rút về: quân còn từ chừng này phần máu trở xuống thì ưu tiên đứng lên nhà mình để hồi máu
    retreatWeight: 1.2, // ... thưởng chừng này phần giá quân khi tới được nhà mình
    baitWeight: 0.5, // nhử: đứng chỗ địch đánh tới được mà mọi ô địch phải đứng để đánh đều bị quân mình canh thì thưởng chừng này phần giá con địch bị nhử
    baitCover: 2, // ... mỗi ô đó phải có từ chừng này quân mình đánh tới được ở lượt sau
    nearRisk: 0.35, // cận thị (D-200, I-772): chỉ sợ rủi ro ở ô đứng chừng này phần so với máy thường
    nearJitter: 320, // cận thị: nhiễu vừa phải để thỉnh thoảng đi nước hớ mà không đánh quá vô lý
    predictSlack: 0.8, // đoán nước (D-200, I-770): kẻ địch được coi là sẽ đánh quân này nếu đòn vào nó đáng ít nhất chừng này phần đòn tốt nhất của kẻ đó
    tradeKill: 0.4, // đổi quân (D-200, I-773): hạ được quân đắt hơn mình hoặc quân đang chiếm nhà thì thưởng thêm chừng này phần giá nó
    tradeRisk: 0.4, // ... và rủi ro bị đánh ở ô đứng sau đòn đó chỉ tính chừng này phần
    surroundHp: 0.5, // bao vây (D-200, I-769): quân người chơi còn từ chừng này phần máu trở xuống (hoặc đang chiếm nhà mình) thì đáng vây
    surround: 0.15, // ... đứng sát chặn một lối thì thưởng chừng này phần giá nó
    surroundFull: 0.3, // ... chặn nốt lối cuối (vây kín) thì thưởng thêm chừng này phần
  },
};

type Then = { t: 'wait' } | { t: 'capture' } | { t: 'attack'; target: number } | { t: 'drop'; x: number; y: number; i?: number }; // drop: máy bay vận chuyển thả đơn vị thứ i đang chở xuống ô (x, y) (D-144, D-218)
export type AiAction =
  | { k: 'unit'; uid: number; x: number; y: number; then: Then; score: number }
  | { k: 'buy'; x: number; y: number; sp: string; score: number }
  | { k: 'end' };

const value = (S: Species) => S.gia + S.xang * AI_CONFIG.xangValue;
const buildingValue = (b: Building) => AI_CONFIG.buildingBase + BUILDING[b.kind].food * 1.5 + BUILDING[b.kind].fuel * 100;
const modeOf = (u: Unit): AiMode => u.ai ?? 'tan-cong';
const dist = (ax: number, ay: number, bx: number, by: number) => Math.abs(ax - bx) + Math.abs(ay - by);
const mh = (u: Unit) => maxHp(sp(u)); // máu tối đa của đơn vị
const hpFrac = (u: Unit) => u.hp / mh(u);
const DIRS: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]];

/** Bộ sinh số ngẫu nhiên có hạt giống, để giả lập và bài thử chạy lại được y hệt. */
export function seeded(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Ctx {
  s: State;
  side: Side;
  rng: Rng;
  mine: Unit[];
  ready: Unit[]; // quân chưa đi và không phải mới gọi
  enemies: Unit[];
  attackable: Map<number, Set<string>>; // uid địch -> các ô nó đánh trúng được ở lượt sau
  fields: Map<string, Map<string, number>>; // bản đồ khoảng cách tới mục tiêu, nhớ lại trong một lần nghĩ
  goals: Map<number, { x: number; y: number } | null>; // ô mục tiêu đi tới của từng quân mình
  patience: number; // hệ số nhân lên mức sợ rủi ro
  keys: Building[]; // màn thủ, máy là phe tấn công (D-172): nhà của người chơi mà chiếm được là thắng; rỗng là màn thường
  claim: Set<string>; // ô nhà mà quân chiếm nhà của mình đang nhắm tới, và nhà phải chiếm: quân khác không dừng ở đó (D-173)
  khon: AiKhon; // máy khôn (D-198): hành vi nào đang bật; chỉ phe Ngoài vườn, phe người chơi luôn tắt cả
  reachOf: Map<number, Map<string, number>>; // nhớ ô đi tới được của quân mình chưa đi (dồn đòn)
  coverOf: Map<number, Set<string>> | null; // ô mỗi quân mình đánh tới được ở lượt sau (nhử), tính khi cần
  ferry: Set<number>; // quân mặt đất đang cần máy bay chở (I-867)
}

function makeCtx(s: State, rng: Rng): Ctx {
  const side = s.side;
  const mine = s.units.filter(u => u.side === side);
  // Sương mù (I-663): máy chỉ biết quân địch nó nhìn thấy, như người chơi
  const sight = sightOf(s, side);
  const enemies = s.units.filter(u => u.side !== side && canSee(s, side, u, sight));
  const attackable = new Map<number, Set<string>>();
  for (const e of enemies) attackable.set(e.uid, threatOf(s, e));
  const patience = Math.max(AI_CONFIG.patienceFloor, 1 - Math.max(0, s.round - AI_CONFIG.patienceFromRound) * AI_CONFIG.patienceStep);
  const keys = side === 'ngoai-vuon' ? s.buildings.filter(b => b.owner !== side && isKeyBuilding(s, side, b)) : [];
  const ctx: Ctx = { s, side, rng, mine, ready: mine.filter(u => !u.done && !u.fresh), enemies, attackable, fields: new Map(), goals: new Map(), patience, keys, claim: new Set(), khon: side === 'ngoai-vuon' && s.aiKhon ? s.aiKhon : KHON_OFF, reachOf: new Map(), coverOf: null, ferry: new Set() };
  assignGoals(ctx);
  return ctx;
}

/** Khoảng cách đi bộ (tính theo bước tốn) từ mọi ô tới ô mục tiêu gần nhất, theo kiểu đi của quân. Bỏ qua quân đứng trên đường. */
function field(ctx: Ctx, kieu: KieuDi, goals: { x: number; y: number }[]): Map<string, number> {
  const id = kieu + '|' + goals.map(g => key(g.x, g.y)).sort().join(';');
  const cached = ctx.fields.get(id);
  if (cached) return cached;
  const s = ctx.s, goalKeys = new Set(goals.map(g => key(g.x, g.y)));
  const dist0 = new Map<string, number>();
  const buckets: [number, number][][] = [[]];
  for (const g of goals) { dist0.set(key(g.x, g.y), 0); buckets[0].push([g.x, g.y]); }
  for (let d = 0; d < buckets.length; d++) {
    for (const [x, y] of buckets[d] ?? []) {
      if (dist0.get(key(x, y)) !== d) continue;
      let c = passCost(s, kieu, x, y) ?? (goalKeys.has(key(x, y)) ? 1 : null); // đi vào ô này tốn c bước (quân bay tính cả ô bay qua được, D-164)
      if (c === null) continue;
      if (!buildingAt(s, x, y) && TERRAIN[s.terrain[y][x]].loi?.includes(kieu)) c = Math.max(c, AI_CONFIG.loiCost); // lội nước mỗi lượt 1 ô (D-227): tính như mất cả lượt
      for (const [dx, dy] of DIRS) {
        const nx = x + dx, ny = y + dy;
        if (!inside(s, nx, ny)) continue;
        const nd = d + c;
        if (nd < (dist0.get(key(nx, ny)) ?? Infinity)) { dist0.set(key(nx, ny), nd); (buckets[nd] ??= []).push([nx, ny]); }
      }
    }
  }
  ctx.fields.set(id, dist0);
  return dist0;
}

/** Kẻ đang đứng trên nhà mình để chiếm: đáng đánh trước. */
const threatensMine = (ctx: Ctx, e: Unit) => {
  const b = buildingAt(ctx.s, e.x, e.y);
  return !!b && b.owner === ctx.side && sp(e).chiemNha;
};

/** Ô (x, y) là nhà gọi quân của phe máy. */
function isFactory(ctx: Ctx, x: number, y: number): boolean {
  const b = buildingAt(ctx.s, x, y);
  return !!b && b.owner === ctx.side && BUILDING[b.kind].build;
}

function nearestEnemy(ctx: Ctx, u: Unit): { x: number; y: number } | null {
  let best: Unit | null = null, bd = Infinity;
  for (const e of ctx.enemies) {
    if (!canHit(u, e)) continue;
    const d = field(ctx, sp(u).kieuDi, [e]).get(key(u.x, u.y)) ?? Infinity;
    if (d < bd) { bd = d; best = e; }
  }
  return best ? { x: best.x, y: best.y } : null;
}

/** Nhà chưa của mình gần u nhất (theo đường đi), dùng khi sương mù che hết địch. */
function nearestTarget(ctx: Ctx, u: Unit, targets: Building[]): { x: number; y: number } | null {
  let best: Building | null = null, bd = Infinity;
  for (const b of targets) { const d = field(ctx, sp(u).kieuDi, [b]).get(key(u.x, u.y)) ?? Infinity; if (d < bd) { bd = d; best = b; } }
  return best ? { x: best.x, y: best.y } : null;
}

/**
 * Chiếm xong nhà b thì phe side thắng ngay không (D-167): nhà cuối cùng chưa của mình, hoặc theo luật riêng của màn
 * (màn thủ: Ngoài vườn chiếm nhà lớn cuối cùng của Trong nhà; nhà ở winAt: Trong nhà chiếm là thắng).
 */
function winsByCapture(s: State, side: Side, b: Building): boolean {
  if (s.buildings.every(x => x === b || x.owner === side)) return true;
  if (b === mainHouse(s, other(side))) return true; // nhà chính của bên kia (D-248)
  const r = s.rules;
  if (!r) return false;
  if (side === 'ngoai-vuon' && r.loseIfLostLon && b.kind === 'lon' && b.owner === 'trong-nha' && !s.buildings.some(x => x !== b && x.kind === 'lon' && x.owner === 'trong-nha')) return true;
  if (side === 'ngoai-vuon' && r.holdAt && r.holdAt.x === b.x && r.holdAt.y === b.y && b.owner === 'trong-nha') return true; // D-170
  if (side === 'trong-nha' && r.winAt && r.winAt.x === b.x && r.winAt.y === b.y) return true;
  return false;
}

/** Nhà mà chiếm được là đi tới thắng theo luật màn (nhà lớn của người thủ, nhà ở winAt): quân chiếm nhà ưu tiên nhắm tới (D-167). */
function isKeyBuilding(s: State, side: Side, b: Building): boolean {
  const r = s.rules;
  if (!r) return false;
  if (side === 'ngoai-vuon' && r.loseIfLostLon && b.kind === 'lon' && b.owner === 'trong-nha') return true;
  if (side === 'ngoai-vuon' && r.holdAt && r.holdAt.x === b.x && r.holdAt.y === b.y && b.owner === 'trong-nha') return true; // D-170
  return side === 'trong-nha' && !!r.winAt && r.winAt.x === b.x && r.winAt.y === b.y;
}

/** Chọn ô mục tiêu cho từng quân: quân chiếm nhà chia nhau các nhà chưa của mình (nhà then chốt theo luật màn trước); quân khác nhắm kẻ địch hợp khắc chế và gần. */
function assignGoals(ctx: Ctx) {
  const { s, side, mine } = ctx;
  const targets = s.buildings.filter(b => b.owner !== side);
  const capturers = mine.filter(u => sp(u).chiemNha && modeOf(u) === 'tan-cong');
  if (ctx.keys.length) assignAttackerCapturers(ctx, capturers, targets);
  const pairs: { d: number; u: Unit; b: Building }[] = [];
  const theirMain = mainHouse(s, other(side));
  if (!ctx.keys.length) for (const u of capturers) for (const b of targets) {
    const d = b.capBy === u.uid ? -1 : field(ctx, sp(u).kieuDi, [b]).get(key(u.x, u.y)) ?? Infinity; // đang chiếm dở thì giữ nguyên nhà đó
    pairs.push({ d: b === theirMain && d > 0 ? d * AI_CONFIG.mainGoalNear : d, u, b }); // nhà chính của bên kia: tính như gần hơn, chiếm là thắng (D-248)
  }
  const keyB = (b: Building) => (isKeyBuilding(s, side, b) ? 0 : 1);
  pairs.sort((a, b) => keyB(a.b) - keyB(b.b) || a.d - b.d); // nhà then chốt theo luật màn được nhận quân trước (D-167)
  const usedU = new Set<number>(), usedB = new Set<Building>();
  for (const p of pairs) {
    if (usedU.has(p.u.uid) || usedB.has(p.b) || p.d === Infinity) continue;
    usedU.add(p.u.uid); usedB.add(p.b);
    ctx.goals.set(p.u.uid, { x: p.b.x, y: p.b.y });
  }
  for (const u of capturers) {
    if (usedU.has(u.uid) || ctx.goals.has(u.uid)) continue;
    // thừa quân: đi tới nhà gần nhất, hoặc theo kẻ địch như quân thường
    let best: Building | null = null, bd = Infinity;
    for (const b of targets) { const d = field(ctx, sp(u).kieuDi, [b]).get(key(u.x, u.y)) ?? Infinity; if (d < bd) { bd = d; best = b; } }
    ctx.goals.set(u.uid, best ? { x: best.x, y: best.y } : pickEnemyGoal(ctx, u) ?? { x: u.hx ?? u.x, y: u.hy ?? u.y });
  }
  // ô nhà mà quân chiếm nhà của mình đang nhắm tới: quân khác không dừng ở đó (D-173). Nhà phải chiếm mà không còn chuột nào nhắm tới thì quân đánh được đứng lên để chặn người chơi gọi quân ở đó (D-176)
  for (const u of capturers) {
    const g = ctx.goals.get(u.uid);
    if (g && s.buildings.some(b => b.x === g.x && b.y === g.y && b.owner !== side)) ctx.claim.add(key(g.x, g.y));
  }
  const blockable = ctx.keys.length ? s.buildings.filter(b => b.owner && b.owner !== side && BUILDING[b.kind].build && !ctx.claim.has(key(b.x, b.y))) : [];
  for (const u of mine) {
    if (ctx.goals.has(u.uid)) continue;
    if (u.cargo) { ctx.goals.set(u.uid, cargoGoal(ctx, u, targets)); continue; } // máy bay đang chở quân: bay về chỗ quân được chở cần tới (D-228)
    const m = modeOf(u);
    if (m === 'dung-yen') ctx.goals.set(u.uid, null);
    else if (m === 'giu-cho') ctx.goals.set(u.uid, { x: u.hx ?? u.x, y: u.hy ?? u.y });
    else ctx.goals.set(u.uid, pickEnemyGoal(ctx, u) ?? (ctx.keys.length ? nearestTarget(ctx, u, blockable) ?? nearestTarget(ctx, u, ctx.keys) : null) ?? (ctx.enemies.length && s.round >= AI_CONFIG.patienceFromRound ? nearestEnemy(ctx, u) : null) ?? (s.fog ? nearestTarget(ctx, u, targets) : null) ?? { x: u.hx ?? u.x, y: u.hy ?? u.y }); // màn thủ: hết địch để đánh thì kéo về phía nhà phải chiếm, đỡ cho chuột (D-172) // từ vòng kiên nhẫn: hết kèo lời vẫn tiến tới địch để phá thế giằng co; có sương mù thì đi về phía nhà chưa của mình để dò địch
  }
  planFerry(ctx);
}

/**
 * Chở quân (I-867): quân mặt đất tấn công mà đi bộ không tới đích (hoặc phải đi vòng quá xa, ví dụ qua nước) thì cần máy bay.
 * Máy bay của mình còn chỗ thì nhận đón con gần nhất; đã chở mà còn chỗ, còn quân cần chở ở gần thì đón thêm, không thì bay đi thả.
 */
/** Quân kiểu đi kieu đứng ở from đi bộ tới g không được, hoặc phải đi vòng quá xa (qua nước, D-227): đáng chở bằng máy bay (I-867). */
function ferryWorth(ctx: Ctx, kieu: KieuDi, from: { x: number; y: number }, g: { x: number; y: number }): boolean {
  const d = field(ctx, kieu, [g]).get(key(from.x, from.y)) ?? Infinity;
  return d === Infinity || d > dist(from.x, from.y, g.x, g.y) * AI_CONFIG.ferryRatio + 2;
}

/**
 * Máy bay đang chở quân bay về đâu (D-228): về đích mà quân được chở cần tới (ghi lúc nó lên máy bay); đích đó đã thành nhà mình
 * thì chọn nhà chưa của mình gần nhất mà quân được chở đi bộ từ đây không tới được (bên kia sông), không còn thì nhà gần nhất.
 */
function cargoGoal(ctx: Ctx, p: Unit, targets: Building[]): { x: number; y: number } | null {
  const { s, side } = ctx;
  for (const c of p.cargo ?? []) {
    const g = c.dich;
    if (!g) continue;
    const b = buildingAt(s, g.x, g.y);
    if (b ? b.owner !== side : ctx.enemies.some(e => dist(e.x, e.y, g.x, g.y) <= 3)) return g;
  }
  const c = p.cargo![0], kieu = sp(c).kieuDi;
  const far = targets.filter(b => ferryWorth(ctx, kieu, p, b));
  return nearestTarget(ctx, p, far) ?? nearestTarget(ctx, p, targets);
}

function planFerry(ctx: Ctx) {
  const { mine } = ctx;
  const planes = mine.filter(u => sp(u).cho);
  // chưa có máy bay vẫn tìm quân cần chở: để biết mà gọi máy bay (bestBuy)
  const needs: Unit[] = [];
  // chiếm hết nhà trống đi bộ tới được rồi mới chở quân sang đánh (D-228): trước đó quân lo chiếm nhà bên mình
  const capturers = mine.filter(u => sp(u).chiemNha && !sp(u).cho);
  const ferryOn = !ctx.keys.length ? !ctx.s.buildings.some(b => b.owner === null && capturers.some(c => !ferryWorth(ctx, sp(c).kieuDi, c, b))) : true;
  for (const u of mine) {
    if (sp(u).cho || choCan(sp(u)) === null || modeOf(u) !== 'tan-cong' || !ferryOn) { delete u.dich; continue; }
    const g = ctx.goals.get(u.uid);
    if (g && ferryWorth(ctx, sp(u).kieuDi, u, g)) { needs.push(u); u.dich = { x: g.x, y: g.y }; } // nhớ đích để máy bay chở tới đúng chỗ (D-228)
    else delete u.dich;
  }
  for (const u of needs) ctx.ferry.add(u.uid);
  const taken = new Set<number>();
  for (const p of planes) {
    const room = (sp(p).cho ?? 0) - choDung(p);
    let best: Unit | null = null, bd = Infinity;
    for (const u of needs) {
      if (taken.has(u.uid) || (choCan(sp(u)) ?? Infinity) > room) continue;
      const d = dist(p.x, p.y, u.x, u.y);
      if (d < bd) { bd = d; best = u; }
    }
    if (!best || (p.cargo?.length && bd > AI_CONFIG.ferryWait)) continue; // đã chở quân mà không còn ai cần đón ở gần: giữ đích bay đi thả
    taken.add(best.uid);
    ctx.goals.set(p.uid, { x: best.x, y: best.y });
  }
}

/**
 * Màn thủ, máy tấn công (D-172): quân chiếm nhà gần nhất đi thẳng tới nhà phải chiếm; vài con đi chiếm nhà gọi quân ở gần
 * nhà đó (để gọi chuột ra gần); còn lại cũng đi tới nhà phải chiếm, chuột trước chết thì chuột sau thay.
 */
function assignAttackerCapturers(ctx: Ctx, capturers: Unit[], targets: Building[]) {
  const dKey = (b: { x: number; y: number }) => Math.min(...ctx.keys.map(k => dist(b.x, b.y, k.x, k.y)));
  const forward = targets.filter(b => !ctx.keys.includes(b) && BUILDING[b.kind].build && dKey(b) <= AI_CONFIG.forwardRange);
  const walk = (u: Unit, b: Building) => (b.capBy === u.uid ? -1 : field(ctx, sp(u).kieuDi, [b]).get(key(u.x, u.y)) ?? Infinity);
  const free = new Set(capturers);
  for (const k of ctx.keys) { // nhà phải chiếm: con gần nhất
    let best: Unit | null = null, bd = Infinity;
    for (const u of free) { const d = walk(u, k); if (d < bd) { bd = d; best = u; } }
    if (best) { free.delete(best); ctx.goals.set(best.uid, { x: k.x, y: k.y }); }
  }
  const pairs: { d: number; u: Unit; b: Building }[] = [];
  for (const u of free) for (const b of forward) pairs.push({ d: walk(u, b), u, b });
  pairs.sort((a, b) => a.d - b.d);
  const usedB = new Set<Building>();
  for (const p of pairs) {
    if (!free.has(p.u) || usedB.has(p.b) || p.d === Infinity) continue;
    free.delete(p.u); usedB.add(p.b); ctx.goals.set(p.u.uid, { x: p.b.x, y: p.b.y });
  }
  // chuột còn thừa: chiếm nhà gần nhất chưa ai nhận (cắt thu nhập người chơi), hết nhà thì làm quân dự bị ở nhà phải chiếm (D-173)
  const rest = targets.filter(b => !ctx.keys.includes(b) && !usedB.has(b));
  for (const u of free) {
    const g = nearestTarget(ctx, u, rest) ?? nearestTarget(ctx, u, ctx.keys) ?? { x: u.x, y: u.y };
    const b = rest.find(x => x.x === g.x && x.y === g.y);
    if (b) rest.splice(rest.indexOf(b), 1);
    ctx.goals.set(u.uid, g);
  }
}

function pickEnemyGoal(ctx: Ctx, u: Unit): { x: number; y: number } | null {
  const S = sp(u);
  let best: Unit | null = null, bs = 0;
  for (const e of ctx.enemies) {
    if (!canHit(u, e)) continue;
    const cp = (counterPct(S, sp(e)) ?? 0) / 100, back = (counterPct(sp(e), S) ?? 0) / 100;
    const w = cp * value(sp(e)) * hpFrac(e) - 0.7 * back * value(S) * hpFrac(u); // hợp khắc chế thì dương
    const sc = (w * (threatensMine(ctx, e) ? 1.8 : 1)) / (1 + 0.12 * dist(u.x, u.y, e.x, e.y));
    if (sc > bs) { bs = sc; best = e; }
  }
  return best ? { x: best.x, y: best.y } : null; // không có mục tiêu hợp thì giữ chỗ, không lao vào chỗ thua
}

/** Máu mình có thể mất nếu đứng ở ô hiện tại của quân u (đã đặt tạm vào ô đó), tính bằng giá trị. */
function riskAt(ctx: Ctx, u: Unit, hpAfter: number): number {
  const k = key(u.x, u.y);
  let sum = 0;
  for (const e of ctx.enemies) {
    if (!ctx.attackable.get(e.uid)!.has(k) || !canHit(e, u)) continue;
    sum += rawDamage(ctx.s, e, u);
  }
  return (Math.min(hpAfter, sum) / mh(u)) * value(sp(u));
}

function captureGain(ctx: Ctx, u: Unit, b: Building): number {
  const dmg = soCon(u), full = BUILDING[b.kind].hp, val = buildingValue(b);
  let g: number;
  if (b.hp <= dmg) {
    g = val;
    if (winsByCapture(ctx.s, ctx.side, b)) g += AI_CONFIG.winBonus; // nhà cuối cùng, hoặc nhà chiếm là thắng theo luật màn (D-167)
  } else g = val * (AI_CONFIG.captureStart + AI_CONFIG.captureProgress * (dmg / full));
  if (b.capBy === u.uid) g += val * 0.2; // đang chiếm dở thì đừng bỏ
  if (b.owner) g *= 1.2; // chiếm nhà của địch còn cắt thu nhập của nó
  return g;
}

interface Cand { u: Unit; x: number; y: number; then: Then; score: number }

const K = AI_CONFIG.khon;
const KHON_OFF: AiKhon = { donDon: false, rutVe: false, nhu: false, canThi: false, doanNuoc: false, baoVay: false, doiQuan: false };

/**
 * Đoán nước (D-200, I-770): như riskAt, nhưng chỉ tính kẻ địch nào nhiều khả năng sẽ chọn đánh u ở lượt sau,
 * tức là đòn vào u đáng ít nhất predictSlack phần đòn tốt nhất mà kẻ đó đánh được vào quân mình. Không còn cộng dồn
 * mọi kẻ đánh tới được (mỗi kẻ chỉ đánh một lần), nên máy bớt sợ hão, và sợ đúng chỗ quân mình là miếng ngon nhất.
 */
function predictedRisk(ctx: Ctx, u: Unit, hpAfter: number): number {
  const k = key(u.x, u.y);
  let sum = 0;
  for (const e of ctx.enemies) {
    const th = ctx.attackable.get(e.uid)!;
    if (!th.has(k) || !canHit(e, u)) continue;
    const worth = (c: Unit) => (Math.min(c.hp, rawDamage(ctx.s, e, c)) / mh(c)) * value(sp(c));
    const mineW = worth(u);
    let bestW = mineW;
    for (const c of ctx.mine) if (c !== u && canHit(e, c) && th.has(key(c.x, c.y))) bestW = Math.max(bestW, worth(c));
    if (mineW >= K.predictSlack * bestW) sum += rawDamage(ctx.s, e, u);
  }
  return (Math.min(hpAfter, sum) / mh(u)) * value(sp(u));
}

/**
 * Bao vây (D-200, I-769): u (đặt tạm ở ô đang xét) đứng sát kẻ địch e đang yếu hoặc đang chiếm nhà mình: thưởng vì chặn một lối;
 * nếu mọi ô quanh e đều bị chặn (ngoài bản đồ, không đi được, hoặc có quân mình) thì thưởng thêm vì vây kín.
 */
function surroundGain(ctx: Ctx, u: Unit): number {
  const { s } = ctx;
  let g = 0;
  for (const [dx, dy] of DIRS) {
    const e = unitAt(s, u.x + dx, u.y + dy);
    if (!e || e.side === ctx.side || !ctx.enemies.includes(e)) continue;
    if (!(hpFrac(e) <= K.surroundHp || threatensMine(ctx, e))) continue;
    const open = DIRS.filter(([ex, ey]) => {
      const x = e.x + ex, y = e.y + ey;
      if (!inside(s, x, y) || passCost(s, sp(e).kieuDi, x, y) === null) return false;
      const o = unitAt(s, x, y);
      return !o || o.side === e.side;
    }).length;
    g += value(sp(e)) * (K.surround + (open === 0 ? K.surroundFull : 0));
  }
  return g;
}

/** Máy khôn, dồn đòn (D-198): sau đòn của u, kẻ e còn left máu; các quân mình chưa đi (trừ u) có hạ nốt được ngay trong lượt này không. */
function canFinish(ctx: Ctx, u: Unit, e: Unit, left: number): boolean {
  let sum = 0;
  for (const c of ctx.ready) {
    if (c === u || !canHit(c, e)) continue;
    let r = ctx.reachOf.get(c.uid);
    if (!r) { r = reachable(ctx.s, c); ctx.reachOf.set(c.uid, r); }
    const spot = DIRS.some(([dx, dy]) => {
      const o = unitAt(ctx.s, e.x + dx, e.y + dy);
      return r!.has(key(e.x + dx, e.y + dy)) && (!o || o === c);
    });
    if (!spot) continue;
    sum += rawDamage(ctx.s, c, e);
    if (sum >= left) return true;
  }
  return false;
}

/**
 * Máy khôn, nhử (D-198): u (đã đặt tạm vào ô đang xét) đứng chỗ một kẻ địch đắt hơn nó đánh tới được, mà mọi ô kẻ đó
 * phải đứng để đánh u đều có từ baitCover quân mình (còn khoẻ) đánh tới ở lượt sau. Trả về điểm thưởng, 0 là không nhử được.
 */
function baitGain(ctx: Ctx, u: Unit, enemyReach: Map<number, Map<string, number>>): number {
  const { s } = ctx;
  if (sp(u).chiemNha) return 0; // quân chiếm nhà còn việc chính là đi chiếm, không làm mồi
  if (!ctx.coverOf) { ctx.coverOf = new Map(); for (const c of ctx.mine) ctx.coverOf.set(c.uid, threatOf(s, c)); }
  const k = key(u.x, u.y);
  let best = 0;
  for (const e of ctx.enemies) {
    if (value(sp(e)) <= value(sp(u)) || !canHit(e, u) || !ctx.attackable.get(e.uid)!.has(k)) continue;
    let r = enemyReach.get(e.uid);
    if (!r) { r = reachable(s, e); enemyReach.set(e.uid, r); }
    const spots = DIRS.map(([dx, dy]) => [u.x + dx, u.y + dy]).filter(([x, y]) => r!.has(key(x, y)));
    if (!spots.length) continue;
    const guarded = spots.every(([x, y]) => {
      let n = 0;
      for (const c of ctx.mine) if (c !== u && canHit(c, e) && hpFrac(c) > K.retreatHp && ctx.coverOf!.get(c.uid)?.has(key(x, y))) n++;
      return n >= K.baitCover;
    });
    if (guarded) best = Math.max(best, value(sp(e)));
  }
  return best * K.baitWeight;
}

function evalUnit(ctx: Ctx, u: Unit): Cand | null {
  const { s, side } = ctx, S = sp(u), m = modeOf(u), ox = u.x, oy = u.y;
  const reach = reachable(s, u);
  const goal = ctx.goals.get(u.uid) ?? null;
  const fld = goal ? field(ctx, S.kieuDi, [goal]) : null;
  const d0 = fld?.get(key(ox, oy));
  const dropGoal = u.cargo ? cargoGoal(ctx, u, s.buildings.filter(b => b.owner !== side)) : null; // chỗ quân được chở cần tới (D-228)
  const hx = u.hx ?? ox, hy = u.hy ?? oy;
  const riskW = AI_CONFIG.riskWeight[m] * ctx.patience * (ctx.keys.length ? (S.chiemNha ? AI_CONFIG.attackerCapturerRisk : AI_CONFIG.attackerRisk) : 1) // màn thủ: tấn công liên tục (D-176)
    * (ctx.khon.canThi ? K.nearRisk : 1); // cận thị (D-200): ít tính rủi ro chỗ đứng
  const risk = ctx.khon.doanNuoc ? predictedRisk : riskAt; // đoán nước (D-200): chỉ sợ đòn người chơi thật sự sẽ đánh
  const jitter = ctx.khon.canThi ? K.nearJitter : AI_CONFIG.jitter;
  const escorted = ctx.keys.length ? ctx.mine.filter(c => c !== u && sp(c).chiemNha) : [];
  // Máy khôn, rút về (D-198): quân sắp chết mà trong tầm đi có nhà mình thì về nhà hồi máu, thôi tiến lên
  const ownAt = (k: string) => { const [x, y] = k.split(',').map(Number); const ob = buildingAt(s, x, y); return !!ob && ob.owner === side; };
  // chỉ rút khi đang đứng chỗ bị đánh tới: không ai doạ thì cứ đánh tiếp, khỏi phí lượt
  const retreat = ctx.khon.rutVe && m !== 'dung-yen' && hpFrac(u) <= K.retreatHp && [...reach.keys()].some(ownAt) && riskAt(ctx, u, u.hp) > 0;
  const bait = ctx.khon.nhu && m === 'tan-cong' && !retreat && !S.chiemNha; // mồi nhử không phải quân chiếm nhà (xem baitGain)
  const enemyReach = new Map<number, Map<string, number>>();
  let best: Cand | null = null;
  try {
    for (const k of reach.keys()) {
      const [tx, ty] = k.split(',').map(Number);
      if (m === 'dung-yen' && (tx !== ox || ty !== oy)) continue;
      if (m === 'giu-cho' && dist(tx, ty, hx, hy) > AI_CONFIG.leash && dist(tx, ty, hx, hy) >= dist(ox, oy, hx, hy)) continue;
      const occ = unitAt(s, tx, ty);
      if (occ && occ !== u) { // ô có máy bay vận chuyển của mình còn chỗ: quân cần chở thì lên (I-867)
        if (ctx.ferry.has(u.uid) && canBoard(u, occ)) {
          const score = AI_CONFIG.boardBonus + ctx.rng() * AI_CONFIG.jitter;
          if (!best || score > best.score) best = { u, x: tx, y: ty, then: { t: 'wait' }, score };
        }
        continue;
      }
      u.x = tx; u.y = ty; // đặt tạm vào ô đang xét để luật Thủ theo ô và đánh trả tính đúng
      let opt: { then: Then; net: number; back: number; trade?: boolean } = { then: { t: 'wait' }, net: 0, back: 0 };
      const b = buildingAt(s, tx, ty);
      if (b && S.chiemNha && b.owner !== side) {
        let g = captureGain(ctx, u, b);
        if (ctx.keys.length && !ctx.keys.includes(b) && !(goal && goal.x === b.x && goal.y === b.y)) g *= AI_CONFIG.detourCapture; // màn thủ: đi thẳng tới mục tiêu (D-172)
        if (ctx.keys.includes(b)) g += AI_CONFIG.keyCaptureBonus; // đứng lên được nhà phải chiếm thì chiếm ngay (D-176)
        if (g > opt.net) opt = { then: { t: 'capture' }, net: g, back: 0 };
      }
      for (const [dx, dy] of DIRS) {
        const e = unitAt(s, tx + dx, ty + dy);
        if (!e || e.side === side || !canHit(u, e) || !ctx.enemies.includes(e)) continue; // quân địch không thấy thì máy không biết mà đánh
        const f = forecast(s, u, e);
        let gain = (f.dmg / mh(e)) * value(sp(e)) + (f.kill ? AI_CONFIG.killBonus * value(sp(e)) : 0);
        if (threatensMine(ctx, e)) {
          const ob = buildingAt(s, e.x, e.y)!, eb = buildingValue(ob) * (ob === mainHouse(s, side) ? AI_CONFIG.mainDefend : 1);
          gain += eb * AI_CONFIG.defendWeight * (f.dmg / mh(e)) + (f.kill ? eb * AI_CONFIG.defendKill : 0);
        }
        const reach = ctx.attackable.get(e.uid);
        const guarded = reach ? escorted.filter(c => reach.has(key(c.x, c.y)) && canHit(e, c)) : [];
        if (guarded.length) { // kẻ này đánh được chuột của mình ở lượt sau: bắn nó trước (D-176)
          const cv = Math.max(...guarded.map(c => value(sp(c)) * hpFrac(c)));
          gain += cv * AI_CONFIG.escortWeight * (f.kill ? 1 : f.dmg / mh(e));
        }
        if (ctx.khon.donDon) { // dồn đòn (D-198): ưu tiên kẻ đã mất máu; đòn mở đường cho quân sau hạ nốt cũng đáng; quân rẻ đánh phá né trước
          gain *= 1 + K.focusWounded * (1 - hpFrac(e));
          if (!f.kill && canFinish(ctx, u, e, e.hp - f.dmg)) gain += K.focusSetup * value(sp(e));
          if (!f.kill && e.ne >= 12 && value(S) <= 3000 && canFinish(ctx, u, e, e.hp - f.dmg)) gain += 0.12 * value(sp(e));
        }
        // đổi quân (D-200): hạ chắc được quân đắt hơn mình hoặc quân đang chiếm nhà mình thì đáng chịu rủi ro sau đòn; không áp cho quân giữ chốt
        const trade = ctx.khon.doiQuan && m !== 'giu-cho' && f.kill && (value(sp(e)) >= value(S) || threatensMine(ctx, e));
        if (trade) gain += K.tradeKill * value(sp(e));
        const net = gain - (f.back / mh(u)) * value(S) * AI_CONFIG.lossWeight;
        if (net > opt.net) opt = { then: { t: 'attack', target: e.uid }, net, back: f.back, trade };
      }
      if (u.cargo) for (let ci = 0; ci < u.cargo.length; ci++) for (const p of dropTiles(s, u, ci)) { // thả quân: gần nhà chưa của mình thì đáng (D-144); chở nhiều thì xét từng đơn vị (D-218)
        const c = u.cargo[ci];
        let near = Infinity, val = 0;
        if (dropGoal) { // có đích (D-228): tính đường quân được chở đi bộ từ ô thả tới đích; còn phải lội, đi vòng thì chưa thả
          if (ferryWorth(ctx, sp(c).kieuDi, p, dropGoal)) continue;
          near = field(ctx, sp(c).kieuDi, [dropGoal]).get(key(p.x, p.y)) ?? Infinity;
          const gb = buildingAt(s, dropGoal.x, dropGoal.y);
          val = gb && gb.owner !== side ? buildingValue(gb) : value(sp(c));
        } else {
          let nb: Building | null = null;
          for (const t of s.buildings) if (t.owner !== side) { const d = dist(p.x, p.y, t.x, t.y); if (d < near) { near = d; nb = t; } }
          if (!nb) continue;
          val = buildingValue(nb);
        }
        const cox = c.x, coy = c.y;
        c.x = p.x; c.y = p.y;
        const dropRisk = risk(ctx, c, c.hp) * AI_CONFIG.dropRiskWeight;
        c.x = cox; c.y = coy;
        const rawNet = val * AI_CONFIG.dropWeight / (1 + near);
        const net = Math.max(near <= 2 ? 100 : 0, rawNet - dropRisk);
        if (net > opt.net) opt = { then: { t: 'drop', x: p.x, y: p.y, i: ci }, net, back: 0 };
      }
      const hpAfter = u.hp - opt.back;
      let score = opt.net - risk(ctx, u, hpAfter) * riskW * (opt.trade ? K.tradeRisk : 1);
      if (S.nhanThuO) {
        const oThu = b ? BUILDING[b.kind].thu : TERRAIN[s.terrain[ty][tx]].thu;
        score += oThu * AI_CONFIG.coverWeight;
      }
      if (side === 'ngoai-vuon' && m === 'giu-cho' && !S.boss && s.rules?.winAt && dist(tx, ty, s.rules.winAt.x, s.rules.winAt.y) <= 2) {
        score += AI_CONFIG.bossGuardWeight;
      }
      if (ctx.khon.baoVay) score += surroundGain(ctx, u); // bao vây (D-200)
      if (b && b.owner === side && hpAfter < maxHp(S)) { // hồi máu trên nhà mình vào đầu lượt sau
        const tenth = maxHp(S) / 10, n = Math.min(BUILDING[b.kind].heal, Math.ceil((maxHp(S) - hpAfter) / tenth - 1e-9));
        if (s.food[side] >= n * S.gia * 0.1) score += ((n * tenth) / maxHp(S)) * value(S) * AI_CONFIG.healWeight;
      }
      if (ctx.claim.has(k) && opt.then.t !== 'capture') score -= AI_CONFIG.blockClaimCost; // không đứng chắn nhà chuột cần chiếm (D-173)
      else if (ctx.keys.length && b && b.owner && b.owner !== side && BUILDING[b.kind].build && opt.then.t !== 'capture') score += AI_CONFIG.blockFactoryBonus; // đứng lên nhà gọi quân của người chơi để chặn (D-176)
      else if (!S.chiemNha && b && b.owner !== side && opt.then.t === 'wait') score -= 2000; // quân không chiếm nhà không đứng lì chắn trên nhà chưa của mình
      if (retreat && b && b.owner === side) score += value(S) * K.retreatWeight; // rút về nhà hồi máu (D-198)
      if (bait && opt.then.t !== 'capture') score += baitGain(ctx, u, enemyReach); // nhử (D-198)
      const dt = fld?.get(k);
      if (!retreat && d0 !== undefined && dt !== undefined) score += AI_CONFIG.progressPerStep * (d0 - dt);
      const moved = tx !== ox || ty !== oy;
      if (moved) score -= AI_CONFIG.moveCost;
      if (s.aiBuy && opt.then.t === 'wait' && isFactory(ctx, tx, ty)) score -= AI_CONFIG.blockFactoryCost;
      // quân giữ chỗ bước ra khỏi nhà gọi quân để nhường chỗ thì không tính là bỏ vị trí
      if (moved && m === 'giu-cho' && opt.then.t === 'wait' && dist(tx, ty, hx, hy) >= dist(ox, oy, hx, hy) && !(s.aiBuy && isFactory(ctx, ox, oy))) score -= AI_CONFIG.guardIdleCost;
      score += ctx.rng() * jitter;
      if (!best || score > best.score) best = { u, x: tx, y: ty, then: opt.then, score };
    }
  } finally { u.x = ox; u.y = oy; }
  return best;
}

/** Bộ số gọi quân theo mức máy (D-187): mức 1 (hoặc không ghi) là AI_CONFIG, mức 2, 3 thay các số trong AI_CONFIG.levels;
 *  bản đồ chỉnh tay (aiTune) thì đè tiếp lên trên. Số quân gọi mỗi lượt chỉnh tay dùng cho cả màn thủ. */
export function levelConfig(level?: number, tune?: AiTune) {
  const C = { ...AI_CONFIG, ...(AI_CONFIG.levels[level ?? 1] ?? {}) };
  if (tune?.buysPerTurn !== undefined) C.buysPerTurn = C.attackerBuysPerTurn = tune.buysPerTurn;
  if (tune?.armyLead !== undefined) C.armyLead = tune.armyLead;
  return C;
}

/** Gọi thêm quân: chọn loài hợp khắc chế với quân địch đang có, đủ quân chiếm nhà, rẻ thì cộng nhẹ. */
function bestBuy(ctx: Ctx): AiAction | null {
  const { s, side, mine, enemies } = ctx;
  const C = side === 'ngoai-vuon' ? levelConfig(s.aiLevel, s.aiTune) : AI_CONFIG; // mức máy của màn (D-187)
  if (!s.aiBuy || mine.length >= C.maxUnits) return null;
  const attacker = ctx.keys.length > 0; // màn thủ, máy là phe tấn công (D-172): dồn quân, không giới hạn theo quân người chơi
  if (mine.filter(u => u.fresh).length >= (attacker ? C.attackerBuysPerTurn : C.buysPerTurn)) return null;
  // D-230, D-231: quân máy (kể cả quân đang ngồi trên máy bay, trừ quân còn dưới 25% máu) không quá quân người chơi cộng 2, 4, 6 con theo bản; máy bay vận chuyển cũng tính (D-231, thay ngoại lệ của D-228)
  const army = (sd: Side, skipWeak: boolean) => s.units.filter(u => u.side === sd).flatMap(u => [u, ...(u.cargo ?? [])])
    .filter(u => !skipWeak || u.hp >= maxHp(sp(u)) * AI_CONFIG.weakHp).length;
  if (!attacker && army(side, true) >= army(side === 'ngoai-vuon' ? 'trong-nha' : 'ngoai-vuon', false) + C.armyLead) return null;
  const targets = s.buildings.filter(b => b.owner !== side).length;
  const capN = mine.filter(u => sp(u).chiemNha).length;
  const need = Math.max(0, targets - capN); // còn thiếu bao nhiêu quân chiếm nhà
  const maxGia = AI_CONFIG.giaChuan;
  let wsum = 0;
  for (const e of enemies) wsum += value(sp(e)) * hpFrac(e);
  let best: { score: number; b: Building; S: Species } | null = null;
  // chỗ trên máy bay còn thiếu cho các quân đang cần chở (I-867)
  const ferryShort = [...ctx.ferry].reduce((a, id) => { const u = mine.find(x => x.uid === id); return a + (u ? choCan(sp(u)) ?? 0 : 0); }, 0)
    - mine.filter(u => sp(u).cho).reduce((a, p) => a + (sp(p).cho ?? 0) - choDung(p), 0);
  const ferrySpare = mine.filter(u => sp(u).cho).reduce((a, p) => a + (sp(p).cho ?? 0) - choDung(p), 0);
  const landTargets = [...s.buildings.filter(b => b.owner !== side), ...enemies.filter(e => sp(e).kieuDi !== 'Bay')];
  const rich = s.food[side] >= AI_CONFIG.richFoodThreshold && (!attacker || capN >= AI_CONFIG.attackerCapturers);
  for (const b of s.buildings) for (const S of buildable(s, b)) {
    if (s.food[side] < S.gia || s.fuel[side] < S.xang) continue;
    let fit = 0;
    if (wsum > 0) {
      for (const e of enemies) {
        const w = value(sp(e)) * hpFrac(e);
        fit += (w * ((counterPct(S, sp(e)) ?? 0) - 0.8 * (counterPct(sp(e), S) ?? 0))) / 100;
      }
      fit /= wsum;
    }
    let front = 0;
    if (enemies.length) front = Math.min(...enemies.map(e => dist(b.x, b.y, e.x, e.y)));
    if ((S.kieuDi === 'Bánh' || S.kieuDi === 'Xích') && landTargets.length) {
      const hasPath = field(ctx, S.kieuDi, landTargets).has(key(b.x, b.y));
      if (!hasPath && ferrySpare < (choCan(S) ?? Infinity)) {
        const nearFly = S.kind === 'Xe jeep' && enemies.some(e => sp(e).kieuDi === 'Bay' && dist(b.x, b.y, e.x, e.y) <= 7);
        if (!nearFly) fit -= 2.0; // tránh gọi xe bị kẹt sông khi chưa có máy bay chở (I-867)
      }
    }
    if (S.cho && ferryShort > 0) fit += AI_CONFIG.ferryBuy; // máy bay không đánh được nên điểm khắc chế thấp; cần chở quân thì vẫn đáng gọi (I-867)
    const cheapW = rich ? 0 : C.buyCheap;
    const strongW = rich ? Math.max(C.buyStrong, 0.3) : C.buyStrong;
    let score = fit + (S.chiemNha ? Math.min(1, need) * 0.6 + (need > 1 ? 0.2 : 0) : 0) + cheapW * (1 - S.gia / maxGia) + strongW * Math.min(1, S.gia / maxGia) - 0.01 * front + ctx.rng() * 0.02;
    if (attacker) { // gọi chuột trước khi thiếu quân chiếm nhà, gọi ở nhà gần nhà phải chiếm (D-172)
      if (S.chiemNha && capN < AI_CONFIG.attackerCapturers) score += 0.6;
      score -= AI_CONFIG.attackerFront * Math.min(...ctx.keys.map(k => dist(b.x, b.y, k.x, k.y)));
    }
    if (!best || score > best.score) best = { score, b, S };
  }
  return best && best.score > AI_CONFIG.buyMinScore ? { k: 'buy', x: best.b.x, y: best.b.y, sp: best.S.id, score: best.score } : null;
}

/** Điểm nhử (D-198) nếu quân uid của phe đang đi đứng ở ô (x, y); dùng cho bài thử và để xem máy nghĩ gì. */
export function baitScoreAt(s: State, uid: number, x: number, y: number): number {
  const ctx = makeCtx(s, () => 0), u = s.units.find(v => v.uid === uid)!, ox = u.x, oy = u.y;
  u.x = x; u.y = y;
  try { return baitGain(ctx, u, new Map()); } finally { u.x = ox; u.y = oy; }
}

/** Rủi ro (tính bằng giá trị) nếu quân uid đứng ở (x, y): cách thường (mọi kẻ đánh tới được) và cách đoán nước (D-200). Cho bài thử. */
export function riskScoresAt(s: State, uid: number, x: number, y: number): { all: number; predicted: number } {
  const ctx = makeCtx(s, () => 0), u = s.units.find(v => v.uid === uid)!, ox = u.x, oy = u.y;
  u.x = x; u.y = y;
  try { return { all: riskAt(ctx, u, u.hp), predicted: predictedRisk(ctx, u, u.hp) }; } finally { u.x = ox; u.y = oy; }
}

/** Điểm bao vây (D-200) nếu quân uid đứng ở (x, y). Cho bài thử. */
export function surroundScoreAt(s: State, uid: number, x: number, y: number): number {
  const ctx = makeCtx(s, () => 0), u = s.units.find(v => v.uid === uid)!, ox = u.x, oy = u.y;
  u.x = x; u.y = y;
  try { return surroundGain(ctx, u); } finally { u.x = ox; u.y = oy; }
}

/** Nước kế tiếp của phe đang đi: quân tốt nhất đi và làm một việc; hết quân thì gọi thêm quân; hết việc thì kết thúc lượt. */
export function nextAction(s: State, rng: Rng = Math.random): AiAction {
  const ctx = makeCtx(s, rng);
  let best: Cand | null = null;
  for (const u of ctx.ready) {
    const c = evalUnit(ctx, u);
    if (c && (!best || c.score > best.score)) best = c;
  }
  if (best) return { k: 'unit', uid: best.u.uid, x: best.x, y: best.y, then: best.then, score: best.score };
  return bestBuy(ctx) ?? { k: 'end' };
}

/** Thực hiện một nước bằng các hàm luật. Nước không còn hợp lệ thì quân đó đứng chờ, để vòng lặp luôn đi tiếp. */
export function applyAction(s: State, a: AiAction, rng: Rng = Math.random): boolean {
  if (a.k === 'end') { endTurn(s); return true; }
  if (a.k === 'buy') { const b = buildingAt(s, a.x, a.y); return !!b && !!buy(s, b, a.sp); }
  const u = s.units.find(x => x.uid === a.uid);
  if (!u) return false;
  if (!moveUnit(s, u, a.x, a.y)) { wait(s, u); return false; }
  if (u.done) return true; // bị chặn bởi quân địch nấp trong sương mù: hết lượt của quân này
  const t = a.then;
  if (t.t === 'capture') { if (!capture(s, u)) wait(s, u); }
  else if (t.t === 'attack') { const d = s.units.find(x => x.uid === t.target); if (!d || !attack(s, u, d, rng)) wait(s, u); }
  else if (t.t === 'drop') { if (!dropCargo(s, u, t.x, t.y, t.i ?? 0)) wait(s, u); }
  else wait(s, u);
  return true;
}

/** Chơi trọn một lượt của phe đang đi rồi đổi lượt (dùng cho giả lập và bài thử). */
export function runAiTurn(s: State, rng: Rng = Math.random, maxSteps = 300): AiAction[] {
  const side = s.side, acts: AiAction[] = [];
  for (let i = 0; i < maxSteps && !s.winner && s.side === side; i++) {
    const a = nextAction(s, rng);
    acts.push(a);
    const ok = applyAction(s, a, rng);
    if (a.k === 'end') return acts;
    if (!ok && a.k === 'buy') break; // không gọi được thì thôi, tránh lặp mãi
  }
  if (!s.winner && s.side === side) endTurn(s);
  return acts;
}
