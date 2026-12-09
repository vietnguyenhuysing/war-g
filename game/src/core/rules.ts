// Luật trận của core game (D-112). Không phụ thuộc Phaser để chạy được bằng test.
import { AiMode, Boost, BUILDING, BuildingKind, COUNTER, KieuDi, RULES, Side, SIDES, SPECIES, Species, TERRAIN, TerrainId, other, speciesById } from './data';

export interface Unit {
  uid: number;
  sp: string; // id loài
  side: Side;
  x: number;
  y: number;
  hp: number;
  ne: number; // tỷ lệ né hiện tại, cộng dồn (D-019)
  done: boolean; // đã hành động lượt này
  fresh: boolean; // mới gọi lượt này, chờ lượt sau (D-092)
  ai?: AiMode; // hành vi khi do máy điều khiển; không ghi thì là tấn công (D-116)
  hx?: number; // ô nhà của quân (nơi xuất hiện), để quân giữ chỗ biết quay về
  hy?: number;
  cargo?: Unit[]; // máy bay vận chuyển đang chở các đơn vị này (D-144, D-218), không bao giờ là mảng rỗng; đơn vị được chở không nằm trong s.units
  tha?: boolean; // máy bay vận chuyển đã thả một đơn vị lượt này: không đi nữa, chỉ thả tiếp hoặc chờ (D-218)
  dich?: { x: number; y: number }; // máy đánh: ô quân này cần máy bay chở tới (I-867, D-228); máy bay đang chở nó bay về đó rồi thả
  buocDung?: number; // số bước đã đi trong lượt này (Đánh rồi lùi, D-235)
  lui?: number; // Đánh rồi lùi: xe jeep vừa đánh xong còn được lùi tối đa chừng này bước
  dong?: boolean; // lượt này đã đi hoặc đã đánh (để biết đứng yên cả lượt: Băng bó, Phục kích)
  yen?: boolean; // lượt trước của phe mình đứng yên cả lượt (không đi, không đánh)
  phucDung?: boolean; // đã phục kích trong lượt địch này
}
export interface Building { kind: BuildingKind; x: number; y: number; owner: Side | null; hp: number; capBy: number | null }
export interface State {
  w: number;
  h: number;
  terrain: TerrainId[][]; // [y][x]
  buildings: Building[];
  units: Unit[];
  side: Side; // phe đang đi
  round: number; // vòng thứ mấy (mỗi vòng hai phe đều đi)
  food: Record<Side, number>;
  fuel: Record<Side, number>;
  nextUid: number;
  winner: Side | 'hoa' | null;
  log: string[];
  turnLimit: number; // giới hạn lượt của màn (D-102)
  canBuild: Record<Side, string[]>; // binh chủng gọi được ở màn này
  aiBuy: boolean; // máy có được gọi thêm quân không (D-116)
  aiLevel?: number; // mức máy của phe Ngoài vườn (D-187): 1 giới hạn D-130, 2 nấc giữa, 3 hung hăng (D-179, D-180); không ghi là 1
  aiTune?: AiTune; // chỉnh tay số gọi quân của máy trên nền mức máy (D-187)
  aiKhon?: AiKhon; // máy khôn của phe Ngoài vườn (D-198, I-767): hành vi nào đang bật
  fog?: boolean; // bản đồ có sương mù: mỗi phe chỉ thấy quanh quân và nhà của mình (I-669)
  name: string;
  reserve?: Reserve[]; // quân chưa vào trận, xuất hiện từ vòng from (D-135, như sóc tới từ lượt 3 ở màn 3)
  rules?: MapRules; // luật thắng thua riêng của màn (D-146)
  mainAt?: Partial<Record<Side, { x: number; y: number }>>; // nhà chính của mỗi phe (D-248): chiếm được nhà chính của bên kia là thắng, mất nhà chính của mình là thua
  capDich?: number; // cấp của quân địch lúc dựng ván (D-082, D-108); không ghi là cấp 1, số gốc
  boost?: Boost; // phần cộng cho phe Trong nhà lúc dựng ván: bảng sao (D-234) và cấp binh chủng (D-236); không ghi là gốc
  hatGiong?: number; // hạt giống đã nhận khi thắng ván này (D-236), ghi để không nhận hai lần
  theLuc?: number; // thể lực đã trả khi bắt đầu ván này với máy (D-090)
  traLai?: number; // thể lực đã trả lại khi thua hoặc bỏ ván (D-090), ghi để không trả hai lần
  skills?: string[]; // kỹ năng phe Trong nhà mang vào trận (D-091, D-235)
  skillUsed?: string[]; // kỹ năng chủ động đã dùng trong trận (mỗi trận một lần)
  region?: number; // vùng của bản đồ: quyết định ô đặc trưng (Thổ địa, Chân quen đường)
}
/** Luật thắng thua riêng của màn (D-146), thêm vào luật chung "chiếm hết nhà". Chỉ áp cho phe người chơi (Trong nhà). */
export interface MapRules {
  surviveRounds?: number; // giữ được nhà lớn tới hết vòng này là thắng (màn thủ, màn 6)
  loseIfLostLon?: boolean; // mất hết nhà lớn là thua (màn thủ)
  holdAt?: { x: number; y: number }; // nhà phải giữ (màn thủ, D-170): mất nhà này là thua; có surviveRounds thì giữ nhà này tới hết vòng là thắng
  timeoutLoser?: Side; // hết giới hạn lượt thì phe này thua, không tính hoà (màn câu đố, màn 7)
  winAt?: { x: number; y: number }; // chiếm được nhà ở ô này là thắng (ổ trùm, nhà ở cửa sổ)
  killAll?: boolean; // hạ hết quân địch (kể cả quân chưa vào trận) là thắng (màn 1, D-159)
  buildFrom?: Record<string, number>; // binh chủng -> vòng: cả hai phe chỉ gọi được binh chủng này từ vòng đó (màn 8: máy bay vận chuyển sau khi bồ câu, ngỗng bay vào, D-229)
  enemyBuildFrom?: Record<string, number>; // binh chủng -> vòng: phe Ngoài vườn chỉ gọi được binh chủng này từ vòng đó (màn 6: chim sẻ sau khi viện quân chim sẻ bay vào, D-169)
  bossHeal?: number; // trùm tự hồi chừng này máu đầu mỗi lượt của phe nó (bản Khó/Siêu khó màn 10, D-104)
}
export interface Reserve { sp: string; side: Side; x: number; y: number; ai?: AiMode; from: number; cargo?: string | string[] }

