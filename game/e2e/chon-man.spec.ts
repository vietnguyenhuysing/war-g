// Chọn màn ở menu ⋯, mỗi màn một ván lưu riêng, thắng thì sang màn sau (D-134).
import { test, expect, Page } from '@playwright/test';
import { expectMode, gameToPage, openGame, settle, setup, snap, tapMenu, tapMore, tapRow, tapTile } from './helpers';

const mapName = (page: Page) => page.evaluate(() => (window as any).__game.scene.getScene('battle').s.name as string);

/** Mở danh sách màn rồi chạm màn thứ i (0 là màn 1). Danh sách có 4 màn và nút Đóng, xếp như menu ⋯ 5 mục. */
async function pickStage(page: Page, i: number) {
  await tapMore(page);
  await expectMode(page, 'menu');
  await tapMenu(page, 2, 5); // "Chọn màn"
  await expectMode(page, 'stages');
  await tapMenu(page, i, 5);
}

test('menu ⋯ → Chọn màn: vào màn 1 với 3 đội kiến và 1 đội chuột', async ({ page }) => {
  await openGame(page, '/?ai=1&aiMs=0');
  await pickStage(page, 0);
  await expectMode(page, 'idle');
  expect(await mapName(page)).toBe('Bát cơm trống trơn');
  const s = await snap(page);
  expect(s.units.filter(u => u.sp === 'kien')).toHaveLength(3);
  expect(s.units.filter(u => u.sp === 'chuot-cong')).toHaveLength(1);
  expect(s.round).toBe(1);
});

test('đổi màn rồi quay lại thì ván dở của màn cũ vẫn còn', async ({ page }) => {
  await openGame(page, '/?ai=1&aiMs=0');
  await pickStage(page, 0);
  await expectMode(page, 'idle');
  await tapTile(page, 2, 7); // kiến
  await tapTile(page, 2, 6);
  await tapRow(page, 0, 2); // Chờ
  expect((await snap(page)).units.some(u => u.sp === 'kien' && u.x === 2 && u.y === 6 && u.done)).toBe(true);
  await pickStage(page, 1); // màn 2
  await expectMode(page, 'idle');
  expect(await mapName(page)).toBe('Tranh bàn ăn');
  await pickStage(page, 0); // về màn 1
  await expectMode(page, 'idle');
  expect(await mapName(page)).toBe('Bát cơm trống trơn');
  expect((await snap(page)).units.some(u => u.sp === 'kien' && u.x === 2 && u.y === 6 && u.done), 'ván dở của màn 1').toBe(true);
});

test('thắng màn 1 thì có nút sang màn 2', async ({ page }) => {
  await openGame(page, '/?ai=1&aiMs=0');
  await pickStage(page, 0);
  await expectMode(page, 'idle');
  await setup(page, `sc.s.winner = 'trong-nha';`);
  await page.evaluate(() => (window as any).__game.scene.getScene('battle').wake()); // vòng vẽ có thể đang nghỉ: cho vẽ thêm để nút mới nhận chạm
  await settle(page);
  const L = await page.evaluate(() => (window as any).__game.scene.getScene('battle').layoutInfo());
  const p = await gameToPage(page, L.W / 2 + 20 + 140, L.H - L.BTN_H - L.GAP - 40 + L.BTN_H / 2); // nút "▶ Màn 2" bên phải
  await page.mouse.click(p.x, p.y);
  await settle(page);
  await expect.poll(() => mapName(page)).toBe('Tranh bàn ăn');
  const s = await snap(page);
  expect(s.round).toBe(1);
  expect(s.units.map(u => u.sp).sort()).toEqual(['chuot-cong', 'kien']);
});
