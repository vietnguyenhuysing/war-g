import { describe, expect, it } from 'vitest';
import { AI_CONFIG, applyAction, baitScoreAt, nextAction, riskScoresAt, runAiTurn, seeded, surroundScoreAt } from '../src/core/ai';
import { BUILDING, SPECIES, speciesById } from '../src/core/data';
import { STAGES, newGame, stageTier } from '../src/core/maps';
import { testGame } from './ban-do-bai-thu';
import { AiKhon, Building, State, Unit, buildingAt, endTurn, maxHp, sp, spawn, unitAt } from '../src/core/rules';

// Bản đồ màn 4 (12 x 16). Ô dùng trong bài thử: sàn ở (5,5), (5,6), (4,5), (2,6), (10,1), (10,2); nguồn xăng trung lập ở (2,7) và (9,8)
const aiTurn = (): State => {
  const s = testGame();
  s.fog = false; // bài thử máy thường: chắc chắn không có sương mù
  s.units = [];
  s.side = 'ngoai-vuon'; // lượt của máy
  return s;
};
const act = (s: State, seed = 1) => nextAction(s, seeded(seed));

describe('máy chọn nước đánh', () => {
  it('đánh đúng mục tiêu theo khắc chế: xe tăng chọn xe jeep, không chọn bộ binh', () => {
    const s = aiTurn();
    spawn(s, 'gau-meo', 'ngoai-vuon', 5, 5);
    const kien = spawn(s, 'kien', 'trong-nha', 4, 5);
    const cho = spawn(s, 'cho', 'trong-nha', 5, 6);
    const a = act(s);
    expect(a.k).toBe('unit');
    if (a.k === 'unit') {
      expect(a.then).toEqual({ t: 'attack', target: cho.uid });
      expect(a.then.t === 'attack' && a.then.target).not.toBe(kien.uid);
    }
  });

  it('không đâm đầu vào xe tăng bằng xe jeep khi có mục tiêu hợp hơn', () => {
    const s = aiTurn();
    spawn(s, 'soc', 'ngoai-vuon', 5, 5);
    const meo = spawn(s, 'meo', 'trong-nha', 5, 6);
    const kien = spawn(s, 'kien', 'trong-nha', 6, 5);
    const a = act(s);
    expect(a.k).toBe('unit');
    if (a.k === 'unit' && a.then.t === 'attack') expect(a.then.target).not.toBe(meo.uid);
    if (a.k === 'unit' && a.then.t === 'attack') expect(a.then.target).toBe(kien.uid);
  });

  it('ưu tiên đánh kẻ đang đứng trên nhà mình để chiếm', () => {
    const s = aiTurn();
    const b = buildingAt(s, 5, 1)!; // nhà lớn của máy
    expect(b.owner).toBe('ngoai-vuon');
    spawn(s, 'gau-meo', 'ngoai-vuon', 5, 2);
    const kien = spawn(s, 'kien', 'trong-nha', 5, 1); // đứng trên nhà lớn của máy
    const cho = spawn(s, 'cho', 'trong-nha', 4, 2); // quân hợp khắc chế hơn nhưng không đe doạ nhà
    const a = act(s);
    expect(a.k).toBe('unit');
    // Kiến đứng trên nhà thì bị đánh trước dù chó "ngon" hơn về khắc chế
    if (a.k === 'unit') expect(a.then).toEqual({ t: 'attack', target: kien.uid });
    expect(cho.uid).not.toBe(kien.uid);
  });
});

describe('máy chiếm nhà', () => {
  it('đi chiếm nhà trung lập khi tới được', () => {
    const s = aiTurn();
    spawn(s, 'chuot-cong', 'ngoai-vuon', 2, 6);
    spawn(s, 'kien', 'trong-nha', 11, 15); // xa, không ảnh hưởng
    const a = act(s);
    expect(a.k).toBe('unit');
    if (a.k === 'unit') {
      expect([a.x, a.y]).toEqual([2, 7]);
      expect(a.then).toEqual({ t: 'capture' });
    }
  });

  it('đang chiếm dở thì chiếm tiếp, không bỏ đi', () => {
    const s = aiTurn();
    const u = spawn(s, 'chuot-cong', 'ngoai-vuon', 2, 7);
    const b = buildingAt(s, 2, 7)!;
    b.capBy = u.uid;
    b.hp = 20;
    const a = act(s);
    expect(a.k).toBe('unit');
    if (a.k === 'unit') {
      expect([a.x, a.y]).toEqual([2, 7]);
      expect(a.then).toEqual({ t: 'capture' });
    }
  });

  it('chiếm xong nhà cuối cùng thì thắng, và máy biết chọn việc đó', () => {
    const s = aiTurn();
    for (const b of s.buildings) b.owner = 'ngoai-vuon';
    const last = buildingAt(s, 2, 7)!;
    last.owner = 'trong-nha';
    last.hp = 10;
    spawn(s, 'chuot-cong', 'ngoai-vuon', 2, 6);
    spawn(s, 'kien', 'trong-nha', 11, 15);
    const a = act(s);
    expect(a.k).toBe('unit');
    if (a.k === 'unit') applyAction(s, a);
    expect(s.winner).toBe('ngoai-vuon');
  });
});

