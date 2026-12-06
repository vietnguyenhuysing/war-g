// Các trang của sảnh bản đầy đủ (mock 4, 17 đến 23 ở trang Mock màn hình; D-224): thanh tab, Bầy thú (Đội nhà + Sổ tay Ngoài vườn + Bảng sao), Nhiệm vụ, Shop, bảng Quà, bảng Quảng cáo.
// Phần chưa có hệ thống (xu, nhiệm vụ, shop, quà, quảng cáo) giữ nguyên bản mẫu theo yêu cầu chủ dự án; chạm nút của các phần đó chỉ báo là bản mẫu.
import type Phaser from 'phaser';
import { COLOR, EMOJI, FONT, H, W, txt } from './BattleScene';
import { RULES, SIDE_NAME, SPECIES, Side, Species, TERRAIN, applyBoost } from '../core/data';
import { STAGES, boostNow, levelCapNow, reachRegion, totalStars, wonSet } from '../core/maps';
import { LEVEL_MAX, LEVEL_PRICE, PROMOTE_AT, bonusAt, canLevel, levelOf, levelUp, loadLevels, loadSeeds } from '../core/hatgiong';
import { counterPct } from '../core/rules';
import { CARRY_AT, GROUPS, MAX_LEVEL, SKILLS, SLOTS, Slot, Ups, canUpgrade, capOf, carriedSkills, carrySlots, toggleCarry, loadUps, pocketOf, progress, rewardsAt, saveUps, spentOf, upgradeCost } from '../core/chihuy';
import type { LobbyScene } from './LobbyScene';

export type Page = 'di' | 'bay-thu' | 'nhiem-vu' | 'shop';
export type Rect = { x: number; y: number; w: number; h: number };
export const TABBAR_H = 128;

export const PAPER = 0xf7ecd3, CREAM = 0xfffaf0, NOTE = 0xfff5c2, INK = 0x2a1a10, INK_S = '#2a1a10', SUB_S = '#705f48', TRACK = 0xe2d3b4;
export const GOLD = 0xf5c542, GREEN = 0x2ea043, GREEN_DK = 0x1a7f37, BLUE = 0x3d7be0, BLUE_DK = 0x2458b3, RED = 0xe0523d;
const MAU = 'Bản mẫu: phần này chưa có trong game, số chỉ để xem trước.';

/** Số mẫu cho các hệ thống chưa có (theo mock). */
export const SAMPLE = { xu: 1250 };
const n = (v: number) => v.toLocaleString('vi-VN');

// ---------- nét vẽ dùng chung (vẽ viền bằng hai lớp fillRoundedRect để không bị cựa 1px bên trái trên WebGL) ----------
export function inkBox(g: Phaser.GameObjects.Graphics, x: number, y: number, w: number, h: number, round: number, fill: number, border = 4, shadow = 5, shadowColor = INK, shadowAlpha = 1) {
  if (shadow > 0) g.fillStyle(shadowColor, shadowAlpha).fillRoundedRect(x, y + shadow, w, h, round);
  g.fillStyle(INK, 1).fillRoundedRect(x, y, w, h, round);
  g.fillStyle(fill, 1).fillRoundedRect(x + border, y + border, w - 2 * border, h - 2 * border, Math.max(4, round - border));
  return g;
}

export function T(l: LobbyScene, x: number, y: number, s: string, size: number, color = INK_S, bold = false, extra: Phaser.Types.GameObjects.Text.TextStyle = {}) {
  const o = l.add.text(x, y, s, { ...txt(size, color, bold), fontFamily: `${FONT}, ${EMOJI}`, ...extra });
  l.layer.add(o);
  return o;
}

/** Nút nền giấy viền mực, mép dưới đậm như kẹo. */
export function pbtn(l: LobbyScene, r: Rect, label: string, name: string, cb: () => void, o: { fill?: number; color?: string; size?: number; round?: number; enabled?: boolean; shadow?: number } = {}) {
  const en = o.enabled ?? true, round = o.round ?? 22, shadow = o.shadow ?? 5;
  const g = inkBox(l.add.graphics(), r.x, r.y, r.w, r.h, round, en ? o.fill ?? CREAM : 0xe9dfc8, 4, en ? shadow : 2);
  l.layer.add(g);
  T(l, r.x + r.w / 2, r.y + r.h / 2, label, o.size ?? 28, en ? o.color ?? INK_S : '#9c8b70', true, { align: 'center' }).setOrigin(0.5);
  if (en) l.hit(r, name, cb);
  else l.rects[name] = r;
}

/** Viên số liệu (thể lực, xu, hạt giống, sao); trả về bề rộng. */
export function chip(l: LobbyScene, x: number, y: number, s: string, right = false) {
  const t = l.add.text(0, y + 14, s, { ...txt(26, INK_S, true), fontFamily: `${FONT}, ${EMOJI}` });
  const w = t.width + 34;
  const x0 = right ? x - w : x;
  t.x = x0 + 17;
  const g = inkBox(l.add.graphics(), x0, y, w, 62, 31, CREAM, 4, 3);
  l.layer.add([g, t]);
  return w;
}

