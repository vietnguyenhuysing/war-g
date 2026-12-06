// Bài thử kỹ năng mang theo (D-091, D-235): chọn mang, và tác dụng của từng kỹ năng trong trận.
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { BUILDING, BuildingKind, Side, setBoost, speciesById } from '../src/core/data';
import { SKILLS, carriedSkills, carrySlots, carryNewSkills, starsToReach, toggleCarry } from '../src/core/chihuy';
import { STAGES, skillsFor } from '../src/core/maps';
import { stateFromMap } from '../src/core/mapdef';
import { State, attack, buildable, buy, canSwap, endTurn, fuelMax, incomeOf, maxHp, moveCost, moveUnit, rawDamage, reachable, skillReady, spawn, startTurn, useSkill, visionOf } from '../src/core/rules';

const man4 = STAGES[3];
const store = new Map<string, string>();
beforeEach(() => {
  store.clear();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k),
  };
});
afterEach(() => { setBoost(null); delete (globalThis as { localStorage?: unknown }).localStorage; });

/** Ván trống 12 x 8 toàn sàn: nhà lớn mỗi phe ở hai góc, không quân, không sương mù. */
function board(skills: string[], more: { kind: BuildingKind; x: number; y: number; owner: Side }[] = []): State {
  const s = stateFromMap(man4, null, skills);
  s.w = 12; s.h = 8; s.fog = false; delete s.rules;
  s.terrain = Array.from({ length: 8 }, () => Array.from({ length: 12 }, () => 'san' as const));
  s.units = [];
  const all: typeof more = [{ kind: 'lon', x: 0, y: 0, owner: 'trong-nha' }, { kind: 'lon', x: 11, y: 7, owner: 'ngoai-vuon' }, ...more];
  s.buildings = all
    .map(b => ({ ...b, hp: BUILDING[b.kind].hp, capBy: null }));
  s.side = 'trong-nha';
  s.food = { 'trong-nha': 20000, 'ngoai-vuon': 20000 };
  return s;
}
const noDodge = () => 0.999;

describe('mang kỹ năng (D-091)', () => {
  it('14 kỹ năng có id riêng; ô mang: 0 ô dưới cấp 5, 1 ô cấp 5, 2 ô cấp 15, 3 ô cấp 30, 4 ô cấp 50', () => {
    expect(new Set(SKILLS.map(k => k.id)).size).toBe(14);
    expect([0, 4, 5, 14, 15, 29, 30, 50, 70].map(carrySlots)).toEqual([0, 0, 1, 1, 2, 2, 3, 4, 4]);
  });
  it('chưa chọn lần nào thì mang sẵn kỹ năng đã mở theo thứ tự; chạm để bỏ, chạm để mang, hết ô thì thay kỹ năng mang lâu nhất', () => {
    const lv15 = starsToReach(15);
    expect(carriedSkills(starsToReach(4))).toEqual([]);
    expect(carriedSkills(lv15)).toEqual(['hanh-quan', 'bac-si']);
    expect(toggleCarry('hanh-quan', lv15)).toEqual(['bac-si']);
    expect(toggleCarry('tho-dia', lv15)).toEqual(['bac-si', 'tho-dia']);
    expect(toggleCarry('hanh-quan', lv15)).toEqual(['tho-dia', 'hanh-quan']); // hết ô: bỏ Bác sĩ thú y (mang lâu nhất)
    expect(toggleCarry('chan-quen', lv15)).toEqual(['tho-dia', 'hanh-quan']); // chưa mở thì không mang được
    expect(carriedSkills(lv15)).toEqual(['tho-dia', 'hanh-quan']);
  });
  it('lên cấp: kỹ năng vừa mở tự vào ô còn trống', () => {
    expect(carriedSkills(starsToReach(10))).toEqual(['hanh-quan']); // cấp 10: một ô
    toggleCarry('bac-si', starsToReach(10)); // hết ô: thay Hành quân gấp
    expect(carriedSkills(starsToReach(10))).toEqual(['bac-si']);
    carryNewSkills(10, starsToReach(15));
    expect(carriedSkills(starsToReach(15))).toEqual(['bac-si', 'tho-dia']);
  });
  it('màn 1, 2 vùng 1 không mang kỹ năng (D-080); ván ghi kỹ năng và vùng', () => {
    store.set('bay-thu-da-thang', JSON.stringify(STAGES.map(m => m.id)));
    expect(skillsFor(STAGES[0])).toEqual([]);
    expect(skillsFor(STAGES[3]).length).toBeGreaterThan(0);
    const s = stateFromMap(man4, null, ['hanh-quan']);
    expect(s).toMatchObject({ skills: ['hanh-quan'], skillUsed: [], region: 1 });
    expect(stateFromMap(man4, null).skills).toBeUndefined();
  });
});

