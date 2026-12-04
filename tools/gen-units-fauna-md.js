#!/usr/bin/env node
// Viết lại phần 13 "Con vật theo vùng" ở cuối doc/thiet-ke/units.md từ units-fauna.js.
//
//   node tools/gen-units-fauna-md.js
//
// Đổi con vật hay vùng thì sửa units-fauna.js, chạy file này rồi chạy gen-units-html.js.
// Mỗi loài phải có file doc/animals/<mã>.md, thiếu thì script báo lỗi. Liên quan: I-392.
const fs = require('fs');
const { ROLES, REGIONS } = require('./units-fauna.js');
const path = require('path');
const DOC = path.join(__dirname, '..', 'doc');
const FILE = path.join(DOC, 'thiet-ke', 'units.md');
const R = Object.fromEntries(ROLES.map(r => [r.code, r]));
const roleNames = s => [...s.roles].map(c => R[c].name.charAt(0).toLowerCase() + R[c].name.slice(1)).join(', ');
// Tên loài trỏ tới file chi tiết của loài đó trong animals/ (I-391)
const slug = n => n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const nm = s => {
  const id = slug(s.name);
  if (!fs.existsSync(path.join(DOC, "animals", id + ".md"))) throw new Error('Không có file animals/' + id + '.md cho ' + s.name);
  return `[${s.join ? `**${s.name}**` : s.name}](animals/${id}.md)`;
};

const pairs = new Set();
const names = new Set();
REGIONS.forEach(r => r.species.forEach(s => { names.add(s.name); [...s.roles].forEach(c => pairs.add(s.name + c)); }));

const head = '| Vùng | ' + ROLES.map(r => r.short).join(' | ') + ' |\n|' + '---|'.repeat(ROLES.length + 1);
const rows = REGIONS.map(r => '| ' + r.n + ' · ' + r.name + ' | ' + ROLES.map(role => r.species.filter(s => s.roles.includes(role.code)).map(nm).join(', ')).join(' | ') + ' |').join('\n');

const perRegion = REGIONS.map(r => {
  const lines = r.species.map(s => `- ${nm(s)}${s.join ? (r.n === 1 ? ' (bầy khởi đầu)' : ' (gia nhập)') : ''}: ${roleNames(s)}. ${s.look}.${s.extra ? ' Để dành: ' + s.extra.charAt(0).toLowerCase() + s.extra.slice(1) + '.' : ''}`).join('\n');
  return `**Vùng ${r.n} · ${r.name}** (${r.species.length} loài). ${r.scene}.${r.side ? ' ' + r.side + '.' : ''}\n\n${lines}`;
}).join('\n\n');