/** Dấu đỏ "BẢN MẪU" hơi nghiêng như con dấu. */
export function stamp(l: LobbyScene, x: number, y: number, s = 'BẢN MẪU', size = 20) {
  const t = l.add.text(0, 0, s, { ...txt(size, '#c0392b', true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5);
  const w = t.width + 18, h = t.height + 6;
  const g = l.add.graphics().fillStyle(0xc0392b, 1).fillRoundedRect(-w / 2, -h / 2, w, h, 8)
    .fillStyle(0xfff4f0, 0.96).fillRoundedRect(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, 6);
  l.layer.add(l.add.container(x, y, [g, t]).setAngle(-5));
}

/** Thanh chọn nhiều ô (Đội nhà | Ngoài vườn | Bảng sao, ...). */
export function seg(l: LobbyScene, x: number, y: number, w: number, h: number, items: [string, string, boolean, () => void][], fontSize = 25) {
  const cw = w / items.length;
  l.layer.add(inkBox(l.add.graphics(), x, y, w, h, h / 2, TRACK, 4, 3));
  items.forEach(([label, name, on, cb], i) => {
    const r = { x: x + i * cw + 6, y: y + 6, w: cw - 12, h: h - 12 };
    if (on) l.layer.add(inkBox(l.add.graphics(), r.x, r.y, r.w, r.h, r.h / 2, GOLD, 3, 0));
    T(l, r.x + r.w / 2, r.y + r.h / 2, label, fontSize, on ? INK_S : SUB_S, true).setOrigin(0.5);
    l.hit(r, name, cb);
  });
}

/** Nhãn nhỏ bo tròn; trả về bề rộng. */
export function tag(l: LobbyScene, x: number, y: number, s: string, fill = CREAM, size = 22, color = INK_S) {
  const t = l.add.text(x + 14, y + 8, s, { ...txt(size, color, true), fontFamily: `${FONT}, ${EMOJI}` });
  const w = t.width + 28, h = t.height + 16;
  l.layer.add([inkBox(l.add.graphics(), x, y, w, h, h / 2, fill, 3, 0), t]);
  return w;
}

/** Thanh tiến độ. */
function bar(l: LobbyScene, x: number, y: number, w: number, h: number, frac: number, fill = GREEN) {
  const f = Math.max(0, Math.min(1, frac));
  const g = inkBox(l.add.graphics(), x, y, w, h, h / 2, TRACK, 3, 0);
  if (f > 0) g.fillStyle(fill, 1).fillRoundedRect(x + 3, y + 3, Math.max(h - 6, (w - 6) * f), h - 6, Math.max(3, (h - 6) / 2));
  l.layer.add(g);
}

/** Thẻ giấy ghi chú (nền kem hoặc vàng nhạt, viền mực, bóng cứng). */
export function note(l: LobbyScene, x: number, y: number, w: number, h: number, fill = CREAM) {
  l.layer.add(inkBox(l.add.graphics(), x, y, w, h, 22, fill, 4, 6));
}

function paperBg(l: LobbyScene) {
  l.bg.add(l.add.rectangle(0, 0, W, H, PAPER).setOrigin(0));
}

/** Đầu trang: tên trang to bên trái. */
function header(l: LobbyScene, title: string) {
  T(l, 24, 30, title, 50, INK_S, true);
}

// ---------- thanh tab đồng bộ nền kem + đế vàng nổi (mock 4) ----------
export function drawTabBar(l: LobbyScene) {
  const y = H - TABBAR_H;
  const tabs: [Page, string, string, string][] = [
    ['bay-thu', '🐾', 'Bầy thú', canUpgradeAny() ? '!' : ''],
    ['di', '🗺️', 'Đi', ''],
    ['nhiem-vu', '📋', 'Nhiệm vụ', '2'],
    ['shop', '🛒', 'Shop', ''],
  ];
  l.layer.add(l.add.rectangle(0, y, W, TABBAR_H, CREAM).setOrigin(0).setInteractive()); // chạm vào thanh tab không lọt xuống dưới
  l.layer.add(l.add.rectangle(0, y, W, 5, INK).setOrigin(0));
  const tw = W / tabs.length;
  tabs.forEach(([p, ic, label, dot], i) => {
    const x = i * tw, on = l.page === p;
    if (on) {
      // Đế vàng nhô nhẹ lên như mock 4, giúp tab đang mở nổi rõ trên nền kem
      l.layer.add(inkBox(l.add.graphics(), x + 14, y - 10, tw - 28, TABBAR_H - 6, 24, GOLD, 4, 4));
    }
    T(l, x + tw / 2, on ? y + 36 : y + 44, ic, on ? 44 : 38).setOrigin(0.5);
    T(l, x + tw / 2, y + 94, label, 24, on ? INK_S : SUB_S, true).setOrigin(0.5);
    if (dot) { // chấm đỏ: tab Bầy thú là có ô nâng được (thật); Nhiệm vụ giữ nguyên số mẫu
      const dx = x + tw / 2 + 34, dy = on ? y + 12 : y + 22;
      l.layer.add(l.add.circle(dx, dy, 16, RED).setStrokeStyle(3, 0xffffff));
      T(l, dx, dy, dot, 20, '#ffffff', true).setOrigin(0.5);
    }
    l.hit({ x, y, w: tw, h: TABBAR_H }, 'tab-' + p, () => l.openPage(p));
  });
}

// ---------- tab Bầy thú: Đội nhà, Sổ tay Ngoài vườn, Bảng sao ----------
const GROUP: Record<string, string> = { all: 'Tất cả', bo: 'Bộ binh', giap: 'Giáp binh', khong: 'Không binh' };
const groupOf = (kind: string) => (kind === 'Bộ binh' ? 'bo' : kind === 'Xe jeep' || kind === 'Xe tăng' ? 'giap' : 'khong');
/** Loài phe mình (Trong nhà), theo màn bắt đầu có. */
export const MINE = SPECIES.filter(s => s.side === 'trong-nha' && !s.boss).sort((a, b) => a.coTuMan - b.coTuMan);
/** Loài phe địch (Ngoài vườn), gồm cả trùm vùng 1 ở cuối để người chơi tra sổ tay sau khi gặp. */
export const ENEMIES = SPECIES.filter(s => s.side === 'ngoai-vuon').sort((a, b) => a.coTuMan - b.coTuMan || Number(!!a.boss) - Number(!!b.boss));

/** Cấp binh chủng của loài phe mình (D-236) và có lên cấp được ngay không (mũi tên ▲). */
const lvOf = (id: string): [number, boolean] => {
  const s = SPECIES.find(x => x.id === id), lv = loadLevels();
  if (!s || s.side !== 'trong-nha') return [1, false];
  return [levelOf(lv, s.kind), unlocked(s) && canLevel(lv, s.kind, loadSeeds(), levelCapNow()).ok];
};

/** Câu giới thiệu một dòng (I-319), chép từ doc/animals/<loài>.md cho cả hai phe; dùng luôn cho bong bóng thoại ở sảnh. */
export const QUOTE: Record<string, string> = {
  kien: 'Đông, rẻ, và lúc nào cũng đói.',
  cho: 'Sủa trước, hỏi sau.',
  meo: 'Ta không chạy trốn. Ta chạy trước.',
  vet: 'Bắn! Bắn! Bắn! ... Mà bắn cái gì nhỉ?',
  'bo-cau': 'Tin nóng đây! Bom cũng nóng!',
  'chuot-cong': 'Cống ngầm là đường cao tốc của ta.',
  soc: 'Hạt dẻ đây! Bay thẳng vào mặt!',
  'gau-meo': 'Rác của mi là xe tăng của ta.',
  'chim-se': 'Chợ càng đông thì bọn ta càng đông!',
  ngong: 'Công viên này là của ta. Quác!',
  'gau-meo-dau-dan': 'Cả ổ rác này là ngai vàng của ta!',
};

/** Màn xa nhất người chơi đã tới: màn đầu tiên chưa thắng bản Thường. */
const reach = () => { const won = wonSet(); return STAGES.find(b => !won.has(b.id))?.stage ?? 99; };
export const unlocked = (s: Species) => s.coTuMan <= reach();

export function drawBayThu(l: LobbyScene) {
  if (l.bt.detail) return drawSpecies(l, l.bt.detail);
  paperBg(l);
  header(l, 'Bầy thú');
  const w2 = chip(l, W - 24, 32, `⭐ ${pocketOf(totalStars(), loadUps())}`, true);
  chip(l, W - 24 - w2 - 12, 32, `🌱 ${n(loadSeeds())}`, true);
  seg(l, 24, 114, W - 48, 78, [
    ['🏠 Đội nhà', 'bt-loai', l.bt.view === 'loai', () => { l.bt.view = 'loai'; l.draw(); }],
    ['🌿 Ngoài vườn', 'bt-dich', l.bt.view === 'dich', () => { l.bt.view = 'dich'; l.draw(); }],
    ['⭐ Bảng sao', 'bt-sao', l.bt.view === 'sao', () => { l.bt.view = 'sao'; l.draw(); }],
  ], 24);
  if (l.bt.view === 'sao') return drawStarBoard(l);

  const isEnemy = l.bt.view === 'dich';
  // Lọc theo binh chủng (I-315)
  let x = 24;
  for (const [k, label] of Object.entries(GROUP)) {
    const t = T(l, 0, 0, label, 23, INK_S, true);
    const w = t.width + 34; t.destroy();
    const r = { x, y: 210, w, h: 58 };
    l.layer.add(inkBox(l.add.graphics(), r.x, r.y, r.w, r.h, 29, l.bt.filter === k ? GOLD : CREAM, 3, 2));
    T(l, r.x + r.w / 2, r.y + r.h / 2, label, 23, INK_S, true).setOrigin(0.5);
    l.hit(r, 'loc-' + k, () => { l.bt.filter = k; l.draw(); });
    x += w + 10;
  }

  // Lưới thẻ ba cột: Đội nhà (5 loài + ô vùng sau) hoặc Sổ tay Ngoài vườn (6 loài địch vùng 1)
  const pool = isEnemy ? ENEMIES : MINE;
  const list: (Species | string)[] = pool.filter(s => l.bt.filter === 'all' || groupOf(s.kind) === l.bt.filter);
  if (!isEnemy && l.bt.filter === 'all') list.push('Vùng 2', 'Vùng 2', 'Vùng 3', 'Vùng 4');
  const rowsCount = Math.max(1, Math.ceil(list.length / 3));
  const gap = 18, cw = (W - 48 - 2 * gap) / 3, top = 288;
  const availH = H - TABBAR_H - 20 - top - (isEnemy ? 130 : 0);
  const ch = Math.min(246, Math.floor((availH - (rowsCount - 1) * gap) / Math.max(rowsCount, isEnemy ? 2 : 3)));

  list.forEach((s, i) => {
    const cx = 24 + (i % 3) * (cw + gap), cy = top + Math.floor(i / 3) * (ch + gap);
    l.layer.add(inkBox(l.add.graphics(), cx, cy, cw, ch, 20, typeof s !== 'string' && s.boss ? NOTE : CREAM, 4, 5));
    const img = Math.min(132, ch - 96);
    if (typeof s === 'string') {
      T(l, cx + cw / 2, cy + 16 + img / 2, '?', 86, '#c9b893', true).setOrigin(0.5);
      T(l, cx + cw / 2, cy + ch - 64, '???', 25, SUB_S, true).setOrigin(0.5, 0);
      T(l, cx + cw / 2, cy + ch - 34, `🔒 ${s}`, 21, SUB_S, true).setOrigin(0.5, 0);
      return;
    }
    const open = unlocked(s);
    const uy = cy + 16 + img / 2;
    // Đế nhỏ dưới chân để nhận diện tròn (Trong nhà) hay vuông (Ngoài vườn)
    if (open) {
      if (s.side === 'trong-nha') l.layer.add(l.add.ellipse(cx + cw / 2, uy + img * 0.36, img * 0.72, img * 0.24, COLOR['trong-nha']).setStrokeStyle(3, 0xffffff));
      else l.layer.add(l.add.rectangle(cx + cw / 2, uy + img * 0.36, img * 0.68, img * 0.22, COLOR['ngoai-vuon']).setStrokeStyle(3, 0xffffff));
    }
    const im = l.unitImage(s.id, cx + cw / 2, uy, img);
    if (!open) im.setTint(0x2a1a10).setAlpha(0.32); // loài chưa gặp: bóng tối
    l.layer.add(im);
    T(l, cx + cw / 2, cy + ch - 68, open ? s.name : isEnemy ? '???' : s.name, 24, open ? INK_S : SUB_S, true).setOrigin(0.5, 0);
    if (open) {
      if (s.side === 'trong-nha') {
        const [lv, up] = lvOf(s.id);
        T(l, cx + cw / 2, cy + ch - 36, `Cấp ${lv}${up ? ' ▲' : ''}`, 21, up ? '#1a7f37' : SUB_S, true).setOrigin(0.5, 0);
      } else {
        T(l, cx + cw / 2, cy + ch - 36, s.boss ? '👑 Trùm' : s.kind, 20, s.boss ? '#b54708' : '#3d7a37', true).setOrigin(0.5, 0);
      }
    } else T(l, cx + cw / 2, cy + ch - 36, `🔒 Màn ${s.coTuMan}`, 21, SUB_S, true).setOrigin(0.5, 0);
    l.hit({ x: cx, y: cy, w: cw, h: ch }, 'card-' + s.id, () => {
      if (!open) return l.say(isEnemy ? `Chạm trán đối thủ này ở màn ${s.coTuMan}.` : `${s.name} mở ở màn ${s.coTuMan}.`);
      l.bt.detail = s.id; l.bt.dtab = 'chi-so'; l.draw();
    });
  });

  // Hộp hướng dẫn nhỏ dưới sổ tay Ngoài vườn để lấp khoảng trống có ích
  if (isEnemy) {
    const tipY = top + rowsCount * (ch + gap) + 6;
    if (H - TABBAR_H - tipY >= 104) {
      const th = Math.min(116, H - TABBAR_H - tipY - 14);
      note(l, 24, tipY, W - 48, th, NOTE);
      T(l, 44, tipY + 16, '🌿 Sổ tay đối thủ Ngoài vườn', 24, INK_S, true);
      T(l, 44, tipY + 52, 'Chạm loài đã gặp để xem chỉ số và biết quân nào của bạn khắc chế nó mạnh nhất.', 21, SUB_S, false, { wordWrap: { width: W - 88 } });
    }
  }
}

/** Tìm quân phe mình khắc chế một loài địch tốt nhất (để nhắc ở chân trang chi tiết địch). */
function bestCounterFor(enemy: Species): { sp: Species; pct: number } | null {
  let best: { sp: Species; pct: number } | null = null;
  for (const m of MINE) {
    if (!m.cong) continue;
    const p = counterPct(m, enemy);
    if (p !== null && (!best || p > best.pct)) best = { sp: m, pct: p };
  }
  return best;
}

/** Trang chi tiết loài (mock 18, 19): dùng chung cho cả Đội nhà (3 tab + thanh Nâng) và Ngoài vườn (2 tab + thanh khắc tinh). */
function drawSpecies(l: LobbyScene, id: string) {
  const s = SPECIES.find(x => x.id === id) ?? MINE[0];
  const isMine = s.side === 'trong-nha';
  paperBg(l);
  // Dải nền phía trên: thảm ấm cho phe Trong nhà, sàn/vườn xanh cho phe Ngoài vườn
  const k = l.art(isMine ? 'tham' : 'san'), TOP = 286;
  for (let x = 0; x < W; x += 150) {
    if (k) l.bg.add(l.add.image(x, 0, k).setOrigin(0).setDisplaySize(150, 150));
    if (k) l.bg.add(l.add.image(x, 150, k).setOrigin(0).setDisplaySize(150, 150));
  }
  if (!k) l.bg.add(l.add.rectangle(0, 0, W, TOP, isMine ? 0xd59a8f : 0xc5dfb8).setOrigin(0));
  else if (!isMine) l.bg.add(l.add.rectangle(0, 0, W, TOP, 0x4f9d47, 0.22).setOrigin(0));
  for (let i = 0; i < 10; i++) l.bg.add(l.add.rectangle(0, TOP - 100 + i * 10, W, 10, PAPER, (i + 1) / 10).setOrigin(0));
  l.bg.add(l.add.rectangle(0, TOP, W, H - TOP, PAPER).setOrigin(0));

  // Nút về và chuyển loài trong cùng phe đã mở (I-316)
  const pool = (isMine ? MINE : ENEMIES).filter(unlocked);
  const idx = Math.max(0, pool.findIndex(x => x.id === s.id));
  pbtn(l, { x: 20, y: 24, w: 88, h: 88 }, '‹', 'back', () => { l.bt.detail = null; l.draw(); }, { size: 48, round: 44 });
  if (pool.length > 1) {
    pbtn(l, { x: W - 208, y: 24, w: 88, h: 88 }, '‹', 'prev', () => { l.bt.detail = pool[(idx - 1 + pool.length) % pool.length].id; l.draw(); }, { size: 48, round: 44 });
    pbtn(l, { x: W - 108, y: 24, w: 88, h: 88 }, '›', 'next', () => { l.bt.detail = pool[(idx + 1) % pool.length].id; l.draw(); }, { size: 48, round: 44 });
  }
  if (isMine) l.layer.add(l.add.ellipse(W / 2, 268, 220, 52, COLOR['trong-nha'], 0.85).setStrokeStyle(4, 0xffffff));
  else l.layer.add(l.add.rectangle(W / 2, 268, 210, 48, COLOR['ngoai-vuon'], 0.88).setStrokeStyle(4, 0xffffff));
  l.layer.add(l.unitImage(s.id, W / 2, 180, 220));

  let y = 304;
  const name = T(l, 24, y, s.name, 48, INK_S, true);
  tag(l, 24 + name.width + 16, y + 10, s.kind);
  if (isMine) {
    const [lv] = lvOf(s.id);
    const lt = l.add.text(0, 0, `Cấp ${lv}`, txt(22, INK_S, true)); const lw = lt.width + 28; lt.destroy();
    tag(l, W - 24 - lw, y + 10, `Cấp ${lv}`, GOLD);
  } else {
    const badge = s.boss ? '👑 Trùm vùng 1' : `🌿 ${SIDE_NAME['ngoai-vuon']}`;
    const lt = l.add.text(0, 0, badge, txt(21, INK_S, true)); const lw = lt.width + 28; lt.destroy();
    tag(l, W - 24 - lw, y + 10, badge, s.boss ? GOLD : 0xdff2df, 21);
  }
  y += 68;
  if (QUOTE[s.id]) y += T(l, 24, y, `"${QUOTE[s.id]}"`, 25, SUB_S, false, { fontStyle: 'italic', wordWrap: { width: W - 48 } }).height + 16;

  if (!isMine && l.bt.dtab === 'cuong-hoa') l.bt.dtab = 'chi-so';
  const tabs: [string, string, boolean, () => void][] = [
    ['Chỉ số', 'dt-chi-so', l.bt.dtab === 'chi-so', () => { l.bt.dtab = 'chi-so'; l.draw(); }],
    ['Khắc chế', 'dt-khac-che', l.bt.dtab === 'khac-che', () => { l.bt.dtab = 'khac-che'; l.draw(); }],
  ];
  if (isMine) tabs.push(['Cường hoá', 'dt-cuong-hoa', l.bt.dtab === 'cuong-hoa', () => { l.bt.dtab = 'cuong-hoa'; l.draw(); }]);
  seg(l, 24, y, W - 48, 76, tabs);
  y += 96;

  if (l.bt.dtab === 'chi-so') drawStats(l, s, y);
  else if (l.bt.dtab === 'khac-che') drawCounters(l, s, y);
  else drawUpgrade(l, s, y);

  // Thanh ghim ở đáy: Phe mình là Nâng cấp hạt giống (D-236); Phe địch là tóm tắt khắc tinh
  const by = H - 148;
  l.layer.add(l.add.rectangle(0, by, W, 148, CREAM).setOrigin(0).setInteractive());
  l.layer.add(l.add.rectangle(0, by, W, 5, INK).setOrigin(0));
  if (!isMine) {
    const best = bestCounterFor(s);
    T(l, 24, by + 24, `${s.boss ? '👑 Trùm giữ ổ' : '🌿 Quân phe Ngoài vườn'} · từ màn ${s.coTuMan}`, 26, INK_S, true);
    T(l, 24, by + 68, best ? `💡 Khắc tinh bên bạn: ${best.sp.name} (${best.sp.kind} · đánh ${best.pct}% sức)` : '💡 Mẹo: dùng hoả lực tập trung để hạ nhanh.', 22, SUB_S, false, { wordWrap: { width: W - 48 } });
    return;
  }
  const [lv] = lvOf(s.id), cap = levelCapNow(), c = canLevel(loadLevels(), s.kind, loadSeeds(), cap);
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

/** Tab Chỉ số: số thật của loài, thanh so với loài thường mạnh nhất cùng chỉ số. */
function drawStats(l: LobbyScene, base: Species, y: number) {
  const all = SPECIES.filter(x => !x.boss);
  const max = (f: (x: Species) => number) => Math.max(...all.map(f));
  const up = base.side === 'trong-nha' && boardOpen() ? boostNow() : null, s = up ? applyBoost(base, up) : base;
  const f1 = (v: number) => String(Math.round(v * 10) / 10), more = (a: number, b: number) => (a > b ? ` (+${f1(a - b)})` : '');
  const rows: [string, string, number][] = [
    ['Máu', `${s.con} con × ${f1(s.mauCon)}${more(s.mauCon, base.mauCon)}`, (s.con * s.mauCon) / max(x => x.con * x.mauCon)],
    ['Công', s.cong ? `${f1(s.cong)} mỗi con${more(s.cong, base.cong)}` : 'không đánh', (s.cong * s.con) / max(x => x.cong * x.con)],
    ['Thủ', `${s.thu}${more(s.thu, base.thu)}`, s.thu / RULES.thuMax],
    ['Bước', s.buoc ? `${s.buoc}` : 'đứng yên', s.buoc / max(x => x.buoc)],
    ['Tầm', s.tam ? `${s.tam}` : '0', s.tam / Math.max(1, max(x => x.tam))],
    ['Né', `${s.ne}%`, s.ne / RULES.neMax],
  ];
  const rh = 54;
  rows.forEach(([k, v, f], i) => {
    const ry = y + i * rh;
    T(l, 24, ry + 6, k, 25, INK_S, true);
    T(l, 126, ry + 6, v, 25, INK_S);
    bar(l, 380, ry + 10, W - 404, 26, f, base.side === 'trong-nha' ? GREEN : 0x4f9d47);
  });
  y += rows.length * rh + 14;
  const walk: Record<string, string> = { Chân: 'Trèo lên đồ đạc, chui gầm', Bánh: 'Không lên đồ đạc, không vào gầm', Xích: 'Không lên đồ đạc, không vào gầm', Bay: 'Bay qua đồ đạc' };
  const tags = base.boss
    ? ['👑 Không rời ổ · không gọi thêm', 'Súng máy bắn quân bay 50% sức']
    : [`🍪 ${n(s.gia)}${s.giaGoc && s.giaGoc > s.gia ? ` (gốc ${n(s.giaGoc)})` : ''} · ⛽ ${s.xang}`, s.chiemNha ? 'Chiếm được nhà' : 'Không chiếm nhà', walk[s.kieuDi] ?? s.kieuDi];
  if (s.cho) tags.push(`Chở ${s.cho} chỗ`);
  if (!base.boss && TERRAIN.tham.cost[s.kieuDi] === 2) tags.push('Đi thảm chậm');
  let x = 24;
  for (const t of tags) {
    const probe = l.add.text(0, 0, t, txt(21, INK_S, true)); const w = probe.width + 28; probe.destroy();
    if (x + w > W - 24) { x = 24; y += 52; }
    x += tag(l, x, y, t, CREAM, 21) + 10;
  }
}

/** Tab Khắc chế (I-318, I-834): hai cột, loài này đánh ai mạnh và ai đánh loài này mạnh (tự chọn phe đối diện). */
function drawCounters(l: LobbyScene, s: Species, y: number) {
  const foes = s.side === 'trong-nha' ? ENEMIES.filter(x => !x.boss) : MINE;
  const colW = (W - 48 - 20) / 2;
  const col = (x: number, title: string, rows: { e: Species; p: number | null }[], danger: boolean) => {
    T(l, x, y, title, 25, INK_S, true);
    const top = y + 44, rh = Math.min(74, (H - 166 - top) / Math.max(1, rows.length));
    const best = Math.max(...rows.map(r => r.p ?? -1));
    if (!rows.length) T(l, x, top, 'Không đánh được ai\n(chỉ chở quân)', 23, SUB_S, false);
    rows.forEach(({ e, p }, i) => {
      const ry = top + i * rh, img = Math.min(58, rh - 8);
      if (danger && p === best && p !== null && p >= 100) l.layer.add(l.add.circle(x + img / 2, ry + img / 2, img / 2 + 6).setStrokeStyle(4, 0xc0392b));
      l.layer.add(l.unitImage(e.id, x + img / 2, ry + img / 2, img));
      T(l, x + img + 12, ry, e.name, 22, INK_S, true);
      if (p === null) T(l, x + img + 12, ry + 28, 'không đánh được', 19, SUB_S);
      else {
        bar(l, x + img + 12, ry + 30, colW - img - 98, 20, p / 150, danger ? 0xc0392b : GREEN);
        T(l, x + colW - 6, ry + 24, `${p}%`, 22, INK_S, true).setOrigin(1, 0);
      }
    });
  };
  const att = s.cong > 0 ? foes.map(e => ({ e, p: counterPct(s, e) })).sort((a, b) => (b.p ?? -1) - (a.p ?? -1)) : [];
  const def = foes.filter(e => e.cong > 0).map(e => ({ e, p: counterPct(e, s) })).sort((a, b) => (b.p ?? -1) - (a.p ?? -1));
  col(24, `${s.name} đánh ai`, att, false);
  col(24 + colW + 20, `Ai đánh ${s.name.toLowerCase()}`, def, true);
}

/** Tab Cường hoá (D-236): đo chiều cao chữ thật trước khi vẽ khung giấy note nên không bao giờ tràn cắt viền đáy. */
function drawUpgrade(l: LobbyScene, s: Species, y: number) {
  const [lv] = lvOf(s.id), cap = levelCapNow();
  const what = s.kind === 'Máy bay vận chuyển' ? 'Máu' : 'Máu và Công';
  const lines = [
    lv > 1 ? `Đang cộng: ${what} +${pct(bonusAt(lv))} cho mọi đội ${s.name.toLowerCase()}` : `Cấp 1: chưa cộng gì; mỗi cấp thêm ${what} +3%`,
    lv < LEVEL_MAX ? `Cấp kế: +${pct(bonusAt(lv + 1))}, giá 🌱 ${n(LEVEL_PRICE[lv + 1])}` : 'Đã cấp tối đa',
    `Trần vùng ${reachRegion()}: cấp ${cap}; cứ hai vùng +1, tối đa 10`,
    'Cấp 4 và 7: thăng hạng, chọn nhánh (chưa có trong game)',
    'Thắng máy được 🌱: Thường 100, Khó 150, Siêu khó 200; chơi lại màn cũ cũng được',
  ];
  if (!boardOpen()) lines.push('Cấp binh chủng có tác dụng từ màn 3.');

  // Tạo sẵn các dòng chữ để đo chính xác chiều cao khung note
  const texts: Phaser.GameObjects.Text[] = [];
  let ly = y + 132;
  for (const line of lines) {
    const o = l.add.text(48, ly, '• ' + line, { ...txt(21, line.startsWith('Cấp binh chủng') ? SUB_S : INK_S, false), fontFamily: `${FONT}, ${EMOJI}`, wordWrap: { width: W - 96 }, lineSpacing: 2 });
    texts.push(o);
    ly += o.height + 10;
  }
  const boxH = Math.max(260, ly - y + 18);
  note(l, 24, y, W - 48, boxH, CREAM);
  T(l, 48, y + 18, `${s.kind}: cấp ${lv} / ${LEVEL_MAX}`, 29, INK_S, true);
  T(l, W - 48, y + 22, `🌱 ${n(loadSeeds())}`, 25, INK_S, true).setOrigin(1, 0);
  const dx = (W - 96 - 40) / 9;
  for (let i = 1; i <= LEVEL_MAX; i++) {
    const cx = 68 + (i - 1) * dx, cy = y + 90;
    l.layer.add(l.add.circle(cx, cy, 20, i <= lv ? GOLD : i <= cap ? TRACK : 0xcfc2a6).setStrokeStyle(PROMOTE_AT.includes(i) ? 4 : 3, PROMOTE_AT.includes(i) ? 0xc0392b : INK));
    T(l, cx, cy, String(i), 18, i > cap ? SUB_S : INK_S, true).setOrigin(0.5);
  }
  for (const o of texts) l.layer.add(o);

  // Trên máy màn hình dài, lấp khoảng trống bên dưới bằng thẻ nhắc mốc thăng hạng
  const remY = y + boxH + 20, avail = H - 166 - remY;
  if (avail >= 110) {
    note(l, 24, remY, W - 48, Math.min(126, avail), NOTE);
    T(l, 48, remY + 18, '🎖️ Mốc thăng hạng cấp 4 và cấp 7', 24, INK_S, true);
    T(l, 48, remY + 56, 'Vùng sau mở trần cấp 4 sẽ chọn được 1 trong 2 nhánh chuyên hoá trước mỗi trận, đổi nhánh miễn phí.', 21, SUB_S, false, { wordWrap: { width: W - 96 } });
  }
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

/** Bảng sao (mock 20; D-084, D-085, D-087, D-088, D-091, D-234): cấp chỉ huy, sao trong túi, các ô nâng theo thẻ, kỹ năng. */
function drawStarBoard(l: LobbyScene) {
  const stars = totalStars(), ups = loadUps(), pr = progress(stars), lv = pr.level, open = boardOpen();
  const pocket = pocketOf(stars, ups);
  let y = 212;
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
    note(l, 24, y, W - 48, 160, NOTE);
    T(l, 48, y + 26, '🔒 Bảng sao mở khi tới màn 3', 28, INK_S, true);
    T(l, 48, y + 74, 'Màn 1 và 2 chơi trên số gốc để học luật.\nSao của hai màn đó vẫn được tính.', 24, SUB_S);
    return;
  }
  // Thẻ chọn nhóm (năm binh chủng, lương thực, xăng) và kỹ năng
  const tabs: string[] = [...GROUPS, 'Kỹ năng'];
  if (!tabs.includes(l.bt.sub)) l.bt.sub = tabs[0];
  let x = 24;
  for (const k of tabs) {
    const probe = l.add.text(0, 0, k, txt(24, INK_S, true)); const w = probe.width + 36; probe.destroy();
    if (x + w > W - 24) { x = 24; y += 64; }
    const r = { x, y, w, h: 56 }, on = l.bt.sub === k;
    l.layer.add(inkBox(l.add.graphics(), r.x, r.y, r.w, r.h, 28, on ? GOLD : CREAM, 3, 2));
    T(l, r.x + r.w / 2, r.y + r.h / 2, k, 24, INK_S, true).setOrigin(0.5);
    l.hit(r, 'sao-the-' + k, () => { l.bt.sub = k; l.bt.reset = false; l.draw(); });
    x += w + 10;
  }
  y += 74;
  if (l.bt.sub === 'Kỹ năng') return drawSkills(l, y, lv);
  const rows = SLOTS.filter(s => s.group === l.bt.sub);
  const rh = Math.min(96, Math.floor((H - TABBAR_H - 106 - y) / Math.max(rows.length, 1)));
  rows.forEach((s, i) => slotRow(l, s, y + i * rh, rh, ups, stars, lv));
  y += rows.length * rh + 6;
  const spent = spentOf(ups);
  pbtn(l, { x: 24, y, w: 380, h: 70 }, l.bt.reset ? `Chạm lần nữa: trả ⭐ ${spent}` : '↺ Đặt lại bảng', 'sao-dat-lai', () => {
    if (!spent) return l.say('Chưa nâng ô nào.');
    if (!l.bt.reset) { l.bt.reset = true; return l.draw(); }
    saveUps({}); l.bt.reset = false; l.say(`Đã trả ⭐ ${spent} về túi.`);
  }, { size: 24, fill: l.bt.reset ? 0xf6c7bf : CREAM, enabled: spent > 0 });
  T(l, 428, y + 35, spent ? `đã tiêu ⭐ ${spent}` : 'chưa tiêu sao nào', 22, SUB_S).setOrigin(0, 0.5);
}

/** Một hàng ô nâng: hình, tên, các chấm lần nâng, số đang cộng, nút giá. */
function slotRow(l: LobbyScene, s: Slot, ry: number, rh: number, ups: Ups, stars: number, lv: number) {
  const n = ups[s.id] ?? 0, cap = capOf(s, lv), locked = cap === 0, h = rh - 10, c = canUpgrade(s, ups, stars);
  l.layer.add(inkBox(l.add.graphics(), 24, ry, W - 48, h, 16, locked ? 0xe9dfc8 : CREAM, 3, 2));
  T(l, 44, ry + h / 2, locked ? '🔒' : s.icon, 32).setOrigin(0, 0.5);
  T(l, 100, ry + 8, s.name, 24, locked ? SUB_S : INK_S, true);
  if (locked) {
    T(l, 100, ry + h - 34, s.per, 20, SUB_S);
    T(l, W - 44, ry + h / 2, `mở ở cấp ${s.open1}`, 22, SUB_S, true).setOrigin(1, 0.5);
    return;
  }
  const py = ry + h - 18;
  for (let d = 0; d < s.max; d++) l.layer.add(l.add.circle(108 + d * 22, py, 8, d < n ? GOLD : d < cap ? TRACK : 0xf3ead6).setStrokeStyle(2, d < cap ? INK : 0xcdbf9f));
  T(l, 108 + s.max * 22 + 6, py - 12, n ? s.value(n) : s.per, 22, n ? '#1a7f37' : SUB_S, !!n);
  const br = { x: W - 150, y: ry + (h - 56) / 2, w: 110, h: 56 };
  if (n >= s.max) T(l, W - 44, ry + h / 2, '✓ đủ', 24, '#1a7f37', true).setOrigin(1, 0.5);
  else if (n >= cap) T(l, W - 44, ry + h / 2, `🔒 cấp ${s.open2}`, 22, SUB_S, true).setOrigin(1, 0.5);
  else pbtn(l, br, `⭐ ${c.cost || upgradeCost(n + 1)}`, 'sao-' + s.id, () => {
    const now = loadUps(), cc = canUpgrade(s, now, totalStars());
    if (!cc.ok) return l.say(cc.why);
    now[s.id] = (now[s.id] ?? 0) + 1;
    saveUps(now); l.bt.reset = false; l.draw();
  }, { size: 24, fill: c.ok ? GOLD : 0xe9dfc8, color: c.ok ? INK_S : SUB_S, shadow: 3 });
}

/** Thẻ Kỹ năng (D-091, D-235): mở mỗi 5 cấp. Dùng được cả ở Bảng sao và trong khay chọn nhanh trước trận. */
export function drawSkills(l: LobbyScene, y: number, lv: number) {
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
    l.layer.add(inkBox(l.add.graphics(), r.x, r.y, r.w, r.h, 24, mang ? GOLD : on ? 0xdff2df : 0xe9dfc8, mang ? 4 : 3, 2));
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
    l.layer.add(inkBox(l.add.graphics(), 24, ry, W - 48, rh - 14, 18, st === 'xong' ? 0xe9dfc8 : CREAM, 3, 2));
    T(l, 48, ry + 12, name, 26, st === 'xong' ? SUB_S : INK_S, true);
    bar(l, 48, ry + rh - 46, 260, 20, a / b);
    T(l, 322, ry + rh - 52, `${a}/${b}`, 22, SUB_S, true);
    T(l, W - 230, ry + 14, reward, 24, INK_S, true).setOrigin(1, 0);
    if (st === 'nhan') pbtn(l, { x: W - 210, y: ry + (rh - 14) / 2 - 30, w: 160, h: 60 }, 'Nhận', 'nhan-' + i, () => l.say(MAU), { fill: GREEN, color: '#ffffff', size: 26, shadow: 4 });
    else if (st === 'xong') T(l, W - 130, ry + (rh - 14) / 2, '✓ đã nhận', 22, SUB_S, true).setOrigin(0.5);
  });
  stamp(l, 346, 62);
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
    ['🧢', 'Mũ nắp chai xanh', 'trang phục cho kiến', 800, true],
  ];
  const gap = 18, cw = (W - 48 - gap) / 2, ch = Math.min(260, (H - TABBAR_H - 20 - y - 2 * gap) / 3);
  items.forEach(([ic, name, desc, price, het], i) => {
    const cx = 24 + (i % 2) * (cw + gap), cy = y + Math.floor(i / 2) * (ch + gap);
    l.layer.add(inkBox(l.add.graphics(), cx, cy, cw, ch, 20, het ? 0xe9dfc8 : CREAM, 4, 5));
    T(l, cx + 28, cy + 20, ic, 56);
    T(l, cx + 110, cy + 24, name, 24, INK_S, true, { wordWrap: { width: cw - 130 } });
    T(l, cx + 24, cy + 100, desc, 22, SUB_S, false, { wordWrap: { width: cw - 48 } });
    pbtn(l, { x: cx + 24, y: cy + ch - 82, w: cw - 48, h: 60 }, het ? 'Hết' : `🪙 ${n(price)}`, 'mua-' + i, () => l.say(MAU), { fill: het ? 0xe9dfc8 : GOLD, size: 24, enabled: !het, shadow: 4 });
  });
  stamp(l, 290, 62);
}

