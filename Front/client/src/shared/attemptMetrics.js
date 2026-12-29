// One calculation layer for maths attempts. Every number on the admin student page (header,
// latest card, progress, trend chart, diagnosis, topic risk map) comes from here, so they can't
// disagree. Plain JS with no React or browser APIs: the server test suite imports this file
// directly (Server/test/attemptMetrics.test.js). Rules are documented in docs/METRICS.md.

// ---------------------------------------------------------------------------------------------
// Attempt status
// ---------------------------------------------------------------------------------------------
//
// An attempt is saved when the warm-up ends, then updated if the student submits the diagnostic
// and again after the recheck. Status depends on the diagnostic, the main measure:
//
//   completed  every diagnostic question answered
//   partial    the diagnostic was submitted with at least one, but not all, questions answered
//   abandoned  no diagnostic question answered (never started, or left before submitting)
//
// The recheck is a follow-up: it is offered only for some mistakes, and not at all when the
// diagnostic is 90% or better, so it doesn't decide the status. (Assumption, see docs/METRICS.md.)

export const STATUS = {
  completed: { id: 'completed', label: 'Completed', short: 'Done' },
  partial: { id: 'partial', label: 'Partial', short: 'Partial' },
  abandoned: { id: 'abandoned', label: 'Abandoned', short: 'Not finished' }
};

const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);
const round = (v) => Math.round(v);
export const pct = (correct, total) => (total ? round((correct / total) * 100) : null);
const mean = (list) => (list.length ? round(list.reduce((s, v) => s + v, 0) / list.length) : null);
// When the student last worked on an attempt. `date` is set when the warm-up ends and never moves,
// so an exam finished days later must be ordered by this, not by `date`. The server's
// /recent-activity feed uses the same rule.
export const activityDate = (a) => (
  a.last_activity_at && new Date(a.last_activity_at) > new Date(a.date) ? a.last_activity_at : a.date
);
const byDate = (a, b) => new Date(a.date) - new Date(b.date);

// Questions offered / answered / correct in one phase. Uses the counters stored on the attempt
// (not the answer rows), so list pages that load attempts without answers get the same numbers
// as the detail page that loads them with answers.
//   warm-up:    must be finished before the attempt is saved, so every question counts as answered.
//   diagnostic: answered = total - diagnostic_unattempted.
//   recheck:    every item given counts (a skipped recheck item counts as wrong).
// Legacy attempts saved before diagnostic_unattempted existed fall back to their answer rows if
// present, else are treated as fully answered.
export function phaseCounts(a, phase) {
  const offered = num(a[`${phase}_total`]);
  const correct = num(a[`${phase}_correct`]);
  let answered = offered;
  if (phase === 'diagnostic') {
    if (a.diagnostic_unattempted !== undefined && a.diagnostic_unattempted !== null) {
      answered = Math.max(0, offered - num(a.diagnostic_unattempted));
    } else {
      const rows = (a.answers || []).filter((x) => x.phase === 'diagnostic');
      if (rows.length) answered = rows.filter((x) => !x.skipped && !x.not_attempted).length;
    }
  }
  answered = Math.min(answered, offered);
  return { offered, answered, correct: Math.min(correct, answered), reached: answered > 0 };
}

export function attemptStatus(a) {
  const d = phaseCounts(a, 'diagnostic');
  if (d.answered === 0) return 'abandoned';
  if (d.answered < d.offered) return 'partial';
  return 'completed';
}

export const isCompleted = (a) => (a.status || attemptStatus(a)) === 'completed';

// ---------------------------------------------------------------------------------------------
// Timing (Part C): data collected to review later; it never changes a score or status
// ---------------------------------------------------------------------------------------------

export const GUESS_RULE = {
  seconds: 3,   // an answer given in under 3 seconds is "very fast"
  minFast: 3,   // flag an attempt when at least 3 diagnostic answers…
  share: 0.25,  // …and at least a quarter of its timed diagnostic answers are very fast
  text: 'Possible guessing: at least 3 diagnostic answers, and at least a quarter of them, given in under 3 seconds.'
};

export const EXIT_LABELS = {
  tab_hidden: 'switched away from the tab',
  page_closed: 'closed the page',
  navigated_away: 'went to another page',
  timeout: 'time ran out',
  restarted: 'restarted the level'
};

