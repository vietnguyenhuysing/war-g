#!/usr/bin/env node
// Sinh doc/html/hinh-anh-game.html: mọi file hình dùng trong game, chia nhóm (vật phẩm, đơn vị, môi trường, app, khác).
//   node tools/gen-hinh-anh-game.js
// Hình trong game/public và android nhúng thẳng (data URI) để mở được cả khi bấm đúp lẫn qua serve-doc.js.
// Hình nhóm "Khác" (không nạp vào game) chỉ liên kết tương đối, nên cần mở file HTML bằng cách bấm đúp.
'use strict';
const fs = require('fs');
const path = require('path');
const links = require('./doc-links.js');

const ROOT = path.resolve(__dirname, '..');
const ART = path.join(ROOT, 'game', 'public', 'art');
const RES = path.join(ROOT, 'game', 'android', 'app', 'src', 'main', 'res');
const MIME = { '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg' };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const exists = p => fs.existsSync(p);
const kb = p => Math.max(1, Math.round(fs.statSync(p).size / 1024)) + ' KB';
const uri = p => `data:${MIME[path.extname(p).toLowerCase()]};base64,${fs.readFileSync(p).toString('base64')}`;
const rel = p => path.relative(ROOT, p).replace(/\\/g, '/');

// Một thẻ hình. embed=true: nhúng; false: liên kết tương đối từ doc/html/
function card(p, label, note = '', embed = true) {
  if (!exists(p)) return '';
  const src = embed ? uri(p) : '../../' + rel(p).split('/').map(encodeURIComponent).join('/');
  return `<figure><div class="im"><img loading="lazy" src="${src}" alt="${esc(label)}"></div><figcaption><b>${esc(label)}</b>${note ? `<span>${esc(note)}</span>` : ''}<code>${esc(rel(p))}</code></figcaption></figure>`;
}
const grid = (cards, cls = '') => `<div class="grid ${cls}">${cards.join('')}</div>`;
const sub = t => `<h3>${t}</h3>`;
const count = { all: 0 };
const counted = html => { count.all += (html.match(/<figure>/g) || []).length; return html; };

const NAME = {
  kien: 'Kiến', 'chuot-cong': 'Chuột cống', cho: 'Chó', soc: 'Sóc', meo: 'Mèo', 'gau-meo': 'Gấu mèo', vet: 'Vẹt nhỏ',
  'chim-se': 'Chim sẻ', 'bo-cau': 'Bồ câu', ngong: 'Ngỗng', 'gau-meo-dau-dan': 'Gấu mèo đầu đàn (trùm)',
};
const UNIT_PNG = ['kien', 'chuot-cong', 'cho', 'soc', 'meo', 'gau-meo', 'vet', 'chim-se', 'bo-cau', 'ngong'];
const TERRAIN = [['san', 'Sàn'], ['tham', 'Thảm'], ['gam', 'Gầm'], ['dodac', 'Đồ đạc'], ['nuoc', 'Nước']];
const ROOMS = [['', 'Bếp (màn 1, dùng chung)'], ['phong-an', 'Phòng ăn (màn 2)'], ['phong-khach', 'Phòng khách (màn 3)'], ['gara', 'Gara (màn 4)'],
  ['gac-mai', 'Gác mái (màn 5)'], ['phong-ngu', 'Phòng ngủ (màn 6)'], ['hanh-lang', 'Hành lang (màn 7)'], ['phong-tam', 'Phòng tắm (màn 8)'],
  ['hien-sau', 'Hiên sau (màn 9)'], ['goc-vuon', 'Góc vườn (màn 10)']];
const HOUSES = [['nha-nho', 'Nhà nhỏ'], ['nha-to', 'Nhà to'], ['nha-lon', 'Nhà lớn'], ['nha-xang', 'Nguồn xăng']];
const HOUSE_SETS = [['', 'Bộ đang dùng (thùng, nồi cơm)'], ['nha-thu', 'Bộ thử: lon sữa, hộp bánh quy, hũ gạo, đèn dầu'], ['nha-tay', 'Bộ thử: biệt thự Đà Lạt (ca men, nồi gang, ấm moka)']];

let body = '';

