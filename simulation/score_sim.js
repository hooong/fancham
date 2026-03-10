// Fans' Championship — Score System Simulator
// v0.2: ±1 오차 35%, ±2 오차 10%, TOP5 퍼펙트 보너스 +10pts 적용

// ─── 점수 테이블 ───────────────────────────────────────────────
const EXACT_POINTS = [0, 25, 18, 15, 12, 10, 8, 6, 4, 2, 1,
                       0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5];
// index = position (1-based), index 0 unused

const DIFF1_RATE = 0.35;   // v0.2: 0.50 → 0.35
const DIFF2_RATE = 0.10;   // v0.2: 0.25 → 0.10
const FASTEST_LAP_BONUS = 5;
const PERFECT_TOP10_BONUS = 20;
const PERFECT_TOP5_BONUS = 10; // v0.2: 신규

// ─── 점수 계산 ─────────────────────────────────────────────────
function calcScore(prediction, actual, fastestLapPred, fastestLapActual) {
  let score = 0;
  const breakdown = [];

  for (let pos = 1; pos <= 20; pos++) {
    const predDriver = prediction[pos - 1];
    const actualPos = actual.indexOf(predDriver) + 1; // 1-based
    const diff = Math.abs(pos - actualPos);
    const basePoints = EXACT_POINTS[pos];

    let pts = 0;
    if (diff === 0) pts = basePoints;
    else if (diff === 1) pts = basePoints * DIFF1_RATE;
    else if (diff === 2) pts = basePoints * DIFF2_RATE;

    score += pts;
    breakdown.push({ pos, driver: predDriver, actualPos, diff, pts });
  }

  // TOP5 퍼펙트 보너스 (1~5위 모두 정확)
  const perfectTop5 = breakdown.slice(0, 5).every(b => b.diff === 0);
  if (perfectTop5) score += PERFECT_TOP5_BONUS;

  // 퍼펙트 보너스 (1~10위 모두 정확)
  const perfectTop10 = breakdown.slice(0, 10).every(b => b.diff === 0);
  if (perfectTop10) score += PERFECT_TOP10_BONUS;

  // 패스티스트 랩 보너스
  if (fastestLapPred === fastestLapActual) score += FASTEST_LAP_BONUS;

  return { score: Math.round(score * 100) / 100, breakdown, perfectTop5, perfectTop10,
           fastestLapHit: fastestLapPred === fastestLapActual };
}

// ─── 드라이버 목록 (2025 시즌 기준) ────────────────────────────
const DRIVERS = ['VER','NOR','LEC','PIA','SAI','HAM','RUS','ANT','ALO','STR',
                 'HUL','OCO','TSU','LAW','ALB','COL','GAS','BEA','BOT','ZHO'];

// ─── 시뮬레이션 헬퍼 ──────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 실제 결과 기준으로 예측을 "얼마나 잘했나"에 따라 생성
// accuracy: 0=완전랜덤, 1=완벽
function generatePrediction(actual, accuracy) {
  const result = [...actual];
  const swapCount = Math.round((1 - accuracy) * 10); // 얼마나 섞을지
  for (let i = 0; i < swapCount; i++) {
    const a = Math.floor(Math.random() * 20);
    const b = Math.floor(Math.random() * 20);
    [result[a], result[b]] = [result[b], result[a]];
  }
  return result;
}

// ─── 시나리오 1: 단일 GP 점수 범위 분포 ──────────────────────
function simulateSingleGP(trials = 10000) {
  const actual = [...DRIVERS]; // 기본 순서 = 실제 결과
  const fastestLapActual = DRIVERS[0]; // VER
  const scores = [];

  for (let i = 0; i < trials; i++) {
    const prediction = shuffle(DRIVERS);
    const fastestLapPred = DRIVERS[Math.floor(Math.random() * 5)]; // 상위 5명 중 랜덤
    const { score } = calcScore(prediction, actual, fastestLapPred, fastestLapActual);
    scores.push(score);
  }

  scores.sort((a, b) => a - b);
  const avg = scores.reduce((s, v) => s + v, 0) / trials;
  const min = scores[0];
  const max = scores[trials - 1];
  const p25 = scores[Math.floor(trials * 0.25)];
  const p50 = scores[Math.floor(trials * 0.50)];
  const p75 = scores[Math.floor(trials * 0.75)];
  const p90 = scores[Math.floor(trials * 0.90)];
  const p99 = scores[Math.floor(trials * 0.99)];

  return { avg, min, max, p25, p50, p75, p90, p99, trials };
}