/** Chỉnh tay cách máy gọi quân của một bản đồ, đè lên số của mức máy (D-187). */
export type AiTune = { buysPerTurn?: number; armyLead?: number };
/**
 * Cách đánh của máy (D-198, D-200): dồn đòn hạ gọn một quân; quân sắp chết rút về nhà hồi máu; nhử người chơi vào tầm đánh;
 * cận thị (bớt tính rủi ro, thỉnh thoảng đi nước dở); đoán nước người chơi; bao vây; đổi quân có tính toán.
 */
export type AiKhon = { donDon: boolean; rutVe: boolean; nhu: boolean; canThi: boolean; doanNuoc: boolean; baoVay: boolean; doiQuan: boolean };
export type Rng = () => number;

export const sp = (u: Unit): Species => speciesById(u.sp);
export const maxHp = (s: Species) => Math.round(s.con * s.mauCon * 1000) / 1000; // làm tròn để quân đã nâng máu (mauCon lẻ) vẫn ra số nguyên
export const soCon = (u: Unit) => Math.ceil(u.hp / sp(u).mauCon - 1e-9); // D-033
export const unitAt = (s: State, x: number, y: number) => s.units.find(u => u.x === x && u.y === y);
export const buildingAt = (s: State, x: number, y: number) => s.buildings.find(b => b.x === x && b.y === y);
export const inside = (s: State, x: number, y: number) => x >= 0 && y >= 0 && x < s.w && y < s.h;
export const key = (x: number, y: number) => `${x},${y}`;
export const roundsLeft = (s: State) => s.turnLimit - s.round + 1; // D-106: đếm lùi

const log = (s: State, m: string) => { s.log.push(m); if (s.log.length > 50) s.log.shift(); };

// ---------- Kỹ năng mang theo (D-091, D-235) ----------
/** Ô đặc trưng của từng vùng, cho Thổ địa và Chân quen đường. Vùng chưa ghi thì dùng thảm. */
export const REGION_TILE: Record<number, TerrainId> = { 1: 'tham' };
export const regionTile = (s: State): TerrainId => REGION_TILE[s.region ?? 1] ?? 'tham';
/** Phe side có mang kỹ năng id không. Chỉ phe Trong nhà có kỹ năng. */
export const hasSkill = (s: State, id: string, side: Side = 'trong-nha'): boolean => side === 'trong-nha' && !!s.skills?.includes(id);
/** Kỹ năng chủ động id dùng được ngay không: đang lượt phe Trong nhà, có mang, chưa dùng trong trận. */
export const skillReady = (s: State, id: string): boolean => !s.winner && s.side === 'trong-nha' && hasSkill(s, id) && !s.skillUsed?.includes(id);
const markUsed = (s: State, id: string) => { (s.skillUsed ??= []).push(id); };
/** Lương thực và xăng phe side nhận mỗi lượt từ nhà đang giữ, kể cả phần cộng bảng sao. */
export function incomeOf(s: State, side: Side): { food: number; fuel: number } {
  let food = 0, fuel = 0;
  const up = side === 'trong-nha' ? s.boost : undefined; // ô nhà của bảng sao: cho thêm lương thực (nguồn xăng thì xăng) mỗi lượt
  for (const b of s.buildings) if (b.owner === side) {
    const d = BUILDING[b.kind], more = up?.nha[b.kind] ?? 0;
    food += d.food + (d.food ? more : 0); fuel += d.fuel + (d.fuel && !d.food ? more : 0);
  }
  return { food, fuel };
}

// ---------- Sương mù (I-669 đến I-672) ----------
const manhattan = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

/** Tầm nhìn của quân u ở ô đang đứng: quân mặt đất đứng trên đồ đạc nhìn xa thêm (I-670). */
export function visionOf(s: State, u: Unit): number {
  const S = sp(u);
  const onFurniture = S.kieuDi !== 'Bay' && !buildingAt(s, u.x, u.y) && s.terrain[u.y][u.x] === 'dodac';
  return S.nhin + (onFurniture ? RULES.nhinDoDac : 0) + (s.fog && hasSkill(s, 'mat-cu', u.side) ? 1 : 0); // Mắt cú: nhìn xa thêm 1 ô (D-235)
}

/** Các ô phe side đang nhìn thấy: quanh mỗi quân theo tầm nhìn, quanh mỗi nhà của mình. Không có sương mù thì null, nghĩa là thấy hết. */
export function sightOf(s: State, side: Side): Set<string> | null {
  if (!s.fog) return null;
  const out = new Set<string>();
  const around = (cx: number, cy: number, r: number) => {
    for (let dy = -r; dy <= r; dy++) for (let dx = -(r - Math.abs(dy)); dx <= r - Math.abs(dy); dx++) {
      if (inside(s, cx + dx, cy + dy)) out.add(key(cx + dx, cy + dy));
    }
  };
  for (const u of s.units) if (u.side === side) around(u.x, u.y, visionOf(s, u));
  for (const b of s.buildings) if (b.owner === side) around(b.x, b.y, RULES.nhaNhin);
  return out;
}

/**
 * Phe side có thấy quân u không. Quân mình luôn thấy. Quân địch phải đứng trong vùng nhìn; đứng ở ô giấu quân (gầm, I-671)
 * thì chỉ thấy khi có quân của side đứng sát, như rừng trong game gốc. sight truyền vào để khỏi tính lại khi xét nhiều quân.
 */