describe('hành vi của quân', () => {
  it('đứng yên: không rời ô, kể cả khi địch ở gần', () => {
    const s = aiTurn();
    const boss = spawn(s, 'gau-meo', 'ngoai-vuon', 10, 0, 'dung-yen');
    spawn(s, 'meo', 'trong-nha', 10, 3);
    const a = act(s);
    expect(a.k).toBe('unit');
    if (a.k === 'unit') {
      expect([a.x, a.y]).toEqual([boss.x, boss.y]);
      expect(a.then).toEqual({ t: 'wait' });
    }
  });

  it('đứng yên: có địch sát bên thì vẫn đánh', () => {
    const s = aiTurn();
    spawn(s, 'gau-meo', 'ngoai-vuon', 10, 0, 'dung-yen');
    const meo = spawn(s, 'meo', 'trong-nha', 10, 1);
    const a = act(s);
    expect(a.k).toBe('unit');
    if (a.k === 'unit') expect(a.then).toEqual({ t: 'attack', target: meo.uid });
  });

  it('giữ chỗ: nhiều lượt liền cũng không rời nhà quá tầm', () => {
    const s = aiTurn();
    const g = spawn(s, 'gau-meo', 'ngoai-vuon', 10, 1, 'giu-cho');
    spawn(s, 'kien', 'trong-nha', 2, 13); // địch ở rất xa
    const rng = seeded(7);
    for (let i = 0; i < 8; i++) {
      runAiTurn(s, rng);
      expect(Math.abs(g.x - 10) + Math.abs(g.y - 1), `lượt ${i + 1}`).toBeLessThanOrEqual(AI_CONFIG.leash);
      endTurn(s); // phe kia bỏ lượt, trở lại lượt máy
    }
  });

  it('tấn công: quân chiếm nhà đi về phía nhà chưa là của mình', () => {
    const s = aiTurn();
    const u = spawn(s, 'chuot-cong', 'ngoai-vuon', 5, 3);
    spawn(s, 'kien', 'trong-nha', 11, 15);
    const rng = seeded(3);
    let d0 = Infinity;
    for (let i = 0; i < 5; i++) {
      runAiTurn(s, rng);
      endTurn(s);
      const d = Math.min(...s.buildings.filter(b => b.owner !== 'ngoai-vuon').map(b => Math.abs(b.x - u.x) + Math.abs(b.y - u.y)));
      d0 = Math.min(d0, d);
    }
    expect(d0, 'đã tới sát hoặc chiếm một nhà').toBeLessThanOrEqual(1);
  });
});

