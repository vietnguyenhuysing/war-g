// Bot tự chơi phe Trong nhà (logic riêng, độc lập với game/src/core/ai.ts).
// Chỉ gọi các hàm luật hợp lệ trong game/src/core/rules.ts để kiểm tra độ khó thực tế và phát hiện điểm bất thường ở mỗi màn.

import { BUILDING, KieuDi, RULES, SPECIES, Species, TERRAIN } from '../game/src/core/data';
import {
  Building,
  Rng,
  State,
  Unit,
  attack,
  buildable,
  buildingAt,
  buy,
  canBoard,
  canHit,
  canSee,
  capture,
  clone,
  counterPct,
  dropCargo,
  dropTiles,
  endTurn,
  forecast,
  inside,
  key,
  maxHp,
  moveUnit,
  passCost,
  rawDamage,
  reachable,
  sightOf,
  soCon,
  sp,
  threatOf,
  unitAt,
  wait,
} from '../game/src/core/rules';

const DIRS: [number, number][] = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

const ME = 'trong-nha' as const;
const ENEMY = 'ngoai-vuon' as const;

const dist = (ax: number, ay: number, bx: number, by: number) => Math.abs(ax - bx) + Math.abs(ay - by);
const unitVal = (S: Species) => S.gia + S.xang * 50;
const hpFrac = (u: Unit) => u.hp / maxHp(sp(u));
const bldgVal = (b: Building) => 2800 + BUILDING[b.kind].food * 1.5 + BUILDING[b.kind].fuel * 100;

export interface BotStats {
  boardings: number;
  drops: number;
  blockedFactories: number;
  wastedGroundBuys: number;
  unspentPeakFood: number;
  puzzleRollouts: number;
}

export function emptyBotStats(): BotStats {
  return {
    boardings: 0,
    drops: 0,
    blockedFactories: 0,
    wastedGroundBuys: 0,
    unspentPeakFood: 0,
    puzzleRollouts: 0,
  };
}

/** Tạo bảng khoảng cách bước đi từ mọi ô tới tập mục tiêu (dùng Dijkstra/bucket theo passCost). */
function distanceField(s: State, kieu: KieuDi, goals: { x: number; y: number }[]): Map<string, number> {
  const d0 = new Map<string, number>();
  if (!goals.length) return d0;
  const gKeys = new Set(goals.map(g => key(g.x, g.y)));
  const buckets: [number, number][][] = [[]];
  for (const g of goals) {
    d0.set(key(g.x, g.y), 0);
    buckets[0].push([g.x, g.y]);
  }
  for (let d = 0; d < buckets.length; d++) {
    for (const [x, y] of buckets[d] ?? []) {
      if (d0.get(key(x, y)) !== d) continue;
      const c = passCost(s, kieu, x, y) ?? (gKeys.has(key(x, y)) ? 1 : null);
      if (c === null) continue;
      for (const [dx, dy] of DIRS) {
        const nx = x + dx,
          ny = y + dy;
        if (!inside(s, nx, ny)) continue;
        const nd = d + c;
        if (nd < (d0.get(key(nx, ny)) ?? Infinity)) {
          d0.set(key(nx, ny), nd);
          (buckets[nd] ??= []).push([nx, ny]);
        }
      }
    }
  }
  return d0;
}

function visibleEnemies(s: State): Unit[] {
  const sight = sightOf(s, ME);
  return s.units.filter(u => u.side === ENEMY && canSee(s, ME, u, sight));
}

function isDefenseMap(s: State): boolean {
  return Boolean(s.rules?.surviveRounds || s.rules?.holdAt || s.rules?.loseIfLostLon);
}

function isPuzzleMap(s: State): boolean {
  return s.turnLimit <= 15 && s.canBuild[ME].length === 0;
}

function isBossMap(s: State): boolean {
  return Boolean(s.rules?.winAt || s.units.some(u => sp(u).boss));
}

function keyDefenseBuildings(s: State): Building[] {
  if (s.rules?.holdAt) {
    const b = buildingAt(s, s.rules.holdAt.x, s.rules.holdAt.y);
    return b ? [b] : [];
  }
  if (s.rules?.loseIfLostLon) {
    return s.buildings.filter(b => b.kind === 'lon' && b.owner === ME);
  }
  return [];
}

/** Kiểm tra một kiểu đi từ nhà máy b có đi tới được bất kỳ nhà chưa chiếm hoặc địch nào không. */
function hasLandPathToAction(s: State, kieu: KieuDi, from: { x: number; y: number }, enemies: Unit[]): boolean {
  const targets = [
    ...s.buildings.filter(b => b.owner !== ME),
    ...enemies.filter(e => sp(e).kieuDi !== 'Bay'),
  ];
  if (!targets.length) return false;
  const fld = distanceField(s, kieu, targets);
  return fld.has(key(from.x, from.y));
}

/** Có sông/nước chia cắt làm cho nhà máy phe mình không đi bộ đường ngắn tới một số nhà chưa chiếm không. */
function hasWaterBarrier(s: State): boolean {
  const myBases = s.buildings.filter(b => b.owner === ME && BUILDING[b.kind].build);
  const targets = s.buildings.filter(b => b.owner !== ME);
  if (!myBases.length || !targets.length) return false;
  for (const t of targets) {
    const fld = distanceField(s, 'Bánh', [t]);
    if (myBases.some(b => !fld.has(key(b.x, b.y)))) return true;
  }
  return false;
}

interface ThreatInfo {
  map: Map<number, Set<string>>;
  damageAt(x: number, y: number, target: Unit, hpAfter: number): number;
}