// ---------- 1. Vật phẩm ----------
body += `<h2 id="vat-pham">1. Vật phẩm (nhà, nguồn xăng và biểu tượng tài nguyên)</h2>
<p>Game <b>chưa có file hình riêng cho vật phẩm</b> như lương thực, xăng, hạt giống, xu, thể lực: tất cả đang vẽ bằng emoji (xem bảng cuối mục). Phần có file hình thật là các <b>công trình</b>: nhà và nguồn xăng, mỗi loại có ba bộ hình (đổi ở Cài đặt, mục Bộ nhà).</p>`;
for (const [dir, title] of HOUSE_SETS) {
  const cs = HOUSES.map(([id, n]) => card(path.join(ART, dir, id + '.svg'), n, '', true));
  body += sub(title) + counted(grid(cs));
}
body += sub('Biểu tượng tài nguyên (emoji, không có file)') + `<table><tr><th>Biểu tượng</th><th>Là gì</th><th>Nơi dùng</th></tr>
<tr><td class="e">🌾</td><td>Lương thực</td><td>Thanh trên trong trận, bảng gọi quân</td></tr>
<tr><td class="e">⛽</td><td>Xăng / thể lực</td><td>Thanh trên trận, nhà xăng, thanh thể lực ở sảnh</td></tr>
<tr><td class="e">🌱</td><td>Hạt giống</td><td>Sảnh, nâng cấp binh chủng, thưởng thắng</td></tr>
<tr><td class="e">⭐</td><td>Sao</td><td>Chọn màn, bảng sao</td></tr>
<tr><td class="e">🪙</td><td>Xu (bản mẫu)</td><td>Sảnh, Shop</td></tr>
<tr><td class="e">🍪 🍯 🌶️ 🧢</td><td>Giá quân, hũ mật, ớt cay, mũ nắp chai (shop mẫu)</td><td>Trang chi tiết loài, Shop</td></tr></table>`;

// ---------- 2. Đơn vị ----------
body += `<h2 id="don-vi">2. Đơn vị (quân)</h2>
<p>Quân chính thức là PNG 256 × 256 nền trong suốt (tách từ <code>media/</code>, I-876), nạp từ <code>game/public/art/quan/</code>. Mỗi quân còn một bản SVG thử vẽ bằng code ở <code>game/public/art/</code>, dùng khi thiếu PNG; Gấu mèo đầu đàn (trùm) <b>chỉ có SVG</b>.</p>`;
body += sub('Hình chính thức (PNG)') + counted(grid(UNIT_PNG.map(id => card(path.join(ART, 'quan', id + '.png'), NAME[id], '', true))));
body += sub('Hình thử (SVG)') + counted(grid(Object.keys(NAME).map(id => card(path.join(ART, id + '.svg'), NAME[id], id === 'gau-meo-dau-dan' ? 'đang dùng thật: chỉ có bản này' : '', true))));

// ---------- 3. Môi trường ----------
body += `<h2 id="moi-truong">3. Các khối môi trường (ô địa hình)</h2>
<p>Năm loại ô giữ nguyên cách nhận ra ở mọi phòng; mỗi phòng một thư mục có đủ năm ô. Phòng nào thiếu ô thì dùng ô của bếp. Bộ thử nhà biệt thự (<code>nha-tay</code>) còn có thêm <code>san.svg</code> và <code>dodac.svg</code> riêng.</p>`;
for (const [dir, title] of ROOMS) {
  body += sub(title) + counted(grid(TERRAIN.map(([id, n]) => card(path.join(ART, dir, id + '.svg'), n, '', true)), 'tile'));
}
const tay = ['san', 'dodac'].map(id => card(path.join(ART, 'nha-tay', id + '.svg'), id === 'san' ? 'Sàn (bộ nhà biệt thự)' : 'Đồ đạc (bộ nhà biệt thự)', '', true));
body += sub('Ô địa hình riêng của bộ nhà biệt thự') + counted(grid(tay, 'tile'));

