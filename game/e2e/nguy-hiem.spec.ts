// Bài thử vùng nguy hiểm của địch (I-660). Vùng vừa vẽ đọc từ sc.lastThreat (ô -> số quân địch đánh tới được).
import { expect, test } from '@playwright/test';
import { expectMode, openGame, setup, tapCenter, tapEndTurn, tapThreat, tapTile } from './helpers';

const threat = (page: any) =>
  page.evaluate(() => {
    const t = (window as any).__game.scene.getScene('battle').lastThreat as Map<string, number> | null;
    return t ? { size: t.size, at: Object.fromEntries(t) as Record<string, number> } : null;
  });

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  (page as any).errors = errors;
});
test.afterEach(async ({ page }) => {
  expect((page as any).errors, 'lỗi JavaScript trên trang').toEqual([]);
});

async function vaoVan(page: any, url = '/?ai=0') {
  await openGame(page, url);
  if (url.includes('ai=0')) { await expectMode(page, 'handoff'); await tapCenter(page); }
  await expectMode(page, 'idle');
}

test('nút ⚠ bật thì vẽ vùng địch đánh tới được, bấm lần nữa thì tắt (I-660)', async ({ page }) => {
  await vaoVan(page);
  expect(await threat(page), 'mặc định tắt').toBeNull();
  await tapThreat(page);
  const t = (await threat(page))!;
  expect(t, 'bật rồi thì có vùng').not.toBeNull();
  expect(t.at['5,4'], 'ô sát con sóc (5,3) nằm trong vùng').toBeGreaterThanOrEqual(1);
  expect(t.at['5,15'], 'ô sát đáy bản đồ, xa mọi quân địch').toBeUndefined();
  await tapThreat(page);
  expect(await threat(page), 'bấm lần nữa thì tắt').toBeNull();
});

test('ô nhiều quân địch cùng đánh tới thì số lớn hơn (đậm hơn)', async ({ page }) => {
  await vaoVan(page);
  await tapThreat(page);
  const t = (await threat(page))!;
  const max = Math.max(...(Object.values(t.at) as number[]));
  expect(max, 'có ô hai quân địch trở lên cùng tới').toBeGreaterThanOrEqual(2);
});

test('bật rồi tải lại trang thì vẫn bật', async ({ page }) => {
  await vaoVan(page);
  await tapThreat(page);
  await page.reload();
  await page.waitForFunction(() => !!(window as any).__game?.scene.getScene('battle')?.s);
  expect(await page.evaluate(() => (window as any).__game.scene.getScene('battle').threatOn)).toBe(true);
});

test('chọn quân thì chỉ tính những quân địch đánh được quân đó', async ({ page }) => {
  await vaoVan(page);
  // dựng thế cờ: địch toàn xe tăng (không đánh được trực thăng), quân kiến của mình thành trực thăng
  await setup(page, "for (const u of sc.s.units) { if (u.side === 'ngoai-vuon') u.sp = 'meo'; } const k = sc.s.units.find(u => u.sp === 'kien'); k.sp = 'vet'; k.x = 6; k.y = 13;");
  await tapThreat(page);
  expect((await threat(page))!.size, 'chưa chọn quân thì thấy vùng của mọi quân địch').toBeGreaterThan(0);
  await tapTile(page, 6, 13); // chọn trực thăng
  await expectMode(page, 'select');
  expect((await threat(page))!.size, 'xe tăng không đánh được trực thăng nên không có vùng nguy hiểm').toBe(0);
});

test('lượt của máy thì không vẽ vùng nguy hiểm', async ({ page }) => {
  await vaoVan(page, '/?ai=1&aiMs=300');
  await page.evaluate(() => (window as any).__game.scene.getScene('battle').toggleThreat());
  expect(await threat(page), 'lượt người chơi có vùng').not.toBeNull();
  await tapEndTurn(page);
  await tapEndTurn(page);
  await expectMode(page, 'ai');
  expect(await threat(page), 'lượt máy không có vùng').toBeNull();
});
