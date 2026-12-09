// Công cụ vẽ bản đồ (D-114). Chạy cùng máy chủ dev của game: npm run dev --prefix game, mở /editor.html.
// Lưu thẳng vào game/maps/<id>.json; game chơi thử bằng /?map=<id>.
import { AI_MODES, AI_MODE_NAME, AiMode, BUILDING, BuildingKind, SPECIES, SIDE_NAME, SIDES, Side, Species, TERRAIN, TerrainId, other, speciesById } from '../core/data';
import { levelConfig } from '../core/ai';
import { ALL_KINDS, CHAR_TERRAIN, MapDef, capDichOf, TERRAIN_CHAR, LEVEL_NAME, ARMY_LEAD, emptyMap, levelDefault, levelOf, fogDefault, fogOf, khonDefault, khonOf, KHON_NAME } from '../core/mapdef';
import { SIZE_GROUPS } from './sizes';
import type { AiKhon } from '../core/rules';
import { DEFAULT_MAP } from '../core/maps';

// ---------- trạng thái ----------
type Brush =
  | { k: 'terrain'; t: TerrainId }
  | { k: 'building'; kind: BuildingKind }
  | { k: 'unit'; sp: string }
  | { k: 'erase' };
type Sym = 'none' | 'xoay' | 'doc' | 'ngang';

const DRAFT = 've-ban-do-nhap';
// Chưa có bản vẽ dở thì mở màn 4 vùng 1 làm mẫu
const hadDraft = !!loadDraft();
let map: MapDef = loadDraft() ?? (JSON.parse(JSON.stringify(DEFAULT_MAP)) as MapDef);
let brush: Brush = { k: 'terrain', t: 'san' };
let owner: Side | null = null; // chủ của công trình sắp đặt
let fromRound = 1; // quân đặt tiếp theo vào trận từ vòng này (D-135); 1 là có từ đầu
let aiMode: AiMode = 'tan-cong'; // hành vi (khi do máy điều khiển) của quân sắp đặt (D-116, I-623)
const AI_MODE_HINT: Record<AiMode, string> = {
  'tan-cong': 'Máy đi tìm địch để đánh và nhà để chiếm.',
  'giu-cho': 'Ở quanh ô đặt (tối đa 3 ô), chỉ đánh kẻ vào tầm, rồi quay về chỗ. Như gấu mèo giữ nhà to ở màn 4.',
  'dung-yen': 'Không rời ô, chỉ đánh kẻ đứng sát bên. Như trùm (D-066).',
};
const AI_MODE_ICON: Partial<Record<AiMode, string>> = { 'giu-cho': '🛡', 'dung-yen': '⛔' };
let tool: 'pen' | 'fill' = 'pen';
let sym: Sym = 'none';
let T = 40; // cỡ ô (px)
const undoStack: string[] = [];
const redoStack: string[] = [];

const $ = <E extends HTMLElement>(id: string) => document.getElementById(id) as E;
const cv = $<HTMLCanvasElement>('cv');
const ctx = cv.getContext('2d')!;

const COLOR: Record<Side, string> = { 'trong-nha': '#3d7be0', 'ngoai-vuon': '#4f9d47' };
const TINT: Record<Side, string> = { 'trong-nha': '#b9d1f5', 'ngoai-vuon': '#bfe3b9' };
const TERRAIN_COLOR: Record<TerrainId, string> = { san: '#e8e0cc', tham: '#d59a8f', gam: '#8b7b66', dodac: '#6d5338', nuoc: '#86bfe0' };
const TERRAIN_ICON: Partial<Record<TerrainId, string>> = { gam: '📦', nuoc: '💧' };

/** Bản đồ không ghi aiBuy: coi là cho máy gọi thêm quân, như game đọc file (D-163). */
function normalize(m: MapDef): MapDef { m.aiBuy = m.aiBuy ?? true; return m; } // khai báo hàm (không phải const) để đọc được bản nháp ở đầu file
function loadDraft(): MapDef | null {
  try { const s = localStorage.getItem(DRAFT); return s ? normalize(JSON.parse(s) as MapDef) : null; } catch { return null; }
}
function saveDraft() { try { localStorage.setItem(DRAFT, JSON.stringify(map)); } catch { /* bỏ qua */ } }
/**
 * Bản gốc (D-171): bản đồ đúng như file trong game/maps lúc mở hoặc lưu lần cuối. So với file hiện tại để biết file đã bị sửa
 * ở chỗ khác (Claude sửa, tab khác lưu) trong lúc mình vẽ, tránh bản nháp cũ lưu đè mất thay đổi đó.
 */
const BASE = 've-ban-do-goc';
function setBase(m: MapDef) { try { localStorage.setItem(BASE, JSON.stringify({ id: m.id, json: JSON.stringify(m) })); } catch { /* bỏ qua */ } }
function baseOf(id: string): string | null {
  try { const b = JSON.parse(localStorage.getItem(BASE) ?? 'null') as { id: string; json: string } | null; return b && b.id === id ? b.json : null; } catch { return null; }
}
/** File của bản đồ id trong game/maps, dạng chuỗi để so; chưa có file thì null. */
async function diskJson(id: string): Promise<{ json: string; m: MapDef } | null> {
  try { const r = await fetch('/api/maps/' + id); if (!r.ok) return null; const m = normalize(await r.json()); return { json: JSON.stringify(m), m }; } catch { return null; }
}
function msg(text: string, cls = '') { const m = $('sMsg'); m.textContent = text; m.className = cls; }

