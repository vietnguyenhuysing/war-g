// Runner cho Bot Antigravity: chạy qua toàn bộ danh sách màn chơi (Màn 1-10, cả Thường / Khó / Siêu khó),
// đo độ khó, mô phỏng tiến độ mở khoá sao, và ghi nhận các điểm bất thường của từng màn.
//
// Cách chạy (từ thư mục d:\GameMobile\game):
//   node ./node_modules/vite-node/vite-node.mjs ../bot_antigravity/run.ts
// Tuỳ chọn:
//   --games=20         số ván mỗi bản (mặc định 20; màn 7 tự giới hạn tối đa 10 ván nếu mặc định để chạy nhanh)
//   --stage=8          chỉ chạy màn số 8 (có thể truyền nhiều, ví dụ --stage=7,8,10)
//   --tier=kho         chỉ chạy một độ khó (thuong | kho | sieu-kho)

import fs from 'node:fs';
import path from 'node:path';
import { runAiTurn, seeded } from '../game/src/core/ai';
import { BUILDING, SPECIES } from '../game/src/core/data';
import { MapDef, levelOf } from '../game/src/core/mapdef';
import { STAGES, TIERS, TIER_NAME, Tier, hasTiers, isStandIn, newGame, stageTier, starsOf } from '../game/src/core/maps';
import { sp } from '../game/src/core/rules';
import { BotStats, emptyBotStats, runBotTurn } from './bot';

const TARGET: Record<Tier, { lo: number; hi: number; maxRounds: number }> = {
  thuong: { lo: 85, hi: 95, maxRounds: 20 },
  kho: { lo: 75, hi: 85, maxRounds: 25 },
  'sieu-kho': { lo: 40, hi: 60, maxRounds: 30 },
};

const args = process.argv.slice(2);
const hasGamesArg = args.some(a => a.startsWith('--games='));
const gamesArg = Number(args.find(a => a.startsWith('--games='))?.slice(8) ?? 6);
const stageArg = args.find(a => a.startsWith('--stage='))?.slice(8);
const tierArg = args.find(a => a.startsWith('--tier='))?.slice(7) as Tier | undefined;
const verbose = args.includes('--verbose');
const onlyStages = stageArg ? new Set(stageArg.split(',').map(Number)) : null;

interface StageReport {
  stage: number;
  tier: Tier;
  mapId: string;
  name: string;
  standIn: boolean;
  aiLevel: number;
  games: number;
  wins: number;
  losses: number;
  draws: number;
  winPct: number;
  losePct: number;
  drawPct: number;
  avgWinRounds: number | null;
  minWinRounds: number | null;
  maxWinRounds: number | null;
  avgLoseRounds: number | null;
  verdict: string;
  topReasons: [string, number][];
  topEnemyKills: [string, number][];
  avgPeakFood: number;
  fuelStarvedTurns: number;
  boardings: number;
  drops: number;
  blockedFactories: number;
  bossKillCount: number;
  avgBossHpOnLoss: number | null;
  avgSecPerGame: number;
  notes: string[];
}

