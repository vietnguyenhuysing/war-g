// Màn hình trận (D-112): màn hình dọc (D-012), bản đồ 8 x 11 (I-149), hai người chơi chung máy.
// Từ trên xuống: thanh trạng thái, bản đồ, khung thông tin, hàng nút (doc/thiet-ke/gameplay.md phần Màn hình).
import Phaser from 'phaser';
import { AiAction, applyAction, nextAction } from '../core/ai';
import { BUILDING, RULES, SIDE_NAME, Side, TERRAIN, other, setBoost, speciesById } from '../core/data';
import { DEFAULT_MAP, STAGES, TIERS, TIER_NAME, Tier, baseOf, hasTiers, isStandIn, markWon, newGame, nextStage, rememberStage, stageTier, starText, starsOf, tierOf, tierOpen, wonSet } from '../core/maps';
import { CHAR_TERRAIN, MapDef, fogOf, guideNow, hintOf, rulesBrief } from '../core/mapdef';
import { FLAT_KEY, TILT, VANISH, makeTilt } from './tilt';
import { tiltStrips } from './strips';
import { ART_FILES, BOARD_UNITS, SABAN_SHEET, HOUSE_SCALE, HOUSE_TRY, HouseSet, bigHouses, houseFiles, houseKey, ROOMS, TERRAIN_ART, UNIT_PNG, CHECKER, GRID_LINE, floorColor, lightOf, readHouseSet, roomOf, roomTiles, tubTile } from './art';
import { SAVE_KEY, SAVE_VERSION, mapSig, peekSave, saveKeyOf } from './save';
import {
  Approach, AttackResult, Building, State, Unit, approachTiles, attack, attackTargets, buildable, buildingAt, buy, canCapture, capture, clone, endTurn, entryPath,
  canBoard, canHit, canSee, choDung, dropCargo, dropTiles, forecast, key, maxHp, moveUnit, pathTo, reachable, roundsLeft, sightOf, soCon, sp, threatOf, thuOf, unitAt, wait,
  lastAttack, fuelMax, isMainHouse, canSwap, freshUnits, incomeOf, skillReady, useSkill,
} from '../core/rules';
import { skillById } from '../core/chihuy';
import { SEED_WIN, addSeeds } from '../core/hatgiong';
import { addStamina, costOf, loadStamina, spendStamina, staminaMaxNow } from '../core/theluc';

// Đo theo hướng dẫn chạm của Apple (44 điểm) và Google (48 dp): máy rộng 375 điểm thì 1 điểm khoảng 1,92 đơn vị game,
// nên mọi nút cao ít nhất 88 đơn vị (khoảng 46 điểm), chữ thường ít nhất 26 đơn vị (khoảng 13,5 điểm). I-625.
export const W = 720;
export let H = 1280; // đặt theo tỷ lệ màn hình máy lúc mở game (setHeight), để không bỏ trống hai dải trên dưới
const TILE = 88;
const BX = (W - 8 * TILE) / 2;
const BY = 112;
const VW = 8 * TILE; // khung nhìn bản đồ rộng 8 ô; bản đồ lớn hơn thì kéo để cuộn (D-113)
const INFO_H = 108; // khung thông tin
const BTN_H = 96; // hàng nút dưới cùng
const fmt = (v: number) => String(Math.round(v * 10) / 10); // máu, Công đã nâng có thể lẻ (D-234): chỉ hiện tới một số lẻ
const GAP = 10;
let VH = H - BY - INFO_H - BTN_H - 3 * GAP;
export function setHeight(h: number) { H = h; VH = H - BY - INFO_H - BTN_H - 3 * GAP; }
const FOG_INFO = 'Màn có sương mù: chỉ thấy quanh quân và nhà của mình. Quân địch nấp dưới gầm chỉ hiện khi có quân mình đứng sát.';
const MINI_KEY = 'bay-thu-goc-ban-do-nho'; // góc người chơi kéo bản đồ thu nhỏ tới: 0 trên phải, 1 trên trái, 2 dưới phải, 3 dưới trái
const MINI_SHOW_KEY = 'bay-thu-hien-ban-do-nho'; // '1' khi người chơi bật bản đồ thu nhỏ trong menu ⋯ (mặc định ẩn, D-138)
const MINI_HOLD_MS = 350;
const TIP_HOLD_MS = 1000; // giữ ngón tay trên một ô chừng này thì hiện bảng thông tin của ô đó (D-142; chủ dự án chọn 1 giây) // giữ ngón tay trên bản đồ thu nhỏ chừng này thì nắm được để kéo đi
export const ART_KEY = 'bay-thu-hinh-thu'; // '0' khi người chơi tắt hình thử ở Cài đặt của sảnh (mặc định bật). Danh sách hình: scene/art.ts
const THREAT_KEY = 'bay-thu-vung-nguy-hiem'; // '1' khi người chơi bật hiện vùng nguy hiểm của địch (I-660)
export const MODE_KEY = 'bay-thu-che-do'; // 'may' hoặc 'hai-nguoi': lần chọn gần nhất ở menu ⋯
const BLINK_MS = 600; // một nhịp xanh đỏ của thanh máu dự báo (D-210)
const BLINKS = 6; // nháy chừng này nhịp rồi đứng ở màu đỏ, để vòng vẽ được nghỉ (D-115)
const HIT_HOLD_MS = 250; // sau đòn, phần máu vừa mất đứng yên chừng này cho mắt kịp thấy (D-211)
const HIT_DRAIN_MS = 550; // rồi tụt hết trong chừng này
const HIT_MS = 1200; // cả hiệu ứng, gồm chữ "né!" bay lên và quân bị hạ mờ đi
const STRIP = 8; // mặt bàn nghiêng cắt thành các dải cao chừng này (điểm phẳng)
const EDGE = TILE / 2; // lề nửa viên gạch quanh bản đồ: sàn thật, không có quân bước vào (D-259)
const FRAME = 28; // bề rộng vành khung gỗ ngoài lề (D-254)
const RIM = 18; // độ dày mặt trước của khung gỗ
const TABLE_COLOR = 0x4b3a2c; // mặt bàn ngoài khung
const IDLE_MS = 600; // không có thao tác quá lâu chừng này thì vòng vẽ nghỉ (I-641)
const REST_MS = 30_000; // không ai chạm quá chừng này thì quân thôi cử động, không vẽ gì nữa (D-261)
const SLIDE_STEP_MS = 90; // quân trượt qua một ô mất chừng này (I-668)
const SLIDE_MAX_MS = 600; // đường dài thì đi nhanh hơn để tổng thời gian không quá chừng này
const ARRIVE_STEP_MS = 170; // quân mới tới đi vào từ mép bản đồ chậm hơn để người chơi kịp thấy (D-161)
const ARRIVE_MAX_MS = 1800;
// Dải sự kiện (I-863): xanh dương phe mình, xanh lá phe địch, cùng màu đế quân
const BAND_COLOR: Record<Side, number> = { 'trong-nha': 0x2f6fed, 'ngoai-vuon': 0x2ea043 };
const BAND_IN_MS = 300; // dải lao vào
const BAND_OUT_MS = 260; // dải lao ra
const BAND_SWAP_MS = 1300; // dải hai phần: chữ đứng chừng này rồi lướt sang hình quân
interface BandOpts { side: Side; title: string; sub?: string; icons?: string[]; iconLabel?: string; holdMs?: number; stay?: boolean }
const PT_MIN = 34, PT_START = 48, PT_MAX = 72; // cỡ ô nhỏ nhất, lúc vào trận, lớn nhất (điểm trên màn hình)
export const FONT = '"Segoe UI", Roboto, "Noto Sans", sans-serif';
export const EMOJI = '"Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';

export const COLOR: Record<Side, number> = { 'trong-nha': 0x3d7be0, 'ngoai-vuon': 0x4f9d47 };
const TINT: Record<Side, number> = { 'trong-nha': 0xb9d1f5, 'ngoai-vuon': 0xbfe3b9 };
export const TERRAIN_COLOR = { san: 0xe8e0cc, tham: 0xd59a8f, gam: 0x8b7b66, dodac: 0x6d5338, nuoc: 0x86bfe0 } as const;
// Bảng màu giấy kem & viền mực nâu đồng bộ với Sảnh (I-844, mock 7 đến 13)
const UI_INK = 0x2a1a10, UI_PAPER = 0xf7ecd3, UI_CREAM = 0xfffaf0, UI_NOTE = 0xfff4bd, UI_PEACH = 0xffe8cc, UI_DISABLED = 0xe5d8be;
const UI_GOLD = 0xf5c542, UI_GREEN = 0x2ea043, UI_GREEN_DK = 0x1a7f37, UI_RED = 0xe0523d, UI_RED_DK = 0xb03220, UI_PURPLE = 0x7c4dff;
const UI_INK_S = '#2a1a10', UI_SUB_S = '#6e5d46', UI_DIS_S = '#98876c';

type Mode =
  | { k: 'idle' }
  | { k: 'select'; u: Unit; reach: Map<string, number>; soon: Map<number, Approach> } // soon: địch ở xa mà đánh được sau khi đi, kèm ô sẽ đứng (I-666)
  | { k: 'action'; u: Unit }
  | { k: 'target'; u: Unit; targets: Unit[]; pick: Unit | null }
  | { k: 'buy'; b: Building }
  | { k: 'drop'; u: Unit; tiles: { x: number; y: number }[]; i: number } // máy bay vận chuyển chọn ô thả đơn vị thứ i đang chở (D-144, D-218)
  | { k: 'menu' }
  | { k: 'skills' } // bảng kỹ năng mang theo (D-235)
  | { k: 'skillPick'; id: string; picks: Unit[]; first?: Unit } // chọn đội cho kỹ năng: Hành quân gấp, Đổi chỗ
  | { k: 'ai'; focus?: number } // lượt của máy; focus là quân đang được máy điều khiển (D-116)
  | { k: 'handoff' };

export const txt = (size: number, color = '#1f2328', bold = false): Phaser.Types.GameObjects.Text.TextStyle => ({
  fontFamily: FONT, fontSize: `${size}px`, color, fontStyle: bold ? 'bold' : 'normal', resolution: 2,
});

export class BattleScene extends Phaser.Scene {
  s!: State;
  mode: Mode = { k: 'idle' };
  undo: State[] = []; // hoàn tác (I-043): chỉ lùi được các lệnh không có may rủi
  pendingUndo: State | null = null; // ảnh chụp trước khi đi, để huỷ nước đi
  info = '';
  winNote = ''; // câu báo trên bảng thắng thua (thiếu thể lực để chơi lại)
  layer!: Phaser.GameObjects.Container; // giao diện, không cuộn
  board!: Phaser.GameObjects.Container; // bản đồ, cuộn được
  ui!: Phaser.Cameras.Scene2D.Camera;
  drag: { x: number; y: number; sx: number; sy: number } | null = null;
  dragged = false;

  static startMap: MapDef | undefined; // bản đồ chọn qua ?map=<id>
  static rulesSeen = false; // vừa đọc luật màn ở bảng trước trận của sảnh (I-778): lần vào trận này không bật bảng luật D-168
  static aiStepMs = 350; // nhịp giữa hai nước của máy (mili giây); khi chạy dev đổi được bằng ?aiMs=
  static autoEndMs = 900; // hết việc thì chờ chừng này rồi tự kết thúc lượt (I-843), để kịp nhìn kết quả nước cuối; khi chạy dev ?autoEnd=0 tắt hẳn
  autoEndToken = 0;
  aiSide: Side | null = null; // phe do máy điều khiển; null là hai người chơi chung máy
  aiToken = 0; // đổi mỗi khi máy bắt đầu lượt hoặc bị ngắt (ván mới, đổi chế độ) để các hẹn giờ cũ tự bỏ
  aiResume: (() => void) | null = null; // việc đang chờ vì tab bị ẩn, làm tiếp khi hiện lại
  tip: { x: number; y: number; title: string; lines: string[]; pass?: boolean } | null = null; // bảng nhỏ thông tin ô hoặc quân vừa chạm (I-665, I-667); pass: chạm xuyên qua bảng được (bảng của quân đang chọn nằm trên vùng đi)
  tipRect: { x: number; y: number; w: number; h: number } | null = null; // chỗ bảng đang nằm trên màn hình, cho bài thử
  static animOn = true; // hiệu ứng quân đi qua từng ô (I-668); khi chạy dev tắt được bằng ?anim=0
  static slideScale = 1; // nhân thời gian trượt; khi chạy dev đổi được bằng ?slideScale=5 (làm chậm để bài thử bắt kịp)
  /** Quân đang trượt qua từng ô. base là ô mà quân đang được vẽ ở đó (đích khi luật đã đi xong, chỗ cũ khi chưa áp nước đi). */
  slide: { uid: number; path: { x: number; y: number }[]; base: { x: number; y: number }; t0: number; per: number; follow: boolean; done: () => void } | null = null;
  slideG: Phaser.GameObjects.Container | null = null; // hình quân đang trượt, dời mỗi khung hình
  swallowUntil = 0; // chạm để bỏ qua hiệu ứng thì lần nhả tay đó không tính là chạm ô hay nút
  aiTally = { att: 0, cap: 0, buy: 0, move: 0 }; // máy làm gì trong lượt này, để tóm tắt
  aiStats = { steps: 0, maxMs: 0 }; // số nước đã nghĩ và nước nghĩ lâu nhất (mili giây), cho bài đo (I-644)

  constructor() { super('battle'); }

  artOn = true; // vẽ bằng hình thử; tắt trong menu ⋯ để so với hình khối cũ
  houseSet: HouseSet = ''; // bộ nhà đang vẽ (I-849, I-851); chọn ở Cài đặt của sảnh

  tiltOn = true;
  vanish = VANISH; // dev: ?xeo=0.5 nhìn chính giữa, số lớn hơn thì xéo hơn // sa bàn nghiêng (D-253); tắt ở Cài đặt của sảnh

  /** Đọc lại cài đặt hình từ máy: bật hình thử, bộ nhà nào, bàn nghiêng hay phẳng. */
  readArtPrefs() {
    try { this.artOn = localStorage.getItem(ART_KEY) !== '0'; } catch { /* để nguyên */ }
    this.houseSet = readHouseSet();
    try { this.tiltOn = localStorage.getItem(FLAT_KEY) !== '1'; } catch { /* để nguyên */ }
    const flat = import.meta.env.DEV ? new URLSearchParams(location.search).get('nghieng') : null; // khi chạy dev: ?nghieng=0 nhìn phẳng
    if (flat === '0' || flat === '1') this.tiltOn = flat === '1';
    const lean = import.meta.env.DEV ? Number(new URLSearchParams(location.search).get('xeo') ?? '') : 0; // khi chạy dev: ?xeo=0.5 thẳng, ?xeo=1.4 xéo hơn
    if (lean > 0) this.vanish = lean;
    const dev = import.meta.env.DEV ? new URLSearchParams(location.search).get('nha') : null; // khi chạy dev: ?nha=trai, ?nha=cu, ?nha=thu, ?nha=tay xem bộ nhà khác
    if (dev === 'trai' || dev === 'cu' || dev === 'thu' || dev === 'tay') this.houseSet = dev;
  }

  preload() {
    this.load.maxParallelDownloads = 64; // nạp một lượt, không phải chờ vòng vẽ (vòng vẽ nghỉ khi app chạy ngầm)
    for (const f of ART_FILES) this.queueArt('art-' + f, f);
    for (const f of BOARD_UNITS) this.load.spritesheet('art-saban-' + f, `${import.meta.env.BASE_URL}art/saban/${f}.webp`, { frameWidth: SABAN_SHEET.size, frameHeight: SABAN_SHEET.size }); // hình quân cử động trên sa bàn (D-250, D-261)
    this.readArtPrefs();
    this.queueHouses();
    this.queueRoom(roomOf(BattleScene.startMap ?? DEFAULT_MAP)); // chỉ nạp phòng của màn đang chơi; đổi màn thì nạp thêm (loadRoom)
  }

  /** Nạp gấp đôi cỡ ô để phóng to vẫn nét. */
  queueArt(key: string, file: string) {
    if (this.textures.exists(key)) return;
    if (UNIT_PNG.includes(file)) this.load.image(key, `${import.meta.env.BASE_URL}art/quan/${file}.png`); // hình quân chính thức (I-876)
    else this.load.svg(key, `${import.meta.env.BASE_URL}art/${file}.svg`, { width: TILE * 2, height: TILE * 2 });
  }

  /** Chỉ nạp bộ nhà đang chọn; bộ 'cu' đã có trong ART_FILES. Đổi bộ ở Cài đặt của sảnh thì lúc vào trận nạp thêm. */
  queueHouses() {
    for (const h of houseFiles(this.houseSet)) {
      if (h.ext === 'svg') this.queueArt(h.key, h.file);
      else if (!this.textures.exists(h.key)) this.load.image(h.key, `${import.meta.env.BASE_URL}art/${h.file}.png`);
    }
  }

  /** Nạp năm ô rời của phòng, cộng những hình nối mà bản đồ đang chơi cần tới (D-255). */
  queueRoom(room: string | null) {
    if (!room || !ROOMS.includes(room)) return;
    const m = BattleScene.startMap ?? DEFAULT_MAP;
    const grid = Array.from({ length: m.h }, (_, y) => Array.from({ length: m.w }, (_, x) => CHAR_TERRAIN[m.terrain[y]?.[x] ?? ''] ?? 'san'));
    const files = new Set<string>(TERRAIN_ART);
    grid.forEach((row, y) => row.forEach((_, x) => roomTiles(room, grid, x, y).forEach(f => files.add(f))));
    for (const f of files) this.queueArt(`art-${room}-${f}`, `${room}/${f}`);
  }

  /** Đổi sang màn ở phòng chưa nạp: vẽ tạm bằng hình bếp, nạp xong thì vẽ lại. */
  loadRoom(room: string | null) {
    this.queueRoom(room);
    this.queueHouses();
    if (!this.load.list.size) return;
    this.load.once(Phaser.Loader.Events.COMPLETE, () => this.redraw());
    this.load.start();
  }

  /** Khoá các lớp hình của ô địa hình, vẽ từ dưới lên: phòng thì ghép theo ô kề (D-255); bếp, hoặc thiếu hình, thì một ô rời. */
  terrainArt(x: number, y: number): string[] {
    const room = roomOf(BattleScene.startMap ?? DEFAULT_MAP), t = this.s.terrain[y][x];
    if (room) {
      const keys = roomTiles(room, this.s.terrain, x, y).map(f => this.art(`${room}-${f}`));
      if (keys.every(k => k !== null)) return keys as string[];
    }
    const one = (room && this.art(`${room}-${t}`)) || this.art(t);
    return one ? [one] : [];
  }

  /** Tên địa hình để hiện cho người chơi. Thảm ở bồn tắm vẽ thành thành bồn, cầu ván nên gọi đúng thứ đang thấy; luật vẫn là thảm (D-258). */
  terrainName(x: number, y: number) {
    const t = this.s.terrain[y][x];
    const tub = t === 'tham' && this.artOn && roomOf(BattleScene.startMap ?? DEFAULT_MAP) === 'phong-tam' ? tubTile(this.s.terrain, x, y)?.part : undefined;
    return tub === 'cau' ? 'Cầu ván' : tub === 'thanh' ? 'Thành bồn' : TERRAIN[t].name;
  }

  /** Có hình thử cho mã này (đang bật hình thử và file đã nạp được) thì trả về khoá hình, không thì null. */
  art(id: string) {
    if (!this.artOn) return null;
    if (HOUSE_TRY.includes(id)) { // chưa nói chủ nào thì lấy hình vô chủ; vẽ nhà trên bàn dùng houseArt
      const h = houseKey(this.houseSet, id.slice(4), null);
      if (this.textures.exists(h)) return h;
    }
    const k = 'art-' + id;
    return this.textures.exists(k) ? k : null;
  }

  /** Hình của một nhà trên bàn, theo chủ đang giữ. */
  houseArt(b: Building) {
    const k = houseKey(this.houseSet, b.kind, b.owner);
    return this.artOn && this.textures.exists(k) ? k : this.art('nha-' + b.kind);
  }

  /** Hình của loài khi đứng trên sa bàn: hình mini nếu có (D-250), không thì hình lớn. */
  boardArt(id: string) { return this.art('saban-' + id) ?? this.art(id); }

  /** Dấu vân tay của bản đồ đang chơi: sửa bản đồ (công cụ vẽ bản đồ) thì ván lưu cũ không còn đúng nữa và bị bỏ qua. */
  get mapSig() { return mapSig(BattleScene.startMap ?? DEFAULT_MAP); }

  /** Mỗi màn một ván lưu riêng (D-134): đổi màn rồi quay lại thì ván dở vẫn còn. */
  get saveKey() { return saveKeyOf(BattleScene.startMap ?? DEFAULT_MAP); }

  /** Lưu ván vào máy (I-642): sau mỗi việc, khi hết lượt, khi app chạy ngầm. Đang đi dở thì lưu thế trước khi đi. */
  saveGame() {
    try {
      if (this.s.winner) localStorage.removeItem(this.saveKey);
      else localStorage.setItem(this.saveKey, JSON.stringify({ v: SAVE_VERSION, sig: this.mapSig, state: this.pendingUndo ?? this.s }));
      const old = localStorage.getItem(SAVE_KEY); // chỗ lưu chung của bản cũ (trước khi lưu theo màn): là của màn này thì đã chuyển sang chỗ lưu của màn, xoá đi
      if (old && JSON.parse(old)?.sig === this.mapSig) localStorage.removeItem(SAVE_KEY);
    } catch { /* trình duyệt chặn lưu thì thôi */ }
  }

  loadGame(): State | null {
    const st = peekSave(BattleScene.startMap ?? DEFAULT_MAP);
    setBoost(st?.boost, st?.skills, st?.capDich); // ván lưu giữ nguyên phần cộng cấp chỉ huy lúc dựng (D-234); không có ván lưu thì newGame sẽ đặt
    if (st) st.fog = fogOf(BattleScene.startMap ?? DEFAULT_MAP); // sương mù là của bản đồ, không phải của ván: luôn theo bản đồ hiện tại (D-125)
    return st;
  }

  /** Dòng thông tin khi vào một màn: tên màn, ván dở hay ván mới, sương mù. */
  openNote(saved: boolean) {
    const m = BattleScene.startMap ?? DEFAULT_MAP;
    const t = tierOf(m) === 'thuong' ? '' : ` (${TIER_NAME[tierOf(m)]}${isStandIn(m) ? ', tạm dùng bản đồ thường' : ''})`; // D-183
    const title = m.stage ? `Màn ${m.stage}${t}: ${m.name}.` : `${m.name}.`;
    const hint = this.hintNote();
    if (saved) return hint ? `${title} Đã mở lại ván dở. ${hint}` : `${title} Đã mở lại ván đang chơi dở. Muốn chơi lại từ đầu thì vào ⋯ chọn Ván mới.`;
    if (hint) return `${title} ${hint}`;
    return this.s.fog ? `${title} ${FOG_INFO}` : `${title} Chiếm hết nhà trên bản đồ để thắng.`;
  }

  /** Đổi sang màn khác (D-134): lưu ván đang chơi của màn cũ, mở ván dở của màn mới nếu có, không thì ván mới. */
  switchMap(m: MapDef) {
    this.saveGame();
    this.clearFx(); // bỏ dải sự kiện, cảnh thắng đang chạy (I-863)
    this.aiToken++; // ngắt lượt máy đang chạy dở
    this.aiResume = null;
    BattleScene.startMap = m;
    rememberStage(m);
    this.loadRoom(roomOf(m));
    const saved = this.loadGame();
    this.s = saved ?? newGame(m);
    this.winNote = '';
    if (!saved) this.payStamina(m); // D-090
    this.undo = []; this.pendingUndo = null; this.tip = null;
    this.confirmNewGame = false; this.confirmEnd = false;
    const cam = this.cameras.main;
    cam.setZoom(this.startZoom);
    this.fitBounds();
    this.focusHome();
    this.info = this.openNote(!!saved);
    this.rulesCard = !saved && !this.s.winner && !!this.brief && !BattleScene.rulesSeen; // D-168; đọc rồi ở bảng trước trận thì thôi (I-778)
    BattleScene.rulesSeen = false;
    this.setMode(this.aiSide || this.s.winner ? { k: 'idle' } : { k: 'handoff' });
    this.saveGame();
    this.maybeRunAi();
  }