// ---------- 4. App ----------
body += `<h2 id="app">4. Menu, nút, chỉ dẫn và các phần thuộc về app</h2>
<p>Toàn bộ <b>menu, nút, thẻ, bảng nổi, thanh tab, thanh trên, bảng luật</b> của sảnh và trận được <b>vẽ bằng code</b> (Phaser: hình bo tròn viền mực nâu <code>#2a1a10</code>, nền giấy kem <code>#f7ecd3</code>, chữ và emoji), nên <b>không có file hình</b>. Chỉ có các hình đóng gói cho app Android dưới đây.</p>`;
const appCards = [];
for (const d of ['mipmap-xxxhdpi', 'mipmap-xxhdpi', 'mipmap-xhdpi', 'mipmap-hdpi', 'mipmap-mdpi']) {
  for (const f of ['ic_launcher', 'ic_launcher_round', 'ic_launcher_foreground']) appCards.push(card(path.join(RES, d, f + '.png'), `${f} (${d.replace('mipmap-', '')})`));
}
body += sub('Biểu tượng app (launcher icon)') + counted(grid(appCards, 'tile'));
const splash = ['drawable', 'drawable-port-xxxhdpi', 'drawable-port-xxhdpi', 'drawable-port-xhdpi', 'drawable-port-hdpi', 'drawable-port-mdpi',
  'drawable-land-xxxhdpi', 'drawable-land-xxhdpi', 'drawable-land-xhdpi', 'drawable-land-hdpi', 'drawable-land-mdpi']
  .map(d => card(path.join(RES, d, 'splash.png'), 'Màn khởi động ' + d.replace('drawable-', '').replace('drawable', 'mặc định')));
body += sub('Màn khởi động (splash)') + counted(grid(splash, 'wide'));
body += sub('Biểu tượng giao diện bằng emoji (không có file)') + `<table><tr><th>Biểu tượng</th><th>Việc</th></tr>
<tr><td class="e">⚙</td><td>Cài đặt (nút nắp chai góc phải sảnh)</td></tr>
<tr><td class="e">⋯</td><td>Menu trong trận</td></tr>
<tr><td class="e">🎁 📺</td><td>Quà mỗi ngày, xem quảng cáo (nút nổi sảnh)</td></tr>
<tr><td class="e">🐾 🗺️ 📋 🛒</td><td>Thanh tab: Bầy thú, Đi, Nhiệm vụ, Shop</td></tr>
<tr><td class="e">↶ ⚠ ✨ ▶</td><td>Hoàn tác, vùng nguy hiểm, kỹ năng, chơi / kết thúc lượt</td></tr>
<tr><td class="e">🔒 ⏸ 👆 ⚔ 👑</td><td>Khoá, ván dở, bàn tay nhắc, địch đánh được, trùm</td></tr>
<tr><td class="e">🏠 🏡 🏰 ⛽</td><td>Biểu tượng loại nhà (bảng thông tin, trình vẽ bản đồ)</td></tr></table>`;

// ---------- 5. Khác ----------
body += `<h2 id="khac">5. Khác (có trong dự án nhưng game không nạp)</h2>
<p>Hình nguồn, hình thử, hình mẫu và kho hình bên thứ ba. Không có trong game đang chạy. Hình ở mục này mở bằng liên kết tương đối: <b>bấm đúp file HTML</b> mới hiện (qua <code>serve-doc.js</code> sẽ không hiện).</p>`;
const listDir = (dir, re = /\.(png|jpe?g)$/i) => exists(dir) ? fs.readdirSync(dir).filter(f => re.test(f)).sort().map(f => path.join(dir, f)) : [];
body += sub('Thư mục <code>art/</code>: hình quân, bảng màu, so sánh nhà (bản làm việc)') + counted(grid(listDir(path.join(ROOT, 'art')).map(p => card(p, path.basename(p), kb(p), false)), 'tile'));
body += sub('<code>art/Vung_1/</code>: hình nhà và đồ vùng 1 (nháp)') + counted(grid(listDir(path.join(ROOT, 'art', 'Vung_1')).map(p => card(p, path.basename(p), kb(p), false)), 'tile'));
const media = [];
for (const d of fs.readdirSync(path.join(ROOT, 'media'))) media.push(...listDir(path.join(ROOT, 'media', d)));
body += sub('<code>media/</code>: hình gốc tạo bằng AI của từng loài (nguồn để tách ra PNG quân)') + counted(grid(media.map(p => card(p, path.basename(path.dirname(p)) + ' / ' + path.basename(p), kb(p), false)), 'tile'));
body += sub('<code>img/</code>: thử PixelLab (pixel art, không dùng, I-740)') + counted(grid(listDir(path.join(ROOT, 'img')).map(p => card(p, path.basename(p), kb(p), false)), 'tile'));
body += sub('<code>chưa chốt/</code>: hình chờ quyết định') + counted(grid(listDir(path.join(ROOT, 'chưa chốt')).map(p => card(p, path.basename(p), kb(p), false)), 'tile'));
body += sub('<code>doc/art/</code>: nền mock tài liệu') + counted(grid([card(path.join(ROOT, 'doc', 'art', 'mock-su-kien-nen.png'), 'mock-su-kien-nen.png', 'dùng trong trang Mock dải sự kiện', false)], 'tile'));
const kenney = fs.readdirSync(path.join(ROOT, 'assets')).filter(d => d.startsWith('kenney_'));
body += sub('<code>assets/</code>: kho hình Kenney (bên thứ ba, chưa dùng trong game)') + `<p>${kenney.map(k => `<code>${esc(k)}</code>`).join(', ')}. Kho này chỉ để tham khảo / chọn dùng sau, game chưa nạp file nào.</p>`;