function buildThreatInfo(s: State, enemies: Unit[]): ThreatInfo {
  const map = new Map<number, Set<string>>();
  for (const e of enemies) map.set(e.uid, threatOf(s, e));
  return {
    map,
    damageAt(x: number, y: number, target: Unit, hpAfter: number) {
      const k = key(x, y);
      let sum = 0;
      const ox = target.x,
        oy = target.y;
      target.x = x;
      target.y = y;
      try {
        for (const e of enemies) {
          if (!map.get(e.uid)!.has(k) || !canHit(e, target)) continue;
          sum += rawDamage(s, e, target);
        }
      } finally {
        target.x = ox;
        target.y = oy;
      }
      return Math.min(hpAfter, sum);
    },
  };
}

function isWinningBuilding(s: State, b: Building): boolean {
  if (s.rules?.winAt && s.rules.winAt.x === b.x && s.rules.winAt.y === b.y) return true;
  return s.buildings.every(x => x === b || x.owner === ME);
}

/** Nước đi tức thời: chiếm ngay nếu thắng trận trong lượt này. */
function tryImmediateWinningCapture(s: State): boolean {
  for (const u of s.units) {
    if (u.side !== ME || u.done || u.fresh || !sp(u).chiemNha) continue;
    const reach = reachable(s, u);
    for (const k of reach.keys()) {
      const [x, y] = k.split(',').map(Number);
      const occ = unitAt(s, x, y);
      if (occ && occ !== u) continue;
      const b = buildingAt(s, x, y);
      if (!b || b.owner === ME) continue;
      if (b.hp <= soCon(u) && isWinningBuilding(s, b)) {
        moveUnit(s, u, x, y);
        return capture(s, u);
      }
    }
  }
  return false;
}

/** Thử dùng Bồ câu chở quân mặt đất (Kiến, Chó, Mèo — D-218) qua nước hoặc tới nhà/mặt trận ở xa. */
function tryFerryActions(s: State, enemies: Unit[], threat: ThreatInfo, stats: BotStats): boolean {
  const flyers = s.units.filter(u => u.side === ME && !u.done && !u.fresh && sp(u).cho);
  if (!flyers.length) return false;
  const targets = s.buildings.filter(b => b.owner !== ME);
  if (!targets.length) return false;
  const waterMap = hasWaterBarrier(s);

  // 1. Bồ câu đang chở quân: thả hết các đơn vị hợp lệ (D-218: nếu đã thả 1 con thì không bay nữa, thả tiếp tại chỗ)
  for (const t of flyers) {
    if (!t.cargo?.length) continue;
    // Nếu đang ở bờ xuất phát và vẫn còn chỗ trống (chưa thả), cho quân mặt đất đứng sát lên thêm trước khi cất cánh
    if (!t.tha) {
      const groundReady = s.units.filter(u => u.side === ME && !u.done && !u.fresh && canBoard(u, t));
      let boardMore: Unit | null = null;
      for (const u of groundReady) {
        const bHere = buildingAt(s, u.x, u.y);
        if (bHere && bHere.owner !== ME && sp(u).chiemNha) continue;
        if (!reachable(s, u).has(key(t.x, t.y))) continue;
        const walkFld = distanceField(s, sp(u).kieuDi, targets);
        const dWalk = walkFld.get(key(u.x, u.y)) ?? Infinity;
        if (dWalk <= 8) continue;
        boardMore = u;
        break;
      }
      if (boardMore && moveUnit(s, boardMore, t.x, t.y)) {
        stats.boardings++;
        return true;
      }
    }

    const openTargets = targets.filter(b => {
      const occ = unitAt(s, b.x, b.y);
      return !occ || occ.side !== ME;
    });
    const goalList = openTargets.length ? openTargets : targets;

    // Nếu đã thả 1 con (t.tha === true): chỉ thả tiếp các con còn lại tại chỗ
    if (t.tha) {
      for (let i = 0; i < (t.cargo?.length ?? 0); i++) {
        const c = t.cargo![i];
        const tiles = dropTiles(s, t, i);
        if (!tiles.length) continue;
        tiles.sort((a, b) => Math.min(...goalList.map(g => dist(a.x, a.y, g.x, g.y))) - Math.min(...goalList.map(g => dist(b.x, b.y, g.x, g.y))));
        if (dropCargo(s, t, tiles[0].x, tiles[0].y, i)) {
          stats.drops++;
          return true;
        }
      }
      wait(s, t);
      return true;
    }

    const reach = reachable(s, t);
    const ox = t.x,
      oy = t.y;
    const firstCargo = t.cargo[0];
    let bestDrop: { tx: number; ty: number; dx: number; dy: number; idx: number; score: number } | null = null;
    let bestStage: { tx: number; ty: number; score: number } | null = null;

    try {
      for (const k of reach.keys()) {
        const [tx, ty] = k.split(',').map(Number);
        const occ = unitAt(s, tx, ty);
        if (occ && occ !== t) continue;
        t.x = tx;
        t.y = ty;
        const riskT = (threat.damageAt(tx, ty, t, t.hp) / maxHp(sp(t))) * unitVal(sp(t));
        const dGoal = Math.min(...goalList.map(g => dist(tx, ty, g.x, g.y)));
        const stageScore = 1500 - dGoal * 250 - riskT * 1.4;
        if (!bestStage || stageScore > bestStage.score) bestStage = { tx, ty, score: stageScore };

        for (let idx = 0; idx < t.cargo.length; idx++) {
          const c = t.cargo[idx];
          for (const p of dropTiles(s, t, idx)) {
            const bAtDrop = buildingAt(s, p.x, p.y);
            const nearGoal = Math.min(...goalList.map(g => dist(p.x, p.y, g.x, g.y)));
            const cargoRisk = (threat.damageAt(p.x, p.y, c, c.hp) / maxHp(sp(c))) * unitVal(sp(c));
            const onTargetBonus = bAtDrop && bAtDrop.owner !== ME && sp(c).chiemNha ? 3200 : 0;
            const terrainBonus = bAtDrop ? 200 : TERRAIN[s.terrain[p.y][p.x]].thu * 20;
            const lethalRisk = cargoRisk >= unitVal(sp(c)) * 0.9 ? 2500 : 0;
            const sc = 2400 + onTargetBonus + terrainBonus - nearGoal * 360 - riskT * 1.0 - cargoRisk * 0.9 - lethalRisk;
            if (!bestDrop || sc > bestDrop.score) bestDrop = { tx, ty, dx: p.x, dy: p.y, idx, score: sc };
          }
        }
      }
    } finally {
      t.x = ox;
      t.y = oy;
    }

    if (bestDrop && (!bestStage || bestDrop.score >= bestStage.score - 200)) {
      moveUnit(s, t, bestDrop.tx, bestDrop.ty);
      if (!t.done && dropCargo(s, t, bestDrop.dx, bestDrop.dy, bestDrop.idx)) {
        stats.drops++;
        return true;
      }
      wait(s, t);
      return true;
    }
    if (bestStage) {
      moveUnit(s, t, bestStage.tx, bestStage.ty);
      wait(s, t);
      return true;
    }
    void firstCargo;
  }

  // 2. Bồ câu rảnh: tìm quân mặt đất (Mèo, Chó, Kiến) cần qua sông hoặc đi xa để đón
  for (const t of flyers) {
    if (t.cargo?.length) continue;
    const groundReady = s.units.filter(u => u.side === ME && !u.done && !u.fresh && canBoard(u, t));
    let picked: { u: Unit; score: number } | null = null;
    for (const u of groundReady) {
      const bHere = buildingAt(s, u.x, u.y);
      if (bHere && bHere.owner !== ME && sp(u).chiemNha) continue;
      if (!reachable(s, u).has(key(t.x, t.y))) continue;
      const walkFld = distanceField(s, sp(u).kieuDi, targets);
      const dWalk = walkFld.get(key(u.x, u.y)) ?? Infinity;
      const dFly = Math.min(...targets.map(g => dist(t.x, t.y, g.x, g.y)));
      if (dWalk <= 8 && dWalk <= dFly + 2) continue;
      const unreachableBonus = dWalk === Infinity ? 5000 : 0; // Mèo/Chó kẹt bờ sông được ưu tiên chở qua!
      const sc = unreachableBonus + Math.min(dWalk, 30) * 100 - dist(u.x, u.y, t.x, t.y) * 30 + hpFrac(u) * 200;
      if (!picked || sc > picked.score) picked = { u, score: sc };
    }
    if (picked) {
      if (moveUnit(s, picked.u, t.x, t.y)) {
        stats.boardings++;
        return true;
      }
    }
    // Chưa có quân đứng sát để lên trong lượt này: bay tới sát quân mặt đất cần qua sông
    const candidateGround = s.units.filter(u => {
      if (u.side !== ME || !canBoard(u, t)) return false;
      const bHere = buildingAt(s, u.x, u.y);
      if (bHere && bHere.owner !== ME && sp(u).chiemNha) return false;
      const dWalk = distanceField(s, sp(u).kieuDi, targets).get(key(u.x, u.y)) ?? Infinity;
      return dWalk === Infinity || dWalk > 8;
    });
    if (candidateGround.length) {
      const reach = reachable(s, t);
      let bestMove: { x: number; y: number; sc: number } | null = null;
      for (const k of reach.keys()) {
        const [x, y] = k.split(',').map(Number);
        const occ = unitAt(s, x, y);
        if (occ && occ !== t) continue;
        const dInf = Math.min(...candidateGround.map(u => dist(x, y, u.x, u.y)));
        const risk = (threat.damageAt(x, y, t, t.hp) / maxHp(sp(t))) * unitVal(sp(t));
        const sc = -dInf * 200 - risk * 1.2;
        if (!bestMove || sc > bestMove.sc) bestMove = { x, y, sc };
      }
      if (bestMove && (bestMove.x !== t.x || bestMove.y !== t.y)) {
        moveUnit(s, t, bestMove.x, bestMove.y);
        wait(s, t);
        return true;
      }
    }
  }
  return false;
}

