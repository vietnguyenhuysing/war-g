// Bản đồ của core game: màn 4 vùng 1 "Tiếng gầm trong gara", bản Dễ (doc/vung-1.md, D-096, D-112).
// 12 cột x 16 hàng, lớn hơn màn hình: kéo để cuộn (D-113). Phe trong nhà ở dưới, phe ngoài vườn ở trên.
// Bản đồ đối xứng xoay quanh tâm, trừ nhà to ở góc địch (màn 4 cho địch giữ nhà to).
import { BUILDING, BuildingKind, Side, TerrainId } from './data';
import { State, spawn, startTurn } from './rules';

// . sàn   t thảm   g gầm (thùng các-tông)   # đồ đạc (kệ)   ~ nước
// Chữ hoa là nhà: L nhà lớn, T nhà to, N nhà nhỏ, X nguồn xăng (đứng trên sàn)
const MAN_4 = [
  '..........T.',
  '.....L......',
  '..N.........',
  '..........g.',
  '.g.#....#...',
  '...#....#...',
  '...#..g.#...',
  '..X..tt.....',
  '.....tt..X..',
  '...#.g..#...',
  '...#....#...',
  '...#....#.g.',
  '.g..........',
  '.........N..',
  '......L.....',
  '............',
];
// Chủ nhà lúc đầu; nguồn xăng trung lập, cách đều hai phe (D-096)
const OWNER: Record<string, Side | null> = {
  '5,1': 'ngoai-vuon', '10,0': 'ngoai-vuon', '2,2': 'ngoai-vuon',
  '9,13': 'trong-nha', '6,14': 'trong-nha',
};
const UNITS: [string, Side, number, number][] = [
  // Mình có sẵn: 1 đội kiến, 1 xe jeep chó, 2 xe tăng mèo (doc/vung-1.md màn 4)
  ['kien', 'trong-nha', 6, 13], ['cho', 'trong-nha', 8, 13], ['meo', 'trong-nha', 5, 13], ['meo', 'trong-nha', 7, 13],
  // Địch: 2 đội chuột, 2 xe jeep sóc, 1 xe tăng gấu mèo giữ nhà to
  ['chuot-cong', 'ngoai-vuon', 4, 2], ['chuot-cong', 'ngoai-vuon', 6, 2],
  ['soc', 'ngoai-vuon', 5, 3], ['soc', 'ngoai-vuon', 7, 3], ['gau-meo', 'ngoai-vuon', 10, 0],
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
    if (row.length !== MAN_4[0].length) throw new Error(`Hàng ${y} của bản đồ dài ${row.length}`);
    s.terrain[y] = [];
    [...row].forEach((ch, x) => {
      s.terrain[y][x] = T[ch] ?? 'san';
      const kind = B[ch];
      if (kind) s.buildings.push({ kind, x, y, owner: OWNER[`${x},${y}`] ?? null, hp: BUILDING[kind].hp, capBy: null });
    });
  });
  for (const [id, side, x, y] of UNITS) spawn(s, id, side, x, y);
  startTurn(s); // lượt 1 nhận phần của lượt đó (D-073)
  return s;
}
