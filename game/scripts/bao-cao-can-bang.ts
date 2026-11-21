// Chạy mọi mục tiêu cân bằng (test/can-bang.ts) và ghi bảng kết quả vào doc/can-bang.md, giữa hai dấu <!--ket-qua--> và <!--/ket-qua-->.
//   cd game && npm run can-bang      (rồi node tools/gen-doc-html.js ở thư mục gốc để sinh bản HTML)
import fs from 'node:fs';
import path from 'node:path';
import { GOALS } from '../test/can-bang';
import { SPECIES } from '../src/core/data';

const DOC = path.resolve(__dirname, '../../doc/can-bang.md');
const rows = GOALS.map(g => { const r = g.run(); return { ...g, ...r }; });
const fails = rows.filter(r => !r.ok).length;
const esc = (s: string) => s.replace(/\|/g, '\\|');
const stats = SPECIES.filter(s => !s.boss).map(s => `${s.name} ${s.con}x${s.mauCon}, Công ${s.cong}, Thủ ${s.thu}`).join('; ');
const out = [
  '<!--ket-qua-->',
  '',
  `Kết quả với chỉ số hiện tại: **${rows.length - fails}/${rows.length} mục tiêu đạt**${fails ? `, ${fails} mục tiêu vỡ (đánh dấu ✗)` : ''}.`,
  '',
  '| Nhóm | Mục tiêu | Ngưỡng | Hiện tại | Đạt |',
  '|---|---|---|---|---|',
  ...rows.map(r => `| ${r.nhom} | ${esc(r.text)} | ${esc(r.can)} | ${esc(r.now)} | ${r.ok ? '✓' : '✗'} |`),
  '',
  `Chỉ số dùng để tính: ${stats}.`,
  '',
  '<!--/ket-qua-->',
].join('\n');
let md = fs.readFileSync(DOC, 'utf8').replace(/\r\n/g, '\n');
const a = md.indexOf('<!--ket-qua-->'), b = md.indexOf('<!--/ket-qua-->');
if (a < 0 || b < 0) throw new Error('doc/can-bang.md thiếu dấu <!--ket-qua--> và <!--/ket-qua-->');
md = md.slice(0, a) + out + md.slice(b + '<!--/ket-qua-->'.length);
fs.writeFileSync(DOC, md);
console.log(out);
