/**
 * Sa bàn thu nhỏ của màn ở sảnh (D-262), như màn chọn bản đồ của game gốc: cùng gạch phòng, nhà, quân và khung gỗ
 * với bàn trong trận, vẽ gọn để nhìn một cái biết bản đồ ra sao. Sương mù giấu quân địch như lúc vào trận.
 */
import { buildingAt, canSee, sightOf } from '../core/rules';
import type { newGame } from '../core/maps';
import { MapDef } from '../core/mapdef';
import { BOARD_UNITS, CHECKER, GRID_LINE, TERRAIN_ART, floorColor, houseFiles, houseKey, readHouseSet, roomOf, roomTiles } from './art';
import { COLOR, TERRAIN_COLOR } from './BattleScene';
import type { LobbyScene } from './LobbyScene';
import { tiltStrips } from './strips';
import { makeTilt } from './tilt';

const T = 64; // cỡ một ô trên mặt phẳng trước khi thu cho vừa chỗ
const FRAME = 22; // bề ngang khung gỗ
const RIM = 16; // độ dày khung nhìn thấy ở mép dưới

/** Nạp hình sa bàn nhỏ của màn m: gạch của phòng ở cỡ nhỏ (đỡ rỗ khi thu), nhà của bộ đang chọn, quân mini. */
export function queueMiniBoard(l: LobbyScene, m: MapDef, s: ReturnType<typeof newGame>) {
  const base = `${import.meta.env.BASE_URL}art/`;
  const svg = (key: string, file: string) => { if (!l.textures.exists(key)) l.load.svg(key, base + file, { width: T, height: T }); };
  const room = roomOf(m);
  if (room) {
    const files = new Set<string>(TERRAIN_ART);
    s.terrain.forEach((row, y) => row.forEach((_, x) => roomTiles(room, s.terrain, x, y).forEach(f => files.add(f))));
    for (const f of files) svg(`art-mini-${room}-${f}`, `${room}/${f}.svg`);
  }
  for (const h of houseFiles(readHouseSet())) {
    if (h.ext === 'svg') svg(h.key.replace('art-', 'art-mini-'), `${h.file}.svg`); // khoá riêng: cảnh trận nạp cùng hình ở cỡ lớn hơn
    else if (!l.textures.exists(h.key)) l.load.image(h.key, `${base}${h.file}.png`);
  }
  for (const u of [...s.units]) if (BOARD_UNITS.includes(u.sp)) svg(`art-mini-quan-${u.sp}`, `saban/${u.sp}.svg`);
}

