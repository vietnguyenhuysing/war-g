import { describe, expect, it } from 'vitest';
import { makeTilt, TILT, VANISH } from '../src/scene/tilt';

const W = 12 * 88, H = 14 * 88;

describe('sa bàn nghiêng', () => {
  it('độ nghiêng 0 thì không đổi gì', () => {
    const t = makeTilt(W, H, 0);
    expect(t.proj(100, 300)).toEqual({ x: 100, y: 300, s: 1 });
    expect(t.flat(100, 300)).toEqual({ x: 100, y: 300 });
  });
  it('nghiêng 50%: bàn thấp còn 93% cho ô gần như vuông, hàng xa hẹp còn 84%', () => {
    const t = makeTilt(W, H, TILT);
    expect(t.proj(0, H).y).toBeCloseTo(0.93 * H);
    expect(t.proj(0, 0).s).toBeCloseTo(0.84);
    expect(t.proj(0, H).s).toBeCloseTo(1);
  });
  it('nhìn chính giữa (D-263): hai cạnh bàn xiên đều vào ở hàng xa', () => {
    const t = makeTilt(W, H, TILT, VANISH);
    expect(t.proj(0, 0).x).toBeCloseTo(0.08 * W);
    expect(t.proj(W, 0).x).toBeCloseTo(0.92 * W);
    expect(t.proj(0, H).x).toBeCloseTo(0);
    expect(t.proj(W / 2, 400).x).toBeCloseTo(W / 2);
  });
  it('chiếu rồi lật ngược lại thì về đúng điểm cũ, kể cả ngoài mép bản đồ', () => {
    const t = makeTilt(W, H, TILT);
    for (const [x, y] of [[0, 0], [W, H], [300, 700], [-200, -250], [W + 200, H + 250]]) {
      const p = t.proj(x, y), f = t.flat(p.x, p.y);
      expect(f.x).toBeCloseTo(x, 6);
      expect(f.y).toBeCloseTo(y, 6);
    }
  });
});
