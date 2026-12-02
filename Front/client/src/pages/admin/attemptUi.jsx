import { STATUS, phaseDisplay } from '../../shared/attemptMetrics';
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