// ---------- sửa bản đồ ----------
const snapshot = () => JSON.stringify(map);
function pushUndo() { undoStack.push(snapshot()); if (undoStack.length > 200) undoStack.shift(); redoStack.length = 0; }
function undo() { const s = undoStack.pop(); if (!s) return; redoStack.push(snapshot()); map = JSON.parse(s); changed(); }
function redo() { const s = redoStack.pop(); if (!s) return; undoStack.push(snapshot()); map = JSON.parse(s); changed(); }

const setTerrain = (x: number, y: number, t: TerrainId) => {
  const row = map.terrain[y];
  map.terrain[y] = row.slice(0, x) + TERRAIN_CHAR[t] + row.slice(x + 1);
};
const terrainAt = (x: number, y: number): TerrainId => CHAR_TERRAIN[map.terrain[y][x]] ?? 'san';
const unitAt = (x: number, y: number) => map.units.find(u => u.x === x && u.y === y);
const buildingAt = (x: number, y: number) => map.buildings.find(b => b.x === x && b.y === y);

/** Loài cùng binh chủng ở phe bên kia (kiến ↔ chuột, ...), dùng khi vẽ đối xứng. */
const counterpart = (id: string) => {
  const S = speciesById(id);
  return SPECIES.find(x => x.kind === S.kind && x.side !== S.side)?.id ?? id;
};

function paintOne(x: number, y: number, mirrored: boolean) {
  if (brush.k === 'terrain') setTerrain(x, y, brush.t);
  else if (brush.k === 'building') {
    map.buildings = map.buildings.filter(b => !(b.x === x && b.y === y));
    const o = mirrored && owner ? other(owner) : owner;
    map.buildings.push({ kind: brush.kind, x, y, owner: o });
  } else if (brush.k === 'unit') {
    map.units = map.units.filter(u => !(u.x === x && u.y === y));
    map.units.push({ sp: mirrored ? counterpart(brush.sp) : brush.sp, x, y, ...(aiMode !== 'tan-cong' ? { ai: aiMode } : {}), ...(fromRound > 1 ? { from: fromRound } : {}) });
  } else {
    if (unitAt(x, y)) map.units = map.units.filter(u => !(u.x === x && u.y === y));
    else if (buildingAt(x, y)) map.buildings = map.buildings.filter(b => !(b.x === x && b.y === y));
    else setTerrain(x, y, 'san');
  }
}

function mirror(x: number, y: number): [number, number] | null {
  if (sym === 'xoay') return [map.w - 1 - x, map.h - 1 - y];
  if (sym === 'doc') return [x, map.h - 1 - y];
  if (sym === 'ngang') return [map.w - 1 - x, y];
  return null;
}

function paint(x: number, y: number) {
  paintOne(x, y, false);
  const m = mirror(x, y);
  if (m && (m[0] !== x || m[1] !== y)) paintOne(m[0], m[1], true);
}

function fill(x: number, y: number) {
  if (brush.k !== 'terrain') return paint(x, y);
  const from = terrainAt(x, y);
  if (from === brush.t) return;
  const q: [number, number][] = [[x, y]];
  const seen = new Set<string>();
  while (q.length) {
    const [cx, cy] = q.pop()!;
    const k = cx + ',' + cy;
    if (seen.has(k) || cx < 0 || cy < 0 || cx >= map.w || cy >= map.h || terrainAt(cx, cy) !== from) continue;
    seen.add(k);
    paint(cx, cy);
    q.push([cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]);
  }
}

function resize(w: number, h: number) {
  map.terrain = Array.from({ length: h }, (_, y) => (map.terrain[y] ?? '').padEnd(w, '.').slice(0, w));
  map.w = w; map.h = h;
  map.buildings = map.buildings.filter(b => b.x < w && b.y < h);
  map.units = map.units.filter(u => u.x < w && u.y < h);
}

