import { EXIT_LABELS, GUESS_RULE, STATUS, phaseDisplay } from '../../shared/attemptMetrics';
import { scoreTone } from './adminCourses';

// Completed / Partial / Abandoned chip. Colour is never the only signal: each has an icon and a word.
const STATUS_ICON = { completed: 'bi-check-circle-fill', partial: 'bi-circle-half', abandoned: 'bi-dash-circle' };

export function StatusChip({ status, title }) {
  if (!status) return null;
  return (
    <span className={`adm-status-chip status-${status}`} title={title}>
      <i className={`bi ${STATUS_ICON[status]}`} aria-hidden="true"></i>{STATUS[status].label}
    </span>
  );
}

// Timing for one attempt: median seconds per diagnostic answer, a "very fast" flag, and for an
// unfinished attempt how far the student got and why they left (when known).
export function TimingCell({ attempt }) {
  const t = attempt.timing;
  if (!t) return <span className="adm-muted-cell">—</span>;
  const unfinished = attempt.status !== 'completed';
  const offered = attempt.phases?.diagnostic.offered || 0;
  return (
    <span className="adm-timing">
      {t.medianSeconds !== null ? <span title="Median seconds per diagnostic answer">{t.medianSeconds}s/q</span> : <span className="adm-muted-cell">no timing</span>}
      {t.possibleGuessing && (
        <span className="adm-fast-chip" title={GUESS_RULE.text}>
          <i className="bi bi-lightning-charge-fill" aria-hidden="true"></i>{t.fast} under {GUESS_RULE.seconds}s
        </span>
      )}
      {unfinished && (t.lastQuestionReached > 0 || t.exitReason) && (
        <small className="adm-exit">
          {t.lastQuestionReached > 0 ? `reached Q${t.lastQuestionReached}${offered ? `/${offered}` : ''}` : ''}
          {t.exitReason ? `${t.lastQuestionReached > 0 ? ' · ' : ''}${EXIT_LABELS[t.exitReason] || t.exitReason}` : ''}
        </small>
      )}
      {t.errors > 0 && <small className="adm-exit text-danger" title="Save errors were logged for this attempt">{t.errors} save error{t.errors === 1 ? '' : 's'}</small>}
    </span>
  );
}

// One phase of a maths attempt: "6/8", "Not reached" or "Not needed (≥90%)".
// The score is correct out of answered; if some questions went unanswered, that is shown too.
export function PhaseCell({ attempt, phase }) {
  const d = phaseDisplay(attempt, phase);
  if (d.kind === 'not-needed') return <span className="adm-score tone-high">{d.label}</span>;
  if (d.kind === 'not-reached') return <span className="adm-not-reached">{d.label}</span>;
  return (
    <span className={`adm-score tone-${scoreTone(d.percent)}`} title={d.answered < d.offered ? `${d.answered} of ${d.offered} answered` : undefined}>
      {d.correct}/{d.answered}
      {d.answered < d.offered && <small className="adm-answered-of"> ({d.answered} of {d.offered} answered)</small>}
    </span>
  );
}
