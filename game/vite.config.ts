/// <reference types="vitest/config" />
import { defineConfig, Plugin } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

// Chỗ lưu bản đồ của công cụ vẽ bản đồ (D-114): chỉ chạy khi dev, ghi thẳng vào game/maps/<id>.json
//   GET  /api/maps        danh sách bản đồ
//   GET  /api/maps/<id>   một bản đồ
//   POST /api/maps/<id>   lưu bản đồ (thân là JSON)
const MAPS = path.resolve(__dirname, 'maps');
const ID = /^[a-z0-9][a-z0-9-]{0,60}$/;

function mapApi(): Plugin {
  return {
    name: 'map-api',
    configureServer(server) {
      server.middlewares.use('/api/maps', (req, res) => {
        const send = (code: number, body: unknown) => {
          res.statusCode = code;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify(body));
        };
        const id = decodeURIComponent((req.url ?? '/').split('?')[0].replace(/^\//, ''));
        fs.mkdirSync(MAPS, { recursive: true });
        if (req.method === 'GET' && !id) {
          const list = fs.readdirSync(MAPS).filter(f => f.endsWith('.json')).map(f => {
            try {
              const m = JSON.parse(fs.readFileSync(path.join(MAPS, f), 'utf8'));
              return { id: f.slice(0, -5), name: m.name, region: m.region, stage: m.stage, variant: m.variant, w: m.w, h: m.h, locked: !!m.locked };
            } catch { return { id: f.slice(0, -5), name: '(lỗi đọc file)' }; }
          });
          return send(200, list);
        }
        if (!ID.test(id)) return send(400, { error: 'Tên bản đồ chỉ gồm chữ thường không dấu, số và dấu gạch ngang' });
        const file = path.join(MAPS, id + '.json');
        if (req.method === 'GET') {
          if (!fs.existsSync(file)) return send(404, { error: 'Không có bản đồ ' + id });
          return send(200, JSON.parse(fs.readFileSync(file, 'utf8')));
        }
        if (req.method === 'POST') {
          let body = '';
          req.on('data', c => { body += c; if (body.length > 2_000_000) req.destroy(); });
          req.on('end', () => {
            try {
              const m = JSON.parse(body);
              if (!m || typeof m.w !== 'number' || !Array.isArray(m.terrain)) return send(400, { error: 'File bản đồ không hợp lệ' });
              m.id = id;
              // Màn đã khoá (D-160): file có "locked" thì không cho lưu đè; muốn thử thì lưu thành bản đồ khác tên
              const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
              if (old?.locked) return send(423, { error: `Bản đồ ${id} đã khoá: ${old.locked}. Đổi tên bản đồ để lưu thành bản khác.` });
              delete m.locked; // khoá chỉ đặt tay trong file, không lưu theo bản sao
              fs.writeFileSync(file, JSON.stringify(m, null, 2) + '\n');
              send(200, { ok: true, file: 'game/maps/' + id + '.json' });
            } catch (e) { send(400, { error: String(e) }); }
          });
          return;
        }
        send(405, { error: 'Không hỗ trợ' });
      });
    },
  };
}

export default defineConfig({
  plugins: [mapApi()],
  // Cho phép mở game qua tunnel Cloudflare (Vite mặc định chặn tên miền lạ)
  server: { allowedHosts: ['tgame.blakcat.xyz'] },
  test: { include: ['test/**/*.test.ts'] }, // bài thử giao diện (e2e/) chạy bằng Playwright, không phải vitest
  build: {
    rollupOptions: { input: { game: path.resolve(__dirname, 'index.html'), editor: path.resolve(__dirname, 'editor.html') } },
    chunkSizeWarningLimit: 2000,
  },
});
