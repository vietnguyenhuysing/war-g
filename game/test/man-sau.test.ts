// Bài thử cho màn 5 đến 10 vùng 1 (D-145): chở quân (D-144), trùm, luật thắng thua riêng của màn (D-146).
import { describe, expect, it } from 'vitest';
import { speciesById } from '../src/core/data';
import { STAGES, newGame } from '../src/core/maps';
import {
  State, attack, buildable, buildingAt, canBoard, checkWin, counterPct, dropCargo, dropTiles, endTurn, loadNew, moveUnit, reachable, sp, spawn, startTurn, unitAt,
} from '../src/core/rules';
import { AI_CONFIG, nextAction, runAiTurn, seeded } from '../src/core/ai';
import { testGame } from './ban-do-bai-thu';

const [, , , , man5, man6, man7, man8, man9, man10] = STAGES;
const empty = (): State => { const s = testGame(); s.fog = false; s.units = []; s.side = 'trong-nha'; return s; };

describe('chở quân bằng máy bay vận chuyển (D-144, D-218)', () => {
  it('kiến đi vào ô bồ câu thì lên máy bay; bồ câu bay đi rồi thả kiến xuống ô sát, cả hai hết lượt', () => {
    const s = empty();
    const bc = spawn(s, 'bo-cau', 'trong-nha', 5, 5);
    const k = spawn(s, 'kien', 'trong-nha', 5, 7);
    expect(canBoard(k, bc)).toBe(true);
    expect(reachable(s, k).has('5,5'), 'ô bồ câu nằm trong vùng đi của kiến').toBe(true);
    expect(moveUnit(s, k, 5, 5)).toBe(true);
    expect(s.units.includes(k), 'kiến rời bản đồ').toBe(false);
    expect(bc.cargo).toEqual([k]);
    expect(canBoard(spawn(s, 'meo', 'trong-nha', 4, 7), bc), 'còn 4 chỗ, xe tăng cần 6 thì không lên được').toBe(false);
    s.units = s.units.filter(u => u.sp !== 'meo');
    expect(moveUnit(s, bc, 5, 2)).toBe(true);
    const tiles = dropTiles(s, bc);
    expect(tiles.length).toBeGreaterThan(0);
    expect(dropCargo(s, bc, tiles[0].x, tiles[0].y)).toBe(true);
    expect(bc.cargo).toBeUndefined();
    expect(unitAt(s, tiles[0].x, tiles[0].y)).toBe(k);
    expect(k.done && bc.done).toBe(true);
  });

  it('sức chở (D-218): 3 bộ binh, 2 xe jeep hoặc 1 xe tăng; trộn được khi còn chỗ', () => {
    const s = empty();
    const fill = (ids: string[]) => { const bc = spawn(s, 'bo-cau', 'trong-nha', 0, 0); const ok = ids.map(id => !!loadNew(s, bc, id)); s.units = s.units.filter(u => u !== bc); return ok; };
    expect(fill(['kien', 'kien', 'kien', 'kien'])).toEqual([true, true, true, false]);
    expect(fill(['cho', 'soc', 'cho'])).toEqual([true, true, false]);
    expect(fill(['meo', 'kien'])).toEqual([true, false]);
    expect(fill(['cho', 'kien', 'kien'])).toEqual([true, true, false]);
    const bc = spawn(s, 'bo-cau', 'trong-nha', 5, 5);
    expect(canBoard(spawn(s, 'gau-meo', 'trong-nha', 5, 6), bc), 'xe tăng lên được').toBe(true);
    expect(canBoard(spawn(s, 'vet', 'trong-nha', 6, 5), bc), 'quân bay không lên được').toBe(false);
    expect(canBoard(spawn(s, 'chuot-cong', 'ngoai-vuon', 4, 5), bc), 'quân phe kia không lên được').toBe(false);
  });

  it('chở nhiều thì thả lần lượt trong cùng lượt; đã thả thì máy bay không bay nữa; hết quân thì hết lượt', () => {
    const s = empty();
    const bc = spawn(s, 'bo-cau', 'trong-nha', 5, 5);
    const a = loadNew(s, bc, 'cho')!, b = loadNew(s, bc, 'kien')!;
    expect(dropCargo(s, bc, 5, 4, 1)).toBe(true);
    expect(unitAt(s, 5, 4)).toBe(b);
    expect(bc.cargo).toEqual([a]);
    expect(bc.done, 'còn chó, còn chỗ thả: chưa hết lượt').toBe(false);
    expect([...reachable(s, bc).keys()], 'đã thả thì đứng yên').toEqual(['5,5']);
    expect(moveUnit(s, bc, 5, 2)).toBe(false);
    expect(dropTiles(s, bc, 0).some(p => p.x === 5 && p.y === 4), 'ô vừa thả đã có quân').toBe(false);
    expect(dropCargo(s, bc, 6, 5, 0)).toBe(true);
    expect(bc.cargo).toBeUndefined();
    expect(bc.done).toBe(true);
    endTurn(s); endTurn(s);
    expect(bc.tha, 'sang lượt mới thì bay lại được').toBeUndefined();
  });

  it('xe không thả xuống ô xe không đi được (nước)', () => {
    const s = empty();
    const bc = spawn(s, 'bo-cau', 'trong-nha', 5, 5);
    loadNew(s, bc, 'meo');
    s.terrain[4][5] = 'nuoc';
    expect(dropTiles(s, bc).some(p => p.x === 5 && p.y === 4)).toBe(false);
  });

  it('bắn rơi máy bay thì quân trên đó mất theo', () => {
    const s = empty();
    s.side = 'ngoai-vuon';
    const ng = spawn(s, 'bo-cau', 'trong-nha', 5, 5);
    loadNew(s, ng, 'kien'); loadNew(s, ng, 'kien');
    ng.hp = 1;
    const soc = spawn(s, 'soc', 'ngoai-vuon', 5, 4);
    const r = attack(s, soc, ng, () => 0.99)!;
    expect(r.killed).toContain(ng);
    expect(s.log.filter(l => l.includes('mất theo')).length, 'cả hai đội kiến mất theo').toBe(2);
    expect(s.units.some(u => u.sp === 'kien')).toBe(false);
  });

  it('máy cầm ngỗng chở chuột thì bay tới gần nhà chưa của nó rồi thả chuột', () => {
    const s = empty();
    s.side = 'ngoai-vuon';
    const ng = spawn(s, 'ngong', 'ngoai-vuon', 5, 5);
    const c = loadNew(s, ng, 'chuot-cong')!;
    expect(ng.cargo).toEqual([c]);
    for (let i = 0; i < 6 && ng.cargo; i++) { runAiTurn(s, seeded(i + 1)); endTurn(s); }
    expect(ng.cargo, 'ngỗng đã thả chuột').toBeUndefined();
    expect(s.units.includes(c)).toBe(true);
  });
});

