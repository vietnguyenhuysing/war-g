// In bản đồ ra chữ để xem nhanh bố cục (dùng khi thiết kế bản Khó, Siêu khó).
//   cd game && npx vite-node scripts/in-ban-do.ts -- vung-1-man-6 vung-1-man-6-kho
// Địa hình: . sàn, t thảm, g gầm, # đồ đạc, ~ nước. Nhà: chữ cái theo loại (N nhỏ, T to, L lớn, X xăng),
// chữ hoa là của mình (Trong nhà), chữ thường là của địch, ? là nhà trống. Quân: 2 chữ đầu tên loài, [..] là quân mình, (..) là quân địch,
// <..> là quân tới sau (vòng from).
import fs from 'node:fs';
import path from 'node:path';
import { MapDef } from '../src/core/mapdef';
import { speciesById } from '../src/core/data';

const KIND: Record<string, string> = { nho: 'n', to: 't', lon: 'l', xang: 'x' };
for (const id of process.argv.slice(2).filter(a => a !== '--')) {
  const m = JSON.parse(fs.readFileSync(path.resolve(__dirname, `../maps/${id}.json`), 'utf8')) as MapDef;
  console.log(`=== ${m.id}: ${m.name} (${m.w}x${m.h}, giới hạn ${m.turnLimit} lượt, mức máy ${m.aiLevel ?? 'mặc định'}${m.aiTune ? ' ' + JSON.stringify(m.aiTune) : ''})`);
  console.log('    ' + Array.from({ length: m.w }, (_, x) => String(x).padStart(4)).join(''));
  for (let y = 0; y < m.h; y++) {
    let row = String(y).padStart(3) + ' ';
    for (let x = 0; x < m.w; x++) {
      const b = m.buildings.find(q => q.x === x && q.y === y);
      const u = m.units.find(q => q.x === x && q.y === y);
      let c = ' ' + m.terrain[y][x];
      if (b) c = (b.owner === 'trong-nha' ? KIND[b.kind].toUpperCase() : KIND[b.kind]) + (b.owner === 'trong-nha' ? '+' : b.owner ? '-' : '?');
      let cell = c.padStart(2);
      if (u) {
        const S = speciesById(u.sp);
        const ab = u.sp.includes('-') ? u.sp.split('-').map(p => p[0]).join('').slice(0, 2) : u.sp.slice(0, 2);
        cell = (u.from ? '<' : S.side === 'trong-nha' ? '[' : '(') + ab + (u.from ? '>' : S.side === 'trong-nha' ? ']' : ')');
        if (b) cell = cell.slice(0, 3) + (b.owner === 'trong-nha' ? '+' : b.owner ? '-' : '?');
      } else cell = ' ' + cell + ' ';
      row += cell.padStart(4);
    }
    console.log(row);
  }
  for (const u of m.units) {
    const S = speciesById(u.sp);
    console.log(`  ${S.side === 'trong-nha' ? 'mình' : 'địch'} ${S.name} (${u.sp}) ô (${u.x}, ${u.y})${u.ai ? ' ' + u.ai : ''}${u.from ? ' tới vòng ' + u.from : ''}${u.cargo ? ' chở ' + u.cargo : ''}`);
  }
  console.log('  luật:', JSON.stringify(m.rules ?? {}), '| gọi được:', JSON.stringify(m.canBuild), '| máy gọi:', m.aiBuy);
}
