// Cấp chỉ huy (doc/thiet-ke/nang-cap.md phần 4; D-084, D-085, D-087, D-088, D-091, D-234).
// Tổng sao đã kiếm cho cấp (tối đa 70, mở kỹ năng và ô mang); sao trong túi (sao đã kiếm trừ sao đã tiêu) dùng để nâng ô.
// Các lần nâng xếp thành một cây dài đi từ dưới lên (D-275, D-276): mỗi nút là một lần nâng nhỏ của một ô, nút trên chỉ mở khi nút ngay dưới đã nâng.
// Kết quả cuối cùng là Boost (phần cộng cho phe Trong nhà) đưa vào ván lúc dựng. Không phụ thuộc Phaser, chạy được bằng test.
import type { Boost } from './data';

export const MAX_LEVEL = 70;
/** Giá mỗi cấp (sao): đến cấp 15 là 2 sao, đến 25 là 6, đến 35 là 9, đến 45 là 12, đến 55 là 15, đến 70 là 19 (D-085). Cấp 70 cần 735 trên 741 sao cả game. */
const BANDS: [number, number][] = [[15, 2], [25, 6], [35, 9], [45, 12], [55, 15], [70, 19]];
export const starsPerLevel = (n: number): number => BANDS.find(([to]) => n <= to)?.[1] ?? 19;
/** Tổng sao để đạt cấp n. */
export function starsToReach(n: number): number { let t = 0; for (let i = 1; i <= Math.min(n, MAX_LEVEL); i++) t += starsPerLevel(i); return t; }
export function levelOf(stars: number): number { let n = 0; while (n < MAX_LEVEL && starsToReach(n + 1) <= stars) n++; return n; }
/** Tiến độ tới cấp kế: sao đã có trong cấp này, sao cần cho cấp kế; hết cấp thì need = 0. */
export function progress(stars: number): { level: number; have: number; need: number } {
  const level = levelOf(stars);
  return level >= MAX_LEVEL ? { level, have: 0, need: 0 } : { level, have: stars - starsToReach(level), need: starsPerLevel(level + 1) };
}

// ---------- ô nâng (D-087, D-088) ----------
/** Nhóm ô, cũng là các thẻ của bảng sao: năm binh chủng, lương thực (gồm giá hồi máu), xăng. */
export type Group = 'Bộ binh' | 'Xe jeep' | 'Xe tăng' | 'Trực thăng' | 'Máy bay' | 'Lương thực' | 'Xăng';
export const GROUPS: Group[] = ['Bộ binh', 'Xe jeep', 'Xe tăng', 'Trực thăng', 'Máy bay', 'Lương thực', 'Xăng'];
/** Tên binh chủng trong dữ liệu loài. */
export const KIND_OF: Record<string, string> = { 'Bộ binh': 'Bộ binh', 'Xe jeep': 'Xe jeep', 'Xe tăng': 'Xe tăng', 'Trực thăng': 'Trực thăng', 'Máy bay': 'Máy bay vận chuyển' };

export interface Slot {
  id: string;
  group: Group;
  icon: string;
  name: string;
  max: 5 | 10; // số lần nâng tối đa (mỗi lần nâng là một nút của cây); Bậc I là lần 1 tới 5, Bậc II là lần 6 tới 10
  per: string; // mỗi lần nâng cộng gì, để hiện
  value: (n: number) => string; // tổng đã cộng sau n lần
  apply: (b: Boost, n: number) => void;
}
type Def = Slot;
const pct = (p: number) => (n: number) => `${p < 0 ? '−' : '+'}${Math.round(Math.abs(p) * n * 10) / 10}%`;
const plus = (u: number, tail = '') => (n: number) => `+${u * n}${tail}`;
const add = (r: Record<string, number>, k: string, v: number) => { r[k] = (r[k] ?? 0) + v; };

