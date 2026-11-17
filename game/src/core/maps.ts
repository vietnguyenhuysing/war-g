// Bản đồ của core game: màn 4 vùng 1 "Tiếng gầm trong gara", bản Dễ (doc/vung-1.md, D-096, D-112).
// 8 cột x 11 hàng (I-149). Phe trong nhà ở dưới, phe ngoài vườn ở trên.
import { BUILDING, BuildingKind, Side, TerrainId } from './data';
import { State, spawn, startTurn } from './rules';

// . sàn   t thảm   g gầm (thùng các-tông)   # đồ đạc (kệ)   ~ nước
// Chữ hoa là nhà: L nhà lớn, T nhà to, N nhà nhỏ, X nguồn xăng (đứng trên sàn)
const MAN_4 = [
  '...L...T',
  '.N......',
  '..g..g..',
  '..#..#..',
  '..#..#..',
  '.X#tt#X.',
  '..#..#..',
  '..#..#..',
  '..g..g..',
  '......N.',
  '....L...',
];
// Chủ nhà lúc đầu: nhà ở nửa trên của địch, nửa dưới của mình; nguồn xăng trung lập
const OWNER: Record<string, Side | null> = {
  '3,0': 'ngoai-vuon', '7,0': 'ngoai-vuon', '1,1': 'ngoai-vuon',
  '6,9': 'trong-nha', '4,10': 'trong-nha',
};
const UNITS: [string, Side, number, number][] = [
  // Mình có sẵn: 1 đội kiến, 1 xe jeep chó, 2 xe tăng mèo (doc/vung-1.md màn 4)
  ['kien', 'trong-nha', 3, 9], ['cho', 'trong-nha', 5, 9], ['meo', 'trong-nha', 3, 8], ['meo', 'trong-nha', 4, 8],
  // Địch: 2 đội chuột, 2 xe jeep sóc, 1 xe tăng gấu mèo giữ nhà to
  ['chuot-cong', 'ngoai-vuon', 2, 1], ['chuot-cong', 'ngoai-vuon', 4, 1],
  ['soc', 'ngoai-vuon', 3, 2], ['soc', 'ngoai-vuon', 6, 2], ['gau-meo', 'ngoai-vuon', 7, 0],
];

const T: Record<string, TerrainId> = { '.': 'san', t: 'tham', g: 'gam', '#': 'dodac', '~': 'nuoc' };
const B: Record<string, BuildingKind> = { L: 'lon', T: 'to', N: 'nho', X: 'xang' };

export function newGame(): State {
  const s: State = {
    w: MAN_4[0].length, h: MAN_4.length, terrain: [], buildings: [], units: [],
    side: 'trong-nha', round: 1, food: { 'trong-nha': 0, 'ngoai-vuon': 0 }, fuel: { 'trong-nha': 0, 'ngoai-vuon': 0 },
    nextUid: 1, winner: null, log: [],
  };
  MAN_4.forEach((row, y) => {
    s.terrain[y] = [];
    [...row].forEach((ch, x) => {
      s.terrain[y][x] = T[ch] ?? 'san';
      const kind = B[ch];
      if (kind) s.buildings.push({ kind, x, y, owner: OWNER[`${x},${y}`] ?? null, hp: 0, capBy: null });
    });
  });
  for (const b of s.buildings) b.hp = BUILDING[b.kind].hp;
  for (const [id, side, x, y] of UNITS) spawn(s, id, side, x, y);
  startTurn(s); // lượt 1 nhận phần của lượt đó (D-073)
  return s;
}