describe('gọi quân', () => {
  const buyState = (aiBuy: boolean) => {
    const s = aiTurn();
    s.aiBuy = aiBuy;
    s.food['ngoai-vuon'] = 6000;
    s.fuel['ngoai-vuon'] = 20;
    spawn(s, 'meo', 'trong-nha', 6, 12); // có địch để chọn loài hợp khắc chế
    return s;
  };

  it('không gọi thêm khi màn không cho máy gọi', () => {
    expect(act(buyState(false)).k).toBe('end');
  });

  it('gọi quân đủ tiền, đúng phe, ở nhà gọi được và còn trống', () => {
    const s = buyState(true);
    const a = act(s);
    expect(a.k).toBe('buy');
    if (a.k === 'buy') {
      const S = speciesById(a.sp);
      expect(S.side).toBe('ngoai-vuon');
      expect(S.gia).toBeLessThanOrEqual(6000);
      const before = s.units.length;
      expect(applyAction(s, a)).toBe(true);
      expect(s.units.length).toBe(before + 1);
      expect(s.food['ngoai-vuon']).toBe(6000 - S.gia);
    }
  });

  // D-179 bỏ các giới hạn gọi quân (để 99); các bài dưới đặt tạm số nhỏ để thử cơ chế vẫn chạy khi muốn bật lại
  const withCfg = (cfg: Partial<typeof AI_CONFIG>, fn: () => void) => {
    const keep = { ...AI_CONFIG }; Object.assign(AI_CONFIG, cfg);
    try { fn(); } finally { Object.assign(AI_CONFIG, keep); }
  };

  it('không vượt trần số quân (khi đặt trần)', () => withCfg({ maxUnits: 4 }, () => {
    const s = buyState(true);
    for (let i = 0; i < AI_CONFIG.maxUnits; i++) spawn(s, 'chuot-cong', 'ngoai-vuon', i % 12, 15 - Math.floor(i / 12));
    for (const u of s.units) { u.done = true; }
    expect(act(s).k).toBe('end');
  }));

  it('mỗi lượt chỉ gọi tối đa buysPerTurn quân, dù còn tiền (khi đặt giới hạn, D-130)', () => withCfg({ buysPerTurn: 1 }, () => {
    const s = buyState(true);
    s.food['ngoai-vuon'] = 60000;
    s.fuel['ngoai-vuon'] = 500;
    for (let i = 0; i < 6; i++) spawn(s, 'kien', 'trong-nha', i, 13); // người chơi đông quân, không vướng luật armyLead
    const before = s.units.filter(u => u.side === 'ngoai-vuon').length;
    const acts = runAiTurn(s, seeded(2));
    expect(acts.filter(a => a.k === 'buy').length).toBe(AI_CONFIG.buysPerTurn);
    expect(s.units.filter(u => u.side === 'ngoai-vuon').length).toBe(before + AI_CONFIG.buysPerTurn);
  }));

  it('không gọi thêm khi quân máy đã hơn quân người chơi quá armyLead con (khi đặt giới hạn, D-130)', () => withCfg({ armyLead: 1 }, () => {
    const s = buyState(true); // người chơi có 1 quân
    s.aiTune = { armyLead: 1 }; // bản đồ ghi riêng: đè giới hạn theo bản độ khó (D-230)
    for (let i = 0; i < AI_CONFIG.armyLead + 1; i++) spawn(s, 'chuot-cong', 'ngoai-vuon', i, 15);
    for (const u of s.units) u.done = true;
    expect(act(s).k).toBe('end');
  }));

  it('màn máy hung hăng (D-179, D-180): máy giàu thì gọi ở mọi nhà gọi quân trống, dù đã đông hơn người chơi, và gọi quân đắt hơn', () => {
    const s = buyState(true);
    s.aiLevel = 3;
    s.aiTune = { armyLead: 99 }; // bản đồ ghi riêng không giới hạn đông hơn (mặc định theo bản độ khó, D-230)
    s.food['ngoai-vuon'] = 200000; s.fuel['ngoai-vuon'] = 2000;
    for (let i = 0; i < 4; i++) spawn(s, 'chuot-cong', 'ngoai-vuon', i, 15); // máy đã đông hơn người chơi
    const free = s.buildings.filter(b => b.owner === 'ngoai-vuon' && BUILDING[b.kind].build && !unitAt(s, b.x, b.y)).length;
    const buys = runAiTurn(s, seeded(2)).filter(a => a.k === 'buy');
    expect(free, "bản đồ thử có nhà gọi quân trống").toBeGreaterThan(0);
    expect(buys.length).toBeGreaterThanOrEqual(free);
    const cheapest = Math.min(...SPECIES.filter(x => x.side === 'ngoai-vuon' && !x.boss).map(x => x.gia));
    expect(buys.some(a => a.k === 'buy' && speciesById(a.sp).gia > cheapest), 'có gọi quân đắt hơn loại rẻ nhất').toBe(true);
  });

  it('máy gọi liên tục trong một lượt tới khi bằng quân người chơi cộng 2 con (bản Thường), mức máy nào cũng vậy (D-230, D-231)', () => {
    const rich = (n: number, level: 1 | 2) => {
      const s = buyState(true); // người chơi có 1 quân
      s.aiLevel = level;
      s.food['ngoai-vuon'] = 200000; s.fuel['ngoai-vuon'] = 2000;
      for (let i = 0; i < n; i++) spawn(s, 'chuot-cong', 'ngoai-vuon', i, 15);
      return s;
    };
    expect(rich(0, 1).aiTune?.armyLead, 'bản đồ thử là bản Thường').toBe(2);
    for (const level of [1, 2] as const) {
      const s = rich(0, level); // máy 0 con, người chơi 1 con: gọi được tới 3 con
      const free = s.buildings.filter(b => b.owner === 'ngoai-vuon' && BUILDING[b.kind].build && !unitAt(s, b.x, b.y)).length;
      const buys = runAiTurn(s, seeded(2)).filter(a => a.k === 'buy').length;
      expect(buys, `mức ${level}: gọi nhiều quân trong một lượt`).toBe(Math.min(3, free));
      expect(runAiTurn(rich(3, level), seeded(2)).filter(a => a.k === 'buy').length, `mức ${level}: máy 3 con, người chơi 1 con: thôi gọi`).toBe(0);
    }
    const one = rich(0, 1); one.aiTune = { armyLead: 2, buysPerTurn: 1 }; // chỉnh tay vẫn đặt được số quân gọi mỗi lượt
    expect(runAiTurn(one, seeded(2)).filter(a => a.k === 'buy').length).toBe(1);
  });

  it('quân máy còn dưới 25% máu không tính vào giới hạn đông hơn người chơi (D-231)', () => {
    const s = buyState(true); // người chơi có 1 quân, bản Thường: máy tối đa 3 con
    s.food['ngoai-vuon'] = 200000; s.fuel['ngoai-vuon'] = 2000;
    const rats = [0, 1, 2].map(i => spawn(s, 'chuot-cong', 'ngoai-vuon', i, 15));
    for (const u of rats) u.done = true;
    expect(act(s).k, 'máy 3 con khoẻ: đủ giới hạn, thôi gọi').toBe('end');
    rats[0].hp = Math.floor(maxHp(sp(rats[0])) * 0.2);
    expect(act(s).k, '1 con còn 20% máu không tính: gọi được thêm 1 con').toBe('buy');
    rats[0].hp = Math.ceil(maxHp(sp(rats[0])) * 0.25);
    expect(act(s).k, 'đúng 25% máu thì vẫn tính').toBe('end');
  });
});