describe('trùm gấu mèo đầu đàn (màn 10)', () => {
  it('750 máu, không gọi được, bắn quân bay một nửa sức (D-068), không hồi máu trong ổ (D-067)', () => {
    const B = speciesById('gau-meo-dau-dan');
    expect(B.con * B.mauCon).toBe(750);
    expect(counterPct(B, speciesById('vet'))).toBe(50);
    expect(counterPct(speciesById('gau-meo'), speciesById('vet')), 'xe tăng thường không bắn được quân bay').toBeNull();
    const s = newGame(man10);
    const boss = s.units.find(u => u.sp === 'gau-meo-dau-dan')!;
    expect(buildingAt(s, boss.x, boss.y)?.kind).toBe('lon');
    for (const b of s.buildings) { s.side = 'ngoai-vuon'; expect(buildable(s, b).some(x => x.boss)).toBe(false); }
    boss.hp = 300;
    s.side = 'ngoai-vuon';
    startTurn(s);
    expect(boss.hp, 'không hồi máu').toBe(300);
  });

  it('trùm đứng yên: tới lượt máy không rời ổ', () => {
    const s = newGame(man10);
    const boss = s.units.find(u => u.sp === 'gau-meo-dau-dan')!;
    endTurn(s);
    runAiTurn(s, seeded(2));
    expect([boss.x, boss.y]).toEqual([6, 0]);
  });

  it('bản Khó màn 10: trùm tự hồi 75 máu đầu mỗi lượt của phe Ngoài vườn (D-104)', async () => {
    const { stageTier } = await import('../src/core/maps');
    const s = newGame(stageTier(man10, 'kho'));
    const boss = s.units.find(u => u.sp === 'gau-meo-dau-dan')!;
    boss.hp = 300;
    s.side = 'ngoai-vuon';
    startTurn(s);
    expect(boss.hp).toBe(375);
  });
});

