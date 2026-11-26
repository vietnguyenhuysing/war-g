// Bài thử độ khó (D-183): mỗi màn từ màn 4 có bản Thường, Khó, Siêu khó; Khó và Siêu khó có bản đồ riêng,
// chưa vẽ thì dùng tạm bản thường với máy hung hăng; thắng bản trước thì mở bản sau.
import { describe, expect, it } from 'vitest';
import { STAGES, VARIANTS, baseOf, findMap, hasTiers, isStandIn, newGame, nextStage, stageTier, tierOf, tierOpen } from '../src/core/maps';
import { rulesBrief } from '../src/core/mapdef';

const [man1, , , man4, man5, man6] = STAGES;

describe('độ khó của màn (D-183)', () => {
  it('màn 1 đến 3 chỉ có bản Thường; từ màn 4 có ba bản', () => {
    expect(STAGES.slice(0, 3).map(hasTiers)).toEqual([false, false, false]);
    expect(STAGES.slice(3).every(hasTiers)).toBe(true);
    expect(tierOpen(man1, 'kho', new Set(STAGES.map(m => m.id)))).toBe(false);
  });

  it('chưa vẽ bản đồ riêng thì dùng tạm bản thường, máy hung hăng, id riêng để lưu ván riêng', () => {
    const k = stageTier(man4, 'kho');
    if (VARIANTS.some(v => v.stage === 4 && v.variant === 'kho')) return; // đã có bản đồ riêng thì bài này không áp dụng
    expect(isStandIn(k)).toBe(true);
    expect(k.id).toBe(`${man4.id}-kho`);
    expect(k.terrain).toEqual(man4.terrain);
    expect(newGame(k).aiAggro).toBe(true);
    expect(newGame(man4).aiAggro).toBe(false); // bản Thường màn 4 vẫn giữ D-130
    expect(findMap(k.id)?.id).toBe(k.id);
    expect(tierOf(k)).toBe('kho');
    expect(baseOf(k)).toBe(man4);
  });

  it('bản đồ riêng của bản Khó (file ...-kho.json) được dùng thay bản thường', () => {
    for (const v of VARIANTS) {
      const b = baseOf(v);
      expect(stageTier(b, tierOf(v))).toBe(v);
      expect(isStandIn(v)).toBe(false);
    }
  });

  it('mở khoá: Thường luôn mở; thắng Thường mở Khó; thắng Khó mở Siêu khó', () => {
    const none = new Set<string>();
    expect(tierOpen(man5, 'thuong', none)).toBe(true);
    expect(tierOpen(man5, 'kho', none)).toBe(false);
    expect(tierOpen(man5, 'sieu-kho', none)).toBe(false);
    const w1 = new Set([man5.id]);
    expect(tierOpen(man5, 'kho', w1)).toBe(true);
    expect(tierOpen(man5, 'sieu-kho', w1)).toBe(false);
    const w2 = new Set([man5.id, stageTier(man5, 'kho').id]);
    expect(tierOpen(man5, 'sieu-kho', w2)).toBe(true);
  });

  it('thắng bản Khó thì màn sau là bản Thường của màn kế; bảng luật ghi tên bản', () => {
    expect(nextStage(stageTier(man5, 'kho'))).toBe(man6);
    expect(rulesBrief(stageTier(man6, 'sieu-kho'), newGame(stageTier(man6, 'sieu-kho')))!.title).toMatch(/^Màn 6 \(Siêu khó\): /);
  });
});

describe('sao theo độ khó (D-184)', async () => {
  const { starsOf } = await import('../src/core/maps');
  it('thắng Thường 1 sao, thắng Khó thêm 1, thắng Siêu khó thêm 1; màn làm quen thắng một lần được 3 sao', () => {
    expect(starsOf(man5, new Set())).toBe(0);
    expect(starsOf(man5, new Set([man5.id]))).toBe(1);
    expect(starsOf(man5, new Set([man5.id, stageTier(man5, 'kho').id]))).toBe(2);
    expect(starsOf(man5, new Set([man5.id, stageTier(man5, 'kho').id, stageTier(man5, 'sieu-kho').id]))).toBe(3);
    expect(starsOf(man1, new Set([man1.id]))).toBe(3);
    expect(starsOf(man1, new Set())).toBe(0);
  });
});

describe('máy hung hăng mặc định ở bản Siêu khó (D-185)', async () => {
  const { aggroDefault } = await import('../src/core/mapdef');
  it('bản đồ Siêu khó luôn hung hăng; bản đồ Khó theo màn (màn 4, 5 không, từ màn 6 có)', () => {
    expect(aggroDefault({ region: 1, stage: 4, variant: 'sieu-kho' })).toBe(true);
    expect(aggroDefault({ region: 1, stage: 4, variant: 'kho' })).toBe(false);
    expect(aggroDefault({ region: 1, stage: 6, variant: 'kho' })).toBe(true);
  });
});