describe('một lượt của máy', () => {
  it('luôn kết thúc và đổi sang phe kia', () => {
    const s = aiTurn();
    for (const [id, x, y] of [['chuot-cong', 4, 2], ['chuot-cong', 6, 2], ['soc', 5, 3], ['soc', 7, 3], ['gau-meo', 10, 0]] as [string, number, number][]) spawn(s, id, 'ngoai-vuon', x, y);
    for (const [id, x, y] of [['kien', 6, 13], ['cho', 8, 13], ['meo', 5, 13], ['meo', 7, 13]] as [string, number, number][]) spawn(s, id, 'trong-nha', x, y);
    const acts = runAiTurn(s, seeded(1));
    expect(acts[acts.length - 1].k).toBe('end');
    expect(acts.length).toBeLessThanOrEqual(10);
    expect(s.side).toBe('trong-nha');
  });
});

// Máy đấu máy trọn ván trên màn 4 (I-517): luôn kết thúc, luôn đúng luật, nghĩ mỗi nước không quá lâu.
describe('máy đấu máy', () => {
  const N = Number((globalThis as { process?: { env?: Record<string, string> } }).process?.env?.SIM_N ?? 4);
  const invariants = (s: State) => {
    const seen = new Set<string>();
    for (const u of s.units) {
      expect(u.hp, 'quân hết máu mà còn trên bản đồ').toBeGreaterThan(0);
      const k = u.x + ',' + u.y;
      expect(seen.has(k), `hai quân cùng ô ${k}`).toBe(false);
      seen.add(k);
    }
    expect(s.food['trong-nha']).toBeGreaterThanOrEqual(0);
    expect(s.food['ngoai-vuon']).toBeGreaterThanOrEqual(0);
  };

  const play = (seed: number, aiBuy: boolean) => {
    const s = testGame();
    s.fog = false; // số liệu tự đánh ở vung-1.md đo khi chưa có sương mù
    s.aiBuy = aiBuy;
    const rng = seeded(seed);
    let maxMs = 0, steps = 0;
    for (let guard = 0; !s.winner && guard < 400; guard++) {
      const side = s.side;
      for (let i = 0; i < 300 && !s.winner && s.side === side; i++) {
        const t0 = performance.now();
        const a = nextAction(s, rng);
        maxMs = Math.max(maxMs, performance.now() - t0);
        steps++;
        const ok = applyAction(s, a, rng);
        if (a.k === 'end') break;
        if (!ok && a.k === 'buy') { endTurn(s); break; }
      }
      if (!s.winner && s.side === side) endTurn(s);
      invariants(s);
    }
    return { winner: s.winner, round: s.round, maxMs, steps, units: s.units.length };
  };

  for (const aiBuy of [false, true]) {
    it(`${N} ván, ${aiBuy ? 'có gọi thêm quân' : 'quân cố định'}: ván nào cũng kết thúc, đúng luật, mỗi nước nghĩ dưới 150 mili giây`, () => {
      const rows = [];
      for (let seed = 1; seed <= N; seed++) rows.push({ seed, ...play(seed, aiBuy) });
      console.log(`Máy đấu máy (${aiBuy ? 'gọi thêm quân' : 'quân cố định'}):\n` + rows.map(r => `  hạt ${r.seed}: ${r.winner}, vòng ${r.round}, ${r.steps} nước, còn ${r.units} quân, nước chậm nhất ${r.maxMs.toFixed(1)} ms`).join('\n'));
      for (const r of rows) {
        expect(r.winner, `ván ${r.seed} phải có kết quả`).not.toBeNull();
        expect(r.maxMs, `ván ${r.seed}: nước nghĩ lâu nhất`).toBeLessThan(150);
      }
    }, 120_000);
  }
});

// Chỉ để TypeScript nhận Unit đã dùng
export type _U = Unit;

