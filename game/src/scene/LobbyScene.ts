// Sảnh khi mở game (D-191, I-754, I-749, I-750), bản đầy đủ theo mock 4 (D-224).
// Nền là phòng của màn sắp chơi. Trên cùng: thể lực, xu, hạt giống (số mẫu) và nút ⚙; dưới đó là thanh vùng có tổng sao và "Các vùng ›" (mở danh sách màn).
// Giữa là thẻ màn sắp chơi; đội mình đứng trên thảm, hai nút nổi quà và quảng cáo bên phải (mẫu); nút Chơi tiếp to trong tầm ngón cái;
// dưới cùng là thanh tab Bầy thú, Đi, Nhiệm vụ, Shop (các trang ở lobbyPages.ts). Đang có ván dở thì nút là "Đánh tiếp", vẫn chỉ một lần chạm là vào trận.
import Phaser from 'phaser';
import { SIDE_NAME, Side, speciesById } from '../core/data';
import { MapDef, rulesBrief } from '../core/mapdef';
import { STAGES, TIERS, TIER_NAME, Tier, baseOf, boostOpen, hasTiers, isStandIn, lastStage, newGame, rememberStage, stageTier, starText, starsOf, tierOf, tierOpen, totalStars, wonSet } from '../core/maps';
import { buildingAt, canSee, sightOf } from '../core/rules';
import { ART_FILES, UNIT_PNG, HOUSE_KEY, HOUSE_SETS, HOUSE_SET_NAME, ROOMS, TERRAIN_ART, lightOf, readHouseSet, roomName, roomOf } from './art';
import { ART_KEY, BattleScene, COLOR, EMOJI, FONT, H, MODE_KEY, TERRAIN_COLOR, W, txt } from './BattleScene';
import { SKILLS, carryNewSkills, carrySlots, levelOf, markSeenLevel, rewardsAt, seenLevel } from '../core/chihuy';
import { peekSave } from './save';
import { SEED_WIN, loadSeeds } from '../core/hatgiong';
import { STAMINA_COST, costOf, loadStamina, nextRegenMs, refillStamina, staminaMaxNow, sweep, sweepTier } from '../core/theluc';
import { Page, SAMPLE, TABBAR_H, chip, drawAd, drawBayThu, drawGift, drawQuests, drawShop, drawTabBar, drawToast, stamp, boardOpen } from './lobbyPages';

