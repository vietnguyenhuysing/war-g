// Định dạng file bản đồ (D-114). Công cụ vẽ bản đồ (editor.html) ghi file này vào game/maps/,
// game đọc file này để dựng trận. Một file là một màn (hoặc một bản riêng của màn, ví dụ bản Khó).
import { AiMode, Boost, BUILDING, BuildingKind, RULES, SIDES, Side, TerrainId, boostEmpty, setBoost, speciesById } from './data';
import { AiKhon, AiTune, MapRules, State, Unit, loadNew, spawn, startTurn } from './rules';

export interface MapDef {
  id: string; // tên file, ví dụ "vung-1-man-4" hoặc "vung-1-man-4-kho"
  name: string; // tên màn
  region: number | null; // vùng
  stage: number | null; // màn
  variant: 'chung' | 'de' | 'thuong' | 'kho' | 'sieu-kho'; // bản đồ dùng cho độ khó nào: chung là bản Thường; kho, sieu-kho là bản đồ riêng của bản Khó, Siêu khó (D-183)
  w: number;
  h: number;
  terrain: string[]; // mỗi hàng một chuỗi, mỗi ký tự một ô (TERRAIN_CHAR)
  buildings: { kind: BuildingKind; x: number; y: number; owner: Side | null }[];
  units: { sp: string; x: number; y: number; ai?: AiMode; from?: number; cargo?: string | string[] }[]; // cargo: máy bay vận chuyển chở sẵn đơn vị loài này, nhiều loài thì ghi mảng (D-144, D-218) // ai: hành vi khi do máy điều khiển, không ghi là tấn công (D-116); from: xuất hiện từ vòng này, không ghi là có từ đầu (D-135)
  startFood: Record<Side, number>; // lương thực có sẵn đầu màn, cộng thêm phần nhận ở lượt 1
  startFuel: Record<Side, number>;
  turnLimit: number; // giới hạn lượt (D-102)
  canBuild: Record<Side, string[]>; // binh chủng gọi được
  aiBuy: boolean; // máy có được gọi thêm quân không (D-116); không ghi thì là có (D-163)
  fog?: boolean; // sương mù (I-669); không ghi thì theo fogDefault (D-125: không có)
  aiLevel?: 1 | 2 | 3; // mức máy (D-187): 1 giới hạn D-130, 2 nấc giữa, 3 hung hăng; không ghi thì theo levelDefault
  aiAggro?: boolean; // cách ghi cũ (D-180), thay bởi aiLevel: true là mức 3, false là mức 1
  capDich?: number; // cấp của quân địch (D-082, D-108): ghi đè cấp theo bản độ khó và vùng (capDichDefault); không ghi thì theo mặc định
  aiTune?: AiTune; // chỉnh tay (D-187): số quân máy gọi mỗi lượt, số con máy được đông hơn người chơi; không ghi thì theo mức máy
  aiKhon?: Partial<AiKhon>; // cách đánh của máy (D-198, D-200): ghi đè từng hành vi; không ghi thì theo khonDefault
  rules?: MapRules; // luật thắng thua riêng của màn (D-146)
  hints?: MapHint[]; // câu nhắc cho người chơi (phe Trong nhà) đầu lượt của vòng ghi sẵn (D-140)
  locked?: string; // bản đồ đã khoá, không cho công cụ vẽ bản đồ lưu đè; ghi lý do (D-160)
  guide?: GuideStep[]; // hướng dẫn dắt tay ở vòng 1 (D-159): lần lượt từng quân đi tới ô chỉ định rồi đánh
  win: string; // điều kiện thắng, ghi bằng lời (core game chỉ chạy "chiếm hết nhà")
  note: string;
}

/** Câu nhắc đầu lượt người chơi ở vòng round (D-140). unless: id loài; người chơi đã có loài này trên bản đồ thì không nhắc (đã làm theo rồi). */
export interface MapHint { round: number; text: string; unless?: string }

/** Câu nhắc cho phe side ở đầu lượt vòng hiện tại, nếu có. Chỉ nhắc phe Trong nhà (phe người chơi khi chơi với máy). */
export function hintOf(m: MapDef, s: State, side: Side): string | null {
  if (side !== 'trong-nha') return null;
  const h = m.hints?.find(x => x.round === s.round && !(x.unless && s.units.some(u => u.side === side && u.sp === x.unless)));
  return h ? h.text : null;
}

