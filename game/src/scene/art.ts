// Hình thử (doc/art/hinh-anh-vung-1.md): file SVG trong game/public/art/.
// Tên file theo mã địa hình, mã nhà (nha-<kind>) và mã loài. Hoạ sĩ thay hình thì chỉ cần thay file cùng tên.
// Thiếu hình nào thì chỗ đó vẽ như cũ (ô màu, emoji).
import type { MapDef } from '../core/mapdef';

export const TERRAIN_ART = ['san', 'tham', 'gam', 'dodac', 'nuoc'];
/** Phòng có bộ ô tự nối (D-255, chép từ media/ bằng tools/gen-o-dia-hinh.js): bốn loại này vẽ liền thành mảng với ô kề cùng loại. */
export const CONNECT = ['nuoc', 'tham', 'dodac', 'gam'];
/** Tên các lớp hình của ô (x, y), vẽ từ dưới lên: sàn, hình nối theo mặt nạ (trên 1, phải 2, dưới 4, trái 8), rồi miếng góc trong của nước. */
export function autoTiles(terrain: readonly (readonly string[])[], x: number, y: number): string[] {
  const t = terrain[y][x];
  if (!CONNECT.includes(t)) return [t];
  const same = (dx: number, dy: number) => terrain[y + dy]?.[x + dx] === t;
  const n = same(0, -1), e = same(1, 0), s = same(0, 1), w = same(-1, 0);
  const mask = (n ? 1 : 0) | (e ? 2 : 0) | (s ? 4 : 0) | (w ? 8 : 0);
  const out = ['san', mask ? `${t}-${mask}` : t];
  if (t === 'nuoc') { // hai cạnh kề đều là nước mà ô chéo giữa chúng không phải: bờ lồi vào ở góc đó
    if (n && w && !same(-1, -1)) out.push('nuoc-goc-tl');
    if (n && e && !same(1, -1)) out.push('nuoc-goc-tr');
    if (s && e && !same(1, 1)) out.push('nuoc-goc-br');
    if (s && w && !same(-1, 1)) out.push('nuoc-goc-bl');
  }
  return out;
}

/** Bồn tắm (D-258, chỉ phòng tắm; mảnh vẽ bằng tools/gen-bon-tam.js). Dải nước ngang cao đúng 2 ô là lòng bồn; thảm ở hàng ngay trên và ngay dưới
 *  là thành bồn đứng được; thảm bắc ngang dải nước là cầu ván, đầu cầu gác lên hai thành. Hai đầu bồn luôn là nước, nên thảm sát tường vẫn là thảm.
 *  Trả về phần của bồn và các lớp hình của ô (x, y), hoặc null nếu ô không thuộc bồn. */
export function tubTile(terrain: readonly (readonly string[])[], x: number, y: number): { part: 'nuoc' | 'thanh' | 'cau'; files: string[] } | null {
  for (const top of [y, y - 1, y + 1, y - 2]) { // y là hàng nước trên, hàng nước dưới, thành trên hay thành dưới
    const a = terrain[top], b = terrain[top + 1];
    if (!a || !b) continue;
    const in2 = (i: number) => a[i] === b[i] && (a[i] === 'nuoc' || a[i] === 'tham');
    if (!in2(x)) continue;
    let l = x, r = x;
    while (in2(l - 1)) l--;
    while (in2(r + 1)) r++;
    while (l <= r && a[l] !== 'nuoc') l++;
    while (r >= l && a[r] !== 'nuoc') r--;
    if (x < l || x > r || r - l < 2) continue;
    const dry = (row: number) => a.slice(l, r + 1).every((_, i) => terrain[row]?.[l + i] !== 'nuoc');
    if (!dry(top - 1) || !dry(top + 2)) continue; // nước cao hơn 2 ô thì không phải bồn
    const cross = a[x] === 'tham';
    if (y === top || y === top + 1) {
      const files = ['san', y === top ? 'bon-nuoc-t' : 'bon-nuoc-b'];
      if (cross) return { part: 'cau', files: [...files, 'bon-cau-giua'] };
      if (x === l && l > 0) files.push('bon-dau-trai'); // bồn dừng giữa sàn thì có thành đầu bồn; chạm khung gỗ thì không
      if (x === r && r < a.length - 1) files.push('bon-dau-phai');
      if (x === l) files.push('bon-bot');
      if (x === r && y === top) files.push('bon-voi');
      if (x > l && (y === top ? x === l + 1 || x === r - 2 : x === l + 2)) files.push('bon-vit'); // vịt không nằm đè lên đám bọt đầu bồn
      return { part: 'nuoc', files };
    }
    if (terrain[y][x] !== 'tham') return null;
    const half = y < top ? 't' : 'b';
    const isRim = (i: number) => i >= l && i <= r && terrain[y][i] === 'tham';
    const left = x > 0 && !isRim(x - 1), right = x < a.length - 1 && !isRim(x + 1);
    const files = ['san', `bon-thanh-${half}${left && right ? '-hai' : left ? '-trai' : right ? '-phai' : ''}`];
    if (cross) return { part: 'cau', files: [...files, `bon-cau-${half}`] };
    if (half === 't' && x === l) files.push('bon-xa-phong');
    return { part: 'thanh', files };
  }
  return null;
}
/** Màu sàn trong trận của từng phòng (D-263): mỗi ô một mảng màu, ô so le đậm hơn chút, để đếm được ô như game gốc.
 *  tools/gen-o-dia-hinh.js đọc bảng này để tô nền các ô thảm, nước, đồ đạc cùng màu. */
