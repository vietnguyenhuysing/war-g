import Phaser from 'phaser';
import { BattleScene, H, W, setHeight } from './scene/BattleScene';
import { LobbyScene } from './scene/LobbyScene';
import { MapDef } from './core/mapdef';
import { lastStage } from './core/maps';

// Chiều cao game theo tỷ lệ màn hình máy (bề rộng cố định 720), để không bỏ trống hai dải trên dưới (I-625).
// Máy ngang hoặc máy tính bảng thì dừng ở 1200 và để hai bên trống.
const el = document.getElementById('game')!;
const FPS = 30; // khung hình mỗi giây tối đa khi đang có chuyển động (cấu hình được, D-032)
if (import.meta.env.DEV) document.body.style.background = '#ffffff';
const fitHeight = () => Math.round(Math.min(1800, Math.max(1200, (W * el.clientHeight) / Math.max(1, el.clientWidth))));

// ?map=<id> thì chơi bản đồ vẽ bằng công cụ (game/maps/<id>.json, D-114); không có thì dùng màn 4 vùng 1
async function start() {
  setHeight(fitHeight());
  const id = new URLSearchParams(location.search).get('map');
  if (import.meta.env.DEV && id === 'bai-thu') { // bản đồ cố định cho bài thử giao diện (game/test/ban-do-bai-thu.json), không đổi khi sửa màn 4 thật
    BattleScene.startMap = (await import('../test/ban-do-bai-thu.json')).default as unknown as MapDef;
  } else if (id) {
    try {
      const r = await fetch('/api/maps/' + encodeURIComponent(id));
      if (r.ok) BattleScene.startMap = (await r.json()) as MapDef;
    } catch { /* không có máy chủ dev thì dùng bản đồ có sẵn */ }
  }
  if (!BattleScene.startMap) BattleScene.startMap = lastStage(); // không ghi ?map thì mở màn chọn lần trước, lần đầu là màn 1 (D-134)
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    width: W,
    height: H,
    // Bản dev để nền trắng: chỗ nào lộ trắng là giao diện bị hở
    backgroundColor: import.meta.env.DEV ? '#ffffff' : '#1f2328',
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    // Tiết kiệm điện (I-643): game theo lượt không cần 60 khung mỗi giây; xin card đồ hoạ chế độ tiết kiệm
    fps: { target: FPS, limit: FPS },
    render: { powerPreference: 'low-power' },
    // Mở game là vào sảnh (D-191); ?map=<id> (công cụ vẽ bản đồ, bài thử) thì vào thẳng trận. Cảnh nào đứng đầu thì chạy trước.
    scene: id ? [BattleScene, LobbyScene] : [LobbyScene, BattleScene],
  });
  // Xoay máy, thanh địa chỉ co giãn, đổi cỡ cửa sổ: tính lại bố cục (skill game-ui-ux: "reapply on resize")
  let t = 0;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = window.setTimeout(() => {
      const h = fitHeight();
      if (Math.abs(h - H) < 4) return;
      setHeight(h);
      game.scale.setGameSize(W, h);
      const b = game.scene.getScene('battle') as BattleScene | null;
      if (b?.s) b.relayout();
      (game.scene.getScene('lobby') as LobbyScene | null)?.draw();
    }, 150);
  });
  if (import.meta.env.DEV) (window as unknown as { __game: Phaser.Game }).__game = game; // để kiểm tra khi chạy dev
}
start();
