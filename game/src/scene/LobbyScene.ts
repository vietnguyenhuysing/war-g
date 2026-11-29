// Sảnh khi mở game (D-191, I-754, I-749, I-750): bản đầu, gọn nhất.
// Nền là phòng của màn sắp chơi; giữa là thẻ màn đó (tên, phòng, quân mình, địch, ván dở); dưới là nút Chơi tiếp to trong tầm ngón cái,
// và hai nút Chọn màn, Cài đặt. Đang có ván dở thì nút là "Đánh tiếp", vẫn chỉ một lần chạm là vào trận.
import Phaser from 'phaser';
import { SIDE_NAME, Side, speciesById } from '../core/data';
import { MapDef } from '../core/mapdef';
import { STAGES, TIERS, TIER_NAME, Tier, baseOf, hasTiers, lastStage, newGame, rememberStage, stageTier, starText, starsOf, tierOf, tierOpen, wonSet } from '../core/maps';
import { roundsLeft } from '../core/rules';
import { ART_FILES, ROOMS, TERRAIN_ART, lightOf, roomName, roomOf } from './art';
import { ART_KEY, BattleScene, COLOR, EMOJI, FONT, H, MODE_KEY, TERRAIN_COLOR, W, txt } from './BattleScene';
import { peekSave } from './save';

const IDLE_MS = 600; // như cảnh trận (I-641): không có thao tác thì vòng vẽ nghỉ
const ROOM_T = 120; // cỡ một viên gạch của nền sảnh
const BTN_H = 96;
type Rect = { x: number; y: number; w: number; h: number };
type LMode = 'home' | 'stages' | 'settings';

/** Màn mà nút Chơi tiếp đưa vào: màn chơi gần nhất nếu còn ván dở hoặc chưa thắng; thắng rồi thì màn đầu tiên chưa thắng bản Thường. */
export function continueStage(): MapDef {
  const last = lastStage(), won = wonSet();
  if (peekSave(last) || !won.has(last.id)) return last;
  return STAGES.find(b => !won.has(b.id)) ?? last;
}

export class LobbyScene extends Phaser.Scene {
  mode: LMode = 'home';
  tab: Tier | null = null; // độ khó đang xem ở danh sách màn; null là theo màn sắp chơi
  target!: MapDef;
  artOn = true;
  bg!: Phaser.GameObjects.Container;
  layer!: Phaser.GameObjects.Container;
  lastActive = 0;
  /** Chỗ các nút trên màn hình, cho bài thử (game vẽ trên canvas nên không có nút HTML). */
  rects: Record<string, Rect> = {};
  stageRects: Rect[] = [];

  constructor() { super('lobby'); }

  preload() {
    this.load.maxParallelDownloads = 64;
    for (const f of ART_FILES) this.queueArt('art-' + f, f);
    this.queueRoom(roomOf(continueStage()));
  }

  queueArt(key: string, file: string) {
    if (!this.textures.exists(key)) this.load.svg(key, `${import.meta.env.BASE_URL}art/${file}.svg`, { width: 176, height: 176 });
  }

  queueRoom(room: string | null) {
    if (room && ROOMS.includes(room)) for (const t of TERRAIN_ART) this.queueArt(`art-${room}-${t}`, `${room}/${t}`);
  }

  create() {
    for (const ev of ['pointerdown', 'pointermove', 'wheel', 'touchstart', 'touchmove']) this.game.canvas.addEventListener(ev, () => this.wake(), { passive: true });
    this.events.on(Phaser.Scenes.Events.WAKE, () => this.refresh());
    this.game.events.on(Phaser.Core.Events.VISIBLE, () => { if (this.scene.isActive()) this.wake(); }); // app chạy ngầm rồi mở lại: vẽ lại sảnh
    this.refresh();
  }

  wake() {
    this.lastActive = performance.now();
    const loop = this.game.loop;
    if (!loop.running && !document.hidden) loop.wake();
  }

  update() {
    if (this.load.isLoading()) this.wake(); // đang nạp hình phòng thì chưa cho vòng vẽ nghỉ
    if (!this.input.activePointer.isDown && performance.now() - this.lastActive > IDLE_MS) this.game.loop.sleep();
  }

  /** Đọc lại tiến độ (mỗi lần mở sảnh, kể cả khi từ trận về) rồi vẽ. */
  refresh() {
    this.mode = 'home';
    this.tab = null;
    try { this.artOn = localStorage.getItem(ART_KEY) !== '0'; } catch { this.artOn = true; }
    this.target = continueStage();
    this.queueRoom(roomOf(this.target));
    if (this.load.list.size) {
      this.load.once(Phaser.Loader.Events.COMPLETE, () => this.draw());
      this.load.start();
    }
    this.draw();
  }

