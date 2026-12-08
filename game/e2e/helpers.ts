// Hàm hỗ trợ cho bài thử giao diện: game vẽ trên canvas nên không có nút HTML để tìm theo chữ.
// Chạm theo ô bản đồ hoặc theo vị trí nút, tính từ số đo bố cục mà game đưa ra (BattleScene.layoutInfo, chỉ có khi chạy dev).
import { Page, expect } from '@playwright/test';

export interface Snap {
  side: string;
  mode: string;
  round: number;
  food: Record<string, number>;
  units: { sp: string; side: string; x: number; y: number; hp: number; done: boolean; fresh: boolean }[];
}

/**
 * Chờ game vẽ xong kết quả của cú chạm trước (2 lần vẽ thật).
 * Lý do: nút và ô mới tạo sau mỗi lần vẽ lại chỉ nhận chạm được từ bước vẽ kế tiếp (Phaser đưa đối tượng mới vào danh sách nhận chạm ở bước đó),
 * với giới hạn 30 khung mỗi giây thì khe này dài tới 33 mili giây. Người chơi thật không bấm nhanh tới mức đó, bài thử thì có.
 */
export async function settle(page: Page) {
  await page.evaluate(() => new Promise<void>(done => {
    const g = (window as any).__game;
    let n = 0;
    const t = setTimeout(done, 600); // vòng vẽ đang nghỉ và không có gì để vẽ thì thôi chờ
    const on = () => { if (++n >= 2) { clearTimeout(t); g.events.off('postrender', on); done(); } };
    g.events.on('postrender', on);
  }));
}

/** Mở game, chờ cảnh trận sẵn sàng. */
// Mặc định hai người chung máy (?ai=0) để các bài thử cũ giữ nguyên; bài thử máy đánh truyền ?ai=1
export async function openGame(page: Page, url = '/?ai=0') {
  if (!/anim=/.test(url)) url += (url.includes('?') ? '&' : '?') + 'anim=0';
  if (!/fog=/.test(url)) url += '&fog=0';
  if (!/map=/.test(url)) url += '&map=bai-thu'; // bản đồ cố định cho bài thử: chủ dự án sửa màn 4 thật thì bài thử không hỏng theo // bài thử thường chắc chắn không có sương mù dù sau này bản đồ có bật; bài thử sương mù tự bật // bài thử thường tắt hiệu ứng đi từng ô (I-668) cho khỏi phải chờ; bài thử hiệu ứng tự truyền anim=1
  await page.goto(url);
  await page.waitForFunction(() => {
    const g = (window as any).__game;
    return !!g && !!g.scene.getScene('battle')?.s;
  });
  // màn có nhà chính (D-248) hay luật riêng thì vào ván mới bật bảng luật: đóng như người chơi bấm Bắt đầu, để bài thử thao tác khác không bị chặn
  await page.evaluate(() => { const sc = (window as any).__game.scene.getScene('battle'); if (sc.rulesCard) { sc.rulesCard = false; sc.redraw(); } });
}

/** Trạng thái trận rút gọn để so sánh. */
export const snap = (page: Page): Promise<Snap> =>
  page.evaluate(() => {
    const sc = (window as any).__game.scene.getScene('battle');
    return {
      side: sc.s.side, mode: sc.mode.k, round: sc.s.round, food: { ...sc.s.food },
      units: sc.s.units.map((u: any) => ({ sp: u.sp, side: u.side, x: u.x, y: u.y, hp: u.hp, done: u.done, fresh: u.fresh })),
    };
  });

/** Đổi toạ độ game (đơn vị 720 x H) ra toạ độ trang. */
export async function gameToPage(page: Page, gx: number, gy: number) {
  return page.evaluate(([x, y]) => {
    const g = (window as any).__game;
    const r = g.canvas.getBoundingClientRect();
    return { x: r.left + (x * r.width) / g.scale.width, y: r.top + (y * r.height) / g.scale.height };
  }, [gx, gy]);
}

