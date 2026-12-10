// Bài thử cấp chỉ huy (D-084, D-085, D-087, D-088, D-234): bảng cấp, 27 ô nâng, giá, và phần cộng đưa vào ván.
import { afterEach, describe, expect, it } from 'vitest';
import { BUILDING, setBoost, speciesById } from '../src/core/data';
import { TREE, nodeDone, nodeLock, CARRY_AT, MAX_LEVEL, SKILLS, SLOTS, boostOf, canUpgrade, levelOf, pocketOf, progress, rewardsAt, slotById, spentOf, starsToReach, upgradeCost } from '../src/core/chihuy';
import { STAGES, boostOpen } from '../src/core/maps';
import { stateFromMap } from '../src/core/mapdef';
import { attack, buildable, buy, endTurn, fuelMax, maxHp, spawn, startTurn } from '../src/core/rules';

afterEach(() => setBoost(null));
const man4 = STAGES[3];

describe('bảng cấp (D-085)', () => {
  it('giá mỗi cấp theo dải: tổng sao tới các mốc đúng bảng, cấp 70 cần 735', () => {
    expect([15, 25, 35, 45, 55, 70].map(starsToReach)).toEqual([30, 90, 180, 300, 450, 735]);
    expect(MAX_LEVEL).toBe(70);
  });
  it('sao đổi ra cấp: 0 sao cấp 0; 6 sao (màn 1, 2) cấp 3; 30 sao (hết vùng 1) cấp 15; 741 sao cấp 70', () => {
    expect([0, 1, 2, 6, 30, 741, 5000].map(levelOf)).toEqual([0, 0, 1, 3, 15, 70, 70]);
    expect(progress(7)).toEqual({ level: 3, have: 1, need: 2 });
    expect(progress(741).need).toBe(0);
  });
});