describe('máy trong sương mù (I-663)', () => {
  it('không đánh quân địch nó không thấy; tắt sương mù thì đánh', () => {
    const mk = (fog: boolean) => {
      const s = aiTurn();
      s.fog = fog;
      spawn(s, 'kien', 'ngoai-vuon', 5, 5); // máy: kiến nhìn 2 ô, đi 3 ô
      const dich = spawn(s, 'kien', 'trong-nha', 5, 8); // cách 3: đi 2 ô là đánh được, nhưng ngoài tầm nhìn
      dich.hp = 50; // còn ít quân: đánh là hạ được, đáng đánh hơn trèo lên đồ đạc nấp (D-162 cho kiến lên đồ đạc cách 1 ô)
      return { s, dich };
    };
    const thay = mk(false), mu = mk(true);
    const a1 = act(thay.s), a2 = act(mu.s);
    expect(a1.k === 'unit' && a1.then.t === 'attack' && a1.then.target === thay.dich.uid, 'không sương mù: đánh').toBe(true);
    expect(a2.k === 'unit' && a2.then.t === 'attack', 'sương mù: không biết để đánh').toBe(false);
  });

  it('máy tự đánh cả ván có sương mù mà không lỗi, ván kết thúc', () => {
    for (let g = 0; g < 2; g++) {
      const s = testGame();
      s.fog = true;
      const rng = seeded(100 + g);
      for (let i = 0; i < 2 * 99 && !s.winner; i++) runAiTurn(s, rng);
      expect(s.winner, 'ván phải kết thúc').not.toBeNull();
    }
  });
});

describe('máy nhường chỗ ở nhà gọi quân', () => {
  it('quân giữ chỗ đứng trên nhà to bước ra để máy gọi quân ở đó; màn không cho gọi quân thì đứng yên', () => {
    const mk = (aiBuy: boolean) => {
      const s = aiTurn();
      s.aiBuy = aiBuy;
      s.food['ngoai-vuon'] = 10000;
      s.fuel['ngoai-vuon'] = 50;
      spawn(s, 'gau-meo', 'ngoai-vuon', 10, 0, 'giu-cho'); // nhà to ở (10,0)
      spawn(s, 'kien', 'trong-nha', 5, 13);
      return s;
    };
    const co = mk(true);
    const acts = runAiTurn(co, seeded(3));
    expect(co.units.some(u => u.sp === 'gau-meo' && u.x === 10 && u.y === 0), 'quân giữ chỗ bước ra khỏi nhà to').toBe(false);
    expect(acts.some(a => a.k === 'buy'), 'gọi được quân').toBe(true);
    const khong = mk(false);
    runAiTurn(khong, seeded(3));
    expect(khong.units.some(u => u.sp === 'gau-meo' && u.x === 10 && u.y === 0), 'không gọi quân thì giữ nguyên chỗ').toBe(true);
  });
});

