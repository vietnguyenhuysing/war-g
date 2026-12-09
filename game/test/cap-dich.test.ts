// Cấp địch (D-082, D-108): quân địch cộng máu và Công theo cấp, cấp theo bản độ khó và vùng; chỉ quân thường, không trùm, không phe mình.
import { describe, expect, it } from 'vitest';
import { RULES, SPECIES, applyCapDich, capDichPhanTram, setBoost, speciesById } from '../src/core/data';
import { CAP_DICH, capDichOf } from '../src/core/mapdef';
import { STAGES, newGame, stageTier } from '../src/core/maps';

const [man1, man2, man3, man4, man5] = STAGES;
const mauTong = (id: string) => { const s = speciesById(id); return Math.round(s.con * s.mauCon); };

describe('cấp địch theo bản độ khó và vùng', () => {
  it('màn 1 đến 3 vùng 1 (không có độ khó) là cấp 1; từ màn 4 là 1, 3, 5 cho Thường, Khó, Siêu khó (D-108)', () => {
    expect([man1, man2, man3].map(capDichOf)).toEqual([1, 1, 1]);
    expect(['thuong', 'kho', 'sieu-kho'].map(t => capDichOf(stageTier(man4, t as 'thuong')))).toEqual([1, 3, 5]);
    expect(['thuong', 'kho', 'sieu-kho'].map(t => capDichOf(stageTier(man5, t as 'thuong')))).toEqual([1, 3, 5]);
  });
  it('vùng sau cấp tăng dần theo bảng D-108; bản đồ ghi capDich riêng thì theo bản đồ', () => {
    expect(capDichOf({ region: 5, stage: 4, variant: 'chung' })).toBe(2);
    expect(capDichOf({ region: 5, stage: 4, variant: 'sieu-kho' })).toBe(6);
    expect(capDichOf({ region: 20, stage: 9, variant: 'kho' })).toBe(11);
    expect(capDichOf({ region: 1, stage: 6, variant: 'chung', capDich: 4 })).toBe(4);
    expect(capDichOf({ region: 1, stage: 2, variant: 'chung', capDich: 3 }), 'ghi riêng thì cả màn làm quen cũng theo').toBe(3);
    for (const [r, row] of Object.entries(CAP_DICH)) expect(row[0] <= row[1] && row[1] <= row[2], `vùng ${r}: cấp tăng theo bản`).toBe(true);
    expect(Object.keys(CAP_DICH)).toHaveLength(20);
  });
});

describe('cấp địch cộng vào quân địch', () => {
  it('mỗi cấp trên 1 cộng 3% máu và Công; Thủ, giá, bước không đổi', () => {
    expect(capDichPhanTram(1)).toBe(0);
    expect(capDichPhanTram(3)).toBeCloseTo(2 * RULES.capDichPhan);
    const g = SPECIES.find(s => s.id === 'chuot-cong')!, c = applyCapDich(g, 3);
    expect(Math.round(c.con * c.mauCon)).toBe(Math.round(g.con * g.mauCon * 1.06)); // chuột 300 máu thành 318
    expect(c.cong).toBeCloseTo(g.cong * 1.06, 2);
    expect([c.thu, c.gia, c.buoc, c.con]).toEqual([g.thu, g.gia, g.buoc, g.con]);
  });
  it('dựng ván bản Khó: quân địch cấp 3, quân mình không đổi; dựng ván bản Thường ngay sau thì về số gốc', () => {
    const goc = { dich: mauTong('chuot-cong'), ta: mauTong('kien') };
    const khoState = newGame(stageTier(man4, 'kho'));
    expect(khoState.capDich).toBe(3);
    expect(mauTong('chuot-cong')).toBe(Math.round(goc.dich * 1.06));
    expect(mauTong('kien'), 'quân phe mình không cộng cấp địch').toBe(goc.ta);
    const s2 = newGame(stageTier(man4, 'sieu-kho'));
    expect(s2.capDich).toBe(5);
    expect(mauTong('chuot-cong')).toBe(Math.round(goc.dich * 1.12));
    const thuongState = newGame(man4);
    expect(thuongState.capDich, 'cấp 1 không ghi vào ván').toBeUndefined();
    expect(mauTong('chuot-cong'), 'không rò sang ván sau').toBe(goc.dich);
  });
  it('trùm không cộng cấp địch (bộ số đặt tay)', () => {
    const goc = SPECIES.find(s => s.boss)!;
    setBoost(null, [], 5);
    expect(speciesById(goc.id)).toEqual(goc);
    setBoost(null, [], 1);
  });
  it('ván lưu mở lại giữ cấp cũ: setBoost với capDich của ván', () => {
    const goc = mauTong('soc');
    setBoost(undefined, undefined, 5);
    expect(mauTong('soc')).toBe(Math.round(goc * 1.12));
    setBoost(undefined, undefined, undefined);
    expect(mauTong('soc')).toBe(goc);
  });
  it('bản Siêu khó (cấp 5) máu chuột cao hơn bản Thường (cấp 1)', () => {
    newGame(man4);
    const base = speciesById('chuot-cong').mauCon * speciesById('chuot-cong').con;
    newGame(stageTier(man4, 'sieu-kho'));
    const up = speciesById('chuot-cong').mauCon * speciesById('chuot-cong').con;
    expect(up).toBeGreaterThan(base);
    newGame(man4);
  });
});
