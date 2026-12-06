// Nhánh hạt giống: cấp binh chủng (D-077, D-084, D-086, D-110, D-236).
// Mỗi binh chủng phe mình có cấp 1 tới 10; mỗi cấp trên 1 cộng 3% máu và 3% Công cho mọi đội của binh chủng đó.
// Lên cấp tốn hạt giống, kiếm bằng mỗi lần thắng máy. Cấp không vượt trần của vùng người chơi đã tới.
// Không phụ thuộc Phaser; lưu trong máy ở hai khoá bay-thu-hat-giong và bay-thu-cap-binh-chung.
import { Boost } from './data';

export const LEVEL_MAX = 10;
/** Phần máu và Công cộng thêm mỗi cấp trên 1. */
export const PER_LEVEL = 0.03;
/** Giá lên cấp n (n = 2 tới 10), bằng hạt giống (D-086). Giá cấp 4 và 7 đã gồm thăng hạng. */
export const LEVEL_PRICE: Record<number, number> = { 2: 900, 3: 1400, 4: 1800, 5: 2000, 6: 2200, 7: 2400, 8: 2500, 9: 2600, 10: 2700 };
/** Năm binh chủng phe mình có cấp. */
export const KINDS = ['Bộ binh', 'Xe jeep', 'Xe tăng', 'Trực thăng', 'Máy bay vận chuyển'] as const;
/** Hạt giống mỗi lần thắng máy, lần đầu hay chơi lại như nhau (D-086; ba bản nay là Thường, Khó, Siêu khó theo D-183). */
export const SEED_WIN: Record<string, number> = { thuong: 100, kho: 150, 'sieu-kho': 200 };
/** Cấp thăng hạng (D-077): tới cấp này thì chọn nhánh. Nhánh chưa có trong game. */
export const PROMOTE_AT = [4, 7];

/** Trần cấp binh chủng ở vùng r (D-086, D-237): vùng 1, 2, 3 là 3; vùng 4 và 5 là 4, ..., vùng 14 và 15 là 9, vùng 16 trở đi là 10. Vùng 1 nâng từ 2 lên 3 (D-237). */
export const levelCap = (r: number): number => Math.min(LEVEL_MAX, Math.max(3, Math.floor(Math.max(1, r) / 2) + 2));
/** Phần máu và Công cộng thêm ở cấp lv. */
export const bonusAt = (lv: number): number => Math.round(PER_LEVEL * (Math.max(1, lv) - 1) * 1000) / 1000;

export type Levels = Record<string, number>;
export const levelOf = (lv: Levels, kind: string): number => Math.min(LEVEL_MAX, Math.max(1, lv[kind] ?? 1));

/** Lên cấp được không: chưa tối đa, chưa chạm trần của vùng, đủ hạt giống. */
export function canLevel(lv: Levels, kind: string, seeds: number, cap: number): { ok: boolean; cost: number; why: string } {
  const now = levelOf(lv, kind), next = now + 1, cost = LEVEL_PRICE[next] ?? 0;
  if (now >= LEVEL_MAX) return { ok: false, cost: 0, why: 'Đã cấp tối đa' };
  if (now >= cap) return { ok: false, cost, why: `Trần cấp ${cap} ở vùng này` };
  if (seeds < cost) return { ok: false, cost, why: `Thiếu 🌱 ${cost - seeds}` };
  return { ok: true, cost, why: '' };
}

/** Cộng cấp binh chủng vào phần cộng của bảng sao (D-084: cộng theo phép cộng, không nhân). Trả bản mới. */
export function addLevels(b: Boost, lv: Levels): Boost {
  const mau = { ...b.mau }, cong = { ...b.cong };
  for (const k of KINDS) {
    const add = bonusAt(levelOf(lv, k));
    if (!add) continue;
    mau[k] = Math.round(((mau[k] ?? 0) + add) * 1000) / 1000;
    if (k !== 'Máy bay vận chuyển') cong[k] = Math.round(((cong[k] ?? 0) + add) * 1000) / 1000; // máy bay vận chuyển không đánh
  }
  return { ...b, mau, cong };
}

// ---------- lưu trong máy ----------
const SEED_KEY = 'bay-thu-hat-giong'; // số hạt giống đang có
const LEVEL_KEY = 'bay-thu-cap-binh-chung'; // cấp từng binh chủng
export function loadSeeds(): number { try { return Math.max(0, Number(localStorage.getItem(SEED_KEY)) || 0); } catch { return 0; } }
function saveSeeds(n: number) { try { localStorage.setItem(SEED_KEY, String(Math.max(0, Math.round(n)))); } catch { /* bỏ qua */ } }
export function addSeeds(n: number) { saveSeeds(loadSeeds() + n); }
export function loadLevels(): Levels {
  try { const v = JSON.parse(localStorage.getItem(LEVEL_KEY) ?? '{}') as Levels; return v && typeof v === 'object' ? v : {}; } catch { return {}; }
}
/** Lên một cấp cho binh chủng kind nếu được: trừ hạt giống, lưu cấp mới. Trả cấp mới, hoặc null nếu không lên được. */
export function levelUp(kind: string, cap: number): number | null {
  const lv = loadLevels(), c = canLevel(lv, kind, loadSeeds(), cap);
  if (!c.ok) return null;
  const next = levelOf(lv, kind) + 1;
  saveSeeds(loadSeeds() - c.cost);
  try { localStorage.setItem(LEVEL_KEY, JSON.stringify({ ...lv, [kind]: next })); } catch { /* bỏ qua */ }
  return next;
}
