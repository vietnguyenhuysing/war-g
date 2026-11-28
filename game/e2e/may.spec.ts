// Bài thử giao diện cho chế độ chơi với máy (D-116). aiMs là nhịp giữa hai nước của máy; 0 để chạy nhanh.
import { expect, test } from '@playwright/test';
import { aiInfo, expectMode, openGame, snap, tapEndTurn, tapMenu, tapMore, tapTile } from './helpers';

const running = (page: any) => page.evaluate(() => (window as any).__game.loop.running as boolean);

/** Kết thúc lượt người chơi (hai lần: lần đầu nhắc còn quân chưa đi). */
async function endMyTurn(page: any) {
  await tapEndTurn(page);
  await tapEndTurn(page);
}

/** Chờ máy chơi xong và trả lượt về người chơi ở vòng sau. */
const waitMyTurn = (page: any, round = 2) =>
  expect
    .poll(async () => { const s = await snap(page); return s.mode === 'idle' && s.side === 'trong-nha' && s.round >= round; }, { timeout: 25_000 })
    .toBe(true);

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  (page as any).errors = errors;
});
test.afterEach(async ({ page }) => {
  expect((page as any).errors, 'lỗi JavaScript trên trang').toEqual([]);
});

test('vào thẳng ván, không có màn chuyền máy; hết lượt thì máy chơi rồi trả lượt', async ({ page }) => {
  await openGame(page, '/?ai=1&aiMs=0');
  await expectMode(page, 'idle'); // chơi với máy: không có màn chuyền máy
  const truoc = (await snap(page)).units.filter(u => u.side === 'ngoai-vuon').map(u => `${u.sp}@${u.x},${u.y}`).sort();
  await endMyTurn(page);
  await waitMyTurn(page);
  const sau = (await snap(page)).units.filter(u => u.side === 'ngoai-vuon').map(u => `${u.sp}@${u.x},${u.y}`).sort();
  expect(sau, 'máy phải đi ít nhất một quân').not.toEqual(truoc);
  const info = await aiInfo(page);
  expect(info.aiSide).toBe('ngoai-vuon');
  expect(info.steps, 'số nước máy đã nghĩ').toBeGreaterThan(0);
  expect(info.maxMs, 'nước máy nghĩ lâu nhất (mili giây)').toBeLessThan(100);
  await page.waitForTimeout(1500);
  expect(await running(page), 'xong lượt máy thì vòng vẽ lại nghỉ (D-115)').toBe(false);
});

test('trong lượt máy: chạm bản đồ và bấm nút không làm gì', async ({ page }) => {
  await openGame(page, '/?ai=1&aiMs=300');
  await endMyTurn(page);
  await expectMode(page, 'ai');
  await tapTile(page, 6, 13);
  expect((await snap(page)).mode, 'chạm quân của mình khi máy đang chơi').toBe('ai');
  await tapEndTurn(page);
  expect((await snap(page)).mode, 'bấm Kết thúc lượt khi máy đang chơi').toBe('ai');
  await waitMyTurn(page);
});

test('menu ⋯: chuyển sang hai người thì hết lượt hiện màn chuyền máy, không có máy', async ({ page }) => {
  await openGame(page, '/?ai=1&aiMs=0');
  await tapMore(page);
  await expectMode(page, 'menu');
  await tapMenu(page, 1, 6); // mục "Chuyển sang chơi 2 người" (6 mục: bản đồ thu nhỏ, chế độ, chọn màn, ván mới, hình thử, đóng)
  await expectMode(page, 'idle');
  expect((await aiInfo(page)).aiSide).toBeNull();
  await endMyTurn(page);
  await expectMode(page, 'handoff');
  expect((await snap(page)).side).toBe('ngoai-vuon');
});

test('tải lại trang giữa lượt máy thì máy chơi tiếp rồi trả lượt', async ({ page }) => {
  await openGame(page, '/?ai=1&aiMs=300');
  await endMyTurn(page);
  await expectMode(page, 'ai');
  await page.waitForTimeout(700); // để máy kịp đi vài nước và lưu
  await page.reload();
  await page.waitForFunction(() => !!(window as any).__game?.scene.getScene('battle')?.s);
  await waitMyTurn(page);
});

test('máy đi quân thì quân trượt qua từng ô (I-668), và lượt máy vẫn chạy trọn', async ({ page }) => {
  await openGame(page, '/?ai=1&aiMs=0&anim=1');
  await page.evaluate(() => {
    const sc = (window as any).__game.scene.getScene('battle');
    (window as any).__slides = 0;
    let was = false;
    setInterval(() => { const now = !!sc.slide; if (now && !was) (window as any).__slides++; was = now; }, 10);
  });
  await endMyTurn(page);
  await waitMyTurn(page);
  const n = await page.evaluate(() => (window as any).__slides as number);
  expect(n, 'số quân của máy đã trượt').toBeGreaterThan(0);
  const s = await snap(page);
  expect(s.units.some(u => u.side === 'ngoai-vuon')).toBe(true);
});