interface CandidateMove {
  u: Unit;
  x: number;
  y: number;
  act: 'wait' | 'capture' | 'attack';
  targetUid?: number;
  score: number;
}

/** Kiểm tra xem địch e có thể bị hạ gọn trong lượt này bởi các quân mình chưa đi không (focus fire). */
function teamDamageOn(
  s: State,
  e: Unit,
  excludeUid: number,
  reachCache: Map<number, Map<string, number>>,
): number {
  let sum = 0;
  for (const u of s.units) {
    if (u.side !== ME || u.done || u.fresh || u.uid === excludeUid || !canHit(u, e)) continue;
    let reach = reachCache.get(u.uid);
    if (!reach) {
      reach = reachable(s, u);
      reachCache.set(u.uid, reach);
    }
    const adjOpen = DIRS.some(([dx, dy]) => {
      const nx = e.x + dx,
        ny = e.y + dy;
      const o = unitAt(s, nx, ny);
      return reach!.has(key(nx, ny)) && (!o || o === u);
    });
    if (adjOpen) sum += rawDamage(s, u, e);
  }
  return sum;
}

function evaluateBestUnitAction(
  s: State,
  enemies: Unit[],
  threat: ThreatInfo,
): CandidateMove | null {
  const ready = s.units.filter(u => u.side === ME && !u.done && !u.fresh);
  if (!ready.length) return null;

  const reachCache = new Map<number, Map<string, number>>();
  for (const u of ready) reachCache.set(u.uid, reachable(s, u));
  const fieldCache = new Map<string, Map<string, number>>();
  const getField = (kieu: KieuDi, goals: { x: number; y: number }[]) => {
    if (!goals.length) return null;
    const fk = kieu + '|' + goals.map(g => key(g.x, g.y)).sort().join(';');
    let f = fieldCache.get(fk);
    if (!f) {
      f = distanceField(s, kieu, goals);
      fieldCache.set(fk, f);
    }
    return f;
  };

  const defense = isDefenseMap(s);
  const bossMode = isBossMap(s);
  const keys = keyDefenseBuildings(s);
  const unowned = s.buildings.filter(b => b.owner !== ME);
  const myOwned = s.buildings.filter(b => b.owner === ME);
  const myFactoriesTotal = myOwned.filter(b => BUILDING[b.kind].build).length;
  const hasFactory = myFactoriesTotal > 0;
  const myUnitsAll = s.units.filter(u => u.side === ME);
  const capturersCount = myUnitsAll.filter(u => sp(u).chiemNha).length;

  // Tìm danh sách địch đang đe doạ chiếm nhà mình (ưu tiên diệt cực cao)
  const urgentCapturers = new Set<number>();
  for (const e of enemies) {
    const b = buildingAt(s, e.x, e.y);
    if (b && b.owner === ME && sp(e).chiemNha) urgentCapturers.add(e.uid);
  }

  let best: CandidateMove | null = null;

  for (const u of ready) {
    const S = sp(u);
    if (S.cho && u.cargo?.length) continue; // Bồ câu đang chở quân được xử lý bởi tryFerryActions
    const reach = reachCache.get(u.uid)!;
    const ox = u.x,
      oy = u.y;
    const mh = maxHp(S);
    const uVal = unitVal(S);

    // Xác định mục tiêu hành quân dài hạn cho quân u
    let marchGoals: { x: number; y: number }[] = [];
    if (S.chiemNha) {
      // Nếu đang chiếm dở một nhà thì giữ mục tiêu đó
      const curCap = unowned.find(b => b.capBy === u.uid);
      if (curCap) marchGoals = [curCap];
      else if (bossMode && s.rules?.winAt) {
        // Màn trùm: ưu tiên nhà trung lập/gần trước để tăng kinh tế, sau đó winAt
        const neutralOrClose = unowned.filter(b => !(b.x === s.rules!.winAt!.x && b.y === s.rules!.winAt!.y));
        marchGoals = neutralOrClose.length ? neutralOrClose : [s.rules.winAt];
      } else if (defense && keys.length) {
        // Màn thủ: ưu tiên giành lại nhà gần holdAt hoặc tấn công địch đang chiếm
        marchGoals = unowned.length ? unowned : keys;
      } else {
        marchGoals = unowned;
      }
    } else if (S.cong > 0) {
      // Quân chiến đấu: chọn địch hợp khắc chế nhất hoặc địch đang đe doạ nhà mình
      let bestTarget: Unit | null = null;
      let bestTargetScore = -Infinity;
      for (const e of enemies) {
        if (!canHit(u, e)) continue;
        const cp = (counterPct(S, sp(e)) ?? 0) / 100;
        const backCp = (counterPct(sp(e), S) ?? 0) / 100;
        let sc = (cp * unitVal(sp(e)) - 0.55 * backCp * uVal) / (1 + 0.15 * dist(ox, oy, e.x, e.y));
        if (urgentCapturers.has(e.uid)) sc += 4000;
        if (defense && keys.length) {
          const dKey = Math.min(...keys.map(kb => dist(e.x, e.y, kb.x, kb.y)));
          if (dKey <= 5) sc += (6 - dKey) * 500;
        }
        if (sp(e).boss) sc += cp * 3500;
        if (sc > bestTargetScore) {
          bestTargetScore = sc;
          bestTarget = e;
        }
      }
      if (bestTarget) marchGoals = [{ x: bestTarget.x, y: bestTarget.y }];
      else if (defense && keys.length) marchGoals = keys;
      else if (unowned.length) marchGoals = unowned;
    }

    const fld = getField(S.kieuDi, marchGoals);
    const d0 = fld?.get(key(ox, oy));

    try {
      for (const k of reach.keys()) {
        const [tx, ty] = k.split(',').map(Number);
        const occ = unitAt(s, tx, ty);
        if (occ && occ !== u) continue;
        u.x = tx;
        u.y = ty;

        const bHere = buildingAt(s, tx, ty);
        let bestOpt: { act: 'wait' | 'capture' | 'attack'; targetUid?: number; net: number; back: number } = {
          act: 'wait',
          net: 0,
          back: 0,
        };

        // 1. Chiếm nhà
        if (bHere && S.chiemNha && bHere.owner !== ME) {
          const prog = Math.min(1, soCon(u) / BUILDING[bHere.kind].hp);
          let capGain = bldgVal(bHere) * (0.45 + 0.75 * prog);
          if (bHere.hp <= soCon(u)) {
            capGain = bldgVal(bHere) * 1.4;
            if (isWinningBuilding(s, bHere)) capGain += 500_000;
          }
          if (bHere.capBy === u.uid) capGain += bldgVal(bHere) * 0.45;
          if (bHere.owner === ENEMY) capGain *= 1.25;
          if (capGain > bestOpt.net) bestOpt = { act: 'capture', net: capGain, back: 0 };
        }

        // 2. Đánh địch
        for (const [dx, dy] of DIRS) {
          const e = unitAt(s, tx + dx, ty + dy);
          if (!e || e.side !== ENEMY || !canHit(u, e) || !enemies.includes(e)) continue;
          const f = forecast(s, u, e);
          const eVal = unitVal(sp(e));
          let gain = (f.dmg / maxHp(sp(e))) * eVal;
          if (f.kill) gain += 0.45 * eVal;
          else if (e.hp - f.dmg <= teamDamageOn(s, e, u.uid, reachCache)) {
            // Focus fire: đồng đội chưa đi có thể dứt điểm ngay trong lượt!
            gain += 0.3 * eVal;
          }
          if (urgentCapturers.has(e.uid)) {
            const eb = buildingAt(s, e.x, e.y)!;
            gain += bldgVal(eb) * 1.3 * (f.dmg / maxHp(sp(e))) + (f.kill ? bldgVal(eb) * 0.6 : 0);
          }
          if (sp(e).boss) {
            // Đánh trùm: trùm không tự hồi máu nên cấu rỉa hiệu quả (nhất là Vẹt nhỏ) rất có giá trị
            gain += f.dmg * 14;
          }
          if (defense && keys.length) {
            const dKey = Math.min(...keys.map(kb => dist(e.x, e.y, kb.x, kb.y)));
            if (dKey <= 3 && sp(e).chiemNha) gain += 1600;
          }
          const loss = (f.back / mh) * uVal * 1.05;
          const net = gain - loss;
          if (net > bestOpt.net) bestOpt = { act: 'attack', targetUid: e.uid, net, back: f.back };
        }

        const hpAfter = Math.max(1, u.hp - bestOpt.back);
        const riskDmg = threat.damageAt(tx, ty, u, hpAfter);
        // Nếu quân mình đông hơn địch hoặc trận đấu kéo dài, giảm bớt sợ rủi ro để chủ động phá thế giằng co
        const aggroScale = myUnitsAll.length >= enemies.length + 4 ? 0.45 : s.round >= 12 ? 0.65 : 1.0;
        const riskFactor = (bestOpt.act === 'capture' ? 0.55 : defense ? 0.65 : 0.75) * aggroScale;
        const riskCost = (riskDmg / mh) * uVal * riskFactor;

        let score = bestOpt.net - riskCost;

        // Thưởng tiến tới mục tiêu
        const dt = fld?.get(k);
        if (d0 !== undefined && dt !== undefined) score += (d0 - dt) * 165;

        // Thưởng địa hình che chắn khi đứng chờ/đánh (nhất là với địch tầm gần)
        if (S.nhanThuO) {
          const oThu = bHere ? BUILDING[bHere.kind].thu : TERRAIN[s.terrain[ty][tx]].thu;
          score += oThu * 6;
        }

        // Hồi máu trên nhà mình nếu máu thấp (< 65%)
        if (bHere && bHere.owner === ME && hpAfter < mh * 0.85) {
          const tenth = mh / 10;
          const healN = Math.min(BUILDING[bHere.kind].heal, Math.ceil((mh - hpAfter) / tenth - 1e-9));
          if (s.food[ME] >= healN * S.gia * 0.1) {
            score += ((healN * tenth) / mh) * uVal * 0.85;
          }
        }

        // Màn thủ: thưởng đứng quanh hoặc đứng chặn đường vào holdAt
        if (defense && keys.length) {
          const dKey = Math.min(...keys.map(kb => dist(tx, ty, kb.x, kb.y)));
          if (bHere && keys.includes(bHere) && enemies.some(e => sp(e).chiemNha)) {
            score += 900; // đứng che ngay trên nhà phải giữ để chuột không chiếm được!
          } else if (dKey <= 2) {
            score += (3 - dKey) * 180;
          }
        }

        // Không đứng ì trên nhà gọi quân của chính mình nếu không đánh/chiếm (trừ khi máu quá thấp cần hồi gấp)
        if (hasFactory && bHere && bHere.owner === ME && BUILDING[bHere.kind].build && bestOpt.act === 'wait') {
          const urgentHeal = hpAfter < mh * 0.4 && myFactoriesTotal > 1;
          if (s.food[ME] >= 1000 && !urgentHeal) score -= myFactoriesTotal === 1 ? 8000 : 4000;
        }
        // Quân không có khả năng chiếm nhà (Chó, Mèo, Vẹt nhỏ, Bồ câu): không đứng chắn trên nhà chưa chiếm của mình!
        if (!S.chiemNha && bHere && bHere.owner !== ME && bestOpt.act === 'wait') {
          score -= 8000;
        }

        // Không rời bỏ nhà đang chiếm dở nếu ở lại chiếm tiếp vẫn sống hoặc có lợi
        if (ox === tx && oy === ty && bestOpt.act === 'wait') score += 20;
        if (tx !== ox || ty !== oy) score -= 10;

        // Nếu đang là màn trùm và chỉ còn 1 kiến mà không còn nhà gọi quân, bảo vệ kiến
        if (S.chiemNha && capturersCount === 1 && !hasFactory && riskDmg >= hpAfter) {
          score -= 5000;
        }

        if (!best || score > best.score) {
          best = { u, x: tx, y: ty, act: bestOpt.act, targetUid: bestOpt.targetUid, score };
        }
      }
    } finally {
      u.x = ox;
      u.y = oy;
    }
  }

  return best;
}

