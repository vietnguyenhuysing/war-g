// Bài thử sương mù (I-669 đến I-672). Bản đồ màn 4 chưa bật sương mù nên bật bằng setup (sc.s.fog = true).
// Quân Trong nhà lúc đầu: kiến (6,13) nhìn 2, chó (8,13) nhìn 4, mèo (5,13) và (7,13) nhìn 2; nhà lớn (6,14) sáng 1 ô quanh nó.
import { expect, test } from '@playwright/test';
import { expectMode, holdTile, openGame, settle, setup, snap, tapCenter, tapEndTurn, tapTile } from './helpers';

const scene = (page: any, fn: string) => page.evaluate((code: string) => new Function('sc', code)((window as any).__game.scene.getScene('battle')), fn);

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  (page as any).errors = errors;
});
test.afterEach(async ({ page }) => {
  expect((page as any).errors, 'lỗi JavaScript trên trang').toEqual([]);
});

async function vaoVan(page: any, them = '') {
  await openGame(page);
  await expectMode(page, 'handoff');
  await tapCenter(page);
  await setup(page, 'sc.s.fog = true;' + them);
  await expectMode(page, 'idle');
}

test('quân địch ngoài tầm nhìn không hiện; chạm ô của nó như chạm ô trống', async ({ page }) => {
  await vaoVan(page);
  expect(await scene(page, "return sc.sight !== null"), 'có sương mù').toBe(true);
  expect(await scene(page, "return sc.seen(sc.s.units.find(u => u.sp === 'soc'))"), 'sóc ở xa bị che').toBe(false);
  await holdTile(page, 5, 3); // ô con sóc đang đứng: giữ cũng không lộ nó
  expect(await scene(page, 'return sc.peek'), 'không xem được vùng đi của quân bị che').toBeNull();
  const tip = await scene(page, 'return sc.tip && sc.tip.title');
  expect(tip ?? '', 'không hiện bảng của quân bị che').not.toContain('Sóc');
});

test('quân địch vào tầm nhìn thì hiện và chạm xem được', async ({ page }) => {
  await vaoVan(page, "const soc = sc.s.units.find(u => u.sp === 'soc'); soc.x = 5; soc.y = 11;"); // cách mèo (5,13) 2 ô
  expect(await scene(page, "return sc.seen(sc.s.units.find(u => u.sp === 'soc'))")).toBe(true);
  await holdTile(page, 5, 11); // giữ 1 giây thì hiện bảng (D-142)
  expect(await scene(page, 'return sc.tip && sc.tip.title')).toContain('Sóc');
});

test('đi vào chỗ có quân địch nấp thì bị chặn ở ô trước nó, hết lượt, không hoàn tác được', async ({ page }) => {
  await vaoVan(page, "const c = sc.s.units.find(u => u.sp === 'chuot-cong'); c.x = 6; c.y = 10;"); // cách kiến (6,13) 3 ô: bị che
  expect(await scene(page, "return sc.seen(sc.s.units.find(u => u.sp === 'chuot-cong' && u.x === 6))")).toBe(false);
  await tapTile(page, 6, 13); // kiến
  await expectMode(page, 'select');
  expect(await scene(page, "return sc.mode.reach.has('6,10')"), 'ô có địch nấp vẫn hiện là đi được').toBe(true);
  await tapTile(page, 6, 10);
  await expectMode(page, 'idle');
  const kien = (await snap(page)).units.find(u => u.sp === 'kien')!;
  expect([kien.x, kien.y], 'dừng trước quân địch').toEqual([6, 11]);
  expect(kien.done, 'hết lượt').toBe(true);
  expect(await scene(page, 'return sc.info')).toContain('bị chặn');
  expect(await scene(page, 'return sc.pendingUndo === null && sc.undo.length === 0'), 'không hoàn tác được').toBe(true);
  expect(await scene(page, "return sc.seen(sc.s.units.find(u => u.sp === 'chuot-cong' && u.x === 6))"), 'giờ thì thấy nó').toBe(true);
});

test('đi rồi thấy thêm quân địch thì không còn nút Huỷ; không thấy gì mới thì vẫn Huỷ được', async ({ page }) => {
  await vaoVan(page, "const c = sc.s.units.find(u => u.sp === 'chuot-cong'); c.x = 4; c.y = 10;"); // cách mèo (5,13) 4 ô: bị che; ô sàn (ô (5,9) là gầm, quân nấp ở đó không lộ)
  // mèo (7,13) đi lên (7,12): vẫn chưa thấy gì mới, Huỷ được
  await tapTile(page, 7, 13);
  await tapTile(page, 7, 12);
  await expectMode(page, 'action');
  expect(await scene(page, 'return sc.actionItems(sc.mode.u).map(i => i[0])')).toContain('✕ Huỷ');
  await scene(page, 'sc.cancelMove()');
  await settle(page); // vừa vẽ lại: chờ các ô mới nhận chạm được
  // mèo (5,13) đi lên (5,11): nhìn 2 ô, thấy con chuột ở (4,10)
  await tapTile(page, 5, 13);
  await tapTile(page, 5, 11);
  await expectMode(page, 'action');
  expect(await scene(page, 'return sc.actionItems(sc.mode.u).map(i => i[0])'), 'thấy thêm địch: bỏ nút Huỷ').not.toContain('✕ Huỷ');
  expect(await scene(page, 'return sc.info')).toContain('không đi lại được');
});

test('hai người chung máy: màn chuyền máy che kín bản đồ', async ({ page }) => {
  await vaoVan(page);
  await tapEndTurn(page);
  await tapEndTurn(page);
  await expectMode(page, 'handoff');
  // phe đang xem đổi sang Ngoài vườn: quân Trong nhà ở xa bị che
  expect(await scene(page, "return sc.viewer")).toBe('ngoai-vuon');
  expect(await scene(page, "return sc.seen(sc.s.units.find(u => u.sp === 'kien'))")).toBe(false);
});

test('chơi với máy trong sương mù: máy chơi xong lượt, không báo chỗ của quân người chơi không thấy', async ({ page }) => {
  await openGame(page, '/?ai=1&aiMs=0');
  await setup(page, 'sc.s.fog = true;');
  // mỗi khi máy báo "đi tới (x, y)" thì quân ở ô đó phải đang hiện với người chơi
  await scene(page, "window.__bad = []; window.__n = 0; const f = sc.setMode.bind(sc); sc.setMode = m => { const mm = /đi tới \\((\\d+), (\\d+)\\)/.exec(sc.info); if (mm) { window.__n++; const u = sc.s.units.find(o => o.x === +mm[1] - 1 && o.y === +mm[2] - 1); if (!u || !sc.seenNow(u)) window.__bad.push(sc.info); } return f(m); };");
  await tapEndTurn(page);
  await tapEndTurn(page);
  await expect.poll(async () => { const s = await snap(page); return s.mode === 'idle' && s.side === 'trong-nha' && s.round >= 2; }, { timeout: 25_000 }).toBe(true);
  expect(await page.evaluate(() => (window as any).__bad), 'các dòng báo lộ chỗ quân bị che').toEqual([]);
});

test('màn 4 vùng 1 chưa bật sương mù: thấy hết (D-125)', async ({ page }) => {
  await openGame(page, '/?ai=0&fog=mac-dinh'); // không ép bật hay tắt
  expect(await scene(page, 'return sc.s.fog')).toBe(false);
  expect(await scene(page, "return sc.seen(sc.s.units.find(u => u.sp === 'soc'))"), 'quân địch ở xa vẫn thấy').toBe(true);
});
