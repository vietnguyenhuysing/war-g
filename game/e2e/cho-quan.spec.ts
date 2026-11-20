// Chở quân bằng máy bay vận chuyển ở màn 8 (D-144): kiến lên bồ câu, bồ câu bay qua nước, chọn Thả, chạm ô xanh lá.
import { expect, test } from '@playwright/test';
import { expectMode, openGame, snap, tapCenter, tapRow, tapTile } from './helpers';

test('kiến lên bồ câu, bồ câu bay qua nước rồi thả kiến xuống bờ bên kia', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  await openGame(page, '/?ai=0&map=vung-1-man-8');
  await expectMode(page, 'handoff');
  await tapCenter(page);
  await expectMode(page, 'idle');
  // kiến (3,11) đi vào ô bồ câu (2,12)
  await tapTile(page, 3, 11);
  await expectMode(page, 'select');
  await tapTile(page, 2, 12);
  await expectMode(page, 'idle');
  const cargo = await page.evaluate(() => { const sc = (window as any).__game.scene.getScene('battle'); const b = sc.s.units.find((u: any) => u.x === 2 && u.y === 12); return b?.cargo?.sp ?? null; });
  expect(cargo, 'bồ câu đang chở kiến').toBe('kien');
  expect((await snap(page)).units.some(u => u.sp === 'kien' && u.x === 3 && u.y === 11), 'kiến rời chỗ cũ').toBe(false);
  // bồ câu bay qua nước tới (2,4)
  await tapTile(page, 2, 12);
  await expectMode(page, 'select');
  await tapTile(page, 2, 4);
  await expectMode(page, 'action');
  await tapRow(page, 0, 3); // ⬇ Thả (Thả, Chờ, Huỷ)
  await expectMode(page, 'drop');
  await tapTile(page, 2, 5);
  await expectMode(page, 'idle');
  const s = await snap(page);
  expect(s.units.some(u => u.sp === 'kien' && u.x === 2 && u.y === 5 && u.done), 'kiến đã xuống bờ bên kia').toBe(true);
  expect(s.units.some(u => u.sp === 'bo-cau' && u.x === 2 && u.y === 4 && u.done), 'bồ câu hết lượt').toBe(true);
  expect(errors).toEqual([]);
});