// ---------- vẽ ----------
function draw() {
  cv.width = map.w * T; cv.height = map.h * T;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let y = 0; y < map.h; y++) for (let x = 0; x < map.w; x++) {
    const t = terrainAt(x, y), b = buildingAt(x, y), px = x * T, py = y * T;
    ctx.fillStyle = b ? (b.owner ? TINT[b.owner] : '#f3ecd8') : TERRAIN_COLOR[t];
    ctx.fillRect(px, py, T, T);
    if (!b && t === 'tham') { ctx.strokeStyle = '#b8776c'; ctx.lineWidth = 2; ctx.strokeRect(px + 4, py + 4, T - 8, T - 8); }
    if (!b && t === 'dodac') { ctx.fillStyle = '#5a4330'; ctx.fillRect(px + 3, py + 3, T - 6, T - 6); }
    if (!b && TERRAIN_ICON[t]) { ctx.font = `${T * 0.5}px "Segoe UI Emoji", sans-serif`; ctx.globalAlpha = 0.7; ctx.fillText(TERRAIN_ICON[t]!, px + T / 2, py + T / 2); ctx.globalAlpha = 1; }
    if (b) {
      if (b.owner) { ctx.strokeStyle = COLOR[b.owner]; ctx.lineWidth = 3; ctx.strokeRect(px + 1.5, py + 1.5, T - 3, T - 3); }
      ctx.font = `${T * (unitAt(x, y) ? 0.32 : 0.6)}px "Segoe UI Emoji", sans-serif`;
      const u = unitAt(x, y);
      ctx.fillText(BUILDING[b.kind].icon, u ? px + T * 0.2 : px + T / 2, u ? py + T * 0.2 : py + T / 2);
    }
    ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 1; ctx.strokeRect(px + 0.5, py + 0.5, T - 1, T - 1);
  }
  for (const u of map.units) {
    const S = speciesById(u.sp), cx = u.x * T + T / 2, cy = u.y * T + T / 2;
    ctx.beginPath(); ctx.arc(cx, cy, T * 0.36, 0, Math.PI * 2);
    ctx.fillStyle = COLOR[S.side]; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    ctx.font = `${T * 0.42}px "Segoe UI Emoji", sans-serif`; ctx.fillStyle = '#000';
    ctx.fillText(S.icon, cx, cy + 1);
    if (!canStand(S, u.x, u.y)) { ctx.strokeStyle = '#f85149'; ctx.lineWidth = 3; ctx.strokeRect(u.x * T + 2, u.y * T + 2, T - 4, T - 4); }
    const badge = u.ai ? AI_MODE_ICON[u.ai] : undefined; // dấu hành vi máy ở góc trên phải ô
    if (badge) { ctx.font = `${T * 0.34}px "Segoe UI Emoji", sans-serif`; ctx.fillStyle = '#000'; ctx.fillText(badge, u.x * T + T * 0.82, u.y * T + T * 0.2); }
    if (u.from && u.from > 1) { // quân vào trận muộn: số vòng ở góc dưới trái, ô mờ đi một chút (D-135)
      ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(u.x * T + 1, u.y * T + 1, T - 2, T - 2);
      ctx.font = `bold ${T * 0.3}px sans-serif`; ctx.fillStyle = '#9a3412'; ctx.fillText('v' + u.from, u.x * T + T * 0.2, u.y * T + T * 0.82);
    }
  }
  if (sym !== 'none') {
    ctx.strokeStyle = 'rgba(47,129,247,.8)'; ctx.setLineDash([6, 4]); ctx.lineWidth = 2; ctx.beginPath();
    if (sym === 'doc' || sym === 'xoay') { ctx.moveTo(0, cv.height / 2); ctx.lineTo(cv.width, cv.height / 2); }
    if (sym === 'ngang' || sym === 'xoay') { ctx.moveTo(cv.width / 2, 0); ctx.lineTo(cv.width / 2, cv.height); }
    ctx.stroke(); ctx.setLineDash([]);
  }
}

const canStand = (S: Species, x: number, y: number) => !!buildingAt(x, y) || TERRAIN[terrainAt(x, y)].cost[S.kieuDi] !== null;

// ---------- bảng chọn bên trái ----------
function swatch(color: string, icon = '') { return `<span class="sw" style="background:${color}">${icon}</span>`; }
function isOn(b: Brush) { return JSON.stringify(b) === JSON.stringify(brush); }