/** Một bước dắt tay (D-159): quân của người chơi đứng ở from đi tới ô to, rồi đánh quân địch đứng sát. */
export interface GuideStep { from: { x: number; y: number }; to: { x: number; y: number } }

/**
 * Bước dắt tay đang tới, tính lại từ thế cờ nên lưu ván, mở lại vẫn đúng (D-159). Chỉ có ở vòng 1, lượt phe Trong nhà.
 * Bước i xong khi đã có quân mình đứng ở ô to và đã hành động. moved: quân đã tới ô to, đang chờ đánh.
 * Thế cờ lệch kịch bản (không thấy quân ở from) thì thôi dắt tay, để người chơi không bị kẹt.
 */
export function guideNow(m: MapDef, s: State): { i: number; step: GuideStep; unit: Unit; moved: boolean } | null {
  if (!m.guide?.length || s.winner || s.round !== 1 || s.side !== 'trong-nha') return null;
  const mine = (x: number, y: number) => s.units.find(u => u.side === 'trong-nha' && u.x === x && u.y === y);
  for (let i = 0; i < m.guide.length; i++) {
    const step = m.guide[i];
    const at = mine(step.to.x, step.to.y);
    if (at?.done) continue;
    if (at) return { i, step, unit: at, moved: true };
    const u = mine(step.from.x, step.from.y);
    return u && !u.done ? { i, step, unit: u, moved: false } : null;
  }
  return null;
}

/**
 * Bảng luật của màn có luật riêng (D-168): cách thắng, cách thua. Không báo trước địch tới thêm, để quân địch xuất hiện bất ngờ (D-192). Màn không có luật riêng,
 * hoặc màn dắt tay (đã có bàn tay chỉ), thì null. Toạ độ ghi từ 1 như dòng thông tin trong game.
 */
export function rulesBrief(m: MapDef, s: State): { title: string; win: string[]; lose: string[] } | null {
  const r = m.rules;
  const khongBao = ['buildFrom', 'enemyBuildFrom', 'bossHeal']; // luật không đổi cách thắng thua thì không bật bảng luật (D-229)
  const main = s.mainAt?.['trong-nha'] && s.mainAt['ngoai-vuon'] ? s.mainAt : null; // nhà chính (D-248)
  if (m.guide?.length || (!main && (!r || !Object.keys(r).some(k => !khongBao.includes(k))))) return null;
  const win: string[] = [], lose: string[] = [];
  const at = (p: { x: number; y: number }) => { const b = s.buildings.find(x => x.x === p.x && x.y === p.y); return `${b ? BUILDING[b.kind].name.toLowerCase() : 'nhà'} ở ô (${p.x + 1}, ${p.y + 1})`; };
  if (main) win.push(`Chiếm được nhà chính 👑 của địch (ô ${main['ngoai-vuon']!.x + 1}, ${main['ngoai-vuon']!.y + 1}): thắng ngay.`);
  if (r?.surviveRounds) win.push(r.holdAt ? `Giữ được ${at(r.holdAt)} tới hết vòng ${r.surviveRounds}.` : `Giữ được ít nhất một nhà lớn tới hết vòng ${r.surviveRounds}.`);
  if (r?.winAt) win.push(`Chiếm được ${at(r.winAt)}: thắng ngay.`);
  if (r?.killAll) win.push('Hạ hết quân địch.');
  win.push(win.length ? 'Hoặc chiếm hết nhà trên bản đồ.' : 'Chiếm hết nhà trên bản đồ.');
  // địch không có và không chiếm được nhà gọi quân nào: hạ hết quân địch là thắng (luật D-182), ghi rõ cho người chơi (D-208)
  if (!r?.killAll && !s.buildings.some(b => BUILDING[b.kind].build && b.owner !== 'trong-nha')) win.push('Hoặc hạ hết quân địch: địch không có nhà gọi quân.');
  if (main) lose.push(`Mất nhà chính 👑 của mình (ô ${main['trong-nha']!.x + 1}, ${main['trong-nha']!.y + 1}).`); // D-248
  if (r?.holdAt) lose.push(`Mất ${at(r.holdAt)}.`); // D-170
  else if (r?.loseIfLostLon) lose.push('Mất hết nhà lớn của mình.');
  if (r?.timeoutLoser === 'trong-nha') lose.push(`Hết ${m.turnLimit} lượt mà chưa thắng.`);
  const t = tierLabel(m);
  return { title: (m.stage ? `Màn ${m.stage}${t ? ` (${t})` : ''}: ${m.name}` : m.name), win, lose };
}

