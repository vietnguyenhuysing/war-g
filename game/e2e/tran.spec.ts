// Bài thử giao diện một lượt chơi trên bản đồ màn 4 (I-636). Chạy: npm run e2e --prefix game
import { expect, test } from '@playwright/test';
import { expectMode, gameToPage, openGame, settle, setup, snap, tapBuyItem, tapCenter, tapEndTurn, tapRow, tapTile, holdTile } from './helpers';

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

test('dự báo đánh: thanh máu trên hai quân nhấp nháy rồi đứng yên, câu nhắc không còn số sát thương (D-210)', async ({ page }) => {
  await setup(page, "const soc = sc.s.units.find(u => u.sp === 'soc'); soc.x = 5; soc.y = 12;");
  const state = () => page.evaluate(() => {
    const sc = (window as any).__game.scene.getScene('battle'), m = sc.mode;
    return {
      bars: sc.forecastBars as { uid: number; hp: number; lost: number }[], blinking: !!sc.blinkTween, info: sc.info as string,
      att: m.u?.uid as number | undefined, def: m.pick?.uid as number | undefined, running: (window as any).__game.loop.running as boolean,
    };
  });
  expect((await state()).bars, 'chưa chọn đánh thì không có thanh dự báo').toEqual([]);
  await tapTile(page, 5, 13); // chọn mèo
  await tapTile(page, 5, 12); // chạm sóc đứng sát
  await expectMode(page, 'target');
  const a = await state();
  expect(a.bars[0].uid, 'bên bị đánh có thanh').toBe(a.def);
  expect(a.bars[0].lost).toBeGreaterThan(0);
  expect(a.bars[0].lost).toBeLessThanOrEqual(a.bars[0].hp);
  for (const b of a.bars.slice(1)) { expect(b.uid, 'thanh còn lại là của bên đánh, khi bị trả đòn').toBe(a.att); expect(b.lost).toBeGreaterThan(0); }
  expect(a.info).toContain('đánh');
  expect(a.info).not.toMatch(/d/);
  expect(a.blinking).toBe(true);
  // Phần sẽ mất đổi màu: có lúc sang xanh rồi lại đỏ
  const red = () => page.evaluate(() => (window as any).__game.scene.getScene('battle').lossRed as boolean);
  await expect.poll(red, { intervals: [50] }).toBe(false);
  await expect.poll(red, { intervals: [50] }).toBe(true);
  // Nháy vài nhịp rồi đứng yên, thanh vẫn còn, vòng vẽ nghỉ (D-115)
  await expect.poll(async () => (await state()).blinking, { timeout: 8000 }).toBe(false);
  await expect.poll(async () => (await state()).running, { timeout: 5000 }).toBe(false);
  expect((await state()).bars.length).toBe(a.bars.length);
  expect(await red(), 'nháy xong đứng ở màu đỏ').toBe(true);
  // Quay lại thì thanh dự báo tắt
  await tapRow(page, 0, 2);
  await expectMode(page, 'action');
  expect((await state()).bars).toEqual([]);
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

test('giữ ngón tay 1 giây trên ô địa hình hoặc nhà thì hiện bảng thông tin, không đè lên ô, nằm trong khung bản đồ (I-665, D-142)', async ({ page }) => {
  const cases: [number, number, string, string][] = [
    [3, 5, 'Đồ đạc', 'Thủ +20'], // kệ
    [5, 7, 'Thảm', 'Thủ +10'],
    [6, 6, 'Gầm', 'Thủ +20'], // thùng giấy
    [2, 7, 'Nguồn xăng', '+20 xăng'],
    [2, 2, 'Nhà nhỏ', 'Của Ngoài vườn'], // nhà của địch
    [1, 1, 'Sàn', 'Không che chắn'],
  ];
  for (const [x, y, ten, dong] of cases) {
    await holdTile(page, x, y);
    const t = await tipOf(page);
    expect(t, `giữ ô (${x},${y}) phải hiện bảng`).not.toBeNull();
    expect(t!.title).toContain(ten);
    expect(t!.lines.join(' / ')).toContain(dong);
    const r = t!.rect, L = t!.L, k = t!.tile;
    expect(r.x, 'bảng nằm trong khung bản đồ (trái)').toBeGreaterThanOrEqual(L.BX - 1);
    expect(r.x + r.w, 'bảng nằm trong khung bản đồ (phải)').toBeLessThanOrEqual(L.BX + L.VW + 1);
    expect(r.y, 'bảng nằm trong khung bản đồ (trên)').toBeGreaterThanOrEqual(L.BY - 1);
    expect(r.y + r.h, 'bảng nằm trong khung bản đồ (dưới)').toBeLessThanOrEqual(L.BY + L.VH + 1);
    const khong = r.x >= k.x + k.s || r.x + r.w <= k.x || r.y >= k.y + k.s || r.y + r.h <= k.y;
    expect(khong, 'bảng không đè lên ô vừa giữ').toBe(true);
    // chạm vào chính bảng thì tắt bảng
    const p = await gameToPage(page, r.x + r.w / 2, r.y + r.h / 2);
    await page.mouse.click(p.x, p.y);
    await settle(page);
    expect(await tipOf(page), 'chạm vào bảng thì tắt').toBeNull();
  }
});

test('chạm thường (không giữ) thì không hiện bảng; đang có bảng thì chạm ô khác chỉ tắt bảng (D-142)', async ({ page }) => {
  await tapTile(page, 3, 5);
  expect(await tipOf(page), 'chạm nhanh ô đồ đạc: không bảng').toBeNull();
  await tapTile(page, 5, 3); // sóc của địch
  expect(await tipOf(page), 'chạm nhanh quân địch: không bảng').toBeNull();
  expect(await page.evaluate(() => (window as any).__game.scene.getScene('battle').peek?.sp), 'chạm quân địch vẫn xem vùng đi').toBe('soc');
  await tapTile(page, 5, 13); // mèo của mình
  await expectMode(page, 'select');
  expect(await tipOf(page), 'chọn quân mình: không bảng').toBeNull();
  await holdTile(page, 3, 5);
  expect(await tipOf(page), 'giữ trong lúc chọn quân thì hiện bảng').not.toBeNull();
  await expectMode(page, 'select');
  const before = await snap(page);
  await tapTile(page, 5, 11); // ô đi tới được: lần chạm này chỉ tắt bảng
  expect(await tipOf(page)).toBeNull();
  expect((await snap(page)).units, 'mèo chưa đi').toEqual(before.units);
  await expectMode(page, 'select');
});

test('kéo bản đồ thì bảng thông tin ô tắt (I-665)', async ({ page }) => {
  await holdTile(page, 3, 5);
  expect(await tipOf(page)).not.toBeNull();
  const c = await page.evaluate(() => { const r = (window as any).__game.canvas.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * 0.6 }; });
  await page.mouse.move(c.x, c.y);
  await page.mouse.down();
  for (let i = 1; i <= 6; i++) await page.mouse.move(c.x + i * 12, c.y + i * 8);
  await page.mouse.up();
  await settle(page);
  expect(await tipOf(page), 'kéo bản đồ thì tắt bảng').toBeNull();
});

test('nhả tay trước 1 giây thì không hiện bảng (D-142)', async ({ page }) => {
  await holdTile(page, 3, 5, 400);
  expect(await tipOf(page)).toBeNull();
});

// Bảng nhỏ thông tin quân (I-667), hiện khi giữ (D-142)
test('giữ trên quân địch thì hiện bảng chỉ số, không đè lên quân (I-667)', async ({ page }) => {
  await holdTile(page, 5, 3); // sóc của địch
  const t = await tipOf(page);
  expect(t, 'giữ quân địch phải hiện bảng').not.toBeNull();
  expect(t!.title).toContain('Sóc');
  expect(t!.title).toContain('địch');
  const text = t!.lines.join(' / ');
  for (const w of ['Máu', 'con', 'Công', 'Thủ', 'Bước', 'Né']) expect(text, 'bảng có ' + w).toContain(w);
  const r = t!.rect, L = t!.L, k = t!.tile;
  expect(r.x).toBeGreaterThanOrEqual(L.BX - 1);
  expect(r.x + r.w).toBeLessThanOrEqual(L.BX + L.VW + 1);
  expect(r.y).toBeGreaterThanOrEqual(L.BY - 1);
  expect(r.y + r.h).toBeLessThanOrEqual(L.BY + L.VH + 1);
  expect(r.x >= k.x + k.s || r.x + r.w <= k.x || r.y >= k.y + k.s || r.y + r.h <= k.y, 'bảng không đè lên quân vừa giữ').toBe(true);
  await tapTile(page, 5, 3);
  expect(await tipOf(page), 'chạm thì tắt bảng').toBeNull();
});

test('giữ trên quân mình thì hiện bảng, không chọn quân; nhả tay không làm gì thêm (I-667, D-142)', async ({ page }) => {
  await holdTile(page, 5, 13); // mèo
  const t = await tipOf(page);
  expect(t).not.toBeNull();
  expect(t!.title).toContain('Mèo');
  expect(t!.title, 'quân mình không ghi chữ địch').not.toContain('địch');
  await expectMode(page, 'idle');
});

test('giữ trên quân mình đã hành động thì bảng có ghi chú (I-667)', async ({ page }) => {
  await tapTile(page, 5, 13);
  await tapTile(page, 5, 11);
  await tapRow(page, 0, 2); // Chờ
  await expectMode(page, 'idle');
  await holdTile(page, 5, 11);
  const t = await tipOf(page);
  expect(t, 'giữ quân đã hành động').not.toBeNull();
  expect(t!.lines.join(' / ')).toContain('Đã hành động');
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

test('kết thúc lượt khi còn quân chưa đi: bàn tay chọc vài lần lên từng quân đó rồi đứng yên, vòng vẽ được nghỉ (D-203)', async ({ page }) => {
  const nudge = () => page.evaluate(() => {
    const sc = (window as any).__game.scene.getScene('battle');
    return { uids: [...sc.nudged] as number[], poking: !!sc.handTween, idle: sc.idleUnits().map((u: any) => u.uid) as number[] };
  });
  expect((await nudge()).uids, 'chưa bấm thì không có bàn tay').toEqual([]);
  await tapEndTurn(page);
  const n = await nudge();
  expect(n.uids.length).toBeGreaterThan(0);
  expect(n.uids.sort()).toEqual(n.idle.sort());
  expect(n.poking).toBe(true);
  // Chọc xong thì bàn tay đứng yên, vòng vẽ nghỉ để đỡ hao pin (D-115)
  await expect.poll(async () => (await nudge()).poking, { timeout: 5000 }).toBe(false);
  await expect.poll(() => page.evaluate(() => (window as any).__game.loop.running as boolean), { timeout: 5000 }).toBe(false);
  expect((await nudge()).uids.length).toBe(n.uids.length);
  // Chọn quân thì bàn tay tắt
  await tapTile(page, 5, 13);
  await expectMode(page, 'select');
  expect((await nudge()).uids).toEqual([]);
  // Bấm lại thì nhắc lại; bấm lần nữa thì bàn tay tắt và sang lượt
  await tapTile(page, 5, 13); // đứng yên
  await tapRow(page, 1, 2); // Huỷ
  await expectMode(page, 'idle');
  await tapEndTurn(page);
  expect((await nudge()).uids.length).toBeGreaterThan(0);
  await tapEndTurn(page);
  await expectMode(page, 'handoff');
  expect((await nudge()).uids).toEqual([]);
});

test('nhắc quân chưa đi: quân ngoài khung nhìn có mũi tên ở mép, chạm vào thì khung nhìn tới quân đó (D-204)', async ({ page }) => {
  const arrows = () => page.evaluate((): { uid: number; shown: boolean; x: number; y: number }[] => {
    const sc = (window as any).__game.scene.getScene('battle');
    sc.placeArrows();
    return sc.arrows.map((a: any) => ({ uid: a.uid, shown: a.c.visible, x: a.c.x, y: a.c.y }));
  });
  // Kéo khung nhìn lên góc trên trái: quân mình ở dưới đều ra ngoài khung nhìn
  await page.evaluate(() => { const sc = (window as any).__game.scene.getScene('battle'); sc.cameras.main.setScroll(-9999, -9999); });
  await tapEndTurn(page);
  const a = await arrows();
  const shown = a.filter(x => x.shown);
  expect(shown.length, 'có mũi tên cho quân ngoài khung nhìn').toBeGreaterThan(0);
  const L = await page.evaluate(() => (window as any).__game.scene.getScene('battle').layoutInfo());
  for (const s of shown) { // mũi tên nằm trong khung bản đồ
    expect(s.x).toBeGreaterThan(L.BX); expect(s.x).toBeLessThan(L.BX + L.VW);
    expect(s.y).toBeGreaterThan(L.BY); expect(s.y).toBeLessThan(L.BY + L.VH);
  }
  // Chạm mũi tên: khung nhìn tới quân đó, mũi tên của nó ẩn, lời nhắc vẫn còn
  const p = await gameToPage(page, shown[0].x, shown[0].y);
  await page.mouse.click(p.x, p.y);
  await expect.poll(async () => (await arrows()).find(x => x.uid === shown[0].uid)?.shown).toBe(false);
  expect(await page.evaluate(() => (window as any).__game.scene.getScene('battle').confirmEnd)).toBe(true);
  await expect.poll(() => page.evaluate(() => (window as any).__game.scene.getScene('battle').cameras.main.panEffect.isRunning)).toBe(false); // chờ lướt xong
  await settle(page); // và vẽ lại xong, để tapTile đọc đúng khung nhìn
  // Chọn quân thì mũi tên tắt
  await tapTile(page, 5, 13);
  await expectMode(page, 'select');
  expect(await arrows()).toEqual([]);
});

test('chạm câu nhắc thì khung nhìn lướt lần lượt tới từng quân chưa đi (D-205)', async ({ page }) => {
  const state = () => page.evaluate(() => {
    const sc = (window as any).__game.scene.getScene('battle');
    const c = sc.cameras.main, u = sc.s.units.find((o: any) => o.uid === sc.nudgeAt);
    const p = u ? sc.screenXY(u.x, u.y) : null, L = sc.layoutInfo();
    const seen = !!p && p.px + p.size / 2 > L.BX && p.px + p.size / 2 < L.BX + L.VW && p.py + p.size / 2 > L.BY && p.py + p.size / 2 < L.BY + L.VH;
    return { at: sc.nudgeAt as number | null, seen, panning: c.panEffect.isRunning as boolean, confirm: sc.confirmEnd as boolean, idle: sc.idleUnits().length as number };
  });
  const tapInfo = async () => {
    const L = await page.evaluate(() => (window as any).__game.scene.getScene('battle').layoutInfo());
    const p = await gameToPage(page, L.W / 2, L.BY + L.VH + L.GAP + L.INFO_H / 2);
    await page.mouse.click(p.x, p.y);
    await settle(page);
  };
  await page.evaluate(() => { const sc = (window as any).__game.scene.getScene('battle'); sc.cameras.main.setScroll(-9999, -9999); });
  await tapEndTurn(page);
  const n = (await state()).idle;
  expect(n).toBeGreaterThan(1);
  const visited: number[] = [];
  for (let i = 0; i < n; i++) {
    const before = (await state()).at;
    await tapInfo();
    await expect.poll(async () => { const s = await state(); return s.at !== before && !s.panning && s.seen; }).toBe(true);
    visited.push((await state()).at!);
  }
  expect(new Set(visited).size, 'mỗi lần chạm tới một quân khác').toBe(n);
  await tapInfo(); // hết vòng thì quay lại con đầu
  await expect.poll(async () => (await state()).at).toBe(visited[0]);
  expect((await state()).confirm, 'lời nhắc vẫn còn').toBe(true);
  await expect.poll(() => page.evaluate(() => (window as any).__game.loop.running as boolean), { timeout: 5000 }).toBe(false); // lướt, chọc xong thì vòng vẽ nghỉ
  await tapEndTurn(page);
  await expectMode(page, 'handoff');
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