const IDLE_MS = 600; // như cảnh trận (I-641): không có thao tác thì vòng vẽ nghỉ
const ROOM_T = 120; // cỡ một viên gạch của nền sảnh
const BTN_H = 96;
type Rect = { x: number; y: number; w: number; h: number };
type LMode = 'home' | 'stages' | 'settings' | 'brief' | 'gift' | 'ad';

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
  bt = { view: 'loai' as 'loai' | 'sao', sub: 'Bộ binh', reset: false, filter: 'all', detail: null as string | null, dtab: 'chi-so' as 'chi-so' | 'khac-che' | 'cuong-hoa' }; // tab Bầy thú
  toastMsg = '';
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
    this.bg = this.add.container(0, 0);
    this.layer = this.add.container(0, 0);
    this.rects = {};
    this.stageRects = [];
    if (this.page === 'di') {
      const cardTop = 214;
      const playY = H - TABBAR_H - 36 - 150;
      const cardBottom = this.drawCard(cardTop, playY - 40);
      const squad = { top: cardBottom + 24, bottom: playY - 24 };
      this.drawRoom(squad.top, squad.bottom);
      this.drawSquad(squad.top, squad.bottom);
      this.drawTopBar();
      this.drawFloats(squad.top, squad.bottom);
      this.drawPlay(playY);
    } else if (this.page === 'bay-thu') drawBayThu(this);
    else if (this.page === 'nhiem-vu') drawQuests(this);
    else drawShop(this);
    if (!(this.page === 'bay-thu' && this.bt.detail)) drawTabBar(this); // trang chi tiết loài che cả thanh tab (mock 18)
    if (this.mode === 'stages') this.drawStages();
    if (this.mode === 'settings') this.drawSettings();
    if (this.mode === 'brief') this.drawBrief();
    if (this.mode === 'gift') drawGift(this);
    if (this.mode === 'ad') drawAd(this);
    if (performance.now() < this.toastUntil) drawToast(this, this.toastMsg);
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

  /** Thanh trên (mock 4): thể lực (D-090) và hạt giống (D-236) là số thật, xu là số mẫu (có dấu MẪU), nút ⚙ mở Cài đặt; dưới là thanh vùng có tổng sao, chạm "Các vùng ›" mở danh sách màn.
   *  Tên game và logo chưa có (I-101): theo mock, sảnh không có chữ tên game. */
  drawTopBar() {
    let x = 20;
    const max = staminaMaxNow();
    x += chip(this, x, 24, `⚡ ${loadStamina(max)}/${max}`) + 10; // thể lực thật (D-090)
    x += chip(this, x, 24, `🪙 ${SAMPLE.xu.toLocaleString('vi-VN')}`) + 10;
    stamp(this, x - 70, 56, 'MẪU', 20); // xu còn là số mẫu
    x += chip(this, x, 24, `🌱 ${loadSeeds().toLocaleString('vi-VN')}`) + 10; // hạt giống thật (D-236)
    const gr = { x: W - 108, y: 12, w: 88, h: 88 };
    this.layer.add(this.add.graphics().fillStyle(0x2a1a10, 1).fillCircle(gr.x + 44, gr.y + 49, 44).fillStyle(0xfffaf0, 1).fillCircle(gr.x + 44, gr.y + 44, 44).lineStyle(4, 0x2a1a10, 1).strokeCircle(gr.x + 44, gr.y + 44, 44));
    this.layer.add(this.add.text(gr.x + 44, gr.y + 44, '⚙', { ...txt(44, '#2a1a10', true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5));
    this.hit(gr, 'settings', () => this.setMode('settings'));
    // Thanh vùng
    const r = { x: 20, y: 112, w: W - 40, h: 88 };
    this.layer.add(this.add.graphics().fillStyle(0x1f2328, 0.88).fillRoundedRect(r.x, r.y, r.w, r.h, 26).lineStyle(3, 0xffffff, 0.9).strokeRoundedRect(r.x, r.y, r.w, r.h, 26));
    this.layer.add(this.add.text(r.x + 24, r.y + r.h / 2, `Vùng 1 · Bí ẩn trong khu phố  ⭐ ${totalStars()}/${STAGES.length * 3}`, { ...txt(25, '#ffffff', true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0, 0.5));
    this.layer.add(this.add.text(r.x + r.w - 24, r.y + r.h / 2, 'Các vùng ›', txt(25, '#ffd33d', true)).setOrigin(1, 0.5));
    this.hit(r, 'stages', () => this.setMode('stages'));
  }

  /** Hai nút nổi bên phải như nắp chai (mock 4, I-303): quà mỗi ngày có chấm đỏ, xem quảng cáo nhận thưởng. Không tự bật bảng lên. Bảng mở ra là bản mẫu. */
  drawFloats(top: number, bottom: number) {
    const x = W - 70, r = 46, y0 = top + 60;
    if (bottom - top < 2 * r * 2 + 40) return;
    ([['🎁', 0xe0523d, 'gift', '1'], ['📺', 0xf5b82e, 'ad', '']] as const).forEach(([ic, color, name, dot], i) => {
      const y = y0 + i * (2 * r + 28);
      this.layer.add(this.add.graphics().fillStyle(0x2a1a10, 1).fillCircle(x, y + 6, r).fillStyle(color, 1).fillCircle(x, y, r).lineStyle(5, 0xffffff, 1).strokeCircle(x, y, r));
      this.layer.add(this.add.text(x, y, ic, { fontFamily: EMOJI, fontSize: '44px' }).setOrigin(0.5));
      if (dot) { this.layer.add(this.add.circle(x + r - 6, y - r + 6, 16, 0xe0523d).setStrokeStyle(3, 0xffffff)); this.layer.add(this.add.text(x + r - 6, y - r + 6, dot, txt(20, '#ffffff', true)).setOrigin(0.5)); }
      this.hit({ x: x - r - 6, y: y - r - 6, w: 2 * r + 12, h: 2 * r + 12 }, name, () => this.setMode(name));
    });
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
    items.push(this.add.text(x0 + pad, y, `Phòng: ${roomName(m)} · ${costOf(m) ? `tốn ⚡${costOf(m)}` : 'không tốn ⚡'}`, { ...txt(28, '#57606a'), fontFamily: `${FONT}, ${EMOJI}` })); // thể lực mỗi ván (D-090)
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
      items.push(this.add.text(x0 + pad, y, `⏸ Ván dở: lượt ${String(saved.round).padStart(2, '0')}/${String(saved.turnLimit).padStart(2, '0')}`, { ...txt(28, '#9a6700', true), fontFamily: `${FONT}, ${EMOJI}` }));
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

  /** Đội của mình đứng trên thảm giữa thẻ màn và nút chơi: từng đội quân lúc vào trận, tối đa 5 (I-750). */
  drawSquad(top: number, bottom: number) {
    const s = newGame(this.target);
    const mine = [...s.units.filter(u => u.side === 'trong-nha').map(u => u.sp), ...(s.reserve ?? []).filter(r => r.side === 'trong-nha').map(r => r.sp)].slice(0, 5);
    if (!mine.length || bottom - top < 150) return;
    const size = Math.min(130, bottom - top - 70), step = Math.min(size + 6, (W - 190) / mine.length);
    const mid = (W - 130) / 2; // chừa bên phải cho hai nút nổi
    const cy = Math.min(bottom - size / 2 - 24, (top + bottom) / 2 + 30), x0 = mid - ((mine.length - 1) * step) / 2;
    mine.forEach((id, i) => {
      const x = x0 + i * step;
      this.layer.add(this.add.ellipse(x, cy + size * 0.36, size * 0.86, size * 0.32, 0x1f2328, 0.7));
      this.layer.add(this.add.ellipse(x, cy + size * 0.36, size * 0.8, size * 0.27, COLOR['trong-nha']).setStrokeStyle(3, 0xffffff));
      this.layer.add(this.unitImage(id, x, cy, size));
    });
    if (bottom - top < size + 110) return;
    const t = this.add.text(mid, cy - size / 2 - 50, `Đội của bạn · ${SIDE_NAME['trong-nha']}`, txt(26, '#ffffff', true)).setOrigin(0.5, 0);
    this.layer.add([this.add.graphics().fillStyle(0x1f2328, 0.8).fillRoundedRect(mid - t.width / 2 - 20, t.y - 8, t.width + 40, t.height + 16, 22), t]);
  }

  /** Nút to "Chơi tiếp" ở một phần ba dưới, ngay trên thanh tab (I-299, I-309, I-301). Chọn màn chuyển lên thanh vùng, Cài đặt lên nút ⚙ (mock 4). */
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
    // Có ván dở thì một chạm là vào trận; lần đầu mở game (màn 1 có dắt tay) cũng vào thẳng; còn lại qua bảng trước trận, tối đa hai chạm (I-777, I-778)
    this.hit({ x, y, w, h }, 'play', () => (saved || fresh ? this.go(m) : this.openBrief(m, 'home')));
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
  shade(close: () => void = () => this.setMode('home')) {
    this.layer.add(this.add.rectangle(0, 0, W, H, 0x000000, 0.6).setOrigin(0).setInteractive().on('pointerup', close));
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
      this.button(r, label, 'stage-' + i, () => this.openBrief(m, 'stages'), { color: m.id === this.target.id ? 0x238636 : 0x30363d, size: 22, enabled: open, round: 18 });
    });
    this.button({ x: x0 + 16, y: top + rows * (BTN_H + gap), w: VW - 32, h: BTN_H }, 'Đóng', 'close', () => this.setMode('home'), { size: 28, round: 18 });
  }

  /** Bảng trước trận (I-778, bản sớm; mock số 6): trượt lên đè sảnh. Hình nhỏ bản đồ, thắng khi, thua khi, chọn độ khó, địch đang chờ, nút Vào trận.
   *  Luật màn đọc ở đây nên vào trận không bật lại bảng luật (D-168 dời ra trước trận). Có thể lực trên nút Vào trận (D-090) và nút Quét nhanh (D-240). */
  drawBrief() {
    const m = this.pick ?? this.target, base = baseOf(m), won = wonSet(), saved = peekSave(m), s = newGame(m);
    const close = () => this.setMode(this.back);
    this.shade(close);
    const x0 = 16, w = W - 32, pad = 28, L = x0 + pad, IW = w - 2 * pad;
    const later: ((top: number) => void)[] = []; // vẽ sau khi biết bảng cao bao nhiêu (bảng bám đáy màn hình)
    const texts: Phaser.GameObjects.Text[] = [];
    const text = (x: number, y: number, t: string, style: Phaser.Types.GameObjects.Text.TextStyle, wrap?: number) => {
      const o = this.add.text(x, y, t, { ...style, fontFamily: `${FONT}, ${EMOJI}`, ...(wrap ? { wordWrap: { width: wrap }, lineSpacing: 4 } : {}) });
      texts.push(o);
      return o;
    };
    let y = pad;
    // Đầu bảng: màn, bản độ khó, sao; tên màn; nút ✕
    const t = hasTiers(base) ? ` · Bản ${TIER_NAME[tierOf(m)]}${isStandIn(m) ? ' (tạm dùng bản đồ thường)' : ''}` : '';
    text(L, y, `${m.stage ? `Màn ${m.stage}` : 'Bản đồ thử'}${t}  ${starText(starsOf(base, won))}`, txt(26, '#8b949e', true), IW - 100);
    y += 40;
    y += text(L, y, m.name, txt(42, '#ffffff', true), IW - 100).height + 22;
    later.push(top => this.button({ x: x0 + w - pad - 84, y: top + pad - 6, w: 84, h: 84 }, '✕', 'brief-close', close, { size: 36, round: 42 }));
    // Hình nhỏ bản đồ bên trái, thắng khi / thua khi bên phải
    const k = Math.floor(Math.min(200 / s.w, 280 / s.h)), bw = s.w * k, bh = s.h * k, by = y;
    later.push(top => this.drawMiniMap(s, L, top + by, k));
    const b = rulesBrief(m, s);
    const win = b?.win ?? [m.win === 'Chiếm hết nhà' ? 'Chiếm hết nhà trên bản đồ.' : `${m.win}.`]; // màn không có luật riêng hoặc có dắt tay: lấy câu thắng của bản đồ
    const lose = b?.lose ?? [];
    let ty = by;
    const tx = L + bw + 28, tw = IW - bw - 28;
    const part = (head: string, color: string, lines: string[]) => {
      if (!lines.length) return;
      ty += text(tx, ty, head, txt(26, color, true)).height + 4;
      for (const l of lines) ty += text(tx, ty, '• ' + l, txt(25, '#e6edf3'), tw).height + 6;
      ty += 12;
    };
    part('🏆 Thắng khi', '#7ee787', win);
    part('💀 Thua khi', '#ff8a80', lose);
    if (s.fog) ty += text(tx, ty, '🌫 Có sương mù: chỉ thấy quanh quân và nhà của mình.', txt(24, '#c9d1d9'), tw).height + 6;
    y = Math.max(by + bh, ty) + 26;
    // Chọn độ khó (D-183): màn 1 đến 3 chỉ có bản Thường
    if (hasTiers(base)) {
      text(L, y, 'Độ khó', txt(26, '#8b949e', true));
      y += 40;
      const gap = 12, cw = (IW - 2 * gap) / 3, cy = y;
      TIERS.forEach((tr, i) => {
        const mt = stageTier(base, tr), open = tierOpen(base, tr, won);
        const mark = !open ? `\n🔒 thắng ${TIER_NAME[tr === 'kho' ? 'thuong' : 'kho']}` : peekSave(mt) ? '\n⏸ ván dở' : won.has(mt.id) ? '\n✓ đã thắng' : '';
        later.push(top => this.button({ x: L + i * (cw + gap), y: top + cy, w: cw, h: 96 }, TIER_NAME[tr] + mark, 'brief-' + tr, () => { this.pick = mt; this.draw(); },
          { color: tr === tierOf(m) ? 0x1f6feb : 0x30363d, size: open ? 24 : 21, round: 18, enabled: open }));
      });
      y += 96 + 26;
    }
    // Địch đang chờ, kể cả quân tới sau (D-135); trùm đứng đầu
    text(L, y, `Địch đang chờ · ${SIDE_NAME['ngoai-vuon']}`, txt(26, '#8b949e', true));
    y += 44;
    const ey = y;
    this.kinds('ngoai-vuon', 6, m).forEach((id, i) => later.push(top => {
      const ux = L + 44 + i * 98, uy = top + ey + 40;
      this.layer.add(this.add.rectangle(ux, uy + 30, 76, 24, COLOR['ngoai-vuon']).setStrokeStyle(3, 0xffffff));
      this.layer.add(this.unitImage(id, ux, uy, 84));
    }));
    y += 96;
    // Kỹ năng mang theo (D-235): ván dở giữ kỹ năng lúc bắt đầu; chạm để sang thẻ Kỹ năng đổi
    const sk = saved ? saved.skills ?? [] : s.skills ?? [];
    if (boostOpen(m) && carrySlots(levelOf(totalStars())) > 0 && (!saved || sk.length)) { // ván dở bắt đầu khi chưa mang gì thì thôi không ghi
      const names = sk.map(id => SKILLS.find(k => k.id === id)?.name).filter(Boolean).join(' · ') || 'chưa mang';
      const sy = y, o = text(L, y, `✨ Kỹ năng: ${names}${saved ? '' : '  ›'}`, txt(25, '#d2a8ff', true), IW);
      y += o.height + 18;
      if (!saved) later.push(top => this.hit({ x: L, y: top + sy - 10, w: IW, h: o.height + 20 }, 'brief-ky-nang', () => { this.bt.view = 'sao'; this.bt.sub = 'Kỹ năng'; this.openPage('bay-thu'); }));
    }
    // Quét nhanh (D-240): màn đã thắng bản Khó; nhận và tốn như bản cao nhất đã thắng
    if (hasTiers(base)) {
      const st = sweepTier(base, won);
      if (st) {
        const qy = y, gap = 12, qw = (IW - gap) / 2;
        ([1, 5] as const).forEach((n, i) => later.push(top => this.button({ x: L + i * (qw + gap), y: top + qy, w: qw, h: 96 },
          `⚡ Quét nhanh ×${n}\n🌱 +${(SEED_WIN[st] * n).toLocaleString('vi-VN')} · ⚡ −${STAMINA_COST[st] * n}`, 'quet-' + n, () => this.doSweep(base, n), { color: 0x9a6700, size: 23, round: 18 })));
        y += 96 + 18;
      } else y += text(L, y, '⚡ Quét nhanh: thắng bản Khó của màn này để mở', txt(24, '#8b949e', true), IW).height + 18;
    }
    // Nút chính: Vào trận, hoặc Đánh tiếp khi bản này có ván dở
    if (saved) { y += text(L, y, `⏸ Bản này đang có ván dở: vòng ${saved.round}`, txt(26, '#e3b341', true)).height + 14; }
    const py = y, ph = 130;
    later.push(top => {
      const g = this.add.graphics();
      g.fillStyle(0x1a7f37, 1).fillRoundedRect(L, top + py + 8, IW, ph, 36);
      g.fillStyle(0x2ea043, 1).fillRoundedRect(L, top + py, IW, ph, 36);
      g.lineStyle(4, 0xffffff, 1).strokeRoundedRect(L, top + py, IW, ph, 36);
      this.layer.add([g, this.add.text(W / 2, top + py + ph / 2, saved ? '▶ Đánh tiếp' : `▶ Vào trận${this.vsAi() && costOf(m) ? `  ⚡${costOf(m)}` : ''}`, { ...txt(50, '#ffffff', true), stroke: '#1a7f37', strokeThickness: 6, fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5)]);
      this.hit({ x: L, y: top + py, w: IW, h: ph }, 'go', () => this.go(m, true));
    });
    y += ph + 8 + pad;
    // Bảng bám đáy màn hình, bo góc trên như bảng trượt lên
    const top = Math.max(16, H - y);
    this.panel(x0, top, w, H - top + 40);
    this.layer.add(this.add.rectangle(W / 2, top + 12, 90, 8, 0x56606b).setOrigin(0.5, 0)); // vạch nắm của bảng trượt
    for (const o of texts) { o.y += top; this.layer.add(o); }
    for (const f of later) f(top);
  }

  /** Hình nhỏ bản đồ lúc vào trận: địa hình, nhà theo màu phe, quân mình tròn, quân địch vuông (như bản đồ thu nhỏ trong trận); có sương mù thì chỉ hiện địch nhìn thấy. */
  drawMiniMap(s: ReturnType<typeof newGame>, x: number, y: number, k: number) {
    const g = this.add.graphics();
    g.fillStyle(0x0d1117, 1).fillRect(x - 4, y - 4, s.w * k + 8, s.h * k + 8);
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

  /** Cài đặt: hình thử (chuyển từ menu ⋯ trong trận ra đây, D-191), chơi với máy hay hai người. */
  drawSettings() {
    this.shade();
    let two = false;
    try { two = localStorage.getItem(MODE_KEY) === 'hai-nguoi'; } catch { /* để chơi với máy */ }
    const house = readHouseSet();
    const items: [string, string, () => void][] = [
      [this.artOn ? '🎨 Hình thử: đang bật' : '🎨 Hình thử: đang tắt (hình khối)', 'art', () => {
        this.artOn = !this.artOn;
        try { localStorage.setItem(ART_KEY, this.artOn ? '1' : '0'); } catch { /* bỏ qua */ }
        this.draw();
      }],
      ['🏠 Bộ nhà: ' + HOUSE_SET_NAME[house], 'house', () => { // chạm để đổi vòng qua các bộ nhà khi chơi thử (I-849, I-851)
        const next = HOUSE_SETS[(HOUSE_SETS.indexOf(house) + 1) % HOUSE_SETS.length];
        try { if (next) localStorage.setItem(HOUSE_KEY, next); else localStorage.removeItem(HOUSE_KEY); } catch { /* bỏ qua */ }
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
