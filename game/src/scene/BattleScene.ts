// Màn hình trận (D-112): màn hình dọc (D-012), bản đồ 8 x 11 (I-149), hai người chơi chung máy.
// Từ trên xuống: thanh trạng thái, bản đồ, khung thông tin, hàng nút (doc/gameplay.md phần Màn hình).
import Phaser from 'phaser';
import { BUILDING, RULES, SIDE_NAME, Side, TERRAIN, speciesById } from '../core/data';
import { newGame } from '../core/maps';
import { MapDef } from '../core/mapdef';
import {
  Building, State, Unit, attack, attackTargets, buildable, buildingAt, buy, canCapture, capture, clone, endTurn,
  forecast, key, maxHp, moveUnit, reachable, roundsLeft, soCon, sp, thuOf, unitAt, wait,
} from '../core/rules';

export const W = 720;
export const H = 1280;
const TILE = 88;
const BX = (W - 8 * TILE) / 2;
const BY = 112;
const VW = 8 * TILE; // khung nhìn bản đồ: 8 x 11 ô, bản đồ lớn hơn thì kéo để cuộn (D-113)
const VH = 11 * TILE;
const FONT = '"Segoe UI", Roboto, "Noto Sans", sans-serif';
const EMOJI = '"Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';

const COLOR: Record<Side, number> = { 'trong-nha': 0x3d7be0, 'ngoai-vuon': 0x4f9d47 };
const TINT: Record<Side, number> = { 'trong-nha': 0xb9d1f5, 'ngoai-vuon': 0xbfe3b9 };
const TERRAIN_COLOR = { san: 0xe8e0cc, tham: 0xd59a8f, gam: 0x8b7b66, dodac: 0x6d5338, nuoc: 0x86bfe0 } as const;

type Mode =
  | { k: 'idle' }
  | { k: 'select'; u: Unit; reach: Map<string, number> }
  | { k: 'action'; u: Unit }
  | { k: 'target'; u: Unit; targets: Unit[]; pick: Unit | null }
  | { k: 'buy'; b: Building }
  | { k: 'handoff' };

const txt = (size: number, color = '#1f2328', bold = false): Phaser.Types.GameObjects.Text.TextStyle => ({
  fontFamily: FONT, fontSize: `${size}px`, color, fontStyle: bold ? 'bold' : 'normal', resolution: 2,
});

export class BattleScene extends Phaser.Scene {
  s!: State;
  mode: Mode = { k: 'idle' };
  undo: State[] = []; // hoàn tác (I-043): chỉ lùi được các lệnh không có may rủi
  pendingUndo: State | null = null; // ảnh chụp trước khi đi, để huỷ nước đi
  info = '';
  layer!: Phaser.GameObjects.Container; // giao diện, không cuộn
  board!: Phaser.GameObjects.Container; // bản đồ, cuộn được
  ui!: Phaser.Cameras.Scene2D.Camera;
  drag: { x: number; y: number; sx: number; sy: number } | null = null;
  dragged = false;

  static startMap: MapDef | undefined; // bản đồ chọn qua ?map=<id>

  constructor() { super('battle'); }