export function canSee(s: State, side: Side, u: Unit, sight: Set<string> | null = sightOf(s, side)): boolean {
  if (!sight || u.side === side) return true;
  if (!sight.has(key(u.x, u.y))) return false;
  if (!buildingAt(s, u.x, u.y) && TERRAIN[s.terrain[u.y][u.x]].an) return s.units.some(o => o.side === side && manhattan(o, u) === 1);
  return true;
}

// ---------- Di chuyển ----------
export function moveCost(s: State, kieu: KieuDi, x: number, y: number, side?: Side): number | null {
  if (buildingAt(s, x, y)) return 1;
  const c = TERRAIN[s.terrain[y][x]].cost[kieu];
  if (c !== null && side && hasSkill(s, 'chan-quen', side) && s.terrain[y][x] === regionTile(s)) return 1; // Chân quen đường: ô đặc trưng của vùng chỉ tốn 1 bước (D-235)
  return c;
}

/** Số bước để đi ngang qua ô (x, y): như moveCost, thêm ô quân bay bay qua được mà không dừng lại được (gầm, D-164). */
export function passCost(s: State, kieu: KieuDi, x: number, y: number, side?: Side): number | null {
  const c = moveCost(s, kieu, x, y, side);
  if (c !== null || kieu !== 'Bay') return c;
  return TERRAIN[s.terrain[y][x]].quaBay ?? null;
}

/** Tìm đường từ chỗ quân đang đứng: ô nào tới được, tốn bao nhiêu bước, và ô liền trước trên đường rẻ nhất (để dựng lại đường đi). */
function explore(s: State, u: Unit) {
  const S = sp(u), out = new Map<string, number>(), best = new Map<string, number>(), prev = new Map<string, string>();
  const q: [number, number, number][] = [[u.x, u.y, 0]];
  best.set(key(u.x, u.y), 0);
  if (u.tha) { out.set(key(u.x, u.y), 0); return { out, prev }; } // máy bay đã thả quân lượt này: đứng yên (D-218)
  const loi = (x: number, y: number) => !buildingAt(s, x, y) && !!TERRAIN[s.terrain[y][x]].loi?.includes(S.kieuDi);
  const startLoi = loi(u.x, u.y); // đang lội dưới nước: lượt này chỉ đi được 1 ô (D-227)
  // Sương mù: quân địch mình không thấy thì coi như không có (đi vào thì bị chặn, xem moveUnit)
  let sight: Set<string> | null | undefined;
  const seen = (o: Unit) => { if (!s.fog) return true; if (sight === undefined) sight = sightOf(s, u.side); return canSee(s, u.side, o, sight); };
  while (q.length) {
    q.sort((a, b) => a[2] - b[2]);
    const [x, y, c] = q.shift()!;
    if (c > (best.get(key(x, y)) ?? Infinity)) continue;
    const o = unitAt(s, x, y);
    const stop = (x === u.x && y === u.y) || moveCost(s, S.kieuDi, x, y, u.side) !== null; // ô chỉ bay qua được (gầm) thì không dừng lại (D-164)
    if (stop && (!o || o === u || (o.side !== u.side && !seen(o)) || canBoard(u, o))) out.set(key(x, y), c); // ô có máy bay vận chuyển của mình còn trống chỗ: bộ binh lên được (D-144)
    const start = x === u.x && y === u.y;
    if (!start && (startLoi || loi(x, y))) continue; // bước xuống nước là dừng; đang lội thì chỉ đi 1 ô (D-227)
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (!inside(s, nx, ny)) continue;
      const mc = passCost(s, S.kieuDi, nx, ny, u.side);
      if (mc === null) continue;
      const nc = c + mc;
      if (nc > (u.lui || S.buoc) && !(startLoi && start)) continue; // Đánh rồi lùi: chỉ đi trong số bước được lùi // đang lội: bước 1 ô ra khỏi nước dù ô đó tốn bao nhiêu
      const occ = unitAt(s, nx, ny);
      if (occ && occ.side !== u.side && seen(occ)) continue;
      if (nc < (best.get(key(nx, ny)) ?? Infinity)) { best.set(key(nx, ny), nc); prev.set(key(nx, ny), key(x, y)); q.push([nx, ny, nc]); }
    }
  }
  return { out, prev };
}

/** Số chỗ loài S chiếm trên máy bay vận chuyển (D-218); null là không lên được (quân bay, trùm). */
export const choCan = (S: Species): number | null => (S.boss ? null : RULES.choTrenMayBay[S.kind] ?? null);
/** Số chỗ đã dùng trên máy bay vận chuyển t. */
export const choDung = (t: Unit) => (t.cargo ?? []).reduce((a, c) => a + (choCan(sp(c)) ?? 0), 0);
/** Đơn vị mặt đất u lên được máy bay vận chuyển t (cùng phe, còn đủ chỗ cho u) (D-144, D-218). */
export const canBoard = (u: Unit, t: Unit) => {
  const need = choCan(sp(u)), cap = sp(t).cho;
  return t !== u && t.side === u.side && !!cap && need !== null && choDung(t) + need <= cap;
};

/** Các ô đi tới được (kể cả ô đang đứng), giá trị là số bước đã tốn. Đi xuyên quân mình, không xuyên quân địch. */
export function reachable(s: State, u: Unit): Map<string, number> { return explore(s, u).out; }

/** Các ô mà u đánh trúng được ở lượt của nó: mọi ô kề với ô nó đi tới được (I-660). Máy cũng dùng đúng hàm này để tính rủi ro, người chơi xem "vùng nguy hiểm" cũng từ đây. */
export function threatOf(s: State, u: Unit): Set<string> {
  const out = new Set<string>();
  for (const k of reachable(s, u).keys()) {
    const [x, y] = k.split(',').map(Number);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (inside(s, x + dx, y + dy)) out.add(key(x + dx, y + dy));
  }
  return out;
}

/** Đường đi rẻ nhất từ chỗ quân đang đứng tới (x, y), liệt kê từng ô, gồm cả ô xuất phát và ô tới (cho hiệu ứng đi, I-668). Không tới được thì null. */
export function pathTo(s: State, u: Unit, x: number, y: number): { x: number; y: number }[] | null {
  const { out, prev } = explore(s, u);
  if (!out.has(key(x, y))) return null;
  const path: { x: number; y: number }[] = [];
  for (let k: string | undefined = key(x, y); k !== undefined; k = prev.get(k)) {
    const [px, py] = k.split(',').map(Number);
    path.push({ x: px, y: py });
  }
  return path.reverse();
}

