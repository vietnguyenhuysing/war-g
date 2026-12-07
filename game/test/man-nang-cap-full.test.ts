// Bài thử từng màn chơi (màn 1 đến 10 vùng 1) với mức nâng cấp tối đa có thể đạt được tới màn đó:
// - Màn 1, 2: khoá bảng sao và cấp binh chủng (D-080), chạy số gốc.
// - Màn 3 đến 10: tối đa 3 * (màn - 1) sao đã kiếm trước khi vào màn, nâng hết sao vào các ô đã mở theo thứ tự ưu tiên,
//   cộng thêm cấp binh chủng tối đa theo trần vùng 1 (cấp 2 = +3% máu và Công, D-086), và mang kỹ năng đã mở (D-091).
import { afterEach, describe, expect, it } from 'vitest';
import { runAiTurn, seeded } from '../src/core/ai';
import { Boost, setBoost, speciesById } from '../src/core/data';
import { SLOTS, Ups, boostOf, canUpgrade, carriedSkills, carrySlots, levelOf, spentOf } from '../src/core/chihuy';
import { KINDS, Levels, addLevels, levelCap } from '../src/core/hatgiong';
import { stateFromMap } from '../src/core/mapdef';
import { STAGES, TIERS, boostOpen, stageTier } from '../src/core/maps';
import { maxHp, spawn } from '../src/core/rules';

afterEach(() => setBoost(null));

/** Thứ tự ưu tiên tiêu sao khi nâng full bảng ở vùng 1: ưu tiên Máu & Công bộ binh, lương thực đầu trận, rồi các ô chiến đấu khác. */
function fullUpsForStars(stars: number): Ups {
  const ups: Ups = {};
  const priority = [
    'mau:Bộ binh', 'cong:Bộ binh', 'lt-dau',
    'mau:Xe jeep', 'mau:Xe tăng', 'mau:Trực thăng',
    'cong:Trực thăng', 'cong:Xe tăng', 'cong:Xe jeep',
    'thu:Bộ binh', 'nha:nho', 'nha:to', 'nguon-xang', 'gia:Bộ binh', 'kho-xang',
  ];
  let progress = true;
  while (progress) {
    progress = false;
    for (const id of priority) {
      const slot = SLOTS.find(s => s.id === id);
      if (!slot) continue;
      if (canUpgrade(slot, ups, stars).ok) {
        ups[id] = (ups[id] ?? 0) + 1;
        progress = true;
      }
    }
  }
  return ups;
}

/** Cấp binh chủng tối đa ở vùng r: mọi binh chủng đều chạm trần vùng đó. */
function fullUnitLevels(region = 1): Levels {
  const cap = levelCap(region);
  return Object.fromEntries(KINDS.map(k => [k, cap]));
}

/** Bộ nâng cấp tối đa khi người chơi vừa bước vào màn `stage` (đã thắng full 3 sao các màn 1..stage-1). */
function maxUpgradeAtStage(stage: number): {
  stars: number;
  lv: number;
  ups: Ups;
  boost: Boost | null;
  skills: string[];
} {
  const map = STAGES[stage - 1];
  const stars = 3 * (stage - 1);
  const lv = levelOf(stars);
  if (!boostOpen(map)) return { stars, lv, ups: {}, boost: null, skills: [] };
  const ups = fullUpsForStars(stars);
  const starBoost = boostOf(ups, stars);
  const fullBoost = addLevels(starBoost, fullUnitLevels(map.region ?? 1));
  const skills = carriedSkills(stars);
  return { stars, lv, ups, boost: fullBoost, skills };
}

