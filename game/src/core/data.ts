// Dữ liệu luật (D-032: mọi số cấu hình được).
// Loài và bảng khắc chế sinh từ doc/thiet-ke/chi-so-dot-dau.md bằng tools/gen-game-data.js.
// Địa hình lấy từ doc/thiet-ke/units.md phần 7, công trình từ doc/thiet-ke/cong-trinh.md phần 2.
import raw from '../data/units.json';

export type Side = 'trong-nha' | 'ngoai-vuon';
export const SIDES: Side[] = ['trong-nha', 'ngoai-vuon'];
export const SIDE_NAME: Record<Side, string> = { 'trong-nha': 'Trong nhà', 'ngoai-vuon': 'Ngoài vườn' };
export const other = (s: Side): Side => (s === 'trong-nha' ? 'ngoai-vuon' : 'trong-nha');

// Hành vi của quân do máy điều khiển (D-116): tấn công (đi tìm địch và nhà để chiếm), giữ chỗ (ở quanh nhà mình, chỉ đánh cái vào tầm), đứng yên (không rời ô, như trùm D-066)
export type AiMode = 'tan-cong' | 'giu-cho' | 'dung-yen';
export const AI_MODES: AiMode[] = ['tan-cong', 'giu-cho', 'dung-yen'];
export const AI_MODE_NAME: Record<AiMode, string> = { 'tan-cong': 'Tấn công', 'giu-cho': 'Giữ chỗ', 'dung-yen': 'Đứng yên' };

export type KieuDi = 'Chân' | 'Bánh' | 'Xích' | 'Bay';

export interface Species {
  id: string;
  name: string;
  icon: string;
  side: Side;
  kind: string; // binh chủng
  con: number; // số cá thể khi đủ quân
  mauCon: number; // máu mỗi cá thể
  cong: number; // Công mỗi cá thể
  thu: number; // Thủ gốc
  buoc: number;
  ne: number; // né gốc (%)
  giamNe: number; // giảm khi né (%)
  phan: number; // sức phản đòn (%)
  xuyen: number; // xuyên che chắn
  tam: number;
  nhin: number; // tầm nhìn khi bản đồ có sương mù (I-670)
  kieuDi: KieuDi;
  nhanThuO: boolean; // nhận Thủ từ ô
  chiemNha: boolean;
  gia: number; // lương thực
  xang: number;
  coTuMan: number;
  boss?: boolean; // trùm: không gọi được, không hồi máu trong ổ (D-067), máu được vượt trần
  counterOver?: Record<string, number>; // khắc chế riêng của loài này, thay cho bảng chung theo binh chủng (trùm có súng máy bắn quân bay, D-068)
  cho?: number; // máy bay vận chuyển: sức chở tính bằng chỗ (D-144, D-218); mỗi binh chủng chiếm số chỗ ở RULES.choTrenMayBay
  giaGoc?: number; // giá trước khi giảm bằng ô bảng sao (D-088); chỉ có ở bản đã nâng của phe mình, giá hồi máu vẫn tính theo giá này
}

// Trùm không có thẻ ở trang Chỉ số đơn vị: số lấy từ doc/thiet-ke/vung-1.md (Gấu mèo đầu đàn, D-066, D-067, D-068; Công và Thủ là đề xuất)
export const BOSSES: Species[] = [{
  id: 'gau-meo-dau-dan', name: 'Gấu mèo đầu đàn', icon: '🦝', side: 'ngoai-vuon', kind: 'Xe tăng', con: 3, mauCon: 250, cong: 60, thu: 30, buoc: 0, ne: 0, giamNe: 30,
  phan: 100, xuyen: 20, tam: 1, nhin: 2, kieuDi: 'Xích', nhanThuO: true, chiemNha: false, gia: 20000, xang: 0, coTuMan: 10,
  boss: true, counterOver: { 'Trực thăng': 50, 'Máy bay vận chuyển': 50 },
}];
export const SPECIES: Species[] = [
  ...(raw as { species: Species[] }).species.map(s => (s.kind === 'Máy bay vận chuyển' ? { ...s, cho: 6 } : s)), // thẻ ghi "Chở: 3 bộ binh, 2 xe jeep hoặc 1 xe tăng" (D-218): 6 chỗ, xem RULES.choTrenMayBay
  ...BOSSES,
];
export const COUNTER: Record<string, Record<string, number | null>> = (raw as { counter: Record<string, Record<string, number | null>> }).counter;
/**
 * Phần cộng của cấp chỉ huy (D-084, D-087, D-088, D-234): bảng sao nâng gì thì ghi vào đây, mỗi số là phần cộng đã tính sẵn.
 * Chỉ áp cho phe Trong nhà. Ghi vào ván (State.boost) để ván lưu mở lại vẫn đúng số cũ.
 */