describe('kỹ năng chủ động: mỗi trận một lần (D-235)', () => {
  it('Hành quân gấp: đội vừa gọi đi và đánh được ngay; lần hai thì không', () => {
    const s = board(['hanh-quan']);
    const lon = s.buildings[0];
    const u = buy(s, lon, 'kien')!;
    expect(moveUnit(s, u, 1, 0)).toBe(false); // vừa gọi: chưa đi được
    expect(skillReady(s, 'hanh-quan')).toBe(true);
    expect(useSkill(s, 'hanh-quan', u)).toBe(true);
    expect(moveUnit(s, u, 1, 1)).toBe(true);
    expect(skillReady(s, 'hanh-quan')).toBe(false);
    lon.x = 0; const v = buy(s, { ...lon }, 'kien');
    expect(v && useSkill(s, 'hanh-quan', v)).toBeFalsy();
  });
  it('không mang thì không dùng được; lượt địch cũng không dùng được', () => {
    const s = board([]);
    expect(useSkill(s, 'kho-du-tru')).toBe(false);
    const t = board(['kho-du-tru']);
    t.side = 'ngoai-vuon';
    expect(useSkill(t, 'kho-du-tru')).toBe(false);
  });
  it('Kho dự trữ: nhận ngay lương thực bằng thu nhập một lượt', () => {
    const s = board(['kho-du-tru'], [{ kind: 'nho', x: 3, y: 3, owner: 'trong-nha' }]);
    const before = s.food['trong-nha'];
    expect(incomeOf(s, 'trong-nha').food).toBe(3000 + 1000);
    expect(useSkill(s, 'kho-du-tru')).toBe(true);
    expect(s.food['trong-nha']).toBe(before + 4000);
    expect(useSkill(s, 'kho-du-tru')).toBe(false);
  });
  it('Tiếp tế xăng: nhận xăng của một vòng, không quá sức chứa', () => {
    const s = board(['tiep-te-xang'], [{ kind: 'xang', x: 3, y: 3, owner: 'trong-nha' }]);
    s.fuel['trong-nha'] = 10;
    expect(useSkill(s, 'tiep-te-xang')).toBe(true);
    expect(s.fuel['trong-nha']).toBe(10 + 10 + 20);
    const t = board(['tiep-te-xang'], [{ kind: 'xang', x: 3, y: 3, owner: 'trong-nha' }]);
    t.fuel['trong-nha'] = fuelMax(t, 'trong-nha') - 5;
    useSkill(t, 'tiep-te-xang');
    expect(t.fuel['trong-nha']).toBe(fuelMax(t, 'trong-nha'));
  });
  it('Đổi chỗ: hai đội sát nhau đổi chỗ, vẫn còn đi được; xa nhau hoặc ô không đứng được thì không', () => {
    const s = board(['doi-cho']);
    const a = spawn(s, 'kien', 'trong-nha', 4, 4), b = spawn(s, 'meo', 'trong-nha', 5, 4), c = spawn(s, 'kien', 'trong-nha', 7, 4);
    expect(canSwap(s, a, c)).toBe(false);
    s.terrain[4][6] = 'nuoc';
    const v = spawn(s, 'vet', 'trong-nha', 6, 4);
    expect(canSwap(s, b, v)).toBe(moveCost(s, 'Xích', 6, 4) !== null);
    expect(useSkill(s, 'doi-cho', a, b)).toBe(true);
    expect([a.x, b.x]).toEqual([5, 4]);
    expect(a.done || b.done).toBe(false);
    expect(moveUnit(s, a, 5, 5)).toBe(true);
  });
  it('Trạm tiền tiêu: nhà nhỏ gọi được một đội, một lần mỗi trận', () => {
    const plain = board([], [{ kind: 'nho', x: 3, y: 3, owner: 'trong-nha' }]);
    expect(buildable(plain, plain.buildings[2])).toEqual([]);
    const s = board(['tram-tien-tieu'], [{ kind: 'nho', x: 3, y: 3, owner: 'trong-nha' }, { kind: 'nho', x: 5, y: 3, owner: 'trong-nha' }]);
    const nho = s.buildings[2];
    expect(buildable(s, nho).some(o => o.id === 'kien')).toBe(true);
    expect(buy(s, nho, 'kien')).toBeTruthy();
    expect(s.skillUsed).toContain('tram-tien-tieu');
    expect(buildable(s, s.buildings[3])).toEqual([]);
    expect(buildable(s, s.buildings[0]).length).toBeGreaterThan(0); // nhà lớn vẫn gọi như thường
  });
});