describe('27 ô nâng (D-087, D-088)', () => {
  it('đủ 27 ô; cây có 135 nút Bậc I rồi 75 nút Bậc II ở trên đỉnh, mỗi nút là một lần nâng', () => {
    expect(SLOTS.length).toBe(27);
    expect(new Set(SLOTS.map(s => s.id)).size).toBe(27);
    expect(TREE.length).toBe(210);
    expect(TREE.slice(0, 135).every(t => t.level <= 5)).toBe(true);
    expect(TREE.slice(135).every(t => t.level >= 6 && t.slot.max === 10)).toBe(true);
    for (const s of SLOTS) expect(TREE.filter(t => t.slot === s).map(t => t.level)).toEqual(Array.from({ length: s.max }, (_, i) => i + 1)); // lần nâng của mỗi ô nằm đúng thứ tự 1, 2, 3, ...
  });
  it('đáy cây theo thứ tự D-109 trộn các ô: Máu bộ binh, Công bộ binh, Lương thực đầu trận, Máu xe jeep, Máu bộ binh lần 2, Máu xe tăng, ...', () => {
    expect(TREE.slice(0, 8).map(t => `${t.slot.id}#${t.level}`)).toEqual(['mau:Bộ binh#1', 'cong:Bộ binh#1', 'lt-dau#1', 'mau:Xe jeep#1', 'mau:Bộ binh#2', 'mau:Xe tăng#1', 'cong:Bộ binh#2', 'mau:Trực thăng#1']);
  });
  it('giá nâng: ô 5 lần tốn 7 sao, ô 10 lần tốn 21; nâng đầy cả bảng 399 sao (189 tầng 1, 210 tầng 2)', () => {
    expect([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(upgradeCost)).toEqual([1, 1, 1, 2, 2, 2, 3, 3, 3, 3]);
    const full = Object.fromEntries(SLOTS.map(s => [s.id, s.max]));
    const t1 = Object.fromEntries(SLOTS.map(s => [s.id, 5]));
    expect(spentOf(full)).toBe(399);
    expect(spentOf(t1)).toBe(189);
  });
  it('cây (D-276): nút đầu luôn mở; nút trên chỉ mở khi nút ngay dưới đã nâng; thiếu sao thì báo thiếu', () => {
    const mau = slotById('mau:Bộ binh')!, cong = slotById('cong:Bộ binh')!, lt = slotById('lt-dau')!;
    expect(canUpgrade(mau, {}, 0).ok).toBe(false); // nút đầu mở nhưng túi rỗng
    expect(canUpgrade(mau, {}, 0).why).toMatch(/Thiếu sao/);
    expect(canUpgrade(mau, {}, 2)).toMatchObject({ ok: true, cost: 1 });
    expect(canUpgrade(cong, {}, 100).why).toBe('Nâng Máu bộ binh lần 1 trước'); // Công bộ binh lần 1 nằm trên Máu bộ binh lần 1
    expect(canUpgrade(cong, { 'mau:Bộ binh': 1 }, 100).ok).toBe(true);
    expect(canUpgrade(lt, { 'mau:Bộ binh': 1, 'cong:Bộ binh': 0 }, 100).why).toBe('Nâng Công bộ binh lần 1 trước');
    // Máu bộ binh lần 2 nằm sau Máu xe jeep lần 1: muốn nâng thêm Máu bộ binh phải nâng đủ các nút nằm dưới
    expect(canUpgrade(mau, { 'mau:Bộ binh': 1, 'cong:Bộ binh': 1, 'lt-dau': 1 }, 100).why).toBe('Nâng Máu xe jeep lần 1 trước');
    expect(canUpgrade(mau, { 'mau:Bộ binh': 1, 'cong:Bộ binh': 1, 'lt-dau': 1, 'mau:Xe jeep': 1 }, 100)).toMatchObject({ ok: true, cost: 1 });
    expect(nodeDone(TREE[0], { 'mau:Bộ binh': 1 })).toBe(true);
    expect(nodeDone(TREE[4], { 'mau:Bộ binh': 1 })).toBe(false);
    expect(nodeLock(0, {})).toBe('');
  });
  it('Bậc II (lần 6 tới 10) nằm trên đỉnh Bậc I: phải đủ 5 lần Bậc I và nâng hết nút dưới đó', () => {
    const mau = slotById('mau:Bộ binh')!, i6 = TREE.findIndex(t => t.slot === mau && t.level === 6);
    expect(i6).toBeGreaterThanOrEqual(135);
    const tier1Full = Object.fromEntries(SLOTS.map(s => [s.id, 5]));
    expect(canUpgrade(mau, tier1Full, 500)).toMatchObject({ ok: true, cost: 2 }); // mọi nút Bậc I đã nâng và Máu bộ binh lần 6 là nút đầu của Bậc II
    expect(canUpgrade(mau, { ...tier1Full, 'gia:Máy bay': 4 }, 500).ok).toBe(false); // còn nút Bậc I dưới đó chưa nâng
    expect(pocketOf(10, { 'mau:Bộ binh': 5 })).toBe(10 - 7);
  });
  it('mỗi cấp có phần thưởng ghi được; kỹ năng ở cấp 5, 10, ..., 70', () => {
    expect(rewardsAt(1)).toEqual([]); // ô nâng không còn mở theo cấp mà theo cây (D-275)
    expect(rewardsAt(5)).toContain('Kỹ năng: Hành quân gấp');
    expect(rewardsAt(5)).toContain('Thêm một ô mang kỹ năng');
    expect(rewardsAt(28)).toEqual([]);
    expect(SKILLS.map(k => k.level)).toEqual([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70]);
    expect(CARRY_AT).toEqual([5, 15, 30, 50]);
  });
});

describe('phần cộng đưa vào ván (D-084 trần, D-234)', () => {
  it('màn 1, 2 vùng 1 chạy số gốc để dạy luật (D-080); từ màn 3 có phần cộng', () => {
    expect(STAGES.map(boostOpen)).toEqual([false, false, true, true, true, true, true, true, true, true]);
  });
  it('nâng đầy bảng không vượt trần: máu và Công +10%, Thủ +5, giảm giá gọi 10%, hồi máu giảm 50%', () => {
    const b = boostOf(Object.fromEntries(SLOTS.map(s => [s.id, s.max])), 741);
    for (const k of ['Bộ binh', 'Xe jeep', 'Xe tăng', 'Trực thăng']) {
      expect(b.mau[k]).toBeCloseTo(0.1, 9);
      expect(b.cong[k]).toBeCloseTo(0.1, 9);
      expect(b.thu[k]).toBe(5);
      expect(b.gia[k]).toBeCloseTo(0.1, 9);
    }
    expect(b.cong['Máy bay vận chuyển']).toBeUndefined(); // máy bay vận chuyển không đánh nên không có ô Công
    expect(b).toMatchObject({ food0: 1000, fuel0: 10, hoi: 0.5 });
    expect(b.khoXang).toBeCloseTo(0.5, 9);
    expect(b.nha).toEqual({ nho: 100, to: 200, lon: 300, xang: 5 });
  });
  it('phần cộng tính theo số lần đã nâng của từng ô, trần theo max của ô (D-275)', () => {
    const b = boostOf({ 'mau:Bộ binh': 5, 'kho-xang': 5 }, 2);
    expect(b.mau['Bộ binh']).toBeCloseTo(0.05, 9);
    expect(b.khoXang).toBeCloseTo(0.25, 9);
    expect(boostOf({ 'mau:Bộ binh': 99 }, 0).mau['Bộ binh']).toBeCloseTo(0.1, 9);
  });
  it('máu bộ binh +3%: kiến 300 thành 309, đội mới gọi đầy 309; địch không đổi', () => {
    const s = stateFromMap(man4, boostOf({ 'mau:Bộ binh': 3 }, 6));
    expect(maxHp(speciesById('kien'))).toBe(309);
    const k = spawn(s, 'kien', 'trong-nha', 0, 0);
    expect(k.hp).toBe(309);
    expect(maxHp(speciesById('chuot-cong'))).toBe(20 * 15); // địch giữ số gốc
    expect(s.boost?.mau['Bộ binh']).toBeCloseTo(0.03, 9);
  });
  it('Công bộ binh +10% làm đòn mạnh hơn; ván không nâng thì số gốc, và ván sau không dính ván trước', () => {
    const dmg = (boost: Parameters<typeof stateFromMap>[1]) => {
      const s = stateFromMap(man4, boost);
      s.units = [];
      const a = spawn(s, 'kien', 'trong-nha', 0, 3), d = spawn(s, 'chuot-cong', 'ngoai-vuon', 0, 4);
      attack(s, a, d, () => 0.999);
      return 20 * 15 - d.hp;
    };
    const base = dmg(null), up = dmg(boostOf({ 'cong:Bộ binh': 10 }, starsToReach(8)));
    expect(up).toBeGreaterThan(base);
    expect(dmg(null)).toBe(base);
  });
  it('lương thực, xăng đầu trận và nhà cho thêm cộng cho phe Trong nhà, không cộng cho địch', () => {
    const plain = stateFromMap(man4, null), boosted = stateFromMap(man4, boostOf({ 'lt-dau': 3, 'xang-dau': 2, 'nha:nho': 5, 'nha:to': 4, 'nguon-xang': 2 }, starsToReach(16)));
    expect(boosted.food['trong-nha'] - plain.food['trong-nha']).toBe(300 + 10 * 5 * plain.buildings.filter(b => b.owner === 'trong-nha' && b.kind === 'nho').length + 20 * 4 * plain.buildings.filter(b => b.owner === 'trong-nha' && b.kind === 'to').length);
    expect(boosted.fuel['trong-nha'] - plain.fuel['trong-nha']).toBe(4 + 2 * plain.buildings.filter(b => b.owner === 'trong-nha' && b.kind === 'xang').length);
    expect(boosted.food['ngoai-vuon']).toBe(plain.food['ngoai-vuon']);
  });
  it('giảm giá gọi quân: kiến 1.000 còn 900, gọi trừ đúng 900; hồi máu vẫn tính theo giá gốc', () => {
    const s = stateFromMap(man4, boostOf({ 'gia:Bộ binh': 5 }, starsToReach(14) + 7));
    expect(speciesById('kien').gia).toBe(900);
    s.food['trong-nha'] = 5000;
    const lon = s.buildings.find(b => b.kind === 'lon' && b.owner === 'trong-nha')!;
    s.units = s.units.filter(u => u.x !== lon.x || u.y !== lon.y);
    const opt = buildable(s, lon).find(x => x.id === 'kien');
    expect(opt?.gia).toBe(900);
    buy(s, lon, 'kien');
    expect(s.food['trong-nha']).toBe(5000 - 900);
    expect(speciesById('kien').giaGoc).toBe(1000);
  });
  it('hồi máu giảm giá, kho xăng chứa thêm', () => {
    const s = stateFromMap(man4, boostOf({ hoi: 10, 'kho-xang': 4 }, starsToReach(24)));
    expect(fuelMax(s, 'trong-nha')).toBe(Math.round(300 * 1.2));
    expect(fuelMax(s, 'ngoai-vuon')).toBe(300);
    expect(BUILDING.nho.food).toBe(1000);
    s.fuel['trong-nha'] = 299;
    startTurn(s);
    expect(s.fuel['trong-nha']).toBeLessThanOrEqual(360);
    void endTurn;
  });
});
