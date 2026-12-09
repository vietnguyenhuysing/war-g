// Sảnh khi mở game (D-191, D-224), đồng bộ chất liệu giấy kem & viền mực nâu (#2a1a10) theo mock 4, 5, 6.
// Nền là phòng của màn sắp chơi. Trên cùng: thể lực, xu (mẫu), hạt giống và nút ⚙; dưới đó là thanh vùng mở sơ đồ màn theo phòng.
// Giữa là thẻ giấy note màn sắp chơi (chạm mở bảng trước trận); đội mình đứng trên thảm (chạm thú hiện câu thoại tính cách), hai nút nổi quà và quảng cáo bên phải;
// nút Chơi tiếp (xanh lá) hoặc Đánh tiếp (xanh lam khi có ván dở); dưới cùng là thanh tab Bầy thú, Đi, Nhiệm vụ, Shop.
import Phaser from 'phaser';
import { SIDE_NAME, Side, capDichPhanTram, speciesById } from '../core/data';
import { MapDef, capDichOf, rulesBrief } from '../core/mapdef';
import { STAGES, TIERS, TIER_NAME, Tier, baseOf, boostOpen, hasTiers, isStandIn, lastStage, newGame, rememberStage, stageTier, starText, starsOf, tierOf, tierOpen, totalStars, wonSet } from '../core/maps';
import { buildingAt, canSee, sightOf } from '../core/rules';
import { ART_FILES, UNIT_PNG, HOUSE_KEY, HOUSE_SETS, HOUSE_SET_NAME, ROOMS, TERRAIN_ART, lightOf, readHouseSet, roomName, roomOf } from './art';
import { FLAT_KEY } from './tilt';
import { drawMiniBoard, queueMiniBoard } from './miniBoard';
import { ART_KEY, BattleScene, COLOR, EMOJI, FONT, H, MODE_KEY, TERRAIN_COLOR, W, txt } from './BattleScene';
import { CARRY_AT, SKILLS, carriedSkills, carryNewSkills, carrySlots, levelOf, markSeenLevel, rewardsAt, seenLevel, toggleCarry } from '../core/chihuy';
import { peekSave } from './save';
import { SEED_WIN, loadSeeds } from '../core/hatgiong';
import { STAMINA_COST, costOf, loadStamina, nextRegenMs, refillStamina, staminaMaxNow, sweep, sweepTier } from '../core/theluc';
import {
  BLUE, BLUE_DK, CREAM, GOLD, GREEN, GREEN_DK, INK, INK_S, NOTE, PAPER, Page, SAMPLE, SUB_S, TABBAR_H,
  UI_ICONS, boardOpen, chip, drawAd, drawBayThu, drawGift, drawQuests, drawShop, drawTabBar, drawToast, inkBox, pbtn, seg, stamp,
} from './lobbyPages';

const IDLE_MS = 600; // như cảnh trận (I-641): không có thao tác thì vòng vẽ nghỉ
const ROOM_T = 120; // cỡ một viên gạch của nền sảnh
const BTN_H = 92;
type Rect = { x: number; y: number; w: number; h: number };
type LMode = 'home' | 'stages' | 'settings' | 'brief' | 'brief-skills' | 'gift' | 'ad';

/** Màn mà nút Chơi tiếp đưa vào: màn chơi gần nhất nếu còn ván dở hoặc chưa thắng; thắng rồi thì màn đầu tiên chưa thắng bản Thường. */
export function continueStage(): MapDef {
  const last = lastStage(), won = wonSet();
  if (peekSave(last) || !won.has(last.id)) return last;
  return STAGES.find(b => !won.has(b.id)) ?? last;
}