/** Vẽ sa bàn nhỏ vừa trong khung box (giữa theo bề ngang); trả về chỗ nó chiếm. */
export function drawMiniBoard(l: LobbyScene, m: MapDef, s: ReturnType<typeof newGame>, box: { x: number; y: number; w: number; h: number }) {
  const mw = s.w * T, mh = s.h * T, room = roomOf(m);
  const persp = makeTilt(mw, mh, 0.5, 0.5); // nhìn chính giữa, như bản xem trước của game gốc
  const left = persp.proj(-FRAME, mh + FRAME).x, right = persp.proj(mw + FRAME, mh + FRAME).x;
  const up = persp.proj(0, -FRAME).y, down = persp.proj(0, mh + FRAME + RIM).y;
  const k = Math.min(box.w / (right - left), box.h / (down - up));
  const w = (right - left) * k, h = (down - up) * k;
  const ox = box.x + (box.w - w) / 2 - left * k, oy = box.y + (box.h - h) / 2 - up * k;
  const rect = { x: box.x + (box.w - w) / 2, y: box.y + (box.h - h) / 2, w, h };

  // bóng đổ dưới bàn, cho bàn nổi khỏi sàn sảnh
  l.layer.add(l.add.graphics().fillStyle(0x1a1008, 0.35).fillRoundedRect(rect.x + 8, rect.y + 16, rect.w, rect.h, 18));

  // Mặt đất phẳng: khung gỗ, gạch của phòng, đường kẻ theo ô chơi
  const ground = l.add.container(0, 0);
  const g = l.add.graphics();
  g.fillStyle(0x4a2f1b, 1).fillRoundedRect(-FRAME, -FRAME, mw + 2 * FRAME, mh + 2 * FRAME + RIM, 14);
  g.fillStyle(0xb67f47, 1).fillRoundedRect(-FRAME + 3, -FRAME + 3, mw + 2 * FRAME - 6, mh + 2 * FRAME - 6, 12);
  g.fillStyle(0x4a2f1b, 1).fillRect(-3, -3, mw + 6, mh + 6);
  ground.add(g);
  ground.add(l.add.rectangle(0, 0, mw, mh, l.artOn ? floorColor(room) : TERRAIN_COLOR.san).setOrigin(0));
  for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) {
    const t = s.terrain[y][x], px = x * T, py = y * T;
    if (l.artOn && t === 'san') continue; // sàn là mảng màu trơn, như bàn trong trận (D-263)
    const keys = room ? roomTiles(room, s.terrain, x, y).map(f => l.art(`mini-${room}-${f}`)).filter((v): v is string => !!v) : [];
    const one = keys.length ? null : l.art(t);
    if (one) keys.push(one);
    if (!keys.length) ground.add(l.add.rectangle(px, py, T, T, TERRAIN_COLOR[t]).setOrigin(0));
    for (const key of keys) ground.add(l.add.image(px, py, key).setOrigin(0).setDisplaySize(T, T));
  }
  if (readHouseSet() === '') for (const b of s.buildings) if (b.owner) ground.add(l.add.rectangle(b.x * T + 2, b.y * T + 2, T - 4, T - 4, COLOR[b.owner], 0.8).setOrigin(0).setStrokeStyle(4, COLOR[b.owner], 1)); // ô nhà tô màu chủ, như trong trận
  const grid = l.add.graphics().fillStyle(CHECKER.color, CHECKER.alpha);
  for (let y = 0; y < s.h; y++) for (let x = y % 2 ? 0 : 1; x < s.w; x += 2) grid.fillRect(x * T, y * T, T, T);
  grid.lineStyle(2, GRID_LINE.color, GRID_LINE.alpha);
  for (let x = 1; x < s.w; x++) grid.lineBetween(x * T, 0, x * T, mh);
  for (let y = 1; y < s.h; y++) grid.lineBetween(0, y * T, mw, y * T);
  ground.add(grid);
  const slab = l.add.container(ox, oy).setScale(k);
  l.layer.add(slab);
  tiltStrips(l, 'ban-nho', ground, mw, mh, FRAME + RIM, 4, persp, img => slab.add(img));

  // Nhà và quân đứng thẳng trên bàn, vẽ từ hàng xa tới hàng gần
  const set = readHouseSet();
  const sight = sightOf(s, 'trong-nha');
  const base = (x: number, y: number, side: 'trong-nha' | 'ngoai-vuon', size: number) => {
    if (side === 'trong-nha') slab.add(l.add.ellipse(x, y, size, size * 0.42, COLOR[side]).setStrokeStyle(3, 0xffffff));
    else slab.add(l.add.rectangle(x, y, size * 0.92, size * 0.38, COLOR[side]).setStrokeStyle(3, 0xffffff));
  };
  for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) {
    const b = buildingAt(s, x, y);
    const u = s.units.find(o => o.x === x && o.y === y && canSee(s, 'trong-nha', o, sight));
    if (!b && !u) continue;
    const c = persp.proj((x + 0.5) * T, (y + 0.5) * T), size = T * c.s, foot = c.y + size * 0.34;
    if (b) {
      const id = houseKey(set, b.kind, b.owner).slice(4), key = l.art('mini-' + id) ?? l.art(id);
      if (b.owner && (set !== '' || !key)) base(c.x, foot, b.owner, size * 1.1); // bộ lính ba phe tự mang màu chủ
      else if (!key) slab.add(l.add.rectangle(c.x, c.y, size * 0.7, size * 0.55, 0xf3ecd8).setStrokeStyle(3, 0x3e2e20));
      if (key) slab.add(l.add.image(c.x, foot + size * 0.12, key).setOrigin(0.5, 1).setDisplaySize(size * 1.3, size * 1.3).setAlpha(u ? 0.75 : 1));
    }
    if (u) {
      if (!b) base(c.x, foot, u.side, size * 0.9);
      const key = l.art(`mini-quan-${u.sp}`) ?? l.art(u.sp);
      if (key) slab.add(l.add.image(c.x, c.y - size * 0.18, key).setDisplaySize(size * 1.45, size * 1.45));
      else slab.add(l.add.circle(c.x, c.y, size * 0.3, COLOR[u.side]).setStrokeStyle(3, 0xffffff));
    }
  }
  return rect;
}