  art(id: string) {
    const k = 'art-' + id;
    return this.artOn && this.textures.exists(k) ? k : null;
  }

  /** Vào trận ở màn m (D-191): cảnh trận đã mở thì đổi màn ở đó, chưa thì mở cảnh trận lần đầu. */
  go(m: MapDef) {
    rememberStage(m);
    const b = this.scene.get('battle') as BattleScene;
    if (b.s) {
      this.scene.wake('battle');
      b.enterFromLobby(m);
    } else {
      BattleScene.startMap = m;
      this.scene.run('battle');
    }
    this.scene.sleep();
  }

  setMode(m: LMode) { this.mode = m; this.draw(); }

  // ---------- vẽ ----------
  draw() {
    if (!this.target) return;
    this.wake();
    this.bg?.destroy();
    this.layer?.destroy();
    this.bg = this.add.container(0, 0);
    this.layer = this.add.container(0, 0);
    this.rects = {};
    this.stageRects = [];
    const cardTop = 250;
    const playY = H - 330;
    const cardBottom = this.drawCard(cardTop, playY - 40);
    const squad = { top: cardBottom + 24, bottom: playY - 24 };
    this.drawRoom(squad.top, squad.bottom);
    this.drawSquad(squad.top, squad.bottom);
    this.drawTitle();
    this.drawPlay(playY);
    if (this.mode === 'stages') this.drawStages();
    if (this.mode === 'settings') this.drawSettings();
  }

