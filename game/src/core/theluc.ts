// Thể lực và quét nhanh (D-089, D-090, D-095, D-240).
// Mỗi ván mới với máy tốn thể lực theo bản: Thường 6, Khó 8, Siêu khó 10 (số D-090 chuyển theo ba bản mới của D-183); màn 1, 2 vùng 1 không tốn.
// Hồi 1 điểm mỗi 6 phút tới mức tối đa 100 cộng cấp chỉ huy; lên cấp chỉ huy thì hồi đầy. Thua hoặc bỏ giữa trận: trả lại hết, trừ 1 điểm.
// Quét nhanh: màn đã thắng bản Khó thì nhận phần thưởng chơi lại không cần đánh; nhận và tốn như bản cao nhất đã thắng.
// Không phụ thuộc Phaser; lưu trong máy ở khoá bay-thu-the-luc.
import { MapDef } from './mapdef';
import { Tier, hasTiers, stageTier, tierOf, totalStars } from './maps';
import { levelOf } from './chihuy';
import { SEED_WIN, addSeeds } from './hatgiong';

/** Thể lực mỗi ván theo bản (D-090). */
export const STAMINA_COST: Record<Tier, number> = { thuong: 6, kho: 8, 'sieu-kho': 10 };
/** Mức tối đa khi cấp chỉ huy là 0; mỗi cấp cộng 1 (170 ở cấp 70). */
export const STAMINA_BASE = 100;
/** Hồi 1 điểm sau mỗi khoảng này. */
export const REGEN_MS = 6 * 60 * 1000;

/** Thể lực một ván mới của bản đồ m: màn 1, 2 vùng 1 không tốn. */
export function costOf(m: MapDef): number {
  if ((m.region ?? 1) === 1 && (m.stage ?? 0) > 0 && (m.stage ?? 0) <= 2) return 0;
  return STAMINA_COST[tierOf(m)];
}
export const staminaMax = (level: number): number => STAMINA_BASE + Math.max(0, level);
/** Mức tối đa theo cấp chỉ huy hiện tại. */
export const staminaMaxNow = (): number => staminaMax(levelOf(totalStars()));

// ---------- lưu trong máy ----------
const KEY = 'bay-thu-the-luc'; // { v: số đang có lúc t, t: mốc thời gian }
type Saved = { v: number; t: number };
function read(): Saved | null {
  try { const o = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Saved | null; return o && typeof o.v === 'number' && typeof o.t === 'number' ? o : null; } catch { return null; }
}
function write(o: Saved) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch { /* bỏ qua */ } }

/** Thể lực đang có lúc now, đã tính phần hồi. Người mới bắt đầu đầy. Mức trên tối đa (do trả lại, hồi đầy) giữ nguyên, chỉ không hồi thêm. */
export function staminaState(max: number, now = Date.now()): Saved {
  const o = read() ?? { v: max, t: now };
  if (o.v >= max) return { v: o.v, t: now };
  const n = Math.floor(Math.max(0, now - o.t) / REGEN_MS);
  const v = Math.min(max, o.v + n);
  return { v, t: v >= max ? now : o.t + n * REGEN_MS }; // giữ phần thời gian lẻ cho điểm kế
}
export const loadStamina = (max: number, now = Date.now()): number => staminaState(max, now).v;
/** Còn bao lâu (ms) thì hồi điểm kế; đầy thì 0. */
export function nextRegenMs(max: number, now = Date.now()): number {
  const o = staminaState(max, now);
  return o.v >= max ? 0 : REGEN_MS - (now - o.t);
}
/** Trừ n điểm nếu đủ; trả false nếu không đủ (không trừ gì). */
export function spendStamina(n: number, max: number, now = Date.now()): boolean {
  const o = staminaState(max, now);
  if (o.v < n) return false;
  write({ v: o.v - n, t: o.v >= max ? now : o.t }); // đang đầy thì bắt đầu đếm hồi từ lúc trừ
  return true;
}
/** Cộng n điểm (trả lại khi thua, bỏ trận); được vượt mức tối đa. */
export function addStamina(n: number, max: number, now = Date.now()) {
  const o = staminaState(max, now);
  write({ v: o.v + n, t: o.t });
}
/** Lên cấp chỉ huy: hồi đầy (đang trên mức tối đa thì giữ). */
export function refillStamina(max: number, now = Date.now()) {
  const o = staminaState(max, now);
  if (o.v < max) write({ v: max, t: now });
}

// ---------- quét nhanh (D-240) ----------
/** Bản cao nhất đã thắng mà quét được của màn base: Siêu khó, Khó, hoặc null (chưa thắng Khó, hoặc màn làm quen không có bản Khó). */
export function sweepTier(base: MapDef, won: Set<string>): Tier | null {
  if (!hasTiers(base)) return null; // ba màn làm quen không quét (D-095)
  if (won.has(stageTier(base, 'sieu-kho').id)) return 'sieu-kho';
  if (won.has(stageTier(base, 'kho').id)) return 'kho';
  return null;
}
/** Quét nhanh màn base times lần: trừ thể lực, cộng hạt giống. Không đủ thể lực cho đủ số lần thì không quét lần nào. */
export function sweep(base: MapDef, won: Set<string>, times: number, max: number, now = Date.now()): { ok: boolean; tier: Tier | null; seeds: number; cost: number; why: string } {
  const tier = sweepTier(base, won);
  if (!tier) return { ok: false, tier, seeds: 0, cost: 0, why: hasTiers(base) ? 'Thắng bản Khó để mở quét nhanh' : 'Màn làm quen không quét được' };
  const cost = STAMINA_COST[tier] * times, seeds = (SEED_WIN[tier] ?? 0) * times;
  if (!spendStamina(cost, max, now)) return { ok: false, tier, seeds: 0, cost, why: `Thiếu ⚡ ${cost - loadStamina(max, now)}` };
  addSeeds(seeds);
  return { ok: true, tier, seeds, cost, why: '' };
}
