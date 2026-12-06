// Các trang của sảnh bản đầy đủ (mock 4, 17 đến 23 ở trang Mock màn hình; D-224): thanh tab, Bầy thú, Nhiệm vụ, Shop, bảng Quà, bảng Quảng cáo.
// Chủ dự án chọn làm giống hệt mock: phần game chưa có hệ thống (thể lực, xu, nhiệm vụ, shop, quà, quảng cáo)
// dùng số mẫu, có dấu "BẢN MẪU"; chạm nút của các phần đó chỉ báo là bản mẫu. Phần có thật: danh sách loài, chỉ số, khắc chế (lấy từ dữ liệu game), tổng sao,
// bảng sao và kỹ năng (D-234, D-235), hạt giống và cấp binh chủng (D-236).
import type Phaser from 'phaser';
import { RULES, SPECIES, Species, TERRAIN, applyBoost } from '../core/data';
import { STAGES, boostNow, levelCapNow, reachRegion, totalStars, wonSet } from '../core/maps';
import { LEVEL_MAX, LEVEL_PRICE, PROMOTE_AT, bonusAt, canLevel, levelOf, levelUp, loadLevels, loadSeeds } from '../core/hatgiong';
import { counterPct } from '../core/rules';
import { CARRY_AT, GROUPS, MAX_LEVEL, SKILLS, SLOTS, Slot, Ups, canUpgrade, capOf, carriedSkills, carrySlots, toggleCarry, loadUps, pocketOf, progress, rewardsAt, saveUps, spentOf, upgradeCost } from '../core/chihuy';
import { EMOJI, FONT, H, W, txt } from './BattleScene';
import type { LobbyScene } from './LobbyScene';

export type Page = 'di' | 'bay-thu' | 'nhiem-vu' | 'shop';
export type Rect = { x: number; y: number; w: number; h: number };
export const TABBAR_H = 128;

const PAPER = 0xf7ecd3, CREAM = 0xfffaf0, INK = 0x2a1a10, INK_S = '#2a1a10', SUB_S = '#7a6a55', TRACK = 0xe2d3b4;
const GOLD = 0xf5c542, GREEN = 0x2ea043, RED = 0xe0523d;
const MAU = 'Bản mẫu: phần này chưa có trong game, số chỉ để xem trước.';

/** Số mẫu cho các hệ thống chưa có (theo mock). */
export const SAMPLE = { theLuc: 86, theLucMax: 100, xu: 1250, hatGiong: 340, saoTui: 5, tonTheLuc: 10 };
const n = (v: number) => v.toLocaleString('vi-VN');

// ---------- nét vẽ dùng chung ----------
export function T(l: LobbyScene, x: number, y: number, s: string, size: number, color = INK_S, bold = false, extra: Phaser.Types.GameObjects.Text.TextStyle = {}) {
  const o = l.add.text(x, y, s, { ...txt(size, color, bold), fontFamily: `${FONT}, ${EMOJI}`, ...extra });
  l.layer.add(o);
  return o;
}

/** Nút nền giấy viền mực, mép dưới đậm như kẹo. */
export function pbtn(l: LobbyScene, r: Rect, label: string, name: string, cb: () => void, o: { fill?: number; color?: string; size?: number; round?: number; enabled?: boolean } = {}) {
  const en = o.enabled ?? true, round = o.round ?? 22;
  const g = l.add.graphics();
  g.fillStyle(INK, 1).fillRoundedRect(r.x, r.y + 5, r.w, r.h, round);
  g.fillStyle(en ? o.fill ?? CREAM : 0xe9dfc8, 1).fillRoundedRect(r.x, r.y, r.w, r.h, round);
  g.lineStyle(4, INK, 1).strokeRoundedRect(r.x, r.y, r.w, r.h, round);
  l.layer.add(g);
  T(l, r.x + r.w / 2, r.y + r.h / 2, label, o.size ?? 28, en ? o.color ?? INK_S : '#a8977a', true, { align: 'center' }).setOrigin(0.5);
  if (en) l.hit(r, name, cb);
  else l.rects[name] = r;
}

/** Viên số liệu (thể lực, xu, hạt giống, sao); trả về bề rộng. */
export function chip(l: LobbyScene, x: number, y: number, s: string, right = false) {
  const t = l.add.text(0, y + 14, s, { ...txt(28, INK_S, true), fontFamily: `${FONT}, ${EMOJI}` });
  const w = t.width + 36;
  const x0 = right ? x - w : x;
  t.x = x0 + 18;
  l.layer.add([l.add.graphics().fillStyle(CREAM, 1).fillRoundedRect(x0, y, w, 64, 32).lineStyle(4, INK, 1).strokeRoundedRect(x0, y, w, 64, 32), t]);
  return w;
}