// ─── 시나리오 2: 유저 유형별 GP당 기대 점수 ───────────────────
function simulateUserTypes(trialsPerType = 5000) {
  const actual = [...DRIVERS];
  const fastestLapActual = DRIVERS[0];

  // [유형, accuracy, fastestLapHitRate]
  const userTypes = [
    { name: '완벽한 예측자',    accuracy: 0.95, flRate: 0.8 },
    { name: '고수 팬',          accuracy: 0.75, flRate: 0.5 },
    { name: '일반 팬',          accuracy: 0.50, flRate: 0.3 },
    { name: '라이트 팬',        accuracy: 0.25, flRate: 0.2 },
    { name: '완전 랜덤',        accuracy: 0.00, flRate: 0.05 },
  ];

  const results = [];

  for (const type of userTypes) {
    const scores = [];
    for (let i = 0; i < trialsPerType; i++) {
      const prediction = generatePrediction(actual, type.accuracy);
      const flHit = Math.random() < type.flRate;
      const fastestLapPred = flHit ? fastestLapActual : DRIVERS[Math.floor(Math.random() * 20)];
      const { score } = calcScore(prediction, actual, fastestLapPred, fastestLapActual);
      scores.push(score);
    }
    scores.sort((a, b) => a - b);
    const avg = scores.reduce((s, v) => s + v, 0) / trialsPerType;
    results.push({
      name: type.name,
      avg: round2(avg),
      min: scores[0],
      p25: scores[Math.floor(trialsPerType * 0.25)],
      p50: scores[Math.floor(trialsPerType * 0.50)],
      p75: scores[Math.floor(trialsPerType * 0.75)],
      max: scores[trialsPerType - 1],
    });
  }

  return results;
}

// ─── 시나리오 3: 시즌(24 GP) 누적 점수 분포 ───────────────────
function simulateSeason(gps = 24, trialsPerUser = 2000) {
  const userTypes = [
    { name: '완벽한 예측자',    accuracy: 0.95, flRate: 0.8, dnsRate: 0.0 },
    { name: '고수 팬',          accuracy: 0.75, flRate: 0.5, dnsRate: 0.05 },
    { name: '일반 팬',          accuracy: 0.50, flRate: 0.3, dnsRate: 0.10 },
    { name: '라이트 팬',        accuracy: 0.25, flRate: 0.2, dnsRate: 0.20 },
    { name: '완전 랜덤',        accuracy: 0.00, flRate: 0.05, dnsRate: 0.30 },
  ];

  const results = [];

  for (const type of userTypes) {
    const seasonTotals = [];

    for (let t = 0; t < trialsPerUser; t++) {
      let total = 0;
      let dnsCount = 0;
      for (let gp = 0; gp < gps; gp++) {
        const actual = shuffle(DRIVERS);
        const fastestLapActual = actual[Math.floor(Math.random() * 5)];

        if (Math.random() < type.dnsRate) { dnsCount++; continue; } // DNS

        const prediction = generatePrediction(actual, type.accuracy);
        const flHit = Math.random() < type.flRate;
        const fastestLapPred = flHit ? fastestLapActual : actual[Math.floor(Math.random() * 20)];
        const { score } = calcScore(prediction, actual, fastestLapPred, fastestLapActual);
        total += score;
      }
      seasonTotals.push({ total: round2(total), dnsCount });
    }

    seasonTotals.sort((a, b) => a.total - b.total);
    const totals = seasonTotals.map(s => s.total);
    const avgDns = round2(seasonTotals.reduce((s, v) => s + v.dnsCount, 0) / trialsPerUser);

    results.push({
      name: type.name,
      avgTotal: round2(totals.reduce((s, v) => s + v, 0) / trialsPerUser),
      minTotal: totals[0],
      p25Total: totals[Math.floor(trialsPerUser * 0.25)],
      p50Total: totals[Math.floor(trialsPerUser * 0.50)],
      p75Total: totals[Math.floor(trialsPerUser * 0.75)],
      maxTotal: totals[trialsPerUser - 1],
      avgDns,
    });
  }

  return results;
}

// ─── 시나리오 4: 퍼펙트 보너스 발생 확률 ─────────────────────
function simulatePerfectBonusProbability(trials = 100000) {
  const actual = [...DRIVERS];
  let perfectCount = 0;

  const accuracyLevels = [0.95, 0.75, 0.50, 0.25];
  const results = [];

  for (const acc of accuracyLevels) {
    let countTop5 = 0, countTop10 = 0;
    for (let i = 0; i < trials; i++) {
      const pred = generatePrediction(actual, acc);
      const allTop5Exact  = pred.slice(0, 5).every((d, idx) => d === actual[idx]);
      const allTop10Exact = pred.slice(0, 10).every((d, idx) => d === actual[idx]);
      if (allTop5Exact)  countTop5++;
      if (allTop10Exact) countTop10++;
    }
    results.push({
      accuracy: acc,
      top5BonusProb:  round2((countTop5  / trials) * 100),
      top10BonusProb: round2((countTop10 / trials) * 100),
    });
  }

  return results;
}

