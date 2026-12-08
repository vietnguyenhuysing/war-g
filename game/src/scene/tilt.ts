/**
 * Sa bàn nghiêng (D-245, D-253): mặt bàn nghiêng có phối cảnh, hàng xa hẹp hơn.
 * Nhìn chính giữa, ô gần như vuông như game gốc (D-263): hai cạnh bàn xiên đều, hàng vẫn nằm ngang.
 * "Phẳng" là toạ độ nhìn thẳng từ trên xuống (ô × TILE); "bàn" là chỗ điểm đó hiện ra sau khi nghiêng.
 * Phần tính thuần, không dính tới Phaser.
 */

export const FLAT_KEY = 'bay-thu-sa-ban-phang'; // '1' khi người chơi chọn nhìn phẳng ở Cài đặt của sảnh (mặc định nghiêng)
export const TILT = 0.5; // độ nghiêng đã chốt: 50%
export const VANISH = 0.5; // điểm tụ theo bề ngang bản đồ: 0.5 là nhìn chính giữa, 1 là thẳng theo cạnh phải

export interface Tilt {
  /** Điểm phẳng (x, y) hiện ở đâu trên bàn; s là độ thu nhỏ của hàng đó. */
  proj(x: number, y: number): { x: number; y: number; s: number };
  /** Ngược lại: điểm trên bàn là điểm phẳng nào. */
  flat(x: number, y: number): { x: number; y: number };
}

/** w, h là cỡ phẳng của bản đồ; t là độ nghiêng 0..1 (0 là nhìn thẳng, không đổi gì); vanish là điểm tụ theo bề ngang. */
export function makeTilt(w: number, h: number, t: number, vanish = VANISH): Tilt {
  const cx = w * vanish;
  const far = 1 - 0.32 * t; // hàng xa nhất hẹp còn chừng này (50%: 84%)
  const low = 1 - 0.14 * t; // cả bàn thấp còn chừng này (50%: 93%); ép lùn nhiều thì quân đè lên nhau (D-263)
  const d = 1 - far, mean = far + d / 2;
  const scale = (y: number) => far + d * (y / h);
  return {
    proj(x, y) {
      const v = y / h, s = scale(y);
      return { x: cx + (x - cx) * s, y: (low * h * (far * v + (d * v * v) / 2)) / mean, s };
    },
    flat(x, y) {
      const c = (y * mean) / (low * h);
      const v = d < 1e-9 ? c / far : (-far + Math.sqrt(Math.max(0, far * far + 2 * d * c))) / d;
      const fy = v * h;
      return { x: cx + (x - cx) / scale(fy), y: fy };
    },
  };
}
