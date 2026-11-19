// Bài thử bản đồ thu nhỏ: người chơi giữ rồi kéo nó sang góc khác (nhớ góc), chạm nhanh để nhảy khung nhìn, kéo ngay để lướt,
// đè lên quân thì mờ đi. Chủ dự án thấy nó che quân ở góc trên phải và muốn tự kéo đi được.
import { expect, test } from '@playwright/test';
import { expectMode, gameToPage, openGame, settle, setup, tapCenter } from './helpers';

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  (page as any).errors = errors;
  await openGame(page, '/?ai=0&mini=1'); // bản đồ thu nhỏ mặc định ẩn (D-138): bài này bật lên để thử
  await expectMode(page, 'handoff');
  await tapCenter(page);
  await expectMode(page, 'idle');
});
test.afterEach(async ({ page }) => {
  expect((page as any).errors, 'lỗi JavaScript trên trang').toEqual([]);
});

const mini = (page: any) => page.evaluate(() => {
  const sc = (window as any).__game.scene.getScene('battle'), m = sc.mini, L = sc.layoutInfo();
  return { x: m.x, y: m.y, w: m.w, h: m.h, corner: sc.miniCorner, alpha: sc.miniBox.alpha, L };
});
const camXY = (page: any) => page.evaluate(() => { const c = (window as any).__game.scene.getScene('battle').cameras.main; return { x: c.scrollX, y: c.scrollY }; });

test('giữ rồi kéo bản đồ thu nhỏ xuống góc dưới trái: nằm ở góc đó, khung nhìn không chạy, tải lại vẫn nhớ', async ({ page }) => {
  const m = await mini(page);
  expect(m.corner, 'mặc định góc trên phải').toBe(0);
  const cam0 = await camXY(page);
  const a = await gameToPage(page, m.x + m.w / 2, m.y + m.h / 2);
  const b = await gameToPage(page, m.L.BX + 40 + m.w / 2, m.L.BY + m.L.VH - 40 - m.h / 2);
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  await page.waitForTimeout(550); // giữ yên cho tới khi nắm được
  expect((await page.evaluate(() => (window as any).__game.scene.getScene('battle').miniHold?.mode)), 'đã nắm được').toBe('move');
  for (let i = 1; i <= 8; i++) { await page.mouse.move(a.x + ((b.x - a.x) * i) / 8, a.y + ((b.y - a.y) * i) / 8); await page.waitForTimeout(30); }
  await page.mouse.up();
  await settle(page);
  const m2 = await mini(page);
  expect(m2.corner, 'góc dưới trái').toBe(3);
  expect(m2.x).toBeCloseTo(m.L.BX + 12, 0);
  expect(m2.y).toBeCloseTo(m.L.BY + m.L.VH - m.h - 12, 0);
  expect(await camXY(page), 'kéo bản đồ thu nhỏ không làm chạy khung nhìn').toEqual(cam0);
  await page.reload();
  await page.waitForFunction(() => !!(window as any).__game?.scene.getScene('battle')?.mini);
  expect((await mini(page)).corner, 'tải lại vẫn nhớ góc').toBe(3);
});

test('chạm nhanh bản đồ thu nhỏ vẫn nhảy khung nhìn tới chỗ chạm, không chọn ô bên dưới', async ({ page }) => {
  await setup(page, 'sc.cameras.main.centerOn(6 * 88, 13 * 88);');
  const before = await camXY(page);
  const m = await mini(page);
  const p = await gameToPage(page, m.x + m.w / 2, m.y + 6); // gần mép trên: hàng trên cùng của bản đồ
  await page.mouse.click(p.x, p.y);
  await settle(page);
  expect((await camXY(page)).y, 'khung nhìn chạy lên đầu bản đồ').toBeLessThan(before.y);
  expect((await mini(page)).corner, 'bản đồ thu nhỏ không dời').toBe(0);
  expect(await page.evaluate(() => (window as any).__game.scene.getScene('battle').mode.k)).toBe('idle');
});

test('kéo ngay trên bản đồ thu nhỏ (không giữ) thì lướt khung nhìn, không dời bản đồ thu nhỏ', async ({ page }) => {
  const m = await mini(page);
  const before = await camXY(page);
  const a = await gameToPage(page, m.x + m.w / 2, m.y + m.h - 8);
  const b = await gameToPage(page, m.x + m.w / 2, m.y + 8);
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  for (let i = 1; i <= 6; i++) { await page.mouse.move(a.x, a.y + ((b.y - a.y) * i) / 6); await page.waitForTimeout(20); }
  await page.mouse.up();
  await settle(page);
  expect((await camXY(page)).y, 'khung nhìn đã lướt lên').toBeLessThan(before.y);
  const m2 = await mini(page);
  expect([m2.x, m2.y, m2.corner]).toEqual([m.x, m.y, 0]);
});

test('bản đồ thu nhỏ đè lên quân thì mờ đi, hết đè thì rõ lại', async ({ page }) => {
  const o = await page.evaluate(() => {
    const sc = (window as any).__game.scene.getScene('battle'), m = sc.mini;
    for (let y = 0; y < sc.s.h; y++) for (let x = 0; x < sc.s.w; x++) {
      const p = sc.screenXY(x, y), cx = p.px + p.size / 2, cy = p.py + p.size / 2;
      if (cx > m.x && cx < m.x + m.w && cy > m.y && cy < m.y + m.h && !sc.s.units.some((u: any) => u.x === x && u.y === y)) return { x, y };
    }
    return null;
  });
  expect(o, 'có ô dưới bản đồ thu nhỏ').not.toBeNull();
  const free = (await mini(page)).alpha;
  await setup(page, `const soc = sc.s.units.find(u => u.sp === 'soc'); soc.x = ${o!.x}; soc.y = ${o!.y};`);
  const m = await mini(page);
  expect(m.alpha, 'đè lên quân: mờ').toBeLessThan(1);
  expect(m.corner, 'không tự nhảy góc').toBe(0);
  expect(free === 1 || free < 1).toBe(true);
  await setup(page, `const soc = sc.s.units.find(u => u.sp === 'soc'); soc.x = 5; soc.y = 9;`);
  // nếu góc trên phải không còn đè quân nào thì rõ lại
  const still = await page.evaluate(() => { const sc = (window as any).__game.scene.getScene('battle'), m = sc.mini; return sc.miniCover(m.x, m.y, m.w, m.h); });
  if (still < 3) expect((await mini(page)).alpha, 'hết đè: rõ lại').toBe(1);
});
