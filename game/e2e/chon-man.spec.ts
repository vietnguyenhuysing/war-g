// Sảnh khi mở game (D-191) và chọn màn ở sảnh; mỗi màn một ván lưu riêng, thắng thì sang màn sau (D-134); bảng trước trận (I-778).
import { test, expect, Page } from '@playwright/test';
import { activeScene, expectMode, gameToPage, openLobby, settle, setup, snap, tapLobby, tapMenu, tapMore, tapRow, tapTile } from './helpers';

const mapName = (page: Page) => page.evaluate(() => (window as any).__game.scene.getScene('battle').s.name as string);
const lobbyInfo = (page: Page) => page.evaluate(() => {
  const l = (window as any).__game.scene.getScene('lobby');
  return { id: l.target.id as string, texts: l.layer.list.filter((o: any) => o.type === 'Text').map((o: any) => o.text as string) };
});

/** Đang ở trận thì về sảnh (menu ⋯ → Về sảnh), rồi mở danh sách màn, chạm màn thứ i (0 là màn 1) và chạm Vào trận ở bảng trước trận. */
async function pickStage(page: Page, i: number) {
  if (await activeScene(page) === 'battle') {
    await tapMore(page);
    await expectMode(page, 'menu');
    await tapMenu(page, 2, 5); // "Về sảnh"
    await expect.poll(() => activeScene(page)).toBe('lobby');
  }
  await tapLobby(page, 'stages');
  await tapLobby(page, i);
  expect(await lobbyMode(page), 'chạm màn thì mở bảng trước trận').toBe('brief');
  await tapLobby(page, 'go');
  await expect.poll(() => activeScene(page)).toBe('battle');
  await settle(page);
}

const lobbyMode = (page: Page) => page.evaluate(() => (window as any).__game.scene.getScene('lobby').mode as string);
/** Ghi sẵn tiến độ (các bản đã thắng, màn chọn gần nhất) rồi mở lại sảnh. */
async function withProgress(page: Page, won: string[], stage: string) {
  await openLobby(page);
  await page.evaluate(([w, st]) => { localStorage.setItem('bay-thu-da-thang', JSON.stringify(w)); localStorage.setItem('bay-thu-man-dang-chon', st as string); }, [won, stage] as const);
  await openLobby(page);
}

test('mở game là vào sảnh: lần đầu nút Bắt đầu đưa vào màn 1', async ({ page }) => {
  await openLobby(page);
  const info = await lobbyInfo(page);
  expect(info.id).toBe('vung-1-man-1');
  expect(info.texts).toContain('▶ Bắt đầu');
  expect(info.texts).toContain('Bát cơm trống trơn');
  await tapLobby(page, 'play');
  await expect.poll(() => activeScene(page)).toBe('battle');
  expect(await mapName(page)).toBe('Bát cơm trống trơn');
  expect((await snap(page)).round).toBe(1);
});

test('chọn màn ở sảnh: vào màn 1 với 3 đội kiến và 1 đội chuột', async ({ page }) => {
  await openLobby(page);
  await pickStage(page, 0);
  await expectMode(page, 'idle');
  expect(await mapName(page)).toBe('Bát cơm trống trơn');
  const s = await snap(page);
  expect(s.units.filter(u => u.sp === 'kien')).toHaveLength(3);
  expect(s.units.filter(u => u.sp === 'chuot-cong')).toHaveLength(1);
  expect(s.round).toBe(1);
});

