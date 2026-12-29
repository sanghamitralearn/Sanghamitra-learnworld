// Part C: timing data reaches the attempt (even when the diagnostic is never submitted), save
// errors are logged without personal data, and very fast answering is flagged.
const { test, before, after, describe } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { pathToFileURL } = require('url');
const { startTestApp, OTHER_STUDENT } = require('./helpers/testApp');
const { MathScore } = require('../model/MathScore');
const { buildTimingReport } = require('../scripts/timingReport');

let ctx;
let M;
const call = (method, p, user, body) => fetch(`${ctx.baseUrl}${p}`, {
    method,
    headers: { 'x-test-user': user, 'content-type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
});

before(async () => {
    ctx = await startTestApp();
    M = await import(pathToFileURL(path.resolve(__dirname, '../../Front/client/src/shared/attemptMetrics.js')).href);
});
after(async () => { await ctx.stop(); });

describe('timing data on the attempt', () => {
    let attemptId;

    test('the warm-up checkpoint stores when the attempt started', async () => {
        const res = await call('POST', '/math/scores', 'ravi', {
            attempt: {
                grade: 'grade-5', chapter_slug: 'ch-1-x', chapter_name: 'X', level: 3,
                warmup_total: 8, warmup_correct: 2, diagnostic_total: 24, diagnostic_unattempted: 24,
                started_at: '2026-11-20T11:30:00.000Z', exit_reason: 'not-a-reason'
            }
        });
        assert.equal(res.status, 201);
        attemptId = (await res.json()).attemptId;
        const doc = await MathScore.findOne({ email: OTHER_STUDENT }).lean();
        const a = doc.attempts.find((x) => String(x._id) === attemptId);
        assert.equal(a.started_at.toISOString(), '2026-11-20T11:30:00.000Z');
        assert.equal(a.exit_reason, '', 'unknown exit reasons are dropped');
    });

    test('autosave during the diagnostic copies start, progress, per-answer seconds and exit reason', async () => {
        const state = {
            phase: 'diagnostic',
            savedAttemptId: attemptId,
            phaseTime: { warmup: 120, diagnostic: 40 },
            telemetry: {
                diagnosticStartedAt: '2026-11-20T11:33:00.000Z',
                lastQuestionReached: 5,
                exitReason: 'page_closed',
                exits: 1,
                answers: {
                    'warmup|w1': { s: 9, at: '2026-11-20T11:30:09.000Z' },
                    'diagnostic|d1': { s: 2.1, at: '2026-11-20T11:33:02.000Z' },
                    'diagnostic|d2': { s: 1.4, at: '2026-11-20T11:33:04.000Z' },
                    'diagnostic|d3': { s: 2.6, at: '2026-11-20T11:33:07.000Z' },
                    'diagnostic|d4': { s: 30, at: '2026-11-20T11:33:37.000Z' }
                }
            }
        };
        const res = await call('PUT', '/math/progress', 'ravi', { grade: 'grade-5', chapter: 'ch-1-x', level: 3, state });
        assert.equal(res.status, 200);
        const a = (await MathScore.findOne({ email: OTHER_STUDENT }).lean()).attempts.find((x) => String(x._id) === attemptId);
        assert.equal(a.diagnostic_started_at.toISOString(), '2026-11-20T11:33:00.000Z');
        assert.equal(a.last_question_reached, 5);
        assert.deepEqual(a.diagnostic_answer_seconds, [2.1, 1.4, 2.6, 30]);
        assert.equal(a.exit_reason, 'page_closed');
        assert.equal(a.exits, 1);
        assert.ok(a.last_activity_at instanceof Date);

        // The attempt is still "abandoned": autosaved progress is not a submitted diagnostic.
        const e = M.enrichAttempt(a);
        assert.equal(e.status, 'abandoned');
        assert.equal(e.timing.possibleGuessing, true, '3 of 4 answers under 3 s');
        assert.equal(e.timing.lastQuestionReached, 5);
    });

    test('a later, out-of-order save never lowers the furthest question reached', async () => {
        const state = { phase: 'diagnostic', savedAttemptId: attemptId, telemetry: { lastQuestionReached: 2, answers: {} } };
        await call('PUT', '/math/progress', 'ravi', { grade: 'grade-5', chapter: 'ch-1-x', level: 3, state });
        const a = (await MathScore.findOne({ email: OTHER_STUDENT }).lean()).attempts.find((x) => String(x._id) === attemptId);
        assert.equal(a.last_question_reached, 5);
    });

    test("autosave can't write timing onto another student's attempt", async () => {
        const state = { phase: 'diagnostic', savedAttemptId: attemptId, telemetry: { lastQuestionReached: 99, exitReason: 'timeout', answers: {} } };
        await call('PUT', '/math/progress', 'asha', { grade: 'grade-5', chapter: 'ch-1-x', level: 3, state });
        const a = (await MathScore.findOne({ email: OTHER_STUDENT }).lean()).attempts.find((x) => String(x._id) === attemptId);
        assert.equal(a.last_question_reached, 5);
        assert.equal(a.exit_reason, 'page_closed');
    });

    test('an exam finished days after its warm-up, with another level started since, still shows as recent', async () => {
        const old = new Date(Date.now() - 5 * 864e5);
        await MathScore.updateOne(
            { email: OTHER_STUDENT, 'attempts._id': attemptId },
            { $set: { 'attempts.$.date': old, 'attempts.$.last_activity_at': null } }
        );
        const next = await call('POST', '/math/scores', 'ravi', {
            attempt: { grade: 'grade-5', chapter_slug: 'ch-1-x', chapter_name: 'X', level: 4, warmup_total: 8, diagnostic_total: 24, diagnostic_unattempted: 24 }
        });
        assert.equal(next.status, 201);
        const res = await call('PATCH', `/math/scores/${attemptId}`, 'ravi', { updates: { diagnostic_unattempted: 0, diagnostic_correct: 20, last_activity_at: '2001-01-01' } });
        assert.equal(res.status, 200);

        // The bell feed.
        const feed = await (await call('GET', '/admin/recent-activity?limit=1', 'admin')).json();
        assert.equal(feed[0].topic, 'X — Level 3');
        assert.ok(Date.now() - new Date(feed[0].date) < 60e3, 'dated when finished, not when the warm-up ended');

        // The Recent Exam Activity table: its list response, ordered by the frontend's own rule.
        const { math } = await (await call('GET', '/admin/scores', 'admin')).json();
        const rows = math.flatMap((d) => d.attempts).sort((a, b) => new Date(M.activityDate(b)) - new Date(M.activityDate(a)));
        assert.deepEqual(rows.slice(0, 2).map((a) => a.level), [3, 4]);
    });

    test('save errors from the browser are kept on the attempt', async () => {
        const res = await call('POST', '/math/client-log', 'ravi', { event: 'attempt_update_failed', status: 503, phase: 'results', attemptId, message: 'contact x@y.com' });
        assert.equal(res.status, 204);
        const a = (await MathScore.findOne({ email: OTHER_STUDENT }).lean()).attempts.find((x) => String(x._id) === attemptId);
        assert.equal(a.client_errors.length, 1);
        assert.deepEqual([a.client_errors[0].event, a.client_errors[0].status], ['attempt_update_failed', 503]);
        assert.equal((await call('POST', '/math/client-log', 'ravi', { event: 'anything' })).status, 400);
    });
});

describe('very fast answering', () => {
    const attempt = (secs) => ({ diagnostic_total: 24, diagnostic_unattempted: 0, diagnostic_answer_seconds: secs });
    test('flags an attempt with 3+ answers under 3 s making up a quarter of the answers', () => {
        assert.equal(M.timingSummary(attempt([1, 2, 2.5, 10, 12, 15, 20, 30])).possibleGuessing, true);
        assert.equal(M.timingSummary(attempt([1, 2, 10, 12, 15])).possibleGuessing, false, 'only 2 fast');
        assert.equal(M.timingSummary(attempt([1, 2, 2, ...Array(20).fill(20)])).possibleGuessing, false, 'under a quarter');
    });
    test('median seconds per question', () => {
        assert.equal(M.timingSummary(attempt([4, 10, 6])).medianSeconds, 6);
        assert.equal(M.timingSummary(attempt([])).medianSeconds, null);
    });
});

describe('timing report', () => {
    test('aggregates by grade and level without personal data', () => {
        const t0 = new Date('2026-11-20T10:00:00Z').getTime();
        const at = (min) => new Date(t0 + min * 60e3).toISOString();
        const docs = [{
            email: 'someone@example.com', username: 'Someone',
            attempts: [
                { date: at(0), grade: 'grade-5', chapter_slug: 'c', level: 3, diagnostic_total: 24, diagnostic_unattempted: 24, last_question_reached: 4, exit_reason: 'tab_hidden', diagnostic_answer_seconds: [2, 9, 11] },
                { date: at(3), grade: 'grade-5', chapter_slug: 'c', level: 3, diagnostic_total: 24, diagnostic_unattempted: 0, diagnostic_correct: 12, diagnostic_time: 900, diagnostic_answer_seconds: Array(24).fill(30) }
            ]
        }];
        const [row] = buildTimingReport(docs);
        assert.deepEqual(
            [row.attempts, row.completedPct, row.abandoned, row.quickRestarts, row.medianQuestionReachedWhenLeft, row.medianDiagnosticMinutes],
            [2, 50, 1, 1, 4, 15]
        );
        assert.deepEqual(row.exitReasons, { tab_hidden: 1 });
        assert.ok(!JSON.stringify(row).includes('someone'));
    });
});
