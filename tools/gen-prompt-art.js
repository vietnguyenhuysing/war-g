#!/usr/bin/env node
// Sinh doc/art/quy-chuan-art.md: quy chuẩn art và mọi prompt chuẩn cho công cụ tạo hình AI (D-215).
// Đoạn chung (nét vẽ, phe, đầu ra, phần cần tránh) chỉ viết MỘT lần ở đây, nên mọi khối prompt luôn giống nhau.
// Đổi nét vẽ: sửa ở file này (hoặc art-prompt-quan.json cho nhân dạng từng con), rồi chạy
//   node tools/gen-prompt-art.js && node tools/gen-doc-html.js
// Đừng sửa tay doc/art/quy-chuan-art.md.
'use strict';
const fs = require('fs');
const path = require('path');
const units = require('./art-prompt-quan.json');
const OUT = path.resolve(__dirname, '../doc/art/quy-chuan-art.md');

// ---------- các đoạn chung ----------
const STYLE = (noun, boss) => `STYLE: cute funny cartoon mobile game ${boss ? 'boss' : 'unit'} sticker, flat vector illustration,
thick dark brown-grey outline of even weight, thick white sticker border around the whole ${noun},
simple cel shading with exactly one shadow tone, soft light from the top left,
3/4 top-down view seen from slightly above, face turned toward the viewer,
${boss ? 'big heavy imposing readable silhouette, funny rather than scary' : 'chunky readable silhouette, big expressive face, slightly goofy'},
tiny-world feeling: gear made from real household objects seen from an ant's point of view.`;
const TEAM = {
  'Trong nhà': 'TEAM (indoor): clean shiny new household gear, neat rounded shapes, warm cozy colors,\nteam color royal blue #3d7be0 on the large items.',
  'Ngoài vườn': 'TEAM (garden): scavenged patched-up gear held together with rubber bands and duct tape,\nscrappy jagged shapes, earthy brown colors, team color leaf green #4f9d47 on the large items.',
};
const OUTPUT = noun => `OUTPUT: one single image, square 1:1, ${noun} centered and filling about 85% of the frame,
nothing cropped, isolated on a solid flat pure magenta #ff00ff background (for easy cut-out),
no ground, no base, no health bar, no numbers, no text. Must stay readable when shrunk to 48x48 pixels.`;
const AVOID = 'realistic, photo, 3d render, gradient mesh, painterly, pixel art, gore, blood, scary, text, letters, numbers, watermark, logo, signature, busy background, scenery, floor, circle base, health bar, UI frame, cropped, blurry, thin lines, tiny details, random color variations, different breeds, extra hats or accessories not described';

const unitPrompt = u => [
  STYLE(u.noun, u.boss),
  TEAM[u.team],
  u.character,
  u.vehicle,
  u.pose,
  OUTPUT(u.noun),
  'AVOID: ' + AVOID + (u.single ? ', multiple characters' : '') + (u.extra ? ', ' + u.extra : '') + '.',
].filter(Boolean).join('\n');

// ---------- tư thế ----------
const POSES = [
  ['Đứng (hình trong bảng)', 'Mọi quân', 'Giữ dòng Pose có sẵn'],
  ['Đánh', 'Quân đánh được', 'Pose: attacking, firing its weapon with strong recoil, small cartoon muzzle flash and motion lines.'],
  ['Ngủ gật (đã đi)', 'Mọi quân', 'Pose: sitting down and dozing off, eyes closed, fully relaxed, small snot bubble, no letters.'],
  ['Bị đánh', 'Mọi quân', 'Pose: getting hit, flinching with squeezed eyes, a few stars and a puff of dust.'],
  ['Né', 'Mọi quân', 'Pose: dodging dramatically, leaning far back in slow motion, wide surprised eyes.'],
  ['Bị hạ, bộ binh', 'Kiến, chuột', 'Pose: running away in comic panic waving a tiny white flag, sweat drops, no injury.'],
  ['Bị hạ, xe', 'Xe jeep, xe tăng', 'Pose: the vehicle falls apart with wheels popping off while the animal jumps out and runs away, no injury.'],
  ['Bị hạ, máy bay', 'Trực thăng, vận chuyển', 'Pose: the aircraft spins down trailing cartoon smoke while the animal floats away under a tiny parachute, no injury.'],
  ['Chiếm nhà', 'Kiến, chuột', 'Pose: proudly planting a popsicle-stick flag into the ground.'],
  ['Ăn mừng', 'Bảng thắng', 'Pose: celebrating victory, jumping with arms up, confetti made of paper scraps.'],
  ['Tiu nghỉu', 'Bảng thua', 'Pose: sulking, head hanging low, one small tear, funny rather than sad.'],
  ['Chân dung', 'Tab Bầy thú', 'Pose: head and shoulders portrait, looking straight at the viewer with a signature expression.'],
];