// ─── 시나리오 5: 예측 오차 분포에 따른 점수 기여도 ────────────
function simulateScoreBreakdown(trials = 10000) {
  const actual = [...DRIVERS];
  const fastestLapActual = actual[0];
  let totalFromExact = 0, totalFromDiff1 = 0, totalFromDiff2 = 0;
  let totalFLBonus = 0, totalPerfectBonus = 0, totalScore = 0;

  for (let i = 0; i < trials; i++) {
    const prediction = shuffle(DRIVERS);
    const flPred = actual[Math.floor(Math.random() * 5)];
    const { score, breakdown, perfectTop10, fastestLapHit } = calcScore(prediction, actual, flPred, fastestLapActual);

    for (const b of breakdown) {
      const base = EXACT_POINTS[b.pos];
      if (b.diff === 0) totalFromExact += base;
      else if (b.diff === 1) totalFromDiff1 += base * DIFF1_RATE;
      else if (b.diff === 2) totalFromDiff2 += base * DIFF2_RATE;
    }
    if (fastestLapHit) totalFLBonus += FASTEST_LAP_BONUS;
    if (perfectTop10) totalPerfectBonus += PERFECT_TOP10_BONUS;
    totalScore += score;
  }

  const pct = v => round2((v / totalScore) * 100);
  return {
    exactHitContrib:   pct(totalFromExact),
    diff1Contrib:      pct(totalFromDiff1),
    diff2Contrib:      pct(totalFromDiff2),
    flBonusContrib:    pct(totalFLBonus),
    perfectBonusContrib: pct(totalPerfectBonus),
    avgScore: round2(totalScore / trials),
  };
}

// ─── 시나리오 6: 예측 위치별 점수 기여도 분석 ────────────────
function simulatePositionContribution(trials = 50000) {
  const actual = [...DRIVERS];
  const posScores = Array(20).fill(0);

  for (let i = 0; i < trials; i++) {
    const prediction = shuffle(DRIVERS);
    for (let pos = 1; pos <= 20; pos++) {
      const predDriver = prediction[pos - 1];
      const actualPos = actual.indexOf(predDriver) + 1;
      const diff = Math.abs(pos - actualPos);
      const basePoints = EXACT_POINTS[pos];
      if (diff === 0) posScores[pos - 1] += basePoints;
      else if (diff === 1) posScores[pos - 1] += basePoints * 0.5;
      else if (diff === 2) posScores[pos - 1] += basePoints * 0.25;
    }
  }

  const totalScore = posScores.reduce((s, v) => s + v, 0);
  return posScores.map((s, i) => ({
    position: i + 1,
    avgPtsPerGP: round2(s / trials),
    shareOfTotal: round2((s / totalScore) * 100),
    maxPossible: EXACT_POINTS[i + 1],
  }));
}

// ─── 유틸 ─────────────────────────────────────────────────────
function round2(v) { return Math.round(v * 100) / 100; }

// ─── 실행 & 출력 ──────────────────────────────────────────────
console.log('\n========================================');
console.log('  Fans Championship Score Simulator');
console.log('========================================\n');

console.log('▶ 시나리오 1: 단일 GP 점수 분포 (완전 랜덤 예측, n=10,000)');
const s1 = simulateSingleGP(10000);
console.log(JSON.stringify(s1, null, 2));

console.log('\n▶ 시나리오 2: 유저 유형별 GP당 기대 점수');
const s2 = simulateUserTypes(5000);
console.table(s2);

console.log('\n▶ 시나리오 3: 시즌(24 GP) 누적 점수 분포');
const s3 = simulateSeason(24, 2000);
console.table(s3);

console.log('\n▶ 시나리오 4: 퍼펙트 보너스 발생 확률');
const s4 = simulatePerfectBonusProbability(100000);
console.table(s4);

console.log('\n▶ 시나리오 5: 랜덤 예측 시 점수 구성 요소 기여도 (%)');
const s5 = simulateScoreBreakdown(10000);
console.log(JSON.stringify(s5, null, 2));

console.log('\n▶ 시나리오 6: 예측 위치별 평균 점수 기여 (랜덤 기준)');
const s6 = simulatePositionContribution(50000);
console.table(s6);