  create() {
    this.s = newGame(BattleScene.startMap);
    this.mode = { k: 'handoff' };
    // Camera bản đồ chỉ vẽ trong khung giữa thanh trên và khung thông tin; camera giao diện phủ cả màn hình
    const cam = this.cameras.main;
    cam.setViewport(BX, BY, VW, VH);
    cam.setBounds(0, 0, this.s.w * TILE, this.s.h * TILE);
    this.ui = this.cameras.add(0, 0, W, H);
    // Kéo một ngón để cuộn bản đồ bốn hướng
    this.input.on('pointerdown', (p: Phaser.Input.Pointer) => {
      this.dragged = false;
      if (this.inMini(p)) { // chạm bản đồ thu nhỏ: nhảy khung nhìn tới đó, kéo để lướt
        this.miniDrag = true; this.dragged = true; this.drag = null;
        return this.centerFromMini(p);
      }
      const inBoard = p.x >= BX && p.x < BX + VW && p.y >= BY && p.y < BY + VH;
      this.drag = inBoard && this.mode.k !== 'handoff' && this.mode.k !== 'buy' ? { x: p.x, y: p.y, sx: cam.scrollX, sy: cam.scrollY } : null;
    });
    // Chụm hai ngón để thu phóng (I-616); trên máy tính dùng con lăn chuột
    this.input.addPointer(1);
    this.input.on('pointermove', (p: Phaser.Input.Pointer) => {
      const a = this.input.pointer1, b = this.input.pointer2;
      if (a.isDown && b.isDown) {
        const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        if (!this.pinch) this.pinch = { d0: Math.max(1, d), z0: cam.zoom };
        this.dragged = true; // nhấc tay ra không tính là chạm ô
        this.drag = null;
        this.zoomAt(mx, my, this.pinch.z0 * (d / this.pinch.d0));
        return;
      }
      if (this.miniDrag && p.isDown) return this.centerFromMini(p);
      if (!this.drag || !p.isDown) return;
      const dx = p.x - this.drag.x, dy = p.y - this.drag.y;
      if (!this.dragged && Math.hypot(dx, dy) < 14) return;
      this.dragged = true;
      cam.setScroll(this.drag.sx - dx / cam.zoom, this.drag.sy - dy / cam.zoom);
      if (this.mode.k === 'action') this.redraw(); // menu bám theo đơn vị
    });
    this.input.on('pointerup', () => {
      if (!this.input.pointer1.isDown || !this.input.pointer2.isDown) this.pinch = null;
      this.drag = null;
      this.miniDrag = false;
    });
    this.input.on('wheel', (p: Phaser.Input.Pointer, _o: unknown, _dx: number, dy: number) => {
      if (p.x >= BX && p.x < BX + VW && p.y >= BY && p.y < BY + VH) this.zoomAt(p.x, p.y, cam.zoom * (dy > 0 ? 0.9 : 1.1));
    });
    this.focusHome();
    this.redraw();
  }

  pinch: { d0: number; z0: number } | null = null;

  // ---------- bản đồ thu nhỏ ở góc (I-618) ----------
  mini: { x: number; y: number; k: number; w: number; h: number } | null = null;
  miniShown = true;
  miniDrag = false;
  miniBox: Phaser.GameObjects.Container | null = null;
  miniView: Phaser.GameObjects.Graphics | null = null;

  inMini(p: { x: number; y: number }) {
    const m = this.mini;
    return !!m && !!this.miniBox?.visible && this.mode.k !== 'handoff' && this.mode.k !== 'buy' && !this.s.winner
      && p.x >= m.x - 4 && p.x <= m.x + m.w + 4 && p.y >= m.y - 4 && p.y <= m.y + m.h + 4;
  }

  centerFromMini(p: { x: number; y: number }) {
    const m = this.mini!;
    const tx = Phaser.Math.Clamp((p.x - m.x) / m.k, 0, this.s.w), ty = Phaser.Math.Clamp((p.y - m.y) / m.k, 0, this.s.h);
    this.cameras.main.centerOn(tx * TILE, ty * TILE);
    if (this.mode.k === 'action') this.redraw();
  }

