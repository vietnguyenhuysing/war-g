import Phaser from 'phaser';
import type { Tilt } from './tilt';

/**
 * Mặt bàn nghiêng (D-253): vẽ mặt đất phẳng vào một tấm hình, cắt thành dải ngang mỏng,
 * đặt từng dải đúng chỗ và bóp theo hàng của nó. ground bị huỷ sau khi vẽ xong.
 * flatW, flatH là cỡ phẳng của bản đồ; pad là lề quanh bản đồ cho khung bàn; persp tính theo cùng cỡ phẳng đó.
 */
export function tiltStrips(scene: Phaser.Scene, key: string, ground: Phaser.GameObjects.Container, flatW: number, flatH: number, pad: number, strip: number, persp: Tilt, place: (img: Phaser.GameObjects.Image, i: number) => void) {
  const w = flatW + 2 * pad, h = flatH + 2 * pad, mid = flatW / 2;
  let tex = scene.textures.exists(key) ? scene.textures.get(key) as Phaser.Textures.DynamicTexture : null;
  if (tex && (tex.source[0].width !== w || tex.source[0].height !== h)) { scene.textures.remove(key); tex = null; }
  if (!tex) {
    tex = scene.textures.addDynamicTexture(key, w, h)!;
    for (let i = 0; i * strip < h; i++) tex.add(i, 0, 0, i * strip, w, Math.min(strip, h - i * strip));
  }
  tex.clear();
  tex.draw(ground, pad, pad);
  ground.destroy();
  for (let i = 0; i * strip < h; i++) {
    const y = i * strip - pad, sh = Math.min(strip, h - i * strip);
    const top = persp.proj(mid, y).y, bottom = persp.proj(mid, y + sh).y, c = persp.proj(mid, y + sh / 2);
    place(scene.add.image(c.x, top, key, i).setOrigin(0.5, 0).setDisplaySize(w * c.s, bottom - top + 0.7), i);
  }
}