export interface Boost {
  mau: Record<string, number>; // theo binh chủng: phần máu cộng thêm (0,05 là +5%)
  cong: Record<string, number>; // phần Công cộng thêm
  thu: Record<string, number>; // Thủ cộng thêm (điểm)
  gia: Record<string, number>; // phần giảm lương thực để gọi quân (0,1 là −10%)
  food0: number; // lương thực có sẵn thêm đầu trận
  fuel0: number; // xăng có sẵn thêm đầu trận
  nha: Record<string, number>; // loại nhà (nho, to, lon, xang) -> lương thực (xăng với nguồn xăng) cho thêm mỗi lượt
  khoXang: number; // phần cộng thêm cho mức tối đa của kho xăng
  hoi: number; // phần giảm lương thực hồi máu trên nhà
}
export const boostEmpty = (b: Boost | null | undefined): boolean => !b || (
  !b.food0 && !b.fuel0 && !b.khoXang && !b.hoi && ![b.mau, b.cong, b.thu, b.gia, b.nha].some(r => Object.values(r).some(v => v)));

export const emptyBoost = (): Boost => ({ mau: {}, cong: {}, thu: {}, gia: {}, food0: 0, fuel0: 0, nha: {}, khoXang: 0, hoi: 0 });
/** Bản đã cộng của một loài phe Trong nhà: phần cộng bảng sao, cộng kỹ năng bị động đổi chỉ số (Chở khéo, Cắn trả; D-091, D-235). */
export function applyBoost(s: Species, b: Boost, skills: readonly string[] = []): Species {
  const r3 = (v: number) => Math.round(v * 1000) / 1000, k = s.kind;
  const buoc = s.buoc + (skills.includes('cho-kheo') && s.kind === 'Máy bay vận chuyển' ? 1 : 0); // Chở khéo: máy bay vận chuyển +1 bước
  const phan = skills.includes('can-tra') && s.phan > 0 ? Math.min(100, s.phan + 20) : s.phan; // Cắn trả: sức đánh trả +20, tối đa 100% (D-050)
  const total = Math.round(s.con * s.mauCon * (1 + (b.mau[k] ?? 0)));
  const cut = b.gia[k] ?? 0, gia = cut ? Math.round((s.gia * (1 - cut)) / 10) * 10 : s.gia;
  return { ...s, mauCon: total / s.con, cong: r3(s.cong * (1 + (b.cong[k] ?? 0))), thu: s.thu + (b.thu[k] ?? 0), gia, giaGoc: s.gia, buoc, phan };
}

/** Phần cộng của quân địch ở cấp cap (D-082, D-108): máu và Công mỗi cá thể cộng RULES.capDichPhan mỗi cấp trên 1; Thủ, giá, bước không đổi. Cấp 1 là số gốc. */
export function capDichPhanTram(cap: number): number { return Math.max(0, Math.round(cap) - 1) * RULES.capDichPhan; }
export function applyCapDich(s: Species, cap: number): Species {
  const p = capDichPhanTram(cap);
  if (!p) return s;
  const total = Math.round(s.con * s.mauCon * (1 + p));
  return { ...s, mauCon: total / s.con, cong: Math.round(s.cong * (1 + p) * 1000) / 1000 };
}

let BOOSTED: Map<string, Species> | null = null;
/**
 * Bật phần cộng cho phe Trong nhà (null là gốc) và cấp của quân địch (cấp 1 hoặc bỏ trống là gốc, D-082).
 * Gọi khi dựng ván mới hoặc mở ván lưu; mọi chỗ đọc loài qua speciesById đều thấy số đã cộng.
 */
export function setBoost(b: Boost | null | undefined, skills: readonly string[] = [], capDich = 1) {
  const sk = skills.filter(x => x === 'cho-kheo' || x === 'can-tra'); // kỹ năng đổi chỉ số loài
  const dich = capDichPhanTram(capDich) > 0;
  if (boostEmpty(b) && !sk.length && !dich) { BOOSTED = null; return; }
  const mine = SPECIES.filter(s => s.side === 'trong-nha' && !s.boss).map((s): [string, Species] => [s.id, applyBoost(s, b ?? emptyBoost(), sk)]);
  const foes = dich ? SPECIES.filter(s => s.side === 'ngoai-vuon' && !s.boss).map((s): [string, Species] => [s.id, applyCapDich(s, capDich)]) : [];
  BOOSTED = new Map([...mine, ...foes]);
}
export const speciesById = (id: string): Species => {
  const s = BOOSTED?.get(id) ?? SPECIES.find(x => x.id === id);
  if (!s) throw new Error('Không có loài ' + id);
  return s;
};

