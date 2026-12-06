// Ván lưu trong máy (I-642, D-134): mỗi màn một chỗ lưu riêng. Dùng chung cho cảnh trận và sảnh (sảnh cần biết màn nào đang có ván dở).
import type { MapDef } from '../core/mapdef';
import type { State } from '../core/rules';

export const SAVE_KEY = 'bay-thu-van-dang-choi'; // bản cũ lưu chung một chỗ; bản mới thêm ":<id màn>"
export const SAVE_VERSION = 2; // tăng số này khi đổi dạng dữ liệu của trận, để ván lưu cũ không làm game hỏng

/** Dấu vân tay của bản đồ: sửa bản đồ (công cụ vẽ bản đồ) thì ván lưu cũ không còn đúng nữa và bị bỏ qua. */
export function mapSig(m: MapDef) {
  const j = JSON.stringify(m);
  let h = 5381;
  for (let i = 0; i < j.length; i++) h = ((h << 5) + h + j.charCodeAt(i)) | 0;
  return `${m.id}:${h}`;
}

export const saveKeyOf = (m: MapDef) => `${SAVE_KEY}:${m.id}`;

/** Ván dở của màn m (chưa ai thắng, đúng bản đồ hiện tại), không có thì null. */
export function peekSave(m: MapDef): State | null {
  try {
    const v = JSON.parse(localStorage.getItem(saveKeyOf(m)) ?? localStorage.getItem(SAVE_KEY) ?? 'null'); // bản cũ lưu chung một chỗ: dấu vân tay (sig) bảo đảm đúng màn
    const st = v && v.v === SAVE_VERSION && v.sig === mapSig(m) && v.state && !v.state.winner ? (v.state as State) : null;
    for (const u of st?.units ?? []) if (u.cargo && !Array.isArray(u.cargo)) u.cargo = [u.cargo]; // ván lưu trước D-218: máy bay chở đúng một đơn vị
    return st;
  } catch { return null; }
}