function leaveCapture(s: State, u: Unit) {
  for (const b of s.buildings) if (b.capBy === u.uid) { b.capBy = null; b.hp = BUILDING[b.kind].hp; } // D-027: rời ô thì máu nhà về đầy
}

/**
 * Đi tới (x, y). Có sương mù mà trên đường có quân địch ẩn thì dừng ở ô ngay trước nó và hết lượt của quân này (bị chặn, như "Trap" của game gốc);
 * khi đó u.done là true và nhật ký ghi lại. Trả về false nếu nước đi không hợp lệ.
 */
export function moveUnit(s: State, u: Unit, x: number, y: number): boolean {
  if ((u.done && !u.lui) || u.fresh || u.side !== s.side || s.winner) return false;
  const reach = reachable(s, u);
  if (!reach.has(key(x, y))) return false;
  const ox = u.x, oy = u.y, retreat = !!u.lui;
  let trapped = false;
  if (s.fog) {
    const p = pathTo(s, u, x, y)!;
    let stop = p.length - 1;
    for (let i = 1; i < p.length; i++) {
      const o = unitAt(s, p[i].x, p[i].y);
      if (o && o.side !== u.side) { stop = i - 1; trapped = true; break; }
    }
    // ô dừng có thể đang có quân mình (đi xuyên qua): lùi về ô trống gần nhất trên đường
    while (stop > 0) { const o = unitAt(s, p[stop].x, p[stop].y); if ((!o || o === u || (stop === p.length - 1 && canBoard(u, o))) && moveCost(s, sp(u).kieuDi, p[stop].x, p[stop].y, u.side) !== null) break; stop--; } // không dừng ở ô chỉ bay qua được (D-164)
    x = p[stop].x; y = p[stop].y;
  }
  if (x !== u.x || y !== u.y) leaveCapture(s, u);
  if (x !== ox || y !== oy) u.dong = true;
  if (retreat) delete u.lui; // lùi xong là hết (D-235)
  else u.buocDung = (u.buocDung ?? 0) + (reach.get(key(x, y)) ?? 0);
  const t = unitAt(s, x, y);
  if (t && canBoard(u, t)) { // lên máy bay vận chuyển: rời bản đồ, nằm trong máy bay (D-144)
    u.x = x; u.y = y; u.done = true;
    s.units = s.units.filter(o => o !== u);
    (t.cargo ??= []).push(u);
    log(s, `${sp(u).name} lên ${sp(t).name}`);
    return true;
  }
  u.x = x; u.y = y;
  if (trapped) { u.done = true; log(s, `${sp(u).name} bị chặn: gặp quân địch nấp trong sương mù`); }
  return true;
}

// ---------- Chở quân (D-144, D-218) ----------
/** Các ô sát máy bay vận chuyển t mà đơn vị thứ i đang chở đứng xuống được (loài đó đi vào được, không có quân). */
export function dropTiles(s: State, t: Unit, i = 0): { x: number; y: number }[] {
  const c = t.cargo?.[i];
  if (!c) return [];
  const out: { x: number; y: number }[] = [];
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const x = t.x + dx, y = t.y + dy;
    if (inside(s, x, y) && !unitAt(s, x, y) && moveCost(s, sp(c).kieuDi, x, y) !== null) out.push({ x, y });
  }
  return out;
}

/**
 * Thả đơn vị thứ i đang chở xuống ô (x, y) sát máy bay; đơn vị vừa thả hết lượt (như game gốc).
 * Máy bay còn quân và còn chỗ thả thì thả tiếp được trong lượt này nhưng không đi nữa (như tàu đổ bộ game gốc thả hai quân một lần, D-218); hết thì hết lượt.
 */
export function dropCargo(s: State, t: Unit, x: number, y: number, i = 0): boolean {
  const c = t.cargo?.[i];
  if (!c || t.side !== s.side || t.done || t.fresh || s.winner) return false;
  if (!dropTiles(s, t, i).some(p => p.x === x && p.y === y)) return false;
  c.x = x; c.y = y; c.done = true; c.fresh = false;
  t.cargo!.splice(i, 1);
  if (!t.cargo!.length) t.cargo = undefined;
  s.units.push(c);
  t.tha = true;
  t.done = !t.cargo || !t.cargo.some((_, j) => dropTiles(s, t, j).length > 0);
  log(s, `${sp(t).name} thả ${sp(c).name} xuống ô (${x + 1}, ${y + 1})`);
  return true;
}

// ---------- Đánh ----------
export const counterPct = (att: Species, def: Species): number | null => att.counterOver?.[def.kind] ?? COUNTER[att.kind]?.[def.kind] ?? null;
export const canHit = (att: Unit, def: Unit) => sp(att).cong > 0 && counterPct(sp(att), sp(def)) !== null;
const adjacent = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y) === 1;

/** Thủ của bên bị đánh: Thủ gốc + Thủ từ ô (trừ xuyên che chắn), kẹp 60 (chi-so-dot-dau.md phần 4, 6). */
export function thuOf(s: State, def: Unit, att: Unit): number {
  const D = sp(def);
  let o = 0;
  if (D.nhanThuO) {
    const b = buildingAt(s, def.x, def.y);
    o = b ? BUILDING[b.kind].thu : TERRAIN[s.terrain[def.y][def.x]].thu;
    o = Math.max(0, o - sp(att).xuyen);
  }
  return Math.min(RULES.thuMax, D.thu + o);
}