test('đổi màn rồi quay lại thì ván dở của màn cũ vẫn còn; về sảnh thì nút là Đánh tiếp', async ({ page }) => {
  await openLobby(page);
  await pickStage(page, 0);
  await expectMode(page, 'idle');
  // Màn 1 có dắt tay ở vòng 1 (D-159): làm theo bước đầu, đội kiến được chỉ đi tới sát chuột rồi đánh
  const g = await page.evaluate(() => { const x = (window as any).__game.scene.getScene('battle').guide; return { fx: x.unit.x, fy: x.unit.y, tx: x.step.to.x, ty: x.step.to.y }; });
  await tapTile(page, g.fx, g.fy);
  await tapTile(page, g.tx, g.ty);
  await tapRow(page, 0, 1); // Đánh
  await tapRow(page, 0, 1); // Đánh!
  const moved = (u: { sp: string; x: number; y: number; done: boolean }) => u.sp === 'kien' && u.x === g.tx && u.y === g.ty && u.done;
  expect((await snap(page)).units.some(moved)).toBe(true);
  await pickStage(page, 1); // màn 2
  await expectMode(page, 'idle');
  expect(await mapName(page)).toBe('Tranh bàn ăn');
  await pickStage(page, 0); // về màn 1
  await expectMode(page, 'idle');
  expect(await mapName(page)).toBe('Bát cơm trống trơn');
  expect((await snap(page)).units.some(moved), 'ván dở của màn 1').toBe(true);
  // Về sảnh: thẻ là màn 1, nút Đánh tiếp; chạm là vào lại đúng ván đó
  await tapMore(page);
  await tapMenu(page, 2, 5);
  await expect.poll(() => activeScene(page)).toBe('lobby');
  const info = await lobbyInfo(page);
  expect(info.id).toBe('vung-1-man-1');
  expect(info.texts).toContain('▶ Đánh tiếp');
  await tapLobby(page, 'play');
  await expect.poll(() => activeScene(page)).toBe('battle');
  expect((await snap(page)).units.some(moved), 'Đánh tiếp vào lại ván dở').toBe(true);
});

test('thắng màn 1 thì có nút sang màn 2, và nút về sảnh; sảnh đưa sang màn 2', async ({ page }) => {
  await openLobby(page);
  await pickStage(page, 0);
  await expectMode(page, 'idle');
  await setup(page, `sc.s.winner = 'trong-nha';`);
  await page.evaluate(() => (window as any).__game.scene.getScene('battle').wake()); // vòng vẽ có thể đang nghỉ: cho vẽ thêm để nút mới nhận chạm
  await settle(page);
  const L = await page.evaluate(() => (window as any).__game.scene.getScene('battle').layoutInfo());
  // nút "🏠 Về sảnh" phía trên hai nút
  const home = await gameToPage(page, L.W / 2, L.H - 2 * L.BTN_H - L.GAP - 64 + L.BTN_H / 2);
  await page.mouse.click(home.x, home.y);
  await expect.poll(() => activeScene(page)).toBe('lobby');
  expect((await lobbyInfo(page)).id, 'thắng màn 1 rồi thì Chơi tiếp là màn 2').toBe('vung-1-man-2');
  await pickStage(page, 0); // vào lại màn 1 để thử nút sang màn 2
  await setup(page, `sc.s.winner = 'trong-nha';`);
  await page.evaluate(() => (window as any).__game.scene.getScene('battle').wake());
  await settle(page);
  const p = await gameToPage(page, L.W / 2 + 20 + 140, L.H - L.BTN_H - L.GAP - 40 + L.BTN_H / 2); // nút "▶ Màn 2" bên phải
  await page.mouse.click(p.x, p.y);
  await settle(page);
  await expect.poll(() => mapName(page)).toBe('Tranh bàn ăn');
  const s = await snap(page);
  expect(s.round).toBe(1);
  expect(new Set(s.units.map(u => u.sp))).toEqual(new Set(['chuot-cong', 'kien']));
});

test('danh sách màn ở sảnh có đủ 10 màn, nút nằm trong màn hình; chọn được màn 10', async ({ page }) => {
  await openLobby(page);
  await tapLobby(page, 'stages');
  const rs = await page.evaluate(() => { const l = (window as any).__game.scene.getScene('lobby'); return { rs: l.stageRects, H: (window as any).__game.scale.height }; });
  expect(rs.rs).toHaveLength(10);
  for (const r of rs.rs) { expect(r.y).toBeGreaterThanOrEqual(0); expect(r.y + r.h).toBeLessThanOrEqual(rs.H); }
  await tapLobby(page, 'close');
  await pickStage(page, 9);
  await expect.poll(() => mapName(page)).toBe('Ổ gấu mèo');
});