/** Gọi quân thông minh theo kinh tế, khắc chế, địa hình và mục tiêu màn. */
function buyUnitsSmart(s: State, enemies: Unit[], stats: BotStats) {
  const factories = s.buildings.filter(b => b.owner === ME && BUILDING[b.kind].build && !unitAt(s, b.x, b.y));
  if (!factories.length) {
    // Kiểm tra xem có nhà gọi quân bị quân mình đứng chặn không
    const blocked = s.buildings.some(b => b.owner === ME && BUILDING[b.kind].build && unitAt(s, b.x, b.y)?.side === ME);
    if (blocked && s.food[ME] >= 3000) stats.blockedFactories++;
    return;
  }

  const waterMap = hasWaterBarrier(s);
  const bossMode = isBossMap(s);
  const defense = isDefenseMap(s);
  const myUnits = s.units.filter(u => u.side === ME);
  let curTotal = myUnits.length;
  let curCap = myUnits.filter(u => sp(u).chiemNha).length;
  const myFerries = myUnits.filter(u => sp(u).cho).length;
  const unowned = s.buildings.filter(b => b.owner !== ME).length;

  // Nếu địch không còn quân trên bản đồ và mình đã có ít nhất 2 bộ binh thì không cần mua thêm quân làm kẹt đường
  if (enemies.length === 0 && curCap >= 2) return;
  const capLimit = Math.max(18, enemies.length + 10);
  if (curTotal >= capLimit && curCap >= 1) return;

  for (const b of factories) {
    if (unitAt(s, b.x, b.y)) continue;
    if (curTotal >= capLimit && curCap >= 1) break;
    const options = buildable(s, b).filter(S => s.food[ME] >= S.gia && s.fuel[ME] >= S.xang);
    if (!options.length) continue;

    // Nếu đã vượt trần quân và chỉ thiếu Kiến, chỉ xét mua Kiến
    const filteredOptions = curTotal >= capLimit ? options.filter(S => S.chiemNha) : options;
    if (!filteredOptions.length) continue;

    // Đếm các lựa chọn có thể mua cả khi để dành tiền (nếu đang có >= 3000 lương thực)
    const allBuildable = buildable(s, b);
    const hasExpensiveCounter = allBuildable.some(S => S.gia > s.food[ME] && S.gia <= s.food[ME] + 3000 && s.fuel[ME] >= S.xang);

    let bestPick: { S: Species; score: number } | null = null;
    for (const S of filteredOptions) {
      // Kiểm tra xem quân mặt đất bánh/xích mua ở nhà này có đường đi sang chỗ đánh/chiếm không (hoặc có Bồ câu chở được qua sông, D-218)
      const landOk = S.kieuDi === 'Bay' || S.kieuDi === 'Chân' || hasLandPathToAction(s, S.kieuDi, b, enemies) || (waterMap && myFerries > 0);
      if (!landOk) {
        // Nếu không đi qua được sông tới địch/nhà và chưa có Bồ câu, chỉ mua Chó nếu đang có Chim sẻ địch gần đó
        const nearFlyEnemy = enemies.some(e => sp(e).kieuDi === 'Bay' && dist(b.x, b.y, e.x, e.y) <= 7);
        if (!nearFlyEnemy) continue;
      }

      let fit = 0;
      if (enemies.length) {
        let wsum = 0;
        for (const e of enemies) {
          const w = unitVal(sp(e)) * hpFrac(e) * (sp(e).boss ? 1.8 : 1);
          const cp = counterPct(S, sp(e)) ?? 0;
          const back = counterPct(sp(e), S) ?? 0;
          fit += w * ((cp - 0.65 * back) / 100);
          wsum += w;
        }
        if (wsum > 0) fit /= wsum;
      }

      let roleBonus = 0;
      if (S.chiemNha) {
        // Cần ít nhất 1-2 bộ binh, hoặc nhiều hơn nếu chỉ có bộ binh / thừa nhiều lương thực
        if (curCap === 0) roleBonus += 2.2;
        else if (curCap < Math.min(3, unowned)) roleBonus += 0.7;
        else if (allBuildable.length === 1 || s.food[ME] >= 8000) roleBonus += 0.4;
        else roleBonus -= 0.15;
      }
      if (S.cho) {
        // Bồ câu chỉ mua nếu màn có sông chắn và mình chưa có Bồ câu (và đã có ít nhất 1 Kiến)
        if (waterMap && myFerries === 0 && curCap >= 1) roleBonus += 1.4;
        else roleBonus -= 3.0;
      }
      if (bossMode && S.kind === 'Trực thăng') roleBonus += 0.9; // Vẹt nhỏ khắc chế trùm + gấu mèo
      if (bossMode && S.kind === 'Xe tăng') roleBonus += 0.5;
      if (defense && S.kind === 'Xe jeep') roleBonus += 0.5; // Chó bắn chim sẻ ở màn thủ

      const strengthBonus = (unitVal(S) / 8000) * 0.45;
      const frontDist = enemies.length ? Math.min(...enemies.map(e => dist(b.x, b.y, e.x, e.y))) : 5;
      const sc = fit + roleBonus + strengthBonus - frontDist * 0.015;
      if (!bestPick || sc > bestPick.score) bestPick = { S, score: sc };
    }

    // Nếu lựa chọn tốt nhất hiện tại chỉ là Kiến trong khi mình đã có >= 2 Kiến và đang sắp đủ tiền mua Mèo/Vẹt nhỏ, hãy để dành tiền!
    if (bestPick) {
      const saveForBetter =
        bestPick.S.chiemNha &&
        curCap >= 2 &&
        allBuildable.length > 1 &&
        hasExpensiveCounter &&
        s.food[ME] >= 2500 &&
        enemies.some(e => sp(e).kind === 'Xe tăng' || sp(e).kind === 'Xe jeep');
      if (!saveForBetter && bestPick.score > 0.05) {
        const bought = buy(s, b, bestPick.S.id);
        if (bought) {
          curTotal++;
          if (bestPick.S.chiemNha) curCap++;
          if ((bestPick.S.kieuDi === 'Bánh' || bestPick.S.kieuDi === 'Xích') && !hasLandPathToAction(s, bestPick.S.kieuDi, b, enemies)) {
            stats.wastedGroundBuys++;
          }
        }
      }
    }
  }
}

