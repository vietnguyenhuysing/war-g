import { describe, expect, it } from 'vitest';
import { BUILDING } from '../src/core/data';
import { newGame } from '../src/core/maps';
import { testGame } from './ban-do-bai-thu';
import { approachTiles, attack, buildingAt, buy, capture, checkWin, endTurn, forecast, moveCost, moveUnit, pathTo, reachable, sightOf, canSee, sp, soCon, spawn, State, threatOf, unitAt } from '../src/core/rules';

const noDodge = () => 0.999;
const blank = (): State => {
  const s = testGame();
  s.fog = false; // bài thử luật thường: chắc chắn không có sương mù
  s.units = [];
  return s;
};

describe('sát thương (chi-so-dot-dau.md phần 4)', () => {
  it('kiến bắn chuột trên sàn, chuột phản đòn; đòn kiến thứ hai hạ chuột (D-151)', () => {
    const s = blank();
    const k = spawn(s, 'kien', 'trong-nha', 0, 3);
    const c = spawn(s, 'chuot-cong', 'ngoai-vuon', 0, 4);
    attack(s, k, c, noDodge);
    // kiến Công 6 (D-151), chuột 20 x 15 máu, Công 10, Thủ 14 (D-150): 30 x 6 x 100% x (100 - 14)% = 155; chuột còn 145 (10 con); trả 10 x 10 x 100% x 90% = 90
    expect(c.hp).toBe(145);
    expect(soCon(c)).toBe(10);
    expect(k.hp).toBe(300 - 90);
    const k2 = spawn(s, 'kien', 'trong-nha', 1, 4);
    attack(s, k2, c, noDodge);
    expect(c.hp, '2 đội kiến đủ quân hạ 1 đội chuột trong 1 lượt').toBe(0);
  });
  it('mèo bắn sóc mất 80% máu (khắc chế 120%, sóc Thủ 10, D-153)', () => {
    const s = blank();
    const m = spawn(s, 'meo', 'trong-nha', 0, 3);
    const so = spawn(s, 'soc', 'ngoai-vuon', 0, 4);
    const f = forecast(s, m, so);
    expect(f.dmg).toBe(216);
    expect(f.pct).toBe(80);
  });
  it('xe tăng xuyên che chắn nhà', () => {
    const s = blank();
    const m = spawn(s, 'meo', 'trong-nha', 2, 3);
    const c = spawn(s, 'chuot-cong', 'ngoai-vuon', 2, 2); // đứng trên nhà nhỏ (Thủ +10)
    expect(forecast(s, m, c).dmg).toBe(Math.round(4 * 50 * 0.8 * 0.86)); // nhà +10 bị xuyên hết, còn Thủ gốc 14 (D-149)
  });
  it('né được thì giảm sát thương, rồi về tỷ lệ gốc', () => {
    const s = blank();
    const k = spawn(s, 'kien', 'trong-nha', 0, 3);
    const so = spawn(s, 'soc', 'ngoai-vuon', 0, 4);
    attack(s, k, so, () => 0); // luôn né
    expect(so.ne).toBe(15);
  });
});