  drawMini() {
    const s = this.s, MAX = 150, k = Math.min(MAX / s.w, MAX / s.h);
    const w = s.w * k, h = s.h * k, x = BX + VW - w - 12, y = BY + 12;
    this.miniBox = null; this.miniView = null; this.mini = null;
    if (!this.miniShown) {
      this.button(BX + VW - 64, BY + 10, 54, 54, '🗺', () => { this.miniShown = true; this.redraw(); }, { size: 28, color: 0x22272e });
      return;
    }
    this.mini = { x, y, k, w, h };
    const c = this.add2(this.add.container(0, 0));
    this.miniBox = c;
    c.add(this.add.rectangle(x - 4, y - 4, w + 8, h + 8, 0x0d1117, 0.85).setOrigin(0).setStrokeStyle(2, 0x8b949e).setInteractive());
    const g = this.add.graphics();
    c.add(g);
    for (let ty = 0; ty < s.h; ty++) for (let tx = 0; tx < s.w; tx++) {
      const b = buildingAt(s, tx, ty);
      g.fillStyle(b ? (b.owner ? COLOR[b.owner] : 0xffffff) : TERRAIN_COLOR[s.terrain[ty][tx]], 1);
      g.fillRect(x + tx * k, y + ty * k, k, k);
    }
    for (const u of s.units) {
      g.fillStyle(0xffffff, 1).fillCircle(x + (u.x + 0.5) * k, y + (u.y + 0.5) * k, Math.max(2.5, k * 0.42));
      g.fillStyle(COLOR[u.side], 1).fillCircle(x + (u.x + 0.5) * k, y + (u.y + 0.5) * k, Math.max(1.8, k * 0.32));
    }
    this.miniView = this.add.graphics();
    c.add(this.miniView);
    // Nút ẩn, nằm ngoài khung để không lẫn với chạm lên bản đồ thu nhỏ
    const close = this.add.text(x - 10, y - 4, '✕', { ...txt(22, '#c9d1d9', true), backgroundColor: '#0d1117', padding: { x: 6, y: 2 } }).setOrigin(1, 0).setInteractive();
    close.on('pointerup', () => { this.miniShown = false; this.redraw(); });
    c.add(close);
    this.update();
  }

  /** Mỗi khung hình: vẽ khung chữ nhật phần đang thấy; thấy trọn bản đồ thì ẩn bản đồ thu nhỏ. */
  update() {
    const m = this.mini, g = this.miniView;
    if (!m || !g || !this.miniBox) return;
    const v = this.cameras.main.worldView, W0 = this.s.w * TILE, H0 = this.s.h * TILE;
    this.miniBox.setVisible(!(v.width >= W0 - 1 && v.height >= H0 - 1));
    const x0 = Math.max(0, v.x), y0 = Math.max(0, v.y), x1 = Math.min(W0, v.right), y1 = Math.min(H0, v.bottom);
    g.clear().lineStyle(2, 0xffd33d, 1).strokeRect(m.x + (x0 / TILE) * m.k, m.y + (y0 / TILE) * m.k, ((x1 - x0) / TILE) * m.k, ((y1 - y0) / TILE) * m.k);
  }
  /** Mức thu nhỏ nhất: thấy trọn bản đồ trong khung nhìn. */
  get minZoom() { return Math.min(1, VW / (this.s.w * TILE), VH / (this.s.h * TILE)); }

  /** Thu phóng mà giữ nguyên điểm trên bản đồ nằm dưới (sx, sy) của màn hình. */
  zoomAt(sx: number, sy: number, z: number) {
    const cam = this.cameras.main;
    z = Phaser.Math.Clamp(z, this.minZoom, 1.6);
    const wx = cam.scrollX + (VW / 2) * (1 - 1 / cam.zoom) + (sx - BX) / cam.zoom;
    const wy = cam.scrollY + (VH / 2) * (1 - 1 / cam.zoom) + (sy - BY) / cam.zoom;
    cam.setZoom(z);
    cam.setScroll(wx - (VW / 2) * (1 - 1 / z) - (sx - BX) / z, wy - (VH / 2) * (1 - 1 / z) - (sy - BY) / z);
    if (this.mode.k === 'action') this.redraw();
  }

  /** Đưa khung nhìn về nhà lớn của phe đang đi. */
  focusHome() {
    const home = this.s.buildings.find(b => b.kind === 'lon' && b.owner === this.s.side) ?? this.s.units.find(u => u.side === this.s.side);
    if (home) this.cameras.main.centerOn(home.x * TILE + TILE / 2, home.y * TILE + TILE / 2);
  }