// =========================================================================
// Bộ giải câu đố cho màn giới hạn lượt (Màn 7 - Đêm mất điện)
// =========================================================================

function puzzleScoreState(s: State): number {
  if (s.winner === ME) return 1_000_000 - s.round * 1000;
  if (s.winner === ENEMY || s.winner === 'hoa') return -1_000_000;
  const unowned = s.buildings.filter(b => b.owner !== ME);
  const owned = s.buildings.length - unowned.length;
  const kien = s.units.filter(u => u.side === ME && sp(u).chiemNha);
  const enemyUnits = s.units.filter(u => u.side === ENEMY);

  // Màn 7 thắng bằng chiếm hết 3 nhà HOẶC hạ hết quân địch (D-208)
  let sc = owned * 4500 - enemyUnits.length * 4200;
  for (const b of unowned) {
    sc += (BUILDING[b.kind].hp - b.hp) * 140;
  }
  const fld = distanceField(s, 'Chân', unowned);
  for (const k of kien) {
    const d = fld.get(key(k.x, k.y)) ?? 30;
    sc -= d * 180;
    sc += hpFrac(k) * 700;
  }
  for (const u of s.units) {
    if (u.side === ME && !sp(u).chiemNha) sc += hpFrac(u) * 1600;
    if (u.side === ENEMY) sc -= hpFrac(u) * 1500;
  }
  return sc;
}

