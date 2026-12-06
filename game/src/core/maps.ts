// Bản đồ có sẵn trong game. Bản đồ vẽ bằng công cụ (editor.html) nằm ở game/maps/*.json (D-114).
// Các màn chơi được của vùng 1 (doc/thiet-ke/vung-1.md): màn 1, 2, 3 (D-134), màn 4 bản Dễ (D-096, D-112, D-113), màn 5 đến 10 (D-145).
import man1 from '../../maps/vung-1-man-1.json';
import man2 from '../../maps/vung-1-man-2.json';
import man3 from '../../maps/vung-1-man-3.json';
import man4 from '../../maps/vung-1-man-4.json';
import man5 from '../../maps/vung-1-man-5.json';
import man6 from '../../maps/vung-1-man-6.json';
import man7 from '../../maps/vung-1-man-7.json';
import man8 from '../../maps/vung-1-man-8.json';
import man9 from '../../maps/vung-1-man-9.json';
import man10 from '../../maps/vung-1-man-10.json';
import { MapDef, levelOf, stateFromMap } from './mapdef';
import { State } from './rules';
import { Boost } from './data';
import { boostOf, carriedSkills, loadUps } from './chihuy';
import { addLevels, levelCap, loadLevels } from './hatgiong';

/** Màn mẫu của công cụ vẽ bản đồ và bài thử: màn 4 vùng 1. */
export const DEFAULT_MAP = man4 as MapDef;
/** Các màn người chơi chọn được ở menu ⋯, theo thứ tự (D-134). */
export const STAGES: MapDef[] = [man1, man2, man3, man4, man5, man6, man7, man8, man9, man10] as MapDef[];
/** Cấp chỉ huy chỉ áp từ màn 3 vùng 1; màn 1 và 2 chạy trên số gốc để dạy luật (D-080). */
export const boostOpen = (m: MapDef): boolean => !(m.region === 1 && (m.stage ?? 0) > 0 && (m.stage ?? 0) < 3);
/** Phần cộng cho phe Trong nhà lúc này: bảng sao của cấp chỉ huy (D-234) cộng cấp binh chủng bằng hạt giống (D-236). */
export function boostNow(): Boost { return addLevels(boostOf(loadUps(), totalStars()), loadLevels()); }
/** Phần cộng cho ván ở bản đồ m; null là chạy số gốc (màn 1, 2 vùng 1). */
export function boostFor(m: MapDef): Boost | null { return boostOpen(m) ? boostNow() : null; }
/** Kỹ năng mang vào màn m (D-091, D-235): cùng mốc với bảng sao, màn 1, 2 vùng 1 không có. */
export function skillsFor(m: MapDef): string[] { return boostOpen(m) ? carriedSkills(totalStars()) : []; }
export const newGame = (m: MapDef = DEFAULT_MAP): State => stateFromMap(m, boostFor(m), skillsFor(m));

