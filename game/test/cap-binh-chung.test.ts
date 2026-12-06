// Bài thử cấp binh chủng bằng hạt giống (D-077, D-084, D-086, D-236).
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { setBoost, speciesById } from '../src/core/data';
import { KINDS, LEVEL_PRICE, SEED_WIN, addLevels, addSeeds, bonusAt, canLevel, levelCap, levelOf, levelUp, loadLevels, loadSeeds } from '../src/core/hatgiong';
import { boostOf } from '../src/core/chihuy';
import { STAGES, boostFor, levelCapNow, reachRegion } from '../src/core/maps';
import { stateFromMap } from '../src/core/mapdef';
import { maxHp, spawn } from '../src/core/rules';

const store = new Map<string, string>();
beforeEach(() => {
  store.clear();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k),
  };
});
afterEach(() => { setBoost(null); delete (globalThis as { localStorage?: unknown }).localStorage; });

describe('số của nhánh hạt giống (D-086)', () => {
  it('giá lên cấp 2 tới 10 gấp ba bảng D-086 (D-239), tổng 55.500; cả năm binh chủng 277.500', () => {
    const sum = Object.values(LEVEL_PRICE).reduce((a, b) => a + b, 0);
    expect(sum).toBe(55500);
    expect(sum * KINDS.length).toBe(277500);
    expect([LEVEL_PRICE[2], LEVEL_PRICE[3], LEVEL_PRICE[10]]).toEqual([2700, 4200, 8100]);
  });
  it('trần theo vùng (D-238): vùng 1 là 3, vùng 2 và 3 là 4, ..., vùng 12 và 13 là 9, vùng 14 trở đi là 10', () => {
    expect([1, 2, 3, 4, 5, 10, 11, 12, 13, 14, 15, 20].map(levelCap)).toEqual([3, 4, 4, 5, 5, 8, 8, 9, 9, 10, 10, 10]);
  });
  it('mỗi cấp trên 1 cộng 3%: cấp 1 là 0, cấp 2 là 3%, cấp 10 là 27% (trần D-084)', () => {
    expect([1, 2, 5, 10].map(bonusAt)).toEqual([0, 0.03, 0.12, 0.27]);
  });
  it('hạt giống mỗi lần thắng: Thường 100, Khó 150, Siêu khó 200', () => {
    expect(SEED_WIN).toEqual({ thuong: 100, kho: 150, 'sieu-kho': 200 });
  });
});

describe('lên cấp (D-236)', () => {
  it('chưa đủ hạt giống thì báo thiếu; đủ thì trừ đúng giá và lên cấp; chạm trần thì dừng', () => {
    expect(canLevel({}, 'Bộ binh', 500, 2)).toMatchObject({ ok: false, cost: 2700, why: 'Thiếu 🌱 2200' });
    addSeeds(6000);
    expect(levelUp('Bộ binh', 2)).toBe(2);
    expect(loadSeeds()).toBe(3300);
    expect(levelOf(loadLevels(), 'Bộ binh')).toBe(2);
    expect(levelUp('Bộ binh', 2)).toBeNull(); // với trần cấp 2 thì dừng
    expect(canLevel(loadLevels(), 'Bộ binh', 3300, 2).why).toMatch(/Trần cấp 2/);
    expect(loadSeeds()).toBe(3300);
    expect(levelUp('Bộ binh', 3)).toBeNull(); // trần 3 nhưng thiếu 900
    addSeeds(900);
    expect(levelUp('Bộ binh', 3)).toBe(3);
    expect(loadSeeds()).toBe(0);
  });
  it('vùng đã tới là vùng của màn đầu chưa thắng; hiện chỉ có vùng 1 nên trần là 3 (D-237)', () => {
    expect(reachRegion()).toBe(1);
    store.set('bay-thu-da-thang', JSON.stringify(STAGES.map(m => m.id)));
    expect(reachRegion()).toBe(1);
    expect(levelCapNow()).toBe(3);
  });
});

describe('cấp binh chủng vào trận (D-084: cộng theo phép cộng với bảng sao)', () => {
  it('cộng thêm vào phần cộng bảng sao, không nhân; máy bay vận chuyển chỉ cộng máu', () => {
    const b = addLevels(boostOf({ 'mau:Bộ binh': 5 }, 2), { 'Bộ binh': 3, 'Máy bay vận chuyển': 2 });
    expect(b.mau['Bộ binh']).toBeCloseTo(0.05 + 0.06, 9);
    expect(b.cong['Bộ binh']).toBeCloseTo(0.06, 9);
    expect(b.mau['Máy bay vận chuyển']).toBeCloseTo(0.03, 9);
    expect(b.cong['Máy bay vận chuyển']).toBeUndefined();
    expect(b.mau['Xe jeep']).toBeUndefined();
  });
  it('bộ binh cấp 2: kiến 300 máu thành 309 ở màn 4; màn 1, 2 vẫn số gốc; địch không đổi', () => {
    store.set('bay-thu-cap-binh-chung', JSON.stringify({ 'Bộ binh': 2 }));
    const s = stateFromMap(STAGES[3], boostFor(STAGES[3]));
    expect(spawn(s, 'kien', 'trong-nha', 0, 0).hp).toBe(309);
    expect(speciesById('kien').cong).toBeCloseTo(6 * 1.03, 9);
    expect(maxHp(speciesById('chuot-cong'))).toBe(300);
    expect(boostFor(STAGES[0])).toBeNull();
    stateFromMap(STAGES[0], boostFor(STAGES[0]));
    expect(maxHp(speciesById('kien'))).toBe(300);
  });
});