interface RecordedAction {
  uid: number;
  x: number;
  y: number;
  act: 'wait' | 'capture' | 'attack';
  targetUid?: number;
}

function playPuzzleTurnGreedy(s: State, rng: Rng, noise: number, stats: BotStats): RecordedAction[] {
  const recorded: RecordedAction[] = [];
  for (let step = 0; step < 30 && !s.winner && s.side === ME; step++) {
    // Kiểm tra chiếm thắng ngay
    let quickWin = false;
    for (const u of s.units) {
      if (u.side !== ME || u.done || u.fresh || !sp(u).chiemNha) continue;
      for (const k of reachable(s, u).keys()) {
        const [x, y] = k.split(',').map(Number);
        const occ = unitAt(s, x, y);
        if (occ && occ !== u) continue;
        const b = buildingAt(s, x, y);
        if (b && b.owner !== ME && b.hp <= soCon(u) && isWinningBuilding(s, b)) {
          moveUnit(s, u, x, y);
          capture(s, u);
          recorded.push({ uid: u.uid, x, y, act: 'capture' });
          quickWin = true;
          break;
        }
      }
      if (quickWin) break;
    }
    if (quickWin) continue;

    const enemies = visibleEnemies(s);
    const threat = buildThreatInfo(s, enemies);
    const ready = s.units.filter(u => u.side === ME && !u.done && !u.fresh);
    if (!ready.length) break;

    const unowned = s.buildings.filter(b => b.owner !== ME);
    const fldInf = distanceField(s, 'Chân', unowned);
    const kienList = s.units.filter(u => u.side === ME && sp(u).chiemNha);
    let best: CandidateMove | null = null;

    for (const u of ready) {
      const S = sp(u);
      const reach = reachable(s, u);
      const ox = u.x,
        oy = u.y;
      try {
        for (const k of reach.keys()) {
          const [tx, ty] = k.split(',').map(Number);
          const occ = unitAt(s, tx, ty);
          if (occ && occ !== u) continue;
          u.x = tx;
          u.y = ty;
          const bHere = buildingAt(s, tx, ty);
          let bestOpt: { act: 'wait' | 'capture' | 'attack'; targetUid?: number; net: number; back: number } = {
            act: 'wait',
            net: 0,
            back: 0,
          };
          if (bHere && S.chiemNha && bHere.owner !== ME) {
            const g = bHere.hp <= soCon(u) ? 9000 : 4200 + (bHere.capBy === u.uid ? 1500 : 0);
            if (g > bestOpt.net) bestOpt = { act: 'capture', net: g, back: 0 };
          }
          for (const [dx, dy] of DIRS) {
            const e = unitAt(s, tx + dx, ty + dy);
            if (!e || e.side !== ENEMY || !canHit(u, e) || !enemies.includes(e)) continue;
            const f = forecast(s, u, e);
            let g = (f.dmg / maxHp(sp(e))) * unitVal(sp(e)) + (f.kill ? 2800 : 0);
            if (buildingAt(s, e.x, e.y)?.owner !== ME && buildingAt(s, e.x, e.y)) g += 1800;
            if (kienList.some(ki => dist(ki.x, ki.y, e.x, e.y) <= sp(e).buoc + 1)) g += 900;
            const net = g - (f.back / maxHp(S)) * unitVal(S) * 0.9;
            if (net > bestOpt.net) bestOpt = { act: 'attack', targetUid: e.uid, net, back: f.back };
          }

          let sc = bestOpt.net;
          if (S.chiemNha) {
            const d0 = fldInf.get(key(ox, oy)) ?? 30;
            const d1 = fldInf.get(key(tx, ty)) ?? 30;
            // Khi có sương mù và quân trinh sát (Chó, Vẹt) chưa đi, tránh cho Kiến lao đầu vào sương mù trước
            const scoutsPending = s.fog && ready.some(o => o !== u && sp(o).nhin >= 4);
            sc += (d0 - d1) * (scoutsPending ? 50 : 380);
            const dmg = threat.damageAt(tx, ty, u, Math.max(1, u.hp - bestOpt.back));
            sc -= (dmg / maxHp(S)) * (kienList.length === 1 ? 4500 : 2400);
          } else {
            let dMin = Infinity;
            for (const e of enemies) {
              if (!canHit(u, e)) continue;
              const cp = counterPct(S, sp(e)) ?? 0;
              if (cp >= 70) dMin = Math.min(dMin, dist(tx, ty, e.x, e.y));
            }
            if (dMin < Infinity) sc -= dMin * 160;
            else if (unowned.length) {
              // Trong sương mù chưa thấy địch: quân chiến đấu (ưu tiên Chó/Vẹt tầm nhìn 4) chủ động tiến lên soi đường
              const dB = Math.min(...unowned.map(b => dist(tx, ty, b.x, b.y)));
              sc -= dB * (s.fog && S.nhin >= 4 ? 260 : 140);
            }
            const dmg = threat.damageAt(tx, ty, u, Math.max(1, u.hp - bestOpt.back));
            sc -= (dmg / maxHp(S)) * unitVal(S) * 0.5;
          }
          sc += rng() * noise;
          if (!best || sc > best.score) {
            best = { u, x: tx, y: ty, act: bestOpt.act, targetUid: bestOpt.targetUid, score: sc };
          }
        }
      } finally {
        u.x = ox;
        u.y = oy;
      }
    }

    if (!best) break;
    if (!moveUnit(s, best.u, best.x, best.y)) {
      wait(s, best.u);
      recorded.push({ uid: best.u.uid, x: best.u.x, y: best.u.y, act: 'wait' });
      continue;
    }
    if (best.u.done) {
      recorded.push({ uid: best.u.uid, x: best.u.x, y: best.u.y, act: 'wait' });
      continue;
    }
    if (best.act === 'capture') {
      if (!capture(s, best.u)) wait(s, best.u);
      recorded.push({ uid: best.u.uid, x: best.x, y: best.y, act: 'capture' });
    } else if (best.act === 'attack' && best.targetUid !== undefined) {
      const target = s.units.find(x => x.uid === best.targetUid);
      if (!target || !attack(s, best.u, target, rng)) wait(s, best.u);
      recorded.push({ uid: best.u.uid, x: best.x, y: best.y, act: 'attack', targetUid: best.targetUid });
    } else {
      wait(s, best.u);
      recorded.push({ uid: best.u.uid, x: best.x, y: best.y, act: 'wait' });
    }
  }
  stats.puzzleRollouts++;
  return recorded;
}

