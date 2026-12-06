// Dải sự kiện (I-863) và cảnh thắng màn thủ (I-865): hiện khi bật hiệu ứng, chạm màn hình để bỏ qua, tắt hiệu ứng (?anim=0) thì không có.
import { expect, test, type Page } from '@playwright/test';
import { gameToPage, openGame } from './helpers';

const fx = (page: Page) => page.evaluate(() => {
  const sc = (window as any).__game.scene.getScene('battle');
  return { running: !!sc.fxSkip, objs: sc.fxObjs.length as number, side: sc.s.side as string, mode: sc.mode.k as string, endDone: sc.endFxDone as boolean, hidden: sc.fxHidden.size as number };
});
const start = async (page: Page, map: string, anim: 0 | 1) => {
  await openGame(page, `/?ai=1&anim=${anim}&aiMs=40&map=${map}`);
  await page.evaluate(() => { const sc = (window as any).__game.scene.getScene('battle'); sc.rulesCard = false; sc.setMode({ k: 'idle' }); });
};
const tapMiddle = async (page: Page) => {
  const p = await gameToPage(page, 360, 400);
  await page.mouse.click(p.x, p.y);
};

test('bấm kết thúc lượt: dải "Hết lượt" rồi "Lượt của địch"; chạm màn hình thì bỏ qua, máy vẫn chơi tiếp', async ({ page }) => {
  await start(page, 'vung-1-man-2', 1);
  await page.evaluate(() => { const sc = (window as any).__game.scene.getScene('battle'); sc.confirmEnd = true; sc.endTurn(); });
  expect((await fx(page)).running, 'dải đang chạy').toBe(true);
  await tapMiddle(page); // bỏ dải "Hết lượt"
  await tapMiddle(page); // bỏ dải "Lượt của địch"
  await expect.poll(async () => (await fx(page)).mode, { timeout: 10000 }).toBe('ai');
  // máy đi xong thì có dải "Lượt của bạn"
  await expect.poll(async () => { const f = await fx(page); return f.side === 'trong-nha' && f.running; }, { timeout: 30000 }).toBe(true);
});

test('tắt hiệu ứng (?anim=0) thì không có dải', async ({ page }) => {
  await start(page, 'vung-1-man-2', 0);
  await page.evaluate(() => { const sc = (window as any).__game.scene.getScene('battle'); sc.confirmEnd = true; sc.endTurn(); });
  expect((await fx(page)).running).toBe(false);
});

test('màn 6 thắng nhờ giữ đủ lượt: cảnh dội bom (quân địch biến mất), dải thắng, rồi mới hiện bảng thắng', async ({ page }) => {
  await start(page, 'vung-1-man-6', 1);
  await page.evaluate(() => { const sc = (window as any).__game.scene.getScene('battle'); sc.s.round = 11; sc.s.winner = 'trong-nha'; sc.redraw(); });
  let f = await fx(page);
  expect(f.running, 'cảnh thắng đang chạy').toBe(true);
  expect(f.endDone, 'chưa hiện bảng thắng').toBe(false);
  await expect.poll(async () => (await fx(page)).hidden, { timeout: 8000 }).toBeGreaterThan(0); // bom đã rơi trúng quân địch
  await tapMiddle(page); // bỏ qua phần còn lại của cảnh
  await tapMiddle(page); // bỏ qua dải thắng
  await expect.poll(async () => (await fx(page)).endDone, { timeout: 5000 }).toBe(true);
  f = await fx(page);
  expect(f.running).toBe(false);
});
