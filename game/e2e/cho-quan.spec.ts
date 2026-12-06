// Chở quân bằng máy bay vận chuyển ở màn 8 (D-144): kiến lên bồ câu, bồ câu bay qua nước, chọn Thả, chạm ô xanh lá.
// Bồ câu bay vào từ mép dưới ở vòng 2 (I-867) và dùng lượt đó để vào chỗ (D-194), nên bài thử cho chạy tới vòng 3.
import { expect, test, type Page } from '@playwright/test';
import { expectMode, openGame, setup, snap, tapCenter, tapRow, tapTile } from './helpers';

/** Kết thúc lượt liên tiếp (hai người chơi chung máy) tới vòng 3, lượt phe mình: bồ câu đã vào chỗ ở ô (2, 13). */
async function toRound3(page: Page) {
  for (let i = 0; i < 4; i++) await setup(page, `sc.confirmEnd = true; sc.endTurn(); sc.setMode({ k: 'idle' });`);
  await expectMode(page, 'idle');
  const s = await snap(page);
  expect([s.round, s.side]).toEqual([3, 'trong-nha']);
  expect(s.units.some(u => u.sp === 'bo-cau' && u.x === 2 && u.y === 13), 'bồ câu đã bay vào ô (2, 13)').toBe(true);
}

test('kiến lên bồ câu, bồ câu bay qua nước rồi thả kiến xuống bờ bên kia', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  await openGame(page, '/?ai=0&map=vung-1-man-8');
  await expectMode(page, 'handoff');
  await tapCenter(page);
  await expectMode(page, 'idle');
  await toRound3(page);
  // kiến (3,11) đi vào ô bồ câu (2,13)
  await tapTile(page, 3, 11);
  await expectMode(page, 'select');
  await tapTile(page, 2, 13);
  await expectMode(page, 'idle');
  const cargo = await page.evaluate(() => { const sc = (window as any).__game.scene.getScene('battle'); const b = sc.s.units.find((u: any) => u.x === 2 && u.y === 13); return b?.cargo?.[0]?.sp ?? null; });
  expect(cargo, 'bồ câu đang chở kiến').toBe('kien');
  expect((await snap(page)).units.some(u => u.sp === 'kien' && u.x === 3 && u.y === 11), 'kiến rời chỗ cũ').toBe(false);
  // bồ câu bay 7 bước (D-223) tới ô nước (2,6), thả kiến lên bờ (2,5)
  await tapTile(page, 2, 13);
  await expectMode(page, 'select');
  await tapTile(page, 2, 6);
  await expectMode(page, 'action');
  await tapRow(page, 0, 3); // ⬇ Thả (Thả, Chờ, Huỷ)
  await expectMode(page, 'drop');
  await tapTile(page, 2, 5);
  await expectMode(page, 'idle');
  const s = await snap(page);
  expect(s.units.some(u => u.sp === 'kien' && u.x === 2 && u.y === 5 && u.done), 'kiến đã xuống bờ bên kia').toBe(true);
  expect(s.units.some(u => u.sp === 'bo-cau' && u.x === 2 && u.y === 6 && u.done), 'bồ câu hết lượt').toBe(true);
  expect(errors).toEqual([]);
});

// Chở nhiều đơn vị (D-218): chó (3 chỗ) và kiến (2 chỗ) cùng lên một bồ câu (6 chỗ), bay qua nước, thả lần lượt trong cùng lượt.
test('chó và kiến cùng lên bồ câu, bay qua nước rồi thả lần lượt từng con', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  await openGame(page, '/?ai=0&map=vung-1-man-8');
  await expectMode(page, 'handoff');
  await tapCenter(page);
  await expectMode(page, 'idle');
  await toRound3(page);
  const cargoOf = () => page.evaluate(() => { const sc = (window as any).__game.scene.getScene('battle'); const b = sc.s.units.find((u: any) => u.sp === 'bo-cau' && u.x === 2); return (b?.cargo ?? []).map((c: any) => c.sp); });
  await tapTile(page, 3, 10); // chó lên bồ câu
  await expectMode(page, 'select');
  await tapTile(page, 2, 13);
  await expectMode(page, 'idle');
  await tapTile(page, 3, 11); // kiến lên bồ câu
  await expectMode(page, 'select');
  await tapTile(page, 2, 13);
  await expectMode(page, 'idle');
  expect(await cargoOf(), 'bồ câu chở chó và kiến').toEqual(['cho', 'kien']);
  await tapTile(page, 2, 13); // bồ câu bay qua nước tới ô nước (2,6)
  await expectMode(page, 'select');
  await tapTile(page, 2, 6);
  await expectMode(page, 'action');
  await tapRow(page, 0, 4); // ⬇ Thả 🐕 (Thả chó, Thả kiến, Chờ, Huỷ)
  await expectMode(page, 'drop');
  await tapTile(page, 2, 5);
  await expectMode(page, 'action'); // còn kiến: thả tiếp hoặc chờ
  expect(await cargoOf()).toEqual(['kien']);
  await tapRow(page, 0, 2); // ⬇ Thả 🐜 (Thả kiến, Chờ)
  await expectMode(page, 'drop');
  await tapTile(page, 1, 6); // kiến lội được nước
  await expectMode(page, 'idle');
  const s = await snap(page);
  expect(s.units.some(u => u.sp === 'cho' && u.x === 2 && u.y === 5 && u.done), 'chó đã xuống').toBe(true);
  expect(s.units.some(u => u.sp === 'kien' && u.x === 1 && u.y === 6 && u.done), 'kiến đã xuống').toBe(true);
  expect(s.units.some(u => u.sp === 'bo-cau' && u.x === 2 && u.y === 6 && u.done), 'bồ câu hết lượt').toBe(true);
  expect(errors).toEqual([]);
});
