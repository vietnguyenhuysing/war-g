// Hình thử (doc/art/hinh-anh-vung-1.md): file SVG trong game/public/art/.
// Tên file theo mã địa hình, mã nhà (nha-<kind>) và mã loài. Hoạ sĩ thay hình thì chỉ cần thay file cùng tên.
// Thiếu hình nào thì chỗ đó vẽ như cũ (ô màu, emoji).
import type { MapDef } from '../core/mapdef';

export const TERRAIN_ART = ['san', 'tham', 'gam', 'dodac', 'nuoc'];
/** Hình dùng chung: địa hình phòng bếp (ở thẳng art/), nhà, quân. */
export const ART_FILES = [
  ...TERRAIN_ART,
  'nha-nho', 'nha-to', 'nha-lon', 'nha-xang',
  'kien', 'chuot-cong', 'cho', 'soc', 'meo', 'gau-meo', 'vet', 'chim-se', 'bo-cau', 'ngong', 'gau-meo-dau-dan',
];

/** Quân đã có hình vẽ chính thức (PNG 256 x 256 trong art/quan/, tách nền từ media/, I-876): dùng thay hình thử SVG cùng tên. */
export const UNIT_PNG = ['kien', 'chuot-cong', 'cho', 'meo', 'gau-meo', 'vet', 'chim-se', 'bo-cau', 'ngong', 'soc'];

/** Quân khi đứng trên sa bàn dùng hình mini (art/saban/, chép từ media/ bằng tools/gen-quan-sa-ban.js, D-250).
 *  Chỗ ngoài sa bàn (sảnh, bảng gọi quân, dải sự kiện) vẫn dùng hình lớn. Trùm chưa có hình mini. */
export const BOARD_UNITS = ['kien', 'chuot-cong', 'cho', 'soc', 'meo', 'gau-meo', 'vet', 'chim-se', 'bo-cau', 'ngong'];

/** Bộ nhà, cùng bốn tên file. Bộ đang dùng ('') là doanh trại đồ chơi trong art/nha-trai/ (D-251), vẽ to, tràn sang ô bên cạnh.
 *  Các bộ còn lại để so, vẽ vừa ô: 'cu' đồ trong nhà (art/); 'thu' (I-849) lon sữa, hũ gạo (art/nha-thu/); 'tay' (I-851) ca men, nồi gang (art/nha-tay/). */
export const HOUSE_TRY = ['nha-nho', 'nha-to', 'nha-lon', 'nha-xang'];
export const HOUSE_SETS = ['', 'cu', 'thu', 'tay'] as const;
export type HouseSet = (typeof HOUSE_SETS)[number];
export const HOUSE_SET_NAME: Record<HouseSet, string> = { '': 'doanh trại', cu: 'đồ trong nhà (thùng, nồi cơm)', thu: 'thử (lon sữa, hũ gạo)', tay: 'biệt thự (ca men, nồi gang)' };
/** Cỡ hình bộ doanh trại so với cạnh ô, theo loại nhà: loại to hơn vẽ to hơn (D-249). */
export const HOUSE_SCALE: Record<string, number> = { nho: 1.5, to: 1.65, lon: 1.9, xang: 1.5 };
export const HOUSE_KEY = 'bay-thu-bo-nha'; // bộ nhà người chơi chọn ở Cài đặt của sảnh; không có là bộ đang dùng
export const readHouseSet = (): HouseSet => {
  try { const v = localStorage.getItem(HOUSE_KEY); return v === 'cu' || v === 'thu' || v === 'tay' ? v : ''; } catch { return ''; }
};

/** Phòng của từng màn vùng 1 (doc/art/hinh-anh-vung-1.md phần 2). Mỗi phòng một thư mục art/<phong>/ có đủ năm ô địa hình; bếp dùng art/. */
const ROOM_BY_STAGE: Record<number, string> = {
  2: 'phong-an', 3: 'phong-khach', 4: 'gara', 5: 'gac-mai', 6: 'phong-ngu', 7: 'hanh-lang', 8: 'phong-tam', 9: 'hien-sau', 10: 'goc-vuon',
};
export const ROOMS = Object.values(ROOM_BY_STAGE);

/** Phòng của bản đồ; bản Khó, Siêu khó dùng chung phòng với bản Thường. Không thuộc vùng 1 hoặc màn 1 thì là bếp (null). */
export function roomOf(m: Pick<MapDef, 'region' | 'stage'>): string | null {
  return (m.region ?? 1) === 1 && m.stage ? ROOM_BY_STAGE[m.stage] ?? null : null;
}

/** Ánh sáng của phòng: lớp tối phủ lên nền (dưới quân), và có quầng đèn pin quanh quân mình hay không (I-729). */
export function lightOf(room: string | null): { color: number; alpha: number; torch: boolean } | null {
  if (room === 'phong-ngu') return { color: 0x1a2a5a, alpha: 0.22, torch: false }; // đêm, giữ phòng tới khi trời sáng
  if (room === 'hanh-lang') return { color: 0x0b0d16, alpha: 0.5, torch: true }; // mất điện
  if (room === 'gac-mai') return { color: 0x2a1a0a, alpha: 0.12, torch: false }; // gác mái hơi tối
  return null;
}

/** Tên phòng để hiện cho người chơi (thẻ màn ở sảnh). */
const ROOM_NAME: Record<string, string> = {
  bep: 'Bếp', 'phong-an': 'Phòng ăn', 'phong-khach': 'Phòng khách', gara: 'Gara', 'gac-mai': 'Gác mái',
  'phong-ngu': 'Phòng ngủ', 'hanh-lang': 'Hành lang', 'phong-tam': 'Phòng tắm', 'hien-sau': 'Hiên sau', 'goc-vuon': 'Góc vườn',
};
export const roomName = (m: Pick<MapDef, 'region' | 'stage'>): string => ROOM_NAME[roomOf(m) ?? 'bep'];