describe('luật thắng thua riêng của màn (D-146)', () => {
  it('màn 6: giữ nhà phải giữ qua 10 lượt là thắng (D-170)', () => {
    const s = newGame(man6);
    s.round = 10; s.side = 'ngoai-vuon';
    endTurn(s);
    expect(s.winner).toBe('trong-nha');
  });

  it('màn 6: mất nhà phải giữ là thua, mất nhà to khác thì chưa; chiếm một nhà ở cửa sổ chưa thắng, chiếm hết nhà mới thắng (D-170, D-175)', () => {
    const H = man6.rules!.holdAt!; // đọc theo bản đồ, chủ dự án vẽ lại thì bài thử không hỏng
    const c = newGame(man6);
    c.buildings.find(x => x.owner === null)!.owner = 'ngoai-vuon'; // mất một nhà khác
    checkWin(c);
    expect(c.winner).toBeNull();
    const a = newGame(man6);
    buildingAt(a, H.x, H.y)!.owner = 'ngoai-vuon'; // nhà phải giữ
    checkWin(a);
    expect(a.winner).toBe('ngoai-vuon');
    const z = newGame(man6);
    z.round = 10; z.side = 'ngoai-vuon'; buildingAt(z, H.x, H.y)!.owner = null;
    endTurn(z);
    expect(z.winner, 'hết vòng 10 mà không còn giữ nhà đó thì không thắng').not.toBe('trong-nha');
    const b = newGame(man6);
    b.buildings.find(x => x.kind === 'lon' && x.owner === 'ngoai-vuon')!.owner = 'trong-nha'; // chiếm một nhà lớn của địch
    checkWin(b);
    expect(b.winner).toBeNull();
    for (const x of b.buildings) x.owner = 'trong-nha';
    checkWin(b);
    expect(b.winner).toBe('trong-nha');
  });

  it('màn 7: quá giới hạn lượt là thua, không tính hoà', () => {
    const s = newGame(man7);
    expect(s.turnLimit).toBeLessThan(99); // 7 lượt từ I-835
    s.round = s.turnLimit; s.side = 'ngoai-vuon';
    endTurn(s);
    expect(s.winner).toBe('ngoai-vuon');
  });

  it('màn 10: chiếm được ổ là thắng dù còn nhà khác của địch', () => {
    const s = newGame(man10);
    s.buildings.find(b => b.x === 6 && b.y === 0)!.owner = 'trong-nha';
    checkWin(s);
    expect(s.winner).toBe('trong-nha');
  });

  it('màn không có luật riêng: hết lượt vẫn là hoà', () => {
    const s = newGame(man5);
    s.round = s.turnLimit; s.side = 'ngoai-vuon';
    endTurn(s);
    expect(s.winner).toBe('hoa');
  });
});

