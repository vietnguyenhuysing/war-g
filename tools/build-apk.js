// Dựng APK bản debug để chơi thử trên điện thoại (D-209, I-837).
// Chạy: npm run apk --prefix game
// Các bước: build bản web -> chép sang dự án Android (cap sync) -> Gradle assembleDebug.
// File ra: game/android/app/build/outputs/apk/debug/app-debug.apk
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const game = path.join(__dirname, '..', 'game');
const android = path.join(game, 'android');
const env = { ...process.env };

// Gradle cần Java; nếu máy chưa đặt JAVA_HOME thì dùng Java đi kèm Android Studio.
if (!env.JAVA_HOME) {
  const jbr = 'C:\\Program Files\\Android\\Android Studio\\jbr';
  if (fs.existsSync(jbr)) env.JAVA_HOME = jbr;
}

function run(cmd, cwd) {
  console.log(`\n> ${cmd}`);
  execSync(cmd, { cwd, env, stdio: 'inherit' });
}

run('npm run build', game);
run('npx cap sync android', game);
const gradlew = path.join(android, process.platform === 'win32' ? 'gradlew.bat' : 'gradlew');
run(`"${gradlew}" assembleDebug`, android);

const apk = path.join(android, 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');
const mb = (fs.statSync(apk).size / 1048576).toFixed(1);
console.log(`\nXong: ${apk} (${mb} MB)`);
