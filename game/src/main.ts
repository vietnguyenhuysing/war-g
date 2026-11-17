import Phaser from 'phaser';
import { BattleScene, H, W } from './scene/BattleScene';
import { MapDef } from './core/mapdef';

// ?map=<id> thì chơi bản đồ vẽ bằng công cụ (game/maps/<id>.json, D-114); không có thì dùng màn 4 vùng 1
async function start() {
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
