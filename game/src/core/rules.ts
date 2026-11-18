// Luật trận của core game (D-112). Không phụ thuộc Phaser để chạy được bằng test.
import { AiMode, BUILDING, BuildingKind, COUNTER, KieuDi, RULES, Side, SIDES, SPECIES, Species, TERRAIN, TerrainId, other, speciesById } from './data';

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
  name: string;
}

export type Rng = () => number;

export const sp = (u: Unit): Species => speciesById(u.sp);
export const maxHp = (s: Species) => s.con * s.mauCon;
export const soCon = (u: Unit) => Math.ceil(u.hp / sp(u).mauCon - 1e-9); // D-033
export const unitAt = (s: State, x: number, y: number) => s.units.find(u => u.x === x && u.y === y);
export const buildingAt = (s: State, x: number, y: number) => s.buildings.find(b => b.x === x && b.y === y);
export const inside = (s: State, x: number, y: number) => x >= 0 && y >= 0 && x < s.w && y < s.h;
export const key = (x: number, y: number) => `${x},${y}`;
export const roundsLeft = (s: State) => s.turnLimit - s.round + 1; // D-106: đếm lùi

const log = (s: State, m: string) => { s.log.push(m); if (s.log.length > 50) s.log.shift(); };

// ---------- Di chuyển ----------
export function moveCost(s: State, kieu: KieuDi, x: number, y: number): number | null {
  if (buildingAt(s, x, y)) return 1;
  return TERRAIN[s.terrain[y][x]].cost[kieu];
}

/** Tìm đường từ chỗ quân đang đứng: ô nào tới được, tốn bao nhiêu bước, và ô liền trước trên đường rẻ nhất (để dựng lại đường đi). */
function explore(s: State, u: Unit) {
  const S = sp(u), out = new Map<string, number>(), best = new Map<string, number>(), prev = new Map<string, string>();
  const q: [number, number, number][] = [[u.x, u.y, 0]];
  best.set(key(u.x, u.y), 0);
  while (q.length) {
    q.sort((a, b) => a[2] - b[2]);
    const [x, y, c] = q.shift()!;
    if (c > (best.get(key(x, y)) ?? Infinity)) continue;
    const o = unitAt(s, x, y);
    if (!o || o === u) out.set(key(x, y), c);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (!inside(s, nx, ny)) continue;
      const mc = moveCost(s, S.kieuDi, nx, ny);
      if (mc === null) continue;
      const nc = c + mc;
      if (nc > S.buoc) continue;
      const occ = unitAt(s, nx, ny);
      if (occ && occ.side !== u.side) continue;
      if (nc < (best.get(key(nx, ny)) ?? Infinity)) { best.set(key(nx, ny), nc); prev.set(key(nx, ny), key(x, y)); q.push([nx, ny, nc]); }
    }
  }
  return { out, prev };
}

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

export function moveUnit(s: State, u: Unit, x: number, y: number): boolean {
  if (u.done || u.fresh || u.side !== s.side || s.winner) return false;
  if (!reachable(s, u).has(key(x, y))) return false;
  if (x !== u.x || y !== u.y) leaveCapture(s, u);
  u.x = x; u.y = y;
  return true;
}

// ---------- Đánh ----------
export const counterPct = (att: Species, def: Species): number | null => COUNTER[att.kind]?.[def.kind] ?? null;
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

export interface AttackResult { hit: HitResult; back: HitResult | null; killed: Unit[] }
export function attack(s: State, att: Unit, def: Unit, rng: Rng = Math.random): AttackResult | null {
  if (att.done || att.fresh || att.side !== s.side || s.winner) return null;
  if (!attackTargets(s, att).includes(def)) return null;
  const h = hit(s, att, def, 1, rng);
  let back: HitResult | null = null;
  if (canCounter(def, att)) back = hit(s, def, att, sp(def).phan / 100, rng);
  att.done = true;
  const killed = s.units.filter(u => u.hp <= 0);
  for (const k of killed) leaveCapture(s, k);
  s.units = s.units.filter(u => u.hp > 0);
  log(s, `${sp(att).name} đánh ${sp(def).name}: -${h.dmg}${h.dodged ? ' (né)' : ''}${back ? `, bị trả -${back.dmg}${back.dodged ? ' (né)' : ''}` : ''}`);
  return { hit: h, back, killed };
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
  if (!BUILDING[b.kind].build || b.owner !== s.side || unitAt(s, b.x, b.y)) return [];
  return SPECIES.filter(x => x.side === s.side && s.canBuild[s.side].includes(x.kind) && !RULES.khongGoi.includes(x.kind));
}

export function buy(s: State, b: Building, id: string): Unit | null {
  const S = speciesById(id);
  if (s.winner || !buildable(s, b).includes(S)) return null;
  if (s.food[s.side] < S.gia || s.fuel[s.side] < S.xang) return null;
  s.food[s.side] -= S.gia;
  s.fuel[s.side] -= S.xang;
  const u = spawn(s, id, s.side, b.x, b.y);
  u.fresh = true;
  log(s, `Gọi ${S.name}`);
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
export function startTurn(s: State) {
  const side = s.side;
  let food = 0, fuel = 0;
  for (const b of s.buildings) if (b.owner === side) { food += BUILDING[b.kind].food; fuel += BUILDING[b.kind].fuel; }
  s.food[side] += food;
  s.fuel[side] = Math.min(RULES.khoXangMax, s.fuel[side] + fuel);
  for (const u of s.units) {
    if (u.side !== side) continue;
    u.done = false; u.fresh = false;
    const b = buildingAt(s, u.x, u.y);
    if (!b || b.owner !== side) continue;
    const S = sp(u), M = maxHp(S), tenth = M / 10, cost = S.gia * RULES.hoiMoiPhanMuoiGia;
    let n = Math.min(BUILDING[b.kind].heal, Math.ceil((M - u.hp) / tenth - 1e-9));
    while (n > 0 && s.food[side] < n * cost) n--;
    if (n > 0) { s.food[side] -= n * cost; u.hp = Math.min(M, u.hp + n * tenth); }
  }
  log(s, `Vòng ${s.round}: ${side === 'trong-nha' ? 'Trong nhà' : 'Ngoài vườn'} +${food} lương thực, +${fuel} xăng`);
}

export function endTurn(s: State) {
  if (s.winner) return;
  s.side = other(s.side);
  if (s.side === SIDES[0]) {
    s.round++;
    if (s.round > s.turnLimit) { s.winner = 'hoa'; log(s, 'Hết lượt'); return; } // D-102; hai người chơi thì tính hoà
  }
  startTurn(s);
}

/** Thắng khi chiếm hết nhà (D-017); không kết thúc sớm (D-018). */
export function checkWin(s: State) {
  for (const side of SIDES) if (s.buildings.every(b => b.owner === side)) { s.winner = side; log(s, 'Thắng!'); }
}

export const clone = (s: State): State => structuredClone(s);
