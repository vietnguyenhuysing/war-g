// Bài thử hiệu ứng quân đi qua từng ô (I-668). Các bài thử khác tắt hiệu ứng bằng ?anim=0 (helpers.openGame); ở đây bật lên.
// slideScale=10 làm hiệu ứng chậm 10 lần (đi 3 ô mất khoảng 2,7 giây) để bài thử bắt kịp lúc quân đang đi.
import { expect, test } from '@playwright/test';
import { expectMode, openGame, gameToPage, settle, setup, snap, tapCenter, tapEndTurn, tapRow, tapTile } from './helpers';

const sliding = (page: any) => page.evaluate(() => !!(window as any).__game.scene.getScene('battle').slide);
const waitSlideEnd = (page: any) => expect.poll(() => sliding(page), { timeout: 8000 }).toBe(false);

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  (page as any).errors = errors;
  await openGame(page, '/?ai=0&anim=1&slideScale=10');
  await expectMode(page, 'handoff');
  await tapCenter(page);
  await expectMode(page, 'idle');
});
test.afterEach(async ({ page }) => {
  expect((page as any).errors, 'lỗi JavaScript trên trang').toEqual([]);
});

test('chọn ô đích thì quân trượt qua từng ô, luật đã ở đích, xong mới hiện việc làm tiếp', async ({ page }) => {
  await page.evaluate(() => {
    const sc = (window as any).__game.scene.getScene('battle');
    (window as any).__samples = [];
    setInterval(() => {
      if (!sc.slide) return;
      const p = sc.slidePos(sc.slide), meo = sc.s.units.find((u: any) => u.sp === 'meo');
      (window as any).__samples.push({ x: p.x, y: p.y, mode: sc.mode.k, ly: meo.y });
    }, 15);
  });
  await tapTile(page, 5, 13);
  await expectMode(page, 'select');
  await tapTile(page, 5, 10);
  expect(await sliding(page), 'vừa chạm ô đích thì quân đang trượt').toBe(true);
  await waitSlideEnd(page);
  await expectMode(page, 'action');
  const sm: { x: number; y: number; mode: string; ly: number }[] = await page.evaluate(() => (window as any).__samples);
  expect(sm.length, 'số lần lấy mẫu trong lúc trượt').toBeGreaterThan(20);
  expect(sm[0].y, 'bắt đầu ở chỗ cũ').toBeGreaterThan(12.5);
  expect(sm.some(p => p.y > 11.6 && p.y < 12.4), 'đi qua ô (5,12)').toBe(true);
  expect(sm.some(p => p.y > 10.6 && p.y < 11.4), 'đi qua ô (5,11)').toBe(true);
  expect(sm.some(p => Math.abs(p.y - Math.round(p.y)) > 0.2), 'có vị trí giữa hai ô, tức là trượt mượt').toBe(true);
  expect(sm.every(p => p.x === 5 && p.y >= 10 && p.y <= 13), 'đi dọc đường thẳng, không vượt ra ngoài').toBe(true);
  expect(sm.every(p => p.ly === 10), 'luật đã đặt quân ở đích ngay từ đầu').toBe(true);
  expect(sm.every(p => p.mode === 'idle'), 'trong lúc đi chưa hiện việc làm tiếp').toBe(true);
  const meo = (await snap(page)).units.find(u => u.sp === 'meo');
  expect(meo).toMatchObject({ x: 5, y: 10 });
});

test('chạm vào màn hình khi quân đang đi thì quân tới đích ngay, cú chạm đó không chọn gì thêm', async ({ page }) => {
  await tapTile(page, 5, 13);
  await tapTile(page, 5, 10);
  expect(await sliding(page)).toBe(true);
  await tapTile(page, 6, 13); // chạm quân mình khác lúc đang đi
  expect(await sliding(page), 'đã bỏ qua hiệu ứng').toBe(false);
  expect((await snap(page)).mode, 'vẫn là việc làm tiếp của mèo, không chọn quân khác').toBe('action');
  expect((await snap(page)).units.some(u => u.sp === 'meo' && u.x === 5 && u.y === 10 && !u.done)).toBe(true);
});

test('bấm nút khi quân đang đi chỉ bỏ qua hiệu ứng, nút đó không bị bấm (không tự Chờ, không hết lượt)', async ({ page }) => {
  await tapTile(page, 5, 13);
  await tapTile(page, 5, 10);
  expect(await sliding(page)).toBe(true);
  const truoc = await snap(page);
  // Ngón tay thật: chạm xuống, giữ một lúc, nhả ra. Chạm xuống bỏ qua hiệu ứng và hàng việc hiện ra ngay dưới ngón tay; lúc nhả tay không được tính là bấm nút Chờ
  const L = await page.evaluate(() => (window as any).__game.scene.getScene('battle').layoutInfo());
  const p = await gameToPage(page, L.BX + (L.VW - 12) / 4, L.H - L.GAP - L.BTN_H / 2); // giữa nút Chờ (nút đầu của 2 nút)
  await page.mouse.move(p.x, p.y);
  await page.mouse.down();
  await page.waitForTimeout(150);
  await page.mouse.up();
  await settle(page);
  expect(await sliding(page)).toBe(false);
  const sau = await snap(page);
  expect(sau.mode, 'vẫn đang chọn việc làm tiếp').toBe('action');
  expect(sau.units.some(u => u.sp === 'meo' && u.x === 5 && u.y === 10 && !u.done), 'mèo chưa bị cho Chờ').toBe(true);
  expect(sau.round).toBe(truoc.round);
  await tapEndTurn(page); // nút này nằm ngoài hàng việc, chạm bình thường vẫn dùng được: không bị khoá nhầm
});

test('đi xong vẫn Huỷ được: quân về chỗ cũ, chưa mất lượt', async ({ page }) => {
  await tapTile(page, 5, 13);
  await tapTile(page, 5, 10);
  await waitSlideEnd(page);
  await expectMode(page, 'action');
  await tapRow(page, 1, 2); // Chờ, Huỷ
  await expectMode(page, 'idle');
  expect((await snap(page)).units.some(u => u.sp === 'meo' && u.x === 5 && u.y === 13 && !u.done)).toBe(true);
});

test('chạm địch ở xa: quân trượt tới ô sát rồi mới hiện dự báo (I-666)', async ({ page }) => {
  await setup(page, "const soc = sc.s.units.find(u => u.sp === 'soc'); soc.x = 5; soc.y = 10;");
  await tapTile(page, 5, 13);
  await tapTile(page, 5, 10);
  expect(await sliding(page), 'đang trượt').toBe(true);
  expect((await snap(page)).mode, 'chưa hiện dự báo').toBe('idle');
  await waitSlideEnd(page);
  await expectMode(page, 'target');
  expect((await snap(page)).units.some(u => u.sp === 'meo' && u.x === 5 && u.y === 11)).toBe(true);
});

test('tắt hiệu ứng (?anim=0) thì quân tới đích ngay như cũ', async ({ page }) => {
  await openGame(page, '/?ai=0&anim=0');
  await tapCenter(page);
  await tapTile(page, 5, 13);
  await tapTile(page, 5, 10);
  expect(await sliding(page)).toBe(false);
  await expectMode(page, 'action');
});