export function rawDamage(s: State, att: Unit, def: Unit, mult = 1, con = soCon(att)): number {
  const k = counterPct(sp(att), sp(def));
  if (k === null || !sp(att).cong) return 0;
  if (hasSkill(s, 'tho-dia', att.side) && !buildingAt(s, att.x, att.y) && s.terrain[att.y][att.x] === regionTile(s)) mult *= 1.1; // Thổ địa: đứng trên ô đặc trưng của vùng đánh +10% (D-235)
  return con * sp(att).cong * (k / 100) * ((100 - thuOf(s, def, att)) / 100) * mult;
}

export interface HitResult { dmg: number; dodged: boolean }
function hit(s: State, att: Unit, def: Unit, mult: number, rng: Rng): HitResult {
  let d = rawDamage(s, att, def, mult);
  const D = sp(def);
  let dodged = false;
  if (rng() * 100 < def.ne) { d *= (100 - D.giamNe) / 100; def.ne = D.ne; dodged = true; } // D-019: né được thì về tỷ lệ gốc
  else def.ne = Math.min(RULES.neMax, def.ne + D.ne); // không né được thì cộng dồn
  const dmg = Math.round(d);
  def.hp = Math.max(0, def.hp - dmg);
  return { dmg, dodged };
}

export const canCounter = (def: Unit, att: Unit) => def.hp > 0 && sp(def).phan > 0 && canHit(def, att) && adjacent(def, att);

/** Dự báo một lần đánh khi không ai né. */
export function forecast(s: State, att: Unit, def: Unit) {
  const dmg = Math.min(def.hp, Math.round(rawDamage(s, att, def)));
  const hpLeft = def.hp - dmg;
  let back = 0;
  if (hpLeft > 0 && sp(def).phan > 0 && canHit(def, att)) {
    const con = Math.ceil(hpLeft / sp(def).mauCon - 1e-9);
    back = Math.min(att.hp, Math.round(rawDamage(s, def, att, sp(def).phan / 100, con)));
  }
  return { dmg, pct: Math.round((dmg / def.hp) * 100), back, kill: hpLeft <= 0 };
}

export function attackTargets(s: State, u: Unit): Unit[] {
  return s.units.filter(t => t.side !== u.side && adjacent(t, u) && canHit(u, t));
}

export interface Approach { x: number; y: number; cost: number; back: number }
/**
 * Với mỗi kẻ địch mà quân u đánh được sau khi đi (I-666, D-119): ô sát nó trong tầm đi của u mà u nên đứng để đánh.
 * Chọn ô bị đánh trả ít nhất; bằng nhau thì ô đi ít bước nhất; bằng nữa thì ô Thủ cao nhất.
 * Kẻ địch đã đứng sát u rồi thì không có trong kết quả (đánh ngay được, không cần đi). reach là kết quả của reachable(s, u).
 */
export function approachTiles(s: State, u: Unit, reach: Map<string, number>): Map<number, Approach> {
  const out = new Map<number, Approach>();
  const ox = u.x, oy = u.y;
  try {
    for (const e of s.units) {
      if (e.side === u.side || !canHit(u, e) || adjacent(u, e)) continue;
      let best: (Approach & { thu: number }) | null = null;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const x = e.x + dx, y = e.y + dy;
        const cost = reach.get(key(x, y));
        if (cost === undefined) continue; // ô này quân u không tới được (hoặc đang có quân khác đứng)
        u.x = x; u.y = y; // đặt tạm để Thủ theo ô và đòn đánh trả tính đúng từ ô đó
        const back = forecast(s, u, e).back, thu = thuOf(s, u, e);
        if (!best || back < best.back || (back === best.back && (cost < best.cost || (cost === best.cost && thu > best.thu)))) best = { x, y, cost, back, thu };
      }
      if (best) out.set(e.uid, { x: best.x, y: best.y, cost: best.cost, back: best.back });
    }
  } finally { u.x = ox; u.y = oy; }
  return out;
}

export interface AttackResult { hit: HitResult; back: HitResult | null; killed: Unit[]; ambush?: boolean } // ambush: bên bị đánh phục kích, back là đòn nó ra trước (D-235)
export const lastAttack = new WeakMap<State, AttackResult>(); // đòn gần nhất của mỗi ván, để giao diện diễn lại đòn của máy (D-211); không lưu vào ván
export function attack(s: State, att: Unit, def: Unit, rng: Rng = Math.random): AttackResult | null {
  if (att.done || att.fresh || att.side !== s.side || s.winner) return null;
  if (!attackTargets(s, att).includes(def)) return null;
  // Phục kích (D-235): đội phe mình đứng yên suốt lượt trước, lần đầu bị đánh sát trong lượt địch thì ra đòn trước bằng sức đánh trả; sau đó không trả đòn nữa
  const ambush = s.side !== def.side && hasSkill(s, 'phuc-kich', def.side) && !!def.yen && !def.phucDung && canCounter(def, att);
  let back: HitResult | null = null;
  if (ambush) { def.phucDung = true; back = hit(s, def, att, sp(def).phan / 100, rng); }
  const h = att.hp > 0 ? hit(s, att, def, 1, rng) : { dmg: 0, dodged: false };
  if (!ambush && canCounter(def, att)) back = hit(s, def, att, sp(def).phan / 100, rng);
  att.done = true;
  att.dong = true;
  if (att.hp > 0 && hasSkill(s, 'danh-lui', att.side) && sp(att).kind === 'Xe jeep') { // Đánh rồi lùi: xe jeep đánh xong còn lùi tối đa 2 ô trong số bước còn lại (D-235)
    const rem = sp(att).buoc - (att.buocDung ?? 0);
    if (rem > 0) att.lui = Math.min(2, rem);
  }
  const killed = s.units.filter(u => u.hp <= 0);
  for (const k of killed) { leaveCapture(s, k); for (const c of k.cargo ?? []) log(s, `${sp(c).name} trên ${sp(k).name} cũng mất theo`); }
  s.units = s.units.filter(u => u.hp > 0);
  if (ambush) log(s, `Phục kích! ${sp(def).name} ra đòn trước: -${back!.dmg}${back!.dodged ? ' (né)' : ''}; ${sp(att).name} đánh lại -${h.dmg}${h.dodged ? ' (né)' : ''}`);
  else log(s, `${sp(att).name} đánh ${sp(def).name}: -${h.dmg}${h.dodged ? ' (né)' : ''}${back ? `, bị trả -${back.dmg}${back.dodged ? ' (né)' : ''}` : ''}`);
  if (killed.length) { checkKillAll(s); checkRout(s); } // màn "hạ hết quân địch là thắng" (D-159); bên kia hết đường gỡ (D-182); không gọi checkWin vì đánh không đổi chủ nhà
  const result: AttackResult = { hit: h, back, killed, ...(ambush ? { ambush } : {}) };
  lastAttack.set(s, result);
  return result;
}