test('sảnh: các nút nằm trong màn hình; Cài đặt tắt hình thử thì trận vẽ hình khối', async ({ page }) => {
  await openLobby(page);
  const r = await page.evaluate(() => { const l = (window as any).__game.scene.getScene('lobby'); return { rects: l.rects, H: (window as any).__game.scale.height }; });
  for (const k of ['play', 'stages', 'settings']) { expect(r.rects[k].y + r.rects[k].h, k).toBeLessThanOrEqual(r.H); expect(r.rects[k].h, k).toBeGreaterThanOrEqual(88); }
  await tapLobby(page, 'settings');
  await tapLobby(page, 'art');
  expect(await page.evaluate(() => localStorage.getItem('bay-thu-hinh-thu'))).toBe('0');
  await tapLobby(page, 'close');
  await tapLobby(page, 'play');
  await expect.poll(() => activeScene(page)).toBe('battle');
  expect(await page.evaluate(() => (window as any).__game.scene.getScene('battle').artOn)).toBe(false);
});

test('bảng trước trận: Chơi tiếp mở bảng (luật màn, nút trong màn hình), Vào trận thì không bật lại bảng luật', async ({ page }) => {
  await withProgress(page, ['vung-1-man-1', 'vung-1-man-2', 'vung-1-man-3', 'vung-1-man-4', 'vung-1-man-5'], 'vung-1-man-6');
  expect((await lobbyInfo(page)).id).toBe('vung-1-man-6');
  await tapLobby(page, 'play');
  expect(await lobbyMode(page)).toBe('brief');
  const info = await lobbyInfo(page);
  expect(info.texts.some((t: string) => t.includes('Giữ được')), 'có luật thắng riêng của màn 6').toBe(true);
  expect(info.texts).toContain('💀 Thua khi');
  const r = await page.evaluate(() => { const l = (window as any).__game.scene.getScene('lobby'); return { rects: l.rects, H: (window as any).__game.scale.height }; });
  for (const k of ['go', 'brief-close', 'brief-thuong', 'brief-kho', 'brief-sieu-kho']) { expect(r.rects[k], k).toBeTruthy(); expect(r.rects[k].y, k).toBeGreaterThanOrEqual(0); expect(r.rects[k].y + r.rects[k].h, k).toBeLessThanOrEqual(r.H); }
  expect(r.rects.go.h).toBeGreaterThanOrEqual(88);
  await tapLobby(page, 'go');
  await expect.poll(() => activeScene(page)).toBe('battle');
  await settle(page);
  expect(await page.evaluate(() => localStorage.getItem('bay-thu-man-dang-chon'))).toBe('vung-1-man-6');
  expect(await page.evaluate(() => (window as any).__game.scene.getScene('battle').rulesCard), 'đã đọc luật ở bảng trước trận').toBe(false);
});

test('bảng trước trận: đổi độ khó ngay trong bảng; bản chưa mở thì có khoá; ✕ về lại danh sách màn', async ({ page }) => {
  await withProgress(page, ['vung-1-man-1', 'vung-1-man-2', 'vung-1-man-3', 'vung-1-man-4'], 'vung-1-man-4');
  await tapLobby(page, 'stages');
  await tapLobby(page, 3); // màn 4
  expect(await lobbyMode(page)).toBe('brief');
  const pick = () => page.evaluate(() => (window as any).__game.scene.getScene('lobby').pick.id as string);
  expect(await pick()).toBe('vung-1-man-4');
  expect((await lobbyInfo(page)).texts.some((t: string) => t.startsWith('Siêu khó') && t.includes('🔒')), 'Siêu khó còn khoá').toBe(true);
  await tapLobby(page, 'brief-sieu-kho'); // bị khoá: không đổi
  expect(await pick()).toBe('vung-1-man-4');
  await tapLobby(page, 'brief-kho');
  expect(await pick()).toBe('vung-1-man-4-kho');
  await tapLobby(page, 'brief-close');
  expect(await lobbyMode(page), 'đóng bảng thì về đúng chỗ cũ').toBe('stages');
  await tapLobby(page, 3);
  await tapLobby(page, 'brief-kho');
  await tapLobby(page, 'go');
  await expect.poll(() => activeScene(page)).toBe('battle');
  await expect.poll(() => page.evaluate(() => !!(window as any).__game.scene.getScene('battle').s?.name), 'cảnh trận đã dựng xong').toBe(true);
  expect(await page.evaluate(() => localStorage.getItem('bay-thu-man-dang-chon'))).toBe('vung-1-man-4-kho');
});
