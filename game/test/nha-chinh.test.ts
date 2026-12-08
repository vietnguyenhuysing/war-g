// Luật nhà chính (D-248): mỗi phe có đúng 1 nhà chính (nhà lớn lúc vào màn); chiếm được nhà chính của bên kia là thắng, mất nhà chính của mình là thua.
import { describe, expect, it } from 'vitest';
import { STAGES, VARIANTS, newGame } from '../src/core/maps';
import { mainOf } from '../src/core/mapdef';
import { State, buildingAt, capture, checkWin, isMainHouse, mainHouse, spawn } from '../src/core/rules';
import { nextAction, seeded } from '../src/core/ai';


const fresh = (n: number): State => { const s = newGame(STAGES[n - 1]); s.units = []; s.reserve = []; s.fog = false; return s; };

describe('nhà chính (D-248)', () => {
  it('màn thường: mỗi phe đúng 1 nhà chính là nhà lớn của phe đó; màn 1, 6, 7, 10 giữ luật riêng, không có nhà chính', () => {
    for (const m of [...STAGES, ...VARIANTS]) {
      const main = mainOf(m);
      if ([1, 6, 7, 10].includes(m.stage!)) { expect(main, `${m.id}: giữ luật riêng`).toBeNull(); continue; }
      expect(main, `${m.id}: phải có nhà chính hai phe`).not.toBeNull();
      for (const sd of ['trong-nha', 'ngoai-vuon'] as const) {
        const b = m.buildings.find(x => x.x === main![sd]!.x && x.y === main![sd]!.y)!;
        expect([b.kind, b.owner], `${m.id}: nhà chính của ${sd}`).toEqual(['lon', sd]);
      }
    }
  });

  it('chiếm được nhà chính của địch là thắng ngay, dù còn nhà khác chưa chiếm', () => {
    const s = fresh(2);
    const b = mainHouse(s, 'ngoai-vuon')!;
    expect(s.buildings.some(x => x !== b && x.owner !== 'trong-nha'), 'còn nhà khác chưa của mình').toBe(true);
    s.side = 'trong-nha';
    const k = spawn(s, 'kien', 'trong-nha', b.x, b.y);
    b.hp = 1;
    expect(capture(s, k)).toBe(true);
    expect(b.owner).toBe('trong-nha');
    expect(s.winner).toBe('trong-nha');
  });

  it('mất nhà chính của mình là thua', () => {
    const s = fresh(2);
    const b = mainHouse(s, 'trong-nha')!;
    s.side = 'ngoai-vuon';
    const c = spawn(s, 'chuot-cong', 'ngoai-vuon', b.x, b.y);
    b.hp = 1;
    expect(capture(s, c)).toBe(true);
    expect(s.winner).toBe('ngoai-vuon');
  });

  it('mỗi phe nhiều nhất một trụ sở (nhà lớn), không có trụ sở vô chủ (D-267)', () => {
    for (const m of [...STAGES, ...VARIANTS]) {
      const chu = m.buildings.filter(b => b.kind === 'lon').map(b => b.owner);
      expect(chu.length, `${m.id}: trụ sở thừa`).toBe(new Set(chu).size);
      expect(chu, `${m.id}: trụ sở vô chủ`).not.toContain(null);
    }
  });

  it('chiếm doanh trại khác (không phải nhà chính) thì chưa thắng', () => {
    const s = fresh(8);
    const n = s.buildings.find(b => b.kind === 'to' && b.owner === null)!;
    expect(isMainHouse(s, n)).toBe(false);
    n.owner = 'ngoai-vuon';
    checkWin(s);
    expect(s.winner).toBeNull();
  });

  it('màn 10: không có nhà chính, chiếm ổ trùm vẫn là thắng như cũ', () => {
    const s = fresh(10);
    expect(s.mainAt).toBeUndefined();
    const o = buildingAt(s, 6, 0)!;
    o.owner = 'trong-nha';
    checkWin(s);
    expect(s.winner).toBe('trong-nha');
  });

  it('máy: quân chiếm nhà đứng trên nhà chính của người chơi thì chiếm luôn để thắng', () => {
    const s = fresh(2);
    const b = mainHouse(s, 'trong-nha')!;
    s.side = 'ngoai-vuon';
    spawn(s, 'chuot-cong', 'ngoai-vuon', b.x, b.y);
    b.hp = 5;
    const a = nextAction(s, seeded(1));
    expect(a.k).toBe('unit');
    if (a.k === 'unit') expect([a.x, a.y, a.then.t]).toEqual([b.x, b.y, 'capture']);
  });

  it('máy: kẻ địch đang chiếm nhà chính của máy thì máy đánh nó', () => {
    const s = fresh(2);
    const b = mainHouse(s, 'ngoai-vuon')!;
    s.side = 'ngoai-vuon';
    const k = spawn(s, 'kien', 'trong-nha', b.x, b.y);
    b.capBy = k.uid; b.hp = 20;
    const dx = b.x > 0 ? -1 : 1;
    spawn(s, 'chuot-cong', 'ngoai-vuon', b.x + dx * 2, b.y);
    const a = nextAction(s, seeded(1));
    expect(a.k).toBe('unit');
    if (a.k === 'unit') expect(a.then).toEqual({ t: 'attack', target: k.uid });
  });
});