/** Chạm vào giữa một ô bản đồ (cuộn khung nhìn tới ô đó trước nếu cần). */
export async function tapTile(page: Page, x: number, y: number) {
  const p = await page.evaluate(([tx, ty]) => {
    const g = (window as any).__game, sc = g.scene.getScene('battle'), L = sc.layoutInfo(), cam = sc.cameras.main;
    const { x: wx, y: wy } = sc.tileCenter(tx, ty), v = cam.worldView; // giữa ô trên mặt bàn (nghiêng hay phẳng)
    if (wx < v.x + L.TILE / 2 || wx > v.right - L.TILE / 2 || wy < v.y + L.TILE / 2 || wy > v.bottom - L.TILE / 2) cam.centerOn(wx, wy);
    cam.preRender();
    const v2 = cam.worldView;
    const gx = L.BX + (wx - v2.x) * cam.zoom, gy = L.BY + (wy - v2.y) * cam.zoom;
    const r = g.canvas.getBoundingClientRect();
    return { x: r.left + (gx * r.width) / g.scale.width, y: r.top + (gy * r.height) / g.scale.height };
  }, [x, y]);
  await page.mouse.click(p.x, p.y);
  await settle(page);
}

/** Giữ ngón tay trên một ô ms mili giây rồi nhả (D-142: giữ 1 giây thì hiện bảng thông tin của ô). */
export async function holdTile(page: Page, x: number, y: number, ms = 1600) { // dư 0,6 giây để máy bận vẫn kịp
  const p = await page.evaluate(([tx, ty]) => {
    const g = (window as any).__game, sc = g.scene.getScene('battle'), L = sc.layoutInfo(), cam = sc.cameras.main;
    const { x: wx, y: wy } = sc.tileCenter(tx, ty), v = cam.worldView; // giữa ô trên mặt bàn (nghiêng hay phẳng)
    if (wx < v.x + L.TILE / 2 || wx > v.right - L.TILE / 2 || wy < v.y + L.TILE / 2 || wy > v.bottom - L.TILE / 2) { cam.centerOn(wx, wy); sc.redraw(); }
    cam.preRender();
    const v2 = cam.worldView;
    const gx = L.BX + (wx - v2.x) * cam.zoom, gy = L.BY + (wy - v2.y) * cam.zoom;
    const r = g.canvas.getBoundingClientRect();
    return { x: r.left + (gx * r.width) / g.scale.width, y: r.top + (gy * r.height) / g.scale.height };
  }, [x, y]);
  await settle(page);
  await page.mouse.move(p.x, p.y);
  await page.mouse.down();
  await page.waitForTimeout(ms);
  await page.mouse.up();
  await settle(page);
}

/** Chạm nút thứ i trong hàng nút dưới cùng có n nút chia đều (hàng việc của đơn vị). */
export async function tapRow(page: Page, i: number, n: number) {
  const L = await page.evaluate(() => (window as any).__game.scene.getScene('battle').layoutInfo());
  const w = (L.VW - 12 * (n - 1)) / n;
  const p = await gameToPage(page, L.BX + i * (w + 12) + w / 2, L.H - L.GAP - L.BTN_H / 2);
  await page.mouse.click(p.x, p.y);
  await settle(page);
}

/** Hàng nút thường: Hoàn tác (trái) và Kết thúc lượt (phải). */
export async function tapEndTurn(page: Page) {
  const L = await page.evaluate(() => (window as any).__game.scene.getScene('battle').layoutInfo());
  const p = await gameToPage(page, L.BX + 262 + (L.VW - 262) / 2, L.H - L.GAP - L.BTN_H / 2);
  await page.mouse.click(p.x, p.y);
  await settle(page);
}

/** Chạm giữa màn hình (bỏ màn chuyền máy). */
export async function tapCenter(page: Page) {
  const L = await page.evaluate(() => (window as any).__game.scene.getScene('battle').layoutInfo());
  const p = await gameToPage(page, L.W / 2, L.H / 2);
  await page.mouse.click(p.x, p.y);
  await settle(page);
}

/** Chạm món thứ i trong bảng gọi quân có n món. */
export async function tapBuyItem(page: Page, i: number, n: number) {
  const L = await page.evaluate(() => (window as any).__game.scene.getScene('battle').layoutInfo());
  const top = Math.max(L.BY + 20, L.H - L.BTN_H - L.GAP - (110 + n * 108) - 120);
  const p = await gameToPage(page, L.W / 2, top + 80 + i * 108 + 48);
  await page.mouse.click(p.x, p.y);
  await settle(page);
}