describe('máy khôn (D-198, I-767)', () => {
  const OFF: AiKhon = { donDon: false, rutVe: false, nhu: false, canThi: false, doanNuoc: false, baoVay: false, doiQuan: false };
  const ban = (khon: boolean): State => { const s = aiTurn(); s.aiBuy = false; if (khon) s.aiKhon = { ...OFF, donDon: true, rutVe: true, nhu: true }; return s; };

  it('mặc định: màn 1 đến 3 tắt cả; Thường từ màn 4 cận thị; Khó dồn đòn; Siêu khó dồn đòn, nhử, đoán nước, bao vây, đổi quân; rút về tắt', () => {
    const man4 = STAGES[3];
    expect(newGame(STAGES[0]).aiKhon).toBeUndefined();
    expect(newGame(STAGES[2]).aiKhon).toBeUndefined();
    expect(newGame(man4).aiKhon).toEqual({ ...OFF, canThi: true });
    expect(newGame(stageTier(man4, 'kho')).aiKhon).toEqual({ ...OFF, donDon: true });
    expect(newGame({ ...stageTier(man4, 'sieu-kho'), aiKhon: undefined }).aiKhon, 'mặc định Siêu khó').toEqual({ ...OFF, donDon: true, nhu: true, doanNuoc: true, baoVay: true, doiQuan: true });
    expect(newGame(stageTier(man4, 'sieu-kho')).aiKhon?.doanNuoc, 'Siêu khó màn 4 tắt riêng đoán nước (D-200)').toBe(false);
    expect(newGame({ ...stageTier(man4, 'kho'), aiKhon: { rutVe: true } }).aiKhon, 'bản đồ ghi đè từng hành vi').toEqual({ ...OFF, donDon: true, rutVe: true });
  });

  it('dồn đòn: hai mèo cùng đánh một con chó cho chết hẳn, máy thường thì đánh mỗi con một ít', () => {
    const run = (khon: boolean) => {
      const s = ban(khon);
      spawn(s, 'meo', 'ngoai-vuon', 5, 5); spawn(s, 'meo', 'ngoai-vuon', 7, 7);
      spawn(s, 'cho', 'trong-nha', 6, 5); spawn(s, 'cho', 'trong-nha', 6, 7);
      runAiTurn(s, seeded(3));
      return s.units.filter(u => u.side === 'trong-nha');
    };
    const thuong = run(false), khon = run(true);
    expect(thuong.length).toBe(2);
    expect(khon.length, 'máy khôn hạ được một con').toBe(1);
    expect(khon[0].hp, 'con còn lại chưa bị đánh').toBe(280);
  });

  it('rút về: mèo còn ít máu về nhà lớn hồi máu thay vì lao lên', () => {
    const run = (khon: boolean) => {
      const s = ban(khon);
      const meo = spawn(s, 'meo', 'ngoai-vuon', 5, 4); meo.hp = 60;
      spawn(s, 'kien', 'trong-nha', 5, 8);
      runAiTurn(s, seeded(3));
      return meo;
    };
    const home = (u: { x: number; y: number }) => buildingAt(testGame(), u.x, u.y)?.owner === 'ngoai-vuon'; // nhà mình: hồi máu được
    const k = run(true);
    expect(home(k), `máy khôn về nhà hồi máu, đang ở (${k.x}, ${k.y})`).toBe(true); // nhà lớn (5, 1) hoặc nhà nhỏ (2, 2): từ I-835 mèo đi 5 ô tới được cả hai
    const t = run(false);
    expect(home(t), `máy thường không rút về, đang ở (${t.x}, ${t.y})`).toBe(false);
  });

  it('nhử: sóc đứng chỗ chó đánh tới được khi mọi ô chó phải đứng để đánh đều có 2 mèo canh', () => {
    const s = ban(true);
    const soc = spawn(s, 'soc', 'ngoai-vuon', 5, 6); // mồi là sóc (rẻ hơn chó)
    spawn(s, 'meo', 'ngoai-vuon', 4, 5); const meo2 = spawn(s, 'meo', 'ngoai-vuon', 6, 5);
    spawn(s, 'cho', 'trong-nha', 5, 12); // chó đi 6 ô (I-835): đứng xa hơn 1 ô để chỉ tới được ô có 2 mèo canh
    expect(baitScoreAt(s, soc.uid, 4, 7)).toBeGreaterThan(0);
    expect(baitScoreAt(s, soc.uid, 5, 10), 'đứng xa quân canh thì không phải nhử').toBe(0);
    expect(baitScoreAt(s, meo2.uid, 4, 7), 'mồi đắt hơn chó thì không nhử').toBe(0);
    const kien = spawn(s, 'kien', 'ngoai-vuon', 9, 1);
    expect(baitScoreAt(s, kien.uid, 4, 7), 'kiến là quân chiếm nhà, không làm mồi').toBe(0);
    s.units = s.units.filter(u => u !== meo2);
    expect(baitScoreAt(s, soc.uid, 4, 7), 'chỉ còn một mèo canh thì không đủ').toBe(0);
  });
});