function renderLeft() {
  const stage = map.stage ?? 99;
  const terr = (Object.keys(TERRAIN) as TerrainId[]).map(t => {
    const c = TERRAIN[t].cost;
    const hint = `Chân ${c.Chân ?? '–'}, Bánh ${c.Bánh ?? '–'}, Xích ${c.Xích ?? '–'}, Bay ${c.Bay ?? '–'}; Thủ +${TERRAIN[t].thu}`;
    return `<button class="pal ${isOn({ k: 'terrain', t }) ? 'on' : ''}" data-b='${JSON.stringify({ k: 'terrain', t })}' title="${hint}">${swatch(TERRAIN_COLOR[t], TERRAIN_ICON[t] ?? '')}<span>${TERRAIN[t].name}<small>Thủ +${TERRAIN[t].thu}</small></span></button>`;
  }).join('');
  const blds = (Object.keys(BUILDING) as BuildingKind[]).map(kind => {
    const d = BUILDING[kind];
    return `<button class="pal ${isOn({ k: 'building', kind }) ? 'on' : ''}" data-b='${JSON.stringify({ k: 'building', kind })}' title="Máu ${d.hp}, ${d.food} lương thực, ${d.fuel} xăng mỗi lượt, Thủ +${d.thu}${d.build ? ', gọi được quân' : ''}">${swatch(owner ? TINT[owner] : '#f3ecd8', d.icon)}<span>${d.name}<small>${d.build ? 'gọi quân' : d.food ? d.food / 1000 + 'k lương thực' : d.fuel + ' xăng'}</small></span></button>`;
  }).join('');
  const units = SIDES.map(side => `<h2>${SIDE_NAME[side]}</h2><div class="grid">${SPECIES.filter(s => s.side === side).map(S =>
    `<button class="pal ${S.coTuMan > stage ? 'late' : ''} ${isOn({ k: 'unit', sp: S.id }) ? 'on' : ''}" data-b='${JSON.stringify({ k: 'unit', sp: S.id })}' title="${S.kind}, có từ màn ${S.coTuMan}">${swatch(COLOR[side], S.icon)}<span>${S.name}<small>${S.kind}${S.coTuMan > stage ? ' · từ màn ' + S.coTuMan : ''}</small></span></button>`).join('')}</div>`).join('');
  $('left').innerHTML = `
    <h2>Cách vẽ</h2>
    <div class="row"><button data-tool="pen" class="${tool === 'pen' ? 'on' : ''}">✏️ Bút</button><button data-tool="fill" class="${tool === 'fill' ? 'on' : ''}">🪣 Tô vùng</button><button class="${brush.k === 'erase' ? 'on' : ''}" data-b='{"k":"erase"}'>🧽 Tẩy</button></div>
    <div class="row"><label>Đối xứng</label><select id="sym">
      <option value="none">Không</option><option value="xoay">Xoay quanh tâm</option><option value="doc">Gương trên dưới</option><option value="ngang">Gương trái phải</option></select></div>
    <p style="color:var(--muted);font-size:12px;margin:2px 0">Đối xứng: vẽ một bên, bên kia tự có. Nhà đổi chủ, quân đổi sang loài cùng binh chủng của phe kia. Chuột phải là tẩy.</p>
    <h2>Địa hình</h2><div class="grid">${terr}</div>
    <h2>Công trình</h2>
    <div class="row"><label>Chủ</label><select id="owner"><option value="">Trung lập</option>${SIDES.map(s => `<option value="${s}">${SIDE_NAME[s]}</option>`).join('')}</select></div>
    <div class="grid">${blds}</div>
    <h2>Đơn vị có sẵn đầu màn</h2>
    <p style="color:var(--muted);font-size:12px;margin:2px 0">Mờ là loài chưa có ở màn này (theo "Có từ màn" của trang Chỉ số đơn vị).</p>
    <div class="row"><label>Hành vi (máy)</label><select id="aiMode">${AI_MODES.map(m => `<option value="${m}">${AI_MODE_NAME[m]}</option>`).join('')}</select></div>
    <p id="aiModeHint" style="color:var(--muted);font-size:12px;margin:2px 0">${AI_MODE_HINT[aiMode]} Áp cho quân đặt tiếp theo; đặt lại quân lên ô cũ để đổi hành vi. Chỉ có tác dụng với quân do máy cầm.</p>
    <div class="row"><label>Vào trận từ vòng</label><input id="fromRound" type="number" min="1" max="99" value="${fromRound}" /></div>
    <p style="color:var(--muted);font-size:12px;margin:2px 0">1 là có sẵn từ đầu. Số lớn hơn: quân xuất hiện ở ô đặt vào đầu vòng đó (ô có quân đứng thì chờ vòng sau), trên bản vẽ có chữ v và số vòng. Áp cho quân đặt tiếp theo.</p>
    ${units}`;
  ($('aiMode') as HTMLSelectElement).value = aiMode;
  ($('aiMode') as HTMLSelectElement).onchange = e => { aiMode = (e.target as HTMLSelectElement).value as AiMode; renderLeft(); };
  ($('fromRound') as HTMLInputElement).onchange = e => { fromRound = Math.max(1, Math.min(99, Math.floor(+(e.target as HTMLInputElement).value) || 1)); renderLeft(); };
  ($('sym') as HTMLSelectElement).value = sym;
  ($('owner') as HTMLSelectElement).value = owner ?? '';
  $('left').querySelectorAll<HTMLElement>('[data-b]').forEach(el => el.onclick = () => { brush = JSON.parse(el.dataset.b!); renderLeft(); });
  $('left').querySelectorAll<HTMLElement>('[data-tool]').forEach(el => el.onclick = () => { tool = el.dataset.tool as 'pen' | 'fill'; renderLeft(); });
  ($('sym') as HTMLSelectElement).onchange = e => { sym = (e.target as HTMLSelectElement).value as Sym; draw(); };
  ($('owner') as HTMLSelectElement).onchange = e => { owner = ((e.target as HTMLSelectElement).value || null) as Side | null; renderLeft(); };
}