const md = `
## 13. Con vật theo vùng

Yêu cầu (I-370): mỗi vùng 5 đến 8 loài, các loài của một vùng phủ được tất cả binh chủng. Danh sách dưới đây là đề xuất, chưa chốt.

Thông tin chi tiết từng loài (tính cách, hình ảnh, hoạt ảnh, hiệu ứng, âm thanh) nằm trong thư mục [animals/](animals/README.md), mỗi loài một file (D-036). Bấm tên một loài trong bảng hoặc danh sách dưới đây để mở file của loài đó. Bản xem bằng trình duyệt, mỗi loài một thẻ: [animals.html](html/animals.html) (I-391).

Cách đọc:

- Ở mỗi vùng, quân của vùng đó khoác hình các loài này. Loài in đậm là loài gia nhập bầy sau khi thắng vùng, lấy theo [regions.md](regions.md); ở vùng 1 là bầy khởi đầu.
- Vùng 1 là bầy nhà (phe mình); đối thủ ở vùng 1 là Bầy Cống. Vùng 19 là sào huyệt của Bầy Cống, vùng 20 là Bầy Cống bản tinh nhuệ.
- Đây là kế hoạch hình ảnh. Binh chủng vẫn mở dần theo vùng (I-339): vùng 1 chỉ có bốn binh chủng của prototype, nên vẹt và hamster chưa cần xuất hiện ngay.

### Cách xếp (I-371 đến I-373)

1. **Mỗi loài đảm nhận 1 đến 2 binh chủng.** 5 loài x 2 = 10, nên 5 đến 8 loài là vừa đủ phủ mười binh chủng.
2. **Xếp theo dáng và tính của con vật**, để nhìn con vật là đoán được việc của nó:

| Dáng, tính | Binh chủng | Ví dụ |
|---|---|---|
| Nhỏ, đông | Bộ binh súng, bộ binh súng máy | Kiến, cào cào, đỉa, gián |
| Có càng, sừng, mỏ to, hay húc | Bộ binh chống giáp | Chó, ngỗng, tê giác, mỏ sừng |
| Có gai, cổ cao, tai to, lưỡi bắn lên | Bộ binh phòng không, xe phòng không | Nhím, hươu cao cổ, thỏ, ếch |
| Biết ném, phun, lao từ trên xuống | Bộ binh súng cối, pháo binh | Sóc, khỉ, bọ xít, bói cá |
| Nhanh | Xe trinh sát | Mèo, thỏ, còng, cáo |
| To, có giáp, có mai | Xe tăng | Trâu, tê tê, rùa, voi |
| Biết bay | Máy bay | Vùng nào cũng có ít nhất một loài bay |

3. **Một loài giữ nguyên binh chủng ở mọi vùng nó xuất hiện, kể cả sau khi gia nhập bầy** (đã chốt, D-037): bói cá ở vùng 6 và 12, còng ở vùng 12 và 13, bọ cạp ở vùng 11 và 16. Loài cùng họ cũng nên giống nhau: nhím, nhím biển, kỳ nhông gai đều là phòng không; cáo sa mạc và cáo tuyết đều là trinh sát và xe phòng không.
4. **Loài đã gia nhập bầy thì không xuất hiện làm quân bản địa ở vùng sau,** để người chơi không nhầm quân mình với quân địch.

### Bảng phủ binh chủng

Mỗi ô là loài đảm nhận binh chủng đó ở vùng đó. In đậm là loài gia nhập bầy (ở vùng 1 là bầy khởi đầu).

${head}
${rows}

Tổng cộng ${names.size} loài, ${pairs.size} cặp loài và binh chủng.

### Từng vùng

${perRegion}

### Bầy Cống (I-374)

Phe địch xuyên suốt (I-105): gián, rắn, ruồi, chuột cống, gấu mèo, muỗi, quạ. Xuất hiện từ vùng 1 (gián, rắn), làm chủ vùng 19 và 20. Quạ là không quân tinh nhuệ và đổi phe ở vùng 19 (I-124); sau đó muỗi gánh phần máy bay. Đây là câu trả lời nháp cho câu hỏi phe địch dùng binh chủng nào (I-142, I-143).

### Gợi ý cho các binh chủng để dành (I-377)

| Binh chủng để dành | Loài gợi ý |
|---|---|
| Thuỷ binh | Vịt (vùng 2), rái cá (6), cá sấu (12), rùa (13), cá heo (14) |
| Trực thăng | Chuồn chuồn (5) |
| Công binh | Hải ly (6), mối (9), chuột chũi (11) |
| Bộ binh cơ giới | Kiến ngồi xe đồ chơi (1), lính cưỡi ngựa (15) |
| Vận tải, theo luật mới của vùng 14 và 16 | Bồ nông (14), lạc đà (16) |

### Cần để ý

- **Nhận ra binh chủng khi con vật đổi theo vùng (I-375).** Người chơi phải nhận ra binh chủng bằng dáng xe và vũ khí, không bằng con vật: mọi xe tăng cùng một dáng, mọi bazooka cùng một ống, huy hiệu số con có thêm biểu tượng binh chủng. Con vật chỉ là người lái, người cầm.
- **Chi phí vẽ (I-376).** ${names.size} loài, ${pairs.size} cặp loài và binh chủng là rất nhiều hình. Cách giảm: vẽ ghép, xe và vũ khí vẽ một lần dùng chung, mỗi loài chỉ vẽ phần con vật gắn vào; và chỉ vẽ cặp nào màn chơi thật sự dùng.
- **Không có cá** vì đang tạm bỏ qua cá (I-166). Cá heo là thú nên vẫn có.
- **Vùng 15 đến 18 có thú nước ngoài** (hươu cao cổ, chim cánh cụt, bò Tây Tạng), vì danh sách vùng đã có ngựa, voi, lạc đà, sói.
- **Nếu chốt đặc tính con vật cho bộ binh (I-361),** các loài bộ binh của mỗi vùng nên có đặc tính hợp với địa hình vùng đó (I-369): đỉa và ốc bươu ở ruộng nước, ba khía ở bãi bùn.
`;

let text = fs.readFileSync(FILE, 'utf8');
const cut = text.indexOf('\n## 13. Con vật theo vùng');
if (cut >= 0) text = text.slice(0, cut);
const before = text;
text = text.replace('| 10 | Bộ binh súng cối | Bộ binh (bắn xa) | Chuột hamster với ống nhựa bắn hạt đậu (I-348, I-359) |', '| 10 | Bộ binh súng cối | Bộ binh (bắn xa) | Hamster với ống nhựa bắn hạt đậu (I-348, I-359) |');

text = text.replace(/\s*$/, '\n') + md;
fs.writeFileSync(FILE, text);
console.log('ok', names.size, 'loài', pairs.size, 'cặp');