describe('di chuyển', () => {
  it('xe bánh không vào đồ đạc, bộ binh leo được', () => {
    const s = testGame();
    s.fog = false;
    const cho = unitAt(s, 8, 13)!;
    const kien = unitAt(s, 6, 13)!;
    expect(reachable(s, cho).has('8,11')).toBe(false); // kệ
    expect(reachable(s, kien).has('8,11')).toBe(false); // 2 sàn + 2 đồ đạc > 3 bước
    expect(reachable(s, kien).has('6,10')).toBe(true);
  });

  it('quân bay bay qua dải gầm bàn tới bờ bên kia nhưng không đáp xuống gầm; xe vẫn bị chặn (D-164)', () => {
    const s = blank();
    s.buildings = [];
    for (let x = 0; x < s.w; x++) s.terrain[6][x] = 'gam'; // cả một hàng gầm bàn chắn ngang
    const vet = spawn(s, 'vet', 'trong-nha', 3, 8); // vẹt đi 4 bước
    const r = reachable(s, vet);
    expect(r.has('3,6'), 'không đáp xuống gầm').toBe(false);
    expect(r.has('3,5'), 'bay qua tới bên kia (2 bước qua gầm, thêm 1)').toBe(true);
    expect(r.get('3,5')).toBe(3);
    const p = pathTo(s, vet, 3, 5)!;
    expect(p.map(q => `${q.x},${q.y}`)).toEqual(['3,8', '3,7', '3,6', '3,5']); // đường bay đi ngang qua ô gầm
    expect(moveUnit(s, vet, 3, 6)).toBe(false);
    expect(moveUnit(s, vet, 3, 5)).toBe(true);
    const cho = spawn(s, 'cho', 'trong-nha', 5, 8);
    expect([...reachable(s, cho).keys()].some(k => Number(k.split(',')[1]) < 6), 'xe không qua gầm').toBe(false);
  });

  it('bộ binh lội sông mỗi lượt 1 ô: bước xuống nước là dừng, đang dưới nước thì chỉ đi 1 ô (D-227)', () => {
    const s = blank();
    s.buildings = [];
    for (let x = 0; x < s.w; x++) { s.terrain[5][x] = 'nuoc'; s.terrain[6][x] = 'nuoc'; } // sông rộng 2 hàng
    const kien = spawn(s, 'kien', 'trong-nha', 3, 8); // kiến đi 4 bước: 1 sàn + 2 nước
    const r = reachable(s, kien);
    expect(r.has('3,6'), 'xuống nước ở hàng sát bờ').toBe(true);
    expect(r.has('3,5'), 'không đi tiếp trong nước').toBe(false);
    expect(r.has('2,6') && r.has('4,6'), 'đi trên bờ rồi mới xuống nước cũng được').toBe(true);
    expect([...r.keys()].some(k => Number(k.split(',')[1]) < 6), 'không sang được bờ bên kia trong 1 lượt').toBe(false);
    expect(moveUnit(s, kien, 3, 6)).toBe(true);
    kien.done = false;
    const r2 = reachable(s, kien);
    expect([...r2.keys()].sort(), 'dưới nước: chỉ 1 ô quanh mình').toEqual(['2,6', '3,5', '3,6', '3,7', '4,6']);
    expect(moveUnit(s, kien, 3, 5)).toBe(true);
    kien.done = false;
    expect(reachable(s, kien).has('3,4'), 'bước lên bờ 1 ô').toBe(true);
    expect(reachable(s, kien).has('3,3'), 'không đi thêm sau khi lên bờ').toBe(false);
    const vet = spawn(s, 'vet', 'trong-nha', 6, 8);
    expect(reachable(s, vet).has('6,4'), 'quân bay qua nước bình thường').toBe(true);
  });
});

describe('chiếm nhà, gọi quân, lượt', () => {
  it('kiến chiếm nhà nhỏ trong 2 lượt; rời ô thì máu nhà đầy lại', () => {
    const s = blank();
    const k = spawn(s, 'kien', 'trong-nha', 2, 2);
    capture(s, k);
    expect(buildingAt(s, 2, 2)!.hp).toBe(BUILDING.nho.hp - 30); // kiến 30 con trừ 30
    endTurn(s); endTurn(s);
    capture(s, k);
    expect(buildingAt(s, 2, 2)!.owner).toBe('trong-nha');
  });
  it('rời ô đang chiếm thì nhà đầy máu lại', () => {
    const s = blank();
    const k = spawn(s, 'kien', 'trong-nha', 2, 2);
    capture(s, k);
    endTurn(s); endTurn(s);
    moveUnit(s, k, 2, 3);
    expect(buildingAt(s, 2, 2)!.hp).toBe(BUILDING.nho.hp);
  });
  it('chiếm nốt nhà cuối cùng thì thắng', () => {
    const s = blank();
    for (const b of s.buildings) b.owner = 'trong-nha';
    const last = buildingAt(s, 2, 2)!;
    last.owner = 'ngoai-vuon';
    last.hp = 10;
    const k = spawn(s, 'kien', 'trong-nha', 2, 2);
    capture(s, k);
    expect(s.winner).toBe('trong-nha');
  });
  it('đứng trên nhà mình thì đầu lượt hồi 2 phần mười máu, tốn 10% giá mỗi phần mười', () => {
    const s = blank();
    const k = spawn(s, 'kien', 'trong-nha', 9, 13);
    k.hp = 100;
    endTurn(s);
    const food = s.food['trong-nha'];
    endTurn(s);
    expect(k.hp).toBe(160);
    expect(s.food['trong-nha']).toBe(food + 4000 - 200);
  });
  it('lượt 1 nhận lương thực từ nhà; quân mới gọi phải chờ lượt sau', () => {
    const s = testGame();
    s.fog = false;
    expect(s.food['trong-nha']).toBe(4000); // nhà lớn 3.000 + nhà nhỏ 1.000
    expect(s.fuel['trong-nha']).toBe(10);
    const u = buy(s, buildingAt(s, 6, 14)!, 'kien')!;
    expect(u).toBeTruthy();
    expect(moveUnit(s, u, 6, 15)).toBe(false);
  });
});