export class LobbyScene extends Phaser.Scene {
  mode: LMode = 'home';
  tab: Tier | null = null; // độ khó đang xem ở danh sách màn; null là theo màn sắp chơi
  pick: MapDef | null = null; // màn đang xem ở bảng trước trận (I-778)
  back: LMode = 'home'; // đóng bảng trước trận thì về đúng chỗ cũ (I-302)
  page: Page = 'di'; // tab đang mở ở thanh tab (D-224)
  bt = { view: 'loai' as 'loai' | 'dich' | 'sao', sub: 'Bộ binh', reset: false, road: false, flash: '', scroll: 0, stripX: 0, filter: 'all', detail: null as string | null, dtab: 'chi-so' as 'chi-so' | 'khac-che' | 'cuong-hoa' };
  toastMsg = '';
  /** Vùng cuộn của Bảng sao (D-272): hộp chứa nội dung, mức cuộn tối đa, đang kéo hay không. */
  scrollBox: Phaser.GameObjects.Container | null = null;
  scrollMax = 0;
  dragged = false;
  /** Dải nhánh vuốt ngang của Bảng sao (D-273): hộp chứa, mức cuộn tối đa, chỗ trên màn hình, chỗ gốc từng ô. */
  stripBox: Phaser.GameObjects.Container | null = null;
  stripMax = 0;
  stripY = 0;
  stripH = 0;
  stripTiles: Record<string, Rect> = {};
  private dragFrom = { x: 0, y: 0, scroll: 0, strip: 0, onStrip: false, axis: '' };
  toastUntil = 0;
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
    for (const f of UI_ICONS) this.load.svg('ui-' + f, `${import.meta.env.BASE_URL}art/ui/${f}.svg`, { width: 96, height: 96 }); // icon và hình quân của Bảng sao (D-272)
    this.queueRoom(roomOf(continueStage()));
  }

  queueArt(key: string, file: string) {
    if (this.textures.exists(key)) return;
    if (UNIT_PNG.includes(file)) this.load.image(key, `${import.meta.env.BASE_URL}art/quan/${file}.png`); // hình quân chính thức (I-876)
    else this.load.svg(key, `${import.meta.env.BASE_URL}art/${file}.svg`, { width: 176, height: 176 });
  }

  queueRoom(room: string | null) {
    if (room && ROOMS.includes(room)) for (const t of TERRAIN_ART) this.queueArt(`art-${room}-${t}`, `${room}/${t}`);
  }

  create() {
    for (const ev of ['pointerdown', 'pointermove', 'wheel', 'touchstart', 'touchmove']) this.game.canvas.addEventListener(ev, () => this.wake(), { passive: true });
    this.events.on(Phaser.Scenes.Events.WAKE, () => this.refresh());
    const onStrip = (y: number) => this.stripMax > 0 && y >= this.stripY && y <= this.stripY + this.stripH;
    this.input.on('pointerdown', (p: Phaser.Input.Pointer) => { this.dragged = false; this.dragFrom = { x: p.x, y: p.y, scroll: this.bt.scroll, strip: this.bt.stripX, onStrip: onStrip(p.y), axis: '' }; });
    this.input.on('pointermove', (p: Phaser.Input.Pointer) => {
      if (!p.isDown) return;
      const f = this.dragFrom, dx = p.x - f.x, dy = p.y - f.y;
      if (!f.axis && (Math.abs(dx) > 14 || Math.abs(dy) > 14)) { f.axis = f.onStrip ? 'x' : 'y'; this.dragged = true; }
      if (f.axis === 'x') this.scrollStripTo(f.strip - dx);
      else if (f.axis === 'y' && this.scrollMax > 0) this.scrollTo(f.scroll - dy);
    });
    this.input.on('wheel', (p: Phaser.Input.Pointer, _o: unknown, dx: number, dy: number) => {
      if (onStrip(p.y)) this.scrollStripTo(this.bt.stripX + (dx || dy));
      else if (this.scrollMax > 0) this.scrollTo(this.bt.scroll + dy);
    });
    this.game.events.on(Phaser.Core.Events.VISIBLE, () => { if (this.scene.isActive()) this.wake(); }); // app chạy ngầm rồi mở lại: vẽ lại sảnh
    this.refresh();
  }

  /** Cuộn vùng nội dung của Bảng sao tới mức v (giữ trong [0, tối đa]). */
  scrollTo(v: number) {
    this.bt.scroll = Math.max(0, Math.min(this.scrollMax, v));
    if (this.scrollBox) this.scrollBox.y = -this.bt.scroll;
  }

  /** Vuốt dải nhánh ngang tới mức v; cập nhật chỗ các ô cho bài thử (ô ra ngoài màn hình thì bỏ khỏi rects). */
  scrollStripTo(v: number) {
    this.bt.stripX = Math.max(0, Math.min(this.stripMax, v));
    if (this.stripBox) this.stripBox.x = -this.bt.stripX;
    for (const [k, r] of Object.entries(this.stripTiles)) {
      const x = r.x - this.bt.stripX;
      if (x >= 0 && x + r.w <= W) this.rects[k] = { ...r, x }; else delete this.rects[k];
    }
  }

  wake() {
    this.lastActive = performance.now();
    const loop = this.game.loop;
    if (!loop.running && !document.hidden) loop.wake();
  }

  update() {
    if (this.load.isLoading()) this.wake(); // đang nạp hình phòng thì chưa cho vòng vẽ nghỉ
    if (performance.now() < this.toastUntil) this.wake(); // đang hiện câu báo thì chờ nó tự tắt
    if (!this.input.activePointer.isDown && performance.now() - this.lastActive > IDLE_MS) this.game.loop.sleep();
  }

  /** Đọc lại tiến độ (mỗi lần mở sảnh, kể cả khi từ trận về) rồi vẽ. */
  refresh() {
    this.mode = 'home';
    this.tab = null;
    this.pick = null;
    this.page = 'di';
    this.bt.detail = null;
    this.toastUntil = 0;
    try { this.artOn = localStorage.getItem(ART_KEY) !== '0'; } catch { this.artOn = true; }
    this.target = continueStage();
    this.queueRoom(roomOf(this.target));
    queueMiniBoard(this, this.target, newGame(this.target));
    if (this.load.list.size) {
      this.load.once(Phaser.Loader.Events.COMPLETE, () => this.draw());
      this.load.start();
    }
    this.draw();
    this.announceLevel();
  }

  /** Báo lên cấp chỉ huy (D-234): chỉ khi bảng sao đã mở (từ màn 3), mỗi cấp báo một lần; lên nhiều cấp cùng lúc thì gộp. */
  announceLevel() {
    if (!boardOpen()) return;
    const lv = levelOf(totalStars()), seen = seenLevel();
    if (lv <= seen) return;
    markSeenLevel(lv);
    refillStamina(staminaMaxNow()); // lên cấp chỉ huy thì hồi đầy thể lực (D-090)
    carryNewSkills(seen, totalStars()); // kỹ năng vừa mở tự vào ô mang còn trống (D-235)
    const got: string[] = [];
    for (let n = seen + 1; n <= lv; n++) got.push(...rewardsAt(n));
    this.say(`🎖 Cấp chỉ huy ${lv}! Thể lực hồi đầy. ${got.slice(0, 3).join(', ')}${got.length > 3 ? ' …' : ''}`);
  }

  art(id: string) {
    const k = 'art-' + id;
    return this.artOn && this.textures.exists(k) ? k : null;
  }

  /** Vào trận ở màn m (D-191): cảnh trận đã mở thì đổi màn ở đó, chưa thì mở cảnh trận lần đầu. */
  go(m: MapDef, rulesSeen = false) {
    if (!peekSave(m) && this.vsAi() && loadStamina(staminaMaxNow()) < costOf(m)) return this.say(this.noStaminaMsg(costOf(m))); // D-090
    rememberStage(m);
    BattleScene.rulesSeen = rulesSeen; // đã đọc luật ở bảng trước trận thì trận không bật lại bảng luật (I-778)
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

  /** Đang chơi với máy (không phải hai người chung máy): chỉ khi đó ván mới tốn thể lực. */
  vsAi(): boolean { try { return localStorage.getItem(MODE_KEY) !== 'hai-nguoi'; } catch { return true; } }

  /** Câu báo thiếu thể lực, kèm lúc hồi điểm kế. */
  noStaminaMsg(need: number): string {
    const max = staminaMaxNow(), have = loadStamina(max), ms = nextRegenMs(max);
    const wait = ms ? `; điểm kế hồi sau ${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}` : '';
    return `Không đủ thể lực: cần ⚡${need}, đang có ⚡${have}. Hồi 1 điểm mỗi 6 phút${wait}.`;
  }

  /** Quét nhanh màn base times lần (D-240): báo kết quả, vẽ lại số. */
  doSweep(base: MapDef, times: number) {
    const r = sweep(base, wonSet(), times, staminaMaxNow());
    if (!r.ok) return this.say(r.why.startsWith('Thiếu ⚡') ? this.noStaminaMsg(r.cost) : r.why);
    this.say(`⚡ Quét nhanh màn ${base.stage} ×${times} (bản ${TIER_NAME[r.tier!]}): 🌱 +${r.seeds.toLocaleString('vi-VN')}, ⚡ −${r.cost}`);
  }

  /** Mở một tab ở thanh tab; tab Bầy thú mở lại từ lưới loài. */
  openPage(p: Page) { this.page = p; this.mode = 'home'; this.bt.detail = null; this.draw(); }

  /** Câu báo nhỏ, tự tắt sau chưa tới 2 giây. */
  say(msg: string) {
    this.toastMsg = msg;
    this.toastUntil = performance.now() + 1800;
    this.draw();
    this.time.delayedCall(1850, () => { if (performance.now() >= this.toastUntil) this.draw(); });
  }

  /** Mở bảng trước trận của màn m (I-778); back là chỗ về khi đóng bảng. */
  openBrief(m: MapDef, back: LMode) { this.pick = m; this.back = back; this.setMode('brief'); }

  // ---------- vẽ ----------
  draw() {
    if (!this.target) return;
    this.wake();
    this.bg?.destroy();
    this.layer?.destroy();
    this.scrollBox = null; this.scrollMax = 0; this.stripBox = null; this.stripMax = 0; this.stripTiles = {};
    this.bg = this.add.container(0, 0);
    this.layer = this.add.container(0, 0);
    this.rects = {};
    this.stageRects = [];
    if (this.page === 'di') {
      const cardTop = 212;
      const playY = H - TABBAR_H - 34 - 148;
      const cardBottom = this.drawCard(cardTop, playY - 36);
      const mid = { top: cardBottom + 20, bottom: playY - 20 };
      this.drawRoom();
      this.bg.add(this.add.rectangle(0, 0, W, H, 0x1a1008, 0.3).setOrigin(0)); // sàn sảnh dịu đi cho sa bàn nổi lên
      this.drawPreview(mid.top, mid.bottom);
      this.drawTopBar();
      this.drawFloats(mid.top, mid.bottom);
      this.drawPlay(playY);
    } else if (this.page === 'bay-thu') drawBayThu(this);
    else if (this.page === 'nhiem-vu') drawQuests(this);
    else drawShop(this);
    if (!(this.page === 'bay-thu' && this.bt.detail)) drawTabBar(this); // trang chi tiết loài che cả thanh tab (mock 18)
    if (this.mode === 'stages') this.drawStages();
    if (this.mode === 'settings') this.drawSettings();
    if (this.mode === 'brief') this.drawBrief();
    if (this.mode === 'brief-skills') { this.drawBrief(); this.drawBriefSkills(); }
    if (this.mode === 'gift') drawGift(this);
    if (this.mode === 'ad') drawAd(this);
    if (performance.now() < this.toastUntil) drawToast(this, this.toastMsg);
    (this.input as unknown as { preUpdate?: () => void }).preUpdate?.();
  }

  /** Nền: phòng của màn sắp chơi (I-749). Hàng trên là đồ đạc, hàng dưới nó là gầm, còn lại là sàn. */
  drawRoom() {
    const room = roomOf(this.target);
    const cols = Math.ceil(W / ROOM_T), rows = Math.ceil(H / ROOM_T);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const t = r === 0 ? 'dodac' : r === 1 ? 'gam' : 'san';
      const x = c * ROOM_T, y = r * ROOM_T;
      const k = (room && this.art(`${room}-${t}`)) || this.art(t);
      if (k) this.bg.add(this.add.image(x, y, k).setOrigin(0).setDisplaySize(ROOM_T, ROOM_T));
      else this.bg.add(this.add.rectangle(x, y, ROOM_T - 2, ROOM_T - 2, TERRAIN_COLOR[t as keyof typeof TERRAIN_COLOR]).setOrigin(0));
    }
    const light = this.artOn ? lightOf(room) : null;
    if (light) this.bg.add(this.add.rectangle(0, 0, W, H, light.color, light.alpha).setOrigin(0));
  }

  /** Thanh trên: thể lực và hạt giống thật, xu mẫu (dấu MẪU gắn mép dưới không che số), nút ⚙ nắp chai; dưới là thanh vùng nền giấy kem viền mực. */
  drawTopBar() {
    let x = 20;
    const max = staminaMaxNow();
    x += chip(this, x, 22, `⚡ ${loadStamina(max)}/${max}`) + 10;
    const xuW = chip(this, x, 22, `🪙 ${SAMPLE.xu.toLocaleString('vi-VN')}`);
    stamp(this, x + xuW - 24, 86, 'MẪU', 15); // đặt dưới mép phải viên xu để đọc trọn số 1.250
    x += xuW + 10;
    chip(this, x, 22, `🌱 ${loadSeeds().toLocaleString('vi-VN')}`);
    const gr = { x: W - 106, y: 10, w: 88, h: 88 };
    this.layer.add(this.add.graphics().fillStyle(INK, 1).fillCircle(gr.x + 44, gr.y + 49, 44).fillStyle(INK, 1).fillCircle(gr.x + 44, gr.y + 44, 44).fillStyle(CREAM, 1).fillCircle(gr.x + 44, gr.y + 44, 40));
    this.layer.add(this.add.text(gr.x + 44, gr.y + 44, '⚙', { ...txt(42, INK_S, true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5));
    this.hit(gr, 'settings', () => this.setMode('settings'));
    // Thanh vùng đồng bộ giấy kem viền mực (mock 4)
    const r = { x: 20, y: 112, w: W - 40, h: 88 };
    this.layer.add(inkBox(this.add.graphics(), r.x, r.y, r.w, r.h, 24, CREAM, 4, 5));
    this.layer.add(this.add.text(r.x + 22, r.y + r.h / 2, `Vùng 1 · Bí ẩn trong khu phố  ⭐ ${totalStars()}/${STAGES.length * 3}`, { ...txt(24, INK_S, true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0, 0.5));
    this.layer.add(this.add.text(r.x + r.w - 22, r.y + r.h / 2, 'Các vùng ›', txt(24, '#b54708', true)).setOrigin(1, 0.5));
    this.hit(r, 'stages', () => this.setMode('stages'));
  }

  /** Hai nút nổi bên phải dạng nắp chai viền mực nâu (mock 4, I-303): quà mỗi ngày có chấm đỏ, xem quảng cáo nhận thưởng. */
  drawFloats(top: number, bottom: number) {
    const x = W - 68, r = 44, y0 = Math.max(top + 46, (top + bottom) / 2 - 58);
    if (bottom - top < 2 * r * 2 + 24) return;
    ([['🎁', 0xe0523d, 'gift', '1'], ['📺', 0xf5b82e, 'ad', '']] as const).forEach(([ic, color, name, dot], i) => {
      const y = y0 + i * (2 * r + 24);
      this.layer.add(this.add.graphics()
        .fillStyle(INK, 1).fillCircle(x, y + 6, r)
        .fillStyle(INK, 1).fillCircle(x, y, r)
        .fillStyle(color, 1).fillCircle(x, y, r - 4));
      this.layer.add(this.add.text(x, y, ic, { fontFamily: EMOJI, fontSize: '42px' }).setOrigin(0.5));
      if (dot) {
        this.layer.add(this.add.circle(x + r - 6, y - r + 6, 16, 0xe0523d).setStrokeStyle(3, 0xffffff));
        this.layer.add(this.add.text(x + r - 6, y - r + 6, dot, txt(20, '#ffffff', true)).setOrigin(0.5));
      }
      this.hit({ x: x - r - 6, y: y - r - 6, w: 2 * r + 12, h: 2 * r + 12 }, name, () => this.setMode(name));
    });
  }

  /** Thẻ màn sắp chơi dạng Giấy Note dán băng keo (mock 4, 5): gọn theo chiều dọc và chạm vào mở ngay Bảng trước trận. */
  drawCard(top: number, maxBottom: number): number {
    const m = this.target, base = baseOf(m), won = wonSet(), saved = peekSave(m);
    const x0 = 32, w = W - 64, pad = 26;
    const items: Phaser.GameObjects.GameObject[] = [];
    let y = top + pad;
    const tier = hasTiers(base) ? ` · Bản ${TIER_NAME[tierOf(m)]}` : '';
    items.push(this.add.text(x0 + pad, y, m.stage ? `Màn ${m.stage}${tier}` : 'Bản đồ thử', txt(25, SUB_S, true)));
    items.push(this.add.text(x0 + w - pad, y - 2, starText(starsOf(base, won)), { ...txt(28, INK_S), fontFamily: EMOJI }).setOrigin(1, 0));
    y += 38;
    const name = this.add.text(x0 + pad, y, m.name, { ...txt(42, INK_S, true), wordWrap: { width: w - 2 * pad - 110 } });
    items.push(name);
    items.push(this.add.text(x0 + w - pad, y + 10, 'Luật ›', txt(22, '#2458b3', true)).setOrigin(1, 0));
    y += name.height + 6;
    const costTxt = costOf(m) ? `tốn ⚡${costOf(m)}` : 'không tốn ⚡';
    const seedTxt = `thắng 🌱 +${SEED_WIN[tierOf(m)]}`;
    items.push(this.add.text(x0 + pad, y, `Phòng: ${roomName(m)} · ${costTxt} · ${seedTxt}`, { ...txt(24, SUB_S, true), fontFamily: `${FONT}, ${EMOJI}` }));
    y += 42;

    // Đường kẻ nét đứt ngăn phần thông tin và hàng quân của người chơi
    const div = this.add.graphics().lineStyle(2, INK, 0.2);
    for (let dx = x0 + pad; dx < x0 + w - pad; dx += 18) div.lineBetween(dx, y, Math.min(dx + 10, x0 + w - pad), y);
    items.push(div);
    y += 14;

    // Phe Ta: mỗi loài trong ván một hình, kể cả quân tới sau (D-264). Quân địch xem ở bảng trước trận và trên sa bàn nhỏ
    const lbl = this.add.text(x0 + pad, y + 22, 'Phe Ta:', txt(24, '#2458b3', true));
    items.push(lbl);
    const mine = this.kinds('trong-nha', 6);
    const startX = x0 + pad + lbl.width + 46, step = Math.min(82, (w - 2 * pad - lbl.width - 46) / Math.max(1, mine.length));
    mine.forEach((id, i) => {
      const ux = startX + i * step, uy = y + 36;
      items.push(this.add.ellipse(ux, uy + 24, 62, 22, COLOR['trong-nha']).setStrokeStyle(3, 0xffffff)); // đế tròn là Trong nhà (I-629)
      items.push(this.unitImage(id, ux, uy, 68));
    });
    y += 78;

    if (saved) {
      const barG = inkBox(this.add.graphics(), x0 + pad, y, w - 2 * pad, 46, 14, 0xdbeafe, 3, 0);
      items.push(barG);
      items.push(this.add.text(x0 + pad + 16, y + 23, `⏸ Đang dở: lượt ${String(saved.round).padStart(2, '0')}/${String(saved.turnLimit).padStart(2, '0')} · chạm thẻ xem luật`, { ...txt(22, '#1e3a8a', true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0, 0.5));
      y += 54;
    }

    const bottom = Math.min(maxBottom, y + 16);
    const cardG = inkBox(this.add.graphics(), x0, top, w, bottom - top, 24, NOTE, 4, 7);
    // Miếng băng keo giấy dán đầu thẻ note (mock 4)
    const tape = this.add.graphics()
      .fillStyle(0xffffff, 0.72).fillRoundedRect(W / 2 - 70, top - 12, 140, 26, 6)
      .lineStyle(2, INK, 0.25).strokeRoundedRect(W / 2 - 70, top - 12, 140, 26, 6);
    this.layer.add([cardG, tape, ...items]);
    this.hit({ x: x0, y: top, w, h: bottom - top }, 'card-brief', () => this.openBrief(m, 'home'));
    return bottom;
  }

  /** Các loài của phe side lúc vào màn sắp chơi, kể cả quân tới sau; trùm đứng đầu. */
  kinds(side: Side, max: number, m: MapDef = this.target) {
    const s = newGame(m);
    const ids = [...s.units.filter(u => u.side === side).map(u => u.sp), ...(s.reserve ?? []).filter(r => r.side === side).map(r => r.sp)];
    return [...new Set(ids)].sort((a, b) => Number(!!speciesById(b).boss) - Number(!!speciesById(a).boss)).slice(0, max);
  }

  /** Hình quân (hình thử), không có thì emoji. */
  unitImage(id: string, x: number, y: number, size: number) {
    const k = this.art(id);
    return k ? this.add.image(x, y, k).setDisplaySize(size, size) : this.add.text(x, y, speciesById(id).icon, { fontFamily: EMOJI, fontSize: `${Math.round(size * 0.7)}px` }).setOrigin(0.5);
  }

  /** Sa bàn thu nhỏ của màn sắp chơi (D-262): số nhà mỗi bên ở trên, chạm vào bàn mở bảng trước trận. */
  drawPreview(top: number, bottom: number) {
    if (bottom - top < 150) return;
    const m = this.target, st = newGame(m);
    const head = bottom - top >= 300 ? 56 : 0;
    const side = 112; // chừa mép phải cho hai nắp chai quà và quảng cáo, chừa đều hai bên cho bàn nằm giữa
    const r = drawMiniBoard(this, m, st, { x: side, y: top + head, w: W - 2 * side, h: bottom - top - head - 8 });
    if (head) {
      const count = (own: Side | null) => st.buildings.filter(b => (b.owner ?? null) === own).length;
      const none = count(null);
      const t = this.add.text(W / 2, r.y - 40, `Nhà: bạn ${count('trong-nha')} · địch ${count('ngoai-vuon')}${none ? ` · trống ${none}` : ''}`, txt(23, INK_S, true)).setOrigin(0.5);
      this.layer.add([inkBox(this.add.graphics(), W / 2 - t.width / 2 - 20, t.y - t.height / 2 - 8, t.width + 40, t.height + 16, 20, CREAM, 3, 3), t]);
    }
    this.hit(r, 'ban-nho', () => this.openBrief(m, 'home'));
  }

  /** Nút to "Chơi tiếp" (xanh lá) hoặc "Đánh tiếp" (xanh lam khi có ván dở, theo mock 5). */
  drawPlay(y: number) {
    const m = this.target, saved = peekSave(m), fresh = !saved && !wonSet().size && m === STAGES[0];
    const w = W - 104, x = 52, h = 146;
    const fill = saved ? BLUE : GREEN, lip = saved ? BLUE_DK : GREEN_DK, strokeHex = saved ? '#1b4388' : '#1a7f37';
    const g = this.add.graphics();
    g.fillStyle(INK, 1).fillRoundedRect(x, y + 10, w, h, 38);
    g.fillStyle(INK, 1).fillRoundedRect(x, y, w, h, 38);
    g.fillStyle(lip, 1).fillRoundedRect(x + 5, y + 12, w - 10, h - 17, 33);
    g.fillStyle(fill, 1).fillRoundedRect(x + 5, y + 5, w - 10, h - 14, 33);
    const label = saved ? '▶ Đánh tiếp' : fresh ? '▶ Bắt đầu' : '▶ Chơi tiếp';
    const sub = `${m.stage ? `Màn ${m.stage}` : m.name} · ${saved ? `lượt ${saved.round}` : 'ván mới'}`;
    this.layer.add([
      g,
      this.add.text(W / 2, y + 20, label, { ...txt(54, '#ffffff', true), stroke: strokeHex, strokeThickness: 6 }).setOrigin(0.5, 0),
      this.add.text(W / 2, y + 92, sub, txt(27, saved ? '#dbeafe' : '#eafbe9', true)).setOrigin(0.5, 0),
    ]);
    this.hit({ x, y, w, h }, 'play', () => (saved || fresh ? this.go(m) : this.openBrief(m, 'home')));
  }

  /** Vùng chạm vô hình; ghi chỗ vào rects cho bài thử. */
  hit(r: Rect, name: string, cb: () => void) {
    this.rects[name] = r;
    this.layer.add(this.add.rectangle(r.x, r.y, r.w, r.h, 0x000000, 0).setOrigin(0).setInteractive().on('pointerup', (_p: unknown, _x: unknown, _y: unknown, e: Phaser.Types.Input.EventData) => { e?.stopPropagation(); if (this.dragged) return; cb(); }));
  }

  /** Nút bảng nổi đồng bộ giấy kem viền mực nâu. */
  button(r: Rect, label: string, name: string, cb: () => void, opts: { fill?: number; textColor?: string; enabled?: boolean; size?: number; round?: number } = {}) {
    pbtn(this, r, label, name, cb, {
      fill: opts.fill ?? CREAM,
      color: opts.textColor ?? INK_S,
      enabled: opts.enabled,
      size: opts.size ?? 28,
      round: opts.round ?? 20,
      shadow: 4,
    });
  }

  /** Lớp tối ấm phủ màn hình, chạm ra ngoài bảng thì đóng bảng. */
  shade(close: () => void = () => this.setMode('home')) {
    this.layer.add(this.add.rectangle(0, 0, W, H, 0x180e06, 0.58).setOrigin(0).setInteractive().on('pointerup', close));
  }

  /** Khung bảng nổi giấy kem ấm viền mực nâu. */
  panel(x: number, y: number, w: number, h: number, fill = PAPER) {
    this.layer.add(inkBox(this.add.graphics(), x, y, w, h, 28, fill, 5, 8));
    this.layer.add(this.add.rectangle(x, y, w, h, 0, 0).setOrigin(0).setInteractive()); // chạm trong bảng không đóng bảng
  }

  /** Sơ đồ màn chơi theo phòng trong nhà (D-134, D-145, D-183): ba bản độ khó, 10 màn hai cột ghi kèm tên phòng. */
  drawStages() {
    this.shade();
    const gap = 12, x0 = 16, VW = W - 32, bw = (VW - 32 - gap) / 2, rows = Math.ceil(STAGES.length / 2), tabH = 74;
    const panelH = (rows + 1) * (BTN_H + gap) + 84 + tabH + gap;
    const panelTop = Math.max(20, H - 24 - panelH);
    const top = panelTop + 74 + tabH + gap;
    const tab = this.tab ?? tierOf(this.target), won = wonSet();
    this.panel(x0, panelTop, VW, panelH, PAPER);
    const total = STAGES.reduce((n, b) => n + starsOf(b, won), 0);
    this.layer.add(this.add.text(W / 2, panelTop + 20, `🏠 Vùng 1 · Bí ẩn trong khu phố · ⭐ ${total}/${STAGES.length * 3}`, { ...txt(26, INK_S, true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5, 0));
    seg(this, x0 + 16, panelTop + 68, VW - 32, tabH, TIERS.map(t => [TIER_NAME[t], 'tab-' + t, t === tab, () => { this.tab = t; this.draw(); }]), 25);

    STAGES.forEach((base, i) => {
      const r = { x: x0 + 16 + (i % 2) * (bw + gap), y: top + Math.floor(i / 2) * (BTN_H + gap), w: bw, h: BTN_H };
      this.stageRects.push(r);
      const m = stageTier(base, tab), open = tierOpen(base, tab, won), only = tab !== 'thuong' && !hasTiers(base);
      const mark = peekSave(m) ? '⏸ ' : '';
      const room = roomName(base);
      const line1 = `${mark}M${base.stage} · ${room} ${starText(starsOf(base, won))}${only || open ? '' : ' 🔒'}`;
      const line2 = only ? 'chỉ có bản Thường' : open ? base.name : `thắng ${TIER_NAME[tab === 'kho' ? 'thuong' : 'kho']} để mở`;
      const isCurrent = m.id === this.target.id;
      this.button(r, `${line1}\n${line2}`, 'stage-' + i, () => this.openBrief(m, 'stages'), {
        fill: isCurrent ? NOTE : CREAM,
        size: 20,
        enabled: open,
        round: 18,
      });
    });
    this.button({ x: x0 + 16, y: top + rows * (BTN_H + gap), w: VW - 32, h: BTN_H }, 'Đóng', 'close', () => this.setMode('home'), { size: 28, round: 18, fill: CREAM });
  }

  /** Bảng trước trận (mock 6): giấy kem trượt lên, chọn độ khó kèm thưởng 🌱, khe Kỹ năng đổi trực tiếp tại chỗ (Mục 2), Quét nhanh và Vào trận. */
  drawBrief() {
    const m = this.pick ?? this.target, base = baseOf(m), won = wonSet(), saved = peekSave(m), s = newGame(m);
    const close = () => this.setMode(this.back);
    this.shade(close);
    const x0 = 16, w = W - 32, pad = 26, L = x0 + pad, IW = w - 2 * pad;
    const later: ((top: number) => void)[] = [];
    const texts: Phaser.GameObjects.Text[] = [];
    const text = (x: number, y: number, t: string, style: Phaser.Types.GameObjects.Text.TextStyle, wrap?: number) => {
      const o = this.add.text(x, y, t, { ...style, fontFamily: `${FONT}, ${EMOJI}`, ...(wrap ? { wordWrap: { width: wrap }, lineSpacing: 3 } : {}) });
      texts.push(o);
      return o;
    };
    let y = pad + 8;
    const t = hasTiers(base) ? ` · Bản ${TIER_NAME[tierOf(m)]}${isStandIn(m) ? ' (tạm dùng bản đồ thường)' : ''}` : '';
    text(L, y, `${m.stage ? `Màn ${m.stage} · ${roomName(m)}` : 'Bản đồ thử'}${t}  ${starText(starsOf(base, won))}`, txt(24, SUB_S, true), IW - 96);
    y += 36;
    y += text(L, y, m.name, txt(38, INK_S, true), IW - 96).height + 16;
    later.push(top => this.button({ x: x0 + w - pad - 88, y: top + pad - 2, w: 88, h: 88 }, '✕', 'brief-close', close, { size: 34, round: 44, fill: CREAM }));

    // Hình nhỏ bản đồ bên trái, thắng khi / thua khi bên phải
    const k = Math.floor(Math.min(184 / s.w, 236 / s.h)), bw = s.w * k, bh = s.h * k, by = y;
    later.push(top => this.drawMiniMap(s, L, top + by, k));
    const b = rulesBrief(m, s);
    const win = b?.win ?? [m.win === 'Chiếm hết nhà' ? 'Chiếm hết nhà trên bản đồ.' : `${m.win}.`];
    const lose = b?.lose ?? [];
    let ty = by;
    const tx = L + bw + 24, tw = IW - bw - 24;
    const part = (head: string, color: string, lines: string[]) => {
      if (!lines.length) return;
      ty += text(tx, ty, head, txt(24, color, true)).height + 3;
      for (const l of lines) ty += text(tx, ty, '• ' + l, txt(22, INK_S), tw).height + 4;
      ty += 8;
    };
    part('🏆 Thắng khi', '#1a7f37', win);
    part('💀 Thua khi', '#c0392b', lose);
    if (s.fog) ty += text(tx, ty, '🌫 Có sương mù: chỉ thấy quanh quân và nhà mình.', txt(21, SUB_S, true), tw).height + 4;
    y = Math.max(by + bh, ty) + 18;

    // Chọn độ khó kèm hạt giống thưởng (D-183, I-888)
    if (hasTiers(base)) {
      text(L, y, 'Độ khó · thưởng thắng máy', txt(23, SUB_S, true));
      y += 32;
      const gap = 12, cw = (IW - 2 * gap) / 3, cy = y;
      TIERS.forEach((tr, i) => {
        const mt = stageTier(base, tr), open = tierOpen(base, tr, won), active = tr === tierOf(m);
        const mark = !open
          ? `\n🔒 thắng ${TIER_NAME[tr === 'kho' ? 'thuong' : 'kho']}`
          : peekSave(mt) ? '\n⏸ ván dở' : won.has(mt.id) ? `\n✓ 🌱 +${SEED_WIN[tr]}` : `\n🌱 +${SEED_WIN[tr]}`;
        later.push(top => this.button({ x: L + i * (cw + gap), y: top + cy, w: cw, h: 88 }, TIER_NAME[tr] + mark, 'brief-' + tr, () => { this.pick = mt; this.draw(); },
          { fill: active ? GOLD : CREAM, size: open ? 22 : 19, round: 18, enabled: open }));
      });
      y += 88 + 16;
    }

    // Địch đang chờ xếp gọn một hàng ngang
    const ey = y;
    const cap = capDichOf(m); // địch có cấp (D-082): bản Khó, Siêu khó mạnh hơn bản Thường
    const elbl = text(L, ey + 18, cap > 1 ? `Địch cấp ${cap} (+${Math.round(capDichPhanTram(cap) * 100)}%):` : `Địch chờ · ${SIDE_NAME['ngoai-vuon']}:`, txt(23, '#3d7a37', true));
    const enemies = this.kinds('ngoai-vuon', 5, m);
    const ex0 = L + elbl.width + 42, estep = Math.min(78, (IW - elbl.width - 42) / Math.max(1, enemies.length));
    enemies.forEach((id, i) => later.push(top => {
      const ux = ex0 + i * estep, uy = top + ey + 32;
      this.layer.add(this.add.rectangle(ux, uy + 22, 60, 18, COLOR['ngoai-vuon']).setStrokeStyle(3, 0xffffff));
      this.layer.add(this.unitImage(id, ux, uy, 64));
    }));
    y += 72;

    // Khe Kỹ năng mang theo chọn trực tiếp tại chỗ (Mục 2; D-235)
    const stars = totalStars(), slots = carrySlots(levelOf(stars));
    const sk = saved ? saved.skills ?? [] : carriedSkills(stars);
    if (boostOpen(m) && slots > 0 && (!saved || sk.length)) {
      if (saved) {
        const names = sk.map(id => SKILLS.find(x => x.id === id)?.name).filter(Boolean).join(' · ');
        y += text(L, y, `✨ Kỹ năng ván dở: ${names}`, txt(23, SUB_S, true), IW).height + 12;
      } else {
        const sy = y;
        text(L, sy, `✨ Kỹ năng mang theo (${sk.length}/${slots})`, txt(23, SUB_S, true));
        const changeLbl = text(L + IW, sy, 'Đổi tại đây ›', txt(23, '#2458b3', true));
        changeLbl.setOrigin(1, 0);
        y += 32;
        const cols = Math.min(slots, 2), gap = 12, sw = (IW - (cols - 1) * gap) / cols, sh = 66;
        const rowsN = Math.ceil(slots / cols), slotY = y;
        for (let i = 0; i < slots; i++) {
          const id = sk[i], def = id ? SKILLS.find(x => x.id === id) : undefined;
          const col = i % cols, row = Math.floor(i / cols);
          later.push(top => {
            const rx = L + col * (sw + gap), ry = top + slotY + row * (sh + 10);
            this.layer.add(inkBox(this.add.graphics(), rx, ry, sw, sh, 16, def ? NOTE : CREAM, 3, 2));
            this.layer.add(this.add.text(rx + sw / 2, ry + sh / 2, def ? `★ ${def.name}` : '+ Chọn kỹ năng', { ...txt(22, def ? INK_S : SUB_S, true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5));
            this.hit({ x: rx, y: ry, w: sw, h: sh }, i === 0 ? 'brief-ky-nang' : `brief-ky-nang-${i}`, () => this.setMode('brief-skills'));
          });
        }
        later.push(top => this.hit({ x: L + IW - 180, y: top + sy - 8, w: 180, h: 40 }, 'brief-doi-ky-nang', () => this.setMode('brief-skills')));
        y += rowsN * sh + (rowsN - 1) * 10 + 14;
      }
    }

    // Quét nhanh (D-240): màn đã thắng bản Khó; nhận và tốn như bản cao nhất đã thắng
    if (hasTiers(base)) {
      const st = sweepTier(base, won);
      if (st) {
        const qy = y, gap = 12, qw = (IW - gap) / 2;
        ([1, 5] as const).forEach((n, i) => later.push(top => this.button({ x: L + i * (qw + gap), y: top + qy, w: qw, h: 88 },
          `⚡ Quét nhanh ×${n}\n🌱 +${(SEED_WIN[st] * n).toLocaleString('vi-VN')} · ⚡ −${STAMINA_COST[st] * n}`, 'quet-' + n, () => this.doSweep(base, n), { fill: GOLD, size: 22, round: 18 })));
        y += 88 + 14;
      } else y += text(L, y, '⚡ Quét nhanh: thắng bản Khó của màn này để mở', txt(22, SUB_S, true), IW).height + 14;
    }

    // Nút chính: Vào trận (xanh lá) hoặc Đánh tiếp (xanh lam khi bản này có ván dở)
    if (saved) y += text(L, y, `⏸ Đang có ván dở: lượt ${saved.round}`, txt(24, '#1e3a8a', true)).height + 10;
    const py = y, ph = 118;
    later.push(top => {
      const fill = saved ? BLUE : GREEN, lip = saved ? BLUE_DK : GREEN_DK, strokeHex = saved ? '#1b4388' : '#1a7f37';
      const g = this.add.graphics();
      g.fillStyle(INK, 1).fillRoundedRect(L, top + py + 8, IW, ph, 34);
      g.fillStyle(INK, 1).fillRoundedRect(L, top + py, IW, ph, 34);
      g.fillStyle(lip, 1).fillRoundedRect(L + 4, top + py + 10, IW - 8, ph - 14, 30);
      g.fillStyle(fill, 1).fillRoundedRect(L + 4, top + py + 4, IW - 8, ph - 12, 30);
      this.layer.add([g, this.add.text(W / 2, top + py + ph / 2, saved ? '▶ Đánh tiếp' : `▶ Vào trận${this.vsAi() && costOf(m) ? `  ⚡${costOf(m)}` : ''}`, { ...txt(46, '#ffffff', true), stroke: strokeHex, strokeThickness: 6, fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5)]);
      this.hit({ x: L, y: top + py, w: IW, h: ph }, 'go', () => this.go(m, true));
    });
    y += ph + 8 + pad;

    const top = Math.max(16, H - y);
    this.panel(x0, top, w, H - top + 40, CREAM);
    this.layer.add(this.add.graphics().fillStyle(0xcbb894, 1).fillRoundedRect(W / 2 - 46, top + 12, 92, 8, 4));
    for (const o of texts) { o.y += top; this.layer.add(o); }
    for (const f of later) f(top);
  }

  /** Khay chọn Kỹ năng mang theo ngay trên Bảng trước trận: các viên kỹ năng tự xuống dòng nên mở đủ 14 kỹ năng vẫn gọn trong khung nhỏ. */
  drawBriefSkills() {
    const close = () => this.setMode('brief');
    this.shade(close);
    const stars = totalStars(), lv = levelOf(stars), slots = carrySlots(lv), carried = carriedSkills(stars);
    const x0 = 20, w = W - 40, pad = 26, L = x0 + pad, IW = w - 2 * pad;

    // Tính vị trí từng viên kỹ năng trước để biết chính xác chiều cao bảng
    const pills: { id: string; label: string; on: boolean; mang: boolean; text: string; active: boolean; level: number; rx: number; ry: number; rw: number }[] = [];
    let px = L, py = 0;
    for (const k of SKILLS) {
      const on = lv >= k.level, mang = carried.includes(k.id);
      const label = `${mang ? '★' : on ? '✓' : '🔒'} ${k.name}${on ? '' : ` · cấp ${k.level}`}`;
      const probe = this.add.text(0, 0, label, txt(21, INK_S, true));
      const rw = Math.min(IW, probe.width + 30);
      probe.destroy();
      if (px + rw > L + IW && px > L) { px = L; py += 56; }
      pills.push({ id: k.id, label, on, mang, text: k.text, active: !!k.active, level: k.level, rx: px, ry: py, rw });
      px += rw + 8;
    }
    const pillsH = py + 52;
    const h = 132 + pillsH + 112 + 112;
    const top = Math.max(24, H - h + 20);
    this.panel(x0, top, w, h, PAPER);

    this.layer.add(this.add.text(L, top + 22, `✨ Chọn kỹ năng (${carried.length}/${slots})`, { ...txt(32, INK_S, true), fontFamily: `${FONT}, ${EMOJI}` }));
    this.layer.add(this.add.text(L, top + 66, `Chạm để mang hoặc bỏ · hết ô thì thay kỹ năng mang lâu nhất`, { ...txt(21, SUB_S), wordWrap: { width: IW } }));

    const basePillsY = top + 116;
    for (const p of pills) {
      const r = { x: p.rx, y: basePillsY + p.ry, w: p.rw, h: 48 };
      this.layer.add(inkBox(this.add.graphics(), r.x, r.y, r.w, r.h, 24, p.mang ? GOLD : p.on ? 0xdff2df : 0xe9dfc8, p.mang ? 4 : 3, 2));
      this.layer.add(this.add.text(r.x + r.w / 2, r.y + r.h / 2, p.label, { ...txt(21, p.on ? INK_S : SUB_S, true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5));
      const kind = p.active ? 'chủ động, 1 lần mỗi trận' : 'bị động';
      this.hit(r, 'chon-ky-nang-' + p.id, () => {
        if (!p.on) return this.say(`${SKILLS.find(x => x.id === p.id)?.name} (${kind}, mở ở cấp ${p.level}): ${p.text}`);
        const now = toggleCarry(p.id, stars);
        this.draw();
        const nm = SKILLS.find(x => x.id === p.id)?.name ?? p.id;
        this.say(now.includes(p.id) ? `Mang ${nm} (${kind}): ${p.text}` : `Đã bỏ ${nm} ra.`);
      });
    }

    // Hộp tóm tắt tác dụng của kỹ năng đang mang
    const infoY = basePillsY + pillsH + 14;
    const activeDesc = carried.length
      ? carried.map(id => { const k = SKILLS.find(x => x.id === id); return k ? `★ ${k.name}: ${k.text}` : ''; }).filter(Boolean).join('\n')
      : 'Chưa mang kỹ năng nào. Chạm một viên màu xanh ở trên để trang bị.';
    this.layer.add(inkBox(this.add.graphics(), L, infoY, IW, 88, 16, CREAM, 3, 0));
    this.layer.add(this.add.text(L + 16, infoY + 44, activeDesc, { ...txt(20, INK_S, false), fontFamily: `${FONT}, ${EMOJI}`, wordWrap: { width: IW - 32 }, lineSpacing: 3 }).setOrigin(0, 0.5));

    this.button({ x: L, y: infoY + 104, w: IW, h: 88 }, '✓ Xong · Quay lại bảng trước trận', 'brief-skills-close', close, { fill: GREEN, textColor: '#ffffff', size: 26, round: 22 });
  }

  /** Hình nhỏ bản đồ lúc vào trận: khung viền mực nâu ấm áp. */
  drawMiniMap(s: ReturnType<typeof newGame>, x: number, y: number, k: number) {
    const g = this.add.graphics();
    g.fillStyle(INK, 1).fillRoundedRect(x - 5, y - 5, s.w * k + 10, s.h * k + 10, 8);
    for (let ty = 0; ty < s.h; ty++) for (let tx = 0; tx < s.w; tx++) {
      const b = buildingAt(s, tx, ty);
      g.fillStyle(b ? (b.owner ? COLOR[b.owner] : 0xf3ecd8) : TERRAIN_COLOR[s.terrain[ty][tx]], 1).fillRect(x + tx * k, y + ty * k, k, k);
    }
    const sight = sightOf(s, 'trong-nha');
    for (const u of s.units) {
      if (!canSee(s, 'trong-nha', u, sight)) continue;
      const ux = x + (u.x + 0.5) * k, uy = y + (u.y + 0.5) * k, r1 = Math.max(5, k * 0.45), r2 = Math.max(3.5, k * 0.33);
      if (u.side === 'trong-nha') g.fillStyle(0xffffff, 1).fillCircle(ux, uy, r1).fillStyle(COLOR[u.side], 1).fillCircle(ux, uy, r2);
      else g.fillStyle(0xffffff, 1).fillRect(ux - r1, uy - r1, 2 * r1, 2 * r1).fillStyle(COLOR[u.side], 1).fillRect(ux - r2, uy - r2, 2 * r2, 2 * r2);
    }
    this.layer.add(g);
  }

  /** Cài đặt đồng bộ giấy kem viền mực nâu: hình thử, bộ nhà, sa bàn nghiêng hay phẳng, chơi với máy hay hai người. */
  drawSettings() {
    this.shade();
    let two = false;
    try { two = localStorage.getItem(MODE_KEY) === 'hai-nguoi'; } catch { /* để chơi với máy */ }
    const house = readHouseSet();
    let flat = false;
    try { flat = localStorage.getItem(FLAT_KEY) === '1'; } catch { /* để nghiêng */ }
    const items: [string, string, () => void][] = [
      [this.artOn ? '🎨 Hình thử: đang bật' : '🎨 Hình thử: đang tắt (hình khối)', 'art', () => {
        this.artOn = !this.artOn;
        try { localStorage.setItem(ART_KEY, this.artOn ? '1' : '0'); } catch { /* bỏ qua */ }
        this.draw();
      }],
      ['🏠 Bộ nhà: ' + HOUSE_SET_NAME[house], 'house', () => {
        const next = HOUSE_SETS[(HOUSE_SETS.indexOf(house) + 1) % HOUSE_SETS.length];
        try { if (next) localStorage.setItem(HOUSE_KEY, next); else localStorage.removeItem(HOUSE_KEY); } catch { /* bỏ qua */ }
        this.draw();
      }],
      [flat ? '🗺 Sa bàn: nhìn phẳng' : '🗺 Sa bàn: nghiêng', 'tilt', () => {
        try { if (flat) localStorage.removeItem(FLAT_KEY); else localStorage.setItem(FLAT_KEY, '1'); } catch { /* bỏ qua */ }
        this.draw();
      }],
      [two ? '👥 Hai người chung máy' : '🤖 Chơi với máy', 'ai', () => {
        try { localStorage.setItem(MODE_KEY, two ? 'may' : 'hai-nguoi'); } catch { /* bỏ qua */ }
        this.draw();
      }],
      ['Đóng', 'close', () => this.setMode('home')],
    ];
    const gap = 16, panelH = items.length * (BTN_H + gap) + 104, panelTop = Math.max(40, H - 40 - panelH);
    this.panel(16, panelTop, W - 32, panelH, PAPER);
    this.layer.add(this.add.text(W / 2, panelTop + 22, '⚙ Cài đặt · chạm để đổi', { ...txt(28, INK_S, true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5, 0));
    items.forEach(([label, name, cb], i) => this.button({ x: 40, y: panelTop + 80 + i * (BTN_H + gap), w: W - 80, h: BTN_H }, label, name, cb, {
      size: 28,
      round: 20,
      fill: name === 'close' ? GOLD : CREAM,
    }));
  }
}