  /** Phe này hết quân, không còn quân chờ vào trận và không gọi được quân: không thể thắng nữa (không có kết thúc sớm, D-018), nhắc chơi lại. */
  stuckNote(side: Side) {
    const s = this.s;
    if (s.units.some(u => u.side === side) || s.reserve?.some(r => r.side === side)) return '';
    if (s.canBuild[side].length && s.buildings.some(b => b.owner === side && BUILDING[b.kind].build)) return '';
    return ' Bạn đã hết quân và không gọi được quân nên không chiếm hết nhà được nữa: vào ⋯ chọn Ván mới để chơi lại.';
  }

  /** Câu nhắc của màn cho đầu lượt này (D-140), có dấu 💡; không có thì chuỗi rỗng. */
  hintNote() {
    const h = hintOf(BattleScene.startMap ?? DEFAULT_MAP, this.s, this.s.side);
    return h ? `💡 ${h}` : '';
  }

  /** Quân chờ sẵn vừa vào trận (D-135): ghi vào dòng thông tin để người chơi để ý. */
  arrivalNote(logFrom: number) {
    const a = this.s.log.slice(logFrom).filter(l => l.includes('xuất hiện'));
    return a.length ? ` ${a.join('. ')}!` : '';
  }

  // ---------- dải sự kiện (I-863) và cảnh thắng màn 6 (I-865) ----------
  fxSkip: (() => void) | null = null; // đang chạy hiệu ứng: gọi để bỏ qua ngay (chạm màn hình)
  fxObjs: Phaser.GameObjects.GameObject[] = []; // hình của hiệu ứng: nằm ngoài các lớp redraw nên tự dọn
  fxHidden = new Set<number>(); // quân địch đã bị dội bom: không vẽ nữa
  endFxFor: State | null = null; // ván đã chạy hiệu ứng kết thúc màn
  endFxDone = false;

  /** Dọn mọi hình của hiệu ứng (đổi màn, ván mới). */
  clearFx() {
    this.fxSkip = null;
    for (const o of this.fxObjs) o.destroy();
    this.fxObjs = [];
    this.fxHidden.clear();
    this.endFxFor = null;
    this.endFxDone = false;
  }

  /** Lớp hình của hiệu ứng trên giao diện (không theo bản đồ), nằm trên mọi thứ. */
  fxLayer() {
    const c = this.add.container(0, 0).setDepth(1000);
    this.cameras.main.ignore(c);
    this.fxObjs.push(c);
    return c;
  }

