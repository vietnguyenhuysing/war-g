// Bản đồ thu nhỏ mặc định ẩn (D-138): chủ dự án thấy nó che một góc bản đồ mà không cần. Bật lại trong menu ⋯, game nhớ lựa chọn.
import { expect, test } from '@playwright/test';
import { expectMode, openGame, settle, tapCenter, tapMenu, tapMore } from './helpers';

const shown = (page: any) => page.evaluate(() => !!(window as any).__game.scene.getScene('battle').mini);

test('mặc định không có bản đồ thu nhỏ; bật trong menu ⋯ thì hiện, tải lại vẫn nhớ; tắt thì ẩn', async ({ page }) => {
  await openGame(page);
  await expectMode(page, 'handoff');
  await tapCenter(page);
  await expectMode(page, 'idle');
  expect(await shown(page), 'mặc định ẩn').toBe(false);
  await tapMore(page);
  await expectMode(page, 'menu');
  await tapMenu(page, 0, 6); // "Hiện bản đồ thu nhỏ"
  await expectMode(page, 'idle');
  expect(await shown(page), 'bật trong menu').toBe(true);
  await page.reload();
  await page.waitForFunction(() => !!(window as any).__game?.scene.getScene('battle')?.s);
  await expectMode(page, 'handoff');
  await settle(page); // màn chuyền máy vừa vẽ: chờ nó nhận chạm được
  await tapCenter(page);
  await expectMode(page, 'idle');
  await expect.poll(() => shown(page), { message: 'tải lại vẫn nhớ' }).toBe(true);
  await tapMore(page);
  await expectMode(page, 'menu');
  await tapMenu(page, 0, 6); // "Ẩn bản đồ thu nhỏ"
  await expectMode(page, 'idle');
  await expect.poll(() => shown(page), { message: 'tắt thì ẩn' }).toBe(false);
});
