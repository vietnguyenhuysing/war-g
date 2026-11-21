// Chạy mọi mục tiêu cân bằng (test/can-bang.ts) và ghi bảng kết quả vào doc/can-bang.md, giữa hai dấu <!--ket-qua--> và <!--/ket-qua-->.
// Thêm bảng tham khảo: kiến ở từng mức nâng cấp đánh xe jeep, xe tăng chưa nâng cấp.
//   cd game && npm run can-bang      (rồi node tools/gen-doc-html.js ở thư mục gốc để sinh bản HTML)
import fs from 'node:fs';
import path from 'node:path';
import { GOALS, boosted, duel, gangKill } from '../test/can-bang';
import { SPECIES, speciesById } from '../src/core/data';

const DOC = path.resolve(__dirname, '../../doc/can-bang.md');
const rows = GOALS.map(g => { const r = g.run(); return { ...g, ...r }; });
const fails = rows.filter(r => !r.ok).length;
const esc = (s: string) => s.replace(/\|/g, '\\|');
const pc = (v: number) => `${Math.round(v * 100)}%`;
const stats = SPECIES.filter(s => !s.boss && !s.id.includes('+')).map(s => `${s.name} ${s.con}x${s.mauCon}, Công ${s.cong}, Thủ ${s.thu}`).join('; ');

// Kiến ở từng mức nâng cấp (trang Nâng cấp: giữa game khoảng +12% và Thủ +2, binh chủng cấp 10 là +27%, tối đa +37% và Thủ +5, thêm nhánh Lì Thủ +5)
const LEVELS: [string, number, number][] = [['Chưa nâng', 0, 0], ['Giữa game (+12%, Thủ +2)', 12, 2], ['Cấp binh chủng tối đa (+27%)', 27, 0], ['Tối đa (+37%, Thủ +5)', 37, 5], ['Tối đa và nhánh Lì (+37%, Thủ +10)', 37, 10]];
const FOES = ['cho', 'soc', 'meo', 'gau-meo'];
const lv = LEVELS.map(([label, p, t]) => {
  const k = boosted('kien', p, t);
  return `| ${label} | ${FOES.map(f => `${pc(duel(k, f))} / ${pc(gangKill(k, 4, f))}`).join(' | ')} |`;
});

const out = [
  '<!--ket-qua-->',
  '',
  `Kết quả với chỉ số hiện tại: **${rows.length - fails}/${rows.length} mục tiêu đạt**${fails ? `, ${fails} mục tiêu vỡ (đánh dấu ✗)` : ''}.`,
  '',
  '| Nhóm | Mục tiêu | Ngưỡng | Hiện tại | Đạt |',
  '|---|---|---|---|---|',
  ...rows.map(r => `| ${r.nhom} | ${esc(r.text)} | ${esc(r.can)} | ${esc(r.now)} | ${r.ok ? '✓' : '✗'} |`),
  '',
  '### Tham khảo: kiến nâng cấp tới đâu thì hạ được xe',
  '',
  'Kiến ở từng mức nâng cấp đánh xe chưa nâng cấp. Mỗi ô ghi hai số: một đội kiến đánh trước thắng tay đôi bao nhiêu / 4 đội kiến bu quanh (tối đa 4 ô sát) hạ được xe trong 1 lượt bao nhiêu. Bảng này không phải mục tiêu, chỉ để xem.',
  '',
  `| Kiến | ${FOES.map(f => speciesById(f).name).join(' | ')} |`,
  `|---|${FOES.map(() => '---').join('|')}|`,
  ...lv,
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
