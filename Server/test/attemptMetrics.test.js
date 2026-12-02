// Attempt status, answered-only scores, headline numbers and count consistency, tested against the
// frontend's shared calculation layer itself (Front/client/src/shared/attemptMetrics.js).
// All students here are fictional.
const { test, before, describe } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { pathToFileURL } = require('url');
const { KIRAN, oldHeadline } = require('./fixtures/fictionalStudent');
const serverStats = require('../utils/scoreStats');

let M;
before(async () => {
    M = await import(pathToFileURL(path.resolve(__dirname, '../../Front/client/src/shared/attemptMetrics.js')).href);
});

const a = (o) => ({ warmup_total: 8, warmup_correct: 6, diagnostic_total: 24, diagnostic_correct: 0, diagnostic_unattempted: 24, recheck_total: 0, recheck_correct: 0, ...o });

describe('attempt status', () => {
    test('diagnostic never started or not submitted → abandoned', () => {
        assert.equal(M.attemptStatus(a({})), 'abandoned');
        assert.equal(M.attemptStatus(a({ diagnostic_total: 0, diagnostic_unattempted: 0 })), 'abandoned');
    });
    test('some but not all diagnostic questions answered → partial', () => {
        assert.equal(M.attemptStatus(a({ diagnostic_unattempted: 23, diagnostic_correct: 1 })), 'partial');
        assert.equal(M.attemptStatus(a({ diagnostic_unattempted: 1, diagnostic_correct: 20 })), 'partial');
    });
    test('every diagnostic question answered → completed (recheck optional)', () => {
        assert.equal(M.attemptStatus(a({ diagnostic_unattempted: 0, diagnostic_correct: 3 })), 'completed');
        assert.equal(M.attemptStatus(a({ diagnostic_unattempted: 0, diagnostic_correct: 23, recheck_total: 2, recheck_correct: 1 })), 'completed');
    });
    test('legacy attempt without the counter uses answer rows when present', () => {
        const rows = [
            { phase: 'diagnostic', skipped: false }, { phase: 'diagnostic', skipped: true }, { phase: 'warmup', skipped: false }
        ];
        assert.equal(M.attemptStatus({ diagnostic_total: 2, diagnostic_correct: 1, answers: rows }), 'partial');
        assert.equal(M.attemptStatus({ diagnostic_total: 2, diagnostic_correct: 1 }), 'completed');
    });
    test('the server copy of the rule agrees on every case', () => {
        const cases = [a({}), a({ diagnostic_unattempted: 10, diagnostic_correct: 5 }), a({ diagnostic_unattempted: 0, diagnostic_correct: 9 }), ...KIRAN];
        cases.forEach((c) => {
            assert.equal(serverStats.attemptStatus(c), M.attemptStatus(c));
            assert.equal(Math.round(serverStats.accuracyForAttempt(c)), M.enrichAttempt(c).percent ?? 0);
        });
    });
});

describe('scores count answered questions only', () => {
    test('unanswered diagnostic questions are not counted as wrong', () => {
        const e = M.enrichAttempt(a({ warmup_correct: 5, diagnostic_correct: 6, diagnostic_unattempted: 15 }));
        assert.deepEqual([e.correct, e.answered, e.offered, e.percent], [11, 17, 32, 65]);
        assert.equal(e.diagnosticPercent, 67);
        assert.equal(e.diagnosticCompletion, 38);
    });
    test('an abandoned attempt scores only its warm-up, and the diagnostic shows "Not reached"', () => {
        const e = M.enrichAttempt(a({ warmup_correct: 2 }));
        assert.equal(e.percent, 25);
        assert.equal(e.diagnosticPercent, null);
        assert.deepEqual(M.phaseDisplay(e, 'diagnostic'), { kind: 'not-reached', label: 'Not reached' });
        assert.deepEqual(M.phaseDisplay(e, 'recheck'), { kind: 'not-reached', label: 'Not reached' });
        assert.equal(M.pointsDisplay(e), 'n/a');
    });
    test('recheck is "Not needed" after a 90%+ completed diagnostic', () => {
        const e = M.enrichAttempt(a({ diagnostic_unattempted: 0, diagnostic_correct: 22 }));
        assert.equal(M.phaseDisplay(e, 'recheck').kind, 'not-needed');
        assert.equal(M.pointsDisplay({ ...e, total_score: 220 }), '220');
    });
});