describe('ô sát để đánh sau khi đi (I-666)', () => {
  it('địch ở xa mà đánh được: chọn ô sát nó trong tầm đi, ít bước nhất khi bị trả ngang nhau', () => {
    const s = blank();
    const meo = spawn(s, 'meo', 'trong-nha', 5, 13);
    const soc = spawn(s, 'soc', 'ngoai-vuon', 5, 10);
    const a = approachTiles(s, meo, reachable(s, meo)).get(soc.uid)!;
    expect(a).toBeTruthy();
    expect(Math.abs(a.x - 5) + Math.abs(a.y - 10), 'ô phải sát địch').toBe(1);
    expect([a.x, a.y]).toEqual([5, 11]); // 2 bước, các ô sát khác tốn nhiều hơn
    expect([meo.x, meo.y], 'hàm không làm quân dịch chỗ').toEqual([5, 13]);
  });

  it('địch đã đứng sát thì không có trong kết quả', () => {
    const s = blank();
    const meo = spawn(s, 'meo', 'trong-nha', 5, 13);
    const soc = spawn(s, 'soc', 'ngoai-vuon', 5, 12);
    expect(approachTiles(s, meo, reachable(s, meo)).has(soc.uid)).toBe(false);
  });

  it('địch không đánh được (xe tăng không bắn quân bay) thì không có trong kết quả', () => {
    const s = blank();
    const meo = spawn(s, 'meo', 'trong-nha', 5, 13);
    const vet = spawn(s, 'chim-se', 'ngoai-vuon', 5, 10);
    expect(approachTiles(s, meo, reachable(s, meo)).has(vet.uid)).toBe(false);
  });

  it('ô sát ở ngoài tầm đi thì bỏ; không ô nào tới được thì không có kết quả', () => {
    const s = blank();
    const kien = spawn(s, 'kien', 'trong-nha', 5, 13); // 3 bước
    const soc = spawn(s, 'soc', 'ngoai-vuon', 5, 4); // rất xa
    expect(approachTiles(s, kien, reachable(s, kien)).has(soc.uid)).toBe(false);
  });

  it('chọn ô bị đánh trả ít nhất, không chỉ ô gần nhất', () => {
    const s = blank();
    const meo = spawn(s, 'meo', 'trong-nha', 5, 13);
    const soc = spawn(s, 'soc', 'ngoai-vuon', 5, 10);
    s.terrain[10][4] = 'tham'; // thảm cho Thủ +10: đứng đó bị trả ít hơn
    const reach = reachable(s, meo);
    const a = approachTiles(s, meo, reach).get(soc.uid)!;
    let min = Infinity;
    for (const [x, y] of [[4, 10], [6, 10], [5, 9], [5, 11]]) {
      if (reach.get(x + ',' + y) === undefined) continue;
      meo.x = x; meo.y = y;
      min = Math.min(min, forecast(s, meo, soc).back);
    }
    meo.x = 5; meo.y = 13;
    expect(a.back, 'ô được chọn có đòn đánh trả thấp nhất trong các ô tới được').toBe(min);
  });
});

describe('đường đi từng ô (I-668)', () => {
  it('đường bắt đầu ở chỗ đứng, kết thúc ở đích, mỗi bước sang một ô kề, tổng bước đúng bảng bước đi', () => {
    const s = blank();
    const meo = spawn(s, 'meo', 'trong-nha', 5, 13);
    const reach = reachable(s, meo);
    const p = pathTo(s, meo, 5, 10)!;
    expect(p[0]).toEqual({ x: 5, y: 13 });
    expect(p[p.length - 1]).toEqual({ x: 5, y: 10 });
    let cost = 0;
    for (let i = 1; i < p.length; i++) {
      expect(Math.abs(p[i].x - p[i - 1].x) + Math.abs(p[i].y - p[i - 1].y)).toBe(1);
      cost += moveCost(s, sp(meo).kieuDi, p[i].x, p[i].y)!;
    }
    expect(cost).toBe(reach.get('5,10'));
  });
  it('đứng yên thì đường chỉ có một ô', () => {
    const s = blank();
    const meo = spawn(s, 'meo', 'trong-nha', 5, 13);
    expect(pathTo(s, meo, 5, 13)).toEqual([{ x: 5, y: 13 }]);
  });
  it('ô ngoài tầm đi thì không có đường', () => {
    const s = blank();
    const kien = spawn(s, 'kien', 'trong-nha', 5, 13);
    expect(pathTo(s, kien, 5, 4)).toBeNull();
  });
  it('đi vòng qua kẻ địch đứng chắn, không đi xuyên', () => {
    const s = blank();
    const meo = spawn(s, 'meo', 'trong-nha', 5, 13);
    spawn(s, 'soc', 'ngoai-vuon', 5, 12);
    const p = pathTo(s, meo, 5, 11)!;
    expect(p).not.toBeNull();
    expect(p.some(t => t.x === 5 && t.y === 12)).toBe(false);
  });
  it('đi xuyên quân mình được', () => {
    const s = blank();
    const meo = spawn(s, 'meo', 'trong-nha', 5, 13);
    spawn(s, 'kien', 'trong-nha', 5, 12);
    const p = pathTo(s, meo, 5, 11)!;
    expect(p.length).toBe(3);
  });
});