const DEFS: Def[] = [];
const kinds: Group[] = ['Bộ binh', 'Xe jeep', 'Xe tăng', 'Trực thăng', 'Máy bay'];
const icon: Record<string, string> = { 'Bộ binh': '🐜', 'Xe jeep': '🚙', 'Xe tăng': '🛡️', 'Trực thăng': '🚁', 'Máy bay': '✈️' };
for (const g of kinds) {
  const kind = KIND_OF[g], tên = g === 'Máy bay' ? 'máy bay vận chuyển' : g.toLowerCase();
  DEFS.push({ id: `mau:${g}`, group: g, icon: '❤️', name: `Máu ${tên}`, max: 10, per: '+1% máu', value: pct(1), apply: (b, n) => add(b.mau, kind, n / 100) });
  if (g !== 'Máy bay') DEFS.push({ id: `cong:${g}`, group: g, icon: '⚔️', name: `Công ${tên}`, max: 10, per: '+1% Công', value: pct(1), apply: (b, n) => add(b.cong, kind, n / 100) });
  DEFS.push({ id: `thu:${g}`, group: g, icon: '🛡', name: `Thủ ${tên}`, max: 5, per: '+1 Thủ', value: plus(1), apply: (b, n) => add(b.thu, kind, n) });
  DEFS.push({ id: `gia:${g}`, group: g, icon: '🍪', name: `Giảm giá gọi ${tên}`, max: 5, per: '−2% lương thực gọi quân', value: pct(-2), apply: (b, n) => add(b.gia, kind, 0.02 * n) });
}
DEFS.push(
  { id: 'lt-dau', group: 'Lương thực', icon: '🌾', name: 'Lương thực đầu trận', max: 10, per: '+100 lương thực', value: plus(100), apply: (b, n) => { b.food0 += 100 * n; } },
  { id: 'xang-dau', group: 'Xăng', icon: '⛽', name: 'Xăng đầu trận', max: 5, per: '+2 xăng', value: plus(2), apply: (b, n) => { b.fuel0 += 2 * n; } },
  { id: 'nha:nho', group: 'Lương thực', icon: '🏠', name: 'Nhà nhỏ cho thêm', max: 10, per: '+10 mỗi lượt', value: plus(10), apply: (b, n) => add(b.nha, 'nho', 10 * n) },
  { id: 'nha:to', group: 'Lương thực', icon: '🏡', name: 'Nhà to cho thêm', max: 10, per: '+20 mỗi lượt', value: plus(20), apply: (b, n) => add(b.nha, 'to', 20 * n) },
  { id: 'nha:lon', group: 'Lương thực', icon: '🏰', name: 'Nhà lớn cho thêm', max: 10, per: '+30 mỗi lượt', value: plus(30), apply: (b, n) => add(b.nha, 'lon', 30 * n) },
  { id: 'nguon-xang', group: 'Xăng', icon: '⛽', name: 'Nguồn xăng cho thêm', max: 5, per: '+1 xăng mỗi lượt', value: plus(1), apply: (b, n) => add(b.nha, 'xang', n) },
  { id: 'kho-xang', group: 'Xăng', icon: '🛢️', name: 'Kho xăng chứa thêm', max: 10, per: '+5% mức tối đa', value: pct(5), apply: (b, n) => { b.khoXang += 0.05 * n; } },
  { id: 'hoi', group: 'Lương thực', icon: '🩹', name: 'Giá hồi máu trên nhà', max: 10, per: '−5% lương thực hồi máu', value: pct(-5), apply: (b, n) => { b.hoi += 0.05 * n; } },
);

/** Thứ tự các nút Bậc I của cây, từ dưới lên (27 nút). Cấp 1 tới 15 theo D-109, phần sau là đề xuất (D-234). Đổi thứ tự ở đây là đổi cây. */
export const ORDER_1 = [
  'mau:Bộ binh', 'cong:Bộ binh', 'lt-dau', 'mau:Xe jeep', 'mau:Xe tăng', 'mau:Trực thăng', 'cong:Trực thăng', 'cong:Xe tăng',
  'nha:nho', 'cong:Xe jeep', 'nguon-xang', 'thu:Bộ binh', 'nha:to', 'gia:Bộ binh', 'kho-xang',
  'xang-dau', 'thu:Xe jeep', 'hoi', 'thu:Xe tăng', 'mau:Máy bay', 'gia:Xe jeep', 'nha:lon', 'thu:Trực thăng', 'gia:Xe tăng', 'thu:Máy bay', 'gia:Trực thăng', 'gia:Máy bay',
];
/** Thứ tự các nút Bậc II (lần nâng 6 tới 10) của 15 ô nâng 10 lần; nằm trên đỉnh các nút Bậc I. */
export const ORDER_2 = [
  'mau:Bộ binh', 'cong:Bộ binh', 'lt-dau', 'mau:Xe jeep', 'mau:Xe tăng', 'mau:Trực thăng', 'cong:Trực thăng', 'cong:Xe tăng',
  'nha:nho', 'cong:Xe jeep', 'kho-xang', 'nha:to', 'hoi', 'nha:lon', 'mau:Máy bay',
];

