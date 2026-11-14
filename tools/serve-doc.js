#!/usr/bin/env node
// Máy chủ tĩnh nhỏ để xem các trang trong doc/ qua http://localhost, ví dụ trong khung xem trước của app.
// Mở file HTML bằng cách bấm đúp vẫn chạy bình thường; máy chủ này chỉ để xem thử.
//
//   node tools/serve-doc.js [cổng]      (mặc định 8737)
//
// Chỉ nghe ở 127.0.0.1, chỉ phục vụ file trong doc/. Chỉ cần Node, không cài thêm gì.
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', 'doc');
const PORT = Number(process.argv[2] || process.env.PORT || 8737);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.md': 'text/plain; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav',
};

http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { res.writeHead(400); return res.end(); }
  if (p === '/') {
    const pages = fs.readdirSync(ROOT).filter(f => f.endsWith('.html')).sort();
    res.writeHead(200, { 'content-type': TYPES['.html'] });
    return res.end('<!doctype html><meta charset="utf-8"><title>doc</title><ul>' + pages.map(f => `<li><a href="${f}">${f}</a></li>`).join('') + '</ul>');
  }
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { 'content-type': TYPES['.txt'] }); return res.end('Không có file: ' + p); }
    res.writeHead(200, { 'content-type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(data);
  });
}).listen(PORT, '127.0.0.1', () => console.log(`Đang phục vụ doc/ ở http://localhost:${PORT}/`));