  // ---------- vẽ ----------
  redraw() {
    this.layer?.destroy();
    this.board?.destroy();
    this.board = this.add.container(0, 0);
    this.layer = this.add.container(0, 0);
    this.cameras.main.ignore(this.layer);
    this.ui.ignore(this.board);
    this.drawBoard();
    this.drawTop();
    this.drawMini();
    this.drawInfo();
    this.drawButtons();
    if (this.mode.k === 'action') this.drawActionMenu(this.mode.u);
    if (this.mode.k === 'buy') this.drawBuyMenu(this.mode.b);
    if (this.mode.k === 'handoff') this.drawHandoff();
    if (this.s.winner) this.drawWin();
  }

  add2<T extends Phaser.GameObjects.GameObject>(o: T): T { this.layer.add(o); return o; }
  addB<T extends Phaser.GameObjects.GameObject>(o: T): T { this.board.add(o); return o; }

  drawTop() {
    const s = this.s, side = s.side;
    this.add2(this.add.rectangle(0, 0, W, BY - 8, 0x2b3138).setOrigin(0));
    this.add2(this.add.rectangle(16, 18, 18, 68, COLOR[side]).setOrigin(0));
    this.add2(this.add.text(46, 16, `Lượt của ${SIDE_NAME[side]}`, txt(30, '#ffffff', true)));
    const left = roundsLeft(s);
    this.add2(this.add.text(46, 58, `Còn ${left} lượt`, txt(24, left <= 10 ? '#ff8a80' : '#c9d1d9')));
    this.add2(this.add.text(W - 16, 16, `🌾 ${s.food[side].toLocaleString('vi-VN')}`, { ...txt(30, '#ffe08a', true), fontFamily: EMOJI }).setOrigin(1, 0));
    this.add2(this.add.text(W - 16, 58, `⛽ ${s.fuel[side]}/${RULES.khoXangMax}`, { ...txt(24, '#c9d1d9'), fontFamily: EMOJI }).setOrigin(1, 0));
  }

  tileXY(x: number, y: number) { return { px: x * TILE, py: y * TILE }; }
  /** Toạ độ trên màn hình của góc ô (để đặt menu). */
  screenXY(x: number, y: number) {
    const c = this.cameras.main, z = c.zoom;
    const vx = c.scrollX + (VW / 2) * (1 - 1 / z), vy = c.scrollY + (VH / 2) * (1 - 1 / z); // góc trên trái của phần bản đồ đang thấy
    return { px: BX + (x * TILE - vx) * z, py: BY + (y * TILE - vy) * z, size: TILE * z };
  }

