// Tự kết thúc lượt khi hết việc (I-843): quân cuối hành động xong, không gọi được quân nào thì lượt tự sang phe kia.
import { expect, test } from '@playwright/test';
import { expectMode, gameToPage, openGame, settle, setup, snap, tapCenter, tapEndTurn, tapRow, tapTile } from './helpers';

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  (page as any).errors = errors;
  await openGame(page);
  await expectMode(page, 'handoff');
  await tapCenter(page); // bỏ màn chuyền máy
  await expectMode(page, 'idle');
  // chỉ còn con mèo ở ô (5, 13); chờ ngắn cho bài thử nhanh
  await setup(page, `sc.s.units = sc.s.units.filter(u => u.side !== 'trong-nha' || (u.x === 5 && u.y === 13)); sc.constructor.autoEndMs = 300;`);
});

test.afterEach(async ({ page }) => {
  expect((page as any).errors, 'lỗi JavaScript trên trang').toEqual([]);
});

const moveAndWait = async (page: import('@playwright/test').Page) => {
  await tapTile(page, 5, 13); // mèo
  await expectMode(page, 'select');
  await tapTile(page, 5, 11);
  await expectMode(page, 'action');
  await tapRow(page, 0, 2); // Chờ
};

test('quân cuối đi xong, hết lương thực để gọi quân: lượt tự kết thúc', async ({ page }) => {
  await setup(page, `sc.s.food['trong-nha'] = 0;`);
  await moveAndWait(page);
  await expectMode(page, 'handoff');
  expect((await snap(page)).side).toBe('ngoai-vuon');
});

test('còn gọi được quân thì không tự kết thúc lượt', async ({ page }) => {
  await setup(page, `sc.s.food['trong-nha'] = 99999; sc.s.fuel['trong-nha'] = 300;`);
  await moveAndWait(page);
  await page.waitForTimeout(800);
  const s = await snap(page);
  expect(s.side).toBe('trong-nha');
  expect(s.mode).toBe('idle');
});

test('hoàn tác trong lúc chờ thì thôi tự kết thúc lượt', async ({ page }) => {
  await setup(page, `sc.s.food['trong-nha'] = 0; sc.constructor.autoEndMs = 2000;`);
  await moveAndWait(page);
  const L = await page.evaluate(() => (window as any).__game.scene.getScene('battle').layoutInfo());
  const p = await gameToPage(page, L.BX + 75, L.H - L.GAP - L.BTN_H / 2); // nút Hoàn tác (trái hàng nút thường)
  await page.mouse.click(p.x, p.y);
  await settle(page);
  await page.waitForTimeout(2500);
  const s = await snap(page);
  expect(s.side).toBe('trong-nha');
  expect(s.units.find(u => u.sp === 'meo' && u.side === 'trong-nha')?.done, 'mèo được đi lại').toBe(false);
  await tapEndTurn(page); // bấm tay vẫn được
});