/** Đặt sẵn tình huống bằng cách sửa trạng thái trận (chỉ dùng để dựng thế cờ, không thay cho thao tác). */
export async function setup(page: Page, fn: string) {
  await page.evaluate((code) => {
    const sc = (window as any).__game.scene.getScene('battle');
    new Function('sc', code)(sc);
    sc.redraw();
  }, fn);
  await settle(page);
}

export async function expectMode(page: Page, mode: string) {
  await expect.poll(async () => (await snap(page)).mode).toBe(mode);
}

/** Chạm nút ⋯ ở góc trên phải. */
export async function tapMore(page: Page) {
  const L = await page.evaluate(() => (window as any).__game.scene.getScene('battle').layoutInfo());
  const p = await gameToPage(page, L.W - L.BX - 44, 52);
  await page.mouse.click(p.x, p.y);
  await settle(page);
}

/** Chạm mục thứ i trong menu ⋯ có n mục (menu mọc từ dưới lên, gần ngón cái). */
export async function tapMenu(page: Page, i: number, n: number) {
  const L = await page.evaluate(() => (window as any).__game.scene.getScene('battle').layoutInfo());
  const top = L.H - L.BTN_H - L.GAP - n * (L.BTN_H + 12) - 40;
  const p = await gameToPage(page, L.W / 2, top + i * (L.BTN_H + 12) + L.BTN_H / 2);
  await page.mouse.click(p.x, p.y);
  await settle(page);
}

/** Số liệu về máy đánh: phe máy cầm và thời gian nghĩ nước lâu nhất. */
export const aiInfo = (page: Page) =>
  page.evaluate(() => {
    const sc = (window as any).__game.scene.getScene('battle');
    return { aiSide: sc.aiSide as string | null, steps: sc.aiStats.steps as number, maxMs: sc.aiStats.maxMs as number };
  });

/** Chạm nút ⚠ (bật tắt vùng nguy hiểm của địch) trong hàng nút thường, giữa Hoàn tác và Kết thúc lượt. */
export async function tapThreat(page: Page) {
  const L = await page.evaluate(() => (window as any).__game.scene.getScene('battle').layoutInfo());
  const p = await gameToPage(page, L.BX + 162 + 44, L.H - L.GAP - L.BTN_H / 2);
  await page.mouse.click(p.x, p.y);
  await settle(page);
}

/** Mở game không ghi ?map: vào sảnh (D-191), chờ sảnh vẽ xong. */
export async function openLobby(page: Page, url = '/?ai=1&aiMs=0&anim=0&fog=0') {
  await page.goto(url);
  await page.waitForFunction(() => {
    const g = (window as any).__game;
    return !!g && g.scene.isActive('lobby') && !!g.scene.getScene('lobby').rects.play;
  });
  await settle(page);
}

/** Chạm một nút của sảnh theo tên (play, stages, settings, close, art, ai, tab-kho, ...), hoặc nút màn thứ i trong danh sách màn. */
export async function tapLobby(page: Page, name: string | number) {
  const r = await page.evaluate((n) => {
    const l = (window as any).__game.scene.getScene('lobby');
    return typeof n === 'number' ? l.stageRects[n] : l.rects[n];
  }, name);
  if (!r) throw new Error('sảnh không có nút ' + name);
  const p = await gameToPage(page, r.x + r.w / 2, r.y + r.h / 2);
  await page.mouse.click(p.x, p.y);
  await settle(page);
}

/** Cảnh đang chạy: 'lobby' hay 'battle' (đã dựng xong ván); đang chuyển cảnh thì 'dang-mo'. */
export const activeScene = (page: Page) => page.evaluate(() => {
  const g = (window as any).__game;
  if (g.scene.isActive('lobby')) return 'lobby';
  return g.scene.isActive('battle') && g.scene.getScene('battle').s ? 'battle' : 'dang-mo'; // cảnh trận chưa dựng xong ván thì chưa tính là đã vào trận
});
