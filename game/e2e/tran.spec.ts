// Bài thử giao diện một lượt chơi trên bản đồ màn 4 (I-636). Chạy: npm run e2e --prefix game
import { expect, test } from '@playwright/test';
import { expectMode, gameToPage, openGame, settle, setup, snap, tapBuyItem, tapCenter, tapEndTurn, tapRow, tapTile } from './helpers';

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

test('chạm thẳng vào địch đứng sát thì đánh được ngay, không cần đi hay chọn việc trước (I-664)', async ({ page }) => {
  await setup(page, "const soc = sc.s.units.find(u => u.sp === 'soc'); soc.x = 5; soc.y = 12;");
  await tapTile(page, 5, 13); // chọn mèo
  await expectMode(page, 'select');
  const truoc = (await snap(page)).units.find(u => u.sp === 'soc' && u.x === 5 && u.y === 12)!;
  await tapTile(page, 5, 12); // chạm thẳng con sóc đứng sát
  await expectMode(page, 'target'); // hiện dự báo luôn, chưa đánh
  expect((await snap(page)).units.find(u => u.sp === 'soc' && u.x === 5 && u.y === 12)!.hp, 'chưa đánh thì chưa mất máu').toBe(truoc.hp);
  await tapRow(page, 1, 2); // Quay lại, Đánh!
  await expectMode(page, 'idle');
  const sau = (await snap(page)).units.find(u => u.sp === 'soc' && u.x === 5 && u.y === 12);
  expect(sau ? sau.hp : 0).toBeLessThan(truoc.hp);
  expect((await snap(page)).units.find(u => u.sp === 'meo' && u.x === 5 && u.y === 13)?.done, 'mèo không đi mà đã đánh xong').toBe(true);
});

test('chạm địch ở xa mà đánh được sau khi đi: quân tự đi tới ô sát, hiện dự báo, bấm Đánh! thì đánh (I-666)', async ({ page }) => {
  await setup(page, "const soc = sc.s.units.find(u => u.sp === 'soc'); soc.x = 5; soc.y = 10;");
  await tapTile(page, 5, 13); // chọn mèo
  await expectMode(page, 'select');
  const truoc = (await snap(page)).units.find(u => u.sp === 'soc' && u.x === 5 && u.y === 10)!;
  await tapTile(page, 5, 10); // chạm con sóc ở xa (3 ô)
  await expectMode(page, 'target'); // đã đi tới, đang hiện dự báo, chưa đánh
  const giua = await snap(page);
  expect(giua.units.some(u => u.sp === 'meo' && u.x === 5 && u.y === 11 && !u.done), 'mèo đã đi tới ô sát con sóc').toBe(true);
  expect(giua.units.find(u => u.sp === 'soc' && u.x === 5 && u.y === 10)!.hp, 'chưa đánh thì chưa mất máu').toBe(truoc.hp);
  await tapRow(page, 1, 2); // Quay lại, Đánh!
  await expectMode(page, 'idle');
  const sau = (await snap(page)).units.find(u => u.sp === 'soc' && u.x === 5 && u.y === 10);
  expect(sau ? sau.hp : 0).toBeLessThan(truoc.hp);
});

test('chạm địch ở xa rồi Quay lại và Huỷ thì quân về chỗ cũ, chưa mất lượt (I-666)', async ({ page }) => {
  await setup(page, "const soc = sc.s.units.find(u => u.sp === 'soc'); soc.x = 5; soc.y = 10;");
  await tapTile(page, 5, 13);
  await tapTile(page, 5, 10);
  await expectMode(page, 'target');
  await tapRow(page, 0, 2); // Quay lại
  await expectMode(page, 'action');
  await tapRow(page, 2, 3); // Đánh, Chờ, Huỷ
  await expectMode(page, 'idle');
  const s = await snap(page);
  expect(s.units.some(u => u.sp === 'meo' && u.x === 5 && u.y === 13 && !u.done), 'mèo về chỗ cũ, còn đi được').toBe(true);
  expect(s.units.find(u => u.sp === 'soc' && u.x === 5 && u.y === 10)).toBeTruthy();
});

