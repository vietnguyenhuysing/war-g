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
    expect(newGame(k).aiLevel).toBe(2); // bản Khó tạm: cao hơn bản thường một mức (D-187)
    expect(newGame(stageTier(man4, 'sieu-kho')).aiLevel).toBe(3);
    expect(newGame(man4).aiLevel).toBe(1); // bản Thường màn 4 vẫn giữ D-130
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

describe('mức máy (D-185, D-187)', async () => {
  const { levelDefault, levelOf } = await import('../src/core/mapdef');
  it('bản đồ Siêu khó luôn mức 3; bản đồ Khó theo màn (màn 4, 5 mức 1, từ màn 6 mức 3)', () => {
    expect(levelDefault({ region: 1, stage: 4, variant: 'sieu-kho' })).toBe(3);
    expect(levelDefault({ region: 1, stage: 4, variant: 'kho' })).toBe(1);
    expect(levelDefault({ region: 1, stage: 6, variant: 'kho' })).toBe(3);
  });
  it('file ghi aiLevel thì theo file; file cũ ghi aiAggro thì true là mức 3, false là mức 1', () => {
    expect(levelOf({ ...man4, aiLevel: 2 })).toBe(2);
    expect(levelOf({ ...man4, aiLevel: undefined, aiAggro: true })).toBe(3);
    expect(levelOf({ ...man6, aiLevel: undefined, aiAggro: false })).toBe(1);
  });
});

describe('bản đồ Khó, Siêu khó hợp lệ (D-183, D-188)', async () => {
  const { TERRAIN, speciesById } = await import('../src/core/data');
  const { CHAR_TERRAIN } = await import('../src/core/mapdef');
  it('cùng cỡ với bản Thường; quân đứng được trên ô của mình, không trùng ô, loài đã có ở màn đó; vào trận được', () => {
    expect(VARIANTS.length).toBeGreaterThan(0);
    for (const v of VARIANTS) {
      const b = baseOf(v);
      expect([v.w, v.h], v.id).toEqual([b.w, b.h]);
      const seen = new Set<string>();
      for (const u of v.units) {
        const S = speciesById(u.sp);
        expect(TERRAIN[CHAR_TERRAIN[v.terrain[u.y][u.x]]].cost[S.kieuDi], `${v.id}: ${S.name} ở ô (${u.x}, ${u.y})`).not.toBeNull();
        expect(S.coTuMan, `${v.id}: ${S.name} chưa có ở màn ${v.stage}`).toBeLessThanOrEqual(v.stage!);
        const k = `${u.x},${u.y},${u.from ?? 0}`;
        expect(seen.has(k), `${v.id}: hai quân cùng ô (${u.x}, ${u.y})`).toBe(false);
        seen.add(k);
      }
      expect(newGame(v).units.length, v.id).toBeGreaterThan(0);
    }
  });
});