  /** Nền: phòng của màn sắp chơi (I-749). Hàng trên là đồ đạc, hàng dưới nó là gầm, thảm trải chỗ đội mình đứng, còn lại là sàn. */
  drawRoom(rugTop: number, rugBottom: number) {
    const room = roomOf(this.target);
    const cols = Math.ceil(W / ROOM_T), rows = Math.ceil(H / ROOM_T);
    const r0 = Math.floor(rugTop / ROOM_T), r1 = Math.floor((rugBottom - 1) / ROOM_T);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const t = r === 0 ? 'dodac' : r === 1 ? 'gam' : r >= r0 && r <= r1 && c >= 1 && c <= cols - 2 ? 'tham' : 'san';
      const x = c * ROOM_T, y = r * ROOM_T;
      const k = (room && this.art(`${room}-${t}`)) || this.art(t);
      if (k) this.bg.add(this.add.image(x, y, k).setOrigin(0).setDisplaySize(ROOM_T, ROOM_T));
      else this.bg.add(this.add.rectangle(x, y, ROOM_T - 2, ROOM_T - 2, TERRAIN_COLOR[t as keyof typeof TERRAIN_COLOR]).setOrigin(0));
    }
    const light = this.artOn ? lightOf(room) : null;
    if (light) this.bg.add(this.add.rectangle(0, 0, W, H, light.color, light.alpha).setOrigin(0));
  }

  drawTitle() {
    // Tên game còn tạm (I-101): "Bầy thú" theo tên đang dùng ở trang web
    this.layer.add(this.add.text(W / 2, 60, 'Bầy thú', { ...txt(84, '#ffffff', true), stroke: '#1f2328', strokeThickness: 14 }).setOrigin(0.5, 0));
    const won = wonSet(), total = STAGES.reduce((n, b) => n + starsOf(b, won), 0);
    const t = this.add.text(W / 2, 178, `Vùng 1 · Bí ẩn trong khu phố · ⭐ ${total}/${STAGES.length * 3}`, { ...txt(26, '#ffffff', true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5, 0);
    const pill = this.add.graphics().fillStyle(0x1f2328, 0.8).fillRoundedRect(W / 2 - t.width / 2 - 20, 170, t.width + 40, t.height + 16, 22);
    this.layer.add([pill, t]);
  }

  /** Thẻ màn sắp chơi (I-750): tên, phòng, quân mình, địch (có trùm thì trùm đứng đầu), ván dở. Trả về đáy thẻ. */
  drawCard(top: number, maxBottom: number): number {
    const m = this.target, base = baseOf(m), won = wonSet(), saved = peekSave(m);
    const x0 = 40, w = W - 80, pad = 30;
    const items: Phaser.GameObjects.GameObject[] = [];
    let y = top + pad;
    const tier = hasTiers(base) ? ` · Bản ${TIER_NAME[tierOf(m)]}` : '';
    items.push(this.add.text(x0 + pad, y, m.stage ? `Màn ${m.stage}${tier}` : 'Bản đồ thử', txt(28, '#57606a', true)));
    items.push(this.add.text(x0 + w - pad, y - 2, starText(starsOf(base, won)), { ...txt(30, '#1f2328'), fontFamily: EMOJI }).setOrigin(1, 0));
    y += 44;
    const name = this.add.text(x0 + pad, y, m.name, { ...txt(46, '#1f2328', true), wordWrap: { width: w - 2 * pad } });
    items.push(name);
    y += name.height + 8;
    items.push(this.add.text(x0 + pad, y, `Phòng: ${roomName(m)}`, txt(28, '#57606a')));
    y += 54;
    // Địch của màn, kể cả quân tới sau (D-135); trùm đứng đầu
    items.push(this.add.text(x0 + pad, y, `Địch đang chờ · ${SIDE_NAME['ngoai-vuon']}`, txt(26, '#3d7a37', true)));
    this.kinds('ngoai-vuon', 6).forEach((id, i) => {
      const ux = x0 + pad + 46 + i * 98, uy = y + 92;
      items.push(this.add.rectangle(ux, uy + 34, 80, 28, COLOR['ngoai-vuon']).setStrokeStyle(3, 0xffffff));
      items.push(this.unitImage(id, ux, uy, 92));
    });
    y += 160;
    if (saved) {
      const left = roundsLeft(saved);
      items.push(this.add.text(x0 + pad, y, `⏸ Ván dở: vòng ${saved.round}${left <= 30 ? `, còn ${left} lượt` : ''}`, { ...txt(28, '#9a6700', true), fontFamily: `${FONT}, ${EMOJI}` }));
      y += 46;
    }
    const bottom = Math.min(maxBottom, y + pad - 10);
    const g = this.add.graphics();
    g.fillStyle(0x000000, 0.22).fillRoundedRect(x0 + 6, top + 10, w, bottom - top, 28);
    g.fillStyle(0xfffaf0, 0.96).fillRoundedRect(x0, top, w, bottom - top, 28);
    g.lineStyle(4, 0xffffff, 1).strokeRoundedRect(x0, top, w, bottom - top, 28);
    this.layer.add([g, ...items]);
    return bottom;
  }

  /** Các loài của phe side lúc vào màn sắp chơi, kể cả quân tới sau; trùm đứng đầu. */
  kinds(side: Side, max: number) {
    const s = newGame(this.target);
    const ids = [...s.units.filter(u => u.side === side).map(u => u.sp), ...(s.reserve ?? []).filter(r => r.side === side).map(r => r.sp)];
    return [...new Set(ids)].sort((a, b) => Number(!!speciesById(b).boss) - Number(!!speciesById(a).boss)).slice(0, max);
  }

  /** Hình quân (hình thử), không có thì emoji. */
  unitImage(id: string, x: number, y: number, size: number) {
    const k = this.art(id);
    return k ? this.add.image(x, y, k).setDisplaySize(size, size) : this.add.text(x, y, speciesById(id).icon, { fontFamily: EMOJI, fontSize: `${Math.round(size * 0.7)}px` }).setOrigin(0.5);
  }

  /** Đội của mình đứng trên thảm giữa thẻ màn và nút chơi: từng đội quân lúc vào trận, tối đa 5 (I-750). */
  drawSquad(top: number, bottom: number) {
    const s = newGame(this.target);
    const mine = [...s.units.filter(u => u.side === 'trong-nha').map(u => u.sp), ...(s.reserve ?? []).filter(r => r.side === 'trong-nha').map(r => r.sp)].slice(0, 5);
    if (!mine.length || bottom - top < 150) return;
    const size = Math.min(130, bottom - top - 70), step = Math.min(size + 6, (W - 80) / mine.length);
    const cy = Math.min(bottom - size / 2 - 24, (top + bottom) / 2 + 30), x0 = W / 2 - ((mine.length - 1) * step) / 2;
    mine.forEach((id, i) => {
      const x = x0 + i * step;
      this.layer.add(this.add.ellipse(x, cy + size * 0.36, size * 0.86, size * 0.32, 0x1f2328, 0.7));
      this.layer.add(this.add.ellipse(x, cy + size * 0.36, size * 0.8, size * 0.27, COLOR['trong-nha']).setStrokeStyle(3, 0xffffff));
      this.layer.add(this.unitImage(id, x, cy, size));
    });
    if (bottom - top < size + 110) return;
    const t = this.add.text(W / 2, cy - size / 2 - 50, `Đội của bạn · ${SIDE_NAME['trong-nha']}`, txt(26, '#ffffff', true)).setOrigin(0.5, 0);
    this.layer.add([this.add.graphics().fillStyle(0x1f2328, 0.8).fillRoundedRect(W / 2 - t.width / 2 - 20, t.y - 8, t.width + 40, t.height + 16, 22), t]);
  }

  /** Nút to "Chơi tiếp" ở một phần ba dưới (I-299, I-309), dưới nó là Chọn màn và Cài đặt. */
  drawPlay(y: number) {
    const m = this.target, saved = peekSave(m), fresh = !saved && !wonSet().size && m === STAGES[0];
    const w = W - 120, x = 60, h = 150;
    const g = this.add.graphics();
    g.fillStyle(0x000000, 0.25).fillRoundedRect(x + 4, y + 12, w, h, 40);
    g.fillStyle(0x1a7f37, 1).fillRoundedRect(x, y + 8, w, h, 40); // mép dưới đậm: nút nổi như kẹo
    g.fillStyle(0x2ea043, 1).fillRoundedRect(x, y, w, h, 40);
    g.lineStyle(5, 0xffffff, 1).strokeRoundedRect(x, y, w, h, 40);
    const label = saved ? '▶ Đánh tiếp' : fresh ? '▶ Bắt đầu' : '▶ Chơi tiếp';
    const sub = `${m.stage ? `Màn ${m.stage}` : m.name} · ${saved ? `vòng ${saved.round}` : 'ván mới'}`;
    this.layer.add([g,
      this.add.text(W / 2, y + 22, label, { ...txt(56, '#ffffff', true), stroke: '#1a7f37', strokeThickness: 6 }).setOrigin(0.5, 0),
      this.add.text(W / 2, y + 96, sub, txt(28, '#eafbe9', true)).setOrigin(0.5, 0)]);
    this.hit({ x, y, w, h }, 'play', () => this.go(m));
    const bw = (w - 20) / 2, by = y + h + 34;
    this.button({ x, y: by, w: bw, h: 104 }, '🏁 Chọn màn', 'stages', () => this.setMode('stages'));
    this.button({ x: x + bw + 20, y: by, w: bw, h: 104 }, '⚙ Cài đặt', 'settings', () => this.setMode('settings'));
  }

  /** Vùng chạm vô hình; ghi chỗ vào rects cho bài thử. */
  hit(r: Rect, name: string, cb: () => void) {
    this.rects[name] = r;
    this.layer.add(this.add.rectangle(r.x, r.y, r.w, r.h, 0x000000, 0).setOrigin(0).setInteractive().on('pointerup', (_p: unknown, _x: unknown, _y: unknown, e: Phaser.Types.Input.EventData) => { e?.stopPropagation(); cb(); }));
  }

  button(r: Rect, label: string, name: string, cb: () => void, opts: { color?: number; enabled?: boolean; size?: number; round?: number } = {}) {
    const en = opts.enabled ?? true;
    const g = this.add.graphics();
    g.fillStyle(en ? opts.color ?? 0x30363d : 0x2a2f36, 0.95).fillRoundedRect(r.x, r.y, r.w, r.h, opts.round ?? 24);
    g.lineStyle(3, en ? 0xffffff : 0x56606b, en ? 0.9 : 1).strokeRoundedRect(r.x, r.y, r.w, r.h, opts.round ?? 24);
    this.layer.add([g, this.add.text(r.x + r.w / 2, r.y + r.h / 2, label, { ...txt(opts.size ?? 32, en ? '#ffffff' : '#6e7681', true), fontFamily: `${FONT}, ${EMOJI}`, align: 'center' }).setOrigin(0.5)]);
    if (en) this.hit(r, name, cb);
    else this.rects[name] = r;
  }

  /** Lớp tối phủ màn hình, chạm ra ngoài bảng thì đóng bảng. */
  shade() {
    this.layer.add(this.add.rectangle(0, 0, W, H, 0x000000, 0.6).setOrigin(0).setInteractive().on('pointerup', () => this.setMode('home')));
  }

  panel(x: number, y: number, w: number, h: number) {
    this.layer.add(this.add.graphics().fillStyle(0x22272e, 1).fillRoundedRect(x, y, w, h, 28).lineStyle(3, 0x56606b, 1).strokeRoundedRect(x, y, w, h, 28));
    this.layer.add(this.add.rectangle(x, y, w, h, 0, 0).setOrigin(0).setInteractive()); // chạm trong bảng không đóng bảng
  }

  /** Danh sách màn (D-134, D-145, D-183): ba bản độ khó, 10 màn hai cột; màn có ván dở có dấu ⏸. Chuyển từ menu ⋯ trong trận ra đây (D-191). */
  drawStages() {
    this.shade();
    const gap = 12, x0 = 16, VW = W - 32, bw = (VW - 32 - gap) / 2, rows = Math.ceil(STAGES.length / 2), tabH = 76;
    const top = H - 40 - (rows + 1) * (BTN_H + gap);
    const tab = this.tab ?? tierOf(this.target), won = wonSet();
    this.panel(x0, top - 70 - tabH - gap, VW, (rows + 1) * (BTN_H + gap) + 78 + tabH + gap);
    const total = STAGES.reduce((n, b) => n + starsOf(b, won), 0);
    this.layer.add(this.add.text(W / 2, top - 56 - tabH - gap, `Vùng 1 · Bí ẩn trong khu phố · ⭐ ${total}/${STAGES.length * 3}`, { ...txt(28, '#c9d1d9', true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5, 0));
    const tw = (VW - 32 - 2 * gap) / 3;
    TIERS.forEach((t, i) => this.button({ x: x0 + 16 + i * (tw + gap), y: top - 14 - tabH, w: tw, h: tabH }, TIER_NAME[t], 'tab-' + t, () => { this.tab = t; this.draw(); }, { color: t === tab ? 0x1f6feb : 0x30363d, size: 26, round: 18 }));
    STAGES.forEach((base, i) => {
      const r = { x: x0 + 16 + (i % 2) * (bw + gap), y: top + Math.floor(i / 2) * (BTN_H + gap), w: bw, h: BTN_H };
      this.stageRects.push(r);
      const m = stageTier(base, tab), open = tierOpen(base, tab, won), only = tab !== 'thuong' && !hasTiers(base);
      const mark = peekSave(m) ? '⏸ ' : '';
      const label = `${mark}Màn ${base.stage} ${starText(starsOf(base, won))}${only || open ? '' : ' 🔒'}\n${only ? 'chỉ có bản Thường' : open ? base.name : `thắng bản ${TIER_NAME[tab === 'kho' ? 'thuong' : 'kho']} để mở`}`;
      this.button(r, label, 'stage-' + i, () => this.go(m), { color: m.id === this.target.id ? 0x238636 : 0x30363d, size: 22, enabled: open, round: 18 });
    });
    this.button({ x: x0 + 16, y: top + rows * (BTN_H + gap), w: VW - 32, h: BTN_H }, 'Đóng', 'close', () => this.setMode('home'), { size: 28, round: 18 });
  }

  /** Cài đặt: hình thử (chuyển từ menu ⋯ trong trận ra đây, D-191), chơi với máy hay hai người. */
  drawSettings() {
    this.shade();
    let two = false;
    try { two = localStorage.getItem(MODE_KEY) === 'hai-nguoi'; } catch { /* để chơi với máy */ }
    const items: [string, string, () => void][] = [
      [this.artOn ? '🎨 Hình thử: đang bật' : '🎨 Hình thử: đang tắt (hình khối)', 'art', () => {
        this.artOn = !this.artOn;
        try { localStorage.setItem(ART_KEY, this.artOn ? '1' : '0'); } catch { /* bỏ qua */ }
        this.draw();
      }],
      [two ? '👥 Hai người chung máy' : '🤖 Chơi với máy', 'ai', () => {
        try { localStorage.setItem(MODE_KEY, two ? 'may' : 'hai-nguoi'); } catch { /* bỏ qua */ }
        this.draw();
      }],
      ['Đóng', 'close', () => this.setMode('home')],
    ];
    const gap = 16, top = H - 40 - items.length * (BTN_H + gap) - 60;
    this.panel(16, top - 30, W - 32, items.length * (BTN_H + gap) + 100);
    this.layer.add(this.add.text(W / 2, top - 10, 'Cài đặt · chạm để đổi', txt(28, '#c9d1d9', true)).setOrigin(0.5, 0));
    items.forEach(([label, name, cb], i) => this.button({ x: 40, y: top + 50 + i * (BTN_H + gap), w: W - 80, h: BTN_H }, label, name, cb, { size: 30, round: 18, color: name === 'close' ? 0x30363d : 0x3b444f }));
  }
}
