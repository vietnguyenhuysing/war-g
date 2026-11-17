import Phaser from 'phaser';
import { BattleScene, H, W, setHeight } from './scene/BattleScene';
import { MapDef } from './core/mapdef';

// ?map=<id> thì chơi bản đồ vẽ bằng công cụ (game/maps/<id>.json, D-114); không có thì dùng màn 4 vùng 1
async function start() {
  // Chiều cao game theo tỷ lệ màn hình máy (bề rộng cố định 720), để không bỏ trống hai dải trên dưới (I-625)
  const el = document.getElementById('game')!;
  setHeight(Math.round(Math.min(1800, Math.max(1200, (W * el.clientHeight) / Math.max(1, el.clientWidth)))));
  const id = new URLSearchParams(location.search).get('map');
  if (id) {
    try {
      const r = await fetch('/api/maps/' + encodeURIComponent(id));
      if (r.ok) BattleScene.startMap = (await r.json()) as MapDef;
    } catch { /* không có máy chủ dev thì dùng bản đồ có sẵn */ }
  }
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    width: W,
    height: H,
    backgroundColor: '#1f2328',
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    scene: [BattleScene],
  });
  if (import.meta.env.DEV) (window as unknown as { __game: Phaser.Game }).__game = game; // để kiểm tra khi chạy dev
}
start();
