// Các trang của sảnh bản đầy đủ (mock 4, 17 đến 23 ở trang Mock màn hình; D-224): thanh tab, Bầy thú (Đội nhà + Sổ tay Ngoài vườn + Bảng sao), Nhiệm vụ, Shop, bảng Quà, bảng Quảng cáo.
// Phần chưa có hệ thống (xu, nhiệm vụ, shop, quà, quảng cáo) giữ nguyên bản mẫu theo yêu cầu chủ dự án; chạm nút của các phần đó chỉ báo là bản mẫu.
import type Phaser from 'phaser';
import { COLOR, EMOJI, FONT, H, W, txt } from './BattleScene';
import { RULES, SIDE_NAME, SPECIES, Side, Species, TERRAIN, applyBoost } from '../core/data';
import { STAGES, boostNow, levelCapNow, reachRegion, totalStars, wonSet } from '../core/maps';
import { LEVEL_MAX, LEVEL_PRICE, PROMOTE_AT, bonusAt, canLevel, levelOf, levelUp, loadLevels, loadSeeds } from '../core/hatgiong';
import { counterPct } from '../core/rules';
import { CARRY_AT, GROUPS, MAX_LEVEL, SKILLS, SLOTS, Slot, Ups, TREE, TreeNode, canUpgrade, nodeDone, nodeLock, carriedSkills, carrySlots, toggleCarry, loadUps, pocketOf, progress, rewardsAt, saveUps, spentOf, upgradeCost } from '../core/chihuy';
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
export function seg(l: LobbyScene, x: number, y: number, w: number, h: number, items: [string, string, boolean, () => void, string?][], fontSize = 25) {
  const cw = w / items.length;
  l.layer.add(l.add.graphics().fillStyle(0xdfd2bc, 1).fillRoundedRect(x, y, w, h, h / 2).fillStyle(0xede4d2, 1).fillRoundedRect(x + 2, y + 2, w - 4, h - 4, h / 2 - 2));
  items.forEach(([label, name, on, cb, icon], i) => {
    const r = { x: x + i * cw + 8, y: y + 8, w: cw - 16, h: h - 16 };
    if (on) l.layer.add(l.add.graphics().fillStyle(0xb45309, 1).fillRoundedRect(r.x, r.y + 4, r.w, r.h, r.h / 2).fillStyle(0xfbbf24, 1).fillRoundedRect(r.x, r.y, r.w, r.h, r.h / 2));
    const t = T(l, r.x + r.w / 2, r.y + r.h / 2, label, fontSize, on ? INK_S : SUB_S, true).setOrigin(0.5);
    if (icon) { const isz = Math.round(fontSize * 1.05), gap = 10, tot = isz + gap + t.width; t.x = r.x + r.w / 2 - tot / 2 + isz + gap + t.width / 2; ico(l, icon, r.x + r.w / 2 - tot / 2 + isz / 2, r.y + r.h / 2, isz); }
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

function paperBg(l: LobbyScene, color = PAPER) {
  l.bg.add(l.add.rectangle(0, 0, W, H, color).setOrigin(0));
}

/** Đầu trang: tên trang to bên trái. */
function header(l: LobbyScene, title: string) {
  T(l, 24, 30, title, 50, INK_S, true);
}

// ---------- thanh tab đồng bộ nền kem + đế vàng nổi (mock 4) ----------
export function drawTabBar(l: LobbyScene) {
  const y = H - TABBAR_H;
  const tabs: [Page, string, string, string][] = [
    ['bay-thu', 'paw', 'Bầy thú', canUpgradeAny() ? '!' : ''],
    ['di', 'map', 'Đi', ''],
    ['nhiem-vu', 'quest', 'Nhiệm vụ', '2'],
    ['shop', 'shop', 'Shop', ''],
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
    ico(l, ic, x + tw / 2, on ? y + 40 : y + 46, on ? 52 : 46);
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

/** Đầu trang Bầy thú: tên trang, hạt giống, sao trong túi và thanh chọn Đội nhà | Ngoài vườn | Bảng sao. */
function bayThuHead(l: LobbyScene) {
  header(l, 'Bầy thú');
  bayThuTop(l);
  seg(l, 24, 114, W - 48, 78, [
    ['Đội nhà', 'bt-loai', l.bt.view === 'loai', () => { l.bt.view = 'loai'; l.bt.scroll = 0; l.draw(); }, 'home'],
    ['Ngoài vườn', 'bt-dich', l.bt.view === 'dich', () => { l.bt.view = 'dich'; l.bt.scroll = 0; l.draw(); }, 'leaf'],
    ['Bảng sao', 'bt-sao', l.bt.view === 'sao', () => { l.bt.view = 'sao'; l.bt.auto = true; l.draw(); }, 'star-o'],
  ], 24);
}

export function drawBayThu(l: LobbyScene) {
  if (l.bt.detail) return drawSpecies(l, l.bt.detail);
  paperBg(l, l.bt.view === 'sao' ? SC.canvas : PAPER);
  if (l.bt.view === 'sao') return drawStarBoard(l); // Bảng sao cuộn được: vẽ nội dung trước, đầu trang vẽ đè lên sau
  bayThuHead(l);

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

// ---------- Bảng sao theo gói thiết kế media/giao-dien-nang-cap (D-272) ----------
// Quy ra đơn vị game: màn rộng 720 đơn vị ứng với điện thoại 390 px, nên 1 px thiết kế ≈ 1,85 đơn vị.
const u = (px: number) => Math.round(px * 1.85);
const SC = { canvas: 0xfaf4e6, card: 0xfffdf8, muted: 0xede4d2, locked: 0xf1e8d6, hi: 0xfef9e7, line: 0xdfd1b8, lip: 0xe6dac4, ink: 0x2a1a10,
  gold1: 0xfde047, gold2: 0xfbbf24, gold3: 0xf59e0b, goldLine: 0xb45309, goldLip: 0x92400e, orange: 0xea580c, dim: 0xe4d8c3 };
const SCS = { sub: '#6e5d4f', mute: '#8b7a68', pos: '#15803d', neg: '#b45309', danger: '#dc2626', off: '#9a8a78' };
/** Chữ số đều nét (thay cho tabular-nums, canvas không có): dùng cho số sao, đếm lần nâng, chỉ số. */
const MONO = 'ui-monospace, Consolas, "Courier New", monospace';
/** Tên file icon (art/ui/<tên>.svg) của gói thiết kế; nạp ở LobbyScene.preload. */
export const UI_ICONS = ['bolt', 'coin', 'eye', 'fuel', 'heart', 'home', 'leaf', 'lock', 'map', 'paw', 'quest', 'reset', 'shield', 'shop', 'speed', 'sprout', 'star', 'star-o', 'sword'];
/** Thẻ nhóm: hình, có nằm trong ô pastel không (lương thực, xăng, kỹ năng), màu ô. */
const GROUP_ICON: Record<string, [string, boolean, number]> = {
  'Bộ binh': ['kien', true, 0], 'Xe jeep': ['cho', true, 0], 'Xe tăng': ['meo', true, 0], 'Trực thăng': ['vet', true, 0], 'Máy bay': ['bo-cau', true, 0], // hình đại diện của quân (cùng hình ở thẻ Đội nhà)
  'Lương thực': ['sprout', false, 0xdcfce7], 'Xăng': ['fuel', false, 0xffedd5], 'Kỹ năng': ['bolt', false, 0xf3e8ff],
};

/** Hình SVG đã nạp (icon hoặc hình quân), đặt giữa (cx, cy) với cạnh size; chưa nạp xong thì bỏ qua. */
export function ico(l: LobbyScene, name: string, cx: number, cy: number, size: number, unit = false) {
  const key = (unit ? 'ui-u-' : 'ui-') + name;
  if (!l.textures.exists(key)) return undefined;
  const im = l.add.image(cx, cy, key).setDisplaySize(size, size);
  l.layer.add(im);
  return im;
}

/** Ô bo góc viền mềm, mép dưới nổi (lip) thay cho viền đen dày. */
function sbox(l: LobbyScene, x: number, y: number, w: number, h: number, r: number, fill: number, line = SC.line, bw = 2, lip = SC.lip, lipH = 4) {
  const g = l.add.graphics();
  if (lipH > 0) g.fillStyle(lip, 1).fillRoundedRect(x, y + lipH, w, h, r);
  g.fillStyle(line, 1).fillRoundedRect(x, y, w, h, r);
  g.fillStyle(fill, 1).fillRoundedRect(x + bw, y + bw, w - 2 * bw, h - 2 * bw, Math.max(2, r - bw));
  l.layer.add(g);
}

/** Ô đổ màu thật: vẽ một lần vào canvas rồi dùng lại theo kích thước (Phaser không tô gradient cho ô bo góc). */
function grad(l: LobbyScene, x: number, y: number, w: number, h: number, r: number, a: string, b: string, dir: 'h' | 'v') {
  w = Math.max(2, Math.round(w)); h = Math.round(h);
  const key = `grad-${dir}-${a}-${b}-${w}x${h}-${r}`;
  if (!l.textures.exists(key)) {
    const t = l.textures.createCanvas(key, w, h);
    if (!t) return;
    const c = t.getContext(), g = dir === 'h' ? c.createLinearGradient(0, 0, w, 0) : c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, a); g.addColorStop(1, b);
    c.fillStyle = g; c.beginPath();
    const rr = c as CanvasRenderingContext2D & { roundRect?: (x: number, y: number, w: number, h: number, r: number) => void };
    if (rr.roundRect) rr.roundRect(0, 0, w, h, r); else c.rect(0, 0, w, h);
    c.fill(); t.refresh();
  }
  l.layer.add(l.add.image(x, y, key).setOrigin(0));
}

/** Mũi tên nhỏ (xuống, lên, sang phải) vẽ bằng nét, thay cho ký tự. */
function chevron(l: LobbyScene, cx: number, cy: number, dir: 'down' | 'up' | 'right' | 'left', color = 0x6e5d4f, s = 7) {
  const g = l.add.graphics().lineStyle(3, color, 1);
  const p = dir === 'down' ? [[-s, -s / 2], [0, s / 2], [s, -s / 2]] : dir === 'up' ? [[-s, s / 2], [0, -s / 2], [s, s / 2]] : dir === 'left' ? [[s / 2, -s], [-s / 2, 0], [s / 2, s]] : [[-s / 2, -s], [s / 2, 0], [-s / 2, s]];
  g.beginPath().moveTo(cx + p[0][0], cy + p[0][1]).lineTo(cx + p[1][0], cy + p[1][1]).lineTo(cx + p[2][0], cy + p[2][1]).strokePath();
  l.layer.add(g);
}

/** Viên số liệu ở đầu trang Bầy thú: icon SVG và số; trả về bề rộng. */
function iconChip(l: LobbyScene, x: number, y: number, icon: string, s: string, o: { fill: number; line: number; lip: number; bw: number; plus?: boolean }) {
  const t = l.add.text(0, y + 31, s, { ...txt(26, INK_S, true), fontFamily: o.plus ? MONO : `${FONT}, ${EMOJI}` }).setOrigin(0, 0.5);
  const w = t.width + 34 + u(14) + 10 + (o.plus ? 34 : 0), x0 = x - w;
  t.x = x0 + 14 + u(14) + 10;
  const g = l.add.graphics();
  g.fillStyle(o.lip, 1).fillRoundedRect(x0, y + 3, w, 62, 31).fillStyle(o.line, 1).fillRoundedRect(x0, y, w, 62, 31).fillStyle(o.fill, 1).fillRoundedRect(x0 + o.bw, y + o.bw, w - 2 * o.bw, 62 - 2 * o.bw, 31 - o.bw);
  l.layer.add(g);
  ico(l, icon, x0 + 14 + u(14) / 2 + 2, y + 31, u(14) + 6);
  l.layer.add(t);
  if (o.plus) T(l, x - 30, y + 30, '+', 30, SCS.neg, true).setOrigin(0.5);
  return w;
}
/** Đầu trang Bầy thú: tên trang, hạt giống và sao trong túi (sao chỉ ghi một chỗ, góc phải). */
export function bayThuTop(l: LobbyScene) {
  const stars = pocketOf(totalStars(), loadUps());
  const w2 = iconChip(l, W - 24, 32, 'star', String(stars), { fill: 0xfef3c7, line: 0xd97706, lip: 0xd97706, bw: 3, plus: true });
  l.hit({ x: W - 24 - w2, y: 32, w: w2, h: 62 }, 'sao-them', () => l.say('Kiếm thêm sao bằng cách thắng màn chơi.'));
  iconChip(l, W - 24 - w2 - 12, 32, 'sprout', n(loadSeeds()), { fill: SC.card, line: 0xe2d5be, lip: SC.lip, bw: 2 });
}

/** Đếm lần nâng và có ô nâng được ngay của một thẻ nhóm. */
function groupStat(group: string, ups: Ups, stars: number, lv: number): { done: number; max: number; ok: boolean } {
  if (group === 'Kỹ năng') {
    const slots = carrySlots(lv), carried = carriedSkills(stars);
    return { done: carried.length, max: slots, ok: slots > carried.length && SKILLS.some(k => lv >= k.level && !carried.includes(k.id)) };
  }
  const rows = SLOTS.filter(s => s.group === group);
  return { done: rows.reduce((t, s) => t + (ups[s.id] ?? 0), 0), max: rows.reduce((t, s) => t + s.max, 0), ok: rows.some(s => canUpgrade(s, ups, stars).ok) };
}

/** Bảng sao dạng cây (D-275, D-276): một cây dài đi từ dưới lên, mỗi nút là một lần nâng nhỏ của một ô (Máu bộ binh lần 1, Công bộ binh lần 1, ...). Nút trên chỉ mở khi nút ngay dưới đã nâng. Cuộn dọc; vào bảng tự cuộn tới nút đang nâng. Chỉ vẽ phần cây gần khung nhìn, cuộn xa thì vẽ lại. */
const HERO_H = 162; // thẻ cấp chỉ huy: phần trên 116 + dải chân thẻ 46
const ROWH = { done: 80, lock: 92, cur: 156 }; // chiều cao dòng của nút đã nâng, chưa mở, đang mở
const MARK_H = 84; // dải ngăn giữa Bậc I và Bậc II
const CARD_X = 124; // thẻ của nút nằm bên phải trục cây
const SPINE_X = 68;
const TOGGLE_Y = 392;
const VIEW_TOP = TOGGLE_Y + 64 + 14; // phần đứng yên phía trên (đầu trang, thẻ cấp, nút chuyển Cây | Kỹ năng) kết thúc ở đây
const DRAW_AHEAD = 1400; // vẽ trước phần cây xa khung nhìn chừng này, cuộn ra khỏi thì vẽ lại

type RowState = 'done' | 'lock' | 'cur';
interface TreeLayout { st: RowState[]; ys: number[]; hs: number[]; markY: number; firstT2: number; end: number }
/** Chỗ của từng nút trên màn (toạ độ nội dung, chưa cuộn): nút cuối của cây ở trên cùng, nút đầu ở dưới cùng. */
function layoutTree(ups: Ups, top0: number): TreeLayout {
  const N = TREE.length, firstT2 = TREE.findIndex(t => t.level > 5);
  const st: RowState[] = [], ys: number[] = [], hs: number[] = [];
  let cur = top0, markY = 0;
  for (let i = N - 1; i >= 0; i--) {
    st[i] = nodeDone(TREE[i], ups) ? 'done' : nodeLock(i, ups) ? 'lock' : 'cur';
    hs[i] = ROWH[st[i]]; ys[i] = cur; cur += hs[i];
    if (i === firstT2) { markY = cur; cur += MARK_H; }
  }
  return { st, ys, hs, markY, firstT2, end: cur + 90 };
}

/** Cắt chữ vừa chỗ bằng cách thu nhỏ khi dài quá. */
const fit = (t: Phaser.GameObjects.Text, maxW: number) => { if (t.width > maxW) t.setScale(maxW / t.width); return t; };

/** Bảng sao (D-084, D-085, D-087, D-088, D-091, D-234; giao diện D-272, cây D-275, D-276). */
function drawStarBoard(l: LobbyScene) {
  const stars = totalStars(), ups = loadUps(), pr = progress(stars), lv = pr.level, open = boardOpen();
  const flash = l.bt.flash; l.bt.flash = '';
  const real = l.layer, HERO_Y = 214, heroEnd = HERO_Y + HERO_H + 5;
  if (!open) { // trước màn 3: chỉ thẻ cấp và lời giải thích, không có cây
    bayThuHead(l);
    drawHero(l, HERO_Y, stars, pr, lv);
    const y = heroEnd + 22;
    sbox(l, 24, y, W - 48, 150, 20, SC.hi, SC.line, 2, SC.lip, 4);
    ico(l, 'lock', 24 + 52, y + 44, 44);
    T(l, 24 + 92, y + 24, 'Bảng sao mở khi tới màn 3', 28, INK_S, true);
    T(l, 24 + 28, y + 76, 'Màn 1 và 2 chơi trên số gốc để học luật.\nSao của hai màn đó vẫn được tính.', 24, SCS.sub);
    if (l.bt.road) drawRoad(l, heroEnd + 8, lv);
    return;
  }
  const skills = l.bt.sub === 'Kỹ năng';
  const barH = 76, barY = H - TABBAR_H - barH - 6, spent = spentOf(ups);
  const viewBottom = skills ? H - TABBAR_H : barY - 6, viewH = viewBottom - VIEW_TOP;
  const lay = layoutTree(ups, VIEW_TOP + 40);
  const contentEnd = skills ? VIEW_TOP + 10 + 420 : lay.end;
  l.scrollMax = l.bt.road ? 0 : Math.max(0, contentEnd - viewBottom);
  if (!skills && l.bt.auto) { // vào bảng: cuộn tới nút thấp nhất chưa nâng, đặt ở khoảng 70% chiều cao khung nhìn
    const f = lay.st.findIndex(x => x !== 'done'), at = f < 0 ? TREE.length - 1 : f;
    l.bt.scroll = lay.ys[at] + lay.hs[at] / 2 - (VIEW_TOP + viewH * 0.7);
    l.bt.auto = false;
  }
  if (l.bt.road) l.bt.scroll = 0;
  l.bt.scroll = Math.max(0, Math.min(l.scrollMax, l.bt.scroll));
  const box = l.add.container(0, 0), before = new Set(Object.keys(l.rects));
  l.layer = box;
  if (skills) { drawSkills(l, VIEW_TOP + 10, lv); l.scrollWin = null; }
  else {
    const win = { a: l.bt.scroll + VIEW_TOP - DRAW_AHEAD, b: l.bt.scroll + viewBottom + DRAW_AHEAD };
    drawTree(l, ups, stars, lay, win, flash);
    l.scrollWin = win;
  }
  l.layer = real; real.add(box);
  l.scrollBox = box;
  l.scrollView = { top: VIEW_TOP, bottom: viewBottom };
  l.scrollRects = {};
  for (const k of Object.keys(l.rects)) if (!before.has(k)) l.scrollRects[k] = { ...l.rects[k] };
  l.scrollTo(l.bt.scroll, false);

  // ---- che phần cây tràn lên trên và xuống thanh Đặt lại (nền phẳng), rồi vẽ phần đứng yên đè lên
  real.add(l.add.rectangle(0, -60, W, VIEW_TOP + 60, SC.canvas).setOrigin(0).setInteractive());
  if (!skills) real.add(l.add.rectangle(0, viewBottom, W, H - TABBAR_H - viewBottom, SC.canvas).setOrigin(0).setInteractive());
  bayThuHead(l);
  drawHero(l, HERO_Y, stars, pr, lv);
  const st = groupStat('Kỹ năng', ups, stars, lv);
  seg(l, 24, TOGGLE_Y, W - 48, 64, [
    ['Cây nâng cấp', 'sao-cay', !skills, () => { l.bt.sub = ''; l.bt.auto = true; l.bt.road = false; l.draw(); }], // chạm lúc đang xem cây: về nút đang nâng
    [`Kỹ năng ${st.done}/${st.max}`, 'sao-ky-nang', skills, () => { l.bt.sub = 'Kỹ năng'; l.bt.scroll = 0; l.bt.road = false; l.draw(); }],
  ], 22);
  if (!skills) drawResetBar(l, barY, barH, spent);
  if (l.bt.road) drawRoad(l, heroEnd + 8, lv);
}

/** Vẽ cây: trục dọc nối các nút (đoạn vàng là đã mở lối lên), mỗi nút một vòng tròn hình đơn vị trên trục và một thẻ bên phải. */
function drawTree(l: LobbyScene, ups: Ups, stars: number, lay: TreeLayout, win: { a: number; b: number }, flash: string) {
  const N = TREE.length, { st, ys, hs } = lay, cyOf = (i: number) => ys[i] + hs[i] / 2;
  const seen = (i: number) => ys[i] + hs[i] >= win.a && ys[i] <= win.b;
  const spine = l.add.graphics(), dots = l.add.graphics();
  const link = (y1: number, y2: number, gold: boolean) => spine.fillStyle(gold ? 0xfbbf24 : 0xe2d6bf, 1).fillRoundedRect(SPINE_X - 5, y1, 10, y2 - y1 + 1, 4);
  for (let i = 0; i < N; i++) {
    if (!seen(i)) continue;
    if (i < N - 1) link(cyOf(i + 1), cyOf(i), nodeDone(TREE[i], ups)); // đoạn nối nút i với nút ngay trên nó
    const R = st[i] === 'cur' ? 38 : 30, cy = cyOf(i);
    if (st[i] === 'done') dots.fillStyle(SC.goldLine, 1).fillCircle(SPINE_X, cy, R + 3).fillStyle(0xfbbf24, 1).fillCircle(SPINE_X, cy, R);
    else if (st[i] === 'lock') dots.fillStyle(0xd9cdb6, 1).fillCircle(SPINE_X, cy, R + 2).fillStyle(0xeae2d2, 1).fillCircle(SPINE_X, cy, R - 1);
    else dots.fillStyle(0xf59e0b, 1).fillCircle(SPINE_X, cy, R + 3).fillStyle(SC.card, 1).fillCircle(SPINE_X, cy, R - 1);
  }
  link(cyOf(0), cyOf(0) + 36, false);
  l.layer.add([spine, dots]);
  if (seen(0)) T(l, SPINE_X, cyOf(0) + 46, 'Khởi đầu', 19, SCS.mute, true, { fontFamily: MONO }).setOrigin(0.5, 0);
  if (seen(N - 1)) T(l, SPINE_X, ys[N - 1] - 22, 'Đỉnh cây', 19, SCS.mute, true, { fontFamily: MONO }).setOrigin(0.5, 0.5);
  if (lay.markY + MARK_H >= win.a && lay.markY <= win.b) { // dải ngăn Bậc I | Bậc II
    const my = lay.markY + MARK_H / 2, pw = 150;
    sbox(l, CARD_X, my - 22, pw, 44, 22, 0xffedd5, 0xf59e0b, 2, 0, 0);
    T(l, CARD_X + pw / 2, my, 'Bậc II', 24, '#9a3412', true).setOrigin(0.5);
    T(l, CARD_X + pw + 16, my, 'mỗi ô nâng thêm 5 lần nữa', 20, SCS.mute);
  }
  TREE.forEach((nd, i) => { if (seen(i)) nodeRow(l, nd, i, ys[i], hs[i], st[i], ups, stars, flash); });
}

/** Một nút: vòng tròn hình đơn vị trên trục; thẻ bên phải có ba dạng: đã nâng (gọn, vàng), đang mở (to, có nút nâng), chưa mở (chìm, ghi giá). */
function nodeRow(l: LobbyScene, nd: TreeNode, i: number, y: number, rowH: number, state: RowState, ups: Ups, stars: number, flash: string) {
  const s = nd.slot, x = CARD_X, w = W - 24 - x, cy = y + rowH / 2, k = ((nd.level - 1) % 5) + 1, bac = nd.level > 5 ? 'II' : 'I';
  const [uname, isUnit] = GROUP_ICON[s.group], look = slotLook(s.id), rx = x + w - 18, mono = { fontFamily: MONO };
  // hình đơn vị trên trục
  const isz = state === 'cur' ? 58 : 42;
  if (isUnit) { const im = l.unitImage(uname, SPINE_X, cy, isz); if (state === 'lock') im.setAlpha(0.35); l.layer.add(im); }
  else { const im = ico(l, uname, SPINE_X, cy, isz * 0.7); if (state === 'lock') im?.setAlpha(0.4); }
  if (state === 'lock') { l.layer.add(l.add.circle(SPINE_X + 20, cy + 20, 12, 0xfffaf0).setStrokeStyle(2, 0xd9cdb6)); ico(l, 'lock', SPINE_X + 20, cy + 20, 16); }
  else if (state === 'done') { l.layer.add(l.add.circle(SPINE_X + 20, cy + 20, 12, 0x1a7f37).setStrokeStyle(2, 0xffffff)); T(l, SPINE_X + 20, cy + 20, '✓', 15, '#ffffff', true).setOrigin(0.5); }
  if (nd.level > 5) { l.layer.add(l.add.circle(SPINE_X - 22, cy - 22, 11, SC.orange).setStrokeStyle(2, 0xffffff)); T(l, SPINE_X - 22, cy - 22, 'II', 12, '#ffffff', true, mono).setOrigin(0.5); }
  const sub = `Bậc ${bac} · lần ${k}/5 · ${s.per}`;

  if (state === 'done') {
    const h = rowH - 16, hit = flash === s.id && (ups[s.id] ?? 0) === nd.level;
    sbox(l, x, y + 8, w, h, 18, SC.card, hit ? 0xd97706 : SC.line, hit ? 3 : 2, 0, 0);
    fit(T(l, x + 20, cy - 24, s.name, 22, INK_S, true), w - 100);
    fit(T(l, x + 20, cy + 4, sub, 18, SCS.mute, false, mono), w - 100);
    T(l, rx, cy, '✓', 28, SCS.pos, true).setOrigin(1, 0.5);
    return;
  }
  if (state === 'lock') { // nền chìm, không bóng đáy
    const h = rowH - 16, why = nodeLock(i, ups), cost = upgradeCost(nd.level);
    sbox(l, x, y + 8, w, h, 18, SC.locked, 0xe4d9c5, 2, 0, 0);
    fit(T(l, x + 20, cy - 24, s.name, 22, SCS.sub, true), w - 150);
    fit(T(l, x + 20, cy + 4, sub, 18, SCS.mute, false, mono), w - 150);
    ico(l, 'star', rx - 40, cy, 24)?.setAlpha(0.4);
    T(l, rx - 22, cy, String(cost), 24, SCS.off, true, mono).setOrigin(0, 0.5);
    l.hit({ x, y: y + 8, w, h }, 'sao-nut-' + i, () => l.say(`${s.name} lần ${nd.level}: ${why}.`));
    return;
  }
  // đang mở: thẻ to, chỉ số hiện tại → kế, 5 chấm của bậc, nút nâng
  const h = rowH - 16, top = y + 8, ib = 60, ix = x + 16, iy = cy - ib / 2, tx = ix + ib + 14, bw = u(74);
  sbox(l, x, top, w, h, 20, SC.card, 0xf59e0b, 3, SC.lip, 4);
  sbox(l, ix, iy, ib, ib, 14, look.bg, look.bg, 0, 0, 0);
  ico(l, look.icon, ix + ib / 2, iy + ib / 2, ib * 0.62);
  fit(T(l, tx, cy - 54, s.name, 26, INK_S, true), rx - bw - 14 - tx);
  const total = ups[s.id] ?? 0;
  const a = T(l, tx, cy - 16, total ? s.value(total) : '0', 21, SCS.pos, true, mono);
  const b = T(l, tx + a.width + 6, cy - 16, '→', 21, SCS.mute, true, mono);
  T(l, tx + a.width + 6 + b.width + 6, cy - 16, s.value(total + 1), 21, SCS.neg, true, mono);
  T(l, tx, cy + 16, `Bậc ${bac} · lần ${k}/5`, 19, SCS.mute);
  for (let j = 0; j < 5; j++) l.layer.add(l.add.graphics().fillStyle(j < k - 1 ? (nd.level > 5 ? SC.orange : SC.gold3) : SC.dim, 1).fillRoundedRect(tx + 168 + j * 27, cy + 22, 22, 12, 5));
  T(l, tx, cy + 44, s.per, 18, SCS.mute);
  const c = canUpgrade(s, ups, stars), bh = Math.min(u(44) + 6, h - 16), bx = rx - bw, by = cy - bh / 2, cost = c.cost || upgradeCost(nd.level);
  if (c.ok) { sbox(l, bx, by, bw, bh, 18, SC.gold3, SC.goldLine, 3, SC.goldLip, 5); grad(l, bx + 3, by + 3, bw - 6, bh - 6, 15, '#fde047', '#f59e0b', 'v'); }
  else sbox(l, bx, by, bw, bh, 18, 0xf2eadf, 0xddd1bc, 2, 0, 0);
  const si = ico(l, 'star', bx + bw / 2 - 22, by + bh / 2 - 12, 26);
  if (!c.ok) si?.setAlpha(0.45);
  T(l, bx + bw / 2 - 6, by + bh / 2 - 12, String(cost), 26, c.ok ? INK_S : SCS.off, true, mono).setOrigin(0, 0.5);
  T(l, bx + bw / 2, by + bh / 2 + 17, c.ok ? 'Nâng cấp' : 'Thiếu sao', 19, c.ok ? INK_S : SCS.off, true).setOrigin(0.5);
  l.hit({ x: bx, y: by, w: bw, h: bh }, 'sao-' + s.id, () => {
    const now = loadUps(), cc = canUpgrade(s, now, totalStars());
    if (!cc.ok) return l.say(cc.why);
    now[s.id] = (now[s.id] ?? 0) + 1;
    saveUps(now); l.bt.reset = false; l.bt.flash = s.id; l.draw();
  });
}

/** Thẻ Cấp chỉ huy gọn: khiên cấp, thanh tiến độ đổ màu, dải chân thẻ ghi mốc mở khoá kế tiếp, nút Lộ trình. */
function drawHero(l: LobbyScene, y: number, stars: number, pr: { level: number; have: number; need: number }, lv: number) {
  const x = 24, w = W - 48, pad = 16, bs = 84, footH = HERO_H - (bs + 2 * pad);
  sbox(l, x, y, w, HERO_H, 24, SC.card, SC.line, 2, 0xe5dac5, 5);
  // khiên cấp: nền vàng đổ màu, viền cam đậm, chữ CẤP, số lớn, sao nhỏ góc trên phải
  const bx = x + pad, by = y + pad;
  sbox(l, bx, by, bs, bs, 22, SC.gold3, SC.goldLine, 3, SC.goldLip, 5);
  grad(l, bx + 3, by + 3, bs - 6, bs - 6, 19, '#fde047', '#f59e0b', 'v');
  T(l, bx + bs / 2, by + 9, 'CẤP', 15, '#7c2d12', true).setOrigin(0.5, 0);
  T(l, bx + bs / 2, by + bs / 2 + 10, String(lv), 38, INK_S, true).setOrigin(0.5);
  ico(l, 'star', bx + bs - 8, by + 10, 26);
  // phải: tiêu đề, tỷ số sao, thanh tiến độ, dòng còn bao nhiêu sao, nút Lộ trình
  const cx = bx + bs + 18, cw = x + w - pad - cx;
  T(l, cx, y + pad - 4, 'Cấp chỉ huy', 26, INK_S, true);
  const left = pr.need ? pr.need - pr.have : 0, total = stars + left;
  ico(l, 'star', x + w - pad - 13, y + pad + 10, 28);
  T(l, x + w - pad - 32, y + pad - 3, pr.need ? `${stars}/${total}` : String(stars), 24, INK_S, true, { fontFamily: MONO }).setOrigin(1, 0);
  const bh = 22, by2 = y + pad + 36, frac = pr.need ? stars / total : 1; // thanh: sao đã kiếm trên sao tới cấp kế
  sbox(l, cx, by2, cw, bh, bh / 2, SC.muted, 0xdfd2bc, 2, 0, 0);
  if (frac > 0) grad(l, cx + 3, by2 + 3, Math.max(bh - 6, (cw - 6) * frac), bh - 6, (bh - 6) / 2, '#f59e0b', '#fde047', 'h');
  T(l, cx, by2 + bh + 8, pr.need ? `Còn ${left} ★ lên cấp ${lv + 1}` : `Đủ cấp ${MAX_LEVEL}`, 21, SCS.sub, true);
  const rb = { x: x + w - pad - 190, y: by2 + bh - 4, w: 190, h: 46 };
  T(l, rb.x + rb.w - 32, rb.y + rb.h / 2, 'Lộ trình', 22, INK_S, true).setOrigin(1, 0.5);
  chevron(l, rb.x + rb.w - 13, rb.y + rb.h / 2, l.bt.road ? 'up' : 'down');
  l.hit(rb, 'sao-lo-trinh', () => { l.bt.road = !l.bt.road; l.draw(); });
  // dải chân thẻ: mốc mở khoá kế tiếp, chạm để mở Lộ trình
  const fy = y + bs + 2 * pad, g = l.add.graphics();
  g.fillStyle(SC.hi, 1).fillRoundedRect(x + 2, fy, w - 4, footH - 2, { tl: 0, tr: 0, bl: 22, br: 22 });
  g.fillStyle(0xf0e7d5, 1).fillRect(x + 2, fy, w - 4, 2);
  l.layer.add(g);
  l.layer.add(l.add.star(x + pad + 14, fy + footH / 2, 4, 4.5, 12, SC.gold3));
  let nl = lv + 1; while (nl <= MAX_LEVEL && !rewardsAt(nl).length) nl++; // mốc kế tiếp có quà (kỹ năng, ô mang)
  const next = nl <= MAX_LEVEL ? rewardsAt(nl).join(' · ') : '';
  T(l, x + pad + 40, fy + footH / 2 + 1, next ? `Cấp ${nl} mở: ${next}` : 'Đã mở hết mọi mốc', 21, INK_S, true, { wordWrap: { width: w - 2 * pad - 84 }, maxLines: 1 }).setOrigin(0, 0.5);
  chevron(l, x + w - pad - 8, fy + footH / 2, 'right', 0x8b7a68);
  l.hit({ x, y: fy, w, h: footH }, 'sao-lo-trinh-chan', () => { l.bt.road = !l.bt.road; l.draw(); });
}

/** Bảng Lộ trình: các mốc mở khoá sắp tới, phủ lên danh sách; chạm đâu cũng đóng. */
function drawRoad(l: LobbyScene, y: number, lv: number) {
  const items: string[] = [];
  for (let L = lv + 1; L <= MAX_LEVEL && items.length < 6; L++) { const r = rewardsAt(L); if (r.length) items.push(`Cấp ${L}: ${r.join(' · ')}`); }
  l.hit({ x: 0, y: 0, w: W, h: H - TABBAR_H }, 'sao-lo-trinh-dong', () => { l.bt.road = false; l.draw(); });
  const h = 28 + Math.max(1, items.length) * 44;
  sbox(l, 24, y, W - 48, h, 22, SC.card, SC.line, 2, SC.lip, 5);
  if (!items.length) T(l, 48, y + 22, 'Đã mở hết mọi mốc.', 24, SCS.sub, true);
  items.forEach((s, i) => T(l, 48, y + 18 + i * 44, s, 23, INK_S, true, { wordWrap: { width: W - 120 }, maxLines: 1 }));
}

/** Hộp icon pastel theo loại chỉ số: hồng cho máu, tím cho Công, xanh dương cho Thủ, xanh lá cho giá và lương thực, cam cho xăng. */
function slotLook(id: string): { icon: string; bg: number } {
  const k = id.split(':')[0];
  if (k === 'mau') return { icon: 'heart', bg: 0xfce7f3 };
  if (k === 'cong') return { icon: 'sword', bg: 0xf3e8ff };
  if (k === 'thu') return { icon: 'shield', bg: 0xdbeafe };
  if (k === 'gia') return { icon: 'coin', bg: 0xdcfce7 };
  if (k === 'hoi') return { icon: 'heart', bg: 0xfce7f3 };
  if (k === 'xang-dau' || k === 'nguon-xang' || k === 'kho-xang') return { icon: 'fuel', bg: 0xffedd5 };
  return { icon: 'sprout', bg: 0xdcfce7 };
}

/** Thanh phụ trên thanh tab: đã phân bổ bao nhiêu sao, nút Đặt lại bảng; chạm một lần chuyển sang xác nhận Huỷ | Hoàn X. */
function drawResetBar(l: LobbyScene, y: number, h: number, spent: number) {
  T(l, 28, y + h / 2, 'Đã phân bổ:', 23, SCS.sub, true).setOrigin(0, 0.5);
  ico(l, 'star', 28 + 150 + 16, y + h / 2, 28);
  T(l, 28 + 150 + 36, y + h / 2, String(spent), 24, INK_S, true, { fontFamily: MONO }).setOrigin(0, 0.5);
  const bh = 62, by = y + (h - bh) / 2;
  if (l.bt.reset && spent) {
    const w1 = 130, w2 = 230, x2 = W - 24 - w2, x1 = x2 - 12 - w1;
    sbox(l, x1, by, w1, bh, 18, SC.card, SC.line, 2, SC.lip, 3);
    T(l, x1 + w1 / 2, by + bh / 2, 'Huỷ', 23, INK_S, true).setOrigin(0.5);
    l.hit({ x: x1, y: by, w: w1, h: bh }, 'sao-dat-lai-huy', () => { l.bt.reset = false; l.draw(); });
    sbox(l, x2, by, w2, bh, 18, 0xdc2626, 0x991b1b, 2, 0x991b1b, 3);
    T(l, x2 + w2 / 2, by + bh / 2, `Hoàn ${spent} ★`, 23, '#ffffff', true).setOrigin(0.5);
    l.hit({ x: x2, y: by, w: w2, h: bh }, 'sao-dat-lai-ok', () => { saveUps({}); l.bt.reset = false; l.say(`Đã trả ${spent} ★ về túi.`); });
    return;
  }
  const w = 210, x = W - 24 - w;
  sbox(l, x, by, w, bh, 18, spent ? SC.card : 0xf2eadf, spent ? SC.line : 0xddd1bc, 2, spent ? SC.lip : 0, spent ? 3 : 0);
  ico(l, 'reset', x + 30, by + bh / 2, 28);
  T(l, x + 52, by + bh / 2, 'Đặt lại bảng', 22, spent ? INK_S : SCS.off, true).setOrigin(0, 0.5);
  l.hit({ x, y: by, w, h: bh }, 'sao-dat-lai', () => {
    if (!spent) return l.say('Chưa nâng ô nào.');
    l.bt.reset = true; l.draw();
  });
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