// ---------- Chiếm nhà (D-027, D-052) ----------
export function canCapture(s: State, u: Unit): Building | null {
  const b = buildingAt(s, u.x, u.y);
  return b && sp(u).chiemNha && b.owner !== u.side && !u.done && !u.fresh ? b : null;
}

export function capture(s: State, u: Unit): boolean {
  const b = canCapture(s, u);
  if (!b || u.side !== s.side || s.winner) return false;
  b.capBy = u.uid;
  b.hp -= soCon(u);
  u.done = true;
  if (b.hp <= 0) {
    b.owner = u.side; b.hp = BUILDING[b.kind].hp; b.capBy = null; // D-024
    log(s, `${sp(u).name} chiếm xong ${BUILDING[b.kind].name}`);
    checkWin(s);
  } else log(s, `${sp(u).name} chiếm ${BUILDING[b.kind].name}: còn ${b.hp}`);
  return true;
}

export function wait(s: State, u: Unit) { if (u.side === s.side) u.done = true; }

// ---------- Gọi quân ----------
export function buildable(s: State, b: Building): Species[] {
  const tram = b.kind === 'nho' && skillReady(s, 'tram-tien-tieu'); // Trạm tiền tiêu: gọi một đội ở nhà nhỏ, một lần mỗi trận (D-235)
  if (!(BUILDING[b.kind].build || tram) || b.owner !== s.side || unitAt(s, b.x, b.y)) return [];
  const from = s.side === 'ngoai-vuon' ? s.rules?.enemyBuildFrom : undefined; // D-169
  const all = s.rules?.buildFrom; // D-229
  return SPECIES.filter(x => x.side === s.side && !x.boss && s.canBuild[s.side].includes(x.kind) && !RULES.khongGoi.includes(x.kind) && (from?.[x.kind] ?? 0) <= s.round && (all?.[x.kind] ?? 0) <= s.round).map(x => speciesById(x.id)); // bản đã nâng nếu có (D-234)
}

export function buy(s: State, b: Building, id: string): Unit | null {
  const S = speciesById(id);
  if (s.winner || !buildable(s, b).includes(S)) return null;
  if (s.food[s.side] < S.gia || s.fuel[s.side] < S.xang) return null;
  s.food[s.side] -= S.gia;
  s.fuel[s.side] -= S.xang;
  const u = spawn(s, id, s.side, b.x, b.y);
  u.fresh = true;
  u.dong = true;
  if (!BUILDING[b.kind].build) { markUsed(s, 'tram-tien-tieu'); log(s, `Trạm tiền tiêu: gọi ${S.name} ở ${BUILDING[b.kind].name}`); }
  else log(s, `Gọi ${S.name}`);
  return u;
}

export function spawn(s: State, id: string, side: Side, x: number, y: number, ai?: AiMode): Unit {
  const S = speciesById(id);
  const u: Unit = { uid: s.nextUid++, sp: id, side, x, y, hp: maxHp(S), ne: S.ne, done: false, fresh: false, hx: x, hy: y };
  if (ai && ai !== 'tan-cong') u.ai = ai;
  s.units.push(u);
  return u;
}

// ---------- Lượt ----------
/** Đầu lượt: nhận lương thực, xăng (D-073), hồi máu trên nhà phe mình (D-029), làm mới đơn vị. */
/** Đặt sẵn một đơn vị mới (loài id, cùng phe) vào máy bay vận chuyển t, dùng khi dựng màn (D-144). */
export function loadNew(s: State, t: Unit, id: string): Unit | null {
  const need = choCan(speciesById(id)), cap = sp(t).cho;
  if (!cap || need === null || choDung(t) + need > cap) return null; // hết chỗ (D-218)
  const c = spawn(s, id, t.side, t.x, t.y);
  s.units = s.units.filter(o => o !== c);
  (t.cargo ??= []).push(c);
  return c;
}

/** Quân chờ sẵn tới vòng của nó thì vào trận ở ô đặt (D-135); ô đang có quân đứng thì chờ tới lượt sau. Trả về các quân vừa vào. */
/**
 * Đường vào trận của quân mới tới (D-161): từ ngoài mép bản đồ một ô, qua ô mép gần nhất, đi theo ô loài đó đi được tới chỗ đứng.
 * Chỉ để vẽ cảnh quân đi vào (không tốn bước, bỏ qua quân khác). Ô mép gần nhất tính theo số ô phải đi; không có đường thì vào thẳng từ mép gần nhất.
 */