describe('kỹ năng bị động (D-235)', () => {
  it('Bác sĩ thú y: trên nhà phe mình hồi tối đa 3 phần mười thay vì 2, vẫn trả lương thực', () => {
    const heal = (skills: string[]) => {
      const s = board(skills, [{ kind: 'to', x: 3, y: 3, owner: 'trong-nha' }]);
      const u = spawn(s, 'kien', 'trong-nha', 3, 3);
      u.hp = 30;
      startTurn(s);
      return u.hp;
    };
    expect(heal([])).toBe(30 + 60);
    expect(heal(['bac-si'])).toBe(30 + 90);
  });
  it('Thổ địa: đứng trên thảm (ô đặc trưng vùng 1) đánh mạnh thêm 10%; đứng trên sàn thì không', () => {
    const s = board(['tho-dia']);
    const a = spawn(s, 'kien', 'trong-nha', 4, 4), d = spawn(s, 'chuot-cong', 'ngoai-vuon', 5, 4);
    const san = rawDamage(s, a, d);
    s.terrain[4][4] = 'tham';
    expect(rawDamage(s, a, d)).toBeCloseTo(san * 1.1, 6);
    const e = spawn(s, 'chuot-cong', 'ngoai-vuon', 4, 5);
    const eSan = rawDamage(s, e, a);
    s.terrain[5][4] = 'tham';
    expect(rawDamage(s, e, a)).toBeCloseTo(eSan, 6); // địch đứng trên thảm không được cộng
  });
  it('Chân quen đường: thảm chỉ tốn 1 bước với xe jeep phe mình; địch vẫn tốn 2', () => {
    const s = board(['chan-quen']);
    for (let x = 0; x < 12; x++) s.terrain[4][x] = 'tham';
    const c = spawn(s, 'cho', 'trong-nha', 2, 4);
    expect(moveCost(s, 'Bánh', 3, 4, 'trong-nha')).toBe(1);
    expect(moveCost(s, 'Bánh', 3, 4, 'ngoai-vuon')).toBe(2);
    expect(reachable(s, c).get('8,4')).toBe(6);
    const t = board([]);
    for (let x = 0; x < 12; x++) t.terrain[4][x] = 'tham';
    expect(reachable(t, spawn(t, 'cho', 'trong-nha', 2, 4)).has('8,4')).toBe(false);
  });
  it('Đánh rồi lùi: xe jeep đi 2 bước, đánh, rồi lùi được tối đa 2 ô, lùi xong hết lượt', () => {
    const s = board(['danh-lui']);
    const c = spawn(s, 'cho', 'trong-nha', 2, 4), e = spawn(s, 'chuot-cong', 'ngoai-vuon', 5, 4);
    expect(moveUnit(s, c, 4, 4)).toBe(true);
    expect(attack(s, c, e, noDodge)).toBeTruthy();
    expect(c.lui).toBe(2);
    expect(moveUnit(s, c, 4, 1)).toBe(false); // 3 ô: quá xa
    expect(moveUnit(s, c, 3, 3)).toBe(true);
    expect(c.lui).toBeUndefined();
    expect(moveUnit(s, c, 3, 2)).toBe(false);
  });
  it('Đánh rồi lùi: đi 5 trong 6 bước thì chỉ lùi 1 ô; đi hết bước thì không lùi; không mang thì không lùi; xe tăng không có', () => {
    const s = board(['danh-lui']);
    const c = spawn(s, 'cho', 'trong-nha', 0, 4), e = spawn(s, 'chuot-cong', 'ngoai-vuon', 6, 4);
    moveUnit(s, c, 5, 4); attack(s, c, e, noDodge);
    expect(c.lui).toBe(1);
    const t = board(['danh-lui']);
    const c2 = spawn(t, 'cho', 'trong-nha', 0, 4), e2 = spawn(t, 'chuot-cong', 'ngoai-vuon', 7, 4);
    moveUnit(t, c2, 6, 4); attack(t, c2, e2, noDodge);
    expect(c2.lui).toBeUndefined();
    const p = board([]);
    const c3 = spawn(p, 'cho', 'trong-nha', 4, 4), e3 = spawn(p, 'chuot-cong', 'ngoai-vuon', 5, 4);
    attack(p, c3, e3, noDodge);
    expect(c3.lui).toBeUndefined();
    const q = board(['danh-lui']);
    const m = spawn(q, 'meo', 'trong-nha', 4, 4), e4 = spawn(q, 'chuot-cong', 'ngoai-vuon', 5, 4);
    attack(q, m, e4, noDodge);
    expect(m.lui).toBeUndefined();
  });
  it('Chở khéo: máy bay vận chuyển phe mình +1 bước; Cắn trả: sức đánh trả +20, tối đa 100', () => {
    stateFromMap(man4, null, ['cho-kheo', 'can-tra']);
    expect(speciesById('bo-cau').buoc).toBe(8);
    expect(speciesById('ngong').buoc).toBe(7);
    expect(speciesById('cho').phan).toBe(90);
    expect(speciesById('kien').phan).toBe(100);
    expect(speciesById('soc').phan).toBe(70);
    stateFromMap(man4, null);
    expect(speciesById('bo-cau').buoc).toBe(7);
    expect(speciesById('cho').phan).toBe(70);
  });
  it('Băng bó: đứng yên cả lượt thì đầu lượt sau hồi 1 phần mười máu miễn phí; đã đi thì không', () => {
    const s = board(['bang-bo']);
    const a = spawn(s, 'kien', 'trong-nha', 4, 4), b = spawn(s, 'kien', 'trong-nha', 6, 4);
    a.hp = b.hp = 100;
    moveUnit(s, b, 6, 5);
    const food = s.food['trong-nha'];
    endTurn(s); // sang lượt địch
    endTurn(s); // về lượt mình
    expect(a.hp).toBe(100 + maxHp(speciesById('kien')) / 10);
    expect(b.hp).toBe(100);
    expect(s.food['trong-nha']).toBe(food + incomeOf(s, 'trong-nha').food);
  });
  it('Phục kích: đội đứng yên cả lượt trước, lần đầu bị đánh thì ra đòn trước; lần sau đánh trả như thường', () => {
    const s = board(['phuc-kich']);
    const k = spawn(s, 'kien', 'trong-nha', 4, 4);
    const e1 = spawn(s, 'chuot-cong', 'ngoai-vuon', 5, 4), e2 = spawn(s, 'chuot-cong', 'ngoai-vuon', 4, 5);
    endTurn(s); // lượt mình đứng yên: sang lượt địch
    expect(k.yen).toBe(true);
    const full = e1.hp;
    const r = attack(s, e1, k, noDodge)!;
    expect(r.ambush).toBe(true);
    expect(r.back!.dmg).toBeGreaterThan(0);
    // đòn đánh của chuột ra sau, khi đã mất máu, nên nhẹ hơn đòn của chuột thứ hai còn đủ máu? Chỉ cần đòn phục kích đã trúng trước:
    expect(e1.hp).toBe(full - r.back!.dmg);
    const r2 = attack(s, e2, k, noDodge)!;
    expect(r2.ambush).toBeUndefined();
  });
  it('Phục kích: đã đi trong lượt trước thì không phục kích; không mang thì không', () => {
    const s = board(['phuc-kich']);
    const k = spawn(s, 'kien', 'trong-nha', 3, 4), e = spawn(s, 'chuot-cong', 'ngoai-vuon', 5, 4);
    moveUnit(s, k, 4, 4);
    endTurn(s);
    expect(attack(s, e, k, noDodge)!.ambush).toBeUndefined();
    const t = board([]);
    const k2 = spawn(t, 'kien', 'trong-nha', 4, 4), e2 = spawn(t, 'chuot-cong', 'ngoai-vuon', 5, 4);
    endTurn(t);
    expect(attack(t, e2, k2, noDodge)!.ambush).toBeUndefined();
  });
  it('Phục kích: chuột đánh trước thì kiến mất máu nhiều hơn khi kiến được phục kích', () => {
    const lost = (skills: string[]) => {
      const s = board(skills);
      const k = spawn(s, 'kien', 'trong-nha', 4, 4), e = spawn(s, 'chuot-cong', 'ngoai-vuon', 5, 4);
      endTurn(s);
      attack(s, e, k, noDodge);
      return maxHp(speciesById('kien')) - k.hp;
    };
    expect(lost(['phuc-kich'])).toBeLessThan(lost([]));
  });
  it('Mắt cú: có sương mù thì nhìn xa thêm 1 ô; không sương mù không đổi', () => {
    const s = board(['mat-cu']);
    const k = spawn(s, 'kien', 'trong-nha', 4, 4);
    const base = visionOf(s, k);
    s.fog = true;
    expect(visionOf(s, k)).toBe(base + 1);
    const e = spawn(s, 'chuot-cong', 'ngoai-vuon', 6, 4);
    expect(visionOf(s, e)).toBe(base);
  });
});
