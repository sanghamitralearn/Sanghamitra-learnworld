import { useEffect, useMemo, useState } from 'react';
import { apiFetch } from '../../api/client';
import { currentAttempts } from '../../shared/attemptMetrics';
import {
  MIN_PATTERN_COUNT, MISTAKE_SORTS, RECHECK_STATUS, WHY_SOURCES, mistakeFamilies
} from '../../shared/mistakePatterns';
import './insights.css';

// The kinds of mistakes behind a student's wrong answers, from the latest attempt at each level.
// Specific bank labels are grouped into named families (shared/misconceptionTaxonomy.js) so a
// pattern can recur and be counted. Each card keeps the plain-language "Why" from the question
// bank, says where it comes from, shows whether the mistake came back in the recheck, and lets a
// teacher confirm or dismiss it. The fix is revealed on demand.
export default function MistakePatterns({ entries, studentId, demo }) {
  const [sort, setSort] = useState('important');
  const [reviews, setReviews] = useState({});
  const [saving, setSaving] = useState(null);
  const [saveError, setSaveError] = useState(null);

  useEffect(() => {
    if (!studentId || demo) return undefined;
    let cancelled = false;
    apiFetch(`/admin/students/${encodeURIComponent(studentId)}/pattern-reviews`)
      .then((r) => (r.ok ? r.json() : {}))
      .then((data) => { if (!cancelled) setReviews(data); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [studentId, demo]);

  const result = useMemo(() => mistakeFamilies(currentAttempts(entries), { reviews, sort }), [entries, reviews, sort]);
  const all = result.families;
  const mistakes = all.slice(0, 5);
  const [open, setOpen] = useState(() => new Set());
  const toggle = (id) => setOpen((s) => {
    const next = new Set(s);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  const review = async (familyId, status) => {
    const next = reviews[familyId]?.status === status ? null : status; // click again to undo
    setSaving(familyId);
    setSaveError(null);
    try {
      const res = await apiFetch(`/admin/students/${encodeURIComponent(studentId)}/pattern-reviews/${familyId}`, {
        method: 'PUT',
        body: JSON.stringify({ status: next })
      });
      if (!res.ok) throw new Error(String(res.status));
      setReviews((r) => {
        const copy = { ...r };
        if (next) copy[familyId] = { status: next, by: 'you', at: new Date().toISOString() }; else delete copy[familyId];
        return copy;
      });
    } catch {
      setSaveError(familyId);
    } finally {
      setSaving(null);
    }
  };

  return (
    <div className="adm-panel mp">
      <div className="mp-head">
        <div>
          <h2 className="mp-title"><i className="bi bi-bug-fill"></i> Mistake Patterns</h2>
          <p className="mp-sub">
            {all.length
              ? <>{result.wrong} wrong {result.wrong === 1 ? 'answer' : 'answers'} grouped into {all.length} mistake {all.length === 1 ? 'family' : 'families'} (from {result.labels} specific {result.labels === 1 ? 'label' : 'labels'}){all.length > mistakes.length ? ` · showing top ${mistakes.length}` : ''} · latest attempt at each level</>
              : 'No tagged mistakes in the latest attempts.'}
          </p>
        </div>
        {mistakes.length > 0 && (
          <div className="mp-actions">
            {mistakes.length > 1 && (
              <select
                className="adm-trend-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort mistake patterns"
                title={MISTAKE_SORTS[sort].hint}
              >
                {Object.entries(MISTAKE_SORTS).map(([id, s]) => <option key={id} value={id}>{s.label}</option>)}
              </select>
            )}
            {mistakes.length > 1 && (
              <button
                type="button"
                className="adm-btn adm-btn-light adm-btn-sm"
                onClick={() => setOpen(open.size === mistakes.length ? new Set() : new Set(mistakes.map((m) => m.id)))}
              >
                {open.size === mistakes.length ? 'Hide all fixes' : 'Show all fixes'}
              </button>
            )}
          </div>
        )}
      </div>

      {mistakes.length > 0 && (
        <div className="mp-grid">
          {mistakes.map((m) => {
            const isOpen = open.has(m.id);
            const src = WHY_SOURCES[m.source];
            const re = RECHECK_STATUS[m.recheck];
            const status = m.review?.status;
            return (
              <div key={m.id} className={`mp-card ${isOpen ? 'is-open' : ''} ${status === 'dismissed' ? 'is-dismissed' : ''}`}>
                <div className="mp-card-top">
                  <span className="mistake-tag-pill">{m.name}</span>
                  <span className="mp-count" title={`${m.count} wrong ${m.count === 1 ? 'answer' : 'answers'}`}>{m.count}×</span>
                </div>
                <div className="mp-badges">
                  {!m.recurring && <span className="mp-badge tone-muted" title={`A family needs ${MIN_PATTERN_COUNT}+ wrong answers to count as a pattern`}>Seen once</span>}
                  <span className={`mp-badge tone-${re.tone}`}><i className={`bi ${re.icon}`} aria-hidden="true"></i>{re.label}</span>
                  {status && (
                    <span className={`mp-badge ${status === 'confirmed' ? 'tone-blue' : 'tone-muted'}`}>
                      {status === 'confirmed' ? 'Confirmed by teacher' : 'Dismissed by teacher'}
                    </span>
                  )}
                </div>
                {m.why && (
                  <p className="mp-why">
                    <strong>Why:</strong> {m.why}{' '}
                    <span className="mp-source" title={src.hint}>
                      ({m.source === 'model-inferred' ? 'likely reason' : 'from a designed wrong answer'}{m.mixedSources ? '; some inferred' : ''})
                    </span>
                  </p>
                )}
                {m.subtypes.length > 1 && (
                  <p className="mp-subtypes">
                    <span className="ins-mini-label">Includes</span>{' '}
                    {m.subtypes.slice(0, 4).map((s) => `${s.tag}${s.count > 1 ? ` ×${s.count}` : ''}`).join(' · ')}
                    {m.subtypes.length > 4 ? ` · +${m.subtypes.length - 4} more` : ''}
                  </p>
                )}
                <div className="mp-card-foot">
                  <small className="mp-chapters"><i className="bi bi-journal-text"></i> {m.chapters.join(', ')}</small>
                  {m.fix && (
                    <button type="button" className="mp-fix-btn" onClick={() => toggle(m.id)} aria-expanded={isOpen}>
                      <i className={`bi ${isOpen ? 'bi-eye-slash' : 'bi-lightbulb-fill'}`}></i>
                      {isOpen ? 'Hide fix' : 'Show fix'}
                    </button>
                  )}
                  {m.fix && isOpen && (
                    <p className="mp-fix">
                      <strong>Fix:</strong> {m.fix}
                      {m.familyFix && m.familyFix !== m.fix && <><br /><span className="mp-family-fix">In general: {m.familyFix}</span></>}
                    </p>
                  )}
                </div>
                {!demo && studentId && (
                  <div className="mp-review" role="group" aria-label={`Teacher review of ${m.name}`}>
                    <button type="button" className={`mp-review-btn ${status === 'confirmed' ? 'is-on' : ''}`} aria-pressed={status === 'confirmed'}
                      disabled={saving === m.id} onClick={() => review(m.id, 'confirmed')}>
                      <i className="bi bi-check-lg" aria-hidden="true"></i> Confirm
                    </button>
                    <button type="button" className={`mp-review-btn ${status === 'dismissed' ? 'is-on' : ''}`} aria-pressed={status === 'dismissed'}
                      disabled={saving === m.id} onClick={() => review(m.id, 'dismissed')}>
                      <i className="bi bi-x-lg" aria-hidden="true"></i> Dismiss
                    </button>
                    {saveError === m.id && <small className="text-danger">Couldn&apos;t save</small>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