const median = (list) => {
  if (!list.length) return null;
  const s = [...list].sort((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : Math.round(((s[m - 1] + s[m]) / 2) * 10) / 10;
};

// Seconds per answered diagnostic question. diagnostic_answer_seconds is saved during the
// diagnostic (so it exists even if it was never submitted, and on list pages without answers);
// older attempts fall back to the answer rows.
export function timingSummary(a) {
  const stored = Array.isArray(a.diagnostic_answer_seconds) ? a.diagnostic_answer_seconds.filter((s) => s > 0) : [];
  const rows = (a.answers || [])
    .filter((x) => x.phase === 'diagnostic' && !x.skipped && !x.not_attempted && x.time_elapsed > 0)
    .map((x) => x.time_elapsed);
  const secs = stored.length ? stored : rows;
  const fast = secs.filter((s) => s < GUESS_RULE.seconds).length;
  return {
    timedAnswers: secs.length,
    medianSeconds: median(secs),
    fast,
    possibleGuessing: fast >= GUESS_RULE.minFast && fast / secs.length >= GUESS_RULE.share,
    lastQuestionReached: num(a.last_question_reached),
    exitReason: a.exit_reason || '',
    exits: num(a.exits),
    errors: (a.client_errors || []).length
  };
}

// Adds status and answered-only scores to one attempt. `percent` is correct / answered across
// all phases (null when nothing was answered); unanswered questions are never counted as wrong.
export function enrichAttempt(a) {
  const w = phaseCounts(a, 'warmup');
  const d = phaseCounts(a, 'diagnostic');
  const r = phaseCounts(a, 'recheck');
  const correct = w.correct + d.correct + r.correct;
  const answered = w.answered + d.answered + r.answered;
  return {
    ...a,
    status: attemptStatus(a),
    phases: { warmup: w, diagnostic: d, recheck: r },
    correct,
    answered,
    offered: w.offered + d.offered + r.offered,
    total: answered, // score basis, so "correct / total" reads as correct out of answered
    percent: pct(correct, answered),
    diagnosticPercent: pct(d.correct, d.answered),
    warmupPercent: pct(w.correct, w.answered),
    diagnosticCompletion: pct(d.answered, d.offered) ?? 0,
    timing: timingSummary(a)
  };
}

// How to show one phase cell: a score, "Not reached", or "Not needed".
export function phaseDisplay(a, phase) {
  const c = (a.phases || enrichAttempt(a).phases)[phase];
  if (phase === 'recheck' && c.offered === 0) {
    const diagPct = pct(a.phases?.diagnostic.correct ?? 0, a.phases?.diagnostic.answered ?? 0);
    if ((a.status || attemptStatus(a)) === 'completed' && diagPct !== null && diagPct >= 90) return { kind: 'not-needed', label: 'Not needed (≥90%)' };
    return { kind: 'not-reached', label: 'Not reached' };
  }
  if (!c.reached) return { kind: 'not-reached', label: 'Not reached' };
  return { kind: 'score', correct: c.correct, answered: c.answered, offered: c.offered, percent: pct(c.correct, c.answered) };
}

// Points are only meaningful for a completed attempt.
export const pointsDisplay = (a) => ((a.status || attemptStatus(a)) === 'completed' ? String(num(a.total_score)) : 'n/a');

// ---------------------------------------------------------------------------------------------
// Headline numbers
// ---------------------------------------------------------------------------------------------

// entries: enriched attempts, any order. Averages, best, first/latest comparisons and the trend
// use completed attempts only; unfinished attempts are counted separately.
export function summarizeAttempts(entries) {
  const all = [...entries].sort(byDate);
  const completed = all.filter(isCompleted);
  const partial = all.filter((a) => a.status === 'partial');
  const abandoned = all.filter((a) => a.status === 'abandoned');
  const latest = all[all.length - 1] || null;
  const latestCompleted = completed[completed.length - 1] || null;
  const latestIsCompleted = !!latest && latest.status === 'completed';
  const previousCompleted = latestIsCompleted ? completed[completed.length - 2] || null : latestCompleted;
  const best = completed.reduce((b, a) => (b === null || a.percent > b.percent ? a : b), null);
  return {
    attempts: all.length,
    completed: completed.length,
    partial: partial.length,
    abandoned: abandoned.length,
    unfinished: partial.length + abandoned.length,
    completionRate: pct(completed.length, all.length),
    average: mean(completed.map((a) => a.percent)),
    best,
    first: completed[0] || null,
    latest,
    latestCompleted,
    latestIsCompleted,
    // The latest card compares a completed latest attempt with the completed one before it.
    previousCompleted: latestIsCompleted ? previousCompleted : null,
    change: latestIsCompleted && previousCompleted ? latest.percent - previousCompleted.percent : null,
    possibleGuessing: all.filter((a) => (a.timing || timingSummary(a)).possibleGuessing).length
  };
}

// ---------------------------------------------------------------------------------------------
// Trend ("dropped / improved recently")
// ---------------------------------------------------------------------------------------------

export const TREND_RULE = {
  recent: 3,      // the last 3 completed attempts…
  minBefore: 3,   // …against at least 3 (up to 5) completed attempts before them
  maxBefore: 5,
  points: 15,     // a change of 15+ percentage points counts as a real rise or drop
  text: 'Average of the last 3 completed attempts compared with the average of the up to 5 completed attempts before them; '
    + 'needs at least 6 completed attempts; a change of 15 points or more is reported.'
};

export function recentTrend(entries) {
  const completed = entries.filter(isCompleted).sort(byDate);
  if (completed.length < TREND_RULE.recent + TREND_RULE.minBefore) return null;
  const recentList = completed.slice(-TREND_RULE.recent);
  const beforeList = completed.slice(-(TREND_RULE.recent + TREND_RULE.maxBefore), -TREND_RULE.recent);
  const recent = mean(recentList.map((a) => a.percent));
  const before = mean(beforeList.map((a) => a.percent));
  const change = recent - before;
  return {
    recent, before, change,
    direction: change <= -TREND_RULE.points ? 'down' : change >= TREND_RULE.points ? 'up' : 'flat',
    recentCount: recentList.length,
    beforeCount: beforeList.length,
    from: beforeList[0].date,
    to: recentList[recentList.length - 1].date
  };
}

// ---------------------------------------------------------------------------------------------
// Which attempts the topic analysis reads
// ---------------------------------------------------------------------------------------------

export const chapterKey = (a) => `${a.grade}|${a.chapter_slug}`;
const levelKey = (a) => `${chapterKey(a)}|${a.level}`;

// The latest attempt at each chapter + level that has diagnostic answers (completed or partial).
// A later abandoned attempt doesn't wipe out what an earlier attempt showed; it is reported
// separately by unfinishedLevels().
export function currentAttempts(entries) {
  const latest = new Map();
  entries.forEach((a) => {
    const e = a.status ? a : enrichAttempt(a);
    if (e.status === 'abandoned') return;
    const k = levelKey(e);
    if (!latest.has(k) || new Date(e.date) >= new Date(latest.get(k).date)) latest.set(k, e);
  });
  return [...latest.values()];
}

// Chapter + levels whose most recent attempt is unfinished (partial or abandoned).
export function unfinishedLevels(entries) {
  const latest = new Map();
  entries.forEach((a) => {
    const k = levelKey(a);
    if (!latest.has(k) || new Date(a.date) >= new Date(latest.get(k).date)) latest.set(k, a);
  });
  return [...latest.values()]
    .map((a) => (a.status ? a : enrichAttempt(a)))
    .filter((a) => a.status !== 'completed')
    .map((a) => ({
      chapterKey: chapterKey(a), chapterName: a.chapter_name, level: a.level, date: a.date, status: a.status,
      answered: a.phases.diagnostic.answered, total: a.phases.diagnostic.offered
    }));
}

// ---------------------------------------------------------------------------------------------
// Topic scores (the risk map and every gap count)
// ---------------------------------------------------------------------------------------------

export const DEFAULT_THRESHOLD = 60;

// Minimum evidence: a topic is only called a gap (or secure) once at least this many of its
// questions have been answered. With fewer, one wrong answer would read as a diagnosis, so the
// topic is shown as "not enough evidence" and left out of the gap counts.
export const MIN_TOPIC_EVIDENCE = 3;

// How far below the threshold a topic score is.
export function topicSeverity(percent, threshold = DEFAULT_THRESHOLD) {
  if (percent >= threshold) return null;
  if (percent < threshold * 0.6) return 'high';
  if (percent < threshold * 0.85) return 'medium';
  return 'low';
}

const isGap = (t) => t.status === 'critical' || t.status === 'gap';

// Topic scores per chapter for one phase ('diagnostic' | 'warmup' | 'all'), from currentAttempts().
// Topics are merged by name within a chapter, because different levels can use different cluster
// codes for the same topic. Only answered questions count.
export function topicMap(entries, catalog, { phase = 'diagnostic', threshold = DEFAULT_THRESHOLD } = {}) {
  const names = new Map((catalog?.chapters || []).map((c) => [c.key, c.topics || {}]));
  const byChapter = new Map();
  currentAttempts(entries).forEach((a) => {
    const key = chapterKey(a);
    const ch = byChapter.get(key) || { key, grade: a.grade, chapterName: a.chapter_name, topics: new Map() };
    (a.answers || []).forEach((x) => {
      if (x.not_attempted || x.skipped || !x.cluster) return;
      if (phase !== 'all' && x.phase !== phase) return;
      const name = names.get(key)?.[x.cluster] || x.cluster_name || x.cluster;
      const id = String(name).trim().toLowerCase();
      const t = ch.topics.get(id) || { code: id, name, correct: 0, total: 0 };
      t.total += 1;
      if (x.is_correct) t.correct += 1;
      ch.topics.set(id, t);
    });
    byChapter.set(key, ch);
  });

  const chapters = [...byChapter.values()].map((c) => {
    const topics = [...c.topics.values()].map((t) => {
      const percent = pct(t.correct, t.total);
      const enough = t.total >= MIN_TOPIC_EVIDENCE;
      const severity = enough ? topicSeverity(percent, threshold) : null;
      return {
        ...t,
        id: `${c.key}|${t.code}`,
        chapterKey: c.key,
        chapterName: c.chapterName,
        percent,
        severity,
        status: !enough ? 'insufficient' : !severity ? 'secure' : severity === 'high' ? 'critical' : 'gap'
      };
    });
    const correct = topics.reduce((s, t) => s + t.correct, 0);
    const total = topics.reduce((s, t) => s + t.total, 0);
    return { ...c, topics, correct, total, percent: pct(correct, total), gaps: topics.filter(isGap).length };
  }).filter((c) => c.total > 0);

  const topics = chapters.flatMap((c) => c.topics);
  const gaps = topics.filter(isGap);
  return {
    phase,
    threshold,
    chapters,
    topics,
    gaps,
    counts: {
      topics: topics.length,
      gaps: gaps.length,
      critical: topics.filter((t) => t.status === 'critical').length,
      gap: topics.filter((t) => t.status === 'gap').length,
      secure: topics.filter((t) => t.status === 'secure').length,
      insufficient: topics.filter((t) => t.status === 'insufficient').length,
      chapters: chapters.length,
      chaptersWithGaps: chapters.filter((c) => c.gaps > 0).length
    }
  };
}

// ---------------------------------------------------------------------------------------------
// "Needs intervention" (provisional rule: the thresholds need a human decision)
// ---------------------------------------------------------------------------------------------

export const INTERVENTION_RULE = {
  minAttempts: 3,
  completionBelow: 50,      // intervention: under half of attempts completed
  attentionCompletionBelow: 80,
  averageBelow: 40,         // intervention: average of completed attempts under 40%
  highGaps: 2,              // intervention: 2+ critical topic gaps in the diagnostic
  text: {
    critical: 'Needs intervention if any of: fewer than 50% of attempts completed (with 3+ attempts); '
      + 'scores falling by 15+ points (trend rule below); average of completed attempts below 40%; '
      + '2 or more critical topic gaps in the diagnostic.',
    attention: 'Needs attention if any of: a topic below the gap threshold; fewer than 80% of attempts completed; '
      + 'the latest attempt at a level is unfinished.',
    note: 'Provisional rule — the thresholds are placeholders awaiting a decision by the teaching team.'
  }
};

export function interventionStatus(summary, trend, topics, unfinished) {
  const R = INTERVENTION_RULE;
  const reasons = [];
  const enough = summary.attempts >= R.minAttempts;
  if (enough && summary.completionRate !== null && summary.completionRate < R.completionBelow) {
    reasons.push({ level: 'critical', text: `Only ${summary.completed} of ${summary.attempts} attempts completed (${summary.completionRate}%)` });
  }
  if (trend && trend.direction === 'down') {
    reasons.push({ level: 'critical', text: `Scores fell ${Math.abs(trend.change)} points (last ${trend.recentCount} completed vs ${trend.beforeCount} before)` });
  }
  if (summary.average !== null && summary.average < R.averageBelow) {
    reasons.push({ level: 'critical', text: `Average of completed attempts is ${summary.average}%` });
  }
  if (topics.counts.critical >= R.highGaps) {
    reasons.push({ level: 'critical', text: `${topics.counts.critical} critical topic gaps in the diagnostic` });
  }
  if (topics.counts.gaps > 0 && topics.counts.critical < R.highGaps) {
    reasons.push({ level: 'attention', text: `${topics.counts.gaps} topic${topics.counts.gaps === 1 ? '' : 's'} below ${topics.threshold}% in the diagnostic` });
  }
  if (enough && summary.completionRate !== null && summary.completionRate >= R.completionBelow && summary.completionRate < R.attentionCompletionBelow) {
    reasons.push({ level: 'attention', text: `${summary.unfinished} of ${summary.attempts} attempts unfinished` });
  }
  if (unfinished.length) {
    reasons.push({ level: 'attention', text: `Latest attempt unfinished at ${unfinished.length} level${unfinished.length === 1 ? '' : 's'}` });
  }
  const status = reasons.some((r) => r.level === 'critical') ? 'critical' : reasons.length ? 'attention' : 'on-track';
  return { status, reasons };
}

// ---------------------------------------------------------------------------------------------
// The whole student page
// ---------------------------------------------------------------------------------------------

// entries: the student's maths attempts (raw or enriched). Returns everything the page shows.
export function studentReport(entries, catalog, { threshold = DEFAULT_THRESHOLD } = {}) {
  const list = entries.map((a) => (a.status && a.phases ? a : enrichAttempt(a))).sort(byDate);
  const summary = summarizeAttempts(list);
  const trend = recentTrend(list);
  const topics = topicMap(list, catalog, { phase: 'diagnostic', threshold });
  const unfinished = unfinishedLevels(list);
  const intervention = interventionStatus(summary, trend, topics, unfinished);

  // Warm-up vs diagnostic, on completed attempts only.
  const done = list.filter(isCompleted);
  const warmup = mean(done.filter((a) => a.phases.warmup.answered).map((a) => a.warmupPercent));
  const diagnostic = mean(done.map((a) => a.diagnosticPercent));

  const chapters = {
    attempted: new Set(list.map(chapterKey)).size,
    withDiagnosticData: topics.counts.chapters
  };

  // One-sentence verdict, generated from the same numbers the page shows.
  const parts = [];
  if (warmup !== null && warmup >= 70) parts.push(`has the basics in place (warm-up ${warmup}%)`);
  const judged = topics.counts.topics - topics.counts.insufficient;
  if (topics.counts.gaps) {
    parts.push(`has ${topics.counts.gaps} of ${judged} diagnostic topic${judged === 1 ? '' : 's'} below ${threshold}% `
      + `across ${topics.counts.chaptersWithGaps} chapter${topics.counts.chaptersWithGaps === 1 ? '' : 's'}`);
  }
  if (summary.unfinished) parts.push(`left ${summary.unfinished} of ${summary.attempts} attempts unfinished`);
  if (trend && trend.direction === 'down') {
    parts.push(`has dropped from ${trend.before}% to ${trend.recent}% (last ${trend.recentCount} completed attempts vs the ${trend.beforeCount} before)`);
  }
  if (trend && trend.direction === 'up') {
    parts.push(`has improved from ${trend.before}% to ${trend.recent}% (last ${trend.recentCount} completed attempts vs the ${trend.beforeCount} before)`);
  }
  const verdict = parts.length
    ? `${parts.join(', ').replace(/, ([^,]*)$/, ' and $1')}.`
    : judged
      ? `is performing well, with no diagnostic topic below ${threshold}% in the latest attempts.`
      : topics.counts.topics
        ? `has not answered enough questions on any topic yet (${MIN_TOPIC_EVIDENCE} needed per topic).`
        : 'has no completed diagnostic yet.';

  return { entries: list, summary, trend, topics, unfinished, intervention, chapters, warmup, diagnostic, verdict, threshold };
}