export function entryPath(s: State, u: Unit): { x: number; y: number }[] {
  const kieu = sp(u).kieuDi;
  const edge = (x: number, y: number) => x === 0 || y === 0 || x === s.w - 1 || y === s.h - 1;
  const prev = new Map<string, string | null>([[key(u.x, u.y), null]]);
  const q: [number, number][] = [[u.x, u.y]];
  let end: [number, number] | null = edge(u.x, u.y) ? [u.x, u.y] : null;
  for (let i = 0; i < q.length && !end; i++) {
    const [x, y] = q[i];
    for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
      const nx = x + dx, ny = y + dy, k = key(nx, ny);
      if (!inside(s, nx, ny) || prev.has(k) || passCost(s, kieu, nx, ny) === null) continue;
      prev.set(k, key(x, y));
      if (edge(nx, ny)) { end = [nx, ny]; break; }
      q.push([nx, ny]);
    }
  }
  if (!end) { // bị vây kín: vào thẳng từ mép gần nhất
    const d = [[u.y, 0, -1], [s.w - 1 - u.x, 1, 0], [s.h - 1 - u.y, 0, 1], [u.x, -1, 0]].sort((a, b) => a[0] - b[0])[0];
    end = [u.x + d[1] * d[0], u.y + d[2] * d[0]];
  }
  const path: { x: number; y: number }[] = [];
  for (let k: string | null | undefined = key(end[0], end[1]); k; k = prev.get(k)) { const [x, y] = k.split(',').map(Number); path.push({ x, y }); }
  if (path[path.length - 1].x !== u.x || path[path.length - 1].y !== u.y) { // nhánh bị vây kín: nối thẳng tới chỗ đứng
    for (let p = path[path.length - 1]; p.x !== u.x || p.y !== u.y;) { p = { x: p.x + Math.sign(u.x - p.x), y: p.y + Math.sign(u.y - p.y) }; path.push(p); }
  }
  const [ex, ey] = end, out = { x: ex, y: ey };
  if (ex === 0) out.x = -1; else if (ex === s.w - 1) out.x = s.w; else if (ey === 0) out.y = -1; else out.y = s.h; // một ô ngoài mép
  return [out, ...path];
}

export function arrive(s: State): Unit[] {
  const out: Unit[] = [];
  if (!s.reserve?.length) return out;
  s.reserve = s.reserve.filter(r => {
    if (r.from > s.round || unitAt(s, r.x, r.y)) return true;
    const u = spawn(s, r.sp, r.side, r.x, r.y, r.ai);
    for (const id of [r.cargo ?? []].flat()) loadNew(s, u, id);
    out.push(u);
    log(s, `${sp(u).name} xuất hiện ở ô (${r.x + 1}, ${r.y + 1})`);
    return false;
  });
  return out;
}

/** Mức tối đa của kho xăng của phe side; ô bảng sao nâng được cho phe Trong nhà (D-087). */
export const fuelMax = (s: State, side: Side): number => Math.round(RULES.khoXangMax * (1 + (side === 'trong-nha' ? s.boost?.khoXang ?? 0 : 0)));

export function startTurn(s: State) {
  const side = s.side;
  const came = arrive(s);
  const up = side === 'trong-nha' ? s.boost : undefined;
  const { food, fuel } = incomeOf(s, side);
  const bacSi = hasSkill(s, 'bac-si', side) ? 1 : 0, bangBo = hasSkill(s, 'bang-bo', side);
  s.food[side] += food;
  s.fuel[side] = Math.min(fuelMax(s, side), s.fuel[side] + fuel);
  for (const u of s.units) {
    if (u.side !== side) continue;
    u.done = false; u.fresh = false; delete u.tha; delete u.lui; delete u.buocDung; delete u.phucDung;
    const b = buildingAt(s, u.x, u.y);
    if (bangBo && u.yen && !sp(u).boss && (!b || b.owner !== side)) u.hp = Math.min(maxHp(sp(u)), u.hp + maxHp(sp(u)) / 10); // Băng bó: đứng yên cả lượt trước thì hồi 1 phần mười máu, không tốn lương thực (D-235)
    if (!b || b.owner !== side) continue;
    if (sp(u).boss) { // trùm không hồi máu bằng lương thực (D-067), trừ khi luật màn cho hồi cố định (D-104)
      if (s.rules?.bossHeal && u.hp < maxHp(sp(u))) u.hp = Math.min(maxHp(sp(u)), u.hp + s.rules.bossHeal);
      continue;
    }
    const S = sp(u), M = maxHp(S), tenth = M / 10, cost = (S.giaGoc ?? S.gia) * RULES.hoiMoiPhanMuoiGia * (1 - (up?.hoi ?? 0));
    let n = Math.min(BUILDING[b.kind].heal + bacSi, Math.ceil((M - u.hp) / tenth - 1e-9)); // Bác sĩ thú y: hồi tối đa thêm 1 phần mười (D-235)
    while (n > 0 && s.food[side] < n * cost) n--;
    if (n > 0) { s.food[side] -= n * cost; u.hp = Math.min(M, u.hp + n * tenth); }
  }
  for (const u of came) { u.done = true; u.dong = true; } // quân vừa vào trận đã dùng lượt này để đi vào chỗ đứng, vòng sau mới đi và đánh (D-194)
  log(s, `Vòng ${s.round}: ${side === 'trong-nha' ? 'Trong nhà' : 'Ngoài vườn'} +${food} lương thực, +${fuel} xăng`);
}

export function endTurn(s: State) {
  if (s.winner) return;
  if (s.skills?.length) for (const u of s.units) if (u.side === s.side) { u.yen = !u.dong; delete u.dong; } // đứng yên cả lượt vừa xong (Băng bó, Phục kích)
  s.side = other(s.side);
  if (s.side === SIDES[0]) {
    s.round++;
    const r = s.rules;
    if (r?.surviveRounds && s.round > r.surviveRounds && holdsKey(s)) { s.winner = 'trong-nha'; log(s, `Giữ được ${keyName(s)} qua ${r.surviveRounds} lượt: thắng!`); return; } // màn thủ (D-146, D-170)
    if (s.round > s.turnLimit) { // D-102; hai người chơi thì tính hoà
      s.winner = r?.timeoutLoser ? other(r.timeoutLoser) : 'hoa';
      log(s, r?.timeoutLoser ? 'Hết lượt mà chưa xong việc: thua' : 'Hết lượt');
      return;
    }
  }
  startTurn(s);
}

const holdsLon = (s: State, side: Side) => s.buildings.some(b => b.kind === 'lon' && b.owner === side);
/** Màn thủ: phe Trong nhà còn giữ nhà phải giữ không. Có holdAt thì là nhà ở ô đó (D-170), không thì còn ít nhất một nhà lớn (D-146). */
const holdsKey = (s: State) => { const h = s.rules?.holdAt; return h ? buildingAt(s, h.x, h.y)?.owner === 'trong-nha' : holdsLon(s, 'trong-nha'); };
const keyName = (s: State) => { const h = s.rules?.holdAt, b = h && buildingAt(s, h.x, h.y); return b ? BUILDING[b.kind].name.toLowerCase() : 'nhà lớn'; };