describe('headline numbers for the fictional student', () => {
    test('before: abandoned attempts drag every number down', () => {
        const old = oldHeadline(KIRAN);
        assert.deepEqual(old.trend, [72, 83, 16, 19, 66, 34, 6]);
        assert.deepEqual([old.latest, old.changeVsPrevious, old.first, old.average, old.best], [6, -28, 72, 42, 83]);
    });

    test('after: averages and comparisons use completed attempts only', () => {
        const s = M.summarizeAttempts(KIRAN.map(M.enrichAttempt));
        assert.deepEqual([s.attempts, s.completed, s.partial, s.abandoned, s.unfinished], [7, 3, 1, 3, 4]);
        assert.equal(s.completionRate, 43);
        assert.equal(s.average, 74);
        assert.equal(s.best.percent, 83);
        assert.deepEqual([s.first.percent, s.latestCompleted.percent], [72, 66]);
        assert.equal(s.latestIsCompleted, false, 'latest card shows "Attempt not completed"');
        assert.equal(s.change, null, 'no "pts lower" claim against an unfinished attempt');
    });

    test('the latest card compares a completed attempt with the previous completed one', () => {
        const list = [...KIRAN, a({ date: '2026-11-25T10:00:00Z', level: 3, warmup_correct: 7, diagnostic_correct: 18, diagnostic_unattempted: 0 })];
        const s = M.summarizeAttempts(list.map(M.enrichAttempt));
        assert.equal(s.latestIsCompleted, true);
        assert.equal(s.previousCompleted.percent, 66);
        assert.equal(s.change, 78 - 66);
    });

    test('not enough completed attempts → no trend claim', () => {
        assert.equal(M.recentTrend(KIRAN.map(M.enrichAttempt)), null);
    });

    test('trend compares the last 3 completed attempts with up to 5 before', () => {
        const mk = (i, c) => a({ date: `2026-11-${String(i + 1).padStart(2, '0')}T10:00:00Z`, warmup_correct: 8, diagnostic_correct: c, diagnostic_unattempted: 0 });
        const list = [20, 20, 20, 20, 8, 8, 8].map((c, i) => mk(i, c)).map(M.enrichAttempt);
        list.splice(5, 0, M.enrichAttempt(a({ date: '2026-11-05T12:00:00Z' }))); // abandoned: ignored
        const t = M.recentTrend(list);
        assert.deepEqual([t.recentCount, t.beforeCount, t.before, t.recent, t.direction], [3, 4, 88, 50, 'down']);
    });

    test('needs-intervention rule fires on low completion and says why', () => {
        const r = M.studentReport(KIRAN, null);
        assert.equal(r.intervention.status, 'critical');
        assert.match(r.intervention.reasons[0].text, /Only 3 of 7 attempts completed \(43%\)/);
    });
});

describe('counts agree across the page', () => {
    // Two chapters with answer rows; the latest Level 2 attempt in chapter A is abandoned.
    const row = (phase, cluster, ok, name) => ({ phase, cluster, cluster_name: name, is_correct: ok, skipped: false });
    const chA = { grade: 'grade-5', chapter_slug: 'ch-1-a', chapter_name: 'Chapter A' };
    const chB = { grade: 'grade-5', chapter_slug: 'ch-2-b', chapter_name: 'Chapter B' };
    const Y = (ok) => row('diagnostic', 'Y', ok, 'Topic Y');
    const entries = [
        a({ ...chA, level: 1, date: '2026-11-01T10:00:00Z', diagnostic_total: 7, diagnostic_unattempted: 0, diagnostic_correct: 3,
            answers: [row('diagnostic', 'X', true, 'Topic X'), row('diagnostic', 'X', false, 'Topic X'), Y(false), Y(true), Y(true), Y(false), Y(false)] }),
        a({ ...chA, level: 2, date: '2026-11-02T10:00:00Z', diagnostic_total: 2, diagnostic_unattempted: 0, diagnostic_correct: 0,
            // different cluster code, same topic name as level 1: merged by name
            answers: [row('diagnostic', 'X2', false, 'Topic X'), row('diagnostic', 'Z', false, 'Topic Z')] }),
        a({ ...chA, level: 2, date: '2026-11-03T10:00:00Z' }), // abandoned restart
        a({ ...chB, level: 1, date: '2026-11-04T10:00:00Z', diagnostic_total: 3, diagnostic_unattempted: 0, diagnostic_correct: 3,
            answers: [row('diagnostic', 'W', true, 'Topic W'), row('diagnostic', 'W', true, 'Topic W'), row('diagnostic', 'W', true, 'Topic W')] }),
        a({ grade: 'grade-5', chapter_slug: 'ch-3-c', chapter_name: 'Chapter C', level: 1, date: '2026-11-05T10:00:00Z' }) // only ever abandoned
    ];

    test('an abandoned restart does not wipe the earlier diagnostic', () => {
        const levels = M.currentAttempts(entries.map(M.enrichAttempt)).map((x) => `${x.chapter_slug}|${x.level}|${x.date.slice(8, 10)}`);
        assert.deepEqual(levels.sort(), ['ch-1-a|1|01', 'ch-1-a|2|02', 'ch-2-b|1|04']);
    });

    test('summary sentence, KPI and map all count the same topics', () => {
        const r = M.studentReport(entries, null, { threshold: 60 });
        // Chapter A: X 1/3 (critical), Y 2/5 (gap), Z 0/1 (too little evidence); Chapter B: W 3/3 (secure).
        assert.deepEqual(r.topics.counts, { topics: 4, gaps: 2, critical: 1, gap: 1, secure: 1, insufficient: 1, chapters: 2, chaptersWithGaps: 1 });
        const mapGaps = r.topics.chapters.reduce((s, c) => s + c.gaps, 0);
        assert.equal(mapGaps, r.topics.counts.gaps);
        assert.match(r.verdict, /has 2 of 3 diagnostic topics below 60% across 1 chapter/);
    });

    test('minimum evidence: one wrong answer is not a gap', () => {
        const z = M.studentReport(entries, null).topics.topics.find((t) => t.name === 'Topic Z');
        assert.deepEqual([z.total, z.percent, z.status, z.severity], [1, 0, 'insufficient', null]);
        assert.equal(M.MIN_TOPIC_EVIDENCE, 3);
    });

    test('"chapters attempted" and "with diagnostic data" are separate, labelled numbers', () => {
        const r = M.studentReport(entries, null);
        assert.deepEqual(r.chapters, { attempted: 3, withDiagnosticData: 2 });
    });

    test('unfinished latest attempts are listed for the warning', () => {
        const u = M.unfinishedLevels(entries.map(M.enrichAttempt));
        assert.deepEqual(u.map((x) => `${x.chapterName} L${x.level}`).sort(), ['Chapter A L2', 'Chapter C L1']);
    });
});
