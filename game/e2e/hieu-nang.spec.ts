// Bài đo hiệu năng (I-650): giữ cho game không nặng lên mà không ai hay. Ngưỡng đặt rộng vì máy thử là máy tính, không phải điện thoại.
import { expect, test } from '@playwright/test';
import { openGame, snap, tapCenter, tapRow, tapTile } from './helpers';

// Đếm số lần vẽ thật (sự kiện postrender). Không dùng loop.frame: khi có giới hạn khung hình, bộ đếm đó vẫn tăng theo từng nhịp trình duyệt
const frame = (page: any) => page.evaluate(() => {
  const w = window as any;
  if (w.__renders === undefined) { w.__renders = 0; w.__game.events.on('postrender', () => { w.__renders++; }); }
  return w.__renders as number;
});
const running = (page: any) => page.evaluate(() => (window as any).__game.loop.running as boolean);

test.beforeEach(async ({ page }) => {
  await openGame(page);
  await frame(page); // gắn bộ đếm
  await tapCenter(page);
});

test('đứng yên thì không vẽ (I-641)', async ({ page }) => {
  await page.waitForTimeout(1500); // quá thời gian chờ nghỉ (600 mili giây)
  expect(await running(page)).toBe(false);
  const f0 = await frame(page);
  await page.waitForTimeout(2000);
  expect((await frame(page)) - f0, 'số khung hình vẽ trong 2 giây đứng yên').toBeLessThanOrEqual(1);
});

test('chạm thì thức dậy và vẽ đúng (I-641)', async ({ page }) => {
  await page.waitForTimeout(1500);
  const f0 = await frame(page);
  await tapTile(page, 5, 13);
  await page.waitForTimeout(300);
  expect((await frame(page)) - f0, 'có vẽ lại sau khi chạm').toBeGreaterThan(0);
  expect((await snap(page)).mode).toBe('select');
});

test('khi kéo bản đồ: không quá 30 khung mỗi giây (I-643)', async ({ page }) => {
  const box = await page.evaluate(() => { const r = (window as any).__game.canvas.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
  await page.mouse.move(box.x, box.y);
  await page.mouse.down();
  const f0 = await frame(page), t0 = Date.now();
  for (let i = 0; i < 40; i++) { await page.mouse.move(box.x + Math.sin(i / 4) * 60, box.y + Math.cos(i / 4) * 60); await page.waitForTimeout(25); }
  const fps = ((await frame(page)) - f0) / ((Date.now() - t0) / 1000);
  await page.mouse.up();
  expect(fps, 'khung hình mỗi giây khi kéo').toBeLessThanOrEqual(33);
  expect(fps, 'vẫn vẽ khi kéo').toBeGreaterThan(5);
});

test('vẽ lại sau mỗi thao tác đủ nhanh (I-645)', async ({ page }) => {
  const ms = await page.evaluate(() => {
    const sc = (window as any).__game.scene.getScene('battle');
    const t0 = performance.now();
    for (let i = 0; i < 20; i++) sc.redraw();
    return (performance.now() - t0) / 20;
  });
  expect(ms, 'mili giây mỗi lần vẽ lại (máy tính)').toBeLessThan(20);
});

test('tải lại trang thì ván vẫn còn (I-642)', async ({ page }) => {
  await tapTile(page, 5, 13); // mèo
  await tapTile(page, 5, 11);
  await tapRow(page, 0, 2); // Chờ
  await page.reload();
  await openGame(page);
  const s = await snap(page);
  expect(s.units.some(u => u.sp === 'meo' && u.x === 5 && u.y === 11 && u.done)).toBe(true);
});

test('ván lưu của bản đồ đã bị sửa thì bỏ qua (I-642)', async ({ page }) => {
  await tapTile(page, 5, 13);
  await tapTile(page, 5, 11);
  await tapRow(page, 0, 2); // Chờ: có ván lưu
  // Sửa dấu vân tay ngay khi trang mới bắt đầu tải, sau lần tự lưu lúc trang cũ ẩn đi và trước khi game đọc bản lưu
  await page.addInitScript(() => {
    const k = 'bay-thu-van-dang-choi:bai-thu', raw = localStorage.getItem(k); // mỗi màn một chỗ lưu (D-134)
    if (!raw) return;
    const v = JSON.parse(raw);
    v.sig = 'ban-do-khac:0'; // như thể bản đồ vừa được sửa
    localStorage.setItem(k, JSON.stringify(v));
  });
  await page.reload();
  await openGame(page);
  const s = await snap(page);
  expect(s.units.some(u => u.sp === 'meo' && u.x === 5 && u.y === 13 && !u.done), 'phải là ván mới').toBe(true);
});