export const TERRAIN_CHAR: Record<TerrainId, string> = { san: '.', tham: 't', gam: 'g', dodac: '#', nuoc: '~' };
export const CHAR_TERRAIN: Record<string, TerrainId> = Object.fromEntries(Object.entries(TERRAIN_CHAR).map(([k, v]) => [v, k as TerrainId]));
export const ALL_KINDS = ['Bộ binh', 'Xe jeep', 'Xe tăng', 'Trực thăng', 'Máy bay vận chuyển'];

export function emptyMap(w: number, h: number): MapDef {
  return {
    id: 'ban-do-moi', name: 'Bản đồ mới', region: null, stage: null, variant: 'chung', w, h,
    terrain: Array.from({ length: h }, () => '.'.repeat(w)), buildings: [], units: [],
    startFood: { 'trong-nha': 0, 'ngoai-vuon': 0 }, startFuel: { 'trong-nha': 0, 'ngoai-vuon': 0 },
    turnLimit: 99, canBuild: { 'trong-nha': [...ALL_KINDS], 'ngoai-vuon': [...ALL_KINDS] },
    aiBuy: true, win: 'Chiếm hết nhà', note: '',
  };
}

/** Màn này mặc định có sương mù không (D-125): không; sương mù chỉ có ở màn đặc biệt hoặc bản khó, bật từng màn trong công cụ vẽ bản đồ. */
export const fogDefault = (_m: Pick<MapDef, 'region' | 'stage'>): boolean => RULES.suongMuMacDinh;
/** Mức máy mặc định (D-187, thay D-180, D-185): mức 3 (hung hăng) từ màn 6 vùng 1, mọi màn vùng sau và mọi bản Siêu khó; còn lại mức 1 (giới hạn D-130) để người chơi kịp học gọi quân. */
export const AGGRO_FROM_STAGE = 6;
export const levelDefault = (m: Pick<MapDef, 'region' | 'stage'> & { variant?: MapDef['variant'] }): 1 | 2 | 3 =>
  m.variant === 'sieu-kho' || (m.region ?? 1) > 1 || (m.stage ?? 0) >= AGGRO_FROM_STAGE ? 3 : 1;
/** Tên các mức máy để hiện trong công cụ vẽ. */
export const LEVEL_NAME: Record<1 | 2 | 3, string> = {
  1: 'Mức 1, hiền: ưu tiên quân rẻ',
  2: 'Mức 2, vừa: quân rẻ quân mạnh lẫn lộn',
  3: 'Mức 3, hung hăng: gọi quân mạnh nhất',
  // máy gọi liên tục, chỉ dừng khi đông hơn người chơi đủ số con theo bản độ khó (ARMY_LEAD, D-230, D-231); mức máy chỉ còn quyết chọn quân nào
};
/** Tên bản độ khó của bản đồ để ghi cạnh tên màn (D-183): bản Thường thì rỗng. */
export const tierLabel = (m: Pick<MapDef, 'variant'>): string => (m.variant === 'kho' ? 'Khó' : m.variant === 'sieu-kho' ? 'Siêu khó' : '');
export const levelOf = (m: MapDef): 1 | 2 | 3 => m.aiLevel ?? (m.aiAggro === undefined ? levelDefault(m) : m.aiAggro ? 3 : 1);
/**
 * Cách đánh mặc định (D-198, D-200): bản Thường từ màn 4 cận thị (màn 1 đến 3 giữ nguyên, có dắt tay và bài thử riêng);
 * bản Khó dồn đòn; bản Siêu khó dồn đòn, nhử, đoán nước, bao vây, đổi quân. Rút về tắt ở mọi bản.
 */