// ---------- nhà ----------
const THING = (what, extra) => `STYLE: cute cartoon mobile game building, flat vector illustration, thick dark brown-grey outline,
simple cel shading with one shadow tone, soft light from the top left, 3/4 top-down view seen from slightly above,
tiny-world feeling: a real household object seen from an ant's point of view.
OBJECT: ${what}
${extra || 'No team colors and no flag: the game adds flags itself.'}
OUTPUT: one single object, square 1:1, centered, filling about 85% of the frame, isolated on a solid flat pure magenta #ff00ff background,
no ground, no characters, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, flags, text, letters, brand names, logo, busy background, thin lines, tiny details.`;
const BUILDINGS = [
  ['Nhà nhỏ', 'nha-nho', 'a small brown cardboard box with its two top flaps open, a strip of tape down the front and a rounded door cut into it.'],
  ['Nhà to', 'nha-to', 'a wide cream colored shoe box with an orange-red lid as its roof, a rounded cut-out door and two small square cut-out windows.'],
  ['Nhà lớn', 'nha-lon', 'a white household electric rice cooker with a domed lid, a thin line of steam, a pink dotted trim, a small black control panel with a red and a yellow light, and a rounded door at the front.'],
  ['Nguồn xăng', 'nha-xang', 'a bottle of golden cooking oil with a red cap and an orange label, a small grey tap on its side dripping into a bottle cap.'],
];

// Phương án đồ vật khác cho nhà vùng 1 (I-849): [loại, đang có, phương án khác, câu tả đồ vật]
const ALT = [
  ['Nhà nhỏ', 'Thùng các-tông', 'Lon sữa đặc rỗng', 'an empty condensed milk tin can with its lid bent open and a rounded door cut into it.'],
  ['Nhà to', 'Hộp giày', 'Hộp bánh quy thiếc', 'a wide round butter cookie tin with its lid slightly shifted, a rounded door and two small windows.'],
  ['Nhà lớn', 'Nồi cơm điện', 'Hũ gạo sành', 'a big glazed clay rice jar with a wooden lid, rice grains spilling at the base and a rounded door.'],
  ['Nguồn xăng', 'Chai dầu ăn', 'Đèn dầu cũ', 'an old glass oil lamp filled with golden oil, with a small tap dripping into a bottle cap.'],
];