// Bảng nhỏ thông tin ô (I-665): đọc từ cảnh trận (chỉ có khi chạy dev)
const tipOf = (page: any) =>
  page.evaluate(() => {
    const sc = (window as any).__game.scene.getScene('battle'), t = sc.tip;
    if (!t) return null;
    const L = sc.layoutInfo(), p = sc.screenXY(t.x, t.y);
    return { title: t.title as string, lines: t.lines as string[], pass: !!t.pass, rect: sc.tipRect as { x: number; y: number; w: number; h: number }, tile: { x: p.px, y: p.py, s: p.size }, L };
  });

test('chạm ô địa hình hoặc nhà thì hiện bảng nhỏ thông tin, không đè lên ô, nằm trong khung bản đồ (I-665)', async ({ page }) => {
  const cases: [number, number, string, string][] = [
    [3, 5, 'Đồ đạc', 'Thủ +20'], // kệ
    [5, 7, 'Thảm', 'Thủ +10'],
    [6, 6, 'Gầm', 'Thủ +20'], // thùng giấy
    [2, 7, 'Nguồn xăng', '+20 xăng'],
    [2, 2, 'Nhà nhỏ', 'Của Ngoài vườn'], // nhà của địch
  ];
  for (const [x, y, ten, dong] of cases) {
    await tapTile(page, x, y);
    const t = await tipOf(page);
    expect(t, `ô (${x},${y}) phải hiện bảng`).not.toBeNull();
    expect(t!.title).toContain(ten);
    expect(t!.lines.join(' / ')).toContain(dong);
    const r = t!.rect, L = t!.L, k = t!.tile;
    expect(r.x, 'bảng nằm trong khung bản đồ (trái)').toBeGreaterThanOrEqual(L.BX - 1);
    expect(r.x + r.w, 'bảng nằm trong khung bản đồ (phải)').toBeLessThanOrEqual(L.BX + L.VW + 1);
    expect(r.y, 'bảng nằm trong khung bản đồ (trên)').toBeGreaterThanOrEqual(L.BY - 1);
    expect(r.y + r.h, 'bảng nằm trong khung bản đồ (dưới)').toBeLessThanOrEqual(L.BY + L.VH + 1);
    const khong = r.x >= k.x + k.s || r.x + r.w <= k.x || r.y >= k.y + k.s || r.y + r.h <= k.y;
    expect(khong, 'bảng không đè lên ô vừa chạm').toBe(true);
    // chạm vào chính bảng thì tắt bảng (bảng có thể đang phủ lên ô khác, nên chạm vào nó không được chọn nhầm ô bên dưới)
    const p = await gameToPage(page, r.x + r.w / 2, r.y + r.h / 2);
    await page.mouse.click(p.x, p.y);
    await settle(page);
    expect(await tipOf(page), 'chạm vào bảng thì tắt').toBeNull();
  }
  // chạm lại đúng ô đang hiện bảng thì tắt
  await tapTile(page, 2, 2);
  expect(await tipOf(page), 'chạm ô thì mở bảng').not.toBeNull();
  await tapTile(page, 2, 2);
  expect(await tipOf(page), 'chạm lại thì tắt bảng').toBeNull();
  // sàn trơn không hiện bảng
  await tapTile(page, 1, 1);
  expect(await tipOf(page), 'ô sàn trơn không hiện bảng').toBeNull();
});

test('kéo bản đồ thì bảng thông tin ô tắt (I-665)', async ({ page }) => {
  await tapTile(page, 3, 5);
  expect(await tipOf(page)).not.toBeNull();
  const c = await page.evaluate(() => { const r = (window as any).__game.canvas.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * 0.6 }; });
  await page.mouse.move(c.x, c.y);
  await page.mouse.down();
  for (let i = 1; i <= 6; i++) await page.mouse.move(c.x + i * 12, c.y + i * 8);
  await page.mouse.up();
  await settle(page);
  expect(await tipOf(page), 'kéo bản đồ thì tắt bảng').toBeNull();
});