function runMapBenchmark(base: MapDef, tier: Tier, games: number): StageReport {
  const m = stageTier(base, tier);
  const standIn = isStandIn(m);
  const stats = emptyBotStats();

  let wins = 0;
  let losses = 0;
  let draws = 0;
  let winRoundsSum = 0;
  let loseRoundsSum = 0;
  let minWin = Infinity;
  let maxWin = 0;
  let peakFoodSum = 0;
  let fuelStarvedTurns = 0;
  let bossKillCount = 0;
  let bossHpOnLossSum = 0;
  let bossLossSamples = 0;

  const reasons = new Map<string, number>();
  const enemyKills = new Map<string, number>();
  const t0 = Date.now();

  for (let g = 0; g < games; g++) {
    const s = newGame(m);
    const rng = seeded(77000 + (base.stage ?? 0) * 1000 + g);
    const gStats = emptyBotStats();
    const hasBoss = s.units.some(u => sp(u).boss);

    for (let step = 0; step < 260 && !s.winner; step++) {
      const ts = Date.now();
      if (s.side === 'trong-nha') {
        if (s.food['trong-nha'] >= 5000 && s.fuel['trong-nha'] < 20 && s.canBuild['trong-nha'].some(k => k === 'Xe tăng' || k === 'Trực thăng')) {
          fuelStarvedTurns++;
        }
        runBotTurn(s, rng, (st, r) => runAiTurn(st, r), gStats);
      } else {
        const beforeUnits = new Map(s.units.filter(u => u.side === 'trong-nha').map(u => [u.uid, sp(u).name]));
        const beforeEnemyCount = s.units.filter(u => u.side === 'ngoai-vuon').length;
        runAiTurn(s, rng);
        const afterUnits = new Set(s.units.filter(u => u.side === 'trong-nha').map(u => u.uid));
        for (const [uid] of beforeUnits) {
          if (!afterUnits.has(uid)) {
            const lastHit = [...s.log].reverse().find(l => l.includes('đánh'));
            if (lastHit) {
              const killer = lastHit.split(' đánh ')[0];
              enemyKills.set(killer, (enemyKills.get(killer) ?? 0) + 1);
            } else if (beforeEnemyCount > 0) {
              enemyKills.set('Địch khác', (enemyKills.get('Địch khác') ?? 0) + 1);
            }
          }
        }
      }
      if (verbose && g === 0) {
        const myN = s.units.filter(u => u.side === 'trong-nha').length;
        const enN = s.units.filter(u => u.side === 'ngoai-vuon').length;
        console.log(`  [v${s.round} ${s.side}] my=${myN} en=${enN} (${Date.now() - ts}ms)`);
      }
    }

    stats.boardings += gStats.boardings;
    stats.drops += gStats.drops;
    stats.blockedFactories += gStats.blockedFactories;
    stats.wastedGroundBuys += gStats.wastedGroundBuys;
    peakFoodSum += gStats.unspentPeakFood;

    if (hasBoss && !s.units.some(u => sp(u).boss)) bossKillCount++;

    if (s.winner === 'trong-nha') {
      wins++;
      winRoundsSum += s.round;
      minWin = Math.min(minWin, s.round);
      maxWin = Math.max(maxWin, s.round);
    } else if (s.winner === 'ngoai-vuon') {
      losses++;
      loseRoundsSum += s.round;
      const boss = s.units.find(u => sp(u).boss);
      if (boss) {
        bossHpOnLossSum += boss.hp;
        bossLossSamples++;
      }
    } else {
      draws++;
      const boss = s.units.find(u => sp(u).boss);
      if (boss) {
        bossHpOnLossSum += boss.hp;
        bossLossSamples++;
      }
    }

    const lastLog = s.log[s.log.length - 1] ?? 'Hết bước mô phỏng';
    const tag = `${s.winner === 'trong-nha' ? 'Thắng' : s.winner === 'ngoai-vuon' ? 'Thua' : 'Hoà'}: ${lastLog}`;
    reasons.set(tag, (reasons.get(tag) ?? 0) + 1);
  }

  const winPct = Math.round((wins / games) * 100);
  const losePct = Math.round((losses / games) * 100);
  const drawPct = Math.round((draws / games) * 100);
  const avgWinRounds = wins ? Number((winRoundsSum / wins).toFixed(1)) : null;
  const avgLoseRounds = losses ? Number((loseRoundsSum / losses).toFixed(1)) : null;

  // Đánh giá mục tiêu
  const issues: string[] = [];
  if ((base.stage ?? 0) === 1) {
    if (winPct < 100) issues.push('màn hướng dẫn vẫn thua');
  } else {
    const T = TARGET[tier];
    if (winPct > T.hi) issues.push('dễ quá');
    else if (winPct < T.lo) issues.push('khó quá');
    if (drawPct > 10) issues.push('hoà nhiều');
    if (avgWinRounds !== null && avgWinRounds > T.maxRounds) issues.push('dài quá');
  }
  const verdict = issues.length ? `✗ ${issues.join(', ')}` : '✓ đạt';

  const notes: string[] = [];
  if (standIn) notes.push('Chưa có bản đồ riêng (đang dùng tạm bản đồ Thường + tăng mức máy)');
  if (stats.boardings > 0 || stats.drops > 0) notes.push(`Chở quân Bồ câu: ${stats.boardings} lần lên, ${stats.drops} lần thả`);
  if (stats.blockedFactories >= games * 0.5) notes.push(`Quân mình hay đứng chắn nhà gọi quân (${stats.blockedFactories} lượt)`);
  if (fuelStarvedTurns >= games) notes.push(`Thiếu xăng khi dư tiền (>=5000 lương thực, <20 xăng): ${fuelStarvedTurns} lượt`);
  if (peakFoodSum / games > 12000) notes.push(`Dư nhiều lương thực cuối/giữa trận (đỉnh TB ${Math.round(peakFoodSum / games)})`);
  if (m.stage === 10) notes.push(`Hạ được Trùm: ${bossKillCount}/${games} ván${bossLossSamples ? `; khi thua/hoà Trùm còn TB ${Math.round(bossHpOnLossSum / bossLossSamples)}/750 máu` : ''}`);
  if (m.stage === 8 && m.variant === 'sieu-kho' && !m.canBuild['trong-nha'].includes('Máy bay vận chuyển')) {
    notes.push('Màn 8 Siêu khó chỉ có 1 Bồ câu đầu trận và không gọi thêm được');
  }
  if ((m.stage === 2 || m.stage === 3) && winPct === 100) {
    notes.push('Màn làm quen thắng 100% (chấp nhận được nếu đúng mục tiêu làm quen)');
  }

  return {
    stage: base.stage ?? 0,
    tier,
    mapId: m.id,
    name: m.name,
    standIn,
    aiLevel: levelOf(m),
    games,
    wins,
    losses,
    draws,
    winPct,
    losePct,
    drawPct,
    avgWinRounds,
    minWinRounds: wins ? minWin : null,
    maxWinRounds: wins ? maxWin : null,
    avgLoseRounds,
    verdict,
    topReasons: [...reasons.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3),
    topEnemyKills: [...enemyKills.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3),
    avgPeakFood: Math.round(peakFoodSum / games),
    fuelStarvedTurns,
    boardings: stats.boardings,
    drops: stats.drops,
    blockedFactories: stats.blockedFactories,
    bossKillCount,
    avgBossHpOnLoss: bossLossSamples ? Math.round(bossHpOnLossSum / bossLossSamples) : null,
    avgSecPerGame: Number(((Date.now() - t0) / 1000 / games).toFixed(2)),
    notes,
  };
}