describe('màn 5 đến 10', () => {
  it('màn 8: chưa có bồ câu, ngỗng từ đầu; vòng 2 mỗi bên 2 chiếc bay vào (I-867); gọi được máy bay vận chuyển', () => {
    const s = newGame(man8);
    expect(s.units.filter(u => u.sp === 'bo-cau' || u.sp === 'ngong')).toHaveLength(0);
    const late = man8.units.filter(u => u.from === 2);
    expect(late.filter(u => u.sp === 'bo-cau').map(u => u.y), 'bồ câu vào từ mép dưới').toEqual([man8.h - 1, man8.h - 1]);
    expect(late.filter(u => u.sp === 'ngong').map(u => u.y), 'ngỗng vào từ mép trên').toEqual([0, 0]);
    const lon = s.buildings.find(b => b.kind === 'lon' && b.owner === 'trong-nha')!;
    expect(buildable(s, lon).some(x => x.id === 'bo-cau'), 'vòng 1 chưa gọi được bồ câu (D-229)').toBe(false);
    s.round = 2;
    expect(buildable(s, lon).some(x => x.id === 'bo-cau'), 'vòng 2 bồ câu bay vào thì gọi được').toBe(true);
  });

  it('màn 8 (D-247): sông chia đôi, lối qua thảm: Thường 2 ô ở giữa, Khó 1 ô ở giữa, Siêu khó mỗi bên tường 1 ô', async () => {
    const { stageTier } = await import('../src/core/maps');
    const want = { thuong: [4, 5], kho: [5], 'sieu-kho': [0, 9] } as const;
    for (const [tier, cols] of Object.entries(want)) {
      const s = newGame(stageTier(man8, tier as keyof typeof want));
      const river = s.terrain.filter(r => r.filter(t => t === 'nuoc').length >= r.length - 2); // các hàng sông
      expect(river.length, `${tier}: số hàng sông`).toBe(2);
      for (const r of river) expect(r.map((t, x) => (t === 'nuoc' ? -1 : x)).filter(x => x >= 0), `${tier}: cột có lối qua`).toEqual([...cols]);
    }
  });

  it('màn 8 cả ba bản: hai phe chỉ gọi được bồ câu, ngỗng từ vòng 2, khi bồ câu, ngỗng đầu tiên bay vào (D-229)', async () => {
    const { stageTier } = await import('../src/core/maps');
    for (const tier of ['thuong', 'kho', 'sieu-kho'] as const) {
      const s = newGame(stageTier(man8, tier));
      for (const side of ['trong-nha', 'ngoai-vuon'] as const) {
        const nha = s.buildings.find(b => b.owner === side && (b.kind === 'lon' || b.kind === 'to'))!;
        const may = side === 'trong-nha' ? 'bo-cau' : 'ngong';
        s.side = side; s.round = 1;
        expect(buildable(s, nha).some(x => x.id === may), `${tier} ${side} vòng 1`).toBe(false);
        s.round = 2;
        expect(buildable(s, nha).some(x => x.id === may), `${tier} ${side} vòng 2`).toBe(true);
      }
    }
  });

  it('màn 9 là màn thường (I-868): hai bên đủ năm binh chủng từ đầu, không có quân tới muộn', () => {
    const s = newGame(man9);
    for (const side of ['trong-nha', 'ngoai-vuon'] as const) {
      const kinds = new Set(s.units.filter(u => u.side === side).map(u => sp(u).kind));
      expect(kinds.size, side).toBe(5);
    }
    expect(man9.units.some(u => u.from)).toBe(false);
  });

  it('máy tự chơi cả hai phe ở màn 5 đến 10 không lỗi, mỗi nước nghĩ nhanh', () => {
    const keep = { ...AI_CONFIG };
    const out: string[] = [];
    for (const m of [man5, man6, man7, man8, man9, man10]) {
      const s = newGame(m);
      const rng = seeded(7);
      let maxMs = 0;
      for (let i = 0; i < 120 && !s.winner && s.round <= 30; i++) {
        const me = s.side === 'trong-nha';
        s.aiBuy = me ? true : m.aiBuy; AI_CONFIG.armyLead = me ? 99 : keep.armyLead;
        const t = performance.now(); nextAction(s, rng); maxMs = Math.max(maxMs, performance.now() - t);
        runAiTurn(s, rng);
      }
      out.push(`${m.id}: thắng=${s.winner} vòng=${s.round}`);
      expect(maxMs, m.id).toBeLessThan(300);
    }
    Object.assign(AI_CONFIG, keep);
    console.log(out.join('\n'));
  }, 120000);
});