function replayActions(s: State, acts: RecordedAction[], rng: Rng) {
  for (const a of acts) {
    if (s.winner || s.side !== ME) break;
    const u = s.units.find(x => x.uid === a.uid);
    if (!u || u.done || u.fresh) continue;
    if (!moveUnit(s, u, a.x, a.y)) {
      wait(s, u);
      continue;
    }
    if (u.done) continue;
    if (a.act === 'capture') {
      if (!capture(s, u)) wait(s, u);
    } else if (a.act === 'attack' && a.targetUid !== undefined) {
      const target = s.units.find(x => x.uid === a.targetUid);
      if (!target || !attack(s, u, target, rng)) wait(s, u);
    } else {
      wait(s, u);
    }
  }
}

function playPuzzleTurnWithLookahead(
  s: State,
  realRng: Rng,
  enemyTurnFn: (st: State, r: Rng) => void,
  stats: BotStats,
) {
  const candidates = 12;
  const noises = [20, 120, 350, 800, 1400];
  let bestPlanScore = -Infinity;
  let bestActs: RecordedAction[] = [];

  for (let k = 0; k < candidates; k++) {
    const sim = clone(s);
    const simRng = makeRng(10000 + s.round * 100 + k);
    const acts = playPuzzleTurnGreedy(sim, simRng, noises[k % noises.length], stats);
    if (!sim.winner && sim.side === ME) endTurn(sim);

    const probe = clone(sim);
    for (let t = 0; t < 4 && !probe.winner; t++) {
      if (probe.side === ENEMY) enemyTurnFn(probe, simRng);
      else {
        playPuzzleTurnGreedy(probe, simRng, 20, stats);
        if (!probe.winner && probe.side === ME) endTurn(probe);
      }
    }
    const sc = puzzleScoreState(probe);
    if (sc > bestPlanScore) {
      bestPlanScore = sc;
      bestActs = acts;
    }
  }

  replayActions(s, bestActs, realRng);
}

