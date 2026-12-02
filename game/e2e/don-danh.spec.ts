// Hiệu ứng sau đòn đánh (D-211): thanh máu tụt, chữ "né!", quân bị hạ mờ dần; không còn dòng số sát thương.
import { expect, test } from '@playwright/test';
import { expectMode, openGame, setup, snap, tapCenter, tapEndTurn, tapRow, tapTile } from './helpers';

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  (page as any).errors = errors;
});
test.afterEach(async ({ page }) => {
  expect((page as any).errors, 'lỗi JavaScript trên trang').toEqual([]);
});

const state = (page: any) =>
  page.evaluate(() => {
    const sc = (window as any).__game.scene.getScene('battle');
    return {
      hits: sc.hits.map((h: any) => ({ sp: h.u.sp as string, side: h.u.side as string, from: h.from as number, to: h.u.hp as number, dodged: h.dodged as boolean })),
      info: sc.info as string,
      winner: sc.s.winner as string | null,
      winShown: sc.layer.list.some((o: any) => o.type === 'Text' && /thắng|thua/i.test(o.text) && o.style.fontSize === '48px'),
      running: (window as any).__game.loop.running as boolean,
    };
  });

async function danhSoc(page: any, truoc = '') {
  await openGame(page, '/?ai=0&anim=1');
  await tapCenter(page); // bỏ màn chuyền máy
  await expectMode(page, 'idle');
  await setup(page, "const soc = sc.s.units.find(u => u.sp === 'soc'); soc.x = 5; soc.y = 12;" + truoc);
  await tapTile(page, 5, 13); // mèo
  await tapTile(page, 5, 12); // sóc đứng sát
  await expectMode(page, 'target');
  await tapRow(page, 1, 2); // Đánh!
  await expectMode(page, 'idle');
}

test('đánh xong: thanh máu tụt trên quân, câu ở ô dưới không còn số, hết hiệu ứng thì vòng vẽ nghỉ', async ({ page }) => {
  await danhSoc(page, 'sc.s.units.forEach(u => u.ne = 0);'); // không ai né
  const a = await state(page);
  const soc = a.hits.find((h: any) => h.sp === 'soc')!;
  expect(soc.to).toBeLessThan(soc.from);
  expect(soc.dodged).toBe(false);
  expect(a.info).toContain('Mèo đánh');
  expect(a.info).not.toMatch(/\d/);
  await expect.poll(async () => (await state(page)).hits.length, { timeout: 5000 }).toBe(0);
  await expect.poll(async () => (await state(page)).running, { timeout: 5000 }).toBe(false);
});

test('né được thì có chữ né và câu ghi né', async ({ page }) => {
  await danhSoc(page, 'sc.s.units.forEach(u => u.ne = 100);'); // ai cũng né
  const a = await state(page);
  expect(a.hits.find((h: any) => h.sp === 'soc')!.dodged).toBe(true);
  expect(a.info).toContain('né được');
  expect(a.info).not.toMatch(/\d/);
});

test('đòn hạ quân: còn bóng quân mờ dần; đòn thắng trận thì bảng thắng chờ hiệu ứng xong', async ({ page }) => {
  await openGame(page, '/?ai=0&anim=1&map=vung-1-man-1');
  await tapCenter(page);
  await expectMode(page, 'idle');
  await setup(page, "const k = sc.s.units.find(u => u.side === 'trong-nha'), c = sc.s.units.find(u => u.side !== 'trong-nha'); c.hp = 1; k.x = c.x; k.y = c.y + 1; sc.rulesCard = false; c.ne = 0;");
  const [k, c] = await page.evaluate(() => {
    const s = (window as any).__game.scene.getScene('battle').s;
    return [s.units.find((u: any) => u.side === 'trong-nha'), s.units.find((u: any) => u.side !== 'trong-nha')].map((u: any) => [u.x, u.y]);
  });
  await tapTile(page, k[0], k[1]);
  await tapTile(page, c[0], c[1]);
  await expectMode(page, 'target');
  await tapRow(page, 1, 2); // Đánh!
  const a = await state(page);
  expect(a.winner).toBe('trong-nha');
  expect(a.hits.some((h: any) => h.to === 0), 'quân bị hạ vẫn còn hiệu ứng').toBe(true);
  expect(a.winShown, 'chưa che mất hiệu ứng').toBe(false);
  expect(a.info).toContain('bị hạ');
  await expect.poll(async () => (await state(page)).winShown, { timeout: 5000 }).toBe(true);
});

test('máy đánh cũng có thanh máu tụt và câu không có số', async ({ page }) => {
  await openGame(page, '/?ai=1&aiMs=100&anim=1');
  await expectMode(page, 'idle');
  // Để một sóc đứng sát mèo, bỏ các quân máy khác cho máy đánh ngay
  await setup(page, "const soc = sc.s.units.find(u => u.sp === 'soc'); soc.x = 5; soc.y = 12; sc.s.units = sc.s.units.filter(u => u.side === 'trong-nha' || u === soc); sc.s.canBuild['ngoai-vuon'] = []; window.__seen = []; const f = sc.setMode.bind(sc); sc.setMode = m => { if (sc.hits.length) window.__seen.push({ info: sc.info, sides: sc.hits.map(h => h.u.side) }); return f(m); };");
  await tapEndTurn(page);
  await tapEndTurn(page);
  await expect.poll(() => page.evaluate(() => (window as any).__seen.length), { timeout: 15000 }).toBeGreaterThan(0);
  const first = await page.evaluate(() => (window as any).__seen[0] as { info: string; sides: string[] });
  expect(first.sides).toContain('trong-nha');
  expect(first.info).toContain('Máy:');
  expect(first.info).toContain('đánh');
  expect(first.info).not.toMatch(/\d/);
  await expect.poll(async () => (await snap(page)).side, { timeout: 15000 }).toBe('trong-nha');
});