export const khonDefault = (m: Pick<MapDef, 'variant' | 'stage'>): AiKhon => {
  const kho = m.variant === 'kho' || m.variant === 'sieu-kho', sk = m.variant === 'sieu-kho';
  return { donDon: kho, rutVe: false, nhu: sk, canThi: !kho && (m.stage ?? 0) > 3, doanNuoc: sk, baoVay: sk, doiQuan: sk };
};
/** Máy khôn của bản đồ: từng hành vi theo file nếu file ghi, không thì theo mặc định. */
export const khonOf = (m: MapDef): AiKhon => ({ ...khonDefault(m), ...m.aiKhon });
/** Tên các hành vi máy khôn để hiện trong công cụ vẽ. */
export const KHON_NAME: Record<keyof AiKhon, string> = {
  donDon: 'Dồn đòn: nhiều quân cùng đánh để hạ gọn một quân',
  nhu: 'Nhử: quân rẻ đứng làm mồi chỗ có quân mình canh sẵn',
  doanNuoc: 'Đoán nước: chỉ sợ những đòn người chơi thật sự sẽ đánh vào quân này ở lượt sau',
  baoVay: 'Bao vây: đứng chặn quanh quân người chơi đang yếu hoặc đang chiếm nhà, không cho thoát',
  doiQuan: 'Đổi quân: chịu bị đánh trả nặng để hạ chắc một quân đắt hoặc quân đang chiếm nhà',
  rutVe: 'Rút về: quân sắp chết đang bị doạ thì về nhà hồi máu',
  canThi: 'Cận thị: ít tính rủi ro chỗ đứng, thỉnh thoảng đi nước dở cho người chơi phạt',
};
/** Sương mù của bản đồ: theo file nếu file ghi, không thì theo mặc định của màn. */
export const fogOf = (m: MapDef): boolean => m.fog ?? fogDefault(m);

/** Máy đông quân hơn người chơi tối đa bao nhiêu con theo bản độ khó (D-230): Thường 2, Khó 4, Siêu khó 6. Thay cho số của mức máy (D-130, D-187); số quân gọi mỗi lượt vẫn theo mức máy. */
export const ARMY_LEAD: Record<MapDef['variant'], number> = { de: 2, chung: 2, thuong: 2, kho: 4, 'sieu-kho': 6 };
/**
 * Cấp quân địch theo vùng (D-108; D-183 đổi tên bản): [Thường, Khó, Siêu khó]. Từ D-183 ba bản là Thường, Khó, Siêu khó (bỏ Dễ), nên ba cột lấy theo thứ tự
 * Dễ, Thường, Khó của D-108. Mỗi cấp trên 1 cộng RULES.capDichPhan máu và Công. Vùng 1: 1, 3, 5 (0%, +6%, +12%). Số chỉnh được (D-032).
 */
export const CAP_DICH: Record<number, [number, number, number]> = {
  1: [1, 3, 5], 2: [1, 3, 5], 3: [1, 3, 5], 4: [1, 3, 5], 5: [2, 4, 6], 6: [2, 4, 6], 7: [3, 5, 7], 8: [3, 5, 8], 9: [3, 5, 8], 10: [4, 6, 9],
  11: [4, 7, 9], 12: [4, 7, 11], 13: [4, 7, 11], 14: [4, 8, 12], 15: [4, 8, 12], 16: [6, 10, 13], 17: [6, 10, 13], 18: [6, 10, 13], 19: [6, 11, 13], 20: [6, 11, 13],
};
/** Cấp quân địch của bản đồ: bản đồ ghi riêng thì theo bản đồ; màn làm quen (màn 1 đến 3 vùng 1, không có độ khó) và bản đồ chưa gán màn là cấp 1. */
export function capDichOf(m: Pick<MapDef, 'region' | 'stage' | 'variant' | 'capDich'>): number {
  if (m.capDich !== undefined) return Math.max(1, Math.round(m.capDich));
  if (!m.stage || m.stage <= 3) return 1; // màn làm quen: một độ khó, địch số gốc (D-095)
  const row = CAP_DICH[m.region ?? 1] ?? CAP_DICH[20];
  return row[m.variant === 'kho' ? 1 : m.variant === 'sieu-kho' ? 2 : 0];
}