export const SLOTS: Slot[] = ORDER_1.map(id => {
  const d = DEFS.find(x => x.id === id);
  if (!d) throw new Error('Không có ô ' + id);
  return d;
});
export const slotById = (id: string): Slot | undefined => SLOTS.find(s => s.id === id);

// ---------- cây nâng cấp (D-275, D-276) ----------
/** Khoảng cách trên cây (tính theo số ô) giữa hai lần nâng liên tiếp của cùng một ô, ở Bậc I và Bậc II. Lớn thì các lần nâng của một ô nằm xa nhau, cây trộn nhiều ô hơn; nhỏ thì một ô được nâng liền vài lần. */
export const TREE_GAP: [number, number] = [4, 3];
/** Một nút của cây: lần nâng thứ level (1 tới max) của một ô. */
export interface TreeNode { slot: Slot; level: number }
function buildTree(): TreeNode[] {
  const tier = (order: string[], from: number, gap: number) => {
    const out: { slot: Slot; level: number; key: number; i: number }[] = [];
    order.forEach((id, i) => { for (let j = 0; j < 5; j++) out.push({ slot: slotById(id)!, level: from + j, key: i + j * gap, i }); });
    return out.sort((a, b) => a.key - b.key || a.i - b.i);
  };
  return [...tier(ORDER_1, 1, TREE_GAP[0]), ...tier(ORDER_2, 6, TREE_GAP[1])].map(({ slot, level }) => ({ slot, level }));
}
/** Cả cây, từ nút đầu tiên (dưới cùng) lên đỉnh: 135 nút Bậc I rồi 75 nút Bậc II. Lần nâng của một ô luôn nằm theo đúng thứ tự 1, 2, 3, ... */
export const TREE: TreeNode[] = buildTree();
/** Nút đã nâng chưa (ô đã nâng tới hoặc quá lần của nút). */
export const nodeDone = (nd: TreeNode, ups: Ups): boolean => (ups[nd.slot.id] ?? 0) >= nd.level;
/** Lý do nút i chưa mở (nút ngay dưới chưa nâng); chuỗi rỗng là đang mở. */
export function nodeLock(i: number, ups: Ups): string {
  if (i <= 0) return '';
  const prev = TREE[i - 1];
  return nodeDone(prev, ups) ? '' : `Nâng ${prev.slot.name} lần ${prev.level} trước`;
}
/** Nút kế của ô s khi nâng thêm một lần (theo số lần đã nâng n); -1 là đã nâng đủ. */
export const nodeIndexFor = (s: Slot, n: number): number => (n >= s.max ? -1 : TREE.findIndex(t => t.slot === s && t.level === n + 1));

/** Giá của lần nâng thứ n (1 tới 10): lần 1 tới 3 là 1 sao, lần 4 tới 6 là 2 sao, lần 7 tới 10 là 3 sao. Nâng đầy 5 lần tốn 7 sao, 10 lần tốn 21 sao (D-087). */
export const upgradeCost = (n: number): number => (n <= 3 ? 1 : n <= 6 ? 2 : 3);
export type Ups = Record<string, number>;
const clampUps = (ups: Ups): Ups => Object.fromEntries(SLOTS.map(s => [s.id, Math.max(0, Math.min(ups[s.id] ?? 0, s.max))]));
export function spentOf(ups: Ups): number {
  let t = 0;
  for (const s of SLOTS) for (let n = 1; n <= (ups[s.id] ?? 0); n++) t += upgradeCost(n);
  return t;
}
/** Sao trong túi: đã kiếm trừ đã tiêu. */
export const pocketOf = (stars: number, ups: Ups): number => Math.max(0, stars - spentOf(ups));