function main() {
  const reports: StageReport[] = [];
  const wonIds = new Set<string>();

  console.log('=== BOT ANTIGRAVITY: KIỂM TRA DANH SÁCH MÀN CHƠI VÙNG 1 ===\n');

  for (const base of STAGES) {
    const n = base.stage ?? 0;
    if (onlyStages && !onlyStages.has(n)) continue;

    for (const tier of TIERS) {
      if (tier !== 'thuong' && !hasTiers(base)) continue;
      if (tierArg && tier !== tierArg) continue;

      // Màn 7 (lookahead) và Màn 8 (dễ kéo dài 99 vòng): mặc định chạy gọn hơn nếu không truyền --games=
      const gCount = !hasGamesArg && (n === 7 || n === 8) ? 3 : gamesArg;
      const rep = runMapBenchmark(base, tier, gCount);
      reports.push(rep);
      if (rep.wins > 0) wonIds.add(rep.mapId);

      const roundInfo = rep.avgWinRounds !== null ? `${rep.avgWinRounds}v (${rep.minWinRounds}-${rep.maxWinRounds})` : '-';
      console.log(
        `Màn ${rep.stage.toString().padStart(2)} ${TIER_NAME[rep.tier].padEnd(8)} | AI lv${rep.aiLevel}${rep.standIn ? '*' : ' '} | ` +
          `Thắng ${String(rep.winPct).padStart(3)}% | Thua ${String(rep.losePct).padStart(3)}% | Hoà ${String(rep.drawPct).padStart(3)}% | ` +
          `Vòng thắng ${roundInfo.padEnd(13)} | ${rep.verdict}`,
      );
      for (const note of rep.notes) console.log(`    ↳ ${note}`);
    }
  }

  // Kiểm tra tiến độ mở khoá từ 1 -> 10
  let totalStars = 0;
  for (const base of STAGES) {
    totalStars += starsOf(base, wonIds);
  }

  // Xuất báo cáo Markdown vào bot_antigravity/report.md
  const lines: string[] = [
    '# Báo cáo kiểm tra độ khó — Bot Antigravity',
    '',
    `- Thời điểm chạy: ${new Date().toISOString().slice(0, 19).replace('T', ' ')}`,
    `- Tổng số bản đã chạy: ${reports.length} bản (${reports.filter(r => r.verdict.startsWith('✓')).length}/${reports.length} đạt mục tiêu cân bằng)`,
    `- Số sao mở khoá được nếu bot chạy chiến dịch 1→10: **${totalStars}/30 ⭐**`,
    '',
    '## 1. Bảng tổng hợp kết quả',
    '',
    '| Màn | Tên màn | Bản | Bản đồ | Mức AI | Số ván | Thắng | Thua | Hoà | Vòng thắng TB | Đạt |',
    '|---|---|---|---|---|---|---|---|---|---|---|',
  ];

  for (const r of reports) {
    const mapCol = r.tier === 'thuong' ? 'Thường' : r.standIn ? 'Tạm dùng Thường' : 'Riêng';
    const roundCol = r.avgWinRounds !== null ? `${r.avgWinRounds} (${r.minWinRounds}–${r.maxWinRounds})` : '-';
    lines.push(
      `| ${r.stage} | ${r.name} | ${TIER_NAME[r.tier]} | ${mapCol} | ${r.aiLevel} | ${r.games} | ${r.winPct}% | ${r.losePct}% | ${r.drawPct}% | ${roundCol} | ${r.verdict} |`,
    );
  }

  lines.push('', '## 2. Chi tiết từng màn & phát hiện bất thường', '');
  for (const r of reports) {
    lines.push(`### Màn ${r.stage} — ${r.name} (${TIER_NAME[r.tier]})`);
    lines.push(`- Kết quả: **Thắng ${r.winPct}%** (${r.wins}/${r.games}), Thua ${r.losePct}%, Hoà ${r.drawPct}% | Vòng thắng TB: ${r.avgWinRounds ?? '-'}${r.avgLoseRounds ? ` | Vòng thua TB: ${r.avgLoseRounds}` : ''}`);
    lines.push(`- Đỉnh lương thực TB trong trận: ${r.avgPeakFood} | Thiếu xăng khi dư tiền: ${r.fuelStarvedTurns} lượt`);
    if (r.topReasons.length) {
      lines.push(`- Lý do kết thúc chính: ${r.topReasons.map(([k, v]) => `${k} (${v}/${r.games})`).join(' ; ')}`);
    }
    if (r.topEnemyKills.length) {
      lines.push(`- Quân địch hạ nhiều quân mình nhất: ${r.topEnemyKills.map(([k, v]) => `${k} (${v})`).join(', ')}`);
    }
    for (const note of r.notes) lines.push(`- **Lưu ý:** ${note}`);
    lines.push('');
  }

  const outPath = path.resolve(__dirname, 'report.md');
  fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
  console.log(`\nĐã ghi báo cáo chi tiết tại: ${outPath}`);
  console.log(`Tổng sao mở khoá được: ${totalStars}/30`);
}

main();
