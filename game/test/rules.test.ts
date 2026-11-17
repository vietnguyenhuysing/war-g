import { describe, expect, it } from 'vitest';
import { newGame } from '../src/core/maps';
import { attack, buildingAt, buy, capture, endTurn, forecast, moveUnit, reachable, soCon, spawn, State, unitAt } from '../src/core/rules';

const noDodge = () => 0.999;
const blank = (): State => {
  const s = newGame();
  s.units = [];
  return s;
};

describe('sát thương (chi-so-dot-dau.md phần 4)', () => {
  it('kiến bắn chuột trên sàn, chuột phản đòn', () => {
    const s = blank();
    const k = spawn(s, 'kien', 'trong-nha', 0, 3);
    const c = spawn(s, 'chuot-cong', 'ngoai-vuon', 0, 4);
    attack(s, k, c, noDodge);
    // 30 x 5 x 100% x (100 - 20)% = 120; chuột còn 135 (8 con); trả 8 x 17 x 100% x 90% = 122
    expect(c.hp).toBe(135);
    expect(soCon(c)).toBe(8);
    expect(k.hp).toBe(300 - 122);
  });
  it('mèo bắn sóc mất 87% máu (khắc chế 120%)', () => {
    const s = blank();
    const m = spawn(s, 'meo', 'trong-nha', 0, 3);
    const so = spawn(s, 'soc', 'ngoai-vuon', 0, 4);
    const f = forecast(s, m, so);
    expect(f.dmg).toBe(234);
    expect(f.pct).toBe(87);
  });
  it('xe tăng xuyên che chắn nhà', () => {
    const s = blank();
    const m = spawn(s, 'meo', 'trong-nha', 1, 2);
    const c = spawn(s, 'chuot-cong', 'ngoai-vuon', 1, 1); // đứng trên nhà nhỏ (Thủ +10)
    expect(forecast(s, m, c).dmg).toBe(Math.round(3 * 65 * 0.8 * 0.8)); // nhà +10 bị xuyên hết, còn Thủ gốc 20
  });
  it('né được thì giảm sát thương, rồi về tỷ lệ gốc', () => {
    const s = blank();
    const k = spawn(s, 'kien', 'trong-nha', 0, 3);
    const so = spawn(s, 'soc', 'ngoai-vuon', 0, 4);
    attack(s, k, so, () => 0); // luôn né
    expect(so.ne).toBe(15);
  });
});

describe('di chuyển', () => {
  it('xe bánh không vào đồ đạc, bộ binh leo được', () => {
    const s = newGame();
    const cho = unitAt(s, 5, 9)!;
    const kien = unitAt(s, 3, 9)!;
    expect(reachable(s, cho).has('5,7')).toBe(false); // kệ
    expect(reachable(s, kien).has('2,7')).toBe(false); // 3 bước: 1 sàn + 3 đồ đạc > 3
    expect(reachable(s, kien).has('3,6')).toBe(true);
  });
});

describe('chiếm nhà, gọi quân, lượt', () => {
  it('kiến chiếm nhà nhỏ trong 2 lượt; rời ô thì máu nhà đầy lại', () => {
    const s = blank();
    const k = spawn(s, 'kien', 'trong-nha', 1, 1);
    capture(s, k);
    expect(buildingAt(s, 1, 1)!.hp).toBe(15);
    endTurn(s); endTurn(s);
    capture(s, k);
    expect(buildingAt(s, 1, 1)!.owner).toBe('trong-nha');
  });
  it('rời ô đang chiếm thì nhà đầy máu lại', () => {
    const s = blank();
    const k = spawn(s, 'kien', 'trong-nha', 1, 1);
    capture(s, k);
    endTurn(s); endTurn(s);
    moveUnit(s, k, 1, 2);
    expect(buildingAt(s, 1, 1)!.hp).toBe(45);
  });
  it('chiếm nốt nhà cuối cùng thì thắng', () => {
    const s = blank();
    for (const b of s.buildings) b.owner = 'trong-nha';
    const last = buildingAt(s, 1, 1)!;
    last.owner = 'ngoai-vuon';
    last.hp = 10;
    const k = spawn(s, 'kien', 'trong-nha', 1, 1);
    capture(s, k);
    expect(s.winner).toBe('trong-nha');
  });
  it('đứng trên nhà mình thì đầu lượt hồi 2 phần mười máu, tốn 10% giá mỗi phần mười', () => {
    const s = blank();
    const k = spawn(s, 'kien', 'trong-nha', 6, 9);
    k.hp = 100;
    endTurn(s);
    const food = s.food['trong-nha'];
    endTurn(s);
    expect(k.hp).toBe(160);
    expect(s.food['trong-nha']).toBe(food + 4000 - 200);
  });
  it('lượt 1 nhận lương thực từ nhà; quân mới gọi phải chờ lượt sau', () => {
    const s = newGame();
    expect(s.food['trong-nha']).toBe(4000); // nhà lớn 3.000 + nhà nhỏ 1.000
    expect(s.fuel['trong-nha']).toBe(10);
    s.units = s.units.filter(u => !(u.x === 4 && u.y === 10));
    const u = buy(s, buildingAt(s, 4, 10)!, 'kien')!;
    expect(u).toBeTruthy();
    expect(moveUnit(s, u, 4, 9)).toBe(false);
  });
});
