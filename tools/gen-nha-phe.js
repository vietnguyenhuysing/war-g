#!/usr/bin/env node
// Chép bộ nhà "lính ba phe" bản 3 (media/nha-dong-bo-linh-3-phe-vesion_3/; bản đầu là nha-dong-bo-linh-3-phe-svg/) vào game/public/art/nha-phe/<chủ>/ (D-265, D-268).
// Mỗi loại nhà có ba hình theo chủ: Trong nhà (đội nhà, xanh dương), Ngoài vườn (xanh lá) và vô chủ.
// Bốn file ở thẳng thư mục gốc trùng với vô chủ nên không chép. Đổi hình gốc thì chạy lại:  node tools/gen-nha-phe.js
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'media', 'nha-dong-bo-linh-3-phe-vesion_3');
const OUT = path.join(ROOT, 'game', 'public', 'art', 'nha-phe');

for (const [from, to] of [['doi-nha', 'trong-nha'], ['ngoai-vuon', 'ngoai-vuon'], ['vo-chu', 'vo-chu']]) {
  fs.mkdirSync(path.join(OUT, to), { recursive: true });
  for (const kind of ['nho', 'to', 'lon', 'xang']) fs.copyFileSync(path.join(SRC, from, `nha-${kind}.svg`), path.join(OUT, to, `nha-${kind}.svg`));
  console.log(`wrote game/public/art/nha-phe/${to}/`);
}