// Bảng nhỏ thông tin quân (I-667)
test('chạm quân địch thì hiện bảng nhỏ chỉ số, không đè lên quân, chạm lại hoặc chạm bảng thì tắt (I-667)', async ({ page }) => {
  await tapTile(page, 5, 3); // sóc của địch
  let t = await tipOf(page);
  expect(t, 'chạm quân địch phải hiện bảng').not.toBeNull();
  expect(t!.title).toContain('Sóc');
  expect(t!.title).toContain('địch');
  const text = t!.lines.join(' / ');
  for (const w of ['Máu', 'con', 'Công', 'Thủ', 'Bước', 'Né', 'Vùng đỏ']) expect(text, 'bảng có ' + w).toContain(w);
  const r = t!.rect, L = t!.L, k = t!.tile;
  expect(r.x).toBeGreaterThanOrEqual(L.BX - 1);
  expect(r.x + r.w).toBeLessThanOrEqual(L.BX + L.VW + 1);
  expect(r.y).toBeGreaterThanOrEqual(L.BY - 1);
  expect(r.y + r.h).toBeLessThanOrEqual(L.BY + L.VH + 1);
  expect(r.x >= k.x + k.s || r.x + r.w <= k.x || r.y >= k.y + k.s || r.y + r.h <= k.y, 'bảng không đè lên quân vừa chạm').toBe(true);
  expect(await page.evaluate(() => (window as any).__game.scene.getScene('battle').info), 'khung thông tin dưới không còn dòng chỉ số dài').not.toContain('máu');
  await tapTile(page, 5, 3);
  expect(await tipOf(page), 'chạm lại thì tắt bảng').toBeNull();
  await tapTile(page, 5, 3);
  t = await tipOf(page);
  expect(t).not.toBeNull();
  const p = await gameToPage(page, t!.rect.x + t!.rect.w / 2, t!.rect.y + t!.rect.h / 2);
  await page.mouse.click(p.x, p.y);
  await settle(page);
  expect(await tipOf(page), 'chạm vào bảng thì tắt').toBeNull();
});

test('chọn quân mình thì hiện bảng chỉ số, chạm xuyên qua bảng để đi được, đi rồi bảng tắt (I-667)', async ({ page }) => {
  await tapTile(page, 5, 13); // mèo
  await expectMode(page, 'select');
  const t = await tipOf(page);
  expect(t, 'chọn quân phải hiện bảng').not.toBeNull();
  expect(t!.pass, 'bảng của quân đang chọn cho chạm xuyên qua').toBe(true);
  expect(t!.title).toContain('Mèo');
  expect(t!.title, 'quân mình không ghi chữ địch').not.toContain('địch');
  // tìm một ô đi tới được mà đang nằm dưới bảng
  const ox = await page.evaluate(() => {
    const sc = (window as any).__game.scene.getScene('battle'), r = sc.tipRect, m = sc.mode;
    for (const k of m.reach.keys()) {
      const [x, y] = k.split(',').map(Number);
      if (sc.s.units.some((u: any) => u.x === x && u.y === y)) continue;
      const p = sc.screenXY(x, y);
      const cx = p.px + p.size / 2, cy = p.py + p.size / 2;
      if (cx >= r.x && cx <= r.x + r.w && cy >= r.y && cy <= r.y + r.h) return { x, y }; // tâm ô nằm trong bảng
    }
    return null;
  });
  expect(ox, 'có ô đi tới được nằm dưới bảng').not.toBeNull();
  await tapTile(page, ox!.x, ox!.y);
  await expectMode(page, 'action');
  expect(await tipOf(page), 'đi rồi thì bảng tắt').toBeNull();
  expect((await snap(page)).units.some(u => u.sp === 'meo' && u.x === ox!.x && u.y === ox!.y), 'quân đã đi tới ô dưới bảng').toBe(true);
});

test('chạm quân mình đã hành động thì hiện bảng có ghi chú, kéo bản đồ thì tắt (I-667)', async ({ page }) => {
  await tapTile(page, 5, 13);
  await tapTile(page, 5, 11);
  await tapRow(page, 0, 2); // Chờ
  await expectMode(page, 'idle');
  await tapTile(page, 5, 11);
  const t = await tipOf(page);
  expect(t, 'chạm quân đã hành động').not.toBeNull();
  expect(t!.lines.join(' / ')).toContain('Đã hành động');
  expect(t!.pass).toBe(false);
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