  drawBoard() {
    const s = this.s, m = this.mode;
    const reach = m.k === 'select' ? m.reach : null;
    const enemyReach = this.enemyReach;
    const targets = m.k === 'target' ? m.targets : [];
    for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) {
      const { px, py } = this.tileXY(x, y);
      const t = s.terrain[y][x], b = buildingAt(s, x, y);
      let color: number = TERRAIN_COLOR[t];
      if (b) color = b.owner ? TINT[b.owner] : 0xf3ecd8;
      const r = this.addB(this.add.rectangle(px, py, TILE - 2, TILE - 2, color).setOrigin(0));
      r.setInteractive().on('pointerup', () => { if (!this.dragged) this.onTile(x, y); });
      if (t === 'tham' && !b) this.addB(this.add.rectangle(px + 8, py + 8, TILE - 18, TILE - 18).setOrigin(0).setStrokeStyle(2, 0xb8776c));
      if (t === 'gam' && !b) this.addB(this.add.text(px + TILE / 2, py + TILE / 2, '📦', { fontFamily: EMOJI, fontSize: '34px', resolution: 2 }).setOrigin(0.5).setAlpha(0.8));
      if (t === 'dodac' && !b) this.addB(this.add.rectangle(px + 6, py + 6, TILE - 14, TILE - 14, 0x5a4330).setOrigin(0).setStrokeStyle(2, 0x3e2e20));
      if (b) {
        if (b.owner) this.addB(this.add.rectangle(px, py, TILE - 2, TILE - 2).setOrigin(0).setStrokeStyle(4, COLOR[b.owner]));
        this.addB(this.add.text(px + 4, py + 2, BUILDING[b.kind].icon, { fontFamily: EMOJI, fontSize: '26px', resolution: 2 }));
        const full = BUILDING[b.kind].hp;
        if (b.hp < full) {
          this.addB(this.add.rectangle(px + 4, py + TILE - 12, TILE - 10, 7, 0x444444).setOrigin(0));
          this.addB(this.add.rectangle(px + 4, py + TILE - 12, (TILE - 10) * (b.hp / full), 7, 0xff9800).setOrigin(0));
        }
      }
      if (reach?.has(key(x, y))) this.addB(this.add.rectangle(px, py, TILE - 2, TILE - 2, 0x2f81f7, 0.35).setOrigin(0));
      else if (enemyReach?.has(key(x, y))) this.addB(this.add.rectangle(px, py, TILE - 2, TILE - 2, 0xe5534b, 0.25).setOrigin(0));
    }
    for (const u of s.units) this.drawUnit(u, targets.includes(u), m.k === 'target' && m.pick === u);
    const sel = m.k === 'select' || m.k === 'action' || m.k === 'target' ? m.u : null;
    if (sel) {
      const { px, py } = this.tileXY(sel.x, sel.y);
      this.addB(this.add.rectangle(px, py, TILE - 2, TILE - 2).setOrigin(0).setStrokeStyle(5, 0xffd33d));
    }
  }

  drawUnit(u: Unit, isTarget: boolean, picked: boolean) {
    const { px, py } = this.tileXY(u.x, u.y);
    const cx = px + TILE / 2, cy = py + TILE / 2;
    const S = sp(u);
    const dim = (u.done || u.fresh) && u.side === this.s.side;
    const g = this.addB(this.add.container(0, 0));
    g.add(this.add.circle(cx, cy - 2, 34, COLOR[u.side]).setStrokeStyle(3, 0xffffff));
    g.add(this.add.text(cx, cy - 4, S.icon, { fontFamily: EMOJI, fontSize: '38px', resolution: 2 }).setOrigin(0.5));
    g.add(this.add.rectangle(px + 8, py + TILE - 12, TILE - 18, 8, 0x333333).setOrigin(0));
    const frac = u.hp / maxHp(S);
    g.add(this.add.rectangle(px + 8, py + TILE - 12, (TILE - 18) * frac, 8, frac > 0.5 ? 0x3fb950 : frac > 0.25 ? 0xd29922 : 0xf85149).setOrigin(0));
    g.add(this.add.text(px + TILE - 6, py + TILE - 14, `${soCon(u)}`, txt(20, '#ffffff', true)).setOrigin(1, 1).setStroke('#000000', 4));
    if (dim) g.setAlpha(0.45);
    if (isTarget) {
      this.addB(this.add.rectangle(px, py, TILE - 2, TILE - 2).setOrigin(0).setStrokeStyle(picked ? 7 : 4, 0xff3b30));
    }
  }

  drawInfo() {
    const y0 = BY + 11 * TILE + 6;
    this.add2(this.add.rectangle(BX, y0, 8 * TILE - 2, 86, 0x2b3138).setOrigin(0));
    this.add2(this.add.text(BX + 12, y0 + 8, this.info || 'Chạm đơn vị của mình để đi; chạm nhà gọi quân để gọi quân. Kéo để xem chỗ khác, chụm hai ngón để thu phóng.', {
      ...txt(22, '#e6edf3'), wordWrap: { width: 8 * TILE - 30 }, lineSpacing: 4,
    }));
  }

  button(x: number, y: number, w: number, h: number, label: string, cb: () => void, opts: { color?: number; enabled?: boolean; size?: number } = {}) {
    const en = opts.enabled ?? true;
    const r = this.add2(this.add.rectangle(x, y, w, h, en ? opts.color ?? 0x3b444f : 0x2a2f36).setOrigin(0).setStrokeStyle(2, 0x56606b));
    this.add2(this.add.text(x + w / 2, y + h / 2, label, { ...txt(opts.size ?? 26, en ? '#ffffff' : '#6e7681', true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5));
    if (en) r.setInteractive().on('pointerup', (_p: unknown, _x: unknown, _y: unknown, e: Phaser.Types.Input.EventData) => { e?.stopPropagation(); cb(); });
    return r;
  }

  drawButtons() {
    const y = H - 104;
    const busy = this.mode.k === 'handoff' || !!this.s.winner;
    this.button(BX, y, 200, 84, '↶ Hoàn tác', () => this.doUndo(), { enabled: !busy && (this.undo.length > 0 || !!this.pendingUndo) });
    this.button(BX + 212, y, 200, 84, '↺ Ván mới', () => this.confirmNew(), { enabled: true, size: 24 });
    this.button(W - BX - 280, y, 280, 84, 'Kết thúc lượt ▶', () => this.endTurn(), { color: 0x238636, enabled: !busy });
  }

  // ---------- menu ----------
  drawActionMenu(u: Unit) {
    const items: [string, () => void][] = [];
    const targets = attackTargets(this.s, u);
    if (targets.length) items.push(['⚔ Đánh', () => this.startTarget(u, targets)]);
    const b = canCapture(this.s, u);
    if (b) items.push([`🚩 Chiếm (-${soCon(u)})`, () => this.commit(() => capture(this.s, u), true)]);
    items.push(['✋ Chờ', () => { this.commit(() => wait(this.s, u), true); this.info = ''; this.redraw(); }]);
    items.push(['✕ Huỷ', () => this.cancelMove()]);
    const { px, py, size } = this.screenXY(u.x, u.y);
    const w = 230, h = 70;
    const x = Math.min(W - w - 8, Math.max(8, px + size + 6 > W - w ? px - w - 6 : px + size + 6));
    const y = Math.min(BY + VH - items.length * (h + 6), Math.max(BY, py - 20));
    items.forEach(([label, cb], i) => this.button(x, y + i * (h + 6), w, h, label, cb, { color: 0x30363d }));
  }

  drawBuyMenu(b: Building) {
    const s = this.s;
    this.add2(this.add.rectangle(0, 0, W, H, 0x000000, 0.55).setOrigin(0).setInteractive().on('pointerup', () => this.setMode({ k: 'idle' })));
    const list = buildable(s, b);
    const top = 220;
    this.add2(this.add.rectangle(40, top, W - 80, 110 + list.length * 108, 0x22272e).setOrigin(0).setStrokeStyle(3, COLOR[s.side]).setInteractive());
    this.add2(this.add.text(W / 2, top + 20, `Gọi quân ở ${BUILDING[b.kind].name}`, txt(32, '#ffffff', true)).setOrigin(0.5, 0));
    list.forEach((S, i) => {
      const ok = s.food[s.side] >= S.gia && s.fuel[s.side] >= S.xang;
      const label = `${S.icon} ${S.name} · ${S.kind}    🌾${S.gia.toLocaleString('vi-VN')}${S.xang ? `  ⛽${S.xang}` : ''}`;
      this.button(64, top + 80 + i * 108, W - 128, 96, label, () => this.doBuy(b, S.id), { enabled: ok, size: 25, color: 0x30363d });
    });
    this.button(W / 2 - 110, top + 110 + list.length * 108 + 16, 220, 72, 'Đóng', () => this.setMode({ k: 'idle' }));
  }

  drawHandoff() {
    const s = this.s;
    this.add2(this.add.rectangle(0, 0, W, H, 0x0d1117, 0.92).setOrigin(0).setInteractive().on('pointerup', () => this.setMode({ k: 'idle' })));
    this.add2(this.add.circle(W / 2, 470, 70, COLOR[s.side]));
    this.add2(this.add.text(W / 2, 600, `Vòng ${s.round}: lượt của ${SIDE_NAME[s.side]}`, txt(38, '#ffffff', true)).setOrigin(0.5));
    this.add2(this.add.text(W / 2, 660, `🌾 ${s.food[s.side].toLocaleString('vi-VN')}   ⛽ ${s.fuel[s.side]}`, { ...txt(30, '#ffe08a'), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5));
    this.add2(this.add.text(W / 2, 740, 'Chuyền máy cho người chơi này rồi chạm để bắt đầu', txt(24, '#8b949e')).setOrigin(0.5));
  }

  drawWin() {
    const s = this.s;
    this.add2(this.add.rectangle(0, 0, W, H, 0x0d1117, 0.85).setOrigin(0).setInteractive());
    const msg = s.winner === 'hoa' ? `Hết ${s.turnLimit} lượt: hoà` : `${SIDE_NAME[s.winner as Side]} thắng!`;
    this.add2(this.add.text(W / 2, 520, msg, txt(48, '#ffffff', true)).setOrigin(0.5));
    this.add2(this.add.text(W / 2, 590, 'Chiếm hết nhà trên bản đồ', txt(26, '#8b949e')).setOrigin(0.5));
    this.button(W / 2 - 150, 660, 300, 90, '↺ Ván mới', () => this.newGame(), { color: 0x238636 });
  }

  // ---------- điều khiển ----------
  get enemyReach(): Map<string, number> | null {
    return this.mode.k === 'idle' && this.peek ? reachable(this.s, this.peek) : null;
  }
  peek: Unit | null = null;

  setMode(m: Mode) { this.mode = m; if (m.k !== 'idle') this.peek = null; this.redraw(); }

  onTile(x: number, y: number) {
    const s = this.s, m = this.mode;
    this.confirmEnd = false;
    this.confirmNewGame = false;
    if (s.winner || m.k === 'handoff' || m.k === 'buy') return;
    const u = unitAt(s, x, y), b = buildingAt(s, x, y);
    if (m.k === 'select') {
      if (m.reach.has(key(x, y)) && (!u || u === m.u)) {
        this.pendingUndo = clone(s);
        moveUnit(s, m.u, x, y);
        const mu = unitAt(s, x, y)!;
        this.info = `${sp(mu).name}: chọn việc làm tiếp. "Huỷ" để đi lại.`;
        return this.setMode({ k: 'action', u: mu });
      }
      this.info = '';
      return this.selectAt(u, b);
    }
    if (m.k === 'target') {
      if (u && m.targets.includes(u)) {
        if (m.pick === u) return this.doAttack(m.u, u);
        const f = forecast(s, m.u, u);
        this.info = `${sp(m.u).name} đánh ${sp(u).name}: gây ${f.dmg} (${f.pct}% máu của nó)${f.kill ? ', hạ được' : ''}; bị trả khoảng ${f.back}. Né có thể làm giảm. Chạm lần nữa để đánh.`;
        return this.setMode({ ...m, pick: u });
      }
      return;
    }
    if (m.k === 'action') return;
    this.selectAt(u, b);
  }

  selectAt(u: Unit | undefined, b: Building | undefined) {
    const s = this.s;
    this.peek = null;
    if (u && u.side === s.side && !u.done && !u.fresh) {
      this.info = this.describe(u);
      return this.setMode({ k: 'select', u, reach: reachable(s, u) });
    }
    if (u) {
      this.info = this.describe(u) + (u.side !== s.side ? ' Vùng đỏ là chỗ nó đi tới được.' : u.fresh ? ' Mới gọi, lượt sau mới đi được.' : ' Đã hành động lượt này.');
      this.mode = { k: 'idle' };
      this.peek = u.side !== s.side ? u : null;
      return this.redraw();
    }
    if (b && buildable(s, b).length) return this.setMode({ k: 'buy', b });
    if (b) {
      const d = BUILDING[b.kind];
      this.info = `${d.name} (${b.owner ? SIDE_NAME[b.owner] : 'chưa ai giữ'}): máu ${b.hp}/${d.hp}, cho ${d.food.toLocaleString('vi-VN')} lương thực${d.fuel ? `, ${d.fuel} xăng` : ''} mỗi lượt, Thủ +${d.thu}${d.build ? ', gọi được quân' : ''}.`;
    } else this.info = '';
    this.setMode({ k: 'idle' });
  }

  describe(u: Unit) {
    const S = sp(u), t = this.s.terrain[u.y][u.x], b = buildingAt(this.s, u.x, u.y);
    const where = b ? BUILDING[b.kind].name : TERRAIN[t].name;
    return `${S.icon} ${S.name} (${S.kind}): ${u.hp}/${maxHp(S)} máu, ${soCon(u)} con, Công ${S.cong}, Thủ ${thuOf(this.s, u, { ...u, sp: 'kien' })} ở ${where}, bước ${S.buoc}, né ${Math.round(u.ne)}%.`;
  }

  startTarget(u: Unit, targets: Unit[]) {
    this.info = 'Chạm mục tiêu viền đỏ để xem dự báo.';
    this.setMode({ k: 'target', u, targets, pick: null });
  }

  doAttack(a: Unit, d: Unit) {
    this.pendingUndo = null;
    this.undo = []; // đánh có né theo may rủi nên không hoàn tác được
    const before = { an: sp(a).name, dn: sp(d).name };
    const r = attack(this.s, a, d);
    if (r) {
      const parts = [`${before.an} gây ${r.hit.dmg}${r.hit.dodged ? ' (bị né)' : ''}`];
      if (r.back) parts.push(`${before.dn} trả ${r.back.dmg}${r.back.dodged ? ' (né được)' : ''}`);
      if (r.killed.length) parts.push(`hạ ${r.killed.map(k => sp(k).name).join(', ')}`);
      this.info = parts.join('; ') + '.';
    }
    this.setMode({ k: 'idle' });
  }

  commit(fn: () => unknown, undoable: boolean) {
    if (undoable && this.pendingUndo) this.undo.push(this.pendingUndo);
    this.pendingUndo = null;
    fn();
    this.info = this.s.log[this.s.log.length - 1] ?? '';
    this.setMode({ k: 'idle' });
  }

  cancelMove() {
    if (this.pendingUndo) this.s = this.pendingUndo;
    this.pendingUndo = null;
    this.info = '';
    this.setMode({ k: 'idle' });
  }

  doUndo() {
    if (this.pendingUndo) return this.cancelMove();
    const prev = this.undo.pop();
    if (prev) { this.s = prev; this.info = 'Đã hoàn tác.'; }
    this.setMode({ k: 'idle' });
  }

  doBuy(b: Building, id: string) {
    this.undo.push(clone(this.s));
    const u = buy(this.s, b, id);
    this.info = u ? `Đã gọi ${speciesById(id).name}. Quân mới gọi lượt sau mới đi được.` : 'Không đủ lương thực hoặc xăng.';
    this.setMode({ k: 'idle' });
  }

  endTurn() {
    if (this.mode.k === 'action') this.cancelMove();
    const idle = this.s.units.filter(u => u.side === this.s.side && !u.done && !u.fresh).length;
    if (idle && !this.confirmEnd) {
      this.confirmEnd = true;
      this.info = `Còn ${idle} đơn vị chưa hành động. Bấm "Kết thúc lượt" lần nữa để chuyển lượt.`;
      return this.setMode({ k: 'idle' });
    }
    this.confirmEnd = false;
    this.undo = [];
    this.pendingUndo = null;
    endTurn(this.s);
    this.focusHome();
    this.info = '';
    this.setMode({ k: 'handoff' });
  }
  confirmEnd = false;

  confirmNew() {
    if (!this.confirmNewGame) { this.confirmNewGame = true; this.info = 'Bấm "Ván mới" lần nữa để bỏ ván này và chơi lại từ đầu.'; return this.redraw(); }
    this.newGame();
  }
  confirmNewGame = false;

  newGame() {
    this.confirmNewGame = false;
    this.s = newGame(BattleScene.startMap);
    this.focusHome();
    this.undo = []; this.pendingUndo = null; this.info = '';
    this.setMode({ k: 'handoff' });
  }
}