/** Bộ số gọi quân của bản đồ: giới hạn đông hơn theo bản độ khó, bản đồ ghi riêng trong chỉnh tay thì theo bản đồ. */
export const tuneOf = (m: MapDef): AiTune => ({ armyLead: ARMY_LEAD[m.variant] ?? 2, ...m.aiTune });

/** Dựng ván từ bản đồ. boost là phần cộng của cấp chỉ huy cho phe Trong nhà (D-234); bỏ trống là số gốc (bài thử, giả lập, công cụ vẽ). */
export function stateFromMap(m: MapDef, boost?: Boost | null, skills: string[] = []): State {
  const capDich = capDichOf(m);
  setBoost(boost, skills, capDich); // luôn đặt lại, để ván trước còn nâng thì không rò sang ván này
  const s: State = {
    w: m.w, h: m.h, terrain: [], buildings: [], units: [],
    side: SIDES[0], round: 1, food: { ...m.startFood }, fuel: { ...m.startFuel },
    nextUid: 1, winner: null, log: [], turnLimit: m.turnLimit, canBuild: m.canBuild, aiBuy: m.aiBuy ?? true, aiLevel: levelOf(m), aiTune: tuneOf(m), ...(Object.values(khonOf(m)).some(Boolean) ? { aiKhon: khonOf(m) } : {}), fog: fogOf(m), name: m.name, ...(m.rules ? { rules: { ...m.rules } } : {}),
    ...(boost && !boostEmpty(boost) ? { boost } : {}),
    ...(capDich > 1 ? { capDich } : {}), // cấp quân địch (D-082): ván lưu giữ nguyên số cũ
    ...(skills.length ? { skills: [...skills], skillUsed: [], region: m.region ?? 1 } : {}), // kỹ năng mang vào trận (D-235)
  };
  if (s.boost) { s.food['trong-nha'] += s.boost.food0; s.fuel['trong-nha'] += s.boost.fuel0; }
  for (let y = 0; y < m.h; y++) {
    const row = m.terrain[y] ?? '';
    s.terrain[y] = [];
    for (let x = 0; x < m.w; x++) s.terrain[y][x] = CHAR_TERRAIN[row[x]] ?? 'san';
  }
  for (const b of m.buildings) s.buildings.push({ ...b, hp: BUILDING[b.kind].hp, capBy: null });
  const main = mainOf(m);
  if (main) s.mainAt = main;
  for (const u of m.units) {
    const side = u.sp && spSide(u.sp);
    if (!side) continue;
    if (u.from && u.from > 1) (s.reserve ??= []).push({ sp: u.sp, side, x: u.x, y: u.y, ai: u.ai, from: u.from, ...(u.cargo ? { cargo: u.cargo } : {}) });
    else { const n = spawn(s, u.sp, side, u.x, u.y, u.ai); for (const id of [u.cargo ?? []].flat()) loadNew(s, n, id); }
  }
  startTurn(s); // lượt 1 nhận phần của lượt đó (D-073)
  return s;
}

/**
 * Nhà chính của mỗi phe (D-248): nhà lớn phe đó có lúc vào màn. Chỉ áp khi mỗi phe có đúng một nhà lớn,
 * và màn không có luật thắng thua riêng (màn 1 hạ hết quân, màn 6 giữ nhà, màn 7 câu đố, màn 10 ổ trùm).
 */
export function mainOf(m: MapDef): Partial<Record<Side, { x: number; y: number }>> | null {
  const r = m.rules;
  if (r && (r.killAll || r.holdAt || r.surviveRounds || r.loseIfLostLon || r.timeoutLoser || r.winAt)) return null;
  const out: Partial<Record<Side, { x: number; y: number }>> = {};
  for (const sd of SIDES) {
    const lon = m.buildings.filter(b => b.kind === 'lon' && b.owner === sd);
    if (lon.length !== 1) return null;
    out[sd] = { x: lon[0].x, y: lon[0].y };
  }
  return out;
}

const spSide = (id: string): Side | null => { try { return speciesById(id).side; } catch { return null; } };