/** Nâng ô thêm một lần được không: nút của cây phải mở và túi đủ sao; không được thì nói lý do. */
export function canUpgrade(s: Slot, ups: Ups, stars: number): { ok: boolean; why: string; cost: number } {
  const n = ups[s.id] ?? 0;
  if (n >= s.max) return { ok: false, why: 'Đã nâng đủ', cost: 0 };
  const lock = nodeLock(nodeIndexFor(s, n), ups);
  if (lock) return { ok: false, why: lock, cost: 0 };
  const cost = upgradeCost(n + 1), have = pocketOf(stars, ups);
  return have >= cost ? { ok: true, why: '', cost } : { ok: false, why: `Thiếu sao: cần ${cost}, túi có ${have}`, cost };
}

/** Phần cộng của cả bảng, tính theo số lần đã nâng của từng ô (stars giữ cho khớp chỗ gọi). */
export function boostOf(ups: Ups, _stars?: number): Boost {
  const u = clampUps(ups);
  const b: Boost = { mau: {}, cong: {}, thu: {}, gia: {}, food0: 0, fuel0: 0, nha: {}, khoXang: 0, hoi: 0 };
  for (const s of SLOTS) if (u[s.id]) s.apply(b, u[s.id]);
  return b;
}

// ---------- kỹ năng và ô mang (D-091) ----------
export interface Skill { id: string; level: number; name: string; active: boolean; text: string }
/** 14 kỹ năng mang theo (D-091). Chủ động: bấm dùng trong trận, mỗi trận một lần. Bị động: luôn có tác dụng khi mang. Luật chi tiết ở D-235. */
export const SKILLS: Skill[] = [
  { id: 'hanh-quan', level: 5, name: 'Hành quân gấp', active: true, text: 'Một đội vừa gọi trong lượt này được đi và đánh ngay' },
  { id: 'bac-si', level: 10, name: 'Bác sĩ thú y', active: false, text: 'Đội đứng trên nhà phe mình hồi thêm 1 phần mười máu mỗi lượt (vẫn trả lương thực như thường)' },
  { id: 'tho-dia', level: 15, name: 'Thổ địa', active: false, text: 'Đội đứng trên ô đặc trưng của vùng đánh mạnh thêm 10% (vùng 1: thảm)' },
  { id: 'chan-quen', level: 20, name: 'Chân quen đường', active: false, text: 'Ô đặc trưng của vùng chỉ tốn 1 bước với mọi đội phe mình (vùng 1: thảm)' },
  { id: 'danh-lui', level: 25, name: 'Đánh rồi lùi', active: false, text: 'Xe jeep đánh xong được lùi tối đa 2 ô, trong số bước còn lại của lượt' },
  { id: 'kho-du-tru', level: 30, name: 'Kho dự trữ', active: true, text: 'Nhận ngay lương thực bằng thu nhập của 1 lượt' },
  { id: 'cho-kheo', level: 35, name: 'Chở khéo', active: false, text: 'Máy bay vận chuyển đi thêm 1 bước' },
  { id: 'can-tra', level: 40, name: 'Cắn trả', active: false, text: 'Sức đánh trả của mọi đội phe mình +20 (tối đa 100%)' },
  { id: 'doi-cho', level: 45, name: 'Đổi chỗ', active: true, text: 'Hai đội phe mình đứng sát nhau đổi chỗ, không tính là đi' },
  { id: 'tram-tien-tieu', level: 50, name: 'Trạm tiền tiêu', active: true, text: 'Gọi một đội ở nhà nhỏ phe mình (bình thường nhà nhỏ không gọi được)' },
  { id: 'bang-bo', level: 55, name: 'Băng bó', active: false, text: 'Đội đứng yên cả lượt (không đi, không đánh) mà không ở nhà phe mình thì hồi 1 phần mười máu, miễn phí' },
  { id: 'phuc-kich', level: 60, name: 'Phục kích', active: false, text: 'Đội đứng yên cả lượt trước, lần đầu bị đánh sát trong lượt địch thì ra đòn trước, bằng sức đánh trả' },
  { id: 'mat-cu', level: 65, name: 'Mắt cú', active: false, text: 'Màn có sương mù: mọi đội phe mình nhìn xa thêm 1 ô' },
  { id: 'tiep-te-xang', level: 70, name: 'Tiếp tế xăng', active: true, text: 'Kho xăng nhận ngay lượng xăng của 1 vòng (không quá sức chứa)' },
];
export const skillById = (id: string): Skill | undefined => SKILLS.find(k => k.id === id);
/** Cấp mở thêm một ô mang kỹ năng (D-091). */
export const CARRY_AT = [5, 15, 30, 50];

