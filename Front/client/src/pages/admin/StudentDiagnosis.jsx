import { useState } from 'react';
import { formatDateTime } from './adminCourses';
import { DIAGNOSIS_STATUS } from './mathGaps';
import { INTERVENTION_RULE, TREND_RULE } from '../../shared/attemptMetrics';
import TopicBubbleMap from './TopicBubbleMap';
import './insights.css';

// Report for one student: overall status (with the rule that produced it), a one-line verdict and
// the topic risk map. Everything comes from the page's shared report (shared/attemptMetrics.js).
export default function StudentDiagnosis({ report, catalog, username }) {
  const status = DIAGNOSIS_STATUS[report.intervention.status];
  const { summary, chapters, threshold } = report;
  const last = summary.latest;
  const firstName = (username || 'This student').split(' ')[0];
  const gradeList = [...new Set(report.entries.map((a) => a.grade).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((g) => String(g).replace(/^grade-/, ''));
  const gradeText = gradeList.length ? `Grade${gradeList.length > 1 ? 's' : ''} ${gradeList.join(', ')}` : '';
  // Collapsed by default: the header (title + status) is a button that opens the full report.
  const [open, setOpen] = useState(false);

  return (
    <div className={`adm-panel dx band-${status.tone} ${open ? 'is-open' : 'is-collapsed'}`}>
      <button type="button" className="dx-head dx-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="dx-body">
        <div>
          <div className="dx-eyebrow">Diagnostic report · Mathematics{gradeText ? ` · ${gradeText}` : ''}</div>
          <h3 className="dx-title">Where {firstName} needs help</h3>
          <div className="dx-sub">
            Based on {summary.attempts} attempts ({summary.completed} completed) across {chapters.attempted} {chapters.attempted === 1 ? 'chapter' : 'chapters'}
            {' '}({chapters.withDiagnosticData} with diagnostic data)
            {' · '}last active {formatDateTime(last.date)} · gap = topic below {threshold}%
          </div>
        </div>
        <span className="dx-head-right">
          <span className={`dx-status status-${status.tone}`}>
            <i className={`bi ${status.icon}`}></i>{status.label}
          </span>
          <span className="dx-toggle-cta">
            {open ? 'Hide report' : 'View full report'}
            <i className={`bi ${open ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
          </span>
        </span>
      </button>

      {open && (
        <div id="dx-body" className="dx-body">
          <p className="dx-verdict"><strong>{firstName}</strong> {report.verdict}</p>

          <div className="dx-rule">
            <div className="dx-rule-head">
              <strong>Why “{status.label}”</strong>
              {report.intervention.reasons.length ? (
                <ul>{report.intervention.reasons.map((r) => <li key={r.text} className={`is-${r.level}`}>{r.text}</li>)}</ul>
              ) : <p className="mb-0">None of the conditions below apply.</p>}
            </div>
            <details>
              <summary>How this status is decided</summary>
              <p>{INTERVENTION_RULE.text.critical}</p>
              <p>{INTERVENTION_RULE.text.attention}</p>
              <p><strong>Trend:</strong> {TREND_RULE.text}</p>
              <p className="dx-rule-note">{INTERVENTION_RULE.text.note}</p>
            </details>
          </div>

          <TopicBubbleMap
            entries={report.entries}
            catalog={catalog}
            stats={{ warmup: report.warmup, diagnostic: report.diagnostic }}
            incomplete={report.unfinished}
            threshold={threshold}
          />
        </div>
      )}
    </div>
  );
}
