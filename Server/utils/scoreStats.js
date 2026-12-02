// Server-side copy of the attempt rules in Front/client/src/shared/attemptMetrics.js (the server
// is deployed on its own and can't import frontend files). test/attemptMetrics.test.js checks
// that both copies give the same status and score for the same attempts. Rules: docs/METRICS.md.

const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);

// Diagnostic questions answered: total - diagnostic_unattempted (legacy attempts without the
// counter fall back to their answer rows, else count as fully answered).
function diagnosticAnswered(attempt) {
    const offered = num(attempt.diagnostic_total);
    let answered = offered;
    if (attempt.diagnostic_unattempted !== undefined && attempt.diagnostic_unattempted !== null) {
        answered = Math.max(0, offered - num(attempt.diagnostic_unattempted));
    } else {
        const rows = (attempt.answers || []).filter((x) => x.phase === 'diagnostic');
        if (rows.length) answered = rows.filter((x) => !x.skipped && !x.not_attempted).length;
    }
    return Math.min(answered, offered);
}

// completed | partial | abandoned (see attemptMetrics.js for the definitions).
function attemptStatus(attempt) {
    const answered = diagnosticAnswered(attempt);
    if (answered === 0) return 'abandoned';
    if (answered < num(attempt.diagnostic_total)) return 'partial';
    return 'completed';
}

// Percent correct over the questions actually answered (unanswered questions don't count as wrong).
function accuracyForAttempt(attempt) {
    const dAnswered = diagnosticAnswered(attempt);
    const correct = num(attempt.warmup_correct) + Math.min(num(attempt.diagnostic_correct), dAnswered) + num(attempt.recheck_correct);
    const answered = num(attempt.warmup_total) + dAnswered + num(attempt.recheck_total);
    return answered > 0 ? (correct / answered) * 100 : 0;
}

function accuracyForAssessment(assessment) {
    const total = assessment.questions.length;
    if (total === 0) return 0;
    const correct = assessment.questions.filter((q) => q.is_correct).length;
    return (correct / total) * 100;
}

module.exports = { attemptStatus, diagnosticAnswered, accuracyForAttempt, accuracyForAssessment };