// ---------- thông tin màn và kiểm tra bên phải ----------
function slug(s: string) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function renderRight() {
  const m = map;
  const num = (v: number | null) => (v === null ? '' : String(v));
  $('right').innerHTML = `
    <h2>Thông tin màn</h2>
    <div class="row"><label>Tên màn</label><input id="mName" style="flex:1" value="${m.name.replace(/"/g, '&quot;')}" /></div>
    <div class="row"><label>Vùng, màn</label><input id="mRegion" type="number" min="1" value="${num(m.region)}" /> <input id="mStage" type="number" min="1" value="${num(m.stage)}" /></div>
    <div class="row"><label>Dùng cho</label><select id="mVariant"><option value="chung">Bản Thường</option><option value="kho">Bản Khó (bản đồ riêng)</option><option value="sieu-kho">Bản Siêu khó (bản đồ riêng)</option></select></div>
    <div class="row"><label>Tên file</label><input id="mId" style="flex:1" value="${m.id}" /></div>
    <div class="row"><label>Cỡ</label><input id="mW" type="number" min="5" max="60" value="${m.w}" /> x <input id="mH" type="number" min="5" max="60" value="${m.h}" /></div>
    <div class="row"><label>Giới hạn lượt</label><input id="mTurns" type="number" min="1" max="99" value="${m.turnLimit}" /></div>
    <div class="row"><label>Thắng khi</label><input id="mWin" style="flex:1" value="${m.win.replace(/"/g, '&quot;')}" /></div>
    <div class="row"><label>Máy gọi quân</label><label style="min-width:0;color:var(--text);display:inline-flex;gap:4px"><input type="checkbox" id="mAiBuy" ${m.aiBuy ? 'checked' : ''}/> Cho máy gọi thêm quân (cần nhà gọi quân, lương thực, xăng)</label></div>
    <div class="row"><label>Mức máy</label><select id="mLevel" style="flex:1">${([1, 2, 3] as const).map(l => `<option value="${l}">${LEVEL_NAME[l]}${l === levelDefault(m) ? ' (mặc định)' : ''}</option>`).join('')}</select></div>
    <div class="row"><label>Cấp địch</label><span><input id="mCapDich" type="number" min="1" max="20" style="width:56px" placeholder="${capDichOf({ ...m, capDich: undefined })}" value="${m.capDich ?? ''}" /> (để trống: theo bản và vùng, vùng 1 Thường 1, Khó 3, Siêu khó 5; mỗi cấp trên 1 cộng 3% máu và Công cho quân địch, D-082, D-108)</span></div>
    <div class="row"><label>Chỉnh tay</label><span>Gọi mỗi lượt tối đa <input id="mTuneBuy" type="number" min="1" max="99" style="width:56px" placeholder="${levelConfig(levelOf(m)).buysPerTurn >= 99 ? '∞' : levelConfig(levelOf(m)).buysPerTurn}" value="${m.aiTune?.buysPerTurn ?? ''}" /> quân, đông hơn người chơi tối đa <input id="mTuneLead" type="number" min="0" max="99" style="width:56px" placeholder="${ARMY_LEAD[m.variant] ?? 2}" value="${m.aiTune?.armyLead ?? ''}" /> con (để trống: gọi liên tục, đông hơn theo bản độ khó: Thường 2, Khó 4, Siêu khó 6; quân dưới 25% máu không tính)</span></div>
    <div class="row"><label>Cách đánh</label><span>${(Object.keys(KHON_NAME) as (keyof AiKhon)[]).map(k => `<label style="min-width:0;color:var(--text);display:flex;gap:4px"><input type="checkbox" data-khon="${k}" ${khonOf(m)[k] ? 'checked' : ''}/> ${KHON_NAME[k]}${khonDefault(m)[k] ? ' (mặc định bật)' : ''}</label>`).join('')}<span style="color:var(--muted)">Mặc định: bản Thường từ màn 4 cận thị; bản Khó dồn đòn; bản Siêu khó dồn đòn, nhử, đoán nước, bao vây, đổi quân (D-198, D-200)</span></span></div>
    <div class="row"><label>Sương mù</label><label style="min-width:0;color:var(--text);display:inline-flex;gap:4px"><input type="checkbox" id="mFog" ${fogOf(m) ? 'checked' : ''}/> Mỗi phe chỉ thấy quanh quân và nhà của mình (chỉ bật ở màn đặc biệt hoặc bản khó, D-125)</label></div>
    ${SIDES.map(s => `
    <h2>${SIDE_NAME[s]}</h2>
    <div class="row"><label>Lương thực thêm</label><input type="number" step="1000" min="0" data-food="${s}" value="${m.startFood[s]}" /></div>
    <div class="row"><label>Xăng thêm</label><input type="number" step="10" min="0" data-fuel="${s}" value="${m.startFuel[s]}" /></div>
    <div class="row"><label>Gọi được</label><span>${ALL_KINDS.map(k => `<label style="min-width:0;color:var(--text);display:inline-flex;gap:3px;margin-right:6px"><input type="checkbox" data-kind="${s}|${k}" ${m.canBuild[s].includes(k) ? 'checked' : ''}/>${k}</label>`).join('')}</span></div>`).join('')}
    <h2>Ghi chú</h2><textarea id="mNote">${m.note}</textarea>
    <h2>Kiểm tra</h2><div id="check"></div>`;
  ($('mVariant') as HTMLSelectElement).value = m.variant;
  ($('mLevel') as HTMLSelectElement).value = String(levelOf(m));
  const bind = (id: string, fn: (v: string) => void, structural = false) => {
    const el = $<HTMLInputElement>(id);
    el.onchange = () => { pushUndo(); fn(el.value); if (structural) changed(); else { saveDraft(); renderCheck(); syncOpen(); } };
  };
  const autoId = () => { if (m.region && m.stage) { m.id = `vung-${m.region}-man-${m.stage}${m.variant === 'chung' ? '' : '-' + m.variant}`; $<HTMLInputElement>('mId').value = m.id; } };
  bind('mName', v => { m.name = v; });
  bind('mRegion', v => { m.region = v ? +v : null; autoId(); }, true); // vẽ lại để ô Sương mù theo mặc định của màn mới
  bind('mStage', v => { m.stage = v ? +v : null; autoId(); }, true);
  bind('mVariant', v => { m.variant = v as MapDef['variant']; autoId(); }, true); // vẽ lại để ô Mức máy theo mặc định của bản mới
  bind('mId', v => { m.id = slug(v) || 'ban-do-moi'; });
  bind('mW', v => resize(Math.max(5, Math.min(60, +v || m.w)), m.h), true);
  bind('mH', v => resize(m.w, Math.max(5, Math.min(60, +v || m.h))), true);
  bind('mTurns', v => { m.turnLimit = Math.max(1, Math.min(99, +v || 99)); });
  bind('mWin', v => { m.win = v; });
  const aiBuyBox = $<HTMLInputElement>('mAiBuy');
  aiBuyBox.onchange = () => { pushUndo(); m.aiBuy = aiBuyBox.checked; saveDraft(); renderCheck(); };
  const levelSel = $('mLevel') as HTMLSelectElement;
  levelSel.onchange = () => { pushUndo(); const l = +levelSel.value as 1 | 2 | 3; delete m.aiAggro; if (l === levelDefault(m)) delete m.aiLevel; else m.aiLevel = l; changed(); }; // giống mặc định của màn thì không ghi vào file (D-187); vẽ lại để ô chỉnh tay hiện số của mức mới
  const capEl = $<HTMLInputElement>('mCapDich');
  capEl.onchange = () => { pushUndo(); if (capEl.value === '') delete m.capDich; else m.capDich = Math.max(1, Math.min(20, Math.round(+capEl.value) || 1)); changed(); }; // cấp địch ghi riêng (D-082); trống là theo bản và vùng
  for (const [id, key] of [['mTuneBuy', 'buysPerTurn'], ['mTuneLead', 'armyLead']] as const) {
    const el = $<HTMLInputElement>(id);
    el.onchange = () => {
      pushUndo();
      const t = { ...m.aiTune };
      if (el.value === '') delete t[key]; else t[key] = Math.max(0, Math.min(99, Math.round(+el.value)));
      if (Object.keys(t).length) m.aiTune = t; else delete m.aiTune;
      saveDraft(); renderCheck();
    };
  }
  $('right').querySelectorAll<HTMLInputElement>('[data-khon]').forEach(el => el.onchange = () => { // giống mặc định thì không ghi vào file
    pushUndo();
    const k = el.dataset.khon as keyof AiKhon, t = { ...m.aiKhon };
    if (el.checked === khonDefault(m)[k]) delete t[k]; else t[k] = el.checked;
    if (Object.keys(t).length) m.aiKhon = t; else delete m.aiKhon;
    saveDraft(); renderCheck();
  });
  const fogBox = $<HTMLInputElement>('mFog');
  fogBox.onchange = () => { pushUndo(); if (fogBox.checked === fogDefault(m)) delete m.fog; else m.fog = fogBox.checked; saveDraft(); renderCheck(); }; // giống mặc định của màn thì không ghi vào file, đổi vùng hay màn sau này vẫn theo mặc định mới
  const note = $<HTMLTextAreaElement>('mNote');
  note.onchange = () => { pushUndo(); m.note = note.value; saveDraft(); };
  $('right').querySelectorAll<HTMLInputElement>('[data-food]').forEach(el => el.onchange = () => { pushUndo(); m.startFood[el.dataset.food as Side] = +el.value || 0; saveDraft(); renderCheck(); });
  $('right').querySelectorAll<HTMLInputElement>('[data-fuel]').forEach(el => el.onchange = () => { pushUndo(); m.startFuel[el.dataset.fuel as Side] = +el.value || 0; saveDraft(); renderCheck(); });
  $('right').querySelectorAll<HTMLInputElement>('[data-kind]').forEach(el => el.onchange = () => {
    pushUndo();
    const [s, k] = el.dataset.kind!.split('|') as [Side, string];
    m.canBuild[s] = ALL_KINDS.filter(x => (x === k ? el.checked : m.canBuild[s].includes(x)));
    saveDraft(); renderCheck();
  });
  renderCheck();
}