describe('cách đánh mới của máy (D-200)', () => {
  const OFF: AiKhon = { donDon: false, rutVe: false, nhu: false, canThi: false, doanNuoc: false, baoVay: false, doiQuan: false };
  const ban = (k: Partial<AiKhon> | null): State => { const s = aiTurn(); s.aiBuy = false; if (k) s.aiKhon = { ...OFF, ...k }; return s; };

  it('cận thị (I-772): cùng thế cờ, máy thường luôn đi một nước, máy cận thị có lúc đi nước khác', () => {
    const moves = (k: Partial<AiKhon> | null) => {
      const out = new Set<string>();
      for (let seed = 1; seed <= 20; seed++) {
        const s = ban(k);
        spawn(s, 'meo', 'ngoai-vuon', 5, 4); spawn(s, 'kien', 'trong-nha', 5, 9); spawn(s, 'cho', 'trong-nha', 7, 9);
        const a = nextAction(s, seeded(seed));
        out.add(JSON.stringify(a.k === 'unit' ? [a.x, a.y, a.then.t] : a.k));
      }
      return out.size;
    };
    expect(moves(null)).toBe(1);
    expect(moves({ canThi: true })).toBeGreaterThan(1);
  });

  it('đoán nước (I-770): chó người sẽ đánh con chuột ngon hơn, nên mèo đứng cạnh chuột không bị tính rủi ro', () => {
    const s = ban({ doanNuoc: true });
    const meo = spawn(s, 'meo', 'ngoai-vuon', 5, 6); spawn(s, 'chuot-cong', 'ngoai-vuon', 7, 6);
    spawn(s, 'cho', 'trong-nha', 6, 9);
    const r = riskScoresAt(s, meo.uid, 5, 7);
    expect(r.all).toBeGreaterThan(0);
    expect(r.predicted).toBe(0);
    const mot = ban({ doanNuoc: true }); const meo2 = spawn(mot, 'meo', 'ngoai-vuon', 5, 6); spawn(mot, 'cho', 'trong-nha', 6, 9);
    const r2 = riskScoresAt(mot, meo2.uid, 5, 7);
    expect(r2.predicted, 'không có mồi nào ngon hơn thì vẫn sợ đủ').toBe(r2.all);
  });

  it('bao vây (I-769): chặn lối quân người chơi đang yếu thì được thưởng, chặn nốt lối cuối thì thưởng thêm; quân khoẻ thì không', () => {
    const s = ban({ baoVay: true });
    const soc = spawn(s, 'soc', 'ngoai-vuon', 5, 5);
    const kien = spawn(s, 'kien', 'trong-nha', 5, 8);
    expect(surroundScoreAt(s, soc.uid, 5, 7), 'kiến đầy máu').toBe(0);
    kien.hp = 100;
    const mot = surroundScoreAt(s, soc.uid, 5, 7);
    expect(mot).toBeGreaterThan(0);
    spawn(s, 'soc', 'ngoai-vuon', 4, 8); spawn(s, 'soc', 'ngoai-vuon', 6, 8); spawn(s, 'soc', 'ngoai-vuon', 5, 9);
    expect(surroundScoreAt(s, soc.uid, 5, 7), 'vây kín').toBeGreaterThan(mot);
  });

  it('đổi quân (I-773): hạ chắc con chó đắt hơn mình thì chịu đứng chỗ nguy hiểm, điểm nước đó cao hơn hẳn máy thường', () => {
    const run = (k: Partial<AiKhon> | null) => {
      const s = ban(k); spawn(s, 'chuot-cong', 'ngoai-vuon', 5, 5);
      const cho = spawn(s, 'cho', 'trong-nha', 5, 7); cho.hp = 30;
      s.buildings.find(b => b.x === 2 && b.y === 7)!.owner = 'ngoai-vuon'; // chuột đi 5 ô (I-835) tới được nguồn xăng này: cho là của máy để chỉ so nước đánh chó
      spawn(s, 'meo', 'trong-nha', 3, 8); spawn(s, 'meo', 'trong-nha', 7, 8);
      return { a: nextAction(s, seeded(1)), cho };
    };
    const t = run(null), d = run({ doiQuan: true });
    expect(d.a.k === 'unit' && d.a.then).toEqual({ t: 'attack', target: d.cho.uid });
    expect(d.a.k === 'unit' && t.a.k === 'unit' && d.a.score - t.a.score).toBeGreaterThan(0.4 * 4000);
  });
});

