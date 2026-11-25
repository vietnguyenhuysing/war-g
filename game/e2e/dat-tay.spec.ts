// Bài thử dắt tay ở vòng 1 màn 1 (D-159): bàn tay chỉ từng bước, chạm chỗ khác không có tác dụng, 3 đòn hạ chuột là thắng.
import { expect, test } from '@playwright/test';
import { expectMode, openGame, snap, tapEndTurn, tapRow, tapTile } from './helpers';

const guide = (page: any) => page.evaluate(() => {
  const sc = (window as any).__game.scene.getScene('battle');
  const g = sc.guide;
  return g ? { i: g.i, moved: g.moved, hand: !!sc.handTween } : null;
});

test('màn 1: làm theo bàn tay 3 lần là thắng ngay vòng 1; chạm sai chỗ và Kết thúc lượt không có tác dụng', async ({ page }) => {
  await openGame(page, '/?ai=1&aiMs=0&map=vung-1-man-1');
  expect(await guide(page)).toEqual({ i: 0, moved: false, hand: true });

  // Chạm đội kiến khác, ô trống, hay Kết thúc lượt: không có gì xảy ra
  await tapTile(page, 2, 4);
  await expectMode(page, 'idle');
  await tapTile(page, 0, 9);
  await expectMode(page, 'idle');
  await tapEndTurn(page);
  await tapEndTurn(page);
  expect((await snap(page)).round).toBe(1);
  expect((await snap(page)).side).toBe('trong-nha');

  const steps = [[[4, 6], [4, 3]], [[2, 4], [3, 2]], [[6, 4], [5, 2]]];
  for (const [i, [[fx, fy], [tx, ty]]] of steps.entries()) {
    expect(await guide(page), `bước ${i}`).toMatchObject({ i, moved: false });
    await tapTile(page, fx, fy);
    await expectMode(page, 'select');
    await tapTile(page, 0, 9); // chạm ô không được chỉ: vẫn đang chọn kiến
    await expectMode(page, 'select');
    await tapTile(page, tx, ty);
    await expectMode(page, 'action');
    await tapRow(page, 0, 1); // chỉ còn một nút: Đánh
    await expectMode(page, 'target');
    await tapRow(page, 0, 1); // chỉ còn một nút: Đánh!
  }

  await expect.poll(async () => page.evaluate(() => (window as any).__game.scene.getScene('battle').s.winner)).toBe('trong-nha');
  const s = await snap(page);
  expect(s.round).toBe(1);
  expect(s.units.filter((u: any) => u.side === 'ngoai-vuon')).toHaveLength(0);
  expect(await guide(page)).toBeNull();
});

test('màn khác không có dắt tay', async ({ page }) => {
  await openGame(page, '/?ai=1&aiMs=0&map=vung-1-man-2');
  expect(await guide(page)).toBeNull();
});