// ---------- bảng nổi Quà mỗi ngày (bố cục 3 + 3 + 1 Rương ngang, không thủng ô trống) và Quảng cáo (mẫu) ----------
function popup(l: LobbyScene, h: number) {
  l.shade();
  const x = 32, w = W - 64, y = Math.max(48, (H - TABBAR_H - h) / 2);
  l.layer.add(inkBox(l.add.graphics(), x, y, w, h, 28, PAPER, 5, 8));
  l.layer.add(l.add.rectangle(x, y, w, h, 0, 0).setOrigin(0).setInteractive()); // chạm trong bảng không đóng bảng
  pbtn(l, { x: x + w - 104, y: y + 18, w: 80, h: 80 }, '✕', 'popup-close', () => l.setMode('home'), { size: 34, round: 40 });
  return { x, y, w };
}

export function drawGift(l: LobbyScene) {
  const { x, y, w } = popup(l, 680);
  T(l, x + 32, y + 28, 'Quà mỗi ngày', 40, INK_S, true);
  T(l, x + 32, y + 84, 'Lỡ một ngày cũng không mất chuỗi', 23, SUB_S);
  stamp(l, x + w - 210, y + 54);

  const days: [string, string, 'ok' | 'nay' | ''][] = [
    ['🌱', '30', 'ok'], ['🪙', '200', 'ok'], ['⚡', '20', 'ok'],
    ['🌱', '50', 'nay'], ['🪙', '300', ''], ['🌱', '100', ''],
  ];
  const gap = 14, cw = (w - 64 - 2 * gap) / 3, ch = 132;
  days.forEach(([ic, v, st], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const cx = x + 32 + col * (cw + gap), cy = y + 132 + row * (ch + gap);
    const fill = st === 'ok' ? 0xdff2df : st === 'nay' ? GOLD : CREAM;
    l.layer.add(inkBox(l.add.graphics(), cx, cy, cw, ch, 18, fill, st === 'nay' ? 4 : 3, st === 'nay' ? 4 : 2));
    T(l, cx + cw / 2, cy + 16, `Ngày ${i + 1}`, 20, SUB_S, true).setOrigin(0.5, 0);
    T(l, cx + cw / 2, cy + 64, ic, 38).setOrigin(0.5);
    T(l, cx + cw / 2, cy + 94, st === 'ok' ? '✓' : v, 22, INK_S, true).setOrigin(0.5, 0);
  });

  // Ngày 7: thẻ Rương lớn trải ngang cả hàng dưới để cân đối và nổi bật
  const r7y = y + 132 + 2 * (ch + gap), r7w = w - 64, r7h = 104;
  l.layer.add(inkBox(l.add.graphics(), x + 32, r7y, r7w, r7h, 18, NOTE, 4, 4));
  T(l, x + 76, r7y + r7h / 2, '🎁', 48).setOrigin(0.5);
  T(l, x + 126, r7y + 18, 'Ngày 7 · Rương tiếp tế lớn', 25, INK_S, true);
  T(l, x + 126, r7y + 56, 'Thưởng rương hạt giống và xu cuối tuần', 21, SUB_S);

  pbtn(l, { x: x + 32, y: y + 556, w: w - 64, h: 92 }, 'Nhận 🌱 50', 'nhan-qua', () => l.say(MAU), { fill: GREEN, color: '#ffffff', size: 34 });
}