/** Thống kê và cảnh báo, để bản đồ hỏng không lọt vào game. */
function renderCheck() {
  const m = map, warn: string[] = [];
  const rows = SIDES.map(s => {
    const bs = m.buildings.filter(b => b.owner === s);
    const food = bs.reduce((a, b) => a + BUILDING[b.kind].food, 0), fuel = bs.reduce((a, b) => a + BUILDING[b.kind].fuel, 0);
    const us = m.units.filter(u => speciesById(u.sp).side === s);
    const value = us.reduce((a, u) => a + speciesById(u.sp).gia, 0);
    if (!bs.some(b => BUILDING[b.kind].build) && m.canBuild[s].length) warn.push(`${SIDE_NAME[s]} không có nhà gọi quân (nhà lớn hoặc nhà to) nên không gọi được quân.`);
    if (!us.length && !bs.length) warn.push(`${SIDE_NAME[s]} không có quân và không có nhà.`);
    return `<tr><td>${SIDE_NAME[s]}</td><td>${bs.length}</td><td>${(food / 1000).toLocaleString('vi-VN')}k / ${fuel}</td><td>${us.length} (${(value / 1000).toLocaleString('vi-VN')}k)</td></tr>`;
  }).join('');
  const neutral = m.buildings.filter(b => !b.owner).length;
  for (const u of m.units) {
    const S = speciesById(u.sp);
    if (!canStand(S, u.x, u.y)) warn.push(`${S.name} ở ô (${u.x + 1}, ${u.y + 1}) đứng trên ${TERRAIN[terrainAt(u.x, u.y)].name}, kiểu đi ${S.kieuDi} không vào được ô này.`);
    if (m.stage && S.coTuMan > m.stage) warn.push(`${S.name} ở ô (${u.x + 1}, ${u.y + 1}) có từ màn ${S.coTuMan}, màn này là màn ${m.stage}.`);
    if (u.ai && S.side === 'trong-nha') warn.push(`${S.name} ở ô (${u.x + 1}, ${u.y + 1}) có hành vi máy "${AI_MODE_NAME[u.ai]}" nhưng thuộc phe Trong nhà (phe của người chơi): chỉ có tác dụng khi hai máy đấu nhau.`);
  }
  if (m.aiBuy && !m.buildings.some(b => b.owner === 'ngoai-vuon' && BUILDING[b.kind].build)) warn.push('Cho máy gọi thêm quân nhưng Ngoài vườn không có nhà gọi quân (nhà to hoặc nhà lớn) thuộc về nó: máy sẽ không gọi được.');
  if (m.buildings.length > 9) warn.push(`Có ${m.buildings.length} công trình; nguyên tắc là ít nhà mỗi màn (D-031, các màn đầu 3 đến 5, về sau 7 đến 9).`);
  if (m.buildings.length && m.buildings.every(b => b.owner && b.owner === m.buildings[0].owner)) warn.push('Mọi nhà đã thuộc một phe: vào trận là thắng luôn.');
  $('check').innerHTML = `
    <table class="stats"><tr><th>Phe</th><th>Nhà</th><th>Mỗi lượt (lương thực / xăng)</th><th>Quân (giá)</th></tr>${rows}
    <tr><td>Trung lập</td><td>${neutral}</td><td></td><td></td></tr></table>
    ${warn.length ? `<ul class="warn">${warn.map(w => `<li>${w}</li>`).join('')}</ul>` : '<p class="ok">Không thấy lỗi.</p>'}`;
}

