// Sảnh bản đầy đủ theo mock 4 (D-224): thanh trên, thanh vùng, nút nổi quà và quảng cáo, thanh tab Bầy thú, Đi, Nhiệm vụ, Shop.
// Phần chưa có hệ thống là bản mẫu: chạm nút chỉ hiện câu báo, không đổi gì.
import { test, expect, Page } from '@playwright/test';
import { activeScene, gameToPage, openLobby, settle, tapBuyItem, tapLobby, tapTile } from './helpers';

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
  for (const t of ['⚡ 100/100', '🪙 1.250', '🌱 0', 'Các vùng ›', 'Bầy thú', 'Đi', 'Nhiệm vụ', 'Shop']) expect(s.texts, t).toContain(t);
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
  expect(s.texts).toContain('Cấp chỉ huy');
  await allInside(page);
});

// Bảng sao thật (D-084, D-085, D-087, D-234): cấp tính từ sao đã kiếm, sao trong túi, nâng ô, lưu trong máy
test('bảng sao: cấp theo sao đã kiếm, nâng ô trừ sao trong túi, đặt lại trả sao; trước màn 3 bảng khoá', async ({ page }) => {
  await withProgress(page, ['vung-1-man-1']); // 3 sao: chưa tới màn 3
  await page.evaluate(() => { localStorage.removeItem('bay-thu-chi-huy'); });
  await tapLobby(page, 'tab-bay-thu');
  await tapLobby(page, 'bt-sao');
  let s = await L(page);
  expect(s.texts).toContain('Bảng sao mở khi tới màn 3');
  await withProgress(page, ['vung-1-man-1', 'vung-1-man-2', 'vung-1-man-3', 'vung-1-man-4']); // 10 sao: cấp 5
  await tapLobby(page, 'tab-bay-thu');
  await tapLobby(page, 'bt-sao');
  s = await L(page);
  expect(s.texts).toContain('10'); // sao trong túi, chỉ ghi một chỗ ở góc phải đầu trang
  expect(s.texts).not.toContain('Túi');
  expect(s.texts).toContain('10/12'); // thẻ cấp chỉ huy: sao đã kiếm trên sao tới cấp kế
  expect(s.texts).toContain('Còn 2 ★ lên cấp 6');
  expect(s.texts).toContain('Chọn đơn vị để nâng cấp'); // màn chính là danh sách đơn vị
  expect(s.texts).toContain('Nâng được');
  await tapLobby(page, 'sao-the-Bộ binh'); // chạm một đơn vị mới ra bảng nâng cấp của nó
  s = await L(page);
  expect(s.texts).toContain('Máu bộ binh');
  expect(s.texts).toContain('Cấp 12'); // Thủ bộ binh: chưa mở khoá
  expect(s.texts).toContain('để mở khoá');
  expect(s.texts).toContain('Bậc I · 0/5');
  await tapLobby(page, 'sao-mau:Bộ binh');
  await tapLobby(page, 'sao-mau:Bộ binh');
  s = await L(page);
  expect(s.texts).toContain('8');
  expect(s.texts).toContain('Bậc I · 2/5');
  expect(s.texts).toContain('+2%');
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('bay-thu-chi-huy') ?? '{}')['mau:Bộ binh'])).toBe(2);
  await allInside(page);
  await tapLobby(page, 'sao-quay-lai');
  await page.evaluate(() => { const l = (window as any).__game.scene.getScene('lobby'); l.scrollTo(l.scrollMax); }); // Kỹ năng ở cuối danh sách
  await tapLobby(page, 'sao-the-Kỹ năng');
  s = await L(page);
  expect(s.texts).toContain('★ Hành quân gấp'); // chưa chọn lần nào: mang sẵn kỹ năng đã mở (D-235)
  expect(s.texts.some(t => t.startsWith('Ô mang kỹ năng: 1/4'))).toBe(true);
  await tapLobby(page, 'ky-nang-5'); // chạm: bỏ ra
  await expect.poll(async () => (await L(page)).texts).toContain('✓ Hành quân gấp');
  expect(s.texts.some(t => t.startsWith('Đang mang 1/1'))).toBe(true);
  await tapLobby(page, 'ky-nang-5'); // chạm lần nữa: mang lại
  await expect.poll(async () => (await L(page)).texts).toContain('★ Hành quân gấp');
  await tapLobby(page, 'sao-quay-lai');
  await tapLobby(page, 'sao-the-Bộ binh');
  await tapLobby(page, 'sao-dat-lai');
  await expect.poll(async () => (await L(page)).texts).toContain('Hoàn 2 ★'); // chạm lần đầu chỉ hỏi lại: Huỷ | Hoàn X ★
  expect(await page.evaluate(() => localStorage.getItem('bay-thu-chi-huy'))).not.toBe('{}');
  await tapLobby(page, 'sao-dat-lai-huy'); // Huỷ: không trả gì
  expect(await page.evaluate(() => localStorage.getItem('bay-thu-chi-huy'))).not.toBe('{}');
  await tapLobby(page, 'sao-dat-lai');
  await tapLobby(page, 'sao-dat-lai-ok'); // Hoàn: trả sao
  await expect.poll(async () => (await L(page)).texts).toContain('10');
  expect(await page.evaluate(() => localStorage.getItem('bay-thu-chi-huy'))).toBe('{}');
});

