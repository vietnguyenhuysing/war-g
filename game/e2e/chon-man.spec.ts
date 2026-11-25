// Chọn màn ở menu ⋯, mỗi màn một ván lưu riêng, thắng thì sang màn sau (D-134).
import { test, expect, Page } from '@playwright/test';
import { expectMode, gameToPage, openGame, settle, setup, snap, tapMenu, tapMore, tapRow, tapTile } from './helpers';

const mapName = (page: Page) => page.evaluate(() => (window as any).__game.scene.getScene('battle').s.name as string);

/** Mở danh sách màn rồi chạm màn thứ i (0 là màn 1). */
async function pickStage(page: Page, i: number) {
  await tapMore(page);
  await expectMode(page, 'menu');
  await tapMenu(page, 2, 5); // "Chọn màn"
  await expectMode(page, 'stages');
  await settle(page);
  // danh sách 10 màn xếp hai cột (D-145): chạm giữa nút thứ i theo chỗ game ghi lại
  const r = await page.evaluate((k) => (window as any).__game.scene.getScene('battle').stageRects[k], i);
  const p = await gameToPage(page, r.x + r.w / 2, r.y + r.h / 2);
  await page.mouse.click(p.x, p.y);
  await settle(page);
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
  // Màn 1 có dắt tay ở vòng 1 (D-159): làm theo bước đầu, đội kiến được chỉ đi tới sát chuột rồi đánh
  const g = await page.evaluate(() => { const x = (window as any).__game.scene.getScene('battle').guide; return { fx: x.unit.x, fy: x.unit.y, tx: x.step.to.x, ty: x.step.to.y }; });
  await tapTile(page, g.fx, g.fy);
  await tapTile(page, g.tx, g.ty);
  await tapRow(page, 0, 1); // Đánh
  await tapRow(page, 0, 1); // Đánh!
  const moved = (u: { sp: string; x: number; y: number; done: boolean }) => u.sp === 'kien' && u.x === g.tx && u.y === g.ty && u.done;
  expect((await snap(page)).units.some(moved)).toBe(true);
  await pickStage(page, 1); // màn 2
  await expectMode(page, 'idle');
  expect(await mapName(page)).toBe('Tranh bàn ăn');
  await pickStage(page, 0); // về màn 1
  await expectMode(page, 'idle');
  expect(await mapName(page)).toBe('Bát cơm trống trơn');
  expect((await snap(page)).units.some(moved), 'ván dở của màn 1').toBe(true);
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
  expect(new Set(s.units.map(u => u.sp))).toEqual(new Set(['chuot-cong', 'kien']));
});

test('danh sách màn có đủ 10 màn, nút nằm trong màn hình; chọn được màn 10', async ({ page }) => {
  await openGame(page, '/?ai=1&aiMs=0');
  await tapMore(page);
  await tapMenu(page, 2, 5);
  await expectMode(page, 'stages');
  const rs = await page.evaluate(() => { const sc = (window as any).__game.scene.getScene('battle'); return { rs: sc.stageRects, L: sc.layoutInfo() }; });
  expect(rs.rs).toHaveLength(10);
  for (const r of rs.rs) { expect(r.y).toBeGreaterThanOrEqual(0); expect(r.y + r.h).toBeLessThanOrEqual(rs.L.H); }
  await setup(page, "sc.setMode({ k: 'idle' });"); // đóng danh sách, mở lại và chọn màn 10
  await pickStage(page, 9);
  await expect.poll(() => mapName(page)).toBe('Ổ gấu mèo');
});