function changed() { saveDraft(); draw(); renderLeft(); renderRight(); syncOpen(); }

// ---------- chuột, cảm ứng ----------
let painting = false;
let erasing = false;
function cellOf(e: PointerEvent): [number, number] | null {
  const r = cv.getBoundingClientRect();
  const x = Math.floor(((e.clientX - r.left) / r.width) * map.w), y = Math.floor(((e.clientY - r.top) / r.height) * map.h);
  return x >= 0 && y >= 0 && x < map.w && y < map.h ? [x, y] : null;
}
function apply(e: PointerEvent) {
  const c = cellOf(e);
  if (!c) return;
  const keep = brush;
  if (erasing) brush = { k: 'erase' };
  if (tool === 'fill' && !erasing) fill(c[0], c[1]); else paint(c[0], c[1]);
  brush = keep;
  draw();
}
cv.addEventListener('contextmenu', e => e.preventDefault());
cv.addEventListener('pointerdown', e => { pushUndo(); painting = true; erasing = e.button === 2; cv.setPointerCapture(e.pointerId); apply(e); });
cv.addEventListener('pointermove', e => {
  const c = cellOf(e);
  if (c) {
    const u = unitAt(c[0], c[1]), b = buildingAt(c[0], c[1]);
    $('sCell').innerHTML = `Ô: <b>${c[0] + 1}, ${c[1] + 1}</b> · ${TERRAIN[terrainAt(c[0], c[1])].name}${b ? ' · ' + BUILDING[b.kind].name + (b.owner ? ' (' + SIDE_NAME[b.owner] + ')' : ' (trung lập)') : ''}${u ? ' · ' + speciesById(u.sp).name : ''}`;
  }
  if (painting && tool === 'pen') apply(e);
});
const stop = () => { if (painting) { painting = false; saveDraft(); renderCheck(); } };
cv.addEventListener('pointerup', stop);
cv.addEventListener('pointercancel', stop);

// ---------- nút trên cùng ----------
let savedIds = new Set<string>(); // các bản đồ đã lưu trong game/maps, để ô chọn hiện đúng bản đang xem
async function listMaps() {
  const sel = $<HTMLSelectElement>('bOpen');
  try {
    const list = (await (await fetch('/api/maps')).json()) as { id: string; name: string; w: number; h: number; locked?: boolean }[];
    savedIds = new Set(list.map(m => m.id));
    sel.innerHTML = '<option value="">Mở bản đồ đã lưu…</option>' + list.map(m => `<option value="${m.id}">${m.locked ? "🔒 " : ""}${m.id} · ${m.name} (${m.w} x ${m.h})</option>`).join('');
  } catch { sel.innerHTML = '<option value="">(cần chạy npm run dev)</option>'; }
  syncOpen();
}

/** Ô chọn bản đồ luôn hiện bản đang xem; bản chưa lưu lần nào thì ghi "đang vẽ ... (chưa lưu)". */
function syncOpen() {
  const sel = $<HTMLSelectElement>('bOpen');
  const first = sel.options[0];
  if (!first || first.textContent === '(cần chạy npm run dev)') return;
  const saved = savedIds.has(map.id);
  first.textContent = saved ? 'Mở bản đồ đã lưu…' : `Đang vẽ: ${map.id} (chưa lưu)`;
  sel.value = saved ? map.id : '';
}