/** Những gì cấp lv mở ra (kỹ năng, ô mang), để báo khi lên cấp và để in bảng cấp. Các ô nâng không còn mở theo cấp mà theo cây (D-275). */
export function rewardsAt(lv: number): string[] {
  const out: string[] = [];
  const k = SKILLS.find(s => s.level === lv);
  if (k) out.push(`Kỹ năng: ${k.name}`);
  if (CARRY_AT.includes(lv)) out.push('Thêm một ô mang kỹ năng');
  return out;
}

// ---------- lưu trong máy ----------
const UP_KEY = 'bay-thu-chi-huy'; // số lần nâng của từng ô
const SEEN_KEY = 'bay-thu-chi-huy-da-thay'; // cấp cao nhất đã báo "lên cấp"
export function loadUps(): Ups {
  try { const v = JSON.parse(localStorage.getItem(UP_KEY) ?? '{}') as Ups; return v && typeof v === 'object' ? v : {}; } catch { return {}; }
}
export function saveUps(u: Ups) { try { localStorage.setItem(UP_KEY, JSON.stringify(u)); } catch { /* không lưu được thì thôi */ } }
export function seenLevel(): number { try { return Number(localStorage.getItem(SEEN_KEY)) || 0; } catch { return 0; } }
export function markSeenLevel(n: number) { try { localStorage.setItem(SEEN_KEY, String(n)); } catch { /* bỏ qua */ } }

// ---------- mang kỹ năng vào trận (D-091, D-235) ----------
const CARRY_KEY = 'bay-thu-ky-nang-mang'; // id các kỹ năng người chơi chọn mang
/** Số ô mang kỹ năng ở cấp lv: 1 ô ở cấp 5, 2 ở cấp 15, 3 ở cấp 30, 4 ở cấp 50. */
export const carrySlots = (lv: number): number => CARRY_AT.filter(x => lv >= x).length;
export const unlockedSkills = (lv: number): Skill[] => SKILLS.filter(k => k.level <= lv);
function loadCarry(): string[] | null {
  try { const v = JSON.parse(localStorage.getItem(CARRY_KEY) ?? 'null'); return Array.isArray(v) ? v.filter(x => typeof x === 'string') : null; } catch { return null; }
}
function saveCarry(ids: string[]) { try { localStorage.setItem(CARRY_KEY, JSON.stringify(ids)); } catch { /* bỏ qua */ } }
/** Kỹ năng đang mang với tổng sao stars. Chưa chọn lần nào thì mang sẵn các kỹ năng đã mở, theo thứ tự mở. */
export function carriedSkills(stars: number): string[] {
  const lv = levelOf(stars), open = unlockedSkills(lv).map(k => k.id);
  return (loadCarry() ?? open).filter(id => open.includes(id)).slice(0, carrySlots(lv));
}
/** Chạm một kỹ năng: đang mang thì bỏ ra; chưa mang thì mang vào, hết ô thì thay kỹ năng mang lâu nhất. Trả danh sách mới. */
export function toggleCarry(id: string, stars: number): string[] {
  const lv = levelOf(stars), n = carrySlots(lv), cur = carriedSkills(stars);
  if (!unlockedSkills(lv).some(k => k.id === id) || !n) return cur;
  const next = cur.includes(id) ? cur.filter(x => x !== id) : cur.length < n ? [...cur, id] : [...cur.slice(1), id];
  saveCarry(next);
  return next;
}
/** Lên cấp: kỹ năng vừa mở (cấp from+1 tới cấp mới) tự vào ô mang còn trống. */
export function carryNewSkills(from: number, stars: number) {
  const lv = levelOf(stars), saved = loadCarry();
  if (!saved) return; // chưa chọn lần nào: carriedSkills đã tự mang theo thứ tự mở
  const cur = carriedSkills(stars), n = carrySlots(lv);
  for (const k of SKILLS) if (k.level > from && k.level <= lv && cur.length < n && !cur.includes(k.id)) cur.push(k.id);
  saveCarry(cur);
}
