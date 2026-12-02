// Timing report for reviewing diagnostic length by grade (Part C). Aggregates only: no names,
// emails or IDs are printed. Nothing here changes the diagnostic; it only summarises the data.
//
// Usage (from the Server directory):  node scripts/timingReport.js [--since 2026-12-01]
const path = require('path');
const { attemptStatus } = require('../utils/scoreStats');

const FAST_SECONDS = 3;
const QUICK_RESTART_MS = 10 * 60 * 1000;

const median = (list) => {
    if (!list.length) return null;
    const s = [...list].sort((a, b) => a - b);
    const m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const pct = (n, d) => (d ? Math.round((n / d) * 100) : 0);

// docs: math_scores documents ({ attempts: [...] }). Returns one row per grade + level.
function buildTimingReport(docs, { since = null } = {}) {
    const groups = new Map();
    docs.forEach((doc) => {
        const attempts = [...(doc.attempts || [])]
            .filter((a) => !since || new Date(a.date) >= since)
            .sort((a, b) => new Date(a.date) - new Date(b.date));
        attempts.forEach((a, i) => {
            const key = `${a.grade}|L${a.level}`;
            const g = groups.get(key) || {
                grade: a.grade, level: a.level, attempts: 0, completed: 0, partial: 0, abandoned: 0,
                quickRestarts: 0, seconds: [], fast: 0, reachedWhenLeft: [], exitReasons: {}, saveErrors: 0, diagnosticMinutes: []
            };
            const status = attemptStatus(a);
            g.attempts += 1;
            g[status] += 1;
            const secs = (a.diagnostic_answer_seconds && a.diagnostic_answer_seconds.length)
                ? a.diagnostic_answer_seconds
                : (a.answers || []).filter((x) => x.phase === 'diagnostic' && !x.skipped && x.time_elapsed > 0).map((x) => x.time_elapsed);
            g.seconds.push(...secs);
            g.fast += secs.filter((s) => s < FAST_SECONDS).length;
            if (status !== 'completed') {
                g.reachedWhenLeft.push(a.last_question_reached || 0);
                const reason = a.exit_reason || 'unknown';
                g.exitReasons[reason] = (g.exitReasons[reason] || 0) + 1;
                // The same student starting this level again within 10 minutes.
                const next = attempts.slice(i + 1).find((b) => b.chapter_slug === a.chapter_slug && b.level === a.level);
                if (next && new Date(next.date) - new Date(a.date) < QUICK_RESTART_MS) g.quickRestarts += 1;
            }
            if (status === 'completed' && a.diagnostic_time) g.diagnosticMinutes.push(a.diagnostic_time / 60);
            g.saveErrors += (a.client_errors || []).length;
            groups.set(key, g);
        });
    });

    return [...groups.values()]
        .sort((x, y) => String(x.grade).localeCompare(String(y.grade), undefined, { numeric: true }) || x.level - y.level)
        .map((g) => ({
            grade: g.grade,
            level: g.level,
            attempts: g.attempts,
            completedPct: pct(g.completed, g.attempts),
            partial: g.partial,
            abandoned: g.abandoned,
            quickRestarts: g.quickRestarts,
            medianSecondsPerQuestion: median(g.seconds),
            fastAnswerPct: pct(g.fast, g.seconds.length),
            medianQuestionReachedWhenLeft: median(g.reachedWhenLeft),
            medianDiagnosticMinutes: g.diagnosticMinutes.length ? Math.round(median(g.diagnosticMinutes) * 10) / 10 : null,
            exitReasons: g.exitReasons,
            saveErrors: g.saveErrors
        }));
}

module.exports = { buildTimingReport };

if (require.main === module) {
    require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
    const mongoose = require('mongoose');
    const { MathScore } = require('../model/MathScore');
    const sinceArg = process.argv.indexOf('--since');
    const since = sinceArg > -1 ? new Date(process.argv[sinceArg + 1]) : null;
    (async () => {
        try {
            await mongoose.connect(process.env.DATABASE);
            const docs = await MathScore.find({}).select('attempts').lean();
            const rows = buildTimingReport(docs, { since });
            console.table(rows.map(({ exitReasons, ...r }) => ({ ...r, exitReasons: JSON.stringify(exitReasons) })));
            await mongoose.disconnect();
        } catch (err) {
            console.error('timing report failed:', err.message);
            process.exit(1);
        }
    })();
}