// ---------- phòng và ô địa hình ----------
const ROOMS = [
  ['1', 'Bếp', 'bep', 'cream traditional Vietnamese encaustic cement tiles with a pale teal flower', 'red rug with a diamond pattern', 'dark space under a wooden kitchen cabinet', 'top of a wooden kitchen cabinet with a knob', 'a small water puddle on the tiles'],
  ['2', 'Phòng ăn', 'phong-an', 'pale jade green encaustic cement tiles', 'moss green rug with a yellow border', 'dark space under a dining table', 'a table covered with a red checkered cloth', 'a small water puddle on the tiles'],
  ['3', 'Phòng khách', 'phong-khach', 'honey colored wooden floor boards', 'red patterned rug', 'dark space under a moss green fabric sofa', 'a walnut wood shelf', 'a small water puddle on wood'],
  ['4', 'Gara', 'gara', 'grey cement floor with faint oil stains', 'ribbed black rubber mat', 'dark space under a metal shelf', 'a metal shelf with paint cans and a toolbox', 'a small water puddle on cement'],
  ['5', 'Gác mái', 'gac-mai', 'rough dark wooden planks with old nails', 'an old patchwork blanket', 'dark space under stacked old junk', 'an old chest with iron straps', 'a small water puddle on planks'],
  ['6', 'Phòng ngủ', 'phong-ngu', 'light wooden floor boards', 'fluffy pink rug with polka dots', 'dark space under a bed with a hanging blanket edge', 'a white painted bedside cabinet', 'a small water puddle on wood'],
  ['7', 'Hành lang', 'hanh-lang', 'two-tone checkered floor tiles', 'a long dark red runner rug with stripes', 'dark space under a shoe cabinet', 'a shoe cabinet with a pair of flip-flops on top', 'a small water puddle on tiles'],
  ['8', 'Phòng tắm', 'phong-tam', 'small white and pale blue ceramic mosaic tiles', 'a green bath mat with wave pattern', 'dark space under a washbasin cabinet', 'a white washbasin cabinet', 'water covering the whole tile with ripples'],
  ['9', 'Hiên sau', 'hien-sau', 'red terracotta Vietnamese patio tiles', 'a coconut fibre doormat', 'dark space under a wooden bench', 'a plant pot with leaves', 'a rain water puddle'],
  ['10', 'Góc vườn', 'goc-vuon', 'short green grass', 'a soil garden bed with small sprouts', 'dark space under a bushy shrub', 'a plant pot with leaves', 'a muddy water puddle'],
];
const roomPrompt = r => `STYLE: flat vector tile set for a mobile strategy game, tiny-world house seen from an ant's point of view,
top-down view, soft light from the top left, simple shapes, thin soft outlines.
LAYOUT: five square tiles of equal size in one horizontal row, small gaps between them, each tile seamless with copies of itself.
TILE 1 floor: ${r[3]}; very pale, low contrast.
TILE 2 rug: ${r[4]}; slightly darker than the floor, never blue.
TILE 3 hideout: ${r[5]}; clearly dark inside, with a furniture edge across the top.
TILE 4 raised furniture: ${r[6]}; show both the top surface and the front face so it reads as a raised block.
TILE 5 water: ${r[7]}; blue with a visible ripple or puddle edge.
READABILITY: the background must stay calm and muted so that unit stickers placed on top stand out.
OUTPUT: solid flat pure magenta #ff00ff between the tiles, no characters, no text.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, text, high contrast patterns, thick white sticker borders, cardboard boxes.`;

// ---------- giao diện và tranh ----------
const UISTYLE = `STYLE: cozy cartoon mobile game UI, flat vector, thick dark brown-grey outline, rounded chunky shapes,
simple cel shading with one shadow tone, warm household materials, matching cute animal sticker characters.`;
const UI = [
  ['Bộ biểu tượng', 'Thay emoji. Cắt từng ô thành từng file.', `${UISTYLE}
SUBJECT: a sheet of 12 game icons in a 4x3 grid, all the same size and style:
small sack of rice (food), bottle of golden cooking oil (fuel), padlock, cog wheel (settings), wrapped gift,
gold five-pointed star, empty star outline, curved undo arrow, warning triangle, popsicle-stick flag,
pointing cartoon hand, house made of a cardboard box.
OUTPUT: each icon isolated with a thick white sticker border on solid flat pure magenta #ff00ff, no text.
AVOID: realistic, photo, 3d render, pixel art, text, letters, numbers, gradients, thin lines.`],
  ['Nút và thẻ', 'Nút chính kiểu kẹo, nút phụ, thẻ kem, bảng trượt. Chữ do game viết.', `${UISTYLE}
SUBJECT: a UI kit sheet: one big green candy-like primary button with a darker bottom edge and white rim,
one dark secondary rounded button with white rim, one cream colored card panel #fffaf0 with soft shadow,
one slide-up bottom sheet panel with a small grab handle, one dark pill label.
All elements empty, ready to be stretched.
OUTPUT: elements well separated on solid flat pure magenta #ff00ff, no text.
AVOID: text, letters, icons inside buttons, realistic, 3d render, glossy plastic, thin lines.`],
  ['Nền sảnh theo phòng', 'Thay [ROOM] bằng một phòng trong bảng ở mục 7. Chừa giữa và dưới cho thẻ màn, quân, nút.', `STYLE: flat vector background illustration for a cozy mobile game, tiny-world house seen from an ant's point of view,
giant furniture, soft muted colors, soft light from the top left.
SCENE: [ROOM] floor seen from ant height, giant furniture legs and household objects framing the top and sides.
COMPOSITION: portrait 9:16, the middle and bottom two thirds stay calm and empty for menus and characters.
OUTPUT: full bleed illustration, no characters, no text.
AVOID: realistic, photo, 3d render, pixel art, characters, text, logo, high contrast, clutter in the center.`],
  ['Màn tải', 'Hàng kiến khiêng hạt cơm làm thanh tải (I-821). Thanh tải do game vẽ.', `${UISTYLE}
SUBJECT: a single row of identical cute ants with royal blue bottle-cap helmets marching to the right,
together carrying one giant grain of cooked rice.
OUTPUT: wide 3:1 image, isolated on solid flat pure magenta #ff00ff, no text.
AVOID: text, letters, realistic, photo, 3d render, scenery.`],
  ['Chữ tên game', 'Công cụ AI viết chữ hay sai, nhất là tiếng Việt: chỉ tạo nắp chai trơn, chữ do game đặt lên (I-822).', `${UISTYLE}
SUBJECT: seven blank metal bottle caps seen from the front, each a different cheerful color, slightly tilted in different directions.
OUTPUT: caps well separated in one row, isolated on solid flat pure magenta #ff00ff, completely blank, no text.
AVOID: text, letters, numbers, brand names, logos, realistic photo.`],
  ['Biểu tượng ứng dụng', 'Phải nhận ra ở cỡ rất nhỏ.', `${UISTYLE}
SUBJECT: close-up face of one cute determined ant wearing a royal blue bottle-cap helmet, huge eyes.
OUTPUT: square 1:1 app icon, face filling the frame, simple warm cream background, no text, no rounded corner mask.
AVOID: text, letters, many characters, small details, realistic, 3d render.`],
];

