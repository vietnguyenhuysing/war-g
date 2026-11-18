// Dữ liệu luật (D-032: mọi số cấu hình được).
// Loài và bảng khắc chế sinh từ doc/chi-so-dot-dau.md bằng tools/gen-game-data.js.
// Địa hình lấy từ doc/units.md phần 7, công trình từ doc/cong-trinh.md phần 2.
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
}

export const SPECIES: Species[] = (raw as { species: Species[] }).species;
export const COUNTER: Record<string, Record<string, number | null>> = (raw as { counter: Record<string, Record<string, number | null>> }).counter;
export const speciesById = (id: string): Species => {
  const s = SPECIES.find(x => x.id === id);
  if (!s) throw new Error('Không có loài ' + id);
  return s;
};

// Địa hình: số bước tốn theo kiểu đi (null là không vào được) và Thủ cộng cho đơn vị mặt đất (mỗi điểm che chắn là +10, I-396)
export type TerrainId = 'san' | 'tham' | 'gam' | 'dodac' | 'nuoc';
export interface TerrainDef { name: string; cost: Record<KieuDi, number | null>; thu: number; an?: boolean } // an: có sương mù thì quân đứng đây chỉ hiện khi bị đứng sát (I-671)
export const TERRAIN: Record<TerrainId, TerrainDef> = {
  san: { name: 'Sàn', cost: { Chân: 1, Bánh: 1, Xích: 1, Bay: 1 }, thu: 0 },
  tham: { name: 'Thảm', cost: { Chân: 1, Bánh: 2, Xích: 1, Bay: 1 }, thu: 10 },
  gam: { name: 'Gầm', cost: { Chân: 2, Bánh: null, Xích: null, Bay: null }, thu: 20, an: true },
  dodac: { name: 'Đồ đạc', cost: { Chân: 3, Bánh: null, Xích: null, Bay: 1 }, thu: 20 },
  nuoc: { name: 'Nước', cost: { Chân: 3, Bánh: null, Xích: null, Bay: 1 }, thu: 0 },
};

// Công trình (doc/cong-trinh.md phần 2; số là đề xuất)
export type BuildingKind = 'nho' | 'to' | 'lon' | 'xang';
export interface BuildingDef { name: string; icon: string; hp: number; food: number; fuel: number; thu: number; heal: number; build: boolean }
export const BUILDING: Record<BuildingKind, BuildingDef> = {
  nho: { name: 'Nhà nhỏ', icon: '🏠', hp: 45, food: 1000, fuel: 0, thu: 10, heal: 2, build: false },
  to: { name: 'Nhà to', icon: '🏡', hp: 60, food: 2000, fuel: 0, thu: 20, heal: 2, build: true },
  lon: { name: 'Nhà lớn', icon: '🏰', hp: 90, food: 3000, fuel: 10, thu: 30, heal: 2, build: true },
  xang: { name: 'Nguồn xăng', icon: '⛽', hp: 45, food: 0, fuel: 20, thu: 10, heal: 2, build: false },
};

export const RULES = {
  thuMax: 60, // D-050
  neMax: 40, // D-050, D-019
  khoXangMax: 300, // kho xăng chung (cong-trinh.md phần 3, số đề xuất)
  luotToiDa: 99, // D-102
  hoiMoiPhanMuoiGia: 0.1, // mỗi phần mười máu hồi tốn 10% giá (D-029)
  nhaNhin: 1, // sương mù: nhà của mình sáng chính nó và các ô cách nó chừng này (I-670, đề xuất, chưa xác minh game gốc)
  khongSuongMu: ['1-1', '1-2'], // D-124: mọi màn có sương mù trừ các màn này (vùng-màn), là hai màn dạy chơi đầu game; file bản đồ ghi rõ fog thì theo file
  nhinDoDac: 1, // sương mù: quân mặt đất đứng trên đồ đạc nhìn xa thêm chừng này ô (I-670; game gốc: bộ binh trên núi +3)
  // Binh chủng chưa làm trong core game (D-112): máy bay vận chuyển chưa chở được quân
  khongGoi: ['Máy bay vận chuyển'],
};
