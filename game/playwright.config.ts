// Bài thử giao diện tự động (I-636), làm theo skill webapp-testing nhưng viết bằng Playwright cho Node.
//   npm run e2e --prefix game
// Tự bật máy chủ dev (hoặc dùng máy chủ đang chạy), chạy trên Chromium ở ba cỡ điện thoại.
import { defineConfig, devices } from '@playwright/test';

const phone = (name: string, width: number, height: number) => ({
  name,
  use: { ...devices['Pixel 7'], viewport: { width, height }, deviceScaleFactor: 2 },
});

export default defineConfig({
  testDir: './e2e',
  outputDir: './e2e-out',
  timeout: 30_000,
  fullyParallel: false,
  workers: 1,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:5173', trace: 'retain-on-failure' },
  projects: [phone('dien-thoai-nho-320x568', 320, 568), phone('dien-thoai-375x812', 375, 812), phone('android-dai-412x915', 412, 915)],
  webServer: { command: 'npm run dev', url: 'http://localhost:5173', reuseExistingServer: true, timeout: 60_000 },
});