describe('mức nâng cấp full theo từng màn (màn 1 đến 10 vùng 1)', () => {
  it('màn 1 và 2: chạy số gốc dù sao tích luỹ vẫn tăng (D-080)', () => {
    for (const stage of [1, 2]) {
      const m = STAGES[stage - 1];
      const up = maxUpgradeAtStage(stage);
      expect(up.boost).toBeNull();
      expect(up.skills).toEqual([]);
      const s = stateFromMap(m, up.boost, up.skills);
      expect(maxHp(speciesById('kien'))).toBe(300);
      expect(s.boost).toBeUndefined();
    }
    expect(maxUpgradeAtStage(2).stars).toBe(3);
    expect(maxUpgradeAtStage(3).stars).toBe(6);
  });

  it('màn 3 đến 10: đúng số sao, cấp chỉ huy, trần binh chủng cấp 2, kỹ năng và chỉ số vào trận', () => {
    const expectedStars = [0, 0, 6, 9, 12, 15, 18, 21, 24, 27];
    const expectedLevels = [0, 0, 3, 4, 6, 7, 9, 10, 12, 13];

    for (let stage = 3; stage <= 10; stage++) {
      const m = STAGES[stage - 1];
      const up = maxUpgradeAtStage(stage);
      expect(up.stars, `màn ${stage} sao`).toBe(expectedStars[stage - 1]);
      expect(up.lv, `màn ${stage} cấp chỉ huy`).toBe(expectedLevels[stage - 1]);
      expect(spentOf(up.ups), `màn ${stage} không tiêu quá sao`).toBeLessThanOrEqual(up.stars);
      expect(up.boost, `màn ${stage} phải có boost`).not.toBeNull();

      // Kỹ năng mang theo: cấp 5 mở ô mang 1 + Hành quân gấp
      if (stage >= 5) {
        expect(carrySlots(up.lv)).toBe(1);
        expect(up.skills).toEqual(['hanh-quan']);
      } else {
        expect(carrySlots(up.lv)).toBe(0);
        expect(up.skills).toEqual([]);
      }

      // Kiểm tra chỉ số thực tế khi vào trận
      const s = stateFromMap(m, up.boost, up.skills);
      const mauBoBinh = up.boost!.mau['Bộ binh'] ?? 0;
      const congBoBinh = up.boost!.cong['Bộ binh'] ?? 0;
      // Tối thiểu có +3% từ binh chủng cấp 2 (trần vùng 1)
      expect(mauBoBinh).toBeGreaterThanOrEqual(0.03);
      expect(congBoBinh).toBeGreaterThanOrEqual(0.03);
      expect(maxHp(speciesById('kien'))).toBe(Math.round(300 * (1 + mauBoBinh)));

      // Địch luôn giữ số gốc
      const foe = spawn(s, 'chuot-cong', 'ngoai-vuon', 0, 0);
      expect(foe.hp).toBe(300);
    }
  });

  it.each([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])('giả lập màn %i (bản Thường) với mức nâng cấp full theo màn đó chạy trọn ván không lỗi', (stage) => {
    const m = STAGES[stage - 1];
    const up = maxUpgradeAtStage(stage);
    const s = stateFromMap(m, up.boost, up.skills);
    const rng = seeded(100 + stage);
    for (let i = 0; i < 2 * 60 && !s.winner; i++) runAiTurn(s, rng);
    expect(['trong-nha', 'ngoai-vuon', null]).toContain(s.winner);
    expect(s.round).toBeGreaterThanOrEqual(1);
  }, 15000);

  it.each([4, 5, 6, 7, 8, 9, 10])('giả lập màn %i (bản Khó và Siêu khó) với mức nâng cấp full theo màn đó chạy hợp lệ', (stage) => {
    const base = STAGES[stage - 1];
    const up = maxUpgradeAtStage(stage);
    for (const tier of TIERS) {
      if (tier === 'thuong') continue;
      const m = stageTier(base, tier);
      const s = stateFromMap(m, up.boost, up.skills);
      const rng = seeded(300 + stage);
      for (let i = 0; i < 2 * 40 && !s.winner; i++) runAiTurn(s, rng);
      expect(['trong-nha', 'ngoai-vuon', null], `${m.id}`).toContain(s.winner);
    }
  }, 15000);
});