// ---------- dựng trang ----------
const block = t => '```\n' + t + '\n```';
const img = (id, alt) => `![${alt}](../../game/public/art/${id}.svg)`;
const md = `# Quy chuẩn art và prompt

<!-- Trang sinh bằng tools/gen-prompt-art.js. Đừng sửa tay. -->

Một chỗ duy nhất để tạo hình cho game bằng AI mà vẫn đồng nhất (D-215). Thay trang [Prompt hình quân](prompt-hinh-quan.md). Nhân dạng lấy theo hình đang có trong game (D-214). Thiết kế tổng thể ở trang [Thiết kế art](thiet-ke-art.md).

Mỗi khung chữ có **nút Chép** ở góc: bấm rồi dán nguyên khối vào công cụ. Prompt viết tiếng Anh vì công cụ hiểu tiếng Anh tốt nhất.

## 1. Năm bước để ra hình đồng nhất

1. **Chọn một công cụ và một phiên bản cho cả bộ.** Trộn nhiều công cụ thì nét sẽ lệch dù dùng cùng prompt.
2. **Đính kèm hình mẫu.** Tải [bảng mẫu cả bộ](art-mau/bang-mau.png) làm hình mẫu nét vẽ, và hình riêng của con đang làm (nút "Hình mẫu" ở mỗi mục) làm hình mẫu nhân vật. Đây là cách giữ đồng nhất tốt nhất, hơn mọi câu chữ.
3. **Dán nguyên khối prompt.** Không rút gọn, không thêm tính từ. Muốn đổi tư thế thì chỉ thay dòng \`Pose:\` (mục 5).
4. **Kiểm theo danh sách ở mục 9.** Không đạt thì tạo lại, đừng sửa tay từng chút.
5. **Lưu lại công thức:** công cụ, phiên bản, seed, prompt của hình được chọn, để tạo tư thế sau vẫn ra đúng con.

## 2. Quy chuẩn bắt buộc

| Mục | Quy định |
|---|---|
| Nét vẽ | Hình phẳng (vector), viền nâu xám đậm đều nét, một tông đổ bóng. Không pixel, không 3D, không vẽ sơn dầu |
| Viền nhãn dán | Quân có viền trắng dày; ô địa hình **không** có |
| Góc nhìn | Quân và nhà: 3/4 từ trên xuống. Ô địa hình: nhìn thẳng từ trên, đồ cao thấy thêm mặt trước |
| Ánh sáng | Từ trên bên trái |
| Màu phe | Trong nhà xanh dương \`#3d7be0\`; Ngoài vườn xanh lá \`#4f9d47\`. Phải nằm trên đồ lớn |
| Dáng hai phe | Trong nhà: đồ mới, bóng, tròn. Ngoài vườn: đồ nhặt, chắp vá băng keo, dây thun, lởm chởm |
| Không vẽ | Đế phe, thanh máu, số con, cờ trên nhà, chữ. Game tự vẽ |
| Nền khi tạo | Một màu hồng cánh sen \`#ff00ff\` để tách nền (không màu nào của quân trùng). Công cụ xuất được nền trong suốt thì thay câu nền bằng \`transparent background\` |
| Cỡ giao | Quân, nhà: vuông, từ 512 x 512, nền trong suốt sau khi tách. Phải đọc được khi thu về 48 x 48 và chuyển đen trắng |
| Tên file | Đúng mã (\`kien\`, \`nha-to\`, ...). Tư thế thêm đuôi: \`kien-danh\`, \`kien-ngu\` |
| Bản quyền | Không ghi tên game khác, tên hoạ sĩ, nhãn hiệu vào prompt (D-008) |

## 3. Dán vào từng công cụ

Tên tuỳ chọn của các công cụ thay đổi theo phiên bản và mình chưa kiểm lại ngày lập trang; thấy khác thì theo hướng dẫn hiện hành của công cụ.

| Công cụ | Cách dán | Giữ đồng nhất bằng |
|---|---|---|
| ChatGPT, Gemini (tạo hình) | Đính kèm hình mẫu trước, viết "Use the attached images as the exact style and character reference", rồi dán cả khối | Làm tiếp trong cùng cuộc trò chuyện; mỗi lần một hình |
| Midjourney | Dán khối, bỏ chữ đầu dòng nếu muốn; đoạn \`AVOID:\` đổi thành \`--no\` kèm danh sách; thêm \`--ar 1:1\` | \`--sref\` với bảng mẫu; hình mẫu nhân vật bằng \`--cref\` (V6) hoặc \`--oref\` (V7) |
| Stable Diffusion, Leonardo | Đoạn \`AVOID:\` bỏ vào ô negative prompt | Giữ seed; img2img hoặc hình tham chiếu từ file mẫu, cùng một model |
| PixelLab và công cụ pixel | Chỉ dùng để thử ý. Bộ chính thức là hình phẳng vector (D-190), pixel sẽ lệch cả bộ (I-740) | Không đưa thẳng vào game |

Dùng hình thương mại thì đọc điều khoản của công cụ đang dùng trước khi phát hành.

## 4. Prompt quân

Mỗi khối gồm: nét vẽ chung, phe, nhân dạng, xe, tư thế đứng, đầu ra, phần cần tránh.

${units.map(u => `### ${u.name} · ${u.team}${u.role ? ', ' + u.role : ''}