export function drawAd(l: LobbyScene) {
  const { x, y, w } = popup(l, 520);
  l.layer.add(l.add.circle(W / 2, y + 20, 60, 0xf5b82e).setStrokeStyle(5, INK));
  T(l, W / 2, y + 20, '📺', 56).setOrigin(0.5);
  T(l, W / 2, y + 110, 'Xem quảng cáo nhận thưởng', 34, INK_S, true).setOrigin(0.5, 0);
  T(l, W / 2, y + 166, 'Luôn tự nguyện, không bao giờ tự bật lên', 22, SUB_S).setOrigin(0.5, 0);
  T(l, W / 2, y + 220, `+20 ⚡ thể lực`, 34, INK_S, true).setOrigin(0.5, 0);
  T(l, W / 2, y + 270, 'còn 2 lần hôm nay', 22, SUB_S).setOrigin(0.5, 0);
  pbtn(l, { x: x + 32, y: y + 320, w: w - 64, h: 84 }, '📺 Xem quảng cáo', 'xem-qc', () => l.say(MAU), { fill: 0xf5b82e, size: 30 });
  pbtn(l, { x: x + 32, y: y + 420, w: w - 64, h: 72 }, 'Để sau', 'de-sau', () => l.setMode('home'), { size: 26 });
  stamp(l, x + 116, y + 50);
}

/** Câu báo nhỏ ở cuối màn hình, tự tắt (bản mẫu, loài chưa mở, ...). */
export function drawToast(l: LobbyScene, msg: string) {
  const t = l.add.text(W / 2, 0, msg, { ...txt(24, '#fffaf0', true), fontFamily: `${FONT}, ${EMOJI}`, align: 'center', wordWrap: { width: W - 120 } }).setOrigin(0.5, 0);
  const y = H - TABBAR_H - 40 - t.height;
  t.y = y;
  l.layer.add([l.add.graphics().fillStyle(INK, 0.95).fillRoundedRect(40, y - 18, W - 80, t.height + 36, 22), t]);
}
