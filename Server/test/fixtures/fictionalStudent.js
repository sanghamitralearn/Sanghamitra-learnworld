// A fictional student ("Kiran (demo)") whose history mirrors the pattern in the reviewer's
// feedback: some solid completed attempts, quick restarts that never reach the diagnostic, a
// half-finished diagnostic, and a latest attempt abandoned after a weak warm-up (2/8).
// Used by attemptMetrics.test.js and for the before/after example in CHANGELOG.md.
const day = (d, h = 10, m = 0) => new Date(Date.UTC(2026, 10, d, h, m)).toISOString();

const base = { grade: 'grade-5', chapter_slug: 'ch-3-fractions', chapter_name: 'Fractions', answers: [] };
const attempt = (o) => ({ ...base, warmup_total: 8, diagnostic_total: 24, recheck_correct: 0, recheck_total: 0, total_score: 0, ...o });

const KIRAN = [
    // 1. Level 1, completed: 7/8, 16/24, recheck 3/4
    attempt({ date: day(2), level: 1, warmup_correct: 7, diagnostic_correct: 16, diagnostic_unattempted: 0, recheck_correct: 3, recheck_total: 4, total_score: 190 }),
    // 2. Level 1 again, completed: 8/8, 19/24, recheck 2/3
    attempt({ date: day(5), level: 1, warmup_correct: 8, diagnostic_correct: 19, diagnostic_unattempted: 0, recheck_correct: 2, recheck_total: 3, total_score: 210 }),
    // 3-4. Level 2, two restarts 3 minutes apart, diagnostic never started
    attempt({ date: day(9, 16, 0), level: 2, warmup_correct: 5, diagnostic_correct: 0, diagnostic_unattempted: 24 }),
    attempt({ date: day(9, 16, 3), level: 2, warmup_correct: 6, diagnostic_correct: 0, diagnostic_unattempted: 24 }),
    // 5. Level 2, completed: 6/8, 15/24, recheck 4/6
    attempt({ date: day(12), level: 2, warmup_correct: 6, diagnostic_correct: 15, diagnostic_unattempted: 0, recheck_correct: 4, recheck_total: 6, total_score: 190 }),
    // 6. Level 3, diagnostic submitted with 9 of 24 answered (6 right)
    attempt({ date: day(20, 17, 0), level: 3, warmup_correct: 5, diagnostic_correct: 6, diagnostic_unattempted: 15, total_score: 60 }),
    // 7. Level 3, latest: warm-up 2/8 then left before the diagnostic
    attempt({ date: day(20, 17, 4), level: 3, warmup_correct: 2, diagnostic_correct: 0, diagnostic_unattempted: 24 })
];

// The old page's arithmetic, kept only to produce the "before" column of the example.
function oldHeadline(attempts) {
    const pct = (c, t) => (t ? Math.round((c / t) * 100) : 0);
    const rows = attempts.map((a) => pct(
        a.warmup_correct + a.diagnostic_correct + a.recheck_correct,
        a.warmup_total + a.diagnostic_total + a.recheck_total
    ));
    const latest = rows[rows.length - 1];
    const previous = rows[rows.length - 2];
    return {
        attempts: rows.length,
        latest,
        changeVsPrevious: latest - previous,
        average: Math.round(rows.reduce((s, v) => s + v, 0) / rows.length),
        best: Math.max(...rows),
        first: rows[0],
        trend: rows
    };
}

module.exports = { KIRAN, oldHeadline };
