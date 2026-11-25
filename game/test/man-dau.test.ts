// Bài thử cho màn 1, 2, 3 vùng 1 (D-134) và quân vào trận muộn (D-135).
import { describe, expect, it } from 'vitest';
import { BUILDING, TERRAIN, speciesById } from '../src/core/data';
import { STAGES, lastStage, newGame, nextStage } from '../src/core/maps';
import { hintOf } from '../src/core/mapdef';
import { arrive, attack, buildingAt, endTurn, spawn, sp, unitAt } from '../src/core/rules';
import { runAiTurn, seeded } from '../src/core/ai';

const [man1, man2, man3, man4] = STAGES;
const noDodge = () => 0.99; // không ai né

describe('danh sách màn', () => {
  it('đủ 10 màn vùng 1 theo thứ tự; chưa chọn bao giờ thì vào màn 1; sau màn 10 hết', () => {
    expect(STAGES.map(m => m.stage)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(STAGES.every(m => m.region === 1)).toBe(true);
    expect(lastStage().id).toBe('vung-1-man-1'); // chạy bằng node: không có localStorage
    expect(nextStage(man3)?.id).toBe(man4.id);
    expect(nextStage(STAGES[9])).toBeNull();
  });

  it('mọi quân đứng được trên ô đặt, không loài nào ra sớm hơn màn của nó, không hai thứ chồng nhau', () => {
    for (const m of STAGES) {
      for (const u of m.units) {
        const S = speciesById(u.sp);
        const onB = m.buildings.some(b => b.x === u.x && b.y === u.y);
        const t = { '.': 'san', t: 'tham', g: 'gam', '#': 'dodac', '~': 'nuoc' }[m.terrain[u.y][u.x]] as keyof typeof TERRAIN;
        expect(onB || TERRAIN[t].cost[S.kieuDi] !== null, `${m.id}: ${S.name} ở (${u.x},${u.y})`).toBe(true);
        expect(S.coTuMan, `${m.id}: ${S.name}`).toBeLessThanOrEqual(m.stage!);
      }
      const cells = [...m.units, ...m.buildings].map(o => `${o.x},${o.y}`);
      expect(new Set(m.units.map(u => `${u.x},${u.y}`)).size, m.id).toBe(m.units.length);
      expect(new Set(m.buildings.map(b => `${b.x},${b.y}`)).size, m.id).toBe(m.buildings.length);
      expect(cells.length).toBeGreaterThan(0);
      expect(m.terrain.length).toBe(m.h);
      expect(m.terrain.every(r => r.length === m.w), m.id).toBe(true);
    }
  });
});

describe('màn 1: Bát cơm trống trơn (D-065)', () => {
  it('3 đội kiến, 1 đội chuột đứng yên trong nhà nhỏ; chỉ có nhà nhỏ (số nhà theo bản đồ, D-140); không ai gọi quân', () => {
    const s = newGame(man1);
    expect(s.units.filter(u => u.sp === 'kien' && u.side === 'trong-nha')).toHaveLength(3);
    const ch = s.units.filter(u => u.sp === 'chuot-cong');
    expect(ch).toHaveLength(1);
    expect(ch[0].ai).toBe('dung-yen');
    expect(buildingAt(s, ch[0].x, ch[0].y)?.owner).toBe('ngoai-vuon');
    expect(s.buildings.length).toBeGreaterThan(0);
    expect(s.buildings.every(b => b.kind === 'nho')).toBe(true);
    expect(s.buildings.some(b => BUILDING[b.kind].build)).toBe(false);
    expect(s.aiBuy).toBe(false);
  });

  it('3 kiến bu quanh chuột cùng đánh trong một lượt thì hạ được, không mất đội nào', () => {
    const s = newGame(man1);
    const ch = s.units.find(u => u.sp === 'chuot-cong')!;
    const ks = s.units.filter(u => u.sp === 'kien');
    [[ch.x - 1, ch.y], [ch.x + 1, ch.y], [ch.x, ch.y + 1]].forEach(([x, y], i) => { ks[i].x = x; ks[i].y = y; });
    for (const k of ks) if (ch.hp > 0) attack(s, k, ch, noDodge);
    expect(ch.hp).toBe(0);
    expect(s.units.filter(u => u.sp === 'kien')).toHaveLength(3);
  });

  it('chuột đứng yên: tới lượt máy không rời nhà, kiến ở xa thì không bị đánh', () => {
    const s = newGame(man1);
    const ch = s.units.find(u => u.sp === 'chuot-cong')!;
    const [x, y] = [ch.x, ch.y];
    endTurn(s);
    runAiTurn(s, seeded(1));
    expect([ch.x, ch.y]).toEqual([x, y]);
    expect(s.units.filter(u => u.sp === 'kien').every(k => k.hp === 300)).toBe(true);
  });
});

describe('màn 2: Tranh bàn ăn', () => {
  // Số quân và chỗ đứng do chủ dự án đặt bằng công cụ vẽ bản đồ, hay đổi: chỉ kiểm tra cái cốt lõi của màn
  it('chỉ có bộ binh, mỗi bên có quân và nhà lớn, có nhà to trung lập để tranh, chỉ gọi được bộ binh, máy được gọi quân', () => {
    const s = newGame(man2);
    expect(new Set(s.units.map(u => speciesById(u.sp).kind))).toEqual(new Set(['Bộ binh']));
    expect(s.units.some(u => u.side === 'trong-nha') && s.units.some(u => u.side === 'ngoai-vuon')).toBe(true);
    expect(s.buildings.some(b => b.kind === 'to' && b.owner === null)).toBe(true);
    expect(s.buildings.filter(b => b.kind === 'lon').map(b => b.owner).sort()).toEqual(['ngoai-vuon', 'trong-nha']);
    expect(s.canBuild['trong-nha']).toEqual(['Bộ binh']);
    expect(s.canBuild['ngoai-vuon']).toEqual(['Bộ binh']);
    expect(s.aiBuy).toBe(true);
    expect(s.food['trong-nha']).toBe(3000); // lượt 1 chỉ nhận từ nhà lớn (D-073); nhà nhỏ sát nhà còn trống, phải chiếm
    expect(s.buildings.filter(b => b.owner).map(b => b.kind)).toEqual(['lon', 'lon']);
  });
});

describe('màn 3: Dấu chân trên thảm', () => {
  it('mình có kiến, gọi được xe jeep (chó có sẵn hay phải gọi tuỳ bản đồ, D-139); địch chỉ có chuột lúc đầu, có chuột giữ nguồn xăng; sóc chờ tới vòng 3; máy gọi quân (D-157)', () => {
    const s = newGame(man3);
    expect(s.units.some(u => u.side === 'trong-nha' && u.sp === 'kien')).toBe(true);
    expect(s.units.filter(u => u.side === 'trong-nha').every(u => ['kien', 'cho'].includes(u.sp))).toBe(true);
    expect(new Set(s.units.filter(u => u.side === 'ngoai-vuon').map(u => u.sp))).toEqual(new Set(['chuot-cong']));
    const xang = s.buildings.find(b => b.kind === 'xang')!;
    expect(unitAt(s, xang.x, xang.y)?.ai).toBe('giu-cho');
    expect(s.units.some(u => u.sp === 'soc')).toBe(false);
    expect(s.reserve?.map(r => [r.sp, r.side, r.from])).toEqual([['soc', 'ngoai-vuon', 3]]);
    expect(s.aiBuy).toBe(true);
    expect(s.canBuild['trong-nha']).toEqual(['Bộ binh', 'Xe jeep']);
  });

  it('sóc vào trận đầu vòng 3, ở ô đặt, đi được ngay lượt của nó (D-135)', () => {
    const s = newGame(man3);
    const at = [s.reserve![0].x, s.reserve![0].y];
    endTurn(s); endTurn(s); // vòng 2
    expect(s.round).toBe(2);
    expect(s.units.some(u => u.sp === 'soc')).toBe(false);
    endTurn(s); endTurn(s); // vòng 3, lượt người chơi
    expect(s.round).toBe(3);
    const soc = s.units.find(u => u.sp === 'soc')!;
    expect([soc.x, soc.y]).toEqual(at);
    expect(s.reserve).toEqual([]);
    expect(s.log.some(l => l.includes('Sóc xuất hiện'))).toBe(true);
    endTurn(s); // lượt máy
    expect(soc.done || soc.fresh).toBe(false);
  });

  it('ô xuất hiện đang có quân đứng thì chờ, ô trống thì vào', () => {
    const s = newGame(man3);
    s.round = 3;
    const r = s.reserve![0];
    const chan = spawn(s, 'kien', 'trong-nha', r.x, r.y);
    expect(arrive(s)).toHaveLength(0);
    expect(s.reserve).toHaveLength(1);
    s.units = s.units.filter(u => u !== chan);
    const a = arrive(s);
    expect(a.map(u => sp(u).name)).toEqual(['Sóc']);
    expect(s.reserve).toHaveLength(0);
  });

  it('máy tự chơi cả ván màn 3 tới khi xong, không lỗi', () => {
    const s = newGame(man3);
    const rng = seeded(4);
    for (let i = 0; i < 200 && !s.winner && s.round <= 40; i++) runAiTurn(s, rng);
    expect(s.units.some(u => u.sp === 'soc') || s.round >= 3).toBe(true);
    expect(s.reserve ?? []).toEqual([]);
  });
});

describe('quân vào trận đi vào từ mép bản đồ (D-161)', () => {
  it('sóc màn 3: đường bắt đầu một ô ngoài mép, mỗi bước sang ô kề, qua ô sóc đi được, dừng ở chỗ đứng', async () => {
    const { entryPath, moveCost } = await import('../src/core/rules');
    const s = newGame(man3);
    s.round = 3;
    const [soc] = arrive(s);
    expect(soc.sp).toBe('soc');
    const p = entryPath(s, soc);
    const first = p[0], last = p[p.length - 1];
    expect(first.x < 0 || first.y < 0 || first.x >= s.w || first.y >= s.h, 'bắt đầu ngoài bản đồ').toBe(true);
    expect(last).toEqual({ x: soc.x, y: soc.y });
    for (let i = 1; i < p.length; i++) {
      expect(Math.abs(p[i].x - p[i - 1].x) + Math.abs(p[i].y - p[i - 1].y)).toBe(1);
      expect(moveCost(s, speciesById('soc').kieuDi, p[i].x, p[i].y), `ô (${p[i].x},${p[i].y})`).not.toBeNull();
    }
    expect(p.length).toBe(4); // sóc ở hàng 2: vào từ mép trên, đi 3 ô
  });

  it('mọi quân vào trận muộn ở 10 màn đều có đường vào hợp lệ', async () => {
    const { entryPath } = await import('../src/core/rules');
    for (const m of STAGES) {
      const s = newGame(m);
      s.round = 99;
      for (const u of arrive(s)) {
        const p = entryPath(s, u);
        expect(p[p.length - 1], `${m.id} ${u.sp}`).toEqual({ x: u.x, y: u.y });
        for (let i = 1; i < p.length; i++) expect(Math.abs(p[i].x - p[i - 1].x) + Math.abs(p[i].y - p[i - 1].y), `${m.id} ${u.sp}`).toBe(1);
      }
    }
  });
});

describe('dắt tay màn 1 (D-159)', () => {
  it('vòng 1 làm theo 3 bước: mỗi kiến tới được ô chỉ định, 3 đòn không né hạ chuột, hạ hết quân địch là thắng', async () => {
    const { guideNow } = await import('../src/core/mapdef');
    const { moveUnit, reachable } = await import('../src/core/rules');
    const s = newGame(man1);
    for (let i = 0; i < 3; i++) {
      const g = guideNow(man1, s)!;
      expect(g.i).toBe(i);
      expect(reachable(s, g.unit).has(`${g.step.to.x},${g.step.to.y}`), `bước ${i}`).toBe(true);
      moveUnit(s, g.unit, g.step.to.x, g.step.to.y);
      const foe = s.units.find(u => u.side === 'ngoai-vuon')!;
      attack(s, g.unit, foe, noDodge);
    }
    expect(s.winner).toBe('trong-nha');
    expect(guideNow(man1, s)).toBeNull();
  });
});

describe('câu nhắc của màn (D-140)', () => {
  it('màn 3: vòng 1 và 2 nhắc gọi chó cho người chơi; đã có chó, sang vòng 3 hay là phe máy thì không nhắc', () => {
    const s = newGame(man3);
    expect(hintOf(man3, s, 'trong-nha')).toMatch(/chó/);
    expect(hintOf(man3, s, 'ngoai-vuon')).toBeNull();
    s.round = 2;
    expect(hintOf(man3, s, 'trong-nha')).toMatch(/Gọi chó/);
    const cho = spawn(s, 'cho', 'trong-nha', 0, 12);
    expect(hintOf(man3, s, 'trong-nha'), 'đã gọi chó').toBeNull();
    s.units = s.units.filter(u => u !== cho);
    s.round = 3;
    expect(hintOf(man3, s, 'trong-nha')).toBeNull();
  });

  it('màn 2: vòng 1 đến 4 nhắc gọi quân cho người chơi (D-158); phe máy và từ vòng 5 thì không nhắc', () => {
    const s = newGame(man2);
    expect(hintOf(man2, s, 'trong-nha')).toMatch(/gọi kiến/);
    expect(hintOf(man2, s, 'ngoai-vuon')).toBeNull();
    for (const r of [2, 3, 4]) { s.round = r; expect(hintOf(man2, s, 'trong-nha'), `vòng ${r}`).toMatch(/gọi quân/); }
    s.round = 5;
    expect(hintOf(man2, s, 'trong-nha')).toBeNull();
  });

  it('màn không ghi câu nhắc thì không nhắc', () => {
    expect(hintOf(man4, newGame(man4), 'trong-nha')).toBeNull();
  });
});
