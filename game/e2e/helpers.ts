// Hàm hỗ trợ cho bài thử giao diện: game vẽ trên canvas nên không có nút HTML để tìm theo chữ.
// Chạm theo ô bản đồ hoặc theo vị trí nút, tính từ số đo bố cục mà game đưa ra (BattleScene.layoutInfo, chỉ có khi chạy dev).
import { Page, expect } from '@playwright/test';

export interface Snap {
  side: string;
  mode: string;
  round: number;
  food: Record<string, number>;
  units: { sp: string; side: string; x: number; y: number; hp: number; done: boolean; fresh: boolean }[];
}

/** Mở game, chờ cảnh trận sẵn sàng. */
export async function openGame(page: Page, url = '/') {
  await page.goto(url);
  await page.waitForFunction(() => {
    const g = (window as any).__game;
    return !!g && !!g.scene.getScene('battle')?.s;
  });
}

/** Trạng thái trận rút gọn để so sánh. */
export const snap = (page: Page): Promise<Snap> =>
  page.evaluate(() => {
    const sc = (window as any).__game.scene.getScene('battle');
    return {
      side: sc.s.side, mode: sc.mode.k, round: sc.s.round, food: { ...sc.s.food },
      units: sc.s.units.map((u: any) => ({ sp: u.sp, side: u.side, x: u.x, y: u.y, hp: u.hp, done: u.done, fresh: u.fresh })),
    };
  });

/** Đổi toạ độ game (đơn vị 720 x H) ra toạ độ trang. */
async function gameToPage(page: Page, gx: number, gy: number) {
  return page.evaluate(([x, y]) => {
    const g = (window as any).__game;
    const r = g.canvas.getBoundingClientRect();
    return { x: r.left + (x * r.width) / g.scale.width, y: r.top + (y * r.height) / g.scale.height };
  }, [gx, gy]);
}

/** Chạm vào giữa một ô bản đồ (cuộn khung nhìn tới ô đó trước nếu cần). */
export async function tapTile(page: Page, x: number, y: number) {
  const p = await page.evaluate(([tx, ty]) => {
    const g = (window as any).__game, sc = g.scene.getScene('battle'), L = sc.layoutInfo(), cam = sc.cameras.main;
    const wx = (tx + 0.5) * L.TILE, wy = (ty + 0.5) * L.TILE, v = cam.worldView;
    if (wx < v.x + L.TILE / 2 || wx > v.right - L.TILE / 2 || wy < v.y + L.TILE / 2 || wy > v.bottom - L.TILE / 2) cam.centerOn(wx, wy);
    cam.preRender();
    const v2 = cam.worldView;
    const gx = L.BX + (wx - v2.x) * cam.zoom, gy = L.BY + (wy - v2.y) * cam.zoom;
    const r = g.canvas.getBoundingClientRect();
    return { x: r.left + (gx * r.width) / g.scale.width, y: r.top + (gy * r.height) / g.scale.height };
  }, [x, y]);
  await page.mouse.click(p.x, p.y);
}

/** Chạm nút thứ i trong hàng nút dưới cùng có n nút chia đều (hàng việc của đơn vị). */
export async function tapRow(page: Page, i: number, n: number) {
  const L = await page.evaluate(() => (window as any).__game.scene.getScene('battle').layoutInfo());
  const w = (L.VW - 12 * (n - 1)) / n;
  const p = await gameToPage(page, L.BX + i * (w + 12) + w / 2, L.H - L.GAP - L.BTN_H / 2);
  await page.mouse.click(p.x, p.y);
}

/** Hàng nút thường: Hoàn tác (trái) và Kết thúc lượt (phải). */
export async function tapEndTurn(page: Page) {
  const L = await page.evaluate(() => (window as any).__game.scene.getScene('battle').layoutInfo());
  const p = await gameToPage(page, L.BX + 262 + (L.VW - 262) / 2, L.H - L.GAP - L.BTN_H / 2);
  await page.mouse.click(p.x, p.y);
}

/** Chạm giữa màn hình (bỏ màn chuyền máy). */
export async function tapCenter(page: Page) {
  const L = await page.evaluate(() => (window as any).__game.scene.getScene('battle').layoutInfo());
  const p = await gameToPage(page, L.W / 2, L.H / 2);
  await page.mouse.click(p.x, p.y);
}

/** Chạm món thứ i trong bảng gọi quân có n món. */
export async function tapBuyItem(page: Page, i: number, n: number) {
  const L = await page.evaluate(() => (window as any).__game.scene.getScene('battle').layoutInfo());
  const top = Math.max(L.BY + 20, L.H - L.BTN_H - L.GAP - (110 + n * 108) - 120);
  const p = await gameToPage(page, L.W / 2, top + 80 + i * 108 + 48);
  await page.mouse.click(p.x, p.y);
}

/** Đặt sẵn tình huống bằng cách sửa trạng thái trận (chỉ dùng để dựng thế cờ, không thay cho thao tác). */
export const setup = (page: Page, fn: string) =>
  page.evaluate((code) => {
    const sc = (window as any).__game.scene.getScene('battle');
    new Function('sc', code)(sc);
    sc.redraw();
  }, fn);

export async function expectMode(page: Page, mode: string) {
  await expect.poll(async () => (await snap(page)).mode).toBe(mode);
}