describe('vùng đánh tới được của một quân (I-660)', () => {
  const flat = (): State => {
    const s = blank();
    s.buildings = [];
    s.terrain = s.terrain.map(r => r.map(() => 'san' as const));
    return s;
  };
  it('là các ô kề với mọi ô quân đó đi tới được: đánh tới cách (bước + 1) ô, không xa hơn', () => {
    const s = flat();
    const kien = spawn(s, 'kien', 'ngoai-vuon', 5, 9);
    const r = sp(kien).buoc + 1; // kiến bước 4 (I-835): đánh tới cách 5 ô
    const t = threatOf(s, kien);
    expect(t.has(`5,${9 - r}`), `cách ${r} ô`).toBe(true);
    expect(t.has(`${5 + r},9`), `cách ${r} ô theo chiều ngang`).toBe(true);
    expect(t.has(`5,${8 - r}`), `cách ${r + 1} ô thì không`).toBe(false);
    expect(t.has(`${5 + 2},${9 - (r - 2)}`), `cách ${r} ô theo đường chéo`).toBe(true);
    expect(t.has(`${5 + 3},${9 - (r - 2)}`), `cách ${r + 1} ô theo đường chéo thì không`).toBe(false);
  });
  it('bị chặn kín thì chỉ đánh được các ô sát mình', () => {
    const s = flat();
    const kien = spawn(s, 'kien', 'ngoai-vuon', 0, 0);
    spawn(s, 'kien', 'trong-nha', 1, 0);
    spawn(s, 'kien', 'trong-nha', 0, 1);
    expect([...threatOf(s, kien)].sort()).toEqual(['0,1', '1,0']);
  });
});

describe('sương mù (I-669 đến I-671)', () => {
  const foggy = (): State => {
    const s = blank();
    s.buildings = [];
    s.terrain = s.terrain.map(r => r.map(() => 'san' as const));
    s.fog = true;
    return s;
  };
  it('không có sương mù thì thấy hết', () => {
    const s = blank();
    const k = spawn(s, 'kien', 'trong-nha', 5, 13);
    const soc = spawn(s, 'soc', 'ngoai-vuon', 5, 2);
    expect(sightOf(s, 'trong-nha')).toBeNull();
    expect(canSee(s, 'trong-nha', soc)).toBe(true);
    expect(k).toBeTruthy();
  });
  it('kiến nhìn 2 ô: thấy địch cách 2 ô, không thấy địch cách 3 ô; quân mình luôn thấy', () => {
    const s = foggy();
    spawn(s, 'kien', 'trong-nha', 5, 10);
    const gan = spawn(s, 'chuot-cong', 'ngoai-vuon', 6, 9); // cách 2
    const xa = spawn(s, 'chuot-cong', 'ngoai-vuon', 5, 7); // cách 3
    const ban = spawn(s, 'kien', 'trong-nha', 0, 0);
    expect(canSee(s, 'trong-nha', gan)).toBe(true);
    expect(canSee(s, 'trong-nha', xa)).toBe(false);
    expect(canSee(s, 'trong-nha', ban)).toBe(true);
  });
  it('đứng trên đồ đạc nhìn xa thêm 1 ô (quân mặt đất)', () => {
    const s = foggy();
    s.terrain[10][5] = 'dodac';
    spawn(s, 'kien', 'trong-nha', 5, 10);
    const xa = spawn(s, 'chuot-cong', 'ngoai-vuon', 5, 7); // cách 3
    expect(canSee(s, 'trong-nha', xa)).toBe(true);
  });
  it('nhà của mình sáng chính nó và ô sát nó', () => {
    const s = foggy();
    s.buildings.push({ x: 3, y: 3, kind: 'nho', owner: 'trong-nha', hp: 45, capBy: null } as any);
    const sight = sightOf(s, 'trong-nha')!;
    expect(sight.has('3,3')).toBe(true);
    expect(sight.has('3,4')).toBe(true);
    expect(sight.has('3,5')).toBe(false);
  });
  it('quân địch nấp dưới gầm chỉ hiện khi có quân mình đứng sát', () => {
    const s = foggy();
    s.terrain[8][5] = 'gam';
    const k = spawn(s, 'kien', 'trong-nha', 5, 10); // cách 2: trong tầm nhìn
    const nap = spawn(s, 'chuot-cong', 'ngoai-vuon', 5, 8);
    expect(canSee(s, 'trong-nha', nap), 'trong tầm nhìn nhưng đang nấp').toBe(false);
    k.y = 9;
    expect(canSee(s, 'trong-nha', nap), 'đứng sát thì thấy').toBe(true);
  });
  it('quân địch ẩn không chặn bảng đi; đi vào thì bị chặn ở ô trước nó và hết lượt', () => {
    const s = foggy();
    const k = spawn(s, 'kien', 'trong-nha', 5, 13);
    spawn(s, 'chuot-cong', 'ngoai-vuon', 5, 10); // cách 3, kiến không thấy
    expect(reachable(s, k).has('5,10'), 'ô có địch ẩn vẫn hiện là đi tới được').toBe(true);
    expect(moveUnit(s, k, 5, 10)).toBe(true);
    expect([k.x, k.y], 'dừng ở ô ngay trước quân địch').toEqual([5, 11]);
    expect(k.done, 'bị chặn thì hết lượt').toBe(true);
    expect(s.log[s.log.length - 1]).toContain('bị chặn');
  });
  it('quân địch đã thấy thì vẫn chặn đường như thường', () => {
    const s = foggy();
    const k = spawn(s, 'kien', 'trong-nha', 5, 13);
    spawn(s, 'chuot-cong', 'ngoai-vuon', 5, 11); // cách 2, thấy
    expect(reachable(s, k).has('5,11')).toBe(false);
  });
});