export const FLOOR_COLOR: Record<string, number> = {
  bep: 0xe8dec9, 'phong-an': 0xdde7d4, 'phong-khach': 0xdaaf6d, 'phong-ngu': 0xead1ab, 'hanh-lang': 0xd8d2c5,
  'gac-mai': 0xad8357, gara: 0xc6cacc, 'phong-tam': 0xcfe4e2, 'hien-sau': 0xd08660, 'goc-vuon': 0x9ccf59,
};
export const floorColor = (room: string | null) => FLOOR_COLOR[room ?? 'bep'] ?? FLOOR_COLOR.bep;
export const CHECKER = { color: 0x1f3a44, alpha: 0.07 }; // phủ lên ô so le
export const GRID_LINE = { color: 0xffffff, alpha: 0.55 }; // đường kẻ giữa các ô

/** Tên các lớp hình của ô trong một phòng, vẽ từ dưới lên: mảnh bồn tắm nếu có, không thì ô tự nối. */
export function roomTiles(room: string, terrain: readonly (readonly string[])[], x: number, y: number): string[] {
  const tub = room === 'phong-tam' ? tubTile(terrain, x, y) : null;
  return tub ? tub.files : autoTiles(terrain, x, y);
}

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
export const SABAN_SHEET = { size: 160, frames: 32, fps: 10 }; // dải khung cử động art/saban/<loài>.webp (D-261), khớp tools/gen-quan-sa-ban.js
export const BOARD_UNITS = ['kien', 'chuot-cong', 'cho', 'soc', 'meo', 'gau-meo', 'vet', 'chim-se', 'bo-cau', 'ngong'];

/** Bộ nhà, cùng bốn tên file. Bộ đang dùng ('') là doanh trại đồ chơi trong art/nha-trai/ (D-251), vẽ to, tràn sang ô bên cạnh.
 *  Các bộ còn lại để so, vẽ vừa ô: 'cu' đồ trong nhà (art/); 'thu' (I-849) lon sữa, hũ gạo (art/nha-thu/); 'tay' (I-851) ca men, nồi gang (art/nha-tay/). */
export const HOUSE_TRY = ['nha-nho', 'nha-to', 'nha-lon', 'nha-xang'];
export const HOUSE_SETS = ['', 'trai', 'cu', 'thu', 'tay'] as const;
export type HouseSet = (typeof HOUSE_SETS)[number];
export const HOUSE_SET_NAME: Record<HouseSet, string> = { '': 'lính ba phe', trai: 'doanh trại', cu: 'đồ trong nhà (thùng, nồi cơm)', thu: 'thử (lon sữa, hũ gạo)', tay: 'biệt thự (ca men, nồi gang)' };
/** Cỡ hình hai bộ nhà vẽ to (lính ba phe, doanh trại) so với cạnh ô, theo loại nhà: loại to hơn vẽ to hơn (D-249). */
export const HOUSE_SCALE: Record<string, number> = { nho: 1.14, to: 1.25, lon: 1.44, xang: 1.14 }; // gần gọn trong một ô (D-263)
export const HOUSE_KEY = 'bay-thu-bo-nha'; // bộ nhà người chơi chọn ở Cài đặt của sảnh; không có là bộ đang dùng
export const readHouseSet = (): HouseSet => {
  try { const v = localStorage.getItem(HOUSE_KEY); return v === 'trai' || v === 'cu' || v === 'thu' || v === 'tay' ? v : ''; } catch { return ''; }
};

export const bigHouses = (set: HouseSet) => set === '' || set === 'trai'; // vẽ theo HOUSE_SCALE; các bộ còn lại vừa một ô

/** Khoá hình của một nhà trong bộ đang chọn. Bộ lính ba phe (D-265) mỗi chủ một hình: chủ nhà đọc ngay trên hình. */
export const houseKey = (set: HouseSet, kind: string, owner: string | null | undefined) =>
  set === '' ? `art-phe-${owner ?? 'vo-chu'}-nha-${kind}` : set === 'cu' ? `art-nha-${kind}` : `art-${set}-nha-${kind}`;

/** Các file hình phải nạp cho một bộ nhà (đường dẫn tính từ art/). Bộ 'cu' đã nằm trong ART_FILES. */
export function houseFiles(set: HouseSet): { key: string; file: string; ext: 'svg' | 'png' }[] {
  if (set === 'cu') return [];
  if (set === '') return ['trong-nha', 'ngoai-vuon', 'vo-chu'].flatMap(o => HOUSE_TRY.map(f => ({ key: `art-phe-${o}-${f}`, file: `nha-phe/${o}/${f}`, ext: 'svg' as const })));
  return HOUSE_TRY.map(f => ({ key: `art-${set}-${f}`, file: `nha-${set}/${f}`, ext: set === 'trai' ? 'png' as const : 'svg' as const }));
}

/** Phòng của từng màn vùng 1 (doc/art/hinh-anh-vung-1.md phần 2). Mỗi phòng một thư mục art/<phong>/ có bộ ô tự nối (autoTiles); bếp chỉ có năm ô rời ở art/. */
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
