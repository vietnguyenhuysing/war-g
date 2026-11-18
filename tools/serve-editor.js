#!/usr/bin/env node
// Cổng riêng cho công cụ vẽ bản đồ (D-114), để khỏi phải nhớ đường dẫn /editor.html:
//   node tools/serve-editor.js [cổng]      (mặc định 5174)
// Mở http://localhost:5174 là tới công cụ vẽ bản đồ. Máy chủ này chỉ chuyển hướng sang máy chủ dev của game (cổng 5173),
// nên công cụ vẫn lưu bản đồ vào game/maps như cũ. Chỉ nghe ở 127.0.0.1, chỉ cần Node.
'use strict';
const http = require('http');

const PORT = Number(process.argv[2] || process.env.PORT || 5174);
const GAME = process.env.GAME_URL || 'http://localhost:5173';

http.createServer((req, res) => {
  const q = new URL(req.url, 'http://localhost').search; // giữ phần ?... nếu có
  res.writeHead(302, { location: `${GAME}/editor.html${q}`, 'cache-control': 'no-store' });
  res.end();
}).listen(PORT, '127.0.0.1', () => console.log(`Công cụ vẽ bản đồ: http://localhost:${PORT} (chuyển tới ${GAME}/editor.html)`));