// ---------- độ khó (D-183): mỗi màn từ màn 4 có bản Thường, Khó, Siêu khó; Khó và Siêu khó có bản đồ riêng ----------
export type Tier = 'thuong' | 'kho' | 'sieu-kho';
export const TIERS: Tier[] = ['thuong', 'kho', 'sieu-kho'];
export const TIER_NAME: Record<Tier, string> = { thuong: 'Thường', kho: 'Khó', 'sieu-kho': 'Siêu khó' };
/** Bản đồ riêng của bản Khó, Siêu khó: file game/maps/vung-Y-man-X-kho.json, ...-sieu-kho.json vẽ bằng công cụ (mục "Dùng cho"). */
const FILES = import.meta.glob('../../maps/*.json', { eager: true, import: 'default' }) as Record<string, MapDef>;
export const VARIANTS: MapDef[] = Object.values(FILES).filter(m => m.variant === 'kho' || m.variant === 'sieu-kho');
/** Màn 1, 2, 3 là màn làm quen, chỉ có một bản (D-095). */
export const hasTiers = (m: MapDef): boolean => (m.stage ?? 0) > 3;
export const tierOf = (m: MapDef): Tier => (m.variant === 'kho' || m.variant === 'sieu-kho' ? m.variant : 'thuong');
/** Bản Thường của màn chứa bản đồ m. */
export const baseOf = (m: MapDef): MapDef => STAGES.find(x => x.region === m.region && x.stage === m.stage) ?? m;
/** Bản đồ của màn base ở độ khó t. Chưa vẽ bản riêng thì dùng tạm bản thường, chỉ khác mức máy (D-183, D-187): Khó cao hơn bản thường một mức, Siêu khó mức 3. */
export function stageTier(base: MapDef, t: Tier): MapDef {
  if (t === 'thuong') return base;
  const own = VARIANTS.find(v => v.region === base.region && v.stage === base.stage && v.variant === t);
  return own ?? { ...base, id: `${base.id}-${t}`, variant: t, aiLevel: t === 'kho' ? (Math.min(3, levelOf(base) + 1) as 2 | 3) : 3 };
}
/** Bản độ khó này đang dùng tạm bản đồ thường (chưa vẽ bản riêng). */
export const isStandIn = (m: MapDef): boolean => tierOf(m) !== 'thuong' && !VARIANTS.includes(m);
/** Mở khoá (D-183): bản Thường luôn mở; thắng Thường thì mở Khó; thắng Khó thì mở Siêu khó. won: id các bản đồ đã thắng. */
export function tierOpen(base: MapDef, t: Tier, won: Set<string>): boolean {
  if (t === 'thuong') return true;
  if (!hasTiers(base)) return false;
  return won.has(stageTier(base, t === 'kho' ? 'thuong' : 'kho').id);
}
/** Sao của màn (D-184): mỗi màn tối đa 3 sao; thắng bản Thường 1 sao, thắng Khó thêm 1, thắng Siêu khó thêm 1. Màn làm quen (1 đến 3) thắng một lần được luôn 3 sao (D-095). */
export function starsOf(base: MapDef, won: Set<string>): number {
  if (!hasTiers(base)) return won.has(base.id) ? 3 : 0;
  return TIERS.filter(t => won.has(stageTier(base, t).id)).length;
}
/** Tổng sao đã kiếm ở mọi màn (tính cấp chỉ huy). */
export const totalStars = (): number => { const won = wonSet(); return STAGES.reduce((k, b) => k + starsOf(b, won), 0); };
export const starText = (n: number): string => '⭐'.repeat(n) + '☆'.repeat(3 - n); // sao đã có màu vàng, sao chưa có viền rỗng: nhìn nhỏ trên điện thoại vẫn phân biệt được
const WON_KEY = 'bay-thu-da-thang'; // id các bản đồ đã thắng (chơi với máy)
export function wonSet(): Set<string> { try { return new Set(JSON.parse(localStorage.getItem(WON_KEY) ?? '[]') as string[]); } catch { return new Set(); } }
/** Vùng người chơi đã tới: vùng của màn đầu tiên chưa thắng bản Thường; thắng hết thì vùng của màn cuối. */
export const reachRegion = (): number => { const won = wonSet(); return (STAGES.find(b => !won.has(b.id)) ?? STAGES[STAGES.length - 1]).region ?? 1; };
/** Trần cấp binh chủng lúc này, theo vùng đã tới (D-086). */
export const levelCapNow = (): number => levelCap(reachRegion());
export function markWon(m: MapDef) { try { const w = wonSet(); w.add(m.id); localStorage.setItem(WON_KEY, JSON.stringify([...w])); } catch { /* bỏ qua */ } }
/** Tìm bản đồ theo id: màn thường, bản đồ riêng của bản Khó, Siêu khó, hoặc bản dùng tạm. */
export function findMap(id: string | null): MapDef | null {
  if (!id) return null;
  const m = STAGES.find(x => x.id === id) ?? VARIANTS.find(x => x.id === id);
  if (m) return m;
  for (const b of STAGES) for (const t of ['kho', 'sieu-kho'] as Tier[]) if (id === `${b.id}-${t}`) return stageTier(b, t);
  return null;
}

const STAGE_KEY = 'bay-thu-man-dang-chon'; // id màn chọn gần nhất ở menu ⋯
/** Màn mở khi vào game: màn chọn lần trước, chưa chọn bao giờ thì màn 1. */
export function lastStage(): MapDef {
  try { const m = findMap(localStorage.getItem(STAGE_KEY)); if (m) return m; } catch { /* không đọc được thì màn 1 */ }
  return STAGES[0];
}
export function rememberStage(m: MapDef) { try { localStorage.setItem(STAGE_KEY, m.id); } catch { /* bỏ qua */ } }
/** Màn kế tiếp trong danh sách, hết thì null. */
export const nextStage = (m: MapDef | undefined): MapDef | null => { const i = m ? STAGES.indexOf(baseOf(m)) : -1; return i >= 0 && i + 1 < STAGES.length ? STAGES[i + 1] : null; }; // từ bản Khó, Siêu khó cũng sang bản Thường của màn sau