describe('bảng luật của màn (D-168)', () => {
  it('màn có luật riêng thì có bảng luật: màn 7 thua khi hết lượt, màn 10 chiếm ổ là thắng; màn thường và màn dắt tay thì không', async () => {
    const { rulesBrief } = await import('../src/core/mapdef');
    const b7 = rulesBrief(man7, newGame(man7))!;
    expect(b7.lose.join(' ')).toContain(`Hết ${man7.turnLimit} lượt`);
    expect(b7.win.join(' '), 'màn 7: hạ hết quân địch cũng thắng (D-208)').toMatch(/hạ hết quân địch/);
    const b10 = rulesBrief(man10, newGame(man10))!;
    expect(b10.win[0]).toMatch(/thắng ngay/);
    const b2 = rulesBrief(STAGES[1], newGame(STAGES[1]))!; // màn 2: luật nhà chính (D-248)
    expect(b2.win[0]).toMatch(/nhà chính.*thắng ngay/);
    expect(b2.lose[0]).toMatch(/Mất nhà chính/);
    expect(rulesBrief(STAGES[0], newGame(STAGES[0]))).toBeNull(); // màn 1: dắt tay
  });

  it('bảng luật không báo trước địch tới thêm (D-192)', async () => {
    const { rulesBrief } = await import('../src/core/mapdef');
    const s = newGame(man7);
    s.reserve = [
      { sp: 'chim-se', side: 'ngoai-vuon', x: 0, y: 0, from: 3 }, { sp: 'chim-se', side: 'ngoai-vuon', x: 1, y: 0, from: 3 },
      { sp: 'chuot-cong', side: 'ngoai-vuon', x: 2, y: 0, from: 5 },
    ];
    const b = rulesBrief(man7, s)!;
    expect(b).not.toHaveProperty('waves');
    expect(JSON.stringify(b)).not.toMatch(/chim sẻ|chuột|gọi thêm/);
  });
});

describe('máy hiểu luật riêng của màn (D-167)', () => {
  it('màn thủ: chuột của máy đứng trên nhà lớn cuối cùng của người chơi, chiếm nốt là thắng thì chiếm ngay', () => {
    const s = empty();
    s.rules = { loseIfLostLon: true };
    s.buildings = [
      { kind: 'lon', x: 6, y: 14, owner: 'trong-nha', hp: 10, capBy: null },
      { kind: 'lon', x: 5, y: 1, owner: 'ngoai-vuon', hp: 90, capBy: null },
      { kind: 'nho', x: 9, y: 13, owner: null, hp: 45, capBy: null },
    ];
    s.side = 'ngoai-vuon';
    spawn(s, 'chuot-cong', 'ngoai-vuon', 6, 14);
    spawn(s, 'kien', 'trong-nha', 3, 3); // có quân mình để màn chưa kết thúc
    const a = nextAction(s, seeded(1));
    expect(a.k === 'unit' && a.then.t === 'capture').toBe(true);
    runAiTurn(s, seeded(1));
    checkWin(s);
    expect(s.winner).toBe('ngoai-vuon');
  });

  it('màn giữ một nhà (D-170): chuột của máy đứng trên nhà phải giữ thì chiếm ngay, dù người chơi còn nhà khác', () => {
    const s = empty();
    s.rules = { holdAt: { x: 6, y: 14 } };
    s.buildings = [
      { kind: 'to', x: 6, y: 14, owner: 'trong-nha', hp: 10, capBy: null },
      { kind: 'to', x: 2, y: 14, owner: 'trong-nha', hp: 60, capBy: null },
      { kind: 'lon', x: 5, y: 1, owner: 'ngoai-vuon', hp: 90, capBy: null },
    ];
    s.side = 'ngoai-vuon';
    spawn(s, 'chuot-cong', 'ngoai-vuon', 6, 14);
    spawn(s, 'kien', 'trong-nha', 3, 3);
    const a = nextAction(s, seeded(1));
    expect(a.k === 'unit' && a.then.t === 'capture').toBe(true);
    runAiTurn(s, seeded(1));
    checkWin(s);
    expect(s.winner).toBe('ngoai-vuon');
  });
});

