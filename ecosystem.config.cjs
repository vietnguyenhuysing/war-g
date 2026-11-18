// Chạy các máy chủ của dự án thường trực bằng pm2:
//   pm2 start ecosystem.config.cjs     (bật tất cả)
//   pm2 restart all | pm2 stop all | pm2 logs | pm2 status
//
//   game-dev    : game                        http://localhost:5173
//   game-editor : công cụ vẽ bản đồ            http://localhost:5174  (chuyển tới 5173/editor.html)
//   game-doc    : các trang đọc trong doc/     http://localhost:8737
module.exports = {
  apps: [
    {
      name: 'game-dev',
      cwd: './game',
      script: 'node_modules/vite/bin/vite.js',
      args: '--host 127.0.0.1 --port 5173 --strictPort',
      autorestart: true,
      watch: false,
    },
    {
      name: 'game-editor',
      script: 'tools/serve-editor.js',
      args: '5174',
      autorestart: true,
      watch: false,
    },
    {
      name: 'game-doc',
      script: 'tools/serve-doc.js',
      args: '8737',
      autorestart: true,
      watch: false,
    },
  ],
};