  /**
   * Dải màu lao ngang màn hình (I-863). Có icons thì là dải hai phần: chữ trước, rồi lướt sang hình quân to.
   * stay: dải đứng lại giữa màn hình (kết thúc màn). Tắt hiệu ứng (?anim=0) thì gọi done ngay. Chạm màn hình để bỏ qua.
   */
  banner(o: BandOpts, done: () => void) {
    if (!BattleScene.animOn) return done();
    this.wake();
    const root = this.fxLayer();
    const bw = W * 1.5, bh = o.icons ? 270 : 210, cy = BY + VH * 0.42;
    root.add(this.add.rectangle(0, 0, W, H, 0x000000, 0.32).setOrigin(0));
    const band = this.add.container(-W, cy).setRotation(-0.07);
    root.add(band);
    band.add(this.add.rectangle(W / 2, 0, bw, bh, BAND_COLOR[o.side]));
    const g = this.add.graphics();
    g.lineStyle(16, 0xffffff, 0.08);
    for (let x = W / 2 - bw / 2; x < W / 2 + bw / 2; x += 40) g.lineBetween(x, -bh / 2, x + bh * 0.45, bh / 2);
    band.add(g);
    band.add(this.add.rectangle(W / 2, -bh / 2, bw, 6, 0xffffff, 0.85));
    band.add(this.add.rectangle(W / 2, bh / 2, bw, 6, 0xffffff, 0.85));
    const big = { fontFamily: `${FONT}, ${EMOJI}`, fontSize: '76px', fontStyle: 'bold', color: '#ffffff', stroke: '#0d1117', strokeThickness: 8 };
    const ph1 = this.add.container(W / 2, 0);
    ph1.add(this.add.text(0, o.sub ? -26 : 0, o.title, big).setOrigin(0.5));
    if (o.sub) ph1.add(this.add.text(0, 44, o.sub, { ...txt(30, '#ffffff', true), wordWrap: { width: W - 80 }, align: 'center' }).setOrigin(0.5, 0));
    band.add(ph1);
    let ph2: Phaser.GameObjects.Container | null = null;
    if (o.icons?.length) {
      ph2 = this.add.container(W / 2 + W, 0);
      const size = 150, step = size + 30, x0 = -((o.icons.length - 1) * step) / 2;
      o.icons.forEach((id, i) => {
        const k = this.art(id);
        ph2!.add(k ? this.add.image(x0 + i * step, -24, k).setDisplaySize(size, size) : this.add.text(x0 + i * step, -24, speciesById(id).icon, { fontFamily: EMOJI, fontSize: '110px' }).setOrigin(0.5));
      });
      if (o.iconLabel) ph2.add(this.add.text(0, 70, o.iconLabel, txt(30, '#ffffff', true)).setOrigin(0.5, 0));
      band.add(ph2);
    }
    const tweens: Phaser.Tweens.Tween[] = [];
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      for (const t of tweens) t.remove();
      if (this.fxSkip === finish) this.fxSkip = null;
      root.destroy();
      this.fxObjs = this.fxObjs.filter(x => x !== root);
      this.wake();
      done();
    };
    this.fxSkip = finish;
    const hold = (o.holdMs ?? 900) + (ph2 ? BAND_SWAP_MS : 0);
    tweens.push(this.tweens.add({ targets: band, x: 0, duration: BAND_IN_MS, ease: 'Cubic.easeOut' }));
    if (ph2) {
      tweens.push(this.tweens.add({ targets: ph1, x: W / 2 - W * 1.2, alpha: 0, duration: 300, delay: BAND_IN_MS + BAND_SWAP_MS, ease: 'Cubic.easeIn' }));
      tweens.push(this.tweens.add({ targets: ph2, x: W / 2, duration: 340, delay: BAND_IN_MS + BAND_SWAP_MS + 120, ease: 'Cubic.easeOut' }));
    }
    if (o.stay) tweens.push(this.tweens.add({ targets: root, alpha: 0, duration: 250, delay: BAND_IN_MS + hold, onComplete: finish }));
    else tweens.push(this.tweens.add({ targets: band, x: W, duration: BAND_OUT_MS, delay: BAND_IN_MS + hold, ease: 'Cubic.easeIn', onComplete: finish }));
  }

  /** Ván vừa ngã ngũ: màn thủ thắng nhờ giữ đủ lượt thì có cảnh trời sáng dội bom (I-865), rồi dải thắng hoặc thua (I-863), rồi bảng thắng thua. */
  startEndFx() {
    const s = this.s;
    this.endFxFor = s;
    this.endFxDone = false;
    const done = () => { if (this.endFxFor === s) { this.endFxDone = true; this.redraw(); } };
    if (!BattleScene.animOn || s.winner === 'hoa') return done();
    const iWon = !this.aiSide || s.winner !== this.aiSide;
    const why = s.log[s.log.length - 1] ?? '';
    const side = this.aiSide ? (iWon ? this.viewer : this.aiSide) : (s.winner as Side);
    const title = this.aiSide ? (iWon ? 'CHIẾN THẮNG' : 'THẤT BẠI') : `${SIDE_NAME[s.winner as Side].toUpperCase()} THẮNG`;
    const band = (sub: string) => this.banner({ side, title, sub, holdMs: 1500, stay: true }, done);
    const dawn = iWon && this.aiSide && !!s.rules?.surviveRounds && s.round > s.rules.surviveRounds && s.units.some(u => u.side === this.aiSide);
    if (dawn) this.dawnFx(() => band('Trời sáng! Quân nhà quét sạch Ngoài vườn'));
    else band(/thắng|thua/i.test(why) ? why : '');
  }

  /**
   * Cảnh thắng màn thủ (I-865): trời sáng dần; vẹt nhỏ, bồ câu, chó, mèo của nhà kéo vào từ bốn phía, mỗi con đứng một ô trống;
   * bom rơi xuống từng quân Ngoài vườn còn lại, nổ, quân đó biến mất. Chỉ là cảnh diễn sau khi đã thắng, không đổi luật.
   */
  dawnFx(done: () => void) {
    const s = this.s, cam = this.cameras.main, enemy = other(this.viewer);
    this.wake();
    cam.setZoom(this.minZoom);
    this.fitBounds();
    const mid = this.at((s.w * TILE) / 2, (s.h * TILE) / 2);
    cam.centerOn(mid.x, mid.y);
    const ui = this.fxLayer();
    const sun = this.add.rectangle(BX, BY, VW, VH, 0xffd678, 0).setOrigin(0);
    ui.add(sun);
    const world = this.add.container(0, 0).setDepth(1000);
    this.ui.ignore(world);
    this.fxObjs.push(world);
    // ô trống: không có quân, không có nhà, quân mặt đất đứng được
    const empty: { x: number; y: number }[] = [];
    for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) {
      if (s.units.some(u => u.x === x && u.y === y) || s.buildings.some(b => b.x === x && b.y === y)) continue;
      if (TERRAIN[s.terrain[y][x]].cost['Chân'] === null || s.terrain[y][x] === 'nuoc') continue;
      empty.push({ x, y });
    }
    const used = new Set<string>();
    const pick = (score: (p: { x: number; y: number }) => number) => {
      let best: { x: number; y: number } | null = null, bs = Infinity;
      for (const p of empty) { const k = `${p.x},${p.y}`; if (used.has(k)) continue; const v = score(p); if (v < bs) { bs = v; best = p; } }
      if (best) used.add(`${best.x},${best.y}`);
      return best;
    };
    const midX = (s.w - 1) / 2, midY = (s.h - 1) / 2;
    const sides: { from: (p: { x: number; y: number }) => { x: number; y: number }; score: (p: { x: number; y: number }) => number; who: string[] }[] = [
      { from: p => ({ x: -1.5, y: p.y }), score: p => p.x * 2 + Math.abs(p.y - midY), who: ['vet', 'cho'] },
      { from: p => ({ x: s.w + 0.5, y: p.y }), score: p => (s.w - 1 - p.x) * 2 + Math.abs(p.y - midY), who: ['bo-cau', 'meo'] },
      { from: p => ({ x: p.x, y: -1.5 }), score: p => p.y * 2 + Math.abs(p.x - midX), who: ['vet', 'cho'] },
      { from: p => ({ x: p.x, y: s.h + 0.5 }), score: p => (s.h - 1 - p.y) * 2 + Math.abs(p.x - midX), who: ['bo-cau', 'meo'] },
    ];
    const tweens: Phaser.Tweens.Tween[] = [];
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      for (const t of tweens) t.remove();
      if (this.fxSkip === finish) this.fxSkip = null;
      for (const e of s.units) if (e.side === enemy) this.fxHidden.add(e.uid);
      this.redraw();
      done();
    };
    this.fxSkip = finish;
    tweens.push(this.tweens.add({ targets: sun, fillAlpha: 0.28, duration: 1200 }));
    let n = 0;
    for (const side of sides) for (const id of side.who) {
      const p = pick(side.score);
      if (!p) continue;
      const f = side.from(p), k = this.boardArt(id), a = this.tileCenter(f.x, f.y), z = this.tileCenter(p.x, p.y);
      const img = k ? this.add.image(a.x, a.y, k).setDisplaySize(TILE * 0.9 * z.s, TILE * 0.9 * z.s) : this.add.text(a.x, a.y, speciesById(id).icon, { fontFamily: EMOJI, fontSize: '60px' }).setOrigin(0.5);
      world.add(img);
      tweens.push(this.tweens.add({ targets: img, x: z.x, y: z.y, duration: 900, delay: 250 + n++ * 70, ease: 'Cubic.easeOut' }));
    }
    const foes = s.units.filter(u => u.side === enemy && this.seen(u));
    const t0 = 1400;
    foes.forEach((e, i) => {
      const { x, y } = this.tileCenter(e.x, e.y), d = t0 + i * 160;
      const bomb = this.add.text(x, y - TILE * 1.6, '💣', { fontFamily: EMOJI, fontSize: '56px' }).setOrigin(0.5).setAlpha(0);
      const boom = this.add.circle(x, y, TILE * 0.75, 0xff7a1f, 1).setScale(0.1).setAlpha(0);
      const core = this.add.circle(x, y, TILE * 0.35, 0xfff2b0, 1).setScale(0.1).setAlpha(0);
      world.add([bomb, boom, core]);
      tweens.push(this.tweens.add({ targets: bomb, y, alpha: { from: 1, to: 1 }, duration: 450, delay: d, ease: 'Quad.easeIn', onComplete: () => { bomb.setVisible(false); this.fxHidden.add(e.uid); this.redraw(); } }));
      tweens.push(this.tweens.add({ targets: [boom, core], scale: 1.25, alpha: { from: 1, to: 0 }, duration: 550, delay: d + 430, ease: 'Cubic.easeOut' }));
    });
    const end = t0 + foes.length * 160 + 1100;
    tweens.push(this.tweens.add({ targets: sun, fillAlpha: 0.28, duration: 1, delay: end, onComplete: () => { if (!finished) { finished = true; if (this.fxSkip === finish) this.fxSkip = null; done(); } } }));
  }

  /** Quân vừa vào trận (có trong ván, không có trong before) đi từ ngoài mép bản đồ tới chỗ đứng, lần lượt từng con, khung nhìn đi theo (D-161). Chạm màn hình thì tới nơi ngay. */
  playArrivals(before: Set<number>, then: () => void, bannered = false) {
    const list = this.s.units.filter(u => !before.has(u.uid) && this.seenNow(u)); // quân địch trong sương mù thì không lộ
    if (list.length && !this.s.winner && !bannered && BattleScene.animOn) { // dải hai phần báo quân tới (I-863): địch trước, quân mình sau; xong mới cho quân đi vào
      const sides = [...new Set(list.map(u => u.side))].sort((a, b) => (a === this.viewer ? 1 : 0) - (b === this.viewer ? 1 : 0));
      const show = (i: number): void => {
        if (i >= sides.length) return this.playArrivals(before, then, true);
        const side = sides[i], mine = side === this.viewer, units = list.filter(u => u.side === side);
        const count = new Map<string, number>();
        for (const u of units) count.set(u.sp, (count.get(u.sp) ?? 0) + 1);
        const names = [...count].map(([id, n]) => `${n} đội ${speciesById(id).name.toLowerCase()}`).join(', ');
        this.banner({ side, title: mine ? 'VIỆN QUÂN!' : '⚠ ĐỊCH TỚI!', sub: `${names} vào trận`, icons: units.slice(0, 4).map(u => u.sp), iconLabel: [...count].map(([id, n]) => `${n} × ${speciesById(id).name}`).join('  '), holdMs: 1300 }, () => show(i + 1));
      };
      return show(0);
    }
    const next = (i: number): void => {
      if (i >= list.length) return then();
      const u = list[i];
      if (!this.s.units.includes(u)) return next(i + 1);
      this.startSlide(u, entryPath(this.s, u), { x: u.x, y: u.y }, () => { this.redraw(); next(i + 1); }, true, ARRIVE_STEP_MS, ARRIVE_MAX_MS);
    };
    next(0);
  }

  // ---- quân cử động trên sa bàn (D-261) ----
  // Vòng vẽ vẫn nghỉ như cũ (I-641); riêng nhịp này lật khung hình rồi tự vẽ đúng một lần, 10 lần mỗi giây thay vì chạy cả vòng vẽ.
  movers: { img: Phaser.GameObjects.Image; at: number }[] = []; // quân còn cử động trên bàn; at: lệch khung để không con nào trùng nhịp
  beat = 0;
  restAfter = REST_MS;

  stepMotion() {
    if (!BattleScene.animOn || !this.movers.length || document.hidden || !this.scene.isActive()) return;
    if (performance.now() - this.lastActive > this.restAfter) return;
    this.beat++;
    for (const m of this.movers) m.img.setFrame((this.beat + m.at) % SABAN_SHEET.frames);
    if (!this.game.loop.running) this.game.step(performance.now(), 1000 / SABAN_SHEET.fps);
  }

  // ---- chỉ vẽ khi có thay đổi (I-641) ----
  // Game theo lượt: phần lớn thời gian đứng yên. Không có thao tác quá IDLE_MS thì cho vòng vẽ nghỉ;
  // chạm, kéo, thu phóng, vẽ lại thì đánh thức. Số đo trước khi làm: đứng yên vẫn vẽ 45 đến 60 khung mỗi giây.
  lastActive = 0;
  wake() {
    this.lastActive = performance.now();
    const loop = this.game.loop;
    if (!loop.running && !document.hidden) loop.wake();
  }

  create() {
    const saved = this.loadGame();
    this.s = saved ?? newGame(BattleScene.startMap);
    if (import.meta.env.DEV) { const f = new URLSearchParams(location.search).get('fog'); if (f === '0' || f === '1') this.s.fog = f === '1'; } // khi chạy dev: ?fog=0 tắt, ?fog=1 bật (bài thử)
    this.info = this.openNote(!!saved);
    this.rulesCard = !saved && !!this.brief && !BattleScene.rulesSeen; // màn có luật riêng: hiện bảng luật khi vào ván mới (D-168), trừ khi vừa đọc ở bảng trước trận (I-778)
    BattleScene.rulesSeen = false;
    // Đánh thức vòng vẽ khi có chạm, kéo, lăn chuột (sự kiện chạm vẫn được xử lý cả khi vòng vẽ đang nghỉ)
    for (const ev of ['pointerdown', 'pointermove', 'wheel', 'touchstart', 'touchmove']) this.game.canvas.addEventListener(ev, () => this.wake(), { passive: true });
    window.setInterval(() => this.stepMotion(), 1000 / SABAN_SHEET.fps); // create chỉ chạy một lần: đổi màn thì switchMap, ra sảnh thì cảnh ngủ
    // Chạm vào màn hình trong lúc quân đang đi thì quân tới đích ngay (I-668)
    this.game.canvas.addEventListener('pointerdown', () => { if (this.slide) { this.swallowUntil = performance.now() + 350; this.endSlide(); } }, { passive: true });
    this.game.canvas.addEventListener('pointerdown', () => { if (this.fxSkip) { this.swallowUntil = performance.now() + 350; this.fxSkip(); } }, { passive: true }); // chạm thì bỏ qua dải sự kiện (I-863)
    if (import.meta.env.DEV) {
      const q = new URLSearchParams(location.search);
      if (q.get('anim') === '0') BattleScene.animOn = false;
      const k = Number(q.get('slideScale'));
      if (k > 0) BattleScene.slideScale = k;
    }
    // App chạy ngầm: Phaser tự dừng vòng vẽ và âm thanh; mình lưu ván (I-642)
    this.game.events.on(Phaser.Core.Events.HIDDEN, () => this.saveGame());
    this.game.events.on(Phaser.Core.Events.VISIBLE, () => { this.wake(); const r = this.aiResume; this.aiResume = null; r?.(); });
    try { this.threatOn = localStorage.getItem(THREAT_KEY) === '1'; } catch { /* không đọc được thì để tắt */ }
    this.readArtPrefs();
    if (import.meta.env.DEV) { const q = new URLSearchParams(location.search).get('art'); if (q === '0' || q === '1') this.artOn = q === '1'; } // khi chạy dev: ?art=0 tắt hình thử
    try { const c = Number(localStorage.getItem(MINI_KEY)); if (c >= 0 && c <= 3) this.miniCorner = Math.floor(c); } catch { /* để góc mặc định */ }
    try { this.miniShown = localStorage.getItem(MINI_SHOW_KEY) === '1'; } catch { /* để ẩn */ }
    if (import.meta.env.DEV) { const q = new URLSearchParams(location.search).get('mini'); if (q === '0' || q === '1') this.miniShown = q === '1'; } // khi chạy dev: ?mini=1 hiện (bài thử bản đồ thu nhỏ)
    this.aiSide = this.readAiSide();
    if (!saved) this.payStamina(BattleScene.startMap ?? DEFAULT_MAP); // ván mới lúc mở cảnh trận (D-090)
    if (import.meta.env.DEV) { const ms = new URLSearchParams(location.search).get('aiMs'); if (ms !== null) BattleScene.aiStepMs = Math.max(0, Number(ms) || 0); }
    if (import.meta.env.DEV) { const ms = new URLSearchParams(location.search).get('autoEnd'); if (ms !== null) BattleScene.autoEndMs = Number(ms) === 0 ? -1 : Number(ms) || BattleScene.autoEndMs; } // ?autoEnd=0 tắt tự kết thúc lượt (bài thử cũ)
    this.mode = this.aiSide ? { k: 'idle' } : { k: 'handoff' };
    // Camera bản đồ chỉ vẽ trong khung giữa thanh trên và khung thông tin; camera giao diện phủ cả màn hình
    const cam = this.cameras.main;
    cam.setViewport(BX, BY, VW, VH);
    cam.setBounds(0, 0, this.s.w * TILE, this.s.h * TILE);
    this.ui = this.cameras.add(0, 0, W, H);
    // Kéo một ngón để cuộn bản đồ bốn hướng
    this.input.on('pointerdown', (p: Phaser.Input.Pointer) => {
      this.cameras.main.panEffect.reset(); // chạm vào màn hình thì thôi lướt, không giành khung nhìn với ngón tay
      this.dragged = false;
      if (this.inMini(p)) {
        // Bản đồ thu nhỏ: chạm nhanh thì nhảy khung nhìn tới đó, kéo ngay thì lướt; giữ yên một lúc thì nắm được để kéo sang góc khác
        this.dragged = true; this.drag = null;
        const hold = { x: p.x, y: p.y, dx: p.x - this.mini!.x, dy: p.y - this.mini!.y, mode: 'wait' as 'wait' | 'nav' | 'move' };
        this.miniHold = hold;
        window.setTimeout(() => { if (this.miniHold === hold && hold.mode === 'wait' && this.input.activePointer.isDown) this.grabMini(); }, MINI_HOLD_MS);
        return;
      }
      const inBoard = p.x >= BX && p.x < BX + VW && p.y >= BY && p.y < BY + VH;
      this.drag = inBoard && this.mode.k !== 'handoff' && this.mode.k !== 'buy' && this.mode.k !== 'menu' ? { x: p.x, y: p.y, sx: cam.scrollX, sy: cam.scrollY } : null;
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
      const mh = this.miniHold;
      if (mh && p.isDown) {
        if (mh.mode === 'wait' && Math.hypot(p.x - mh.x, p.y - mh.y) >= 14) mh.mode = 'nav';
        if (mh.mode === 'nav') return this.centerFromMini(p);
        if (mh.mode === 'move') return this.placeMini(p.x - mh.dx, p.y - mh.dy);
        return;
      }
      if (!this.drag || !p.isDown) return;
      const dx = p.x - this.drag.x, dy = p.y - this.drag.y;
      if (!this.dragged && Math.hypot(dx, dy) < 14) return;
      this.dragged = true;
      this.dropTip(); // bản đồ chạy đi thì bảng thông tin ô không còn đúng chỗ
      cam.setScroll(this.drag.sx - dx / cam.zoom, this.drag.sy - dy / cam.zoom);
    });
    this.input.on('pointerup', () => {
      this.holdToken++; // nhả tay trước khi đủ thời gian giữ thì không hiện bảng
      if (!this.input.pointer1.isDown || !this.input.pointer2.isDown) this.pinch = null;
      this.drag = null;
      const mh = this.miniHold;
      this.miniHold = null;
      if (mh?.mode === 'wait') this.centerFromMini(mh); // chạm nhanh: nhảy khung nhìn tới chỗ chạm
      if (mh?.mode === 'move') this.dropMini();
    });
    this.input.on('wheel', (p: Phaser.Input.Pointer, _o: unknown, _dx: number, dy: number) => {
      if (p.x >= BX && p.x < BX + VW && p.y >= BY && p.y < BY + VH) this.zoomAt(p.x, p.y, cam.zoom * (dy > 0 ? 0.9 : 1.1));
    });
    cam.setZoom(this.startZoom);
    this.fitBounds();
    this.focusHome();
    this.redraw();
    this.maybeRunAi();
  }

  // ---------- máy đánh (D-116) ----------
  /** Phe do máy cầm: ?ai=0 là hai người, ?ai=1 là máy cầm Ngoài vườn, hoặc theo lần chọn trước ở menu ⋯; mặc định chơi với máy. */
  readAiSide(): Side | null {
    const q = new URLSearchParams(location.search).get('ai');
    if (q === '0') return null;
    if (q === '1') return 'ngoai-vuon';
    if (q === 'trong-nha' || q === 'ngoai-vuon') return q;
    try { if (localStorage.getItem(MODE_KEY) === 'hai-nguoi') return null; } catch { /* trình duyệt chặn lưu thì thôi */ }
    return 'ngoai-vuon';
  }

  setAiSide(side: Side | null) {
    this.aiSide = side;
    this.aiToken++; // ngắt lượt máy đang chạy dở, nếu có
    this.aiResume = null;
    try { localStorage.setItem(MODE_KEY, side ? 'may' : 'hai-nguoi'); } catch { /* bỏ qua */ }
    this.info = side ? 'Chơi với máy: máy cầm phe Ngoài vườn.' : 'Chơi hai người chung máy.';
    this.setMode({ k: 'idle' });
    this.maybeRunAi();
  }

  /** Tới lượt của máy thì chạy lượt đó, từng nước một. */
  maybeRunAi() {
    const side = this.aiSide;
    if (!side || this.s.winner || this.s.side !== side) return;
    const token = ++this.aiToken;
    this.aiTally = { att: 0, cap: 0, buy: 0, move: 0 };
    this.info = '';
    this.setMode({ k: 'ai' });
    this.aiLater(token, () => this.aiStep(token), BattleScene.aiStepMs);
  }

  /** Hẹn giờ một bước của máy. Dùng setTimeout, không dùng đồng hồ Phaser, vì vòng vẽ có thể đang nghỉ (D-115). Tab ẩn thì chờ tới khi hiện lại. */
  aiLater(token: number, fn: () => void, ms: number) {
    window.setTimeout(() => {
      if (token !== this.aiToken) return;
      if (document.hidden) { this.aiResume = () => { if (token === this.aiToken) { this.wake(); fn(); } }; return; }
      this.wake();
      fn();
    }, ms);
  }

  // ---------- hiệu ứng quân đi qua từng ô (I-668) ----------
  /**
   * Cho quân trượt dọc đường path (từng ô), xong thì gọi done. Luật không biết gì về hiệu ứng: chỉ là hình vẽ dời theo thời gian.
   * base là ô mà quân đang được vẽ ở đó. Tắt hiệu ứng (?anim=0), đường chỉ có một ô thì gọi done ngay.
   */
  startSlide(u: Unit, path: { x: number; y: number }[] | null, base: { x: number; y: number }, done: () => void, follow = false, stepMs = SLIDE_STEP_MS, maxMs = SLIDE_MAX_MS) {
    if (!BattleScene.animOn || !path || path.length < 2) return done();
    const k = BattleScene.slideScale, per = Math.min(stepMs * k, (maxMs * k) / (path.length - 1));
    const sl = { uid: u.uid, path, base, t0: performance.now(), per, follow, done };
    this.slide = sl;
    this.wake();
    this.redraw();
    // Phòng khi vòng vẽ không chạy (tab bị ẩn): hết giờ vẫn kết thúc, không để ván kẹt
    window.setTimeout(() => { if (this.slide === sl) this.endSlide(); }, per * (path.length - 1) + 150);
  }

  endSlide() {
    const sl = this.slide;
    if (!sl) return;
    this.slide = null;
    this.slideG = null;
    this.slideTag = null;
    sl.done();
  }

  /** Vị trí (theo ô) của quân đang trượt ở thời điểm hiện tại. */
  slidePos(sl: NonNullable<BattleScene['slide']>, now = performance.now()) {
    const n = sl.path.length - 1, t = Math.min(n, Math.max(0, (now - sl.t0) / sl.per)), i = Math.min(n - 1, Math.floor(t)), f = t - i;
    const a = sl.path[i], b = sl.path[i + 1];
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, over: t >= n };
  }

  /** Dời hình quân tới chỗ đang đi; tới đích thì kết thúc. */
  stepSlide() {
    const sl = this.slide;
    if (!sl) return;
    const p = this.slidePos(sl);
    if (p.over) return this.endSlide();
    this.placeSlide(sl, p);
    if (sl.follow) this.focusOn(Math.round(p.x), Math.round(p.y));
  }

  placeSlide(sl: NonNullable<BattleScene['slide']>, p = this.slidePos(sl)) {
    const g = this.slideG;
    if (!g) return;
    const from = this.foot(sl.base.x, sl.base.y);
    const to = this.at(from.x + (p.x - sl.base.x) * TILE, from.y + (p.y - sl.base.y) * TILE);
    for (const o of [g, this.slideTag]) o?.setPosition(to.x - from.x * to.s, to.y - from.y * to.s).setScale(to.s);
  }

  /** Đưa khung nhìn tới ô (x, y) nếu nó đang ngoài màn hình hoặc sát mép (I-619). */
  focusOn(x: number, y: number) {
    const cam = this.cameras.main, v = cam.worldView, { x: wx, y: wy } = this.tileCenter(x, y);
    if (wx < v.x + TILE || wx > v.right - TILE || wy < v.y + TILE || wy > v.bottom - TILE) cam.centerOn(wx, wy);
  }

  /** Một bước của máy: hỏi bộ óc nước kế tiếp (một nước, nghĩ rất nhanh), cho người chơi thấy quân nào sắp đi, rồi mới thực hiện. */
  aiStep(token: number) {
    if (token !== this.aiToken || !this.aiSide) return;
    const s = this.s;
    if (s.winner) return;
    if (s.side !== this.aiSide) { this.setMode({ k: 'idle' }); return; }
    const t0 = performance.now();
    const a = nextAction(s);
    const ms = performance.now() - t0;
    this.aiStats.steps++;
    this.aiStats.maxMs = Math.max(this.aiStats.maxMs, ms);
    if (a.k === 'end') return this.aiFinish();
    if (a.k === 'buy') {
      if (!applyAction(s, a)) return this.aiFinish(); // không gọi được thì thôi, tránh lặp mãi
      this.aiTally.buy++;
      this.info = `Máy gọi thêm ${speciesById(a.sp).name}.`;
      this.focusOn(a.x, a.y);
      this.setMode({ k: 'ai' });
      this.saveGame();
      return this.aiLater(token, () => this.aiStep(token), BattleScene.aiStepMs);
    }
    const u = s.units.find(x => x.uid === a.uid);
    if (!u) return this.aiLater(token, () => this.aiStep(token), 0);
    if (!this.seenNow(u)) return this.aiLater(token, () => this.aiAct(token, a), 0); // quân trong sương mù: người chơi không thấy, đi luôn
    this.focusOn(u.x, u.y);
    this.setMode({ k: 'ai', focus: u.uid }); // khung cam quanh quân sắp đi
    this.aiLater(token, () => this.aiAct(token, a), Math.round(BattleScene.aiStepMs * 0.7));
  }

  aiAct(token: number, a: Extract<AiAction, { k: 'unit' }>) {
    const s = this.s, u = s.units.find(x => x.uid === a.uid);
    if (!u) return this.aiStep(token);
    const name = sp(u).name, moved = a.x !== u.x || a.y !== u.y, seenBefore = this.seenNow(u);
    const go = () => { // áp nước đi vào luật sau khi quân đã trượt xong
      if (token !== this.aiToken) return;
      const logFrom = s.log.length;
      const foe = a.then.t === 'attack' ? s.units.find(x => x.uid === (a.then as { target: number }).target) : undefined;
      const watch = foe ? this.watchHit(u, foe) : null, prev = lastAttack.get(s);
      applyAction(s, a);
      const fresh = s.log.slice(logFrom);
      const r = lastAttack.get(s), hitNow = watch && r && r !== prev ? r : null;
      const shown = hitNow ? watch!(hitNow) : false;
      const seenAfter = this.seenNow(u);
      if (a.then.t === 'attack') { this.aiTally.att++; this.info = foe && hitNow ? `Máy: ${this.attackNote(u, foe, hitNow)}` : `Máy: ${fresh[fresh.length - 1] ?? name + ' đứng yên'}.`; }
      else if (!seenAfter) this.info = seenBefore ? `Máy: ${name} đi vào sương mù.` : 'Máy: có quân đi trong sương mù.'; // không lộ chỗ người chơi không thấy
      else if (a.then.t === 'drop') { this.aiTally.move++; this.info = `Máy: ${fresh[fresh.length - 1] ?? name + ' thả quân'}.`; }
      else if (a.then.t === 'capture') { this.aiTally.cap++; this.info = `Máy: ${fresh[fresh.length - 1] ?? name + ' chiếm nhà'}.`; }
      else if (moved) { this.aiTally.move++; this.info = `Máy: ${name} đi tới (${u.x + 1}, ${u.y + 1}).`; }
      else this.info = `Máy: ${name} đứng yên.`;
      if (seenAfter) this.focusOn(u.x, u.y);
      this.setMode({ k: 'ai', focus: a.uid });
      this.saveGame();
      if (s.winner) { this.aiToken++; return; }
      this.aiLater(token, () => this.aiStep(token), shown && BattleScene.aiStepMs ? Math.max(BattleScene.aiStepMs, HIT_MS) : BattleScene.aiStepMs); // chờ xem xong thanh máu rồi mới đi nước kế
    };
    // Máy đi thì người chơi thấy quân trượt qua từng ô; quân còn ở chỗ cũ trong luật tới khi trượt xong
    let path = moved && seenBefore ? pathTo(s, u, a.x, a.y) : null; // quân đang trong sương mù thì không diễn cảnh đi
    if (path && s.fog) { // máy cũng có thể bị quân của người chơi nấp chặn: chỉ trượt tới chỗ sẽ dừng
      const j = path.findIndex((p, i) => i > 0 && s.units.some(o => o.side !== u.side && o.x === p.x && o.y === p.y));
      if (j > 0) path = path.slice(0, j);
    }
    this.startSlide(u, path, { x: u.x, y: u.y }, go, true);
  }

  /** Hết việc: đổi lượt về người chơi, đưa khung nhìn về nhà mình, tóm tắt máy vừa làm gì. */
  aiFinish() {
    const s = this.s, t = this.aiTally;
    this.aiToken++;
    const logFrom = s.log.length;
    const before = new Set(s.units.map(u => u.uid));
    endTurn(s);
    const parts: string[] = [];
    if (t.att) parts.push(`${t.att} đòn đánh`);
    if (t.cap) parts.push(`chiếm nhà ${t.cap} lần`);
    if (t.buy) parts.push(`gọi thêm ${t.buy} quân`);
    if (!parts.length && t.move) parts.push(`${t.move} quân di chuyển`);
    const sum = `Máy vừa chơi: ${parts.join(', ') || 'không làm gì'}. Đến lượt bạn.` + this.arrivalNote(logFrom) + this.stuckNote(s.side);
    const hint = this.hintNote();
    this.info = hint ? `${hint} ${sum}` : sum; // câu nhắc của màn đặt trước, khung thông tin chỉ có 3 dòng
    this.focusHome();
    this.setMode({ k: 'idle' });
    this.saveGame();
    if (s.winner) return this.playArrivals(before, () => undefined);
    this.banner({ side: this.viewer, title: 'LƯỢT CỦA BẠN', sub: `Lượt ${String(s.round).padStart(2, '0')}/${String(s.turnLimit).padStart(2, '0')}`, holdMs: 900 }, // dải chuyển lượt (I-863)
      () => this.playArrivals(before, () => undefined)); // rồi quân mới tới đi vào từ mép bản đồ (D-161)
  }

  /** Số đo bố cục, cho bài thử giao diện tự động (game/e2e) tính chỗ chạm. */
  layoutInfo() { return { TILE, BX, BY, VW, VH, INFO_H, BTN_H, GAP, W, H }; }

  /** Sau khi đổi chiều cao game: đặt lại khung camera rồi vẽ lại. */
  relayout() {
    if (!this.s) return;
    this.wake();
    this.cameras.main.setViewport(BX, BY, VW, VH);
    this.ui.setSize(W, H);
    this.cameras.main.setZoom(this.startZoom); // cỡ ô trên màn hình đổi theo máy, nên về lại mức vừa tay
    this.fitBounds();
    this.redraw();
  }

  pinch: { d0: number; z0: number } | null = null;

  // ---------- bản đồ thu nhỏ ở góc (I-618) ----------
  // x, y: chỗ đang đứng trên màn hình; x0, y0: chỗ lúc vẽ (hình vẽ theo chỗ này, rồi dời cả khối khi né)
  mini: { x: number; y: number; x0: number; y0: number; k: number; w: number; h: number } | null = null;
  miniShown = false; // mặc định ẩn (D-138): che một góc bản đồ mà màn nhỏ không cần; bật trong menu ⋯, nhớ lựa chọn
  miniCorner = 0; // góc đang đặt bản đồ thu nhỏ (xem miniCorners)
  miniHold: { x: number; y: number; dx: number; dy: number; mode: 'wait' | 'nav' | 'move' } | null = null; // đang chạm bản đồ thu nhỏ: chờ, lướt khung nhìn, hay đang nắm kéo nó đi
  miniBox: Phaser.GameObjects.Container | null = null;
  miniView: Phaser.GameObjects.Graphics | null = null;

  inMini(p: { x: number; y: number }) {
    const m = this.mini;
    return !!m && !!this.miniBox?.visible && this.mode.k !== 'handoff' && this.mode.k !== 'buy' && this.mode.k !== 'menu' && !this.s.winner
      && p.x >= m.x - 4 && p.x <= m.x + m.w + 4 && p.y >= m.y - 4 && p.y <= m.y + m.h + 4;
  }

  centerFromMini(p: { x: number; y: number }) {
    this.wake();
    this.dropTip();
    const m = this.mini!;
    const tx = Phaser.Math.Clamp((p.x - m.x) / m.k, 0, this.s.w), ty = Phaser.Math.Clamp((p.y - m.y) / m.k, 0, this.s.h);
    const c = this.at(tx * TILE, ty * TILE);
    this.cameras.main.centerOn(c.x, c.y);
  }

  /** Bốn góc của khung bản đồ mà bản đồ thu nhỏ đứng được: trên phải (mặc định), trên trái, dưới phải, dưới trái. */
  miniCorners(w: number, h: number) {
    return [
      { x: BX + VW - w - 12, y: BY + 12 }, { x: BX + 12, y: BY + 12 },
      { x: BX + VW - w - 12, y: BY + VH - h - 12 }, { x: BX + 12, y: BY + VH - h - 12 },
    ];
  }

  /**
   * Bản đồ thu nhỏ che bao nhiêu thứ quan trọng nếu đứng ở (x, y): quân đang hiện (quân đang chọn nặng nhất), nhà, ô xanh đi tới được.
   * Dùng để né sang góc khác (chủ dự án thấy bản đồ thu nhỏ che quân).
   */
  miniCover(x: number, y: number, w: number, h: number) {
    const s = this.s, m = this.mode;
    const sel = m.k === 'select' || m.k === 'action' || m.k === 'target' ? m.u : null;
    const hit = (tx: number, ty: number) => {
      const p = this.screenXY(tx, ty);
      return p.px + p.size > x - 4 && p.px < x + w + 4 && p.py + p.size > y - 4 && p.py < y + h + 4;
    };
    let n = 0;
    for (const u of s.units) if (this.seen(u) && hit(u.x, u.y)) n += u === sel ? 6 : 3;
    for (const b of s.buildings) if (hit(b.x, b.y)) n += 1;
    if (m.k === 'select') for (const k of m.reach.keys()) { const [tx, ty] = k.split(',').map(Number); if (hit(tx, ty)) n += 0.25; }
    return n;
  }

  /** Bản đồ thu nhỏ đè lên quân thì mờ đi để nhìn xuyên qua; đang nắm kéo thì rõ hẳn. Góc do người chơi chọn, không tự nhảy. */
  fadeMini() {
    const m = this.mini, c = this.miniBox;
    if (!m || !c) return;
    c.setAlpha(this.miniHold?.mode === 'move' ? 1 : this.miniCover(m.x, m.y, m.w, m.h) >= 3 ? 0.45 : 1);
  }

  /** Dời bản đồ thu nhỏ tới (x, y) trên màn hình (góc trên trái), giữ trong khung bản đồ. */
  placeMini(x: number, y: number) {
    const m = this.mini, c = this.miniBox;
    if (!m || !c) return;
    m.x = Phaser.Math.Clamp(x, BX + 4, BX + VW - m.w - 4);
    m.y = Phaser.Math.Clamp(y, BY + 4, BY + VH - m.h - 4);
    c.setPosition(m.x - m.x0, m.y - m.y0);
  }

  /** Giữ đủ lâu: nắm bản đồ thu nhỏ, viền vàng cho biết đang kéo được. */
  grabMini() {
    if (!this.miniHold || !this.miniBox) return;
    this.miniHold.mode = 'move';
    this.wake();
    (this.miniBox.list[0] as Phaser.GameObjects.Rectangle).setStrokeStyle(4, 0xffd33d);
    this.fadeMini();
  }

  /** Thả tay: hút vào góc gần nhất và nhớ góc đó. */
  dropMini() {
    const m = this.mini;
    if (!m) return;
    const cs = this.miniCorners(m.w, m.h);
    let bi = 0;
    cs.forEach((p, i) => { if (Math.hypot(p.x - m.x, p.y - m.y) < Math.hypot(cs[bi].x - m.x, cs[bi].y - m.y)) bi = i; });
    this.miniCorner = bi;
    try { localStorage.setItem(MINI_KEY, String(bi)); } catch { /* không lưu được thì thôi */ }
    this.redraw();
  }

  drawMini() {
    const s = this.s, MAX = 220, k = Math.min(MAX / s.w, MAX / s.h);
    const w = s.w * k, h = s.h * k;
    const keep = this.miniHold?.mode === 'move' ? this.mini : null; // đang nắm kéo thì vẽ lại ngay chỗ ngón tay
    const { x, y } = keep ? { x: keep.x, y: keep.y } : this.miniCorners(w, h)[this.miniCorner];
    this.miniBox = null; this.miniView = null; this.mini = null;
    if (!this.miniShown) return; // bật lại trong menu ⋯
    this.mini = { x, y, x0: x, y0: y, k, w, h };
    const c = this.add2(this.add.container(0, 0));
    this.miniBox = c;
    c.add(this.add.rectangle(x - 5, y - 5, w + 10, h + 10, UI_CREAM, 0.96).setOrigin(0).setStrokeStyle(3, UI_INK).setInteractive());
    const g = this.add.graphics();
    c.add(g);
    for (let ty = 0; ty < s.h; ty++) for (let tx = 0; tx < s.w; tx++) {
      const b = buildingAt(s, tx, ty);
      g.fillStyle(b ? (b.owner ? COLOR[b.owner] : 0xf3ecd8) : TERRAIN_COLOR[s.terrain[ty][tx]], 1);
      g.fillRect(x + tx * k, y + ty * k, k, k);
      if (this.sight && !this.sight.has(key(tx, ty))) g.fillStyle(0x1b1f24, 0.6).fillRect(x + tx * k, y + ty * k, k, k); // sương mù
    }
    for (const u of s.units) {
      if (!this.seen(u)) continue;
      const ux = x + (u.x + 0.5) * k, uy = y + (u.y + 0.5) * k, r1 = Math.max(5, k * 0.48), r2 = Math.max(3.5, k * 0.36);
      if (u.side === 'trong-nha') g.fillStyle(0xffffff, 1).fillCircle(ux, uy, r1).fillStyle(COLOR[u.side], 1).fillCircle(ux, uy, r2);
      else g.fillStyle(0xffffff, 1).fillRect(ux - r1, uy - r1, 2 * r1, 2 * r1).fillStyle(COLOR[u.side], 1).fillRect(ux - r2, uy - r2, 2 * r2, 2 * r2);
    }
    this.miniView = this.add.graphics();
    c.add(this.miniView);
    if (keep) (c.list[0] as Phaser.GameObjects.Rectangle).setStrokeStyle(4, 0xffd33d);
    this.fadeMini();
    this.update();
  }

  /** Mỗi khung hình: vẽ khung chữ nhật phần đang thấy; thấy trọn bản đồ thì ẩn bản đồ thu nhỏ. */
  update() {
    if (this.slide) { this.wake(); this.stepSlide(); }
    if (this.fxSkip) this.wake(); // dải sự kiện, cảnh thắng đang chạy (I-863, I-865)
    if (this.handTween) this.wake(); // bàn tay dắt tay đang nhún (D-159)
    if (this.blinkTween) this.wake(); // thanh máu dự báo đang nháy (D-210)
    if (this.hits.length) { this.wake(); if (!this.dropHits()) { const now = performance.now(); for (const f of this.hitViews) f(now); } } // thanh máu tụt sau đòn (D-211)
    if (this.cameras.main.panEffect.isRunning) this.wake(); // khung nhìn đang lướt tới quân chưa đi (D-205)
    if (this.arrows.length) this.placeArrows(); // mũi tên chỉ quân chưa đi chạy theo khung nhìn (D-204)
    if (!this.input.activePointer.isDown && performance.now() - this.lastActive > IDLE_MS) this.game.loop.sleep();
    const m = this.mini, g = this.miniView;
    if (!m || !g || !this.miniBox) return;
    const v = this.cameras.main.worldView, W0 = this.s.w * TILE, H0 = this.s.h * TILE, persp = this.persp;
    // phần đang thấy, đổi về toạ độ phẳng (bản đồ nhỏ luôn nhìn thẳng)
    const left = persp.flat(v.x, v.centerY).x, right = persp.flat(v.right, v.centerY).x, up = persp.flat(v.centerX, v.y).y, down = persp.flat(v.centerX, v.bottom).y;
    this.miniBox.setVisible(!(right - left >= W0 - 1 && down - up >= H0 - 1));
    this.fadeMini(); // kéo bản đồ thì quân dời theo: xem lại có đè lên quân không
    const x0 = Math.max(0, left), y0 = Math.max(0, up), x1 = Math.min(W0, right), y1 = Math.min(H0, down);
    g.clear().lineStyle(2, 0xffd33d, 1).strokeRect(m.x0 + (x0 / TILE) * m.k, m.y0 + (y0 / TILE) * m.k, ((x1 - x0) / TILE) * m.k, ((y1 - y0) / TILE) * m.k); // vẽ theo chỗ lúc vẽ, khối được dời cùng
  }
  /** Một đơn vị game bằng bao nhiêu điểm trên màn hình máy. */
  get pt() { return this.scale.displaySize.width / W || 0.52; }
  /** Thu nhỏ tới khi thấy trọn bàn (phần dư là mặt bàn ngoài khung), nhưng ô không nhỏ hơn PT_MIN điểm để còn chạm trúng. */
  get minZoom() {
    const e = this.extents;
    return Math.max(Math.min(VW / e.w, VH / e.h), PT_MIN / (TILE * this.pt));
  }
  get maxZoom() { return Math.max(1, PT_MAX / (TILE * this.pt), this.minZoom); }
  /** Khung cuộn được trên mặt bàn: bản đồ, lề gạch và khung gỗ, chừa một chút mặt bàn quanh khung. */
  get extents() {
    const mw = this.s.w * TILE, side = EDGE + FRAME + 8;
    const head = EDGE + FRAME + 8;
    const foot = this.s.h * TILE + EDGE + FRAME + RIM + 8;
    const up = this.at(mw / 2, -head).y, down = this.at(mw / 2, foot).y;
    const left = Math.min(this.at(-side, -head).x, this.at(-side, foot).x), right = Math.max(this.at(mw + side, -head).x, this.at(mw + side, foot).x);
    return { x: left, y: up, w: right - left, h: down - up };
  }
  /** Giới hạn cuộn gồm cả viền; bản đồ nhỏ hơn khung nhìn thì đặt vào giữa. */
  fitBounds() {
    const cam = this.cameras.main, e = this.extents;
    const px = Math.max(0, (VW / cam.zoom - e.w) / 2), py = Math.max(0, (VH / cam.zoom - e.h) / 2);
    cam.setBounds(e.x - px, e.y - py, e.w + 2 * px, e.h + 2 * py);
  }
  get startZoom() {
    const fill = this.tiltOn ? Math.min(VH / this.extents.h, VW / (7 * TILE)) : 0; // bàn nghiêng thấp hơn: phóng thêm cho kín chiều cao, nhưng vẫn thấy được 7 cột
    return Phaser.Math.Clamp(Math.max(PT_START / (TILE * this.pt), fill), this.minZoom, this.maxZoom);
  }

  /** Thu phóng mà giữ nguyên điểm trên bản đồ nằm dưới (sx, sy) của màn hình. */
  zoomAt(sx: number, sy: number, z: number) {
    this.wake();
    this.dropTip();
    const cam = this.cameras.main;
    z = Phaser.Math.Clamp(z, this.minZoom, this.maxZoom);
    const wx = cam.scrollX + (VW / 2) * (1 - 1 / cam.zoom) + (sx - BX) / cam.zoom;
    const wy = cam.scrollY + (VH / 2) * (1 - 1 / cam.zoom) + (sy - BY) / cam.zoom;
    cam.setZoom(z);
    this.fitBounds();
    cam.setScroll(wx - (VW / 2) * (1 - 1 / z) - (sx - BX) / z, wy - (VH / 2) * (1 - 1 / z) - (sy - BY) / z);
  }

  /** Đưa khung nhìn về nhà lớn của phe đang đi. */
  focusHome() {
    const home = this.s.buildings.find(b => b.kind === 'lon' && b.owner === this.s.side) ?? this.s.units.find(u => u.side === this.s.side);
    if (!home) return;
    const c = this.tileCenter(home.x, home.y);
    this.cameras.main.centerOn(c.x, c.y);
  }

  // ---------- vẽ ----------
  redraw() {
    this.wake();
    this.sight = sightOf(this.s, this.viewer); // sương mù: các ô người chơi đang thấy (null là thấy hết)
    this.handTween?.remove();
    this.handTween = null;
    this.blinkTween?.remove();
    this.blinkTween = null;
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
    this.tipRect = null;
    if (this.mode.k !== 'menu' && this.mode.k !== 'skills') this.drawHand();
    if (this.tip) this.drawTip();
    if (this.mode.k === 'buy') this.drawBuyMenu(this.mode.b);
    if (this.mode.k === 'menu') this.drawMenu();
    if (this.mode.k === 'skills') this.drawSkills();
    if (this.mode.k === 'handoff') this.drawHandoff();
    else if (this.rulesCard && !this.s.winner && this.mode.k !== 'ai') this.drawRules();
    if (this.s.winner && !this.hits.some(h => h.s === this.s)) { // đòn quyết định: xem thanh máu tụt xong mới hiện bảng thắng thua (D-211)
      if (this.endFxFor !== this.s) this.startEndFx(); // dải kết thúc màn, cảnh thắng màn 6 (I-863, I-865), xong mới hiện bảng
      else if (this.endFxDone) this.drawWin();
    }
    (this.input as unknown as { preUpdate?: () => void }).preUpdate?.(); // đưa nút mới vào danh sách nhận chạm ngay lập tức, không trễ nhịp 30 FPS
  }

  add2<T extends Phaser.GameObjects.GameObject>(o: T): T { this.layer.add(o); return o; }
  addB<T extends Phaser.GameObjects.GameObject>(o: T): T { this.board.add(o); return o; }

  /** Hộp nền giấy viền mực hai lớp (không bị cựa 1px ở cạnh bo góc trên WebGL). */
  uiBox(x: number, y: number, w: number, h: number, round: number, fill: number, border = 4, shadow = 5, lip?: number) {
    const g = this.add2(this.add.graphics());
    if (shadow > 0) g.fillStyle(UI_INK, 1).fillRoundedRect(x, y + shadow, w, h, round);
    g.fillStyle(UI_INK, 1).fillRoundedRect(x, y, w, h, round);
    const ir = Math.max(4, round - border);
    if (lip !== undefined) {
      g.fillStyle(lip, 1).fillRoundedRect(x + border, y + border, w - 2 * border, h - 2 * border, ir);
      g.fillStyle(fill, 1).fillRoundedRect(x + border, y + border, w - 2 * border, h - 2 * border - 6, ir);
    } else {
      g.fillStyle(fill, 1).fillRoundedRect(x + border, y + border, w - 2 * border, h - 2 * border, ir);
    }
    return g;
  }

  drawTop() {
    const s = this.s, side = s.side, isAi = this.mode.k === 'ai';
    // Khung bao quanh bản đồ và khay dưới: nền giấy ấm thay cho khung đen công cụ (I-844)
    this.add2(this.add.rectangle(0, 0, W, BY, isAi ? UI_PEACH : UI_CREAM).setOrigin(0));
    this.add2(this.add.rectangle(0, BY, BX, VH, UI_PAPER).setOrigin(0));
    this.add2(this.add.rectangle(BX + VW, BY, W - BX - VW, VH, UI_PAPER).setOrigin(0));
    this.add2(this.add.rectangle(0, BY + VH, W, H - BY - VH, isAi ? 0xfff1e0 : UI_PAPER).setOrigin(0));
    // Viền mực ngăn thanh trên, khung bản đồ và khay điều khiển dưới
    this.add2(this.add.rectangle(0, BY - 5, W, 5, UI_INK).setOrigin(0));
    this.add2(this.add.rectangle(0, BY + VH, W, 5, UI_INK).setOrigin(0));
    this.add2(this.add.rectangle(BX - 3, BY, 3, VH, UI_INK).setOrigin(0));
    this.add2(this.add.rectangle(BX + VW, BY, 3, VH, UI_INK).setOrigin(0));
    if (isAi) this.add2(this.add.rectangle(BX + 2, BY + 2, VW - 4, VH - 4).setOrigin(0).setStrokeStyle(5, 0xf08a24));

    // Dải màu phe bo tròn bên trái thanh trên
    this.uiBox(14, 16, 20, 74, 10, COLOR[side], 3, 0);
    const brief = this.brief;
    this.add2(this.add.text(44, 14, (side === this.aiSide ? `Máy: ${SIDE_NAME[side]}` : `Lượt của ${SIDE_NAME[side]}`) + (brief ? ' 📜' : ''), {
      ...txt(30, UI_INK_S, true), fontFamily: `${FONT}, ${EMOJI}`,
    }));
    if (brief) this.add2(this.add.rectangle(0, 0, W * 0.52, BY - 6, 0x000000, 0).setOrigin(0).setInteractive().on('pointerup', () => { // chạm vào đây để xem lại luật của màn (D-168)
      if (this.s.winner || this.mode.k === 'ai' || this.mode.k === 'handoff' || this.slide) return;
      this.rulesCard = true; this.redraw();
    }));
    const left = roundsLeft(s);
    if (isAi) this.add2(this.add.text(44, 56, '🤖 Máy đang chơi…', { ...txt(25, '#c25e00', true), fontFamily: `${FONT}, ${EMOJI}` }));
    else this.add2(this.add.text(44, 56, `Lượt ${String(s.round).padStart(2, '0')}/${String(s.turnLimit).padStart(2, '0')}${s.fog ? ' · sương mù' : ''}`, txt(25, left <= 3 ? '#c0392b' : UI_SUB_S, true)));

    // Hai viên tài nguyên (lương thực, xăng) kiểu chip giấy kem & nút ⋯ kiểu nắp chai
    const own = this.viewer; // tài nguyên luôn là của người chơi (D-181)
    const rx = W - BX - 88 - 12;
    const foodStr = `🌾 ${s.food[own].toLocaleString('vi-VN')}`;
    const fuelStr = `⛽ ${s.fuel[own]}/${fuelMax(s, own)}`;
    const ft = this.add.text(0, 0, foodStr, { ...txt(24, UI_INK_S, true), fontFamily: `${FONT}, ${EMOJI}` });
    const ut = this.add.text(0, 0, fuelStr, { ...txt(22, UI_INK_S, true), fontFamily: `${FONT}, ${EMOJI}` });
    const cw = Math.max(ft.width, ut.width) + 28;
    this.uiBox(rx - cw, 10, cw, 42, 21, UI_NOTE, 3, 2);
    ft.setPosition(rx - cw / 2, 31).setOrigin(0.5);
    this.add2(ft);
    this.uiBox(rx - cw, 56, cw, 40, 20, UI_CREAM, 3, 2);
    ut.setPosition(rx - cw / 2, 76).setOrigin(0.5);
    this.add2(ut);

    // Nút ⋯ kiểu nắp chai ở góc trên phải
    const moreEn = this.mode.k !== 'handoff' && this.mode.k !== 'ai' && !this.s.winner;
    const mx = W - BX - 44, my = 52, mr = 41;
    const mg = this.add2(this.add.graphics());
    mg.fillStyle(UI_INK, 1).fillCircle(mx, my + (moreEn ? 4 : 2), mr);
    mg.fillStyle(UI_INK, 1).fillCircle(mx, my, mr);
    mg.fillStyle(moreEn ? UI_CREAM : UI_DISABLED, 1).fillCircle(mx, my, mr - 4);
    this.add2(this.add.text(mx, my - 2, '⋯', txt(40, moreEn ? UI_INK_S : UI_DIS_S, true)).setOrigin(0.5));
    const hitMore = this.add2(this.add.rectangle(W - BX - 88, 8, 88, 88, 0, 0).setOrigin(0));
    if (moreEn) hitMore.setInteractive().on('pointerup', (_p: unknown, _x: unknown, _y: unknown, e: Phaser.Types.Input.EventData) => {
      e?.stopPropagation();
      if (this.slide || performance.now() < this.swallowUntil) return;
      if (this.mode.k === 'action' || this.mode.k === 'target') this.cancelMove();
      this.setMode({ k: 'menu' });
    });
  }

  tileXY(x: number, y: number) { return { px: x * TILE, py: y * TILE }; }
  /** Toạ độ trên màn hình của góc trên trái ô (x, y) và cỡ ô trên màn hình, tính theo mức phóng hiện tại. */
  screenXY(x: number, y: number) {
    const c = this.cameras.main, z = c.zoom;
    const vx = c.scrollX + (VW / 2) * (1 - 1 / z), vy = c.scrollY + (VH / 2) * (1 - 1 / z); // góc trên trái của phần bản đồ đang thấy
    const p = this.tileCenter(x, y), size = TILE * p.s * z;
    return { px: BX + (p.x - vx) * z - size / 2, py: BY + (p.y - vy) * z - size / 2, size };
  }

  // ---------- sa bàn nghiêng (D-253) ----------
  get persp() { return makeTilt(this.s.w * TILE, this.s.h * TILE, this.tiltOn ? TILT : 0, this.vanish); }
  /** Chỗ trên mặt bàn của điểm phẳng (x, y). */
  at(x: number, y: number) { return this.persp.proj(x, y); }
  tileCenter(x: number, y: number) { return this.at((x + 0.5) * TILE, (y + 0.5) * TILE); }
  /** Điểm neo của hình đứng trên ô (x, y): chỗ chân quân. */
  foot(x: number, y: number) { return { x: (x + 0.5) * TILE, y: (y + 1) * TILE - 21 }; }

  /** Vẽ hình đứng trên ô (x, y): draw dùng toạ độ phẳng như thường, xong thì dời tới chỗ trên bàn và thu nhỏ theo hàng của ô. */
  stand<T>(x: number, y: number, draw: () => T): T {
    const from = this.board.list.length;
    const out = draw();
    if (this.tiltOn) {
      const a = this.foot(x, y), p = this.at(a.x, a.y);
      for (const o of this.board.list.slice(from) as unknown as Phaser.GameObjects.Container[]) {
        if (o === this.slideG || o === this.slideTag) continue; // quân đang trượt: placeSlide tự đặt
        o.setPosition(p.x + (o.x - a.x) * p.s, p.y + (o.y - a.y) * p.s);
        o.setScale(o.scaleX * p.s, o.scaleY * p.s);
      }
    }
    return out;
  }

  /** Bốn góc của ô (x, y) trên mặt bàn, thụt vào inset. */
  corners(x: number, y: number, inset = 1) {
    const l = x * TILE + inset, t = y * TILE + inset, r = (x + 1) * TILE - inset, b = (y + 1) * TILE - inset;
    return [this.at(l, t), this.at(r, t), this.at(r, b), this.at(l, b)].map(p => new Phaser.Math.Vector2(p.x, p.y));
  }

  /** Tô và viền một ô trên mặt bàn (hình thang khi nghiêng), vẽ vào g. */
  mark(g: Phaser.GameObjects.Graphics, x: number, y: number, fill: [number, number] | null, line: [number, number] | null = null, inset = 1) {
    const pts = this.corners(x, y, inset);
    if (fill) g.fillStyle(fill[0], fill[1]).fillPoints(pts, true);
    if (line) g.lineStyle(line[0], line[1], 1).strokePoints(pts, true, true);
    return g;
  }

  /** Khung viền một ô, thành một hình riêng. */
  frame(x: number, y: number, width: number, color: number, inset = 1) { return this.mark(this.addB(this.add.graphics()), x, y, null, [width, color], inset); }

  /** Mặt đất khi nghiêng: vẽ phẳng vào một tấm hình, cắt thành dải mỏng, đặt từng dải đúng chỗ và bóp theo hàng của nó. */
  bake(ground: Phaser.GameObjects.Container) {
    tiltStrips(this, 'mat-san', ground, this.s.w * TILE, this.s.h * TILE, 2 * TILE, STRIP, this.persp, (img, i) => this.board.addAt(img, i));
  }

  drawBoard() {
    const s = this.s, m = this.mode;
    const reach = m.k === 'select' ? m.reach : null;
    const enemyReach = this.enemyReach;
    const showThreat = this.threatOn && !s.winner && m.k !== 'ai' && m.k !== 'handoff' && s.side !== this.aiSide; // lượt của máy thì không có "địch" nào để người chơi canh
    const threat = showThreat ? this.threatMap(m.k === 'select' || m.k === 'action' || m.k === 'target' ? m.u : undefined) : null;
    this.lastThreat = threat;
    // Đang chọn quân: kẻ địch đánh được ngay từ chỗ đứng được viền đỏ, chạm vào là đánh (I-664)
    const targets = m.k === 'target' ? m.targets : m.k === 'select' && !m.u.done ? attackTargets(s, m.u) : []; // xe jeep đang lùi (D-235) thì không đánh nữa
    const light = this.artOn ? lightOf(roomOf(BattleScene.startMap ?? DEFAULT_MAP)) : null;
    // Mặt đất: khung gỗ, các ô, ánh sáng. Khe giữa các ô thành đường kẻ ô. Khi nghiêng thì cả lớp này được nướng thành mặt bàn.
    const mw = s.w * TILE, mh = s.h * TILE;
    const ground = this.add.container(0, 0);
    const addG = <T extends Phaser.GameObjects.GameObject>(o: T): T => { ground.add(o); return o; };
    this.drawFrame(light, addG);
    this.drawMargin(light, addG);
    const floor = floorColor(roomOf(BattleScene.startMap ?? DEFAULT_MAP));
    addG(this.add.rectangle(0, 0, mw, mh, floor).setOrigin(0));
    for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) {
      const { px, py } = this.tileXY(x, y);
      const t = s.terrain[y][x], b = buildingAt(s, x, y);
      let color: number = TERRAIN_COLOR[t];
      if (b) color = b.owner ? TINT[b.owner] : 0xf3ecd8;
      const r = addG(this.add.rectangle(px, py, TILE - 2, TILE - 2, color).setOrigin(0));
      // Vùng nhận chạm của ô: nghiêng thì là hình thang đúng chỗ ô hiện ra
      const hit = this.tiltOn
        ? this.addB(this.add.zone(0, 0, 1, 1).setOrigin(0).setInteractive(new Phaser.Geom.Polygon(this.corners(x, y, 0)), Phaser.Geom.Polygon.Contains))
        : r.setInteractive();
      hit.on('pointerdown', () => this.startHold(x, y))
        .on('pointerup', () => { if (this.holdShown) { this.holdShown = false; return; } if (!this.dragged) this.onTile(x, y); });
      const tiles = this.terrainArt(x, y), tArt = tiles.length > 0, bArt = b ? this.art('nha-' + b.kind) : null;
      if (this.artOn && (t === 'san' || tArt)) r.setFillStyle(floor); // sàn là mảng màu trơn của phòng, không vẽ hoa văn (D-263)
      if (this.artOn && t === 'san') { /* chỉ có màu sàn */ }
      else if (!b || bArt) for (const k of tiles) addG(this.add.image(px, py, k).setOrigin(0).setDisplaySize(TILE, TILE)); // nhà chưa có hình thì giữ ô màu như cũ
      if (!tArt && t === 'tham' && !b) addG(this.add.rectangle(px + 8, py + 8, TILE - 18, TILE - 18).setOrigin(0).setStrokeStyle(2, 0xb8776c));
      if (!tArt && t === 'gam' && !b) addG(this.add.text(px + TILE / 2, py + TILE / 2, '📦', { fontFamily: EMOJI, fontSize: '34px', resolution: 2 }).setOrigin(0.5).setAlpha(0.8));
      if (!tArt && t === 'dodac' && !b) addG(this.add.rectangle(px + 6, py + 6, TILE - 14, TILE - 14, 0x5a4330).setOrigin(0).setStrokeStyle(2, 0x3e2e20));
      if (b?.owner && bArt && this.houseSet === '') addG(this.add.rectangle(px + 2, py + 2, TILE - 4, TILE - 4, COLOR[b.owner], 0.72).setOrigin(0).setStrokeStyle(4, COLOR[b.owner], 1)); // ô nhà tô màu chủ: liếc là biết của ai (D-265)
      if (light) addG(this.add.rectangle(px, py, TILE, TILE, light.color, light.alpha).setOrigin(0)); // ánh sáng của phòng: phủ nền, quân vẽ sau nên vẫn rõ
    }
    if (this.artOn) { // ô so le và đường kẻ theo ô chơi, để đếm được ô (D-263)
      const grid = addG(this.add.graphics());
      grid.fillStyle(CHECKER.color, CHECKER.alpha);
      for (let y = 0; y < s.h; y++) for (let x = y % 2 ? 0 : 1; x < s.w; x += 2) grid.fillRect(x * TILE, y * TILE, TILE, TILE);
      grid.lineStyle(2, GRID_LINE.color, GRID_LINE.alpha);
      for (let x = 0; x <= s.w; x++) grid.lineBetween(x * TILE, 0, x * TILE, mh);
      for (let y = 0; y <= s.h; y++) grid.lineBetween(0, y * TILE, mw, y * TILE);
    }
    if (light?.torch) for (const u of s.units) { // mất điện: quầng đèn pin quanh quân của người chơi (I-729)
      if (u.side !== this.viewer) continue;
      const { px, py } = this.tileXY(u.x, u.y);
      for (const [r, a] of [[TILE * 1.3, 0.07], [TILE * 0.85, 0.09]] as const) // nhạt thôi: nhiều quân đứng gần nhau thì quầng cộng dồn
        addG(this.add.circle(px + TILE / 2, py + TILE / 2, r, 0xffe2a0, a).setBlendMode(Phaser.BlendModes.ADD));
    }
    if (this.tiltOn) this.bake(ground);
    else this.board.addAt(ground, 0);
    this.board.addAt(this.add.rectangle(-8 * TILE, -8 * TILE, mw + 16 * TILE, mh + 16 * TILE, TABLE_COLOR).setOrigin(0), 0); // mặt bàn dưới sa bàn
    // Thứ tự vẽ (D-266): tô ô trống, quân thường, nhà, tô ô nhà, rồi quân đứng trên nhà. Nhà che quân đứng cạnh, không che quân đứng trên nó.
    const shade = this.addB(this.add.graphics()), houseShade = this.add.graphics(); // lớp tô trên mặt bàn; tô ô nhà để sau nhà cho phủ cả nhà
    for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) {
      const g = buildingAt(s, x, y) ? houseShade : shade;
      if (m.k === 'drop' && m.tiles.some(p => p.x === x && p.y === y)) this.mark(g, x, y, [0x3fb950, 0.45], [4, 0x1a7f37]); // ô thả quân
      if (reach?.has(key(x, y))) this.mark(g, x, y, [0x2f81f7, 0.35]);
      else if (enemyReach?.has(key(x, y))) this.mark(g, x, y, [0xe5534b, 0.25]);
      const th = threat?.get(key(x, y));
      if (th) this.mark(g, x, y, [0xd1242f, th >= 3 ? 0.46 : th === 2 ? 0.34 : 0.22]); // vùng nguy hiểm, đậm dần theo số quân địch
      if (this.sight && !this.sight.has(key(x, y))) this.mark(g, x, y, [0x1b1f24, 0.55], null, 0); // sương mù (I-669)
    }
    const losses = this.forecastLosses();
    this.tags = [];
    this.movers = [];
    const shown = [...s.units].sort((p, q) => p.y - q.y).filter(u => this.seen(u) && !this.fxHidden.has(u.uid)); // quân hàng dưới vẽ sau, đứng trước quân hàng trên
    const above = (u: Unit) => !!buildingAt(s, u.x, u.y) || this.slide?.uid === u.uid; // quân đang đi cũng ở trên, không chui mất sau nhà
    const draw = (u: Unit) => {
      if (targets.includes(u)) this.frame(u.x, u.y, m.k === 'target' && m.pick === u ? 7 : 4, 0xff3b30);
      this.stand(u.x, u.y, () => this.drawUnit(u, losses.has(u) || this.hits.some(h => h.u === u)));
    };
    shown.filter(u => !above(u)).forEach(draw);
    for (const b of [...s.buildings].sort((p, q) => p.y - q.y || p.x - q.x)) this.stand(b.x, b.y, () => this.drawHouse(b, light)); // hàng dưới vẽ sau, che chân hàng trên
    this.addB(houseShade);
    for (const b of s.buildings) {
      if (!isMainHouse(this.s, b)) continue; // nhà chính (D-248); đĩa trắng lót dưới để vương miện không chìm vào hình nhà
      const { px, py } = this.tileXY(b.x, b.y);
      this.stand(b.x, b.y, () => {
        this.addB(this.add.circle(px + 18, py + 17, 17, 0xfffaf0).setStrokeStyle(3, 0x3e2e20));
        this.addB(this.add.text(px + 18, py + 16, '👑', { fontFamily: EMOJI, fontSize: '23px', resolution: 2 }).setOrigin(0.5));
      });
    }
    shown.filter(above).forEach(draw);
    for (const u of shown) if (targets.includes(u)) this.badge(u.x, u.y, '⚔', 26, '#ff3b30');
    for (const t of this.tags) this.board.bringToTop(t); // thanh máu, số con, chữ z, quân được chở: không để nhà hay quân hàng dưới che
    this.drawCaptures(); // vẽ sau quân: quân đang chiếm luôn đứng trên nhà, vẽ trước thì bị che (D-217)
    if (m.k === 'select') { // viền cam: địch ở xa, chạm vào thì quân tự đi tới đánh (I-666)
      for (const uid of m.soon.keys()) {
        const e = s.units.find(x => x.uid === uid);
        if (!e) continue;
        this.frame(e.x, e.y, 4, 0xff9800);
        this.badge(e.x, e.y, '⚔', 26, '#ff9800');
      }
    }
    if (m.k === 'skillPick') for (const u of m.picks) { // đội chọn được cho kỹ năng (D-235): viền tím
      this.frame(u.x, u.y, 5, 0xa371f7);
      this.badge(u.x, u.y, '✨', 24, '#ffffff');
    }
    const aiFocus = m.k === 'ai' && m.focus !== undefined ? s.units.find(u => u.uid === m.focus && this.seen(u)) : undefined;
    const sel = m.k === 'select' || m.k === 'action' || m.k === 'target' || m.k === 'drop' ? m.u : m.k === 'skillPick' ? m.first : aiFocus;
    if (sel && !this.slide) this.frame(sel.x, sel.y, 5, aiFocus ? 0xff9800 : 0xffd33d); // đang trượt thì chưa vẽ khung; cam là quân của máy, vàng là quân của người
    this.drawForecast(losses); // vẽ sau cùng để khung chọn không đè lên thanh máu
    this.drawHits();
  }

  /** Dấu ⚔ ✨ ở góc trên trái của ô. */
  badge(x: number, y: number, mark: string, size: number, color: string) {
    const { px, py } = this.tileXY(x, y);
    this.stand(x, y, () => this.addB(this.add.text(px + 4, py + 2, mark, { ...txt(size, color, true), fontFamily: `${FONT}, ${EMOJI}` }).setStroke('#ffffff', color === '#ffffff' ? 0 : 4)));
  }

  /** Khung gỗ ngoài lề gạch (D-254): vành có vân, đinh góc, mặt trước có độ dày. Nằm trong lớp mặt đất nên nghiêng theo bàn. */
  drawFrame(light: ReturnType<typeof lightOf>, addG: <T extends Phaser.GameObjects.GameObject>(o: T) => T) {
    const mw = this.s.w * TILE, mh = this.s.h * TILE, top = EDGE;
    const ix0 = -EDGE, iy0 = -top, ix1 = mw + EDGE, iy1 = mh + EDGE; // mép trong: hết lề gạch
    const x0 = ix0 - FRAME, y0 = iy0 - FRAME, x1 = ix1 + FRAME, y1 = iy1 + FRAME, w = x1 - x0, h = y1 - y0;
    const g = addG(this.add.graphics());
    g.fillStyle(0x1c120a, 0.45).fillRoundedRect(x0 + 6, y0 + RIM + 6, w, h, 14); // bóng đổ xuống mặt bàn
    g.fillStyle(0x6b4426, 1).fillRoundedRect(x0, y0 + RIM, w, h, 14).lineStyle(3, 0x2a1a10, 1).strokeRoundedRect(x0, y0 + RIM, w, h, 14); // độ dày
    g.fillStyle(0xb07a45, 1).fillRoundedRect(x0, y0, w, h, 14).lineStyle(3, 0x2a1a10, 1).strokeRoundedRect(x0, y0, w, h, 14); // mặt vành
    for (const [d, color] of [[6, 0xd9a468], [FRAME * 0.55, 0x8f5f33]] as const) { // mép sáng và vân gỗ chạy quanh
      g.lineStyle(3, color, 0.9);
      g.lineBetween(x0 + d, y0 + d, x1 - d, y0 + d).lineBetween(x0 + d, y1 - d, x1 - d, y1 - d);
      g.lineBetween(x0 + d, y0 + d, x0 + d, y1 - d).lineBetween(x1 - d, y0 + d, x1 - d, y1 - d);
    }
    for (const [cx, cy, ix, iy] of [[x0, y0, ix0, iy0], [x1, y0, ix1, iy0], [x0, y1, ix0, iy1], [x1, y1, ix1, iy1]]) { // mộng ghép chéo ở góc, đinh đồng
      g.lineStyle(3, 0x4a2f18, 1).lineBetween(cx, cy, ix, iy);
      g.fillStyle(0xf0c86a, 1).fillCircle((cx + ix) / 2, (cy + iy) / 2, 6).lineStyle(2, 0x5a3a1f, 1).strokeCircle((cx + ix) / 2, (cy + iy) / 2, 6);
    }
    g.fillStyle(0x3a2512, 1).fillRect(ix0 - 4, iy0 - 4, ix1 - ix0 + 8, iy1 - iy0 + 8); // mép trong của khung
    if (light) addG(this.add.rectangle(x0, y0, w, h + RIM, light.color, light.alpha).setOrigin(0)); // khung tối theo phòng
  }

  /** Lề giữa bản đồ và khung (D-259): màu sàn của phòng, sáng như trong bàn, không kẻ ô; không phải ô cờ nên không chạm, không đi vào.
   *  Nhà ở mép tràn ra thì đứng trên lề. Bồn tắm chạm mép thì thành đầu bồn nằm trên lề. */
  drawMargin(light: ReturnType<typeof lightOf>, addG: <T extends Phaser.GameObjects.GameObject>(o: T) => T) {
    const s = this.s, mw = s.w * TILE, mh = s.h * TILE, top = EDGE;
    const room = roomOf(BattleScene.startMap ?? DEFAULT_MAP);
    for (let y = -1; y <= s.h; y++) for (let x = -1; x <= s.w; x++) {
      if (x >= 0 && x < s.w && y >= 0 && y < s.h) continue;
      const px = x * TILE, py = y * TILE;
      const l = Math.max(px, -EDGE), t = Math.max(py, -top), r = Math.min(px + TILE, mw + EDGE), b = Math.min(py + TILE, mh + EDGE);
      if (r <= l || b <= t) continue;
      addG(this.add.rectangle(l, t, r - l, b - t, this.artOn ? floorColor(room) : TERRAIN_COLOR.san).setOrigin(0));
      if (light) addG(this.add.rectangle(l, t, r - l, b - t, light.color, light.alpha).setOrigin(0));
    }
    if (room === 'phong-tam' && this.artOn) this.drawTubEnds(addG);
  }

  /** Thành đầu bồn tắm trên lề, ở đầu bồn nào chạm mép bản đồ; hàng thành bồn sát mép thì thành đầu nối liền với nó. */
  drawTubEnds(addG: <T extends Phaser.GameObjects.GameObject>(o: T) => T) {
    const s = this.s;
    for (const [x, from] of [[0, -EDGE + 6], [s.w - 1, s.w * TILE - 6]]) {
      for (let y = 0; y + 1 < s.h; y++) {
        const water = (row: number) => row < s.h && tubTile(s.terrain, x, row)?.part === 'nuoc';
        if (!water(y) || !water(y + 1) || water(y - 1 < 0 ? s.h : y - 1)) continue; // y là hàng nước trên của bồn
        const rim = (row: number) => row >= 0 && row < s.h && tubTile(s.terrain, x, row)?.part === 'thanh';
        const y0 = rim(y - 1) ? (y - 1) * TILE + 4 : y * TILE - 20, y1 = rim(y + 2) ? (y + 3) * TILE - 6 : (y + 2) * TILE + 20;
        const g = addG(this.add.graphics());
        g.fillStyle(0x162832, 0.28).fillRoundedRect(from + 4, y0 + 10, EDGE, y1 - y0, 18);
        g.fillStyle(0xf3fafc, 1).fillRoundedRect(from, y0, EDGE, y1 - y0, 18).lineStyle(3, 0x293e4a, 1).strokeRoundedRect(from, y0, EDGE, y1 - y0, 18);
        g.lineStyle(4, 0xffffff, 1).lineBetween(from + 11, y0 + 16, from + 11, y1 - 16);
        g.fillStyle(0xa9c6d3, 0.8);
        for (let py = y0 + 24; py < y1 - 16; py += 22) g.fillCircle(from + EDGE - 14, py, 3.4);
      }
    }
  }

  /** Hình một công trình. Bộ doanh trại (D-251) vẽ to theo loại, chủ nhà là đế màu dưới chân: tròn Trong nhà, vuông Ngoài vườn (I-629).
   *  Bộ khác vẽ vừa ô, chủ nhà là khung màu và cờ que kem (I-730). Chưa có hình thì biểu tượng. */
  drawHouse(b: Building, light: ReturnType<typeof lightOf>) {
    const { px, py } = this.tileXY(b.x, b.y);
    const bArt = this.houseArt(b);
    if (!bArt) {
      if (b.owner) {
        this.addB(this.add.rectangle(px, py, TILE - 2, TILE - 2).setOrigin(0).setStrokeStyle(4, COLOR[b.owner]));
        // Dấu chủ nhà ở góc trên phải, cùng hình với quân của phe đó (I-629)
        const mx = px + TILE - 16, my = py + 14;
        if (b.owner === 'trong-nha') this.addB(this.add.circle(mx, my, 10, COLOR[b.owner]).setStrokeStyle(2, 0xffffff));
        else this.addB(this.add.rectangle(mx, my, 19, 19, COLOR[b.owner]).setStrokeStyle(2, 0xffffff));
      }
      this.addB(this.add.text(px + 3, py + 1, BUILDING[b.kind].icon, { fontFamily: EMOJI, fontSize: '30px', resolution: 2 }));
      return;
    }
    const big = bigHouses(this.houseSet);
    const size = big ? TILE * HOUSE_SCALE[b.kind] : TILE;
    const cx = px + TILE / 2;
    if (this.houseSet === 'trai' && b.owner) { // bộ lính ba phe tự mang màu chủ trên hình, không cần đế
      const w = size * 0.92, h = size * 0.32, cy = py + TILE - h / 2, col = COLOR[b.owner];
      if (b.owner === 'trong-nha') this.addB(this.add.ellipse(cx, cy, w, h, col, 0.75).setStrokeStyle(4, col));
      else this.addB(this.add.graphics().fillStyle(col, 0.75).fillRoundedRect(cx - w / 2, cy - h / 2, w, h, 14).lineStyle(4, col, 1).strokeRoundedRect(cx - w / 2, cy - h / 2, w, h, 14));
    }
    const img = this.addB(this.add.image(cx, py + TILE - (big ? 3 : 0), bArt).setOrigin(0.5, 1).setDisplaySize(size, size));
    if (light) { // lớp tối của phòng chỉ phủ nền ô; nhà tự ngả màu theo, cả phần tràn ra ngoài ô
      const c = Phaser.Display.Color.IntegerToColor(light.color), mix = (v: number) => Math.round(255 + (v - 255) * light.alpha);
      img.setTint(Phaser.Display.Color.GetColor(mix(c.red), mix(c.green), mix(c.blue)));
    }
    if (big) {
      const u = unitAt(this.s, b.x, b.y);
      if (u && this.seen(u)) img.setAlpha(0.7); // có quân đứng trên thì mờ bớt cho quân nổi lên
    } else if (b.owner) {
      this.addB(this.add.rectangle(px, py, TILE - 2, TILE - 2).setOrigin(0).setStrokeStyle(3, COLOR[b.owner]));
      this.drawFlag(px, py, b.owner);
    }
  }

  // ---------- nhà đang bị chiếm (D-217, I-854) ----------
  /** Tiến độ chiếm của nhà b: phe đang chiếm, phần đã chiếm (0 đến 1), số lượt còn lại nếu quân đó cứ đứng chiếm. Không bị chiếm thì null. */
  captureOf(b: Building) {
    if (b.capBy === null) return null;
    const u = this.s.units.find(v => v.uid === b.capBy);
    if (!u) return null;
    const full = BUILDING[b.kind].hp;
    return { side: u.side, done: (full - b.hp) / full, taken: full - b.hp, full, turns: Math.ceil(b.hp / Math.max(1, soCon(u))) };
  }

  /** Nhà đang bị chiếm, của bên nào cũng vậy: nhãn ở góc trên trái màu phe đang chiếm ghi số lượt còn lại, dưới nhãn là thanh phần đã chiếm. */
  drawCaptures() {
    for (const b of this.s.buildings) {
      const c = this.captureOf(b);
      if (!c || (this.sight && !this.sight.has(key(b.x, b.y)))) continue; // ô trong sương mù thì không thấy nhà đang bị chiếm tới đâu
      const { px, py } = this.tileXY(b.x, b.y), col = COLOR[c.side];
      const bx = px + 4, by = py + 30, bw = TILE - 40, bh = 9;
      this.stand(b.x, b.y, () => {
      this.addB(this.add.rectangle(bx - 2, by - 2, bw + 4, bh + 4, 0x1f2328).setOrigin(0).setStrokeStyle(2, 0xffffff));
      this.addB(this.add.rectangle(bx, by, Math.max(3, bw * c.done), bh, col).setOrigin(0));
      const g = this.addB(this.add.graphics());
      g.fillStyle(col, 1).fillRoundedRect(px + 3, py + 3, 50, 25, 9).lineStyle(3, 0xffffff, 1).strokeRoundedRect(px + 3, py + 3, 50, 25, 9);
      this.addB(this.add.text(px + 28, py + 15.5, `⚑${c.turns}`, { ...txt(21, '#ffffff', true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5).setStroke('#1f2328', 4));
      });
    }
  }

  // ---------- dự báo đòn đánh trên bàn cờ (D-210) ----------
  blinkTween: Phaser.Tweens.Tween | null = null; // phần máu sẽ mất đang nhấp nháy; huỷ mỗi lần vẽ lại
  lossRed = true; // phần sẽ mất đang tô đỏ hay xanh (để bài thử đọc)
  forecastBars: { uid: number; hp: number; lost: number }[] = []; // máu hiện có và máu sẽ mất của từng thanh dự báo (để bài thử đọc)

  /** Máu mỗi quân sẽ mất theo dự báo đang xem (không ai né): bên bị đánh, thêm bên đánh nếu bị trả đòn. */
  forecastLosses() {
    const m = this.mode, out = new Map<Unit, number>();
    if (m.k !== 'target' || !m.pick) return out;
    const f = forecast(this.s, m.u, m.pick);
    out.set(m.pick, f.dmg);
    if (f.back > 0) out.set(m.u, f.back);
    return out;
  }

  /** Thanh máu to trên từng quân trong dự báo: xanh là còn lại, phần sẽ mất nhấp nháy đỏ, xanh vài nhịp rồi đứng ở đỏ. */
  drawForecast(losses: Map<Unit, number>) {
    this.forecastBars = [];
    if (!losses.size) return;
    const reds = [...losses].map(([u, dmg]) => this.stand(u.x, u.y, () => {
      const { x, y, h, per } = this.bigBar(u, u.hp);
      const lost = Math.min(dmg, u.hp), now = u.hp * per;
      const cut = Math.min(now, Math.max(7, lost * per)); // mất rất ít cũng phải thấy được
      this.addB(this.add.rectangle(x, y, now - cut, h, 0x3fb950).setOrigin(0));
      const red = this.addB(this.add.rectangle(x + now - cut, y, cut, h, 0xf85149).setOrigin(0));
      if (now > cut) this.addB(this.add.rectangle(x + now - cut - 1, y, 2, h, 0xffffff).setOrigin(0)); // vạch ngăn: lúc nháy sang xanh vẫn thấy chỗ sẽ mất
      this.forecastBars.push({ uid: u.uid, hp: u.hp, lost });
      return red;
    }));
    const paint = (red: boolean) => { this.lossRed = red; reds.forEach(r => r.setFillStyle(red ? 0xf85149 : 0x3fb950)); };
    paint(true);
    const k = { t: 0 };
    const tw: Phaser.Tweens.Tween = this.tweens.add({
      targets: k, t: 1, duration: BLINK_MS * BLINKS,
      onUpdate: () => paint(Math.floor(k.t * BLINKS * 2) % 2 === 0),
      onComplete: () => { paint(true); if (this.blinkTween === tw) this.blinkTween = null; },
    });
    this.blinkTween = tw;
  }

  /** Cờ chủ nhà kiểu que kem cắm mẩu giấy màu phe (I-730). Dấu trên cờ cùng hình với đế quân của phe đó: tròn hay vuông (I-629). */
  drawFlag(px: number, py: number, owner: Side) {
    const sx = px + TILE - 30, top = py + 5;
    const g = this.addB(this.add.graphics());
    g.lineStyle(7, 0x6e4a25, 1).lineBetween(sx, top, sx, py + 44); // viền que
    g.lineStyle(4, 0xe9cf98, 1).lineBetween(sx, top, sx, py + 43);
    g.fillStyle(COLOR[owner], 1).fillRect(sx + 2, top, 24, 18).lineStyle(2, 0xffffff, 1).strokeRect(sx + 2, top, 24, 18);
    g.fillStyle(0xffffff, 1);
    if (owner === 'trong-nha') g.fillCircle(sx + 14, top + 9, 5);
    else g.fillRect(sx + 9.5, top + 4.5, 9, 9);
  }

  /** Nền thanh máu to ở đáy ô (dự báo D-210, tụt máu sau đòn D-211). per là bề rộng của một điểm máu. */
  bigBar(u: Unit, hp: number) {
    const { px, py } = this.tileXY(u.x, u.y);
    const x = px + 7, y = py + TILE - 22, w = TILE - 16, h = 16;
    const bg = this.addB(this.add.rectangle(x - 3, y - 3, w + 6, h + 6, 0x1f2328).setOrigin(0).setStrokeStyle(2, 0xffffff));
    return { px, py, x, y, w, h, bg, per: w / Math.max(maxHp(sp(u)), hp) };
  }

  // ---------- thanh máu tụt sau đòn (D-211) ----------
  hits: { s: State; u: Unit; from: number; dodged: boolean; t0: number }[] = []; // quân vừa trúng đòn đang diễn thanh máu tụt
  hitViews: ((now: number) => void)[] = []; // mỗi hàm dời hình của một hiệu ứng theo thời gian; dựng lại mỗi lần vẽ lại

  /** Nhớ máu hai quân trước đòn; gọi hàm trả về sau đòn để bật hiệu ứng. Trả về true nếu có gì để người chơi xem. */
  watchHit(a: Unit, d: Unit) {
    const before = [a, d].map(u => ({ u, hp: u.hp, seen: this.seenNow(u) }));
    return (r: AttackResult) => {
      if (!BattleScene.animOn) return false;
      const t0 = performance.now();
      const list = before
        .map(b => ({ s: this.s, u: b.u, from: b.hp, dodged: !!(b.u === d ? r.hit.dodged : r.back?.dodged), t0, seen: b.seen || this.seenNow(b.u) }))
        .filter(h => h.seen && (h.u.hp < h.from || h.dodged));
      if (!list.length) return false;
      this.hits = [...this.hits.filter(o => !list.some(h => h.u === o.u)), ...list];
      this.wake();
      window.setTimeout(() => this.dropHits(), HIT_MS + 150); // phòng khi vòng vẽ không chạy (tab bị ẩn)
      return true;
    };
  }

  /** Bỏ các hiệu ứng đã hết giờ hoặc thuộc ván khác; có bỏ thì vẽ lại và trả về true. */
  dropHits(now = performance.now()) {
    const keep = this.hits.filter(h => h.s === this.s && now - h.t0 < HIT_MS);
    if (keep.length === this.hits.length) return false;
    this.hits = keep;
    this.redraw();
    return true;
  }

  /** Quân trúng đòn: thanh máu to, phần đỏ vừa mất tụt dần; né thì chữ "né!" bay lên; bị hạ thì còn bóng quân mờ dần. */
  drawHits() {
    this.hitViews = [];
    for (const h of this.hits) {
      if (h.s !== this.s) continue;
      const u = h.u, dead = u.hp <= 0;
      if (dead ? !!unitAt(this.s, u.x, u.y) : !this.s.units.includes(u) || !this.seen(u)) continue;
      const { ghost, b, green, red, note } = this.stand(u.x, u.y, () => {
        const ghost = dead ? this.drawUnit({ ...u, hp: h.from, done: false, fresh: false }, true) : null;
        const b = this.bigBar(u, h.from);
        const to = Math.max(0, u.hp) * b.per, lost = h.from - Math.max(0, u.hp);
        const lostW = lost > 0 ? Math.max(7, lost * b.per) : 0, greenW = Math.min(to, b.w - lostW);
        const green = this.addB(this.add.rectangle(b.x, b.y, greenW, b.h, 0x3fb950).setOrigin(0));
        const red = this.addB(this.add.rectangle(b.x + greenW, b.y, lostW, b.h, 0xf85149).setOrigin(0));
        const note = h.dodged ? this.addB(this.add.text(b.px + TILE / 2, b.py + 28, 'né!', txt(36, '#8ee6ff', true)).setOrigin(0.5).setStroke('#1f2328', 8)) : null;
        return { ghost, b, green, red, note };
      });
      const k = red.scaleY, noteY = note?.y ?? 0; // đã thu theo hàng của ô
      const view = (now: number) => {
        const ms = now - h.t0;
        red.setScale(k * (1 - Phaser.Math.Clamp((ms - HIT_HOLD_MS) / HIT_DRAIN_MS, 0, 1)), k);
        const fade = 1 - Phaser.Math.Clamp((ms - HIT_HOLD_MS - HIT_DRAIN_MS) / (HIT_MS - HIT_HOLD_MS - HIT_DRAIN_MS), 0, 1);
        note?.setY(noteY - 32 * k * Phaser.Math.Clamp(ms / HIT_MS, 0, 1)).setAlpha(Math.min(1, fade * 1.5));
        if (ghost) for (const o of [ghost, ghost.getData('tag') as Phaser.GameObjects.Container, b.bg, green, red]) o.setAlpha(fade);
      };
      view(performance.now());
      this.hitViews.push(view);
    }
  }

  tags: Phaser.GameObjects.GameObject[] = []; // chữ và thanh đi theo quân, đưa lên trên cùng sau khi vẽ hết quân và nhà
  slideTag: Phaser.GameObjects.Container | null = null;

  drawUnit(u: Unit, forecasted = false) {
    const { px, py } = this.tileXY(u.x, u.y);
    const cx = px + TILE / 2, cy = py + TILE / 2;
    const S = sp(u);
    const dim = (u.done || u.fresh) && u.side === this.s.side;
    const g = this.addB(this.add.container(0, 0));
    const uArt = this.boardArt(S.id), mini = !!this.art('saban-' + S.id);
    if (uArt) { // hình thử: đế màu phe dưới chân (tròn là Trong nhà, vuông là Ngoài vườn, I-629), con vật kiểu nhãn dán đứng trên (I-725)
      // Hình mini to hơn và có viền trắng dày: đế phải rộng và thấp hơn thì màu phe mới còn thấy
      const by = py + TILE - (mini ? 20 : 26), bw = mini ? 76 : 70;
      // Viền tối ngoài viền trắng: đế nổi trên mọi nền, kể cả đế xanh lá trên cỏ (màn 10)
      if (u.side === 'trong-nha') {
        g.add(this.add.ellipse(cx, by, bw + 6, 31).setStrokeStyle(3, 0x1f2328, 0.7));
        g.add(this.add.ellipse(cx, by, bw, 25, COLOR[u.side], 0.95).setStrokeStyle(3, 0xffffff));
      } else g.add(this.add.graphics().lineStyle(3, 0x1f2328, 0.7).strokeRoundedRect(cx - bw / 2 - 3, by - 16, bw + 6, 32, 8)
        .fillStyle(COLOR[u.side], 0.95).fillRoundedRect(cx - bw / 2, by - 13, bw, 26, 6).lineStyle(3, 0xffffff, 1).strokeRoundedRect(cx - bw / 2, by - 13, bw, 26, 6));
      // Đứng trên nhà có hình thì nhỏ lại, lệch xuống dưới trái để vẫn thấy nóc thùng và cờ; trùm thì luôn to cho oai
      const onHouse = !S.boss && !!this.art('nha-' + (buildingAt(this.s, u.x, u.y)?.kind ?? ''));
      // Hình mini có lề quanh con vật nên vẽ khung lớn hơn và nhích lên cho chân chạm đúng đế
      const at = u.uid * 7, frame = mini ? (dim ? 0 : (this.beat + at) % SABAN_SHEET.frames) : undefined;
      const img = onHouse ? this.add.image(cx - 14, mini ? cy + 2 : cy + 8, uArt, frame).setDisplaySize(mini ? 68 : 64, mini ? 68 : 64)
        : this.add.image(cx, mini ? cy - 12 : cy - 6, uArt, frame).setDisplaySize(mini ? 90 : 82, mini ? 90 : 82); // nhô lên ô trên một chút cho dễ nhìn
      g.add(img);
      if (mini && !dim) this.movers.push({ img, at }); // quân đã đi lượt này đứng yên, ngủ gật
    } else {
      if (u.side === 'trong-nha') g.add(this.add.circle(cx, cy - 2, 34, COLOR[u.side]).setStrokeStyle(3, 0xffffff));
      else g.add(this.add.graphics().fillStyle(COLOR[u.side], 1).fillRoundedRect(cx - 32, cy - 34, 64, 64, 12).lineStyle(3, 0xffffff, 1).strokeRoundedRect(cx - 32, cy - 34, 64, 64, 12)); // I-629
      g.add(this.add.text(cx, cy - 4, S.icon, { fontFamily: EMOJI, fontSize: '38px', resolution: 2 }).setOrigin(0.5));
    }
    const tag = this.addB(this.add.container(0, 0));
    this.tags.push(tag);
    g.setData('tag', tag);
    const frac = u.hp / maxHp(S);
    if (frac < 1 || forecasted) { // đủ máu thì không đeo số và thanh máu, như game gốc (D-263)
      tag.add(this.add.rectangle(px + 8, py + TILE - 12, TILE - 18, 8, 0x333333).setOrigin(0));
      tag.add(this.add.rectangle(px + 8, py + TILE - 12, (TILE - 18) * frac, 8, frac > 0.5 ? 0x3fb950 : frac > 0.25 ? 0xd29922 : 0xf85149).setOrigin(0));
      tag.add(this.add.text(px + TILE - 4, py + TILE - (forecasted ? 22 : 10), `${soCon(u)}`, txt(26, '#ffffff', true)).setOrigin(1, 1).setStroke('#000000', 5));
    }
    if (S.boss && !uArt) g.add(this.add.text(cx, py - 6, '👑', { fontFamily: EMOJI, fontSize: '30px', resolution: 2 }).setOrigin(0.5, 0)); // trùm có vương miện, khác gấu mèo thường (I-676)
    (u.cargo ?? []).forEach((c, i) => { // máy bay đang chở quân: hình từng đơn vị được chở dọc mép trái, từ góc trên xuống (D-144, D-218)
      const ky = py + 18 + i * 26;
      tag.add(this.add.circle(px + 18, ky, 14, COLOR[u.side]).setStrokeStyle(2, 0xffffff));
      tag.add(this.add.text(px + 18, ky, sp(c).icon, { fontFamily: EMOJI, fontSize: '17px', resolution: 2 }).setOrigin(0.5));
    });
    if (dim && uArt) { // hình thử: quân đã đi thì ngủ gật (I-728), mờ ít hơn để vẫn nhìn rõ con gì
      g.setAlpha(0.62);
      this.tags.push(this.addB(this.add.text(px + TILE - 8, py + 4, 'z', txt(30, '#ffffff', true)).setOrigin(1, 0).setStroke('#1f2328', 6)));
      this.tags.push(this.addB(this.add.text(px + TILE - 24, py + 18, 'z', txt(22, '#ffffff', true)).setOrigin(1, 0).setStroke('#1f2328', 5)));
    } else if (dim) g.setAlpha(0.45);
    tag.setAlpha(g.alpha);
    if (this.slide?.uid === u.uid) { this.slideG = g; this.slideTag = tag; this.placeSlide(this.slide); }
    return g;
  }

  // ---------- dắt tay ở vòng 1 (D-159) ----------
  handTween: Phaser.Tweens.Tween | null = null; // bàn tay nhún lên xuống; huỷ mỗi lần vẽ lại

  /** Bước dắt tay đang tới; chỉ khi chơi với máy và người chơi cầm phe Trong nhà. */
  get guide() { return this.aiSide === 'ngoai-vuon' ? guideNow(BattleScene.startMap ?? DEFAULT_MAP, this.s) : null; }

  /** Lúc dắt tay chỉ nhận đúng chạm của bước đang tới: chọn quân được chỉ, chạm ô được chỉ, chạm địch để đánh. */
  guideAllows(g: NonNullable<BattleScene['guide']>, x: number, y: number) {
    const m = this.mode;
    if (!g.moved) return (m.k === 'idle' && x === g.unit.x && y === g.unit.y) || (m.k === 'select' && m.u === g.unit && x === g.step.to.x && y === g.step.to.y);
    return m.k === 'target' && m.u === g.unit && m.targets.some(t => t.x === x && t.y === y);
  }

  guideText(g: NonNullable<BattleScene['guide']>) {
    const m = this.mode;
    if (m.k === 'target') return this.info.replace(' (có thể né)', ''); // lúc dắt tay không ai né
    if (m.k === 'action') return 'Đã tới sát chuột. Bấm nút "⚔ Đánh" có bàn tay chỉ.';
    if (m.k === 'select') return 'Ô xanh là chỗ đi tới được. Chạm ô có bàn tay để tới sát chuột.';
    const foe = this.s.units.find(u => u.side !== g.unit.side);
    if (g.i === 0 || !foe) return 'Chuột đang giữ nhà nhỏ. Ba đội kiến cùng đánh là hạ được nó. Chạm vào đội kiến có bàn tay chỉ.';
    return `${this.info ? this.info + ' ' : ''}Chuột đã mất máu. Chạm đội kiến tiếp theo có bàn tay chỉ.`;
  }

  /** Vẽ bàn tay chỉ vào quân, ô, hoặc nút của bước đang tới. */
  drawHand() {
    const g = this.guide, m = this.mode;
    this.nudged = []; this.arrows = [];
    if (!g) return this.drawNudge();
    const font = { fontFamily: EMOJI, fontSize: '72px', resolution: 2 };
    let hand: Phaser.GameObjects.Text, dy: number;
    if (m.k === 'action' || m.k === 'target') { // hàng nút chỉ còn một nút: chỉ xuống nút đó
      const y = H - BTN_H - GAP;
      hand = this.add2(this.add.text(BX + VW * 0.72, y + 18, '👇', font).setOrigin(0.5, 1));
      dy = -16;
    } else {
      const p = m.k === 'select' ? g.step.to : g.unit;
      const { px, py } = this.tileXY(p.x, p.y);
      this.frame(p.x, p.y, 6, 0xffd33d, 3);
      hand = this.stand(p.x, p.y, () => this.addB(this.add.text(px + TILE * 0.62, py + TILE * 0.55, '👆', font).setOrigin(0.5, 0)));
      dy = 16;
    }
    this.handTween = this.tweens.add({ targets: hand, y: hand.y + dy, duration: 450, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  }

  /** Quân của phe đang đi còn chưa hành động (không tính quân mới gọi). */
  idleUnits() { return this.s.units.filter(u => u.side === this.s.side && !u.done && !u.fresh); }

  nudged: number[] = []; // mã các quân đang có bàn tay nhắc (để bài thử đọc)

  /** Bấm "Kết thúc lượt" mà còn quân chưa đi (D-203): bàn tay chọc ba lần lên từng quân đó rồi đứng yên, để vòng vẽ được nghỉ (D-115). */
  drawNudge() {
    if (!this.confirmEnd || this.mode.k !== 'idle' || this.s.winner) return;
    const list = this.idleUnits();
    if (!list.length) return;
    const font = { fontFamily: EMOJI, fontSize: '64px', resolution: 2 };
    const hands = list.map(u => {
      const { px, py } = this.tileXY(u.x, u.y);
      return this.stand(u.x, u.y, () => this.addB(this.add.text(px + TILE * 0.36, py + TILE * 0.55, '👆', font).setOrigin(0.5, 0))); // lệch trái: không che số con ở góc phải dưới
    });
    this.nudged = list.map(u => u.uid);
    const at = list.find(u => u.uid === this.nudgeAt); // quân vừa lướt tới: khung vàng để biết đang xem con nào
    if (at) this.frame(at.x, at.y, 6, 0xffd33d, 3);
    // Quân nằm ngoài khung nhìn: mũi tên ở mép khung chỉ về phía nó, chạm vào thì khung nhìn tới quân đó (D-204)
    this.arrows = list.map(u => {
      const c = this.add2(this.add.container(0, 0));
      c.add(this.add.circle(0, 0, 34, 0xffd33d, 0.95).setStrokeStyle(4, 0x1f2328));
      c.add(this.add.graphics().fillStyle(0x1f2328, 1).fillTriangle(26, 0, 2, -17, 2, 17).fillRect(-22, -6, 26, 12)); // mũi tên có thân, chỉ theo trục x; xoay cả khối theo hướng quân
      c.setSize(84, 84).setInteractive().on('pointerup', () => { if (!this.dragged) this.lookAt(u); });
      return { uid: u.uid, u, c };
    });
    this.placeArrows();
    // Bàn tay chọc lên xuống, đầu mũi tên chọc theo hướng nó chỉ, cùng nhịp
    const y0 = hands.map(h => h.y), tips = this.arrows.map(a => a.c.list[1] as Phaser.GameObjects.Graphics), k = { v: 0 };
    const tw: Phaser.Tweens.Tween = this.tweens.add({
      targets: k, v: 1, duration: 280, yoyo: true, repeat: 2, ease: 'Sine.easeInOut',
      onUpdate: () => { hands.forEach((h, i) => h.setY(y0[i] + 14 * k.v)); tips.forEach(t => t.setX(10 * k.v)); },
      onComplete: () => { if (this.handTween === tw) this.handTween = null; }, // chọc xong thì thôi giữ vòng vẽ thức
    });
    this.handTween = tw;
  }

  arrows: { uid: number; u: Unit; c: Phaser.GameObjects.Container }[] = []; // mũi tên chỉ quân chưa đi ở ngoài khung nhìn

  /** Đặt lại mũi tên theo khung nhìn hiện tại (gọi mỗi khung hình, khung nhìn bị kéo hay thu phóng thì mũi tên chạy theo). */
  placeArrows() {
    const cx = BX + VW / 2, cy = BY + VH / 2, M = 48;
    for (const a of this.arrows) {
      if (!a.c.active) continue;
      const { px, py, size } = this.screenXY(a.u.x, a.u.y);
      const ux = px + size / 2, uy = py + size / 2;
      const inView = ux > BX && ux < BX + VW && uy > BY && uy < BY + VH;
      a.c.setVisible(!inView);
      if (inView) continue;
      const dx = ux - cx, dy = uy - cy;
      const t = Math.min(dx ? (VW / 2 - M) / Math.abs(dx) : Infinity, dy ? (VH / 2 - M) / Math.abs(dy) : Infinity);
      a.c.setPosition(cx + dx * t, cy + dy * t).setRotation(Math.atan2(dy, dx));
    }
  }

  nudgeAt: number | null = null; // mã quân chưa đi đang được xem

  /** Lướt khung nhìn tới quân u (chạm mũi tên hoặc câu nhắc). */
  lookAt(u: Unit) {
    this.nudgeAt = u.uid;
    this.redraw();
    const cam = this.cameras.main, { x, y } = this.tileCenter(u.x, u.y);
    if (BattleScene.animOn) cam.pan(x, y, 250, 'Sine.easeInOut', true);
    else cam.centerOn(x, y);
  }

  /** Chạm câu nhắc: tới quân chưa đi kế tiếp, hết vòng thì quay lại con đầu (D-205). Lần đầu ưu tiên quân đang khuất. */
  lookNext() {
    const list = this.idleUnits();
    if (!list.length) return;
    const i = list.findIndex(u => u.uid === this.nudgeAt);
    const hidden = this.arrows.find(a => a.c.visible)?.u;
    this.lookAt(i < 0 ? hidden ?? list[0] : list[(i + 1) % list.length]);
  }

  drawInfo() {
    const y0 = BY + VH + GAP + 3;
    const h = INFO_H - 4;
    const g = this.guide;
    const isNudge = !g && this.confirmEnd && this.mode.k === 'idle' && !this.s.winner;
    const isTarget = this.mode.k === 'target';
    const fill = g || isNudge ? UI_NOTE : isTarget ? 0xfff0e6 : this.mode.k === 'ai' ? UI_PEACH : UI_CREAM;
    const accent = g || isNudge ? UI_GOLD : isTarget ? UI_RED : COLOR[this.s.side];
    this.uiBox(BX, y0, VW, h, 18, fill, isNudge ? 4 : 3, 3);
    // Thanh màu dọc bên trái thẻ thông tin giúp mắt phân biệt ngay lời nhắc, dự báo đòn hay hướng dẫn thường
    this.add2(this.add.graphics().fillStyle(accent, 1).fillRoundedRect(BX + 12, y0 + 14, 8, h - 28, 4));
    if (isNudge) {
      this.add2(this.add.rectangle(BX, y0, VW, h, 0, 0).setOrigin(0).setInteractive().on('pointerup', () => { if (!this.dragged) this.lookNext(); }));
    }
    const msg = (g ? this.guideText(g) : '') || this.info || 'Chạm quân mình để đi, chạm nhà gọi quân để mua thêm. Giữ 1 giây trên ô để xem chi tiết.';
    this.add2(this.add.text(BX + 30, y0 + h / 2, msg, {
      ...txt(25, UI_INK_S, !!(g || isNudge || isTarget)),
      fontFamily: `${FONT}, ${EMOJI}`,
      wordWrap: { width: VW - 44 },
      lineSpacing: 4,
      maxLines: 3,
    }).setOrigin(0, 0.5));
  }

  button(x: number, y: number, w: number, h: number, label: string, cb: () => void, opts: { color?: number; lip?: number; textColor?: string; enabled?: boolean; size?: number; round?: number; plainFont?: boolean } = {}) {
    const en = opts.enabled ?? true, round = opts.round ?? 22;
    const fill = en ? (opts.color ?? UI_CREAM) : UI_DISABLED;
    const darkFill = en && (fill === UI_GREEN || fill === UI_RED || fill === UI_PURPLE || fill === 0xb62324 || fill === 0x238636 || fill === 0x6e40c9 || fill === 0x9e2a2b);
    const tCol = en ? (opts.textColor ?? (darkFill ? '#ffffff' : UI_INK_S)) : UI_DIS_S;
    this.uiBox(x, y, w, h - 4, round, fill, 4, en ? 4 : 2, en ? opts.lip : undefined);
    this.add2(this.add.text(x + w / 2, y + (h - 4) / 2, label, {
      ...txt(opts.size ?? 26, tCol, true),
      fontFamily: opts.plainFont ? FONT : `${FONT}, ${EMOJI}`,
      align: 'center',
    }).setOrigin(0.5));
    const r = this.add2(this.add.rectangle(x, y, w, h, 0, 0).setOrigin(0));
    if (en) r.setInteractive().on('pointerup', (_p: unknown, _x: unknown, _y: unknown, e: Phaser.Types.Input.EventData) => {
      e?.stopPropagation();
      if (this.slide || performance.now() < this.swallowUntil) return;
      cb();
    });
    return r;
  }

  drawButtons() {
    const y = H - BTN_H - GAP, m = this.mode;
    const row = (items: [string, () => void, number?, string?, number?][]) => {
      const gap = 12, w = (VW - gap * (items.length - 1)) / items.length;
      items.forEach(([label, cb, color, textColor, lip], i) =>
        this.button(BX + i * (w + gap), y, w, BTN_H, label, cb, {
          color: color ?? UI_CREAM,
          textColor,
          lip,
          size: items.length > 3 ? 25 : 28,
        }));
    };
    if (m.k === 'action') return row(this.actionItems(m.u));
    if (m.k === 'drop') return row([['← Quay lại', () => this.backToAction(m.u), UI_CREAM, UI_INK_S]]);
    if (m.k === 'skillPick') return row([['← Quay lại', () => { this.info = ''; this.setMode({ k: 'skills' }); }, UI_CREAM, UI_INK_S]]);
    if (m.k === 'target') {
      const items: [string, () => void, number?, string?, number?][] = this.guide ? [] : [['← Quay lại', () => this.backToAction(m.u), UI_CREAM, UI_INK_S]];
      if (m.pick) { const t = m.pick; items.push(['⚔ Đánh!', () => this.doAttack(m.u, t), UI_RED, '#ffffff', UI_RED_DK]); }
      return row(items);
    }
    const busy = m.k === 'handoff' || m.k === 'ai' || !!this.s.winner || !!this.guide;
    this.button(BX, y, 150, BTN_H, '↶ Hoàn tác', () => this.doUndo(), {
      color: UI_CREAM,
      enabled: !busy && (this.undo.length > 0 || !!this.pendingUndo),
      size: 24,
      plainFont: true,
    });

    // Nút ⚠ vùng nguy hiểm: vẽ biểu tượng tam giác cảnh báo bằng vector sắc nét thay vì emoji nhạt màu
    const thEn = !busy;
    this.uiBox(BX + 162, y, 88, BTN_H - 4, 22, thEn ? (this.threatOn ? UI_RED : UI_CREAM) : UI_DISABLED, 4, thEn ? 4 : 2, thEn && this.threatOn ? UI_RED_DK : undefined);
    const tg = this.add2(this.add.graphics());
    const tx = BX + 162 + 44, ty = y + (BTN_H - 4) / 2;
    const triFill = !thEn ? 0xbdb097 : this.threatOn ? UI_GOLD : 0xf59e0b;
    const triStroke = !thEn ? 0x8f8068 : UI_INK;
    tg.fillStyle(triStroke, 1).fillTriangle(tx, ty - 23, tx - 25, ty + 20, tx + 25, ty + 20);
    tg.fillStyle(triFill, 1).fillTriangle(tx, ty - 17, tx - 19, ty + 16, tx + 19, ty + 16);
    this.add2(this.add.text(tx, ty + 3, '!', txt(26, !thEn ? UI_DIS_S : UI_INK_S, true)).setOrigin(0.5));
    const hitThreat = this.add2(this.add.rectangle(BX + 162, y, 88, BTN_H, 0, 0).setOrigin(0));
    if (thEn) hitThreat.setInteractive().on('pointerup', (_p: unknown, _x: unknown, _y: unknown, e: Phaser.Types.Input.EventData) => {
      e?.stopPropagation();
      if (this.slide || performance.now() < this.swallowUntil) return;
      this.toggleThreat();
    });

    const sk = this.mySkills().length > 0, ex = sk ? 100 : 0;
    if (sk) {
      const ready = this.mySkills().some(k => k.active && this.skillUsable(k.id));
      this.button(BX + 262, y, 88, BTN_H, '✨', () => this.setMode({ k: 'skills' }), {
        color: ready ? UI_PURPLE : 0xf3ebff,
        textColor: ready ? '#ffffff' : UI_INK_S,
        enabled: !busy,
        size: 36,
      });
    }

    // Nút Kết thúc lượt kiểu kẹo nổi (dùng ▸ thuần chữ để không bị Windows đổi thành emoji ô vuông xanh ▶️)
    const endX = BX + 262 + ex, endW = VW - 262 - ex;
    this.button(
      endX,
      y,
      endW,
      BTN_H,
      this.confirmEnd ? 'Chuyển lượt  ▸' : 'Kết thúc lượt  ▸',
      () => this.endTurn(),
      {
        color: this.confirmEnd ? UI_GOLD : UI_GREEN,
        lip: this.confirmEnd ? 0xd49b1a : UI_GREEN_DK,
        textColor: this.confirmEnd ? UI_INK_S : '#ffffff',
        enabled: !busy,
        size: 29,
        plainFont: true,
      },
    );
  }

  // ---------- menu ----------
  actionItems(u: Unit): [string, () => void, number?, string?, number?][] {
    const items: [string, () => void, number?, string?, number?][] = [];
    const targets = attackTargets(this.s, u);
    if (targets.length) items.push(['⚔ Đánh', () => this.startTarget(u, targets), UI_RED, '#ffffff', UI_RED_DK]);
    if (targets.length && this.guide) return items; // dắt tay: chỉ còn nút Đánh (D-159)
    const b = canCapture(this.s, u);
    if (b) items.push([`🚩 Chiếm`, () => {
      this.commit(() => capture(this.s, u), true);
      const c = this.captureOf(b); // chiếm dở: báo luôn còn mấy lượt (D-217)
      if (c && this.s.side === u.side) { this.info = `${this.info.replace(/\.?$/, '.')} Đứng thêm ${c.turns} lượt nữa là xong.`; this.redraw(); }
    }, UI_GOLD, UI_INK_S]);
    const pick = new Map<string, number>();
    (u.cargo ?? []).forEach((c, i) => { const j = pick.get(c.sp); if (j === undefined || c.hp > u.cargo![j].hp) pick.set(c.sp, i); });
    for (const i of pick.values()) {
      const c = u.cargo![i];
      const drops = dropTiles(this.s, u, i);
      if (!drops.length) continue;
      const label = (u.cargo?.length ?? 0) > 1 ? `⬇ Thả ${sp(c).icon}` : '⬇ Thả';
      items.push([label, () => { this.info = `Chạm ô xanh lá để thả ${sp(c).name} xuống.`; this.setMode({ k: 'drop', u, tiles: drops, i }); }, UI_GREEN, '#ffffff', UI_GREEN_DK]);
    }
    items.push(['✋ Chờ', () => { this.commit(() => wait(this.s, u), true); this.info = ''; this.redraw(); }, UI_CREAM, UI_INK_S]);
    if (this.pendingUndo) items.push(['✕ Huỷ', () => this.cancelMove(), 0xfff0ed, '#c0392b']);
    return items;
  }

  backToAction(u: Unit) {
    this.info = `${sp(u).name}: chọn việc làm tiếp.` + this.undoNote;
    this.setMode({ k: 'action', u });
  }

  drawMenu() {
    this.add2(this.add.rectangle(0, 0, W, H, 0x180e06, 0.58).setOrigin(0).setInteractive().on('pointerup', () => this.setMode({ k: 'idle' })));
    const items: [string, () => void, number?, string?][] = [
      [this.miniShown ? '🗺️ Ẩn bản đồ thu nhỏ' : '🗺️ Hiện bản đồ thu nhỏ', () => {
        this.miniShown = !this.miniShown;
        try { localStorage.setItem(MINI_SHOW_KEY, this.miniShown ? '1' : '0'); } catch { /* bỏ qua */ }
        this.setMode({ k: 'idle' });
      }],
      [this.aiSide ? '⚔ Chuyển sang chơi 2 người' : '🤖 Chuyển sang chơi với máy', () => this.setAiSide(this.aiSide ? null : 'ngoai-vuon')],
      ['🏠 Về sảnh (chọn màn, cài đặt)', () => this.toLobby()],
      [this.confirmNewGame ? '↺ Chạm lần nữa: bỏ ván này' : '↺ Bỏ ván, chơi lại từ đầu', () => this.confirmNew(), this.confirmNewGame ? UI_RED : 0xfde8e4, this.confirmNewGame ? '#ffffff' : '#b42318'],
      ['Đóng', () => this.setMode({ k: 'idle' }), UI_GOLD, UI_INK_S],
    ];
    // Giữ nguyên toạ độ top của 5 nút để tương thích mọi bài thử (tapMenu), mở rộng đầu bảng thêm tiêu đề Tạm dừng
    const top = H - BTN_H - GAP - items.length * (BTN_H + 12) - 40;
    const panelTop = top - 82, panelH = items.length * (BTN_H + 12) + 98;
    this.uiBox(BX, panelTop, VW, panelH, 28, UI_PAPER, 5, 8);
    this.add2(this.add.rectangle(BX, panelTop, VW, panelH, 0, 0).setOrigin(0).setInteractive());
    const stg = BattleScene.startMap?.stage ? `Màn ${BattleScene.startMap.stage} · ` : '';
    this.add2(this.add.text(W / 2, panelTop + 22, `⏸ Tạm dừng · ${stg}Lượt ${String(this.s.round).padStart(2, '0')}`, { ...txt(27, UI_INK_S, true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5, 0));
    items.forEach(([label, cb, color, textColor], i) => this.button(BX + 20, top + i * (BTN_H + 12), VW - 40, BTN_H, label, cb, {
      color: color ?? UI_CREAM,
      textColor,
      size: 27,
      round: 20,
    }));
  }

  // ---------- kỹ năng mang theo (D-091, D-235) ----------
  /** Kỹ năng phe đang đi mang vào trận (chỉ phe Trong nhà có). */
  mySkills() { return this.s.side === 'trong-nha' ? (this.s.skills ?? []).map(id => skillById(id)).filter(k => !!k) : []; }

  /** Kỹ năng chủ động id bấm dùng được ngay không: chưa dùng, và đang có chỗ để dùng. */
  skillUsable(id: string): boolean { return skillReady(this.s, id) && !this.skillWhy(id); }

  /** Vì sao kỹ năng chủ động id chưa dùng được lúc này (rỗng là dùng được), hiện thay nút "Dùng" mờ. */
  skillWhy(id: string): string {
    const s = this.s, mine = s.units.filter(u => u.side === s.side);
    if (id === 'hanh-quan') return freshUnits(s).length ? '' : 'Gọi quân trước';
    if (id === 'doi-cho') return mine.some(a => mine.some(b => canSwap(s, a, b))) ? '' : 'Chưa có hai đội đứng sát';
    if (id === 'kho-du-tru') return incomeOf(s, s.side).food > 0 ? '' : 'Chưa giữ nhà nào';
    if (id === 'tiep-te-xang') return !incomeOf(s, s.side).fuel ? 'Chưa giữ nguồn xăng' : s.fuel[s.side] >= fuelMax(s, s.side) ? 'Kho xăng đầy' : '';
    if (id === 'tram-tien-tieu') return s.buildings.some(b => b.owner === s.side && b.kind === 'nho' && buildable(s, b).length > 0) ? '' : 'Chưa giữ nhà nhỏ trống';
    return '';
  }

  drawSkills() {
    const s = this.s, list = this.mySkills(), rowH = 150, gap = 12;
    this.add2(this.add.rectangle(0, 0, W, H, 0x180e06, 0.58).setOrigin(0).setInteractive().on('pointerup', () => this.setMode({ k: 'idle' })));
    const ph = 82 + list.length * (rowH + gap) + BTN_H + 28;
    const top = Math.max(BY, H - BTN_H - GAP - ph - 20);
    this.uiBox(BX, top, VW, ph, 28, UI_PAPER, 5, 8);
    this.add2(this.add.rectangle(BX, top, VW, ph, 0, 0).setOrigin(0).setInteractive());
    this.add2(this.add.text(W / 2, top + 20, '✨ Kỹ năng mang theo', { ...txt(30, UI_INK_S, true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5, 0));
    list.forEach((k, i) => {
      const y = top + 80 + i * (rowH + gap), used = !!s.skillUsed?.includes(k.id);
      this.uiBox(BX + 18, y, VW - 36, rowH, 20, used ? UI_DISABLED : UI_CREAM, 3, 2);
      this.add2(this.add.text(BX + 36, y + 14, k.name, txt(27, used ? UI_SUB_S : UI_INK_S, true)));
      this.add2(this.add.text(BX + 36, y + 52, k.text, { ...txt(21, UI_SUB_S), wordWrap: { width: VW - 36 - 230 }, lineSpacing: 3, maxLines: 3 }));
      const bx = BX + VW - 18 - 190, by = y + (rowH - 88) / 2;
      if (!k.active) this.add2(this.add.text(bx + 95, y + rowH / 2, '✓ Luôn có', txt(23, '#1a7f37', true)).setOrigin(0.5));
      else if (used) this.add2(this.add.text(bx + 95, y + rowH / 2, 'Đã dùng', txt(23, UI_SUB_S, true)).setOrigin(0.5));
      else if (this.skillWhy(k.id)) this.add2(this.add.text(bx + 95, y + rowH / 2, this.skillWhy(k.id), { ...txt(20, UI_SUB_S, true), align: 'center', wordWrap: { width: 180 } }).setOrigin(0.5));
      else this.button(bx, by, 190, 88, 'Dùng', () => this.startSkill(k.id), { color: UI_PURPLE, textColor: '#ffffff', size: 27 }).setName(`ky-nang-${k.id}`);
    });
    this.button(W / 2 - 150, top + ph - BTN_H - 16, 300, BTN_H, 'Đóng', () => this.setMode({ k: 'idle' }), { color: UI_GOLD, textColor: UI_INK_S });
  }

  /** Bấm "Dùng" một kỹ năng chủ động: cần chọn đội thì chuyển sang chọn, không thì dùng ngay. */
  startSkill(id: string) {
    const s = this.s;
    if (id === 'hanh-quan') {
      const picks = freshUnits(s);
      if (picks.length === 1) return this.doSkill(id, picks[0]);
      this.info = 'Hành quân gấp: chạm đội vừa gọi (viền tím) để nó đi được ngay.';
      return this.setMode({ k: 'skillPick', id, picks });
    }
    if (id === 'doi-cho') {
      const mine = s.units.filter(u => u.side === s.side && this.seen(u));
      this.info = 'Đổi chỗ: chạm đội thứ nhất (viền tím).';
      return this.setMode({ k: 'skillPick', id, picks: mine.filter(a => mine.some(b => canSwap(s, a, b))) });
    }
    if (id === 'tram-tien-tieu') {
      this.info = 'Trạm tiền tiêu: chạm nhà nhỏ của mình để gọi quân ở đó (một lần mỗi trận).';
      return this.setMode({ k: 'idle' });
    }
    this.doSkill(id);
  }

  /** Dùng kỹ năng, hoàn tác được (không có may rủi). Hành quân gấp xong thì chọn luôn đội đó để đi. */
  doSkill(id: string, a?: Unit, b?: Unit) {
    const before = clone(this.s);
    if (!useSkill(this.s, id, a, b)) { this.info = 'Chưa dùng được kỹ năng này lúc này.'; return this.setMode({ k: 'idle' }); }
    this.undo.push(before);
    this.pendingUndo = null;
    this.saveGame();
    const note = this.s.log[this.s.log.length - 1] ?? '';
    if (id === 'hanh-quan' && a) { this.selectAt(a, undefined, a.x, a.y); this.info = `${note}. ${this.info}`; return this.redraw(); }
    this.info = note;
    this.setMode({ k: 'idle' });
    this.maybeAutoEnd();
  }

  drawBuyMenu(b: Building) {
    const s = this.s;
    this.add2(this.add.rectangle(0, 0, W, H, 0x180e06, 0.56).setOrigin(0).setInteractive().on('pointerup', () => this.setMode({ k: 'idle' })));
    const list = buildable(s, b);
    const top = Math.max(BY + 20, H - BTN_H - GAP - (110 + list.length * 108) - 120);
    const panelH = 110 + list.length * 108 + BTN_H + 34;
    this.uiBox(32, top, W - 64, panelH, 28, UI_PAPER, 5, 8);
    this.add2(this.add.rectangle(32, top, W - 64, panelH, 0, 0).setOrigin(0).setInteractive());
    const head = BUILDING[b.kind].build ? `🏠 Gọi quân · ${BUILDING[b.kind].name}` : `✨ Trạm tiền tiêu · ${BUILDING[b.kind].name}`;
    this.add2(this.add.text(W / 2, top + 20, head, { ...txt(29, UI_INK_S, true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5, 0));
    list.forEach((S, i) => {
      const noFood = s.food[s.side] < S.gia, noFuel = s.fuel[s.side] < S.xang, ok = !noFood && !noFuel;
      const ry = top + 80 + i * 108, rx = 56, rw = W - 112, rh = 96;
      this.uiBox(rx, ry, rw, rh - 4, 20, ok ? UI_CREAM : UI_DISABLED, 4, ok ? 4 : 2);
      const uArt = this.art(S.id);
      if (uArt) {
        this.add2(this.add.ellipse(rx + 50, ry + 64, 58, 20, COLOR[s.side], ok ? 0.9 : 0.45).setStrokeStyle(2, 0xffffff));
        const im = this.add2(this.add.image(rx + 50, ry + 42, uArt).setDisplaySize(66, 66));
        if (!ok) im.setAlpha(0.5);
      } else {
        this.add2(this.add.text(rx + 50, ry + 46, S.icon, { fontFamily: EMOJI, fontSize: '42px', resolution: 2 }).setOrigin(0.5));
      }
      const label = `${S.name} · ${S.kind}    🌾${S.gia.toLocaleString('vi-VN')}${S.xang ? `  ⛽${S.xang}` : ''}`;
      this.add2(this.add.text(rx + 96, ok ? ry + 46 : ry + 32, label, { ...txt(24, ok ? UI_INK_S : UI_DIS_S, true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0, 0.5));
      if (!ok) {
        const lack = noFood && noFuel ? 'thiếu 🌾 & ⛽' : noFood ? 'thiếu 🌾 lương thực' : 'thiếu ⛽ xăng';
        this.add2(this.add.text(rx + 96, ry + 66, lack, { ...txt(20, '#c0392b', true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0, 0.5));
      }
      const hit = this.add2(this.add.rectangle(rx, ry, rw, rh, 0, 0).setOrigin(0));
      if (ok) hit.setInteractive().on('pointerup', (_p: unknown, _x: unknown, _y: unknown, e: Phaser.Types.Input.EventData) => {
        e?.stopPropagation();
        if (this.slide || performance.now() < this.swallowUntil) return;
        this.doBuy(b, S.id);
      });
    });
    this.button(W / 2 - 150, top + 110 + list.length * 108 + 12, 300, BTN_H, 'Đóng', () => this.setMode({ k: 'idle' }), { color: UI_GOLD, textColor: UI_INK_S });
  }

  // ---------- bảng luật của màn (D-168) ----------
  rulesCard = false; // đang hiện bảng luật

  get brief() { return rulesBrief(BattleScene.startMap ?? DEFAULT_MAP, this.s); }

  drawRules() {
    const b = this.brief;
    if (!b) { this.rulesCard = false; return; }
    const close = () => { this.rulesCard = false; this.redraw(); };
    this.add2(this.add.rectangle(0, 0, W, H, 0x180e06, 0.6).setOrigin(0).setInteractive().on('pointerup', close));
    const x0 = 40, w = W - 80, pad = 32;
    const parts: [string, string, string[]][] = [['🏆 Thắng khi', '#1a7f37', b.win], ['💀 Thua khi', '#c0392b', b.lose]];
    const items: Phaser.GameObjects.Text[] = [];
    let y = 0;
    const add = (t: string, size: number, color: string, bold = false, gap = 10) => {
      const o = this.add.text(x0 + pad, y, t, { ...txt(size, color, bold), fontFamily: `${FONT}, ${EMOJI}`, wordWrap: { width: w - 2 * pad }, lineSpacing: 5 });
      items.push(o); y += o.height + gap;
    };
    add(b.title, 36, UI_INK_S, true, 24);
    for (const [head, color, lines] of parts) {
      if (!lines.length) continue;
      add(head, 28, color, true, 8);
      for (const l of lines) add('• ' + l, 25, UI_INK_S, false, 8);
      y += 14;
    }
    const h = y + BTN_H + pad, top = Math.max(BY, (H - h) / 2);
    this.uiBox(x0, top - pad, w, h + pad + 12, 28, UI_PAPER, 5, 8);
    this.add2(this.add.rectangle(x0, top - pad, w, h + pad + 12, 0, 0).setOrigin(0).setInteractive());
    for (const o of items) { o.y += top; this.add2(o); }
    const startNow = this.s.round === 1 && this.s.side === 'trong-nha';
    this.button(x0 + pad, top + y, w - 2 * pad, BTN_H, startNow ? '▶ Bắt đầu' : 'Đóng', close, {
      color: startNow ? UI_GREEN : UI_GOLD,
      lip: startNow ? UI_GREEN_DK : undefined,
      textColor: startNow ? '#ffffff' : UI_INK_S,
      size: 30,
      plainFont: true,
    });
  }

  drawHandoff() {
    const s = this.s;
    this.add2(this.add.rectangle(0, 0, W, H, 0x20150d, s.fog ? 1 : 0.94).setOrigin(0).setInteractive().on('pointerup', () => this.setMode({ k: 'idle' })));
    const cy = H / 2;
    this.uiBox(44, cy - 230, W - 88, 440, 28, UI_PAPER, 5, 8);
    this.add2(this.add.circle(W / 2, cy - 118, 62, COLOR[s.side]).setStrokeStyle(5, UI_INK));
    this.add2(this.add.text(W / 2, cy - 14, `Lượt ${String(s.round).padStart(2, '0')} · ${SIDE_NAME[s.side]}`, txt(36, UI_INK_S, true)).setOrigin(0.5));
    this.uiBox(W / 2 - 190, cy + 28, 380, 56, 28, UI_NOTE, 3, 2);
    this.add2(this.add.text(W / 2, cy + 56, `🌾 ${s.food[s.side].toLocaleString('vi-VN')}   ·   ⛽ ${s.fuel[s.side]}`, { ...txt(28, UI_INK_S, true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5));
    this.add2(this.add.text(W / 2, cy + 138, 'Chuyền máy cho người chơi này\nrồi chạm màn hình để bắt đầu', { ...txt(25, UI_SUB_S, true), align: 'center' }).setOrigin(0.5));
  }

  drawWin() {
    const s = this.s;
    this.add2(this.add.rectangle(0, 0, W, H, 0x180e06, 0.78).setOrigin(0).setInteractive());
    const won = s.winner !== 'hoa' && (!this.aiSide || s.winner !== this.aiSide);
    const msg = s.winner === 'hoa' ? `Hết ${s.turnLimit} lượt: hoà`
      : this.aiSide ? (s.winner === this.aiSide ? 'Máy thắng, bạn thua' : 'Bạn thắng!')
      : `${SIDE_NAME[s.winner as Side]} thắng!`;

    // Thẻ giấy kem kết quả trận (giữ msg cỡ 48px trực tiếp trên layer và giữ nguyên toạ độ các nút cuối cho bài thử)
    const cardTop = H / 2 - 200, cardH = 420;
    this.uiBox(36, cardTop, W - 72, cardH, 28, UI_PAPER, 5, 8);
    this.uiBox(76, cardTop - 32, W - 152, 68, 20, won ? UI_GOLD : 0xfde2df, 4, 4);
    this.add2(this.add.text(W / 2, cardTop + 2, won ? '🏆 KẾT QUẢ TRẬN' : '🏳️ KẾT QUẢ TRẬN', { ...txt(24, UI_INK_S, true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5));

    this.add2(this.add.text(W / 2, H / 2 - 96, msg, txt(48, won ? '#1a7f37' : '#b42318', true)).setOrigin(0.5));
    const why = s.log[s.log.length - 1] ?? '';
    this.add2(this.add.text(W / 2, H / 2 - 34, /thắng|thua/i.test(why) && why !== 'Thắng!' ? why : (BattleScene.startMap ?? DEFAULT_MAP).win, { ...txt(26, UI_SUB_S, true), wordWrap: { width: W - 136 }, align: 'center' }).setOrigin(0.5, 0));

    const next = nextStage(BattleScene.startMap);
    const cm = BattleScene.startMap ?? DEFAULT_MAP;
    if (won && this.aiSide) {
      if (!wonSet().has(cm.id)) markWon(cm);
      const t = tierOf(cm), up: Tier | null = t === 'thuong' ? 'kho' : t === 'kho' ? 'sieu-kho' : null;
      if (s.hatGiong === undefined) { s.hatGiong = SEED_WIN[t] ?? 0; addSeeds(s.hatGiong); }
      const opened = !!up && hasTiers(baseOf(cm));
      if (opened) this.add2(this.add.text(W / 2, H / 2 + 64, `🔓 Đã mở bản ${TIER_NAME[up!]} của màn ${cm.stage}`, { ...txt(26, '#b54708', true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5, 0));
      if (s.hatGiong) {
        const sy = H / 2 + (opened ? 114 : 74);
        this.uiBox(W / 2 - 150, sy - 8, 300, 52, 26, UI_NOTE, 3, 2);
        this.add2(this.add.text(W / 2, sy + 18, `🌱 +${s.hatGiong} hạt giống`, { ...txt(26, '#1a7f37', true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5));
      }
    }
    if (!won && this.aiSide && s.theLuc) {
      this.refundStamina();
      if (s.traLai) {
        this.uiBox(W / 2 - 180, H / 2 + 66, 360, 52, 26, UI_NOTE, 3, 2);
        this.add2(this.add.text(W / 2, H / 2 + 92, `⚡ +${s.traLai} thể lực trả lại`, { ...txt(26, UI_INK_S, true), fontFamily: `${FONT}, ${EMOJI}` }).setOrigin(0.5));
      }
    }
    if (this.winNote) this.add2(this.add.text(W / 2, H - 2 * BTN_H - GAP - 84, this.winNote, { ...txt(23, '#fffaf0', true), fontFamily: `${FONT}, ${EMOJI}`, wordWrap: { width: W - 100 }, align: 'center' }).setOrigin(0.5, 1));
    this.button(W / 2 - 160, H - 2 * BTN_H - GAP - 64, 320, BTN_H, '🏠 Về sảnh', () => this.toLobby(), { color: UI_CREAM, size: 28 });
    if (next && won) {
      this.button(W / 2 - 300, H - BTN_H - GAP - 40, 280, BTN_H, '↺ Chơi lại', () => this.newGame(), { color: UI_CREAM, size: 28 });
      this.button(W / 2 + 20, H - BTN_H - GAP - 40, 280, BTN_H, `▶ Màn ${next.stage}`, () => (peekSave(next) || this.canPay(next) ? this.switchMap(next) : this.noStamina(next)), { color: UI_GREEN, lip: UI_GREEN_DK, textColor: '#ffffff', size: 28, plainFont: true });
    } else this.button(W / 2 - 160, H - BTN_H - GAP - 40, 320, BTN_H, '↺ Ván mới', () => this.newGame(), { color: UI_GREEN, lip: UI_GREEN_DK, textColor: '#ffffff', size: 28, plainFont: true });
  }

  // ---------- sương mù (I-669 đến I-672) ----------
  sight: Set<string> | null = null; // các ô người chơi đang thấy ở lần vẽ gần nhất; null là bản đồ không có sương mù

  /** Phe mà màn hình đang cho xem: chơi với máy thì luôn là phe của người, hai người chung máy thì phe đang đi. */
  get viewer(): Side { return this.aiSide ? other(this.aiSide) : this.s.side; }

  /** Người chơi có thấy quân u trên màn hình không (theo lần vẽ gần nhất, đúng cái đang hiện). */
  seen(u: Unit) { return canSee(this.s, this.viewer, u, this.sight); }

  /** Như seen nhưng tính lại theo thế cờ hiện tại (sau khi vừa đi, chưa vẽ lại). */
  seenNow(u: Unit) { return canSee(this.s, this.viewer, u); }

  seenEnemyIds() {
    const sight = sightOf(this.s, this.viewer);
    return new Set(this.s.units.filter(e => e.side !== this.viewer && canSee(this.s, this.viewer, e, sight)).map(e => e.uid));
  }

  /**
   * Người chơi cho quân đi tới (x, y), quân trượt tới nơi rồi mới làm then. Sương mù: gặp quân địch nấp thì dừng trước nó và hết lượt;
   * đi xong mà thấy thêm quân địch thì không cho "Huỷ" hay "Hoàn tác" nữa, kẻo đi dò rồi rút về (I-672).
   */
  movePlayer(mover: Unit, x: number, y: number, then: () => void) {
    const s = this.s;
    this.pendingUndo = clone(s);
    const before = this.seenEnemyIds(), retreat = !!mover.lui; // xe jeep lùi sau khi đánh (D-235): đã hết lượt từ trước
    const path = pathTo(s, mover, x, y);
    moveUnit(s, mover, x, y);
    const i = path ? path.findIndex(p => p.x === mover.x && p.y === mover.y) : -1;
    const shown = path && i >= 0 ? path.slice(0, i + 1) : null; // bị chặn thì chỉ trượt tới chỗ dừng
    if (s.fog && ((mover.done && !retreat) || [...this.seenEnemyIds()].some(id => !before.has(id)))) { this.pendingUndo = null; this.undo = []; }
    this.mode = { k: 'idle' };
    this.info = '';
    this.startSlide(mover, shown, { x: mover.x, y: mover.y }, () => {
      if (!s.units.includes(mover)) return this.commit(() => undefined, true); // vừa lên máy bay vận chuyển (D-144): xong việc, hoàn tác được
      if (retreat) { this.commit(() => undefined, true); this.info = `${sp(mover).name} lùi xong.`; return this.redraw(); }
      if (mover.done) { // bị chặn
        this.info = `${sp(mover).name} bị chặn: gặp quân địch nấp trong sương mù, quân này hết lượt.`;
        this.setMode({ k: 'idle' });
        return this.saveGame();
      }
      then();
    });
  }

  /** Dòng nhắc sau khi đi: còn Huỷ được hay không. */
  get undoNote() { return this.pendingUndo ? ' "Huỷ" để đi lại.' : ' Đã thấy thêm quân địch nên không đi lại được.'; }

  // ---------- vùng nguy hiểm của địch (I-660) ----------
  threatOn = false; // đang bật hiện vùng nguy hiểm; nhớ lại giữa các lần mở game
  lastThreat: Map<string, number> | null = null; // vùng vừa vẽ (ô -> số quân địch đánh tới được), cho bài thử

  /**
   * Mọi ô mà quân địch đánh trúng được ở lượt của chúng: ô nào càng nhiều quân địch tới được thì số càng lớn.
   * Có quân đang chọn (target) thì chỉ tính những quân địch đánh được loài đó, vì quân địch không đánh được nó thì không nguy hiểm với nó.
   */
  threatMap(target?: Unit): Map<string, number> {
    const s = this.s, out = new Map<string, number>();
    for (const e of s.units) {
      if (e.side === s.side || !this.seen(e)) continue;
      if (target ? !canHit(e, target) : sp(e).cong <= 0) continue; // không có quân đang chọn thì bỏ quân không biết đánh (máy bay vận chuyển)
      for (const k of threatOf(s, e)) out.set(k, (out.get(k) ?? 0) + 1);
    }
    return out;
  }

  toggleThreat() {
    this.threatOn = !this.threatOn;
    try { localStorage.setItem(THREAT_KEY, this.threatOn ? '1' : '0'); } catch { /* không lưu được thì thôi */ }
    this.info = this.threatOn ? 'Vùng đỏ: chỗ địch đánh tới được ở lượt của chúng, càng đậm càng nhiều quân. Chọn quân thì chỉ tính địch đánh được quân đó.' : '';
    this.redraw();
  }

  // ---------- điều khiển ----------
  get enemyReach(): Map<string, number> | null {
    return this.mode.k === 'idle' && this.peek && this.seen(this.peek) ? reachable(this.s, this.peek) : null;
  }
  peek: Unit | null = null;

  setMode(m: Mode) { this.mode = m; if (m.k !== 'idle') { this.peek = null; this.tip = null; this.confirmEnd = false; } this.redraw(); } // làm việc khác thì bỏ lời nhắc kết thúc lượt, bàn tay tắt

  holdToken = 0; // đổi mỗi lần nhấn hay nhả tay, để hẹn giờ của lần giữ cũ tự bỏ
  holdShown = false; // bảng vừa hiện nhờ giữ: lần nhả tay đó không tính là chạm ô

  /** Nhấn xuống một ô: giữ đủ TIP_HOLD_MS mà không kéo thì hiện bảng thông tin của ô đó (D-142). */
  startHold(x: number, y: number) {
    this.holdShown = false;
    if (this.rulesCard) return; // bảng luật đang mở (D-168)
    const token = ++this.holdToken;
    window.setTimeout(() => {
      if (token !== this.holdToken || this.dragged || this.pinch || !this.input.activePointer.isDown) return;
      const k = this.mode.k;
      if (this.s.winner || this.slide || (k !== 'idle' && k !== 'select' && k !== 'action' && k !== 'target' && k !== 'drop')) return;
      this.showHoldTip(x, y);
    }, TIP_HOLD_MS);
  }

  /** Bảng thông tin của ô (x, y): quân đứng đó (nếu người chơi thấy), không thì nhà hoặc địa hình. Không đổi việc đang làm. */
  showHoldTip(x: number, y: number) {
    const s = this.s, found = unitAt(s, x, y), u = found && this.seen(found) ? found : undefined;
    const note = !u ? '' : u.side !== s.side ? '' : u.fresh ? 'Mới gọi, lượt sau mới đi được.' : u.done ? 'Đã hành động lượt này.' : '';
    this.tip = u ? this.unitTip(u, note) : this.tileTip(x, y);
    this.holdShown = true;
    this.redraw();
  }

  /** Tắt bảng thông tin ô (khi cuộn, thu phóng hoặc chạm chỗ khác). */
  dropTip() { if (this.tip) { this.tip = null; this.redraw(); } }

  onTile(x: number, y: number) {
    const s = this.s, m = this.mode;
    this.confirmEnd = false;
    this.confirmNewGame = false;
    if (s.winner || m.k === 'handoff' || m.k === 'buy' || m.k === 'menu' || m.k === 'skills' || m.k === 'ai') return;
    if (this.slide || performance.now() < this.swallowUntil) return;
    if (this.rulesCard) return; // bảng luật đang mở (D-168)
    if (this.tip && !this.tip.pass) { this.tip = null; return this.redraw(); } // đang mở bảng thông tin: chạm kế tiếp chỉ để tắt bảng, khỏi lỡ tay đi quân (D-142)
    const g = this.guide;
    if (g && !this.guideAllows(g, x, y)) return this.redraw(); // dắt tay (D-159): chạm chỗ khác thì không làm gì, bàn tay vẫn chỉ
    const found = unitAt(s, x, y), b = buildingAt(s, x, y);
    const u = found && this.seen(found) ? found : undefined; // quân địch nấp trong sương mù: coi như ô trống
    if (m.k === 'select') {
      this.tip = null; // bảng của quân đang chọn tắt khi chạm bất cứ đâu; chọn quân khác thì selectAt hiện bảng mới
      const sat = u && u.side !== s.side && !m.u.done ? attackTargets(s, m.u).find(t => t === u) : undefined; // xe jeep đang lùi thì không đánh nữa
      if (sat) { // chạm thẳng kẻ địch đứng sát: đánh từ chỗ đang đứng, không cần đi hay chọn việc trước (I-664)
        this.pendingUndo = clone(s); // để "Quay lại" và "Huỷ" vẫn chạy như khi đi rồi mới đánh
        this.info = this.forecastInfo(m.u, sat);
        return this.setMode({ k: 'target', u: m.u, targets: attackTargets(s, m.u), pick: sat });
      }
      const xa = u && u.side !== s.side ? m.soon.get(u.uid) : undefined;
      if (u && xa) { // chạm kẻ địch ở xa mà đánh được sau khi đi: quân tự đi tới ô sát đã chọn rồi hiện dự báo (I-666, D-119)
        const mover = m.u; // "Quay lại" rồi "Huỷ" đưa quân về chỗ cũ
        return this.movePlayer(mover, xa.x, xa.y, () => {
          const targets = attackTargets(s, mover);
          if (!targets.includes(u)) { this.info = `${sp(mover).name}: chọn việc làm tiếp.` + this.undoNote; return this.setMode({ k: 'action', u: mover }); }
          this.info = this.forecastInfo(mover, u);
          this.setMode({ k: 'target', u: mover, targets, pick: u });
        });
      }
      if (m.reach.has(key(x, y)) && (!u || u === m.u || canBoard(m.u, u))) { // ô có máy bay vận chuyển của mình: bộ binh lên máy bay (D-144)
        const mover = m.u;
        return this.movePlayer(mover, x, y, () => {
          this.info = `${sp(mover).name}: chọn việc làm tiếp.` + this.undoNote;
          this.setMode({ k: 'action', u: mover });
        });
      }
      this.info = '';
      return this.selectAt(u, b, x, y);
    }
    if (m.k === 'target') {
      if (u && m.targets.includes(u)) {
        if (m.pick === u) return this.doAttack(m.u, u);
        this.info = this.forecastInfo(m.u, u);
        return this.setMode({ ...m, pick: u });
      }
      return;
    }
    if (m.k === 'drop') {
      if (!m.tiles.some(p => p.x === x && p.y === y)) return;
      this.commit(() => dropCargo(s, m.u, x, y, m.i), true);
      if (!m.u.done && m.u.cargo) { this.info += '. Thả tiếp hoặc Chờ.'; this.setMode({ k: 'action', u: m.u }); } // còn quân và còn chỗ thả: thả tiếp trong lượt này (D-218)
      return;
    }
    if (m.k === 'skillPick') { // chọn đội cho kỹ năng (D-235)
      if (!u || !m.picks.includes(u)) return;
      if (m.id === 'hanh-quan') return this.doSkill(m.id, u);
      if (!m.first || m.first === u) {
        const first = m.first === u ? undefined : u;
        this.info = first ? `Đổi chỗ: chạm đội đứng sát ${sp(u).name} (viền tím) để đổi chỗ.` : 'Đổi chỗ: chạm đội thứ nhất (viền tím).';
        const mine = s.units.filter(o => o.side === s.side && this.seen(o));
        return this.setMode({ k: 'skillPick', id: m.id, picks: first ? mine.filter(o => canSwap(s, first, o)) : mine.filter(a => mine.some(o => canSwap(s, a, o))), first });
      }
      return this.doSkill(m.id, m.first, u);
    }
    if (m.k === 'action') return;
    this.selectAt(u, b, x, y);
  }

  selectAt(u: Unit | undefined, b: Building | undefined, x: number, y: number) {
    const s = this.s;
    const again = !!this.peek && this.peek.x === x && this.peek.y === y; // chạm lại đúng quân địch đang xem vùng đi thì tắt
    this.peek = null;
    this.tip = null;
    if (u && u.side === s.side && u.lui && !u.fresh) { // Đánh rồi lùi (D-235): xe jeep vừa đánh còn lùi được
      this.info = `Đánh rồi lùi: chạm ô xanh để lùi (tối đa ${u.lui} ô), chạm chỗ khác để đứng yên.`;
      this.mode = { k: 'select', u, reach: reachable(s, u), soon: new Map() };
      return this.redraw();
    }
    if (u && u.side === s.side && !u.done && !u.fresh) {
      const reach = reachable(s, u), soon = approachTiles(s, u, reach), now = attackTargets(s, u).length > 0;
      for (const id of [...soon.keys()]) { const e = s.units.find(o => o.uid === id); if (!e || !this.seen(e)) soon.delete(id); } // sương mù: chỉ nhắm quân đang thấy
      const hint = now && soon.size ? ' Đỏ: đánh ngay. Cam: tự đi tới đánh.' : now ? ' Chạm địch viền đỏ để đánh.' : soon.size ? ' Chạm địch viền cam: tự đi tới đánh.' : '';
      this.info = 'Chạm ô xanh để đi.' + hint;
      this.mode = { k: 'select', u, reach, soon };
      return this.redraw(); // chỉ số của quân: giữ ngón tay trên quân 1 giây (D-142)
    }
    if (u) {
      const note = u.side !== s.side ? 'Vùng đỏ là chỗ nó đi tới được.' : u.fresh ? 'Mới gọi, lượt sau mới đi được.' : 'Đã hành động lượt này.';
      this.info = `${sp(u).name}${u.side !== s.side ? ' của địch' : ''}: ${note} Giữ ngón tay trên quân 1 giây để xem chỉ số.`;
      this.mode = { k: 'idle' };
      this.peek = u.side !== s.side && !again ? u : null; // chạm lại đúng quân địch đó thì tắt vùng đỏ
      return this.redraw();
    }
    if (b && buildable(s, b).length) return this.setMode({ k: 'buy', b });
    this.info = '';
    this.setMode({ k: 'idle' }); // thông tin ô: giữ ngón tay 1 giây (D-142)
  }

  /** Nội dung bảng nhỏ của một ô không có quân: nhà (nếu có) hoặc địa hình. */
  tileTip(x: number, y: number): BattleScene['tip'] {
    const s = this.s, b = buildingAt(s, x, y);
    if (b) {
      const d = BUILDING[b.kind];
      const lines = [b.owner ? `Của ${SIDE_NAME[b.owner]}` : 'Chưa ai giữ', `Máu nhà ${b.hp}/${d.hp}`];
      if (isMainHouse(s, b)) lines.unshift('👑 Nhà chính: chiếm được nhà chính của địch là thắng ngay, mất nhà chính của mình là thua'); // D-248
      const cap = this.captureLine(b);
      if (cap) lines.push(cap);
      const more = b.owner === 'trong-nha' ? s.boost?.nha[b.kind] ?? 0 : 0; // phần cộng của ô nhà ở bảng sao (D-087)
      const gain = [d.food ? `+${(d.food + more).toLocaleString('vi-VN')} lương thực${more ? ` (đã cộng ${more})` : ''}` : '', d.fuel ? `+${d.fuel + (d.food ? 0 : more)} xăng` : ''].filter(Boolean).join(', ');
      if (gain) lines.push(`Mỗi lượt cho ${gain}`);
      lines.push(`Thủ +${d.thu} cho quân mặt đất đứng trên`, `Hồi ${d.heal} phần mười máu mỗi lượt cho quân của chủ nhà`, d.build ? 'Gọi được quân' : 'Không gọi được quân');
      return { x, y, title: `${d.icon} ${d.name}${isMainHouse(s, b) ? ' · Nhà chính' : ''}`, lines };
    }
    const t = TERRAIN[s.terrain[y][x]], c = t.cost;
    const step = (v: number | null) => (v === null ? '–' : String(v));
    return {
      x, y, title: this.terrainName(x, y),
      lines: [
        t.thu ? `Thủ +${t.thu} cho quân mặt đất đứng trên` : 'Không che chắn',
        `Bước tốn: chân ${step(c.Chân)}, bánh ${step(c.Bánh)}, xích ${step(c.Xích)}, bay ${step(c.Bay)}`,
        ...(t.loi?.includes('Chân') ? ['Bộ binh lội: bước xuống là dừng, mỗi lượt chỉ đi 1 ô'] : []), // lội nước (D-227)
        'Dấu – là không vào được. Quân bay không nhận Thủ từ ô.',
      ],
    };
  }

  drawTip() {
    const t = this.tip!;
    const { px, py, size } = this.screenXY(t.x, t.y);
    const w = 388, pad = 16;
    const title = this.add.text(0, 0, t.title, { ...txt(26, UI_INK_S, true), fontFamily: `${FONT}, ${EMOJI}` });
    const body = this.add.text(0, 0, t.lines.join('\n'), { ...txt(21, UI_SUB_S, true), wordWrap: { width: w - 2 * pad }, lineSpacing: 4 });
    const h = pad * 2 + title.height + 8 + body.height;
    let x: number, y: number;
    if (px + size + 8 + w <= BX + VW) { x = px + size + 8; y = py; }
    else if (px - w - 8 >= BX) { x = px - w - 8; y = py; }
    else {
      x = px + size / 2 - w / 2;
      y = py + size + 8 + h <= BY + VH ? py + size + 8 : py - h - 8;
    }
    x = Phaser.Math.Clamp(x, BX, BX + VW - w);
    y = Phaser.Math.Clamp(y, BY, BY + VH - h);
    const card = this.add.graphics();
    card.fillStyle(UI_INK, t.pass ? 0.85 : 0.96).fillRoundedRect(x, y + 4, w, h, 18);
    card.fillStyle(UI_INK, t.pass ? 0.9 : 1).fillRoundedRect(x, y, w, h, 18);
    card.fillStyle(UI_NOTE, t.pass ? 0.92 : 0.99).fillRoundedRect(x + 3, y + 3, w - 6, h - 6, 15);
    const bg = this.add.rectangle(x, y, w, h, 0x000000, 0).setOrigin(0);
    if (!t.pass) bg.setInteractive().on('pointerup', () => { if (!this.dragged) { this.tip = null; this.redraw(); } });
    title.setPosition(x + pad, y + pad);
    body.setPosition(x + pad, y + pad + title.height + 8);
    this.layer.add([card, bg, title, body]);
    this.tipRect = { x, y, w, h };
  }

  /** Nội dung bảng nhỏ của một quân: máu, số con, Công, Thủ ở ô đang đứng, bước, né, phản đòn, xuyên che chắn (I-667). note là dòng ghi chú thêm, có thể để trống. */
  unitTip(u: Unit, note: string): NonNullable<BattleScene['tip']> {
    const S = sp(u), b = buildingAt(this.s, u.x, u.y);
    const where = b ? BUILDING[b.kind].name : this.terrainName(u.x, u.y);
    const lines = [
      `Máu ${fmt(u.hp)}/${fmt(maxHp(S))} (${soCon(u)} con)`,
      `Công ${fmt(S.cong)} · Thủ ${thuOf(this.s, u, { ...u, sp: 'kien' })} (ở ${where})`,
      `Bước ${S.buoc} (${S.kieuDi}) · Né ${Math.round(u.ne)}%`,
    ];
    const ex = [S.phan > 0 ? `Phản đòn ${S.phan}%` : '', S.xuyen > 0 ? `Xuyên che chắn ${S.xuyen}` : ''].filter(Boolean).join(' · ');
    if (ex) lines.push(ex);
    if (u.cargo) lines.push(`Đang chở ${u.cargo.map(c => `${sp(c).name} (${fmt(c.hp)}/${fmt(maxHp(sp(c)))} máu)`).join(', ')}`);
    if (S.cho) lines.push(`Chở 3 bộ binh, 2 xe jeep hoặc 1 xe tăng (còn ${S.cho - choDung(u)}/${S.cho} chỗ): cho quân đi vào ô của nó`);
    const cap = b && b.capBy === u.uid ? this.captureLine(b) : '';
    if (cap) lines.push(cap); // quân đang đứng chiếm nhà (D-217)
    if (note) lines.push(note);
    return { x: u.x, y: u.y, title: `${S.icon} ${S.name} (${S.kind})${u.side === this.s.side ? '' : ' · địch'}`, lines };
  }

  /** Dòng tiến độ chiếm cho bảng thông tin (D-217): ai đang chiếm, đã chiếm bao nhiêu máu nhà, còn mấy lượt. */
  captureLine(b: Building) {
    const c = this.captureOf(b);
    if (!c) return '';
    const who = c.side === this.viewer ? 'Quân mình' : 'Địch';
    return `⚑ ${who} đang chiếm: đã được ${c.taken}/${c.full} máu (${Math.round(c.done * 100)}%), đứng thêm ${c.turns} lượt nữa là xong`;
  }

  /** Câu sau đòn đánh: ai đánh ai, ai né, ai bị hạ. Máu mất bao nhiêu thì xem thanh máu tụt trên quân (D-211). */
  attackNote(a: Unit, d: Unit, r: AttackResult) {
    const parts = r.ambush ? [`Phục kích! ${sp(d).name} ra đòn trước, rồi ${sp(a).name} mới đánh.`] : [`${sp(a).name} đánh ${sp(d).name}.`]; // D-235
    if (r.hit.dodged) parts.push(`${sp(d).name} né được.`);
    if (r.back?.dodged) parts.push(`${sp(a).name} né được đòn trả.`);
    for (const k of r.killed) parts.push(`${sp(k).name} bị hạ${k.cargo ? `, ${k.cargo.map(c => sp(c).name).join(', ')} trên đó mất theo` : ''}.`);
    return parts.join(' ');
  }

  /** Câu đi kèm dự báo một đòn đánh. Máu mất bao nhiêu thì xem thanh máu trên quân (D-210); câu chỉ báo hạ được và né. */
  forecastInfo(a: Unit, d: Unit) {
    const f = forecast(this.s, a, d);
    return `${sp(a).name} đánh ${sp(d).name}${f.kill ? ': hạ được' : ''}${d.ne > 0 ? ' (có thể né)' : ''}. Bấm "Đánh!" hoặc chạm lần nữa.`;
  }

  startTarget(u: Unit, targets: Unit[]) {
    this.info = targets.length === 1 ? '' : 'Chạm mục tiêu viền đỏ để xem dự báo.';
    if (targets.length === 1) { // một mục tiêu thì chọn sẵn và hiện dự báo luôn
      this.info = this.forecastInfo(u, targets[0]);
      return this.setMode({ k: 'target', u, targets, pick: targets[0] });
    }
    this.setMode({ k: 'target', u, targets, pick: null });
  }

  doAttack(a: Unit, d: Unit) {
    this.pendingUndo = null;
    this.undo = []; // đánh có né theo may rủi nên không hoàn tác được
    const watch = this.watchHit(a, d);
    const r = attack(this.s, a, d, this.guide ? () => 0.99 : undefined); // dắt tay: không ai né, 3 đòn chắc chắn hạ chuột như bàn tay hứa (D-159)
    if (r) {
      watch(r);
      this.info = this.attackNote(a, d, r);
    }
    this.saveGame();
    if (r && a.lui && this.s.units.includes(a) && !this.s.winner) { // Đánh rồi lùi (D-235): chọn sẵn xe jeep để lùi
      this.info += ` Đánh rồi lùi: chạm ô xanh để lùi (tối đa ${a.lui} ô), chạm chỗ khác để đứng yên.`;
      return this.setMode({ k: 'select', u: a, reach: reachable(this.s, a), soon: new Map() });
    }
    this.setMode({ k: 'idle' });
    this.maybeAutoEnd();
  }

  commit(fn: () => unknown, undoable: boolean) {
    if (undoable && this.pendingUndo) this.undo.push(this.pendingUndo);
    this.pendingUndo = null;
    fn();
    this.info = this.s.log[this.s.log.length - 1] ?? '';
    this.setMode({ k: 'idle' });
    this.saveGame();
    this.maybeAutoEnd();
  }

  cancelMove() {
    if (this.pendingUndo) this.s = this.pendingUndo;
    this.pendingUndo = null;
    this.info = '';
    this.setMode({ k: 'idle' });
  }

  doUndo() {
    if (this.pendingUndo) return this.cancelMove();
    this.confirmEnd = false;
    const prev = this.undo.pop();
    if (prev) { this.s = prev; this.info = 'Đã hoàn tác.'; }
    this.setMode({ k: 'idle' });
    this.saveGame();
  }

  doBuy(b: Building, id: string) {
    this.undo.push(clone(this.s));
    const u = buy(this.s, b, id);
    this.info = u ? `Đã gọi ${speciesById(id).name}. ${skillReady(this.s, 'hanh-quan') ? 'Bấm ✨ Hành quân gấp để nó đi ngay.' : 'Quân mới gọi lượt sau mới đi được.'}` : 'Không đủ lương thực hoặc xăng.'; // D-235
    this.setMode({ k: 'idle' });
    this.saveGame();
    this.maybeAutoEnd();
  }

  /** Phe đang đi (người chơi) hết việc (I-843): mọi quân đã hành động và không gọi được quân nào (hết lương thực, xăng hoặc nhà gọi quân đã có quân đứng). */
  noMoreMoves(): boolean {
    const s = this.s;
    if (s.winner || this.guide || this.mode.k !== 'idle' || this.pendingUndo || (this.aiSide && s.side === this.aiSide)) return false;
    if (this.idleUnits().length) return false;
    return !s.buildings.some(b => b.owner === s.side && BUILDING[b.kind].build && buildable(s, b).some(S => s.food[s.side] >= S.gia && s.fuel[s.side] >= S.xang)); // nhà nhỏ của Trạm tiền tiêu (D-235) không giữ lượt lại
  }

  /** Hết việc thì tự kết thúc lượt sau một chút (I-843). Trong lúc chờ mà người chơi hoàn tác, mở bảng gọi quân hay làm gì khác thì thôi. Dùng setTimeout vì vòng vẽ có thể đang nghỉ (D-115). */
  maybeAutoEnd() {
    if (BattleScene.autoEndMs < 0 || !this.noMoreMoves()) return;
    const token = ++this.autoEndToken, side = this.s.side, round = this.s.round;
    window.setTimeout(() => {
      if (token !== this.autoEndToken || this.s.side !== side || this.s.round !== round || !this.noMoreMoves()) return;
      this.wake();
      this.endTurn();
    }, BattleScene.autoEndMs);
  }

  endTurn() {
    if (this.mode.k === 'action') this.cancelMove();
    const idle = this.idleUnits().length;
    if (idle && !this.confirmEnd) {
      this.confirmEnd = true;
      this.nudgeAt = null;
      this.info = `Còn ${idle} đơn vị chưa hành động (chạm đây để xem). Bấm "Kết thúc lượt" lần nữa để chuyển lượt.`;
      return this.setMode({ k: 'idle' });
    }
    this.confirmEnd = false;
    this.undo = [];
    this.pendingUndo = null;
    this.hits = [];
    const logFrom = this.s.log.length;
    const before = new Set(this.s.units.map(u => u.uid));
    endTurn(this.s);
    this.info = (this.hintNote() + this.arrivalNote(logFrom)).trim();
    if (this.aiSide) { // chơi với máy: không cần màn chuyền máy; tới lượt máy thì máy chạy
      if (this.s.side !== this.aiSide) this.focusHome();
      this.setMode({ k: 'idle' });
      this.saveGame();
      const ended = other(this.s.side), go = () => this.playArrivals(before, () => this.maybeRunAi()); // quân mới tới đi vào trước rồi máy mới chơi (D-161)
      if (this.s.winner) return go();
      this.banner({ side: ended, title: 'HẾT LƯỢT', sub: `${SIDE_NAME[ended]} · vòng ${String(this.s.round).padStart(2, '0')}`, holdMs: 500 }, // dải chuyển lượt (I-863)
        () => this.banner({ side: this.aiSide!, title: 'LƯỢT CỦA ĐỊCH', sub: `${SIDE_NAME[this.aiSide!]} đang đi…`, holdMs: 900 }, go));
      return;
    }
    this.focusHome();
    this.saveGame();
    this.playArrivals(before, () => this.setMode({ k: 'handoff' }));
  }
  confirmEnd = false;

  confirmNew() {
    if (!this.confirmNewGame) { this.confirmNewGame = true; return this.redraw(); }
    this.newGame();
  }
  confirmNewGame = false;

  /** Về sảnh (D-191): lưu ván, ngắt lượt máy đang chạy dở; cảnh trận ngủ, vào lại thì enterFromLobby. */
  toLobby() {
    this.saveGame();
    this.aiToken++;
    this.aiResume = null;
    this.confirmNewGame = false;
    this.mode = { k: 'idle' };
    this.scene.sleep();
    this.scene.run('lobby');
  }

  /** Từ sảnh vào màn m: đọc lại cài đặt (có thể vừa đổi ở sảnh), rồi mở ván dở hoặc ván mới của màn đó. */
  enterFromLobby(m: MapDef) {
    this.readArtPrefs();
    this.aiSide = this.readAiSide();
    this.switchMap(m);
  }

  // ---------- thể lực (D-089, D-090) ----------
  /** Ván mới với máy có đủ thể lực không (hai người chung máy không tốn). */
  canPay(m: MapDef): boolean { return !this.aiSide || loadStamina(staminaMaxNow()) >= costOf(m); }

  /** Trả thể lực cho ván vừa dựng; ghi vào ván để thua hay bỏ thì trả lại đúng số. */
  payStamina(m: MapDef) {
    const c = this.aiSide ? costOf(m) : 0;
    if (c && spendStamina(c, staminaMaxNow())) this.s.theLuc = c;
  }

  /** Thua, hoà hoặc bỏ ván với máy: trả lại thể lực đã trả, trừ 1 điểm (D-090). Trả về số đã trả lại. */
  refundStamina(): number {
    const s = this.s;
    if (!s?.theLuc || s.traLai !== undefined) return 0;
    s.traLai = Math.max(0, s.theLuc - 1);
    if (s.traLai) addStamina(s.traLai, staminaMaxNow());
    return s.traLai;
  }

  /** Không đủ thể lực để mở ván mới: báo, ở lại chỗ cũ. */
  noStamina(m: MapDef) {
    const need = costOf(m), have = loadStamina(staminaMaxNow());
    const msg = `Không đủ thể lực: ván này cần ⚡${need}, đang có ⚡${have}. Thể lực hồi 1 điểm mỗi 6 phút.`;
    if (this.s.winner) this.winNote = msg; else this.info = msg;
    this.redraw();
  }

  newGame() {
    this.confirmNewGame = false;
    const m = BattleScene.startMap ?? DEFAULT_MAP;
    if (!this.s.winner) this.refundStamina(); // bỏ ván đang chơi: trả lại thể lực, trừ 1 (D-090)
    if (!this.canPay(m)) return this.noStamina(m);
    this.clearFx(); // bỏ dải sự kiện, cảnh thắng đang chạy (I-863)
    this.aiToken++; // ngắt lượt máy đang chạy dở
    this.s = newGame(BattleScene.startMap);
    this.winNote = '';
    this.payStamina(m);
    this.focusHome();
    this.undo = []; this.pendingUndo = null; this.info = this.openNote(false);
    this.rulesCard = !!this.brief; // D-168
    this.setMode(this.aiSide ? { k: 'idle' } : { k: 'handoff' });
    this.saveGame();
    this.maybeRunAi();
  }
}
