// Bài thử giao diện một lượt chơi trên bản đồ màn 4 (I-636). Chạy: npm run e2e --prefix game
import { expect, test } from '@playwright/test';
import { expectMode, openGame, setup, snap, tapBuyItem, tapCenter, tapEndTurn, tapRow, tapTile } from './helpers';

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  (page as any).errors = errors;
  await openGame(page);
  await expectMode(page, 'handoff');
  await tapCenter(page); // bỏ màn chuyền máy
  await expectMode(page, 'idle');
});

test.afterEach(async ({ page }) => {
  expect((page as any).errors, 'lỗi JavaScript trên trang').toEqual([]);
});

test('chọn quân, đi rồi chờ', async ({ page }) => {
  await tapTile(page, 5, 13); // mèo
  await expectMode(page, 'select');
  await tapTile(page, 5, 11);
  await expectMode(page, 'action');
  await tapRow(page, 0, 2); // hàng việc: Chờ, Huỷ
  await expectMode(page, 'idle');
  const meo = (await snap(page)).units.find(u => u.x === 5 && u.y === 11);
  expect(meo?.sp).toBe('meo');
  expect(meo?.done).toBe(true);
});

test('huỷ nước đi thì quân về chỗ cũ', async ({ page }) => {
  await tapTile(page, 5, 13);
  await tapTile(page, 5, 11);
  await expectMode(page, 'action');
  await tapRow(page, 1, 2); // Huỷ
  await expectMode(page, 'idle');
  const s = await snap(page);
  expect(s.units.some(u => u.sp === 'meo' && u.x === 5 && u.y === 13 && !u.done)).toBe(true);
});

test('đánh: một mục tiêu thì chọn sẵn, bấm Đánh! thì trừ máu', async ({ page }) => {
  await setup(page, "const soc = sc.s.units.find(u => u.sp === 'soc'); soc.x = 5; soc.y = 12;");
  await tapTile(page, 5, 13); // mèo
  await tapTile(page, 5, 13); // đứng yên
  await expectMode(page, 'action');
  await tapRow(page, 0, 3); // Đánh, Chờ, Huỷ
  await expectMode(page, 'target');
  const truoc = (await snap(page)).units.find(u => u.sp === 'soc' && u.x === 5 && u.y === 12)!;
  await tapRow(page, 1, 2); // Quay lại, Đánh!
  await expectMode(page, 'idle');
  const sau = (await snap(page)).units.find(u => u.sp === 'soc' && u.x === 5 && u.y === 12);
  expect(sau ? sau.hp : 0).toBeLessThan(truoc.hp);
});

test('gọi quân ở nhà lớn: trừ lương thực, quân mới chờ lượt sau', async ({ page }) => {
  const truoc = await snap(page);
  await tapTile(page, 6, 14); // nhà lớn của mình
  await expectMode(page, 'buy');
  await tapBuyItem(page, 0, 3); // kiến (màn 4 gọi được bộ binh, xe jeep, xe tăng)
  await expectMode(page, 'idle');
  const sau = await snap(page);
  expect(sau.units.length).toBe(truoc.units.length + 1);
  expect(sau.food['trong-nha']).toBe(truoc.food['trong-nha'] - 1000);
  expect(sau.units.find(u => u.x === 6 && u.y === 14)?.fresh).toBe(true);
});

test('kết thúc lượt: nhắc khi còn quân chưa đi, bấm lần nữa thì sang phe kia', async ({ page }) => {
  await tapEndTurn(page);
  expect((await snap(page)).side).toBe('trong-nha');
  await tapEndTurn(page);
  await expectMode(page, 'handoff');
  expect((await snap(page)).side).toBe('ngoai-vuon');
});

test('không hở giao diện khi thu nhỏ, phóng to, cuộn tới bốn góc', async ({ page }) => {
  // Bản dev để nền trắng (I-634): đếm điểm trắng tinh trên toàn màn hình game, lấy mẫu cách 12 đơn vị
  const white = () => page.evaluate(() => new Promise<number>(done => {
    const g = (window as any).__game;
    g.scene.getScene('battle').wake(); // vòng vẽ có thể đang nghỉ (I-641)
    g.renderer.snapshot((img: HTMLImageElement) => {
      const c = document.createElement('canvas');
      c.width = img.width; c.height = img.height;
      const ctx = c.getContext('2d')!;
      ctx.drawImage(img, 0, 0);
      const d = ctx.getImageData(0, 0, c.width, c.height).data;
      let n = 0, w = 0;
      for (let y = 0; y < c.height; y += 12) for (let x = 0; x < c.width; x += 12) {
        const i = (y * c.width + x) * 4;
        n++;
        if (d[i] === 255 && d[i + 1] === 255 && d[i + 2] === 255) w++;
      }
      done(w / n);
    });
  }));
  const cases: [string, string][] = [
    ['thu nhỏ hết cỡ', 'sc.zoomAt(360, 600, 0.01);'],
    ['phóng to hết cỡ', 'sc.zoomAt(360, 600, 99);'],
    ['góc trên trái', 'sc.cameras.main.setScroll(-9999, -9999);'],
    ['góc dưới phải', 'sc.cameras.main.setScroll(99999, 99999);'],
  ];
  for (const [ten, code] of cases) {
    await setup(page, code);
    await page.waitForTimeout(100);
    const f = await white();
    expect(f, `${ten}: phần trăm điểm trắng`).toBeLessThan(0.015); // viền trắng của quân chiếm rất ít; dải hở thì lớn hơn nhiều
  }
});