/** Dấu đỏ "BẢN MẪU" hơi nghiêng như con dấu. */
export function stamp(l: LobbyScene, x: number, y: number, s = 'BẢN MẪU', size = 22) {
  const t = l.add.text(0, 0, s, { ...txt(size, '#c0392b', true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5);
  const g = l.add.graphics().fillStyle(0xfff4f0, 0.9).fillRoundedRect(-t.width / 2 - 10, -t.height / 2 - 4, t.width + 20, t.height + 8, 8)
    .lineStyle(3, 0xc0392b, 1).strokeRoundedRect(-t.width / 2 - 10, -t.height / 2 - 4, t.width + 20, t.height + 8, 8);
  l.layer.add(l.add.container(x, y, [g, t]).setAngle(-6));
}

/** Thanh chọn nhiều ô (Loài | Bảng sao, ...). */
function seg(l: LobbyScene, x: number, y: number, w: number, h: number, items: [string, string, boolean, () => void][]) {
  const cw = w / items.length;
  l.layer.add(l.add.graphics().fillStyle(TRACK, 1).fillRoundedRect(x, y, w, h, h / 2).lineStyle(4, INK, 1).strokeRoundedRect(x, y, w, h, h / 2));
  items.forEach(([label, name, on, cb], i) => {
    const r = { x: x + i * cw + 6, y: y + 6, w: cw - 12, h: h - 12 };
    if (on) l.layer.add(l.add.graphics().fillStyle(CREAM, 1).fillRoundedRect(r.x, r.y, r.w, r.h, r.h / 2).lineStyle(3, INK, 1).strokeRoundedRect(r.x, r.y, r.w, r.h, r.h / 2));
    T(l, r.x + r.w / 2, r.y + r.h / 2, label, 26, on ? INK_S : SUB_S, true).setOrigin(0.5);
    l.hit(r, name, cb);
  });
}

/** Nhãn nhỏ bo tròn; trả về bề rộng. */
function tag(l: LobbyScene, x: number, y: number, s: string, fill = CREAM, size = 22) {
  const t = l.add.text(x + 14, y + 8, s, { ...txt(size, INK_S, true), fontFamily: `${FONT}, ${EMOJI}` });
  const w = t.width + 28, h = t.height + 16;
  l.layer.add([l.add.graphics().fillStyle(fill, 1).fillRoundedRect(x, y, w, h, h / 2).lineStyle(3, INK, 1).strokeRoundedRect(x, y, w, h, h / 2), t]);
  return w;
}

/** Thanh tiến độ. */
function bar(l: LobbyScene, x: number, y: number, w: number, h: number, frac: number, fill = GREEN) {
  const g = l.add.graphics().fillStyle(TRACK, 1).fillRoundedRect(x, y, w, h, h / 2);
  if (frac > 0) g.fillStyle(fill, 1).fillRoundedRect(x, y, Math.max(h, w * Math.min(1, frac)), h, h / 2);
  g.lineStyle(3, INK, 1).strokeRoundedRect(x, y, w, h, h / 2);
  l.layer.add(g);
}

/** Thẻ giấy ghi chú (nền kem, viền mực). */
function note(l: LobbyScene, x: number, y: number, w: number, h: number) {
  l.layer.add(l.add.graphics().fillStyle(INK, 1).fillRoundedRect(x + 5, y + 7, w, h, 20).fillStyle(CREAM, 1).fillRoundedRect(x, y, w, h, 20).lineStyle(4, INK, 1).strokeRoundedRect(x, y, w, h, 20));
}

function paperBg(l: LobbyScene) {
  l.bg.add(l.add.rectangle(0, 0, W, H, PAPER).setOrigin(0));
}

/** Đầu trang: tên trang to bên trái. */
function header(l: LobbyScene, title: string) {
  T(l, 24, 30, title, 52, INK_S, true);
}

// ---------- thanh tab (mock 4) ----------
export function drawTabBar(l: LobbyScene) {
  const y = H - TABBAR_H, tabs: [Page, string, string, string][] = [['bay-thu', '🐾', 'Bầy thú', canUpgradeAny() ? '!' : ''], ['di', '🗺️', 'Đi', ''], ['nhiem-vu', '📋', 'Nhiệm vụ', '2'], ['shop', '🛒', 'Shop', '']];
  l.layer.add(l.add.rectangle(0, y, W, TABBAR_H, 0x1f2328).setOrigin(0).setInteractive()); // chạm vào thanh tab không lọt xuống dưới
  l.layer.add(l.add.rectangle(0, y, W, 4, INK).setOrigin(0));
  const tw = W / tabs.length;
  tabs.forEach(([p, ic, label, dot], i) => {
    const x = i * tw, on = l.page === p;
    if (on) l.layer.add(l.add.graphics().fillStyle(CREAM, 1).fillRoundedRect(x + 10, y + 10, tw - 20, TABBAR_H - 24, 22));
    T(l, x + tw / 2, y + 46, ic, 40).setOrigin(0.5);
    T(l, x + tw / 2, y + 92, label, 24, on ? INK_S : '#c9d1d9', true).setOrigin(0.5);
    if (dot) { // chấm đỏ: tab Bầy thú là có ô bảng sao nâng được (thật); Nhiệm vụ là số mẫu (việc xong chưa nhận)
      l.layer.add(l.add.circle(x + tw / 2 + 30, y + 26, 16, RED).setStrokeStyle(3, 0xffffff));
      T(l, x + tw / 2 + 30, y + 26, dot, 20, '#ffffff', true).setOrigin(0.5);
    }
    l.hit({ x, y, w: tw, h: TABBAR_H }, 'tab-' + p, () => l.openPage(p));
  });
}

// ---------- tab Bầy thú (mock 17 đến 20) ----------
const GROUP: Record<string, string> = { all: 'Tất cả', bo: 'Bộ binh', giap: 'Giáp binh', khong: 'Không binh' };
const groupOf = (kind: string) => (kind === 'Bộ binh' ? 'bo' : kind === 'Xe jeep' || kind === 'Xe tăng' ? 'giap' : 'khong');
/** Loài phe mình (Trong nhà), theo màn bắt đầu có. */
export const MINE = SPECIES.filter(s => s.side === 'trong-nha' && !s.boss).sort((a, b) => a.coTuMan - b.coTuMan);
const ENEMIES = SPECIES.filter(s => s.side === 'ngoai-vuon');
/** Cấp binh chủng của loài (D-236) và có lên cấp được ngay không (mũi tên ▲ của mock 17). Mỗi binh chủng phe mình có đúng một loài. */
const lvOf = (id: string): [number, boolean] => {
  const s = SPECIES.find(x => x.id === id), lv = loadLevels();
  if (!s) return [1, false];
  return [levelOf(lv, s.kind), unlocked(s) && canLevel(lv, s.kind, loadSeeds(), levelCapNow()).ok];
};
/** Câu giới thiệu một dòng (I-319), chép từ doc/animals/<loài>.md. */
const QUOTE: Record<string, string> = {
  kien: 'Đông, rẻ, và lúc nào cũng đói.', cho: 'Sủa trước, hỏi sau.', meo: 'Ta không chạy trốn. Ta chạy trước.',
  vet: 'Bắn! Bắn! Bắn! ... Mà bắn cái gì nhỉ?', 'bo-cau': 'Tin nóng đây! Bom cũng nóng!',
};
/** Màn xa nhất người chơi đã tới: màn đầu tiên chưa thắng bản Thường. */
const reach = () => { const won = wonSet(); return STAGES.find(b => !won.has(b.id))?.stage ?? 99; };
export const unlocked = (s: Species) => s.coTuMan <= reach();

export function drawBayThu(l: LobbyScene) {
  if (l.bt.detail) return drawSpecies(l, l.bt.detail);
  paperBg(l);
  header(l, 'Bầy thú');
  const w2 = chip(l, W - 24, 34, `⭐ ${pocketOf(totalStars(), loadUps())}`, true);
  chip(l, W - 24 - w2 - 12, 34, `🌱 ${n(loadSeeds())}`, true);
  seg(l, 24, 118, W - 48, 80, [['Loài', 'bt-loai', l.bt.view === 'loai', () => { l.bt.view = 'loai'; l.draw(); }], ['Bảng sao', 'bt-sao', l.bt.view === 'sao', () => { l.bt.view = 'sao'; l.draw(); }]]);
  if (l.bt.view === 'sao') return drawStarBoard(l);
  // Lọc theo binh chủng (I-315)
  let x = 24;
  for (const [k, label] of Object.entries(GROUP)) {
    const t = T(l, 0, 0, label, 24, INK_S, true);
    const w = t.width + 36; t.destroy();
    const r = { x, y: 220, w, h: 60 };
    l.layer.add(l.add.graphics().fillStyle(l.bt.filter === k ? GOLD : CREAM, 1).fillRoundedRect(r.x, r.y, r.w, r.h, 30).lineStyle(3, INK, 1).strokeRoundedRect(r.x, r.y, r.w, r.h, 30));
    T(l, r.x + r.w / 2, r.y + r.h / 2, label, 24, INK_S, true).setOrigin(0.5);
    l.hit(r, 'loc-' + k, () => { l.bt.filter = k; l.draw(); });
    x += w + 10;
  }
  // Lưới thẻ ba cột (I-314): loài phe mình; loài chưa mở có ổ khoá và ghi màn sẽ gặp; vùng sau là ô dấu hỏi
  const list: (Species | string)[] = MINE.filter(s => l.bt.filter === 'all' || groupOf(s.kind) === l.bt.filter);
  if (l.bt.filter === 'all') list.push('Vùng 2', 'Vùng 2', 'Vùng 3', 'Vùng 4');
  const gap = 18, cw = (W - 48 - 2 * gap) / 3, top = 306, ch = Math.min(250, (H - TABBAR_H - 20 - top - 2 * gap) / 3);
  list.forEach((s, i) => {
    const cx = 24 + (i % 3) * (cw + gap), cy = top + Math.floor(i / 3) * (ch + gap);
    const g = l.add.graphics().fillStyle(INK, 1).fillRoundedRect(cx + 4, cy + 6, cw, ch, 20).fillStyle(CREAM, 1).fillRoundedRect(cx, cy, cw, ch, 20).lineStyle(4, INK, 1).strokeRoundedRect(cx, cy, cw, ch, 20);
    l.layer.add(g);
    const img = Math.min(140, ch - 100);
    if (typeof s === 'string') {
      T(l, cx + cw / 2, cy + 18 + img / 2, '?', 90, '#c9b893', true).setOrigin(0.5);
      T(l, cx + cw / 2, cy + ch - 64, '???', 26, SUB_S, true).setOrigin(0.5, 0);
      T(l, cx + cw / 2, cy + ch - 34, `🔒 ${s}`, 22, SUB_S, true).setOrigin(0.5, 0);
      return;
    }
    const open = unlocked(s);
    const im = l.unitImage(s.id, cx + cw / 2, cy + 18 + img / 2, img);
    if (!open) im.setTint(0x2a1a10).setAlpha(0.35); // loài chưa mở: bóng tối
    l.layer.add(im);
    T(l, cx + cw / 2, cy + ch - 70, s.name, 26, open ? INK_S : SUB_S, true).setOrigin(0.5, 0);
    if (open) {
      const [lv, up] = lvOf(s.id);
      T(l, cx + cw / 2, cy + ch - 36, `Cấp ${lv}${up ? ' ▲' : ''}`, 22, up ? '#2f8f3a' : SUB_S, true).setOrigin(0.5, 0);
    } else T(l, cx + cw / 2, cy + ch - 36, `🔒 Màn ${s.coTuMan}`, 22, SUB_S, true).setOrigin(0.5, 0);
    l.hit({ x: cx, y: cy, w: cw, h: ch }, 'card-' + s.id, () => {
      if (!open) return l.say(`${s.name} mở ở màn ${s.coTuMan}.`);
      l.bt.detail = s.id; l.bt.dtab = 'chi-so'; l.draw();
    });
  });
}

/** Trang chi tiết loài (mock 18, 19): hình to, tên, binh chủng, câu giới thiệu; ba tab Chỉ số, Khắc chế, Cường hoá; nút Nâng ghim ở đáy. */
function drawSpecies(l: LobbyScene, id: string) {
  const s = MINE.find(x => x.id === id) ?? MINE[0];
  paperBg(l);
  // Dải nền phòng phía trên (thảm), mờ dần xuống nền giấy
  const k = l.art('tham'), TOP = 300;
  for (let x = 0; x < W; x += 150) {
    if (k) l.bg.add(l.add.image(x, 0, k).setOrigin(0).setDisplaySize(150, 150));
    if (k) l.bg.add(l.add.image(x, 150, k).setOrigin(0).setDisplaySize(150, 150));
  }
  if (!k) l.bg.add(l.add.rectangle(0, 0, W, TOP, 0xd59a8f).setOrigin(0));
  for (let i = 0; i < 10; i++) l.bg.add(l.add.rectangle(0, TOP - 100 + i * 10, W, 10, PAPER, (i + 1) / 10).setOrigin(0));
  l.bg.add(l.add.rectangle(0, TOP, W, H - TOP, PAPER).setOrigin(0));
  // Nút về và chuyển loài (I-316)
  const open = MINE.filter(unlocked), i = Math.max(0, open.findIndex(x => x.id === s.id));
  pbtn(l, { x: 20, y: 24, w: 88, h: 88 }, '‹', 'back', () => { l.bt.detail = null; l.draw(); }, { size: 48, round: 44 });
  if (open.length > 1) {
    pbtn(l, { x: W - 208, y: 24, w: 88, h: 88 }, '‹', 'prev', () => { l.bt.detail = open[(i - 1 + open.length) % open.length].id; l.draw(); }, { size: 48, round: 44 });
    pbtn(l, { x: W - 108, y: 24, w: 88, h: 88 }, '›', 'next', () => { l.bt.detail = open[(i + 1) % open.length].id; l.draw(); }, { size: 48, round: 44 });
  }
  l.layer.add(l.add.ellipse(W / 2, 286, 230, 50, INK, 0.25));
  l.layer.add(l.unitImage(s.id, W / 2, 190, 230));
  let y = 320;
  const name = T(l, 24, y, s.name, 52, INK_S, true);
  tag(l, 24 + name.width + 18, y + 12, s.kind);
  const [lv] = lvOf(s.id);
  const lt = l.add.text(0, 0, `Cấp ${lv}`, txt(22, INK_S, true)); const lw = lt.width + 28; lt.destroy();
  tag(l, W - 24 - lw, y + 12, `Cấp ${lv}`, GOLD);
  y += 74;
  if (QUOTE[s.id]) y += T(l, 24, y, `"${QUOTE[s.id]}"`, 26, SUB_S, false, { fontStyle: 'italic', wordWrap: { width: W - 48 } }).height + 18;
  seg(l, 24, y, W - 48, 80, [
    ['Chỉ số', 'dt-chi-so', l.bt.dtab === 'chi-so', () => { l.bt.dtab = 'chi-so'; l.draw(); }],
    ['Khắc chế', 'dt-khac-che', l.bt.dtab === 'khac-che', () => { l.bt.dtab = 'khac-che'; l.draw(); }],
    ['Cường hoá', 'dt-cuong-hoa', l.bt.dtab === 'cuong-hoa', () => { l.bt.dtab = 'cuong-hoa'; l.draw(); }],
  ]);
  y += 104;
  if (l.bt.dtab === 'chi-so') drawStats(l, s, y);
  else if (l.bt.dtab === 'khac-che') drawCounters(l, s, y);
  else drawUpgrade(l, s, y);
  // Thanh Nâng ghim ở đáy (D-236): lên cấp binh chủng bằng hạt giống
  const by = H - 150, cap = levelCapNow(), c = canLevel(loadLevels(), s.kind, loadSeeds(), cap);
  l.layer.add(l.add.rectangle(0, by, W, 150, CREAM).setOrigin(0).setInteractive());
  l.layer.add(l.add.rectangle(0, by, W, 4, INK).setOrigin(0));
  const what = s.kind === 'Máy bay vận chuyển' ? 'Máu' : 'Máu và Công';
  if (lv >= LEVEL_MAX) {
    T(l, 24, by + 26, `Cấp ${lv}: tối đa`, 30, INK_S, true);
    T(l, 24, by + 70, `${what} +${pct(bonusAt(lv))}`, 24, SUB_S);
  } else {
    T(l, 24, by + 26, `Cấp ${lv} → ${lv + 1}`, 30, INK_S, true);
    const sub = lv >= cap ? `Trần cấp ${cap} ở vùng ${reachRegion()}; vùng sau mở trần cao hơn`
      : PROMOTE_AT.includes(lv + 1) ? `Cấp ${lv + 1}: ${what} +${pct(bonusAt(lv + 1))}, thăng hạng (chưa có)` : `Cấp ${lv + 1}: ${what} +${pct(bonusAt(lv + 1))} cả đội`;
    T(l, 24, by + 70, sub, 22, SUB_S, false, { wordWrap: { width: W - 280 } });
    pbtn(l, { x: W - 224, y: by + 24, w: 200, h: 96 }, lv >= cap ? `🔒 Trần ${cap}` : `Nâng\n🌱 ${n(c.cost)}`, 'nang', () => {
      if (!c.ok) return l.say(c.why === `Trần cấp ${cap} ở vùng này` ? `${s.name} đã tới trần cấp ${cap} của vùng ${reachRegion()}. Qua vùng sau thì nâng tiếp được.` : `Chưa đủ hạt giống: cần 🌱 ${n(c.cost)}, đang có 🌱 ${n(loadSeeds())}. Thắng máy để kiếm thêm, chơi lại màn cũ cũng được.`);
      const now = levelUp(s.kind, cap);
      l.draw();
      if (now) l.say(`${s.name} lên cấp ${now}! ${what} cả đội +${pct(bonusAt(now))}${boardOpen() ? '' : ' (có tác dụng từ màn 3)'}.`);
    }, { fill: c.ok ? GREEN : 0xd8ccb2, color: c.ok ? '#ffffff' : SUB_S, size: 26 });
  }
}
const pct = (v: number) => `${Math.round(v * 1000) / 10}%`;

/** Tab Chỉ số: số thật của loài, thanh so với loài mạnh nhất cùng chỉ số. */
function drawStats(l: LobbyScene, base: Species, y: number) {
  const all = SPECIES.filter(x => !x.boss);
  const max = (f: (x: Species) => number) => Math.max(...all.map(f));
  const up = boardOpen() ? boostNow() : null, s = up ? applyBoost(base, up) : base; // số đã cộng bảng sao (D-234) và cấp binh chủng (D-236)
  const f1 = (v: number) => String(Math.round(v * 10) / 10), more = (a: number, b: number) => (a > b ? ` (+${f1(a - b)})` : '');
  const rows: [string, string, number][] = [
    ['Máu', `${s.con} con × ${f1(s.mauCon)}${more(s.mauCon, base.mauCon)}`, (s.con * s.mauCon) / max(x => x.con * x.mauCon)],
    ['Công', s.cong ? `${f1(s.cong)} mỗi con${more(s.cong, base.cong)}` : 'không đánh', (s.cong * s.con) / max(x => x.cong * x.con)],
    ['Thủ', `${s.thu}${more(s.thu, base.thu)}`, s.thu / RULES.thuMax],
    ['Bước', `${s.buoc}`, s.buoc / max(x => x.buoc)],
    ['Tầm', s.tam ? `${s.tam}` : '0', s.tam / Math.max(1, max(x => x.tam))],
    ['Né', `${s.ne}%`, s.ne / RULES.neMax],
  ];
  const rh = 58;
  rows.forEach(([k, v, f], i) => {
    const ry = y + i * rh;
    T(l, 24, ry + 8, k, 26, INK_S, true);
    T(l, 130, ry + 8, v, 26, INK_S);
    bar(l, 380, ry + 12, W - 404, 26, f);
  });
  y += rows.length * rh + 14;
  const walk: Record<string, string> = { Chân: 'Trèo lên đồ đạc, chui gầm', Bánh: 'Không lên đồ đạc, không vào gầm', Xích: 'Không lên đồ đạc, không vào gầm', Bay: 'Bay qua đồ đạc' };
  const tags = [`🍪 ${n(s.gia)}${s.giaGoc && s.giaGoc > s.gia ? ` (gốc ${n(s.giaGoc)})` : ''} · ⛽ ${s.xang}`, s.chiemNha ? 'Chiếm được nhà' : 'Không chiếm nhà', walk[s.kieuDi] ?? s.kieuDi];
  if (s.cho) tags.push(`Chở ${s.cho} chỗ`);
  if (TERRAIN.tham.cost[s.kieuDi] === 2) tags.push('Đi thảm chậm');
  let x = 24;
  for (const t of tags) {
    const probe = l.add.text(0, 0, t, txt(22, INK_S, true)); const w = probe.width + 28; probe.destroy();
    if (x + w > W - 24) { x = 24; y += 56; }
    x += tag(l, x, y, t) + 10;
  }
}

/** Tab Khắc chế (I-318, I-834): hai cột, loài này đánh ai mạnh và ai đánh loài này mạnh; số là phần trăm sức đánh trong bảng khắc chế của game. Loài kỵ nhất khoanh đỏ. */
function drawCounters(l: LobbyScene, s: Species, y: number) {
  const colW = (W - 48 - 20) / 2;
  const col = (x: number, title: string, rows: { e: Species; p: number | null }[], danger: boolean) => {
    T(l, x, y, title, 26, INK_S, true);
    const top = y + 46, rh = Math.min(76, (H - 170 - top) / Math.max(1, rows.length));
    const best = Math.max(...rows.map(r => r.p ?? -1));
    if (!rows.length) T(l, x, top, 'Không đánh được ai\n(chỉ chở quân)', 24, SUB_S, false);
    rows.forEach(({ e, p }, i) => {
      const ry = top + i * rh, img = Math.min(60, rh - 8);
      if (danger && p === best && p !== null && p >= 100) l.layer.add(l.add.circle(x + img / 2, ry + img / 2, img / 2 + 6).setStrokeStyle(4, 0xc0392b));
      l.layer.add(l.unitImage(e.id, x + img / 2, ry + img / 2, img));
      T(l, x + img + 12, ry, e.name, 22, INK_S, true);
      if (p === null) T(l, x + img + 12, ry + 30, 'không đánh được', 20, SUB_S);
      else {
        bar(l, x + img + 12, ry + 32, colW - img - 100, 20, p / 150, danger ? 0xc0392b : GREEN);
        T(l, x + colW - 6, ry + 26, `${p}%`, 22, INK_S, true).setOrigin(1, 0);
      }
    });
  };
  const att = s.cong > 0 ? ENEMIES.map(e => ({ e, p: counterPct(s, e) })).sort((a, b) => (b.p ?? -1) - (a.p ?? -1)) : [];
  const def = ENEMIES.filter(e => e.cong > 0).map(e => ({ e, p: counterPct(e, s) })).sort((a, b) => (b.p ?? -1) - (a.p ?? -1));
  col(24, `${s.name} đánh ai`, att, false);
  col(24 + colW + 20, `Ai đánh ${s.name.toLowerCase()}`, def, true);
}

/** Tab Cường hoá (D-236): cấp binh chủng 1 tới 10, mỗi cấp +3% máu và Công; trần theo vùng; giá từng cấp; thăng hạng ở cấp 4 và 7 (D-077) chưa có. */
function drawUpgrade(l: LobbyScene, s: Species, y: number) {
  const [lv] = lvOf(s.id), cap = levelCapNow();
  const box = Math.min(390, H - 170 - y);
  note(l, 24, y, W - 48, box);
  T(l, 48, y + 20, `${s.kind}: cấp ${lv} / ${LEVEL_MAX}`, 30, INK_S, true);
  T(l, W - 48, y + 26, `🌱 ${n(loadSeeds())}`, 26, INK_S, true).setOrigin(1, 0);
  const dx = (W - 96 - 40) / 9;
  for (let i = 1; i <= LEVEL_MAX; i++) { // chấm vàng là cấp đã có; chấm xám là nâng được ở vùng này; chấm sẫm chữ nhạt là quá trần; viền đỏ là cấp thăng hạng
    const cx = 68 + (i - 1) * dx, cy = y + 96;
    l.layer.add(l.add.circle(cx, cy, 20, i <= lv ? GOLD : i <= cap ? TRACK : 0xcfc2a6).setStrokeStyle(PROMOTE_AT.includes(i) ? 4 : 3, PROMOTE_AT.includes(i) ? 0xc0392b : INK));
    T(l, cx, cy, String(i), 18, i > cap ? SUB_S : INK_S, true).setOrigin(0.5);
  }
  const what = s.kind === 'Máy bay vận chuyển' ? 'Máu' : 'Máu và Công';
  const lines = [
    lv > 1 ? `Đang cộng: ${what} +${pct(bonusAt(lv))} cho mọi đội ${s.name.toLowerCase()}` : `Cấp 1: chưa cộng gì; mỗi cấp thêm ${what} +3%`,
    lv < LEVEL_MAX ? `Cấp kế: +${pct(bonusAt(lv + 1))}, giá 🌱 ${n(LEVEL_PRICE[lv + 1])}` : 'Đã cấp tối đa',
    `Trần ở vùng ${reachRegion()}: cấp ${cap} (vùng 2, 3 trần 3; cứ hai vùng thêm 1)`,
    'Cấp 4 và 7: thăng hạng, chọn nhánh (chưa có trong game)',
    'Thắng máy được 🌱: Thường 100, Khó 150, Siêu khó 200; chơi lại màn cũ cũng được',
  ];
  lines.forEach((t2, i) => T(l, 48, y + 140 + i * 46, '• ' + t2, 22, INK_S, false, { wordWrap: { width: W - 120 } }));
  if (!boardOpen()) T(l, 48, y + 140 + lines.length * 46, 'Cấp binh chủng có tác dụng từ màn 3.', 22, SUB_S);
}

/** Bảng sao đã mở cho người chơi chưa: từ màn 3 vùng 1 (D-080). */
export const boardOpen = () => reach() >= 3;
/** Có ô nào nâng được ngay không (chấm đỏ ở tab Bầy thú). */
export const canUpgradeAny = (): boolean => {
  if (MINE.some(s => lvOf(s.id)[1])) return true; // lên cấp binh chủng được (D-236)
  if (!boardOpen()) return false;
  const ups = loadUps(), stars = totalStars();
  return SLOTS.some(s => canUpgrade(s, ups, stars).ok);
};

/** Bảng sao (mock 20; D-084, D-085, D-087, D-088, D-091, D-234): cấp chỉ huy, sao trong túi, các ô nâng theo thẻ, kỹ năng. Mọi số là số thật. */
function drawStarBoard(l: LobbyScene) {
  const stars = totalStars(), ups = loadUps(), pr = progress(stars), lv = pr.level, open = boardOpen();
  const pocket = pocketOf(stars, ups);
  let y = 222;
  // Thẻ cấp chỉ huy
  note(l, 24, y, W - 48, 172);
  l.layer.add(l.add.circle(100, y + 86, 52, GOLD).setStrokeStyle(4, INK));
  T(l, 100, y + 86, String(lv), 50, INK_S, true).setOrigin(0.5);
  T(l, 176, y + 20, 'Cấp chỉ huy', 30, INK_S, true);
  T(l, W - 48, y + 22, `Túi ⭐ ${pocket}`, 28, INK_S, true).setOrigin(1, 0);
  bar(l, 176, y + 66, W - 240, 24, pr.need ? pr.have / pr.need : 1, GOLD);
  if (pr.need) {
    T(l, 176, y + 100, `Đã kiếm ⭐ ${stars} · còn ⭐ ${pr.need - pr.have} tới cấp ${lv + 1}`, 22, SUB_S);
    const next = rewardsAt(lv + 1).join(' · ');
    if (next) T(l, 176, y + 130, `Cấp ${lv + 1} mở: ${next}`, 22, INK_S, true, { wordWrap: { width: W - 240 } });
  } else T(l, 176, y + 100, `Đã kiếm ⭐ ${stars} · đủ cấp ${MAX_LEVEL}`, 22, SUB_S);
  y += 196;
  if (!open) {
    note(l, 24, y, W - 48, 150);
    T(l, 48, y + 24, '🔒 Bảng sao mở khi tới màn 3', 28, INK_S, true);
    T(l, 48, y + 70, 'Màn 1 và 2 chơi trên số gốc để học luật.\nSao của hai màn đó vẫn được tính.', 24, SUB_S);
    return;
  }
  // Thẻ chọn nhóm (năm binh chủng, lương thực, xăng) và kỹ năng
  const tabs: string[] = [...GROUPS, 'Kỹ năng'];
  if (!tabs.includes(l.bt.sub)) l.bt.sub = tabs[0];
  let x = 24;
  for (const k of tabs) {
    const probe = l.add.text(0, 0, k, txt(24, INK_S, true)); const w = probe.width + 36; probe.destroy();
    if (x + w > W - 24) { x = 24; y += 66; }
    const r = { x, y, w, h: 56 }, on = l.bt.sub === k;
    l.layer.add(l.add.graphics().fillStyle(on ? GOLD : CREAM, 1).fillRoundedRect(r.x, r.y, r.w, r.h, 28).lineStyle(3, INK, 1).strokeRoundedRect(r.x, r.y, r.w, r.h, 28));
    T(l, r.x + r.w / 2, r.y + r.h / 2, k, 24, INK_S, true).setOrigin(0.5);
    l.hit(r, 'sao-the-' + k, () => { l.bt.sub = k; l.bt.reset = false; l.draw(); });
    x += w + 10;
  }
  y += 76;
  if (l.bt.sub === 'Kỹ năng') return drawSkills(l, y, lv);
  const rows = SLOTS.filter(s => s.group === l.bt.sub);
  const rh = Math.min(96, Math.floor((H - TABBAR_H - 110 - y) / Math.max(rows.length, 1)));
  rows.forEach((s, i) => slotRow(l, s, y + i * rh, rh, ups, stars, lv));
  y += rows.length * rh + 6;
  // Đặt lại: trả hết sao đã tiêu về túi (đổi ý miễn phí, như đổi nhánh ở D-077)
  const spent = spentOf(ups);
  pbtn(l, { x: 24, y, w: 380, h: 70 }, l.bt.reset ? `Chạm lần nữa: trả ⭐ ${spent}` : '↺ Đặt lại bảng', 'sao-dat-lai', () => {
    if (!spent) return l.say('Chưa nâng ô nào.');
    if (!l.bt.reset) { l.bt.reset = true; return l.draw(); }
    saveUps({}); l.bt.reset = false; l.say(`Đã trả ⭐ ${spent} về túi.`);
  }, { size: 24, fill: l.bt.reset ? 0xf6c7bf : CREAM, enabled: spent > 0 });
  T(l, 428, y + 35, spent ? `đã tiêu ⭐ ${spent}` : 'chưa tiêu sao nào', 22, SUB_S).setOrigin(0, 0.5);
}

/** Một hàng ô nâng: hình, tên, các chấm lần nâng (vàng là đã nâng, nhạt là tầng chưa mở), số đang cộng, nút giá. */
function slotRow(l: LobbyScene, s: Slot, ry: number, rh: number, ups: Ups, stars: number, lv: number) {
  const n = ups[s.id] ?? 0, cap = capOf(s, lv), locked = cap === 0, h = rh - 10, c = canUpgrade(s, ups, stars);
  l.layer.add(l.add.graphics().fillStyle(locked ? 0xe9dfc8 : CREAM, 1).fillRoundedRect(24, ry, W - 48, h, 16).lineStyle(3, INK, 1).strokeRoundedRect(24, ry, W - 48, h, 16));
  T(l, 44, ry + h / 2, locked ? '🔒' : s.icon, 32).setOrigin(0, 0.5);
  T(l, 100, ry + 8, s.name, 24, locked ? SUB_S : INK_S, true);
  if (locked) {
    T(l, 100, ry + h - 34, s.per, 20, SUB_S);
    T(l, W - 44, ry + h / 2, `mở ở cấp ${s.open1}`, 22, SUB_S, true).setOrigin(1, 0.5);
    return;
  }
  const py = ry + h - 18;
  for (let d = 0; d < s.max; d++) l.layer.add(l.add.circle(108 + d * 22, py, 8, d < n ? GOLD : d < cap ? TRACK : 0xf3ead6).setStrokeStyle(2, d < cap ? INK : 0xcdbf9f));
  T(l, 108 + s.max * 22 + 6, py - 12, n ? s.value(n) : s.per, 22, n ? '#2f8f3a' : SUB_S, !!n);
  const br = { x: W - 150, y: ry + (h - 56) / 2, w: 110, h: 56 };
  if (n >= s.max) T(l, W - 44, ry + h / 2, '✓ đủ', 24, '#2f8f3a', true).setOrigin(1, 0.5);
  else if (n >= cap) T(l, W - 44, ry + h / 2, `🔒 cấp ${s.open2}`, 22, SUB_S, true).setOrigin(1, 0.5);
  else pbtn(l, br, `⭐ ${c.cost || upgradeCost(n + 1)}`, 'sao-' + s.id, () => {
    const now = loadUps(), cc = canUpgrade(s, now, totalStars());
    if (!cc.ok) return l.say(cc.why);
    now[s.id] = (now[s.id] ?? 0) + 1;
    saveUps(now); l.bt.reset = false; l.draw();
  }, { size: 24, fill: c.ok ? GOLD : 0xe9dfc8, color: c.ok ? INK_S : SUB_S });
}

/** Thẻ Kỹ năng (D-091, D-235): mở mỗi 5 cấp. Chạm kỹ năng đã mở để mang hoặc bỏ (hết ô thì thay kỹ năng mang lâu nhất), kèm câu đọc tác dụng. */
function drawSkills(l: LobbyScene, y: number, lv: number) {
  const stars = totalStars(), slots = carrySlots(lv), carried = carriedSkills(stars);
  const names = carried.map(id => SKILLS.find(k => k.id === id)?.name).filter(Boolean).join(', ');
  T(l, 24, y, `Đang mang ${carried.length}/${slots}${names ? ': ' + names : ''}`, 24, INK_S, true).setWordWrapWidth(W - 48);
  y += carried.length > 2 ? 84 : 48;
  let x = 24;
  for (const k of SKILLS) {
    const on = lv >= k.level, mang = carried.includes(k.id);
    const label = `${mang ? '★' : on ? '✓' : '🔒'} ${k.name}${on ? '' : ` · cấp ${k.level}`}`;
    const probe = l.add.text(0, 0, label, txt(22, INK_S, true)); const w = probe.width + 28; probe.destroy();
    if (x + w > W - 24) { x = 24; y += 58; }
    const r = { x, y, w, h: 48 };
    l.layer.add(l.add.graphics().fillStyle(mang ? GOLD : on ? 0xdff2df : 0xe9dfc8, 1).fillRoundedRect(r.x, r.y, r.w, r.h, 24).lineStyle(mang ? 4 : 3, INK, 1).strokeRoundedRect(r.x, r.y, r.w, r.h, 24));
    T(l, r.x + r.w / 2, r.y + r.h / 2, label, 22, on ? INK_S : SUB_S, true).setOrigin(0.5);
    const kind = k.active ? 'chủ động, một lần mỗi trận' : 'bị động';
    l.hit(r, 'ky-nang-' + k.level, () => {
      if (!on) return l.say(`${k.name} (${kind}, mở ở cấp ${k.level}): ${k.text}`);
      if (!slots) return l.say(`${k.name}: ${k.text}. Ô mang đầu tiên mở ở cấp ${CARRY_AT[0]}.`);
      const now = toggleCarry(k.id, stars);
      l.draw();
      l.say(now.includes(k.id) ? `Mang ${k.name} (${kind}): ${k.text}` : `Bỏ ${k.name} ra.`);
    });
    x += w + 8;
  }
  y += 76;
  T(l, 24, y, `Ô mang kỹ năng: ${slots}/${CARRY_AT.length} (mở ở cấp ${CARRY_AT.join(', ')})`, 24, INK_S, true);
  T(l, 24, y + 40, 'Chạm kỹ năng đã mở để mang hoặc bỏ. Hết ô thì thay kỹ năng mang lâu nhất. Kỹ năng có tác dụng từ màn 3.', 22, SUB_S).setWordWrapWidth(W - 48);
}

// ---------- tab Nhiệm vụ (mock 21, mẫu) ----------
export function drawQuests(l: LobbyScene) {
  paperBg(l);
  header(l, 'Nhiệm vụ');
  T(l, W - 24, 52, 'làm mới sau 6:12:40', 24, SUB_S, true).setOrigin(1, 0);
  seg(l, 24, 118, W - 48, 80, [['Hôm nay', 'nv-ngay', true, () => l.say(MAU)], ['Tuần này', 'nv-tuan', false, () => l.say(MAU)]]);
  let y = 222;
  note(l, 24, y, W - 48, 150);
  T(l, 48, y + 22, 'Điểm hôm nay', 28, INK_S, true);
  T(l, W - 48, y + 22, '60 / 100', 28, INK_S, true).setOrigin(1, 0);
  bar(l, 48, y + 92, W - 120, 26, 0.6, GOLD);
  [[0.14, '✓', 0xdff2df], [0.44, '🎁', CREAM], [1, '🧰', CREAM]].forEach(([f, ic, fill]) => {
    const cx = 48 + (W - 120) * (f as number);
    l.layer.add(l.add.circle(cx, y + 105, 30, fill as number).setStrokeStyle(3, INK));
    T(l, cx, y + 105, ic as string, 28).setOrigin(0.5);
  });
  y += 180;
  const quests: [string, number, number, string, 'nhan' | 'xong' | ''][] = [
    ['Thắng 2 trận', 2, 2, '🪙 100', 'nhan'], ['Chiếm 3 nhà', 3, 3, '🌱 30', 'nhan'], ['Gọi 5 đội kiến', 3, 5, '🪙 60', ''],
    ['Quét nhanh 1 lần', 0, 1, '🌱 20', ''], ['Mở game', 1, 1, '⚡ 10', 'xong'],
  ];
  const rh = Math.min(110, (H - TABBAR_H - 20 - y) / quests.length);
  quests.forEach(([name, a, b, reward, st], i) => {
    const ry = y + i * rh;
    l.layer.add(l.add.graphics().fillStyle(st === 'xong' ? 0xe9dfc8 : CREAM, 1).fillRoundedRect(24, ry, W - 48, rh - 14, 18).lineStyle(3, INK, 1).strokeRoundedRect(24, ry, W - 48, rh - 14, 18));
    T(l, 48, ry + 12, name, 26, st === 'xong' ? SUB_S : INK_S, true);
    bar(l, 48, ry + rh - 46, 260, 20, a / b);
    T(l, 322, ry + rh - 52, `${a}/${b}`, 22, SUB_S, true);
    T(l, W - 230, ry + 14, reward, 24, INK_S, true).setOrigin(1, 0);
    if (st === 'nhan') pbtn(l, { x: W - 210, y: ry + (rh - 14) / 2 - 30, w: 160, h: 60 }, 'Nhận', 'nhan-' + i, () => l.say(MAU), { fill: GREEN, color: '#ffffff', size: 26 });
    else if (st === 'xong') T(l, W - 130, ry + (rh - 14) / 2, '✓ đã nhận', 22, SUB_S, true).setOrigin(0.5);
  });
  stamp(l, 350, 64);
}

// ---------- tab Shop (mock 22, mẫu) ----------
export function drawShop(l: LobbyScene) {
  paperBg(l);
  header(l, 'Shop');
  chip(l, W - 24, 34, `🪙 ${n(SAMPLE.xu)}`, true);
  let y = 122;
  note(l, 24, y, W - 48, 110);
  T(l, 48, y + 16, 'Hàng hôm nay', 28, INK_S, true);
  T(l, 48, y + 58, 'chỉ bán bằng xu kiếm trong game', 22, SUB_S);
  T(l, W - 48, y + 40, 'đổi sau 6:12:40', 22, SUB_S, true).setOrigin(1, 0);
  y += 136;
  const items: [string, string, string, number, boolean][] = [
    ['🌱', 'Túi hạt giống nhỏ', '+50 hạt giống', 300, false], ['🌱', 'Bao hạt giống', '+200 hạt giống', 1000, false],
    ['🌶️', 'Ớt cay', 'một đội +Công trong 1 lượt', 400, false], ['🍯', 'Hũ mật', 'hồi máu một đội', 400, false],
    ['🧢', 'Mũ nắp chai đỏ', 'trang phục cho kiến', 800, true],
  ];
  const gap = 18, cw = (W - 48 - gap) / 2, ch = Math.min(260, (H - TABBAR_H - 20 - y - 2 * gap) / 3);
  items.forEach(([ic, name, desc, price, het], i) => {
    const cx = 24 + (i % 2) * (cw + gap), cy = y + Math.floor(i / 2) * (ch + gap);
    l.layer.add(l.add.graphics().fillStyle(INK, 1).fillRoundedRect(cx + 4, cy + 6, cw, ch, 20).fillStyle(het ? 0xe9dfc8 : CREAM, 1).fillRoundedRect(cx, cy, cw, ch, 20).lineStyle(4, INK, 1).strokeRoundedRect(cx, cy, cw, ch, 20));
    T(l, cx + 28, cy + 20, ic, 56);
    T(l, cx + 110, cy + 24, name, 24, INK_S, true, { wordWrap: { width: cw - 130 } });
    T(l, cx + 24, cy + 100, desc, 22, SUB_S, false, { wordWrap: { width: cw - 48 } });
    pbtn(l, { x: cx + 24, y: cy + ch - 82, w: cw - 48, h: 60 }, het ? 'Hết' : `🪙 ${n(price)}`, 'mua-' + i, () => l.say(MAU), { fill: het ? 0xe9dfc8 : GOLD, size: 24, enabled: !het });
  });
  stamp(l, W / 2 - 30, 64);
}

// ---------- bảng nổi Quà mỗi ngày (mock 23) và Quảng cáo (mẫu) ----------
function popup(l: LobbyScene, h: number) {
  l.shade();
  const x = 32, w = W - 64, y = Math.max(60, (H - TABBAR_H - h) / 2);
  l.layer.add(l.add.graphics().fillStyle(INK, 1).fillRoundedRect(x + 6, y + 8, w, h, 28).fillStyle(PAPER, 1).fillRoundedRect(x, y, w, h, 28).lineStyle(5, INK, 1).strokeRoundedRect(x, y, w, h, 28));
  l.layer.add(l.add.rectangle(x, y, w, h, 0, 0).setOrigin(0).setInteractive()); // chạm trong bảng không đóng bảng
  pbtn(l, { x: x + w - 100, y: y + 20, w: 76, h: 76 }, '✕', 'popup-close', () => l.setMode('home'), { size: 34, round: 38 });
  return { x, y, w };
}

export function drawGift(l: LobbyScene) {
  const { x, y, w } = popup(l, 620);
  T(l, x + 32, y + 30, 'Quà mỗi ngày', 40, INK_S, true);
  T(l, x + 32, y + 88, 'Lỡ một ngày cũng không mất chuỗi', 24, SUB_S);
  const days: [string, string, 'ok' | 'nay' | '' | 'big'][] = [['🌱', '30', 'ok'], ['🪙', '200', 'ok'], ['⚡', '20', 'ok'], ['🌱', '50', 'nay'], ['🪙', '300', ''], ['🌱', '100', ''], ['🎁', 'Rương', 'big']];
  const gap = 14, cw = (w - 64 - 3 * gap) / 4, ch = 150;
  days.forEach(([ic, v, st], i) => {
    const big = st === 'big', col = big ? 3 : i % 4, row = big ? 1 : Math.floor(i / 4);
    const cx = x + 32 + col * (cw + gap), cy = y + 140 + row * (ch + gap), ww = cw;
    const fill = st === 'ok' ? 0xdff2df : st === 'nay' ? GOLD : CREAM;
    l.layer.add(l.add.graphics().fillStyle(fill, 1).fillRoundedRect(cx, cy, ww, ch, 16).lineStyle(st === 'nay' ? 5 : 3, INK, 1).strokeRoundedRect(cx, cy, ww, ch, 16));
    T(l, cx + ww / 2, cy + 22, `Ngày ${i + 1}`, 20, SUB_S, true).setOrigin(0.5, 0);
    T(l, cx + ww / 2, cy + 74, ic, 40).setOrigin(0.5);
    T(l, cx + ww / 2, cy + 108, st === 'ok' ? '✓' : v, 22, INK_S, true).setOrigin(0.5, 0);
  });
  pbtn(l, { x: x + 32, y: y + 500, w: w - 64, h: 92 }, 'Nhận 🌱 50', 'nhan-qua', () => l.say(MAU), { fill: GREEN, color: '#ffffff', size: 34 });
  stamp(l, x + w - 190, y + 50);
}

export function drawAd(l: LobbyScene) {
  const { x, y, w } = popup(l, 520);
  l.layer.add(l.add.circle(W / 2, y + 20, 60, 0xf5b82e).setStrokeStyle(5, INK));
  T(l, W / 2, y + 20, '📺', 56).setOrigin(0.5);
  T(l, W / 2, y + 110, 'Xem quảng cáo nhận thưởng', 34, INK_S, true).setOrigin(0.5, 0);
  T(l, W / 2, y + 166, 'Luôn tự nguyện, không tự bật lên (I-303)', 22, SUB_S).setOrigin(0.5, 0);
  T(l, W / 2, y + 220, `+20 ⚡ thể lực`, 34, INK_S, true).setOrigin(0.5, 0);
  T(l, W / 2, y + 270, 'còn 2 lần hôm nay', 22, SUB_S).setOrigin(0.5, 0);
  pbtn(l, { x: x + 32, y: y + 320, w: w - 64, h: 84 }, '📺 Xem quảng cáo', 'xem-qc', () => l.say(MAU), { fill: 0xf5b82e, size: 30 });
  pbtn(l, { x: x + 32, y: y + 420, w: w - 64, h: 72 }, 'Để sau', 'de-sau', () => l.setMode('home'), { size: 26 });
  stamp(l, x + 110, y + 50);
}

/** Câu báo nhỏ ở cuối màn hình, tự tắt (bản mẫu, loài chưa mở, ...). */
export function drawToast(l: LobbyScene, msg: string) {
  const t = l.add.text(W / 2, 0, msg, { ...txt(24, '#ffffff', true), fontFamily: `${FONT}, ${EMOJI}`, align: 'center', wordWrap: { width: W - 120 } }).setOrigin(0.5, 0);
  const y = H - TABBAR_H - 40 - t.height;
  t.y = y;
  l.layer.add([l.add.graphics().fillStyle(0x1f2328, 0.94).fillRoundedRect(40, y - 18, W - 80, t.height + 36, 22), t]);
}