// Địa hình: số bước tốn theo kiểu đi (null là không vào được) và Thủ cộng cho đơn vị mặt đất (mỗi điểm che chắn là +10, I-396)
export type TerrainId = 'san' | 'tham' | 'gam' | 'dodac' | 'nuoc';
export interface TerrainDef { name: string; cost: Record<KieuDi, number | null>; thu: number; an?: boolean; quaBay?: number; loi?: KieuDi[] } // an: có sương mù thì quân đứng đây chỉ hiện khi bị đứng sát (I-671); quaBay: quân bay bay ngang qua ô này tốn chừng này bước nhưng không dừng lại được (D-164); loi: quân kiểu đi này lội ô này: bước xuống là dừng, đang đứng ở đây thì mỗi lượt chỉ đi được 1 ô (D-227)
export const TERRAIN: Record<TerrainId, TerrainDef> = {
  san: { name: 'Sàn', cost: { Chân: 1, Bánh: 1, Xích: 1, Bay: 1 }, thu: 0 },
  tham: { name: 'Thảm', cost: { Chân: 1, Bánh: 2, Xích: 1, Bay: 1 }, thu: 10 },
  gam: { name: 'Gầm', cost: { Chân: 2, Bánh: null, Xích: null, Bay: null }, thu: 20, an: true, quaBay: 1 }, // quân bay bay qua mặt bàn, không chui xuống gầm (D-164)
  dodac: { name: 'Đồ đạc', cost: { Chân: 2, Bánh: null, Xích: null, Bay: 1 }, thu: 20 },
  nuoc: { name: 'Nước', cost: { Chân: 2, Bánh: null, Xích: null, Bay: 1 }, thu: 0, loi: ['Chân'] }, // bộ binh lội qua sông mỗi lượt 1 ô (D-227)
};

// Công trình (doc/thiet-ke/cong-trinh.md phần 2; số là đề xuất)
export type BuildingKind = 'nho' | 'to' | 'lon' | 'xang';
export interface BuildingDef { name: string; icon: string; hp: number; food: number; fuel: number; thu: number; heal: number; build: boolean }
export const BUILDING: Record<BuildingKind, BuildingDef> = {
  nho: { name: 'Nhà nhỏ', icon: '🏠', hp: 35, food: 1000, fuel: 0, thu: 10, heal: 2, build: false },
  to: { name: 'Nhà to', icon: '🏡', hp: 50, food: 2000, fuel: 0, thu: 20, heal: 2, build: true },
  lon: { name: 'Nhà lớn', icon: '🏰', hp: 70, food: 3000, fuel: 10, thu: 30, heal: 2, build: true },
  xang: { name: 'Nguồn xăng', icon: '⛽', hp: 35, food: 0, fuel: 20, thu: 10, heal: 2, build: false },
};

export const RULES = {
  capDichPhan: 0.03, // mỗi cấp trên 1 cộng chừng này phần máu và Công mỗi cá thể cho quân địch (D-082, D-108); trùm có bộ số đặt tay nên không cộng
  thuMax: 60, // D-050
  neMax: 40, // D-050, D-019
  khoXangMax: 300, // kho xăng chung (cong-trinh.md phần 3, số đề xuất)
  luotToiDa: 99, // D-102
  hoiMoiPhanMuoiGia: 0.1, // mỗi phần mười máu hồi tốn 10% giá (D-029)
  nhaNhin: 1, // sương mù: nhà của mình sáng chính nó và các ô cách nó chừng này (I-670, đề xuất, chưa xác minh game gốc)
  suongMuMacDinh: false, // D-125: màn không ghi gì thì không có sương mù; chỉ bật ở màn đặc biệt hoặc bản khó, đặt từng màn trong công cụ vẽ bản đồ
  nhinDoDac: 1, // sương mù: quân mặt đất đứng trên đồ đạc nhìn xa thêm chừng này ô (I-670; game gốc: bộ binh trên núi +3)
  choTrenMayBay: { 'Bộ binh': 2, 'Xe jeep': 3, 'Xe tăng': 6 } as Record<string, number>, // số chỗ mỗi đơn vị chiếm trên máy bay vận chuyển 6 chỗ (D-218): 3 bộ binh, 2 xe jeep hoặc 1 xe tăng; trộn được khi còn chỗ (1 xe jeep + 1 bộ binh). Binh chủng không có ở đây thì không lên được
  khongGoi: [] as string[], // binh chủng không gọi được ở mọi màn (máy bay vận chuyển đã chở được quân từ D-144)
};