describe('máy là phe tấn công ở màn thủ (D-172)', () => {
  it('chuột đi thẳng tới nhà phải giữ, không dừng chiếm nhà dọc đường', () => {
    const s = empty();
    s.rules = { holdAt: { x: 6, y: 14 } };
    s.buildings = [
      { kind: 'to', x: 6, y: 14, owner: 'trong-nha', hp: 60, capBy: null },
      { kind: 'nho', x: 5, y: 4, owner: null, hp: 45, capBy: null },
      { kind: 'lon', x: 5, y: 1, owner: 'ngoai-vuon', hp: 90, capBy: null },
    ];
    s.side = 'ngoai-vuon'; s.aiBuy = false;
    const c = spawn(s, 'chuot-cong', 'ngoai-vuon', 5, 4);
    spawn(s, 'kien', 'trong-nha', 0, 14);
    const d0 = Math.abs(c.x - 6) + Math.abs(c.y - 14);
    const a = nextAction(s, seeded(1));
    expect(a.k === 'unit' && a.then.t === 'capture', 'không chiếm nhà nhỏ dọc đường').toBe(false);
    expect(a.k === 'unit' && Math.abs(a.x - 6) + Math.abs(a.y - 14) < d0, 'đi gần nhà phải giữ hơn').toBe(true);
  });

  it('màn 6: máy gọi quân dù đã đông hơn người chơi (bỏ giới hạn D-130), gọi chuột trước, tối đa 2 con một lượt', () => {
    const s = newGame(man6);
    s.aiLevel = 3; delete s.aiTune; s.rules = { ...s.rules, enemyBuildFrom: { 'Trực thăng': 3 } }; // thử luật màn thủ với số mặc định, không theo số đã chỉnh của bản đồ (D-188)
    s.units = s.units.filter(u => !(u.side === 'trong-nha' && u.sp === 'kien')); // người chơi bớt quân
    const rats = s.units.filter(u => u.side === 'ngoai-vuon' && u.sp === 'chuot-cong');
    s.units = s.units.filter(u => !rats.slice(2).includes(u)); // máy còn 2 chuột: thiếu quân chiếm nhà
    expect(s.units.filter(u => u.side === 'ngoai-vuon').length, 'máy vẫn đông hơn người chơi quá 1 con').toBeGreaterThan(s.units.filter(u => u.side === 'trong-nha').length + 1);
    endTurn(s); // sang lượt máy
    s.food['ngoai-vuon'] = 99_999;
    const buys = runAiTurn(s, seeded(1)).filter(a => a.k === 'buy');
    expect(buys.length).toBe(2);
    expect(buys[0].k === 'buy' && buys[0].sp).toBe('chuot-cong');
  });

  it('quân không chiếm nhà đang đứng trên nhà phải chiếm thì bước ra cho chuột vào (D-173)', () => {
    const s = empty();
    s.rules = { holdAt: { x: 6, y: 14 } };
    s.buildings = [
      { kind: 'lon', x: 6, y: 14, owner: 'trong-nha', hp: 90, capBy: null },
      { kind: 'lon', x: 5, y: 1, owner: 'ngoai-vuon', hp: 90, capBy: null },
    ];
    s.side = 'ngoai-vuon'; s.aiBuy = false;
    spawn(s, 'soc', 'ngoai-vuon', 6, 14);
    spawn(s, 'chuot-cong', 'ngoai-vuon', 6, 12);
    spawn(s, 'kien', 'trong-nha', 0, 3);
    runAiTurn(s, seeded(1));
    const on = unitAt(s, 6, 14);
    expect(on?.sp, 'chuột đứng lên nhà để chiếm').toBe('chuot-cong');
  });

  it('quân đánh rảnh tay thì đứng lên nhà gọi quân của người chơi để chặn (D-176)', () => {
    const s = empty();
    s.rules = { holdAt: { x: 6, y: 14 } };
    s.buildings = [
      { kind: 'to', x: 6, y: 14, owner: 'trong-nha', hp: 60, capBy: null },
      { kind: 'to', x: 2, y: 12, owner: 'trong-nha', hp: 60, capBy: null },
      { kind: 'lon', x: 5, y: 1, owner: 'ngoai-vuon', hp: 90, capBy: null },
    ];
    s.side = 'ngoai-vuon'; s.aiBuy = false;
    spawn(s, 'chuot-cong', 'ngoai-vuon', 6, 10);
    spawn(s, 'gau-meo', 'ngoai-vuon', 2, 10);
    runAiTurn(s, seeded(1));
    expect(unitAt(s, 2, 12)?.sp, 'gấu mèo đứng trên nhà to của người chơi').toBe('gau-meo');
    expect(unitAt(s, 6, 14)?.sp, 'không đứng lên nhà chuột đang nhắm').not.toBe('gau-meo');
  });

  it('chuột đứng lên được nhà phải chiếm thì chiếm ngay dù bị chó bắn (D-176)', () => {
    const s = empty();
    s.rules = { holdAt: { x: 6, y: 14 } };
    s.buildings = [
      { kind: 'to', x: 6, y: 14, owner: 'trong-nha', hp: 60, capBy: null },
      { kind: 'lon', x: 5, y: 1, owner: 'ngoai-vuon', hp: 90, capBy: null },
    ];
    s.side = 'ngoai-vuon'; s.aiBuy = false;
    spawn(s, 'chuot-cong', 'ngoai-vuon', 6, 12);
    spawn(s, 'cho', 'trong-nha', 7, 13);
    const a = nextAction(s, seeded(1));
    expect(a.k === 'unit' && a.x === 6 && a.y === 14 && a.then.t === 'capture').toBe(true);
  });

  it('máy đông hơn người chơi tối đa theo bản độ khó, mức máy nào cũng vậy: Thường 2, Khó 4, Siêu khó 6 con (D-230)', async () => {
    const { stageTier } = await import('../src/core/maps');
    expect(['thuong', 'kho', 'sieu-kho'].map(t => newGame(stageTier(man8, t as never)).aiTune?.armyLead)).toEqual([2, 4, 6]);
    expect(newGame(stageTier(man9, 'sieu-kho')).aiTune?.armyLead, 'Siêu khó mức hung hăng cũng tối đa 6 con').toBe(6);
    const make = (rats: number, level: 1 | 3) => {
      const s = newGame(man8);
      s.units = []; s.round = 5;
      s.buildings = [
        { kind: 'lon', x: 5, y: 1, owner: 'ngoai-vuon', hp: 90, capBy: null },
        { kind: 'lon', x: 6, y: 13, owner: 'trong-nha', hp: 90, capBy: null },
      ];
      s.side = 'ngoai-vuon'; s.aiBuy = true; s.aiLevel = level; s.food['ngoai-vuon'] = 99999;
      for (let i = 0; i < rats; i++) spawn(s, 'chuot-cong', 'ngoai-vuon', i, 3);
      spawn(s, 'kien', 'trong-nha', 0, 12);
      return s;
    };
    for (const level of [1, 3] as const) {
      expect(runAiTurn(make(2, level), seeded(1)).filter(a => a.k === 'buy').length, `mức ${level}: máy 2 con, người chơi 1 con: còn gọi`).toBe(1);
      expect(runAiTurn(make(3, level), seeded(1)).filter(a => a.k === 'buy').length, `mức ${level}: máy 3 con, người chơi 1 con: thôi gọi`).toBe(0);
    }
  });

  it('máy hung hăng mặc định từ màn 6 (D-180, D-187); bản đồ ghi mức máy thì theo bản đồ', async () => {
    const { STAGES: all } = await import('../src/core/maps');
    const { levelDefault } = await import('../src/core/mapdef');
    expect(all.slice(1, 5).map(levelDefault)).toEqual([1, 1, 1, 1]);
    for (const m of all) expect(newGame(m).aiLevel).toBe(m.aiLevel ?? levelDefault(m));
    expect(levelDefault(man6)).toBe(3);
  });
});