describe('màn nào có sương mù (D-125)', () => {
  it('mặc định không có; file bản đồ bật thì có', async () => {
    const { fogDefault, fogOf } = await import('../src/core/mapdef');
    expect(fogDefault({ region: 1, stage: 4 })).toBe(false);
    expect(newGame().fog, 'màn 4 vùng 1 chưa bật').toBe(false);
    const m = { ...(await import('../src/core/maps')).DEFAULT_MAP, fog: true };
    expect(fogOf(m), 'file ghi bật thì bật').toBe(true);
  });
});

describe('hết đường gỡ là thua (D-182, thay D-018)', () => {
  const base = () => {
    const s = testGame(); s.units = []; s.reserve = [];
    s.buildings = [
      { kind: 'lon', x: 6, y: 14, owner: 'trong-nha', hp: 90, capBy: null },
      { kind: 'to', x: 2, y: 2, owner: null, hp: 60, capBy: null }, // nhà trống còn lại
      { kind: 'nho', x: 8, y: 2, owner: 'ngoai-vuon', hp: 45, capBy: null }, // nhà nhỏ không gọi quân được
    ];
    spawn(s, 'kien', 'trong-nha', 3, 3);
    return s;
  };
  it('địch hết quân, không còn nhà gọi quân thì mình thắng dù còn nhà trống', () => {
    const s = base(); checkWin(s);
    expect(s.winner).toBe('trong-nha');
  });
  it('địch còn nhà gọi quân, hoặc còn quân chờ vào trận, thì chưa thắng', () => {
    const a = base(); a.buildings[2].kind = 'to'; checkWin(a);
    expect(a.winner).toBeNull();
    const b = base(); b.reserve = [{ sp: 'chuot-cong', side: 'ngoai-vuon', x: 0, y: 0, from: 9 }]; checkWin(b);
    expect(b.winner).toBeNull();
  });
  it('hạ con quân cuối cùng của địch là thắng ngay', () => {
    const s = base();
    const e = spawn(s, 'chuot-cong', 'ngoai-vuon', 3, 4); e.hp = 1;
    const k = s.units.find(u => u.side === 'trong-nha')!;
    attack(s, k, e, () => 0.99);
    expect(s.winner).toBe('trong-nha');
  });
  it('mình hết quân, hết nhà gọi quân thì thua', () => {
    const s = base(); s.units = []; s.buildings[0].owner = 'ngoai-vuon'; s.buildings[2].kind = 'to';
    spawn(s, 'chuot-cong', 'ngoai-vuon', 1, 1);
    checkWin(s);
    expect(s.winner).toBe('ngoai-vuon');
  });
});