// Ván mới ở màn 4 chạy trên số đã nâng; màn 1 và 2 chạy số gốc (D-080)
test('cấp chỉ huy vào trận: màn 5 kiến có 306 máu sau khi nâng 2 lần Máu bộ binh', async ({ page }) => {
  await openLobby(page);
  await page.evaluate(() => {
    localStorage.setItem('bay-thu-da-thang', JSON.stringify(['vung-1-man-1', 'vung-1-man-2', 'vung-1-man-3', 'vung-1-man-4']));
    localStorage.setItem('bay-thu-chi-huy', JSON.stringify({ 'mau:Bộ binh': 2 }));
    localStorage.setItem('bay-thu-man-dang-chon', 'vung-1-man-5');
    for (const k of Object.keys(localStorage)) if (k.startsWith('bay-thu-van-dang-choi')) localStorage.removeItem(k);
  });
  await openLobby(page);
  const hp = (id: string) => page.evaluate((sp) => { const b = (window as any).__game.scene.getScene('battle'); return b.s.units.find((u: any) => u.sp === sp)?.hp as number; }, id);
  await tapLobby(page, 'play');
  await tapLobby(page, 'go'); // bảng trước trận: Vào trận
  await page.waitForFunction(() => (window as any).__game.scene.isActive('battle'));
  expect(await hp('kien')).toBe(306);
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

// Kỹ năng mang theo vào trận (D-091, D-235): bảng trước trận ghi kỹ năng; trong trận nút ✨ mở bảng kỹ năng; Hành quân gấp cho đội vừa gọi đi ngay
test('kỹ năng: bảng trước trận ghi Hành quân gấp; gọi kiến, bấm ✨ rồi Dùng thì kiến đi được ngay, kỹ năng hết lượt dùng', async ({ page }) => {
  await openLobby(page);
  await page.evaluate(() => {
    localStorage.setItem('bay-thu-da-thang', JSON.stringify(['vung-1-man-1', 'vung-1-man-2', 'vung-1-man-3', 'vung-1-man-4']));
    for (const k of ['bay-thu-chi-huy', 'bay-thu-ky-nang-mang']) localStorage.removeItem(k);
    localStorage.setItem('bay-thu-man-dang-chon', 'vung-1-man-5');
    for (const k of Object.keys(localStorage)) if (k.startsWith('bay-thu-van-dang-choi')) localStorage.removeItem(k);
  });
  await openLobby(page);
  await tapLobby(page, 'play');
  expect((await L(page)).texts).toContain('★ Hành quân gấp');
  // Đổi kỹ năng trực tiếp ngay trong bảng trước trận, không văng sang tab Bầy thú
  await tapLobby(page, 'brief-ky-nang');
  expect((await L(page)).mode).toBe('brief-skills');
  await allInside(page);
  await tapLobby(page, 'chon-ky-nang-hanh-quan'); // bỏ ra
  expect((await L(page)).texts).toContain('+ Chọn kỹ năng');
  await tapLobby(page, 'chon-ky-nang-hanh-quan'); // mang lại
  await tapLobby(page, 'brief-skills-close');
  expect((await L(page)).mode).toBe('brief');
  expect((await L(page)).texts).toContain('★ Hành quân gấp');
  await tapLobby(page, 'go');
  await page.waitForFunction(() => (window as any).__game.scene.isActive('battle'));
  await settle(page);
  const B = () => page.evaluate(() => {
    const b = (window as any).__game.scene.getScene('battle');
    return { mode: b.mode.k as string, skills: b.s.skills as string[], used: b.s.skillUsed as string[], fresh: b.s.units.filter((u: any) => u.side === 'trong-nha' && u.fresh).length as number };
  });
  expect((await B()).skills).toEqual(['hanh-quan']);
  const lon = await page.evaluate(() => {
    const s = (window as any).__game.scene.getScene('battle').s;
    const b = s.buildings.find((x: any) => x.kind === 'lon' && x.owner === 'trong-nha' && !s.units.some((u: any) => u.x === x.x && u.y === x.y));
    return { x: b.x, y: b.y };
  });
  await tapTile(page, lon.x, lon.y);
  await expect.poll(async () => (await B()).mode).toBe('buy');
  const count = await page.evaluate(() => { const b = (window as any).__game.scene.getScene('battle'); return b.layer.list.filter((o: any) => o.type === 'Text' && / · .*🌾/.test(o.text)).length as number; });
  await tapBuyItem(page, 0, count); // kiến
  await expect.poll(async () => (await B()).fresh).toBe(1);
  const tapSk = async () => {
    const L2 = await page.evaluate(() => (window as any).__game.scene.getScene('battle').layoutInfo());
    const p = await gameToPage(page, L2.BX + 262 + 44, L2.H - L2.GAP - L2.BTN_H / 2);
    await page.mouse.click(p.x, p.y);
    await settle(page);
  };
  await tapSk();
  await expect.poll(async () => (await B()).mode).toBe('skills');
  const r = await page.evaluate(() => { const o = (window as any).__game.scene.getScene('battle').layer.list.find((x: any) => x.name === 'ky-nang-hanh-quan'); return o && { x: o.x + o.width / 2, y: o.y + o.height / 2 }; });
  expect(r).toBeTruthy();
  const p = await gameToPage(page, r!.x, r!.y);
  await page.mouse.click(p.x, p.y);
  await settle(page);
  await expect.poll(async () => (await B()).mode).toBe('select'); // kiến được chọn sẵn, đi được ngay
  const after = await B();
  expect(after.fresh).toBe(0);
  expect(after.used).toEqual(['hanh-quan']);
});

// Cấp binh chủng bằng hạt giống (D-086, D-236): lên cấp trừ hạt giống, trần cấp 3 ở vùng 1 (D-237); ván mới cộng 6% máu
test('cấp binh chủng: kiến lên cấp 2 tốn 🌱 2.700, cấp 3 tốn 🌱 4.200 (D-239), chạm trần vùng 1 thì khoá; vào màn 5 kiến 318 máu', async ({ page }) => {
  await openLobby(page);
  await page.evaluate(() => {
    localStorage.setItem('bay-thu-da-thang', JSON.stringify(['vung-1-man-1', 'vung-1-man-2', 'vung-1-man-3', 'vung-1-man-4']));
    localStorage.setItem('bay-thu-hat-giong', '7000');
    for (const k of ['bay-thu-chi-huy', 'bay-thu-cap-binh-chung']) localStorage.removeItem(k);
    localStorage.setItem('bay-thu-man-dang-chon', 'vung-1-man-5');
    for (const k of Object.keys(localStorage)) if (k.startsWith('bay-thu-van-dang-choi')) localStorage.removeItem(k);
  });
  await openLobby(page);
  expect((await L(page)).texts).toContain('🌱 7.000');
  await tapLobby(page, 'tab-bay-thu');
  expect((await L(page)).texts).toContain('Cấp 1 ▲');
  await tapLobby(page, 'card-kien');
  await tapLobby(page, 'dt-cuong-hoa');
  let s = await L(page);
  expect(s.texts).toContain('Bộ binh: cấp 1 / 10');
  await allInside(page);
  await tapLobby(page, 'nang');
  await expect.poll(async () => (await L(page)).texts).toContain('Bộ binh: cấp 2 / 10');
  expect(await page.evaluate(() => localStorage.getItem('bay-thu-hat-giong'))).toBe('4300');
  await tapLobby(page, 'nang');
  await expect.poll(async () => (await L(page)).texts).toContain('Bộ binh: cấp 3 / 10');
  s = await L(page);
  expect(s.texts).toContain('🌱 100');
  expect(s.texts).toContain('🔒 Trần 3');
  expect(await page.evaluate(() => localStorage.getItem('bay-thu-hat-giong'))).toBe('100');
  await tapLobby(page, 'nang'); // trần: không trừ thêm
  expect(await page.evaluate(() => localStorage.getItem('bay-thu-hat-giong'))).toBe('100');
  await tapLobby(page, 'back');
  await tapLobby(page, 'tab-di');
  await tapLobby(page, 'play');
  await tapLobby(page, 'go');
  await page.waitForFunction(() => (window as any).__game.scene.isActive('battle'));
  expect(await page.evaluate(() => (window as any).__game.scene.getScene('battle').s.units.find((u: any) => u.sp === 'kien')?.hp)).toBe(318);
});

// Thể lực và quét nhanh (D-090, D-240): quét màn đã thắng bản Khó; thiếu thể lực thì không vào trận; vào trận trừ thể lực
test('thể lực và quét nhanh: quét ×5 màn 4 được 🌱 750 tốn ⚡40; thiếu thể lực thì ở lại sảnh; vào trận trừ ⚡6', async ({ page }) => {
  await openLobby(page);
  await page.evaluate(() => {
    localStorage.setItem('bay-thu-da-thang', JSON.stringify(['vung-1-man-1', 'vung-1-man-2', 'vung-1-man-3', 'vung-1-man-4', 'vung-1-man-4-kho']));
    localStorage.setItem('bay-thu-hat-giong', '0');
    for (const k of Object.keys(localStorage)) if (k.startsWith('bay-thu-van-dang-choi')) localStorage.removeItem(k);
  });
  await openLobby(page);
  expect((await L(page)).texts).toContain('⚡ 105/105'); // 11 sao là cấp chỉ huy 5: tối đa 105; vừa lên cấp nên hồi đầy
  await page.evaluate(() => localStorage.setItem('bay-thu-the-luc', JSON.stringify({ v: 50, t: Date.now() })));
  await openLobby(page);
  expect((await L(page)).texts).toContain('⚡ 50/105');
  await tapLobby(page, 'stages');
  await tapLobby(page, 3); // màn 4
  let s = await L(page);
  expect(s.mode).toBe('brief');
  expect(s.texts).toContain('⚡ Quét nhanh ×5\n🌱 +750 · ⚡ −40');
  await allInside(page);
  const v = () => page.evaluate(() => JSON.parse(localStorage.getItem('bay-thu-the-luc') ?? '{}').v);
  await tapLobby(page, 'quet-5');
  expect(await page.evaluate(() => localStorage.getItem('bay-thu-hat-giong'))).toBe('750');
  expect(await v()).toBe(10);
  await tapLobby(page, 'quet-1');
  expect(await v()).toBe(2);
  await tapLobby(page, 'quet-1'); // thiếu thể lực: không quét
  expect(await v()).toBe(2);
  expect(await page.evaluate(() => localStorage.getItem('bay-thu-hat-giong'))).toBe('900');
  await tapLobby(page, 'go'); // cần 6, có 2
  s = await L(page);
  expect(s.mode).toBe('brief');
  expect(s.toast).toBe(true);
  expect(await page.evaluate(() => (window as any).__game.scene.isActive('battle'))).toBe(false);
  await page.evaluate(() => localStorage.setItem('bay-thu-the-luc', JSON.stringify({ v: 50, t: Date.now() })));
  await tapLobby(page, 'go');
  await page.waitForFunction(() => (window as any).__game.scene.isActive('battle'));
  expect(await page.evaluate(() => (window as any).__game.scene.getScene('battle').s.theLuc)).toBe(6);
  expect(await v()).toBe(44);
});

test('sa bàn nhỏ và thẻ giấy note đều mở bảng trước trận, sổ tay Ngoài vườn xem chỉ số và khắc tinh của địch', async ({ page }) => {
  await withProgress(page, ['vung-1-man-1', 'vung-1-man-2', 'vung-1-man-3', 'vung-1-man-4']); // tới màn 5: đã gặp Chuột, Sóc, Gấu mèo; chưa gặp Chim sẻ (màn 6)
  // Sa bàn nhỏ của màn 5: có số nhà mỗi bên, chạm vào mở bảng trước trận
  let s = await L(page);
  expect(s.texts.some(t => t.startsWith('Nhà: bạn '))).toBe(true);
  await allInside(page);
  await tapLobby(page, 'ban-nho');
  expect((await L(page)).mode).toBe('brief');
  await tapLobby(page, 'brief-close');
  // Chạm thẻ giấy note mở thẳng bảng trước trận
  await tapLobby(page, 'card-brief');
  expect((await L(page)).mode).toBe('brief');
  await tapLobby(page, 'brief-close');
  expect((await L(page)).mode).toBe('home');
  // Sổ tay Ngoài vườn trong Bầy thú
  await tapLobby(page, 'tab-bay-thu');
  await tapLobby(page, 'bt-dich');
  s = await L(page);
  for (const t of ['Chuột', 'Sóc', 'Gấu mèo', '🔒 Màn 6', '🔒 Màn 10']) expect(s.texts, t).toContain(t);
  await allInside(page);
  await tapLobby(page, 'card-chim-se'); // chưa gặp ở màn 5
  expect((await L(page)).detail).toBeNull();
  expect((await L(page)).toast).toBe(true);
  await tapLobby(page, 'card-gau-meo');
  s = await L(page);
  expect(s.detail).toBe('gau-meo');
  expect(s.texts).toContain('4 con × 100');
  expect(s.texts.some(t => t.includes('Khắc tinh bên bạn: Vẹt nhỏ'))).toBe(true);
  expect(s.rects['dt-cuong-hoa'], 'quân địch không có tab Cường hoá').toBeFalsy();
  await allInside(page);
  await tapLobby(page, 'dt-khac-che');
  s = await L(page);
  expect(s.texts).toContain('Gấu mèo đánh ai');
  expect(s.texts).toContain('Ai đánh gấu mèo');
  expect(s.texts).toContain('130%'); // Vẹt nhỏ khắc xe tăng Gấu mèo
  await allInside(page);
});
