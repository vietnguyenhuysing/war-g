// Bản đồ có sẵn trong game. Bản đồ vẽ bằng công cụ (editor.html) nằm ở game/maps/*.json (D-114).
// Các màn chơi được của vùng 1 (doc/vung-1.md): màn 1, 2, 3 (D-134), màn 4 bản Dễ (D-096, D-112, D-113), màn 5 đến 10 (D-145).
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
import { MapDef, stateFromMap } from './mapdef';
import { State } from './rules';

/** Màn mẫu của công cụ vẽ bản đồ và bài thử: màn 4 vùng 1. */
export const DEFAULT_MAP = man4 as MapDef;
/** Các màn người chơi chọn được ở menu ⋯, theo thứ tự (D-134). */
export const STAGES: MapDef[] = [man1, man2, man3, man4, man5, man6, man7, man8, man9, man10] as MapDef[];
export const newGame = (m: MapDef = DEFAULT_MAP): State => stateFromMap(m);

const STAGE_KEY = 'bay-thu-man-dang-chon'; // id màn chọn gần nhất ở menu ⋯
/** Màn mở khi vào game: màn chọn lần trước, chưa chọn bao giờ thì màn 1. */
export function lastStage(): MapDef {
  try { const id = localStorage.getItem(STAGE_KEY); const m = STAGES.find(x => x.id === id); if (m) return m; } catch { /* không đọc được thì màn 1 */ }
  return STAGES[0];
}
export function rememberStage(m: MapDef) { try { localStorage.setItem(STAGE_KEY, m.id); } catch { /* bỏ qua */ } }
/** Màn kế tiếp trong danh sách, hết thì null. */
export const nextStage = (m: MapDef | undefined): MapDef | null => { const i = STAGES.findIndex(x => x.id === m?.id); return i >= 0 && i + 1 < STAGES.length ? STAGES[i + 1] : null; };