const css = `*{box-sizing:border-box}body{margin:0;background:#f6f3ea;color:#23211c;font:16px/1.6 system-ui,"Segoe UI",Roboto,sans-serif}
main{max-width:1200px;margin:0 auto;padding:16px 16px 48px}h1{font-size:28px}h2{font-size:22px;margin:40px 0 8px;padding-bottom:6px;border-bottom:2px solid #d6cfbc}h3{font-size:17px;margin:22px 0 8px}
code{background:#efe9d9;padding:1px 5px;border-radius:4px;font-size:.85em;word-break:break-all}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px}.grid.tile{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}.grid.wide{grid-template-columns:repeat(auto-fill,minmax(130px,1fr))}
figure{margin:0;background:#fffdf7;border:1px solid #d6cfbc;border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:6px}
.im{aspect-ratio:1;display:grid;place-items:center;border-radius:8px;background:repeating-conic-gradient(#e8e2d0 0 25%,#f4f0e4 0 50%) 0 0/16px 16px}
.im img{max-width:100%;max-height:100%;object-fit:contain}
figcaption{display:flex;flex-direction:column;gap:2px;font-size:13px}figcaption b{font-size:14px}figcaption span{color:#6a6558}figcaption code{font-size:11px}
table{border-collapse:collapse;background:#fffdf7;border:1px solid #d6cfbc;margin:8px 0}th,td{padding:6px 12px;border-bottom:1px solid #d6cfbc;text-align:left}td.e{font-size:22px}
.sum{background:#fffdf7;border:1px solid #d6cfbc;border-radius:10px;padding:8px 16px}`;
const toc = '<ul><li><a href="#vat-pham">1. Vật phẩm</a></li><li><a href="#don-vi">2. Đơn vị</a></li><li><a href="#moi-truong">3. Các khối môi trường</a></li><li><a href="#app">4. Menu, nút, chỉ dẫn (app)</a></li><li><a href="#khac">5. Khác</a></li></ul>';
const html = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Hình ảnh trong game</title>
<!-- Sinh bằng: node tools/gen-hinh-anh-game.js. Đừng sửa tay. --><style>${css}</style></head><body><main>
<h1>Hình ảnh trong game</h1>
<div class="sum"><p>Tất cả file hình của dự án, chia 5 nhóm. Tổng <b>${count.all}</b> hình hiển thị bên dưới. Hình trong game nằm ở <code>game/public/art/</code> (SVG thử và PNG quân), danh sách nạp khai báo ở <code>game/src/scene/art.ts</code>.</p>${toc}</div>
${body}
</main></body></html>
`;
fs.writeFileSync(path.join(ROOT, 'doc', 'html', 'hinh-anh-game.html'), links.finish(html, 'hinh-anh-game.html'));
console.log('wrote doc/html/hinh-anh-game.html: ' + count.all + ' hình');