${img(u.id, u.name)}

Mã file: \`${u.id}\`. Nhân dạng: ${u.vi.replace(/\*\*/g, '')} [Hình mẫu](art-mau/${u.id}.png)

${block(unitPrompt(u))}`).join('\n\n')}

## 5. Tư thế

Lấy khối prompt của con đó, **chỉ thay dòng \`Pose:\`**, đính kèm hình đứng đã chọn làm hình mẫu. Vẽ trước: đứng, đánh, ngủ gật (I-845).

| Tư thế | Cho quân nào | Dòng thay vào |
|---|---|---|
${POSES.map(p => `| ${p[0]} | ${p[1]} | ${p[2].startsWith('Pose:') ? '`' + p[2] + '`' : p[2]} |`).join('\n')}

## 6. Prompt nhà

Nhà dùng chung mọi vùng và không mang màu phe (D-055, D-190).

### Cách thiết kế một ngôi nhà

Khi chơi, ô nhà bị che gần hết: **cờ chủ nhà che góc trên phải, quân đứng trên che phần giữa và dưới**, thanh chiếm nhà nằm ở đáy. Vì vậy:

1. **Nhận ra bằng phần đỉnh.** Mép trên, nhất là phía trái, phải đủ để biết nhà gì: nắp mở, nắp màu, nắp vung, cổ chai.
2. **Cỡ tăng theo giá trị.** Nhà nhỏ chiếm khoảng 70% ô và thấp; nhà to bè ngang hơn; nhà lớn đầy ô và cao nhất. Nguồn xăng đứng riêng một kiểu: cao và gầy.
3. **Mỗi loại một màu chủ đạo:** nâu các-tông, đỏ cam, trắng, vàng. Chuyển đen trắng vẫn phải khác nhau về dáng.
4. **Có cửa** ở nhà gọi được quân và nhà chiếm được, để nhìn là biết "vào được".
5. **Không dùng xanh dương, xanh lá** làm mảng lớn: đó là màu phe.
6. **Là đồ thật trong nhà** đúng chất vùng, nhìn từ tầm con kiến.

### Làm từng bước

1. Chọn đồ vật cho cả bốn loại cùng lúc (bảng dưới), để cả bộ cân nhau.
2. Chép prompt của loại đó, thay dòng \`OBJECT:\` bằng đồ muốn thử, đính kèm [bảng mẫu](art-mau/bang-mau.png).
3. Mỗi loại tạo bốn phương án, chọn một.
4. Đặt bốn hình cạnh nhau, thu về 48 x 48, chuyển đen trắng: còn phân biệt được thì nhận.
5. Dán thử cờ ở góc trên phải và một con quân lên giữa: đỉnh còn nhận ra không.

### Phương án đồ vật cho vùng 1

| Loại | Đang có | Phương án khác |
|---|---|---|
${ALT.map(a => `| ${a[0]} | ${a[1]} | ${a[2]} |`).join('\n')}

Bộ khác này và bộ biệt thự Đà Lạt (ca men, hộp bánh mì men, nồi gang men, ấm moka, I-851) đã có bản thử trong game: chạm "Bộ nhà" ở sảnh, Cài đặt để đổi vòng. So ba bộ, cả lúc có cờ, có quân đứng đè và thu nhỏ đen trắng, ở [bảng so sánh](art-mau/nha-so-sanh.png). Chờ chủ dự án chơi thử rồi chọn.

Prompt đầy đủ cho các phương án khác:

${ALT.map(a => `**${a[0]}: ${a[2]}**\n\n${block(THING(a[3]))}`).join('\n\n')}

Bốn khối dưới đây là prompt của **bộ đang dùng**.

${BUILDINGS.map(b => `### ${b[0]}