describe('máy chỉ gọi được binh chủng từ vòng ghi trong luật màn (D-169)', () => {
  it('màn 6: nhà lớn của máy chưa gọi được chim sẻ trước vòng ghi trong luật; từ vòng đó thì gọi được', () => {
    const s = newGame(man6);
    s.side = 'ngoai-vuon';
    const b = s.buildings.find(x => x.kind === 'lon' && x.owner === 'ngoai-vuon' && !unitAt(s, x.x, x.y))!;
    expect(b, 'có nhà lớn trống của máy').toBeTruthy();
    const from = man6.rules!.enemyBuildFrom!['Trực thăng']; // vòng 4 từ I-864
    expect(from).toBeGreaterThan(1);
    for (let r = 1; r < from; r++) { s.round = r; expect(buildable(s, b).map(x => x.id), `vòng ${r}`).not.toContain('chim-se'); }
    s.round = from;
    expect(buildable(s, b).map(x => x.id)).toContain('chim-se');
    expect(buildable(s, b).map(x => x.id)).toContain('chuot-cong');
  });

  it('màn 6: đợt vòng 5 là 2 đội chuột vào từ hai bên tường (D-174, D-177); bảng luật không báo trước (D-192)', async () => {
    const { rulesBrief } = await import('../src/core/mapdef');
    const late = man6.units.filter(u => u.from === 5);
    expect(late.map(u => [u.sp, u.x])).toEqual([['chuot-cong', 0], ['chuot-cong', man6.w - 1]]); // sát hai bên tường
    expect(JSON.stringify(rulesBrief(man6, newGame(man6)))).not.toMatch(/gọi thêm|Vòng 5/);
  });

  it('màn 6: bảng luật ghi nhà phải giữ (D-170)', async () => {
    const { rulesBrief } = await import('../src/core/mapdef');
    const b = rulesBrief(man6, newGame(man6))!;
    expect(b.win[0]).toBe('Giữ được nhà to ở ô (6, 7) tới hết vòng 10.');
    expect(b.lose).toEqual(['Mất nhà to ở ô (6, 7).']);
  });
});