/** Nhà ở ô nhà chính của phe side (D-248), không có thì null. */
export const mainHouse = (s: State, side: Side): Building | null => { const p = s.mainAt?.[side]; return p ? buildingAt(s, p.x, p.y) ?? null : null; };
/** Nhà b có phải nhà chính của một phe không (D-248). */
export const isMainHouse = (s: State, b: { x: number; y: number }) => SIDES.some(sd => { const p = s.mainAt?.[sd]; return !!p && p.x === b.x && p.y === b.y; });

/** Thắng khi chiếm hết nhà (D-017), khi chiếm được nhà chính của bên kia (D-248), hoặc khi bên kia hết đường gỡ (D-182, thay D-018). Màn có luật riêng (D-146): chiếm được nhà ở winAt là thắng, mất hết nhà lớn là thua. */
export function checkWin(s: State) {
  for (const side of SIDES) if (s.buildings.every(b => b.owner === side)) { s.winner = side; log(s, 'Thắng!'); }
  if (s.winner) return;
  const lost = SIDES.find(sd => { const h = mainHouse(s, sd); return !!h && h.owner !== sd; });
  if (lost) { s.winner = other(lost); log(s, lost === 'trong-nha' ? 'Mất nhà chính: thua' : 'Chiếm được nhà chính của địch: thắng!'); return; }
  const r = s.rules, w = r?.winAt && buildingAt(s, r.winAt.x, r.winAt.y);
  if (w && w.owner === 'trong-nha') { s.winner = 'trong-nha'; log(s, `Chiếm được ${BUILDING[w.kind].name}: thắng!`); return; }
  checkKillAll(s);
  checkRout(s);
  if (s.winner) return;
  if ((r?.loseIfLostLon || r?.holdAt) && !holdsKey(s)) { s.winner = 'ngoai-vuon'; log(s, `Mất ${keyName(s)}: thua`); }
}

/** Màn có luật killAll (D-159): phe Ngoài vườn hết quân, kể cả quân chưa vào trận, thì phe Trong nhà thắng. */
export function checkKillAll(s: State) {
  if (s.winner || !s.rules?.killAll) return;
  if (s.units.some(u => u.side === 'ngoai-vuon') || s.reserve?.some(q => q.side === 'ngoai-vuon')) return;
  s.winner = 'trong-nha';
  log(s, 'Hạ hết quân địch: thắng!');
}

/**
 * Hết đường gỡ (D-182, thay D-018): một bên không còn quân trên bản đồ, không còn quân chờ vào trận và không còn nhà gọi quân
 * thì bên kia thắng luôn, khỏi phải đi chiếm nốt các nhà trống còn lại.
 */
export function checkRout(s: State) {
  if (s.winner) return;
  for (const side of SIDES) {
    if (s.units.some(u => u.side === side) || s.reserve?.some(q => q.side === side)) continue;
    if (s.buildings.some(b => b.owner === side && BUILDING[b.kind].build)) continue;
    s.winner = other(side);
    log(s, `${other(side) === 'trong-nha' ? 'Địch' : 'Mình'} hết quân, hết nhà gọi quân: ${other(side) === 'trong-nha' ? 'thắng' : 'thua'}!`);
    return;
  }
}

/** Quân phe mình vừa gọi trong lượt này (đích của Hành quân gấp). */
export const freshUnits = (s: State): Unit[] => s.units.filter(u => u.side === s.side && u.fresh);
/** Hai đội đổi chỗ được không (Đổi chỗ): cùng phe Trong nhà, đứng sát nhau, mỗi đội đứng được ở ô của đội kia. */
export function canSwap(s: State, a: Unit, b: Unit): boolean {
  if (a === b || a.side !== 'trong-nha' || b.side !== 'trong-nha' || !s.units.includes(a) || !s.units.includes(b) || manhattan(a, b) !== 1) return false;
  return moveCost(s, sp(a).kieuDi, b.x, b.y) !== null && moveCost(s, sp(b).kieuDi, a.x, a.y) !== null;
}
/**
 * Dùng kỹ năng chủ động (D-091, D-235), mỗi trận một lần. a, b là đội được chọn nếu kỹ năng cần.
 * hanh-quan: đội a vừa gọi đi và đánh được ngay. kho-du-tru: nhận ngay lương thực bằng thu nhập 1 lượt.
 * tiep-te-xang: kho xăng nhận ngay xăng của 1 vòng. doi-cho: hai đội a, b đứng sát nhau đổi chỗ, không tính là đi.
 * Trạm tiền tiêu dùng qua buy ở nhà nhỏ.
 */
export function useSkill(s: State, id: string, a?: Unit, b?: Unit): boolean {
  if (!skillReady(s, id)) return false;
  if (id === 'hanh-quan') {
    if (!a || !a.fresh || a.side !== s.side) return false;
    a.fresh = false; a.done = false;
    log(s, `Hành quân gấp: ${sp(a).name} đi được ngay`);
  } else if (id === 'kho-du-tru') {
    const { food } = incomeOf(s, s.side);
    s.food[s.side] += food;
    log(s, `Kho dự trữ: +${food} lương thực`);
  } else if (id === 'tiep-te-xang') {
    const { fuel } = incomeOf(s, s.side), before = s.fuel[s.side];
    s.fuel[s.side] = Math.min(fuelMax(s, s.side), before + fuel);
    log(s, `Tiếp tế xăng: +${s.fuel[s.side] - before} xăng`);
  } else if (id === 'doi-cho') {
    if (!a || !b || !canSwap(s, a, b)) return false;
    leaveCapture(s, a); leaveCapture(s, b);
    const ax = a.x, ay = a.y;
    a.x = b.x; a.y = b.y; b.x = ax; b.y = ay;
    log(s, `Đổi chỗ: ${sp(a).name} và ${sp(b).name}`);
  } else return false;
  markUsed(s, id);
  return true;
}

export const clone = (s: State): State => structuredClone(s);