${img(b[1], b[0])}

Mã file: \`${b[1]}\`.

${block(THING(b[2]))}`).join('\n\n')}

## 7. Prompt ô địa hình theo phòng

Mỗi phòng một lần tạo ra đủ năm ô: sàn, thảm, gầm, đồ đạc, nước. Cắt từng ô, giao 256 x 256, tên \`san\`, \`tham\`, \`gam\`, \`dodac\`, \`nuoc\` trong thư mục của phòng (phòng bếp nằm ở thư mục gốc).

${ROOMS.map(r => `### Màn ${r[0]}: ${r[1]}

Thư mục: \`${r[2] === 'bep' ? 'art/' : 'art/' + r[2] + '/'}\`.

${block(roomPrompt(r))}`).join('\n\n')}

## 8. Prompt giao diện và tranh

${UI.map(u => `### ${u[0]}

${u[1]}

${block(u[2])}`).join('\n\n')}

## 9. Kiểm hình trước khi nhận

| Câu hỏi | Không đạt thì |
|---|---|
| Thu về 48 x 48 và chuyển đen trắng còn nhận ra con gì không? | Bỏ chi tiết nhỏ, tạo lại |
| Nhìn là biết phe nào (màu và dáng)? | Tăng màu phe trên đồ lớn |
| Đúng nhân dạng: màu lông, mũ, đồ đeo, xe? Có tự mọc thêm đồ không? | Tạo lại, đính kèm hình mẫu |
| Cùng góc nhìn, cùng độ dày nét, cùng hướng sáng với bảng mẫu? | Tạo lại cùng công cụ, cùng bảng mẫu |
| Có chữ, số, đế, bóng nền, khung nào không? | Tạo lại hoặc xoá khi tách nền |
| Đặt cạnh các con khác có to nhỏ hợp lý không? | Chỉnh cỡ khi cắt |
| Ô địa hình ghép bốn ô cạnh nhau có lộ đường nối, có tranh mắt với quân không? | Tạo lại nhạt hơn |

## 10. Đưa hình vào game

1. Tách nền, cắt vuông, đặt tên theo mã.
2. Gửi hình cho Claude: game hiện nạp file SVG ở \`game/public/art/\`; hình PNG cần sửa một chỗ nhỏ trong code để nạp.
3. Chơi thử trên điện thoại ở ít nhất màn 1 và màn 10 (nền cỏ khó nhất cho phe xanh lá).
4. Hình được nhận thành bản chuẩn mới (D-214): chạy \`node tools/gen-art-ref.js\` để làm lại bộ hình mẫu.
`;
fs.writeFileSync(OUT, md);
console.log('wrote doc/art/quy-chuan-art.md: ' + units.length + ' quân, ' + BUILDINGS.length + ' nhà, ' + ROOMS.length + ' phòng, ' + UI.length + ' giao diện');