describe('câu nhắc không báo trước địch tới (D-193)', () => {
  it('từ màn 4 trở đi, mọi bản đồ không có câu nhắc báo trước đợt địch; câu nhắc về đợt địch hiện ngay sau khi địch xuất hiện', async () => {
    const { VARIANTS } = await import('../src/core/maps');
    for (const m of [...STAGES, ...VARIANTS].filter(x => (x.stage ?? 0) >= 4)) {
      for (const h of m.hints ?? []) expect(h.text, `${m.id} vòng ${h.round}`).not.toMatch(/vòng sau|sẽ (tới|bay|đánh|lao)|vòng \d+ (nhắm|từ)/i);
    }
    const late = (m: typeof man6) => new Set(m.units.filter(u => u.from).map(u => u.from! + 1));
    for (const m of [man6, man9]) for (const h of m.hints ?? []) if (h.round > 1) expect(late(m).has(h.round), `${m.id} vòng ${h.round}`).toBe(true);
  });
});

describe('quân vào trận muộn chờ vòng sau mới đi và đánh (D-194)', () => {
  it('màn 6: chim sẻ tới ở vòng 3 thì đứng yên lượt đó, kể cả khi máy chơi; vòng 4 mới đi được', () => {
    const s = newGame(man6);
    s.round = 3; s.side = 'ngoai-vuon';
    startTurn(s);
    const birds = s.units.filter(u => u.sp === 'chim-se');
    expect(birds).toHaveLength(2);
    expect(birds.every(u => u.done), 'vừa tới thì đã hết lượt').toBe(true);
    s.units = s.units.filter(u => u.side === 'trong-nha' || birds.includes(u)); // chỉ còn hai con vừa tới bên địch
    s.food['ngoai-vuon'] = 0; // máy không gọi thêm quân
    const at = birds.map(u => [u.x, u.y]), hp = s.units.filter(u => u.side === 'trong-nha').map(u => u.hp);
    runAiTurn(s, seeded(1));
    const ids = birds.map(u => u.uid), after = s.units.filter(u => ids.includes(u.uid)); // máy có thể gọi thêm chim sẻ mới: chỉ xét hai con vừa tới
    expect(after.map(u => [u.x, u.y]), 'máy không dời chim sẻ vừa tới').toEqual(at);
    expect(s.units.filter(u => u.side === 'trong-nha').map(u => u.hp), 'chim sẻ vừa tới không đánh ai').toEqual(hp);
    startTurn(s); endTurn(s); startTurn(s); // máy đã hết lượt (runAiTurn): lượt người chơi vòng 4, rồi lượt máy vòng 4
    expect(s.round).toBe(4);
    expect(s.units.filter(u => ids.includes(u.uid)).every(u => !u.done && !u.fresh), 'vòng 4 chim sẻ đi được').toBe(true);
  });
});