function makeRng(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Chơi trọn một lượt của phe Trong nhà bằng logic của Bot Antigravity. */
export function runBotTurn(
  s: State,
  rng: Rng,
  enemyTurnFn: (st: State, r: Rng) => void,
  stats: BotStats,
) {
  if (s.winner || s.side !== ME) return;
  stats.unspentPeakFood = Math.max(stats.unspentPeakFood, s.food[ME]);

  if (isPuzzleMap(s)) {
    playPuzzleTurnWithLookahead(s, rng, enemyTurnFn, stats);
    if (!s.winner && s.side === ME) endTurn(s);
    return;
  }

  // 1. Điều khiển toàn bộ quân sẵn sàng theo vòng lặp chọn nước tốt nhất
  let cachedEnemies = visibleEnemies(s);
  let cachedThreat = buildThreatInfo(s, cachedEnemies);
  for (let step = 0; step < 160 && !s.winner && s.side === ME; step++) {
    if (tryImmediateWinningCapture(s)) continue;
    const enemies = visibleEnemies(s);
    if (enemies.length !== cachedEnemies.length) {
      cachedEnemies = enemies;
      cachedThreat = buildThreatInfo(s, enemies);
    }
    if (tryFerryActions(s, enemies, cachedThreat, stats)) continue;

    const move = evaluateBestUnitAction(s, enemies, cachedThreat);
    if (!move) break;
    if (!moveUnit(s, move.u, move.x, move.y)) {
      wait(s, move.u);
      continue;
    }
    if (move.u.done) continue;
    if (move.act === 'capture') {
      if (!capture(s, move.u)) wait(s, move.u);
    } else if (move.act === 'attack' && move.targetUid !== undefined) {
      const target = s.units.find(x => x.uid === move.targetUid);
      if (!target || !attack(s, move.u, target, rng)) wait(s, move.u);
    } else {
      wait(s, move.u);
    }
  }

  // 2. Gọi thêm quân thông minh sau khi giải phóng ô nhà máy
  if (!s.winner && s.side === ME) {
    const enemies = visibleEnemies(s);
    buyUnitsSmart(s, enemies, stats);
  }

  if (!s.winner && s.side === ME) endTurn(s);
}