describe('máy chở quân bằng máy bay vận chuyển (I-867)', () => {
  // bản đồ sàn trống, nước chắn ngang hàng 7; sóc (xe, không qua nước) ở bờ trên, nhà người chơi ở bờ dưới
  const ferryState = (): State => {
    const s = aiTurn();
    s.aiBuy = false;
    s.terrain = s.terrain.map((r, y) => r.map(() => (y === 7 ? 'nuoc' : 'san') as never));
    s.buildings = [{ kind: 'lon', x: 5, y: 12, owner: 'trong-nha', hp: 70, capBy: null }];
    return s;
  };
  it('quân không qua nước được thì lên máy bay của mình; máy bay chở qua nước', () => {
    const s = ferryState();
    const soc = spawn(s, 'soc', 'ngoai-vuon', 5, 3);
    const goose = spawn(s, 'ngong', 'ngoai-vuon', 2, 2);
    spawn(s, 'kien', 'trong-nha', 5, 11); // địch ở bờ bên kia: sóc nhắm tới mà xe không qua nước được
    const seen: string[] = [];
    for (let turn = 0; turn < 4 && !s.winner; turn++) {
      runAiTurn(s, seeded(turn + 1)); // lượt máy
      seen.push(goose.cargo?.some(c => c.uid === soc.uid) ? 'chở' : s.units.includes(soc) ? `sóc ${soc.x},${soc.y}` : 'mất');
      endTurn(s); // lượt người chơi: bỏ qua
    }
    // xe không lội nước được: sóc chỉ sang được bờ dưới (hàng > 7) nhờ ngỗng chở; lên máy bay và được thả có thể xong trong cùng một lượt
    expect(seen.some(x => x === 'chở' || (x.startsWith('sóc ') && +x.split(',')[1] > 7)), `sóc đã qua nước: ${seen.join(' | ')}`).toBe(true);
  });
  it('quân cần chở mà chưa có máy bay: máy gọi ngỗng (I-867)', () => {
    const s = ferryState();
    s.aiBuy = true;
    s.canBuild['ngoai-vuon'] = ['Bộ binh', 'Xe jeep', 'Xe tăng', 'Trực thăng', 'Máy bay vận chuyển'];
    s.buildings.push({ kind: 'lon', x: 2, y: 1, owner: 'ngoai-vuon', hp: 70, capBy: null });
    s.food['ngoai-vuon'] = 20000; s.fuel['ngoai-vuon'] = 100;
    spawn(s, 'soc', 'ngoai-vuon', 5, 3);
    spawn(s, 'kien', 'trong-nha', 5, 11);
    const buys = runAiTurn(s, seeded(1)).filter(a => a.k === 'buy');
    expect(buys.map(a => a.k === 'buy' && a.sp)).toContain('ngong');
  });
    it('quân đi bộ tới đích được thì không lên máy bay', () => {
    const s = ferryState();
    s.terrain = s.terrain.map(r => r.map(() => 'san' as never)); // không có nước
    const soc = spawn(s, 'soc', 'ngoai-vuon', 5, 3);
    const goose = spawn(s, 'ngong', 'ngoai-vuon', 5, 4);
    runAiTurn(s, seeded(1));
    expect(goose.cargo?.length ?? 0).toBe(0);
    expect(s.units.includes(soc)).toBe(true);
  });
  it('còn nhà trống bên mình đi bộ tới được thì chưa chở quân sang; chiếm xong mới chở (D-228)', () => {
    const s = ferryState();
    const nha: Building = { kind: 'nho', x: 8, y: 2, owner: null, hp: 35, capBy: null };
    s.buildings.push(nha);
    spawn(s, 'chuot-cong', 'ngoai-vuon', 9, 0);
    const soc = spawn(s, 'soc', 'ngoai-vuon', 5, 3);
    const goose = spawn(s, 'ngong', 'ngoai-vuon', 2, 2);
    spawn(s, 'kien', 'trong-nha', 5, 11);
    runAiTurn(s, seeded(1));
    expect(goose.cargo?.length ?? 0, 'còn nhà trống: sóc chưa lên ngỗng').toBe(0);
    expect(soc.dich).toBeUndefined();
    endTurn(s);
    nha.owner = 'ngoai-vuon';
    runAiTurn(s, seeded(2));
    expect(goose.cargo?.some(c => c.uid === soc.uid) || soc.y > 7, 'hết nhà trống: sóc lên ngỗng sang bờ bên kia').toBe(true);
  });
  it('máy bay đang chở bay về đích của quân được chở, không thả ở bờ bên này (D-228)', () => {
    const s = ferryState();
    s.buildings.push({ kind: 'nho', x: 0, y: 0, owner: 'ngoai-vuon', hp: 35, capBy: null });
    const goose = spawn(s, 'ngong', 'ngoai-vuon', 5, 2);
    const chuot = spawn(s, 'chuot-cong', 'ngoai-vuon', 0, 0);
    s.units.splice(s.units.indexOf(chuot), 1);
    chuot.dich = { x: 5, y: 12 }; // nhà lớn của người chơi bên kia sông
    goose.cargo = [chuot];
    for (let turn = 0; turn < 3 && goose.cargo; turn++) { runAiTurn(s, seeded(turn + 1)); endTurn(s); }
    expect(s.units.includes(chuot), 'chuột đã được thả').toBe(true);
    expect(chuot.y, 'thả ở bờ có nhà người chơi').toBeGreaterThan(7);
  });
});

describe('nâng cấp bot chiến thuật', () => {
  it('quân đánh không đứng lì trên nhà chưa chiếm để nhường cho quân chiếm nhà', () => {
    const s = aiTurn();
    s.aiBuy = false;
    const b = s.buildings.find(x => x.owner === null && x.kind === 'to')!;
    const meo = spawn(s, 'meo', 'ngoai-vuon', b.x, b.y);
    spawn(s, 'kien', 'trong-nha', 11, 15);
    const a = nextAction(s, seeded(1));
    expect(a.k === 'unit' && a.uid === meo.uid && (a.x !== b.x || a.y !== b.y)).toBe(true);
  });

  it('không gọi xe tăng ở nhà bị nước chặn nếu không có máy bay chở', () => {
    const s = aiTurn();
    s.aiBuy = true;
    s.terrain = s.terrain.map((r, y) => r.map(() => (y === 7 ? 'nuoc' : 'san') as never));
    s.buildings = [
      { kind: 'lon', x: 5, y: 1, owner: 'ngoai-vuon', hp: 70, capBy: null },
      { kind: 'lon', x: 5, y: 12, owner: 'trong-nha', hp: 70, capBy: null },
    ];
    s.canBuild['ngoai-vuon'] = ['Bộ binh', 'Xe tăng'];
    s.food['ngoai-vuon'] = 10000; s.fuel['ngoai-vuon'] = 100;
    spawn(s, 'cho', 'trong-nha', 5, 11);
    const a = nextAction(s, seeded(1));
    expect(a.k === 'buy' && a.sp).toBe('chuot-cong');
  });
});