async function saveToGame(): Promise<boolean> {
  const id = map.id || 'ban-do-moi';
  const disk = savedIds.has(id) ? await diskJson(id) : null;
  if (disk && disk.json !== snapshot() && disk.json !== baseOf(id) &&
    !confirm(`Bản đồ ${id} trong game đã bị sửa ở chỗ khác từ lúc bạn mở (ví dụ Claude vừa sửa). Lưu bây giờ sẽ đè mất các thay đổi đó.\n\nVẫn lưu đè? Chọn Huỷ rồi mở lại ${id} từ danh sách để lấy bản mới nhất.`)) {
    msg('Chưa lưu. Mở lại ' + id + ' từ danh sách để lấy bản mới nhất rồi sửa tiếp.', 'bad'); return false;
  }
  try {
    const r = await fetch('/api/maps/' + id, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(map) });
    const j = await r.json();
    if (!r.ok) { msg('Chưa lưu được: ' + j.error, 'bad'); return false; }
    setBase(map);
    msg(`Đã lưu ${j.file}. Muốn đưa vào game thì nhắn: "áp dụng bản đồ ${id} vào màn X vùng Y".`, 'ok');
    listMaps();
    return true;
  } catch { msg('Chưa lưu được: cần chạy máy chủ dev (npm run dev --prefix game).', 'bad'); return false; }
}

$('bSave').onclick = () => saveToGame();
$('bPlay').onclick = async () => { if (await saveToGame()) window.open('/?map=' + encodeURIComponent(map.id), '_blank'); };
$('bUndo').onclick = undo;
$('bRedo').onclick = redo;
$<HTMLSelectElement>('bOpen').onchange = async e => {
  const id = (e.target as HTMLSelectElement).value;
  if (!id) return;
  const r = await fetch('/api/maps/' + id);
  if (r.ok) {
    pushUndo(); map = normalize(await r.json()); setBase(map); changed();
    if (map.locked) msg(`🔒 ${id} đã khoá (${map.locked}). Xem được nhưng không lưu đè được; muốn thử thì đổi tên bản đồ rồi lưu thành bản khác.`, 'bad');
    else msg('Đã mở ' + id);
  }
  syncOpen(); // giữ tên bản vừa mở trong ô chọn
};
$('bExport').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(map, null, 2)], { type: 'application/json' }));
  a.download = (map.id || 'ban-do') + '.json';
  a.click();
};
$('bImport').onclick = () => $('fImport').click();
$<HTMLInputElement>('fImport').onchange = async e => {
  const f = (e.target as HTMLInputElement).files?.[0];
  if (!f) return;
  try { pushUndo(); map = normalize(JSON.parse(await f.text())); changed(); msg('Đã mở file ' + f.name); } catch { msg('File không đọc được', 'bad'); }
};
$<HTMLInputElement>('zoom').oninput = e => { T = +(e.target as HTMLInputElement).value; draw(); };
document.addEventListener('keydown', e => {
  if ((e.target as HTMLElement).tagName === 'INPUT' || (e.target as HTMLElement).tagName === 'TEXTAREA') return;
  if (e.ctrlKey && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); }
  if (e.ctrlKey && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); }
});

// ---------- bản đồ mới ----------
const dNew = $<HTMLDialogElement>('dNew');
$<HTMLSelectElement>('nPreset').innerHTML = '<option value="">Tự nhập</option>' + SIZE_GROUPS.map((g, gi) =>
  `<optgroup label="${g.group}">${g.items.map((it, ii) => `<option value="${gi}|${ii}">${it.name}: ${it.w} x ${it.h}</option>`).join('')}</optgroup>`).join('');
$<HTMLSelectElement>('nPreset').onchange = e => {
  const v = (e.target as HTMLSelectElement).value;
  if (!v) return;
  const [gi, ii] = v.split('|').map(Number), it = SIZE_GROUPS[gi].items[ii];
  const rot = $<HTMLInputElement>('nRot').checked && it.w > it.h;
  $<HTMLInputElement>('nW').value = String(rot ? it.h : it.w);
  $<HTMLInputElement>('nH').value = String(rot ? it.w : it.h);
};
$<HTMLInputElement>('nRot').onchange = () => $<HTMLSelectElement>('nPreset').dispatchEvent(new Event('change'));
$('bNew').onclick = () => dNew.showModal();
$('nCancel').onclick = () => dNew.close();
$('nOk').onclick = () => {
  const w = Math.max(5, Math.min(60, +$<HTMLInputElement>('nW').value || 12)), h = Math.max(5, Math.min(60, +$<HTMLInputElement>('nH').value || 16));
  pushUndo();
  map = emptyMap(w, h);
  dNew.close();
  changed();
  msg(`Bản đồ trống ${w} x ${h}.`);
};

changed();
msg(hadDraft ? 'Mở lại bản đang vẽ dở.' : 'Chọn một thứ ở cột trái rồi vẽ lên bản đồ.');
listMaps().then(checkDraftFresh);

/** Mở lại bản nháp mà file trong game đã đổi (D-171): chưa sửa gì thì lấy luôn bản mới, có sửa dở thì báo. */
async function checkDraftFresh() {
  if (!hadDraft || !savedIds.has(map.id)) return;
  const disk = await diskJson(map.id), base = baseOf(map.id);
  if (!disk || disk.json === snapshot() || disk.json === base) return;
  if (base !== null && base === snapshot()) { map = disk.m; setBase(map); changed(); msg(`Đã mở bản mới nhất của ${map.id} (file trong game vừa được sửa).`, 'ok'); return; }
  msg(`Chú ý: ${map.id} trong game đã được sửa ở chỗ khác, bản đang xem là bản cũ. Mở lại ${map.id} từ danh sách để lấy bản mới nhất (bản đang xem sẽ mất phần sửa dở).`, 'bad');
}
