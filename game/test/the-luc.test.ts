// Bài thử thể lực và quét nhanh (D-089, D-090, D-095, D-240).
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { STAGES, stageTier } from '../src/core/maps';
import { loadSeeds } from '../src/core/hatgiong';
import { REGEN_MS, STAMINA_COST, addStamina, costOf, loadStamina, nextRegenMs, refillStamina, spendStamina, staminaMax, staminaMaxNow, sweep, sweepTier } from '../src/core/theluc';

const store = new Map<string, string>();
beforeEach(() => {
  store.clear();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k),
  };
});
afterEach(() => { delete (globalThis as { localStorage?: unknown }).localStorage; });

const T0 = 1_700_000_000_000;
const M5 = STAGES[4];

describe('thể lực mỗi ván (D-090)', () => {
  it('Thường 6, Khó 8, Siêu khó 10; màn 1, 2 vùng 1 không tốn, màn 3 tốn như Thường', () => {
    expect(STAMINA_COST).toEqual({ thuong: 6, kho: 8, 'sieu-kho': 10 });
    expect([STAGES[0], STAGES[1], STAGES[2]].map(costOf)).toEqual([0, 0, 6]);
    expect([M5, stageTier(M5, 'kho'), stageTier(M5, 'sieu-kho')].map(costOf)).toEqual([6, 8, 10]);
  });
  it('tối đa 100 cộng cấp chỉ huy: cấp 0 là 100, cấp 70 là 170; người mới bắt đầu đầy', () => {
    expect([staminaMax(0), staminaMax(70)]).toEqual([100, 170]);
    expect(staminaMaxNow()).toBe(100);
    expect(loadStamina(100, T0)).toBe(100);
  });
});

describe('trừ, hồi, trả lại', () => {
  it('trừ khi đủ; không đủ thì không trừ gì', () => {
    expect(spendStamina(10, 100, T0)).toBe(true);
    expect(loadStamina(100, T0)).toBe(90);
    expect(spendStamina(95, 100, T0)).toBe(false);
    expect(loadStamina(100, T0)).toBe(90);
  });
  it('hồi 1 điểm mỗi 6 phút, giữ phần lẻ, dừng ở mức tối đa', () => {
    spendStamina(10, 100, T0);
    expect(loadStamina(100, T0 + REGEN_MS - 1)).toBe(90);
    expect(loadStamina(100, T0 + REGEN_MS)).toBe(91);
    expect(nextRegenMs(100, T0 + REGEN_MS + 1000)).toBe(REGEN_MS - 1000);
    spendStamina(1, 100, T0 + 2.5 * REGEN_MS); // 92 còn 91, phần lẻ nửa điểm vẫn giữ
    expect(loadStamina(100, T0 + 3 * REGEN_MS)).toBe(92);
    expect(loadStamina(100, T0 + 1000 * REGEN_MS)).toBe(100);
    expect(nextRegenMs(100, T0 + 1000 * REGEN_MS)).toBe(0);
  });
  it('trả lại được vượt mức tối đa, nhưng trên mức tối đa thì không hồi thêm', () => {
    addStamina(7, 100, T0);
    expect(loadStamina(100, T0 + 50 * REGEN_MS)).toBe(107);
  });
  it('lên cấp chỉ huy thì hồi đầy theo mức mới', () => {
    spendStamina(60, 100, T0);
    refillStamina(105, T0);
    expect(loadStamina(105, T0)).toBe(105);
  });
});

describe('quét nhanh (D-240)', () => {
  const won = (...ids: string[]) => new Set(ids);
  it('mở khi đã thắng bản Khó; màn làm quen không quét', () => {
    expect(sweepTier(M5, won(M5.id))).toBeNull();
    expect(sweepTier(M5, won(M5.id, stageTier(M5, 'kho').id))).toBe('kho');
    expect(sweepTier(M5, won(M5.id, stageTier(M5, 'kho').id, stageTier(M5, 'sieu-kho').id))).toBe('sieu-kho');
    expect(sweepTier(STAGES[2], won(STAGES[2].id))).toBeNull();
    expect(sweep(M5, won(M5.id), 1, 100, T0)).toMatchObject({ ok: false, why: 'Thắng bản Khó để mở quét nhanh' });
  });
  it('nhận và tốn như bản cao nhất đã thắng: Khó 150 hạt giống, 8 thể lực; Siêu khó 200, 10', () => {
    expect(sweep(M5, won(stageTier(M5, 'kho').id), 5, 100, T0)).toMatchObject({ ok: true, tier: 'kho', seeds: 750, cost: 40 });
    expect(loadSeeds()).toBe(750);
    expect(loadStamina(100, T0)).toBe(60);
    expect(sweep(M5, won(stageTier(M5, 'kho').id, stageTier(M5, 'sieu-kho').id), 1, 100, T0)).toMatchObject({ ok: true, tier: 'sieu-kho', seeds: 200, cost: 10 });
    expect(loadSeeds()).toBe(950);
  });
  it('không đủ thể lực cho đủ số lần thì không quét lần nào', () => {
    spendStamina(70, 100, T0);
    expect(sweep(M5, won(stageTier(M5, 'kho').id), 5, 100, T0)).toMatchObject({ ok: false, why: 'Thiếu ⚡ 10' });
    expect(loadSeeds()).toBe(0);
    expect(loadStamina(100, T0)).toBe(30);
  });
});
