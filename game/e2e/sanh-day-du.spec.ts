// Sảnh bản đầy đủ theo mock 4 (D-224): thanh trên, thanh vùng, nút nổi quà và quảng cáo, thanh tab Bầy thú, Đi, Nhiệm vụ, Shop.
// Phần chưa có hệ thống là bản mẫu: chạm nút chỉ hiện câu báo, không đổi gì.
import { test, expect, Page } from '@playwright/test';
import { activeScene, openLobby, tapLobby } from './helpers';

const L = (page: Page) => page.evaluate(() => {
  const l = (window as any).__game.scene.getScene('lobby');
  return {
    page: l.page as string, mode: l.mode as string, detail: l.bt.detail as string | null, dtab: l.bt.dtab as string,
    rects: l.rects as Record<string, { x: number; y: number; w: number; h: number }>, H: (window as any).__game.scale.height as number, W: (window as any).__game.scale.width as number,
    texts: l.layer.list.flatMap((o: any) => (o.type === 'Text' ? [o.text] : o.type === 'Container' ? o.list.filter((c: any) => c.type === 'Text').map((c: any) => c.text) : [])) as string[],
    toast: performance.now() < l.toastUntil,
  };
});

/** Mọi nút của trang đang mở nằm trọn trong màn hình. */
async function allInside(page: Page) {
  const s = await L(page);
  for (const [k, r] of Object.entries(s.rects)) {
    expect(r.x, k).toBeGreaterThanOrEqual(0);
    expect(r.y, k).toBeGreaterThanOrEqual(0);
    expect(r.x + r.w, k).toBeLessThanOrEqual(s.W + 1);
    expect(r.y + r.h, k).toBeLessThanOrEqual(s.H + 1);
  }
}

async function withProgress(page: Page, won: string[]) {
  await openLobby(page);
  await page.evaluate((w) => { localStorage.setItem('bay-thu-da-thang', JSON.stringify(w)); localStorage.removeItem('bay-thu-man-dang-chon'); }, won);
  await openLobby(page);
}

test('sảnh đầy đủ: thanh trên số mẫu, thanh vùng mở danh sách màn, ⚙ mở cài đặt, thanh tab có 4 tab', async ({ page }) => {
  await openLobby(page);
  const s = await L(page);
  expect(s.page).toBe('di');
  for (const t of ['⚡ 86/100', '🪙 1.250', '🌱 340', 'Các vùng ›', 'Bầy thú', 'Đi', 'Nhiệm vụ', 'Shop']) expect(s.texts, t).toContain(t);
  for (const k of ['play', 'stages', 'settings', 'gift', 'ad', 'tab-bay-thu', 'tab-di', 'tab-nhiem-vu', 'tab-shop']) {
    expect(s.rects[k], k).toBeTruthy();
    expect(s.rects[k].h, k).toBeGreaterThanOrEqual(88);
  }
  expect(s.rects.play.y + s.rects.play.h, 'nút Chơi tiếp nằm trên thanh tab').toBeLessThanOrEqual(s.rects['tab-di'].y);
  await allInside(page);
  await tapLobby(page, 'stages');
  expect((await L(page)).mode).toBe('stages');
  await tapLobby(page, 'close');
  await tapLobby(page, 'settings');
  expect((await L(page)).mode).toBe('settings');
  await tapLobby(page, 'close');
  expect((await L(page)).mode).toBe('home');
});

test('nút nổi quà và quảng cáo mở bảng mẫu, nút trong bảng chỉ báo bản mẫu; ✕ đóng', async ({ page }) => {
  await openLobby(page);
  await tapLobby(page, 'gift');
  let s = await L(page);
  expect(s.mode).toBe('gift');
  expect(s.texts).toContain('Quà mỗi ngày');
  await allInside(page);
  await tapLobby(page, 'nhan-qua');
  expect((await L(page)).toast, 'chạm Nhận thì báo bản mẫu').toBe(true);
  await tapLobby(page, 'popup-close');
  expect((await L(page)).mode).toBe('home');
  await tapLobby(page, 'ad');
  s = await L(page);
  expect(s.mode).toBe('ad');
  await allInside(page);
  await tapLobby(page, 'de-sau');
  expect((await L(page)).mode).toBe('home');
  expect(await activeScene(page)).toBe('lobby');
});

test('tab Bầy thú: lưới loài phe mình, loài chưa mở có khoá; chi tiết loài có chỉ số, khắc chế lấy từ dữ liệu game; chuyển loài', async ({ page }) => {
  await withProgress(page, ['vung-1-man-1', 'vung-1-man-2', 'vung-1-man-3', 'vung-1-man-4']); // tới màn 5: mở kiến, chó, mèo, vẹt nhỏ
  await tapLobby(page, 'tab-bay-thu');
  let s = await L(page);
  expect(s.page).toBe('bay-thu');
  for (const t of ['Kiến', 'Chó', 'Mèo', 'Vẹt nhỏ', 'Bồ câu', '🔒 Màn 8']) expect(s.texts, t).toContain(t);
  await allInside(page);
  await tapLobby(page, 'card-bo-cau'); // chưa mở
  s = await L(page);
  expect(s.detail).toBeNull();
  expect(s.toast).toBe(true);
  await tapLobby(page, 'loc-giap'); // lọc Giáp binh: chỉ chó, mèo
  s = await L(page);
  expect(s.rects['card-cho']).toBeTruthy();
  expect(s.rects['card-kien']).toBeFalsy();
  await tapLobby(page, 'card-meo');
  s = await L(page);
  expect(s.detail).toBe('meo');
  expect(s.texts).toContain('4 con × 80');
  expect(s.rects['tab-di'], 'trang chi tiết che thanh tab').toBeFalsy();
  await allInside(page);
  await tapLobby(page, 'dt-khac-che');
  s = await L(page);
  expect(s.texts).toContain('Mèo đánh ai');
  expect(s.texts).toContain('120%'); // mèo (xe tăng) đánh sóc (xe jeep): bảng khắc chế
  await allInside(page);
  await tapLobby(page, 'next');
  expect((await L(page)).detail).toBe('vet');
  await tapLobby(page, 'back');
  s = await L(page);
  expect(s.detail).toBeNull();
  await tapLobby(page, 'bt-sao');
  s = await L(page);
  expect(s.texts).toContain('Cấp bảng sao 7');
  await allInside(page);
});

test('tab Nhiệm vụ, Shop là bản mẫu; tab Đi về lại sảnh', async ({ page }) => {
  await openLobby(page);
  await tapLobby(page, 'tab-nhiem-vu');
  let s = await L(page);
  expect(s.page).toBe('nhiem-vu');
  expect(s.texts).toContain('Thắng 2 trận');
  await allInside(page);
  await tapLobby(page, 'nhan-0');
  expect((await L(page)).toast).toBe(true);
  await tapLobby(page, 'tab-shop');
  s = await L(page);
  expect(s.page).toBe('shop');
  expect(s.texts).toContain('Hàng hôm nay');
  await allInside(page);
  await tapLobby(page, 'tab-di');
  s = await L(page);
  expect(s.page).toBe('di');
  await tapLobby(page, 'play');
  await expect.poll(() => activeScene(page)).toBe('battle');
});
