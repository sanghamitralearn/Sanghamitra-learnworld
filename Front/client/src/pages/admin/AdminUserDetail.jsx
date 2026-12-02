import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { apiFetch } from '../../api/client';
import TrendChart from '../../components/admin/TrendChart';
import {
  entriesFor, findCourse, formatDateTime, fullTests, gradeNumber, isExamCourse, loadSections, moduleAttempts, percentOf, scoreTone
} from './adminCourses';
import { ScoreText } from './AdminCourseDashboard';
import StudentDiagnosis from './StudentDiagnosis';
import MistakePatterns from './MistakePatterns';
import { loadMathCatalog } from './mathGaps';
import MaskedEmail from './MaskedEmail';
import { PhaseCell, StatusChip, TimingCell } from './attemptUi';
import {
  DEFAULT_THRESHOLD, EXIT_LABELS, GUESS_RULE, STATUS, isCompleted, pointsDisplay, studentReport
} from '../../shared/attemptMetrics';
import './admin.css';

const SECTION_COLORS = ['#15803d', '#1e40af', '#ea580c', '#0891b2', '#be185d'];

export default function AdminUserDetail() {
  const [searchParams] = useSearchParams();
  const requested = searchParams.get('course') || searchParams.get('subject');
  const key = findCourse(requested) ? requested : 'maths';
  const course = findCourse(key);
  const exam = isExamCourse(key);
  // Opaque student ID (UUID). Emails never appear in this page's URL or its API calls.
  const studentId = searchParams.get('student') || '';

  const [data, setData] = useState(null);
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [review, setReview] = useState(null);
  const reviewRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      setReview(null);
      try {
        // Start the topic-name catalog alongside the scores (it's cached for the diagnostic report).
        if (key === 'maths') loadMathCatalog();
        const response = await apiFetch(`/admin/students/${encodeURIComponent(studentId)}/${key === 'maths' ? 'math' : 'exams'}`);
        if (response.status === 404) {
          if (!cancelled) setData(null);
          return;
        }
        if (!response.ok) throw new Error('Failed to load user detail');
        const json = await response.json();
        const nextSections = exam ? await loadSections(key, entriesFor(key, json)) : [];
        if (!cancelled) {
          setData(json);
          setSections(nextSections);
        }
      } catch (err) {
        console.error('Error loading user detail:', err);
        if (!cancelled) setError('Failed to load this user\'s results.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    if (studentId) load();
    else setLoading(false);
    return () => {
      cancelled = true;
    };
  }, [key, exam, studentId]);

  useEffect(() => {
    if (review) reviewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [review]);

  const [catalog, setCatalog] = useState(null);
  useEffect(() => {
    if (key !== 'maths') return undefined;
    let cancelled = false;
    loadMathCatalog().then((c) => { if (!cancelled) setCatalog(c); });
    return () => { cancelled = true; };
  }, [key]);

  const entries = useMemo(() => (data ? entriesFor(key, data) : []), [data, key]);
  const fulls = useMemo(() => (exam ? fullTests(entries) : entries), [entries, exam]);
  const latestFull = fulls[fulls.length - 1] || null;
  const headline = latestFull || entries[entries.length - 1] || null;
  const headlinePct = headline ? percentOf(headline.correct, headline.total) ?? 0 : 0;
  // Maths: every number on the page comes from this one report (shared/attemptMetrics.js).
  const report = useMemo(() => (!exam && entries.length ? studentReport(entries, catalog, { threshold: DEFAULT_THRESHOLD }) : null), [exam, entries, catalog]);

  return (
    <section className="adm-page">
      <div className="container-fluid adm-wrap">
        <div className="adm-head-actions mb-3">
          <Link to="/admin" className="adm-btn adm-btn-dark">&larr; Admin Home</Link>
          <Link to={`/admin/course/${key}`} className="adm-btn adm-btn-light">&larr; Back to List</Link>
        </div>

        {loading && <p>Loading&hellip;</p>}
        {error && <p className="text-danger">{error}</p>}
        {!loading && !error && !entries.length && (
          <div className="adm-panel adm-panel-pad">No {course.label} attempts recorded for this student yet.</div>
        )}

        {!loading && !error && entries.length > 0 && (
          <>
            <div className="adm-panel adm-panel-pad adm-panel-accent">
              <div className="adm-detail-title">
                Student Details: <span>{data.username}</span>
              </div>
              <div className={`adm-detail-grid${exam ? '' : ' adm-detail-grid-3'}`}>
                <div>
                  <div className="adm-detail-label">Student Information</div>
                  <p>Email: <MaskedEmail studentId={data.studentId} masked={data.emailMasked} /></p>
                  <p>Name: <strong>{data.username}</strong></p>
                </div>
                {!exam ? (
                  <>
                  <MathHeadline report={report} />
                  <LatestScoreCard summary={report.summary} />
                  </>
                ) : (
                <div>
                  <div className="adm-detail-label">Performance Summary</div>
                  <p>Total Submissions: <strong>{entries.length}</strong></p>
                  <p>
                    {exam ? 'Latest Full Test' : 'Latest Score'}:{' '}
                    {headline && (exam ? latestFull : true) ? (
                      <>
                        <span className={`adm-score tone-${scoreTone(headlinePct)}`}>{headline.correct}</span>
                        {' '}/ {headline.total} ({headlinePct}%)
                      </>
                    ) : '—'}
                  </p>
                </div>
                )}
              </div>
            </div>

            {!exam ? <MistakePatterns entries={report.entries} studentId={data.studentId} demo={!!data.demo} /> : (
            <div className="adm-banner">
              <div>
                <h2>{exam && latestFull ? 'Combined Score' : 'Latest Score'}</h2>
                <p className="adm-banner-sub">{bannerSubtitle(key, course, headline, latestFull, sections)}</p>
                <p className="adm-banner-note">{entries.length} total attempts{exam ? ' across all sections' : ''}</p>
              </div>
              <div className="adm-ring-wrap">
                <div className="adm-ring">
                  <strong>{headline.correct}</strong>
                  <span>{headline.total}</span>
                </div>
                <div className="adm-ring-pct">{headlinePct}%</div>
              </div>
            </div>
            )}

            {exam ? (
              <ExamSections
                course={course}
                entries={entries}
                fulls={fulls}
                latestFull={latestFull}
                sections={sections}
                onReview={setReview}
              />
            ) : (
              <MathSections report={report} catalog={catalog} username={data.username} onReview={setReview} />
            )}

            {review && (
              <div className="adm-panel mt-4" ref={reviewRef}>
                <div className="adm-panel-head">
                  <span>
                    Question Review &middot; {reviewTitle(key, review)}
                    <small className="adm-muted-cell ms-2">{formatDateTime(review.date)}</small>
                  </span>
                  <button type="button" className="adm-btn adm-btn-light adm-btn-sm" onClick={() => setReview(null)}>
                    Close &times;
                  </button>
                </div>
                <div className="adm-panel-pad table-responsive">
                  {exam ? <ExamAnswerBreakdown attempt={review} /> : <MathAnswerBreakdown attempt={review} />}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

function bannerSubtitle(key, course, headline, latestFull, sections) {
  if (key === 'maths') return `${headline.chapter_name} · Grade ${gradeNumber(headline.grade)} · Level ${headline.level}`;
  if (latestFull) return `${sections.map((s) => s.name).join(' + ')} · Full ${course.label} Test`;
  return `${headline.exam_label || headline.exam} · ${headline.section_name || 'Module'} practice`;
}

function reviewTitle(key, attempt) {
  if (key === 'maths') return `${attempt.chapter_name} — Level ${attempt.level}`;
  return `${attempt.exam_label || attempt.exam} — ${attempt.scope === 'full' ? 'Full test' : attempt.section_name}`;
}

function sectionResult(attempt, code) {
  return (attempt.section_results || []).find((s) => s.section === code) || null;
}

function ScoreHeader({ correct, total }) {
  const pct = percentOf(correct, total) ?? 0;
  return (
    <div className="adm-score-header">
      <div>
        <span className={`adm-score-big tone-${scoreTone(pct)}`}>{correct}</span>
        <span className="adm-score-of"> / {total}</span>
      </div>
      <span className={`adm-pct-badge tone-${scoreTone(pct)}`}>{pct}%</span>
    </div>
  );
}

function ExamSections({ course, entries, fulls, latestFull, sections, onReview }) {
  const practice = useMemo(() => sections
    .map((s) => ({ ...s, attempts: moduleAttempts(entries, s.code) }))
    .filter((s) => s.attempts.length > 0), [entries, sections]);
  const latestPractice = practice.map((s) => s.attempts[s.attempts.length - 1]);
  const practiceCorrect = latestPractice.reduce((sum, a) => sum + a.correct, 0);
  const practiceTotal = latestPractice.reduce((sum, a) => sum + a.total, 0);

  // Practice history: every module attempt in date order, numbered within its section.
  const history = useMemo(() => {
    const counters = {};
    return entries
      .filter((a) => a.scope === 'module')
      .map((a) => ({ attempt: a, number: (counters[a.section] = (counters[a.section] || 0) + 1) }));
  }, [entries]);

  const fullChart = useMemo(() => ({
    labels: fulls.map((_, i) => `S${i + 1}`),
    datasets: [{ label: 'Score', data: fulls.map((a) => a.percent), color: '#7c3aed' }]
  }), [fulls]);

  const practiceChart = useMemo(() => {
    const length = Math.max(0, ...practice.map((s) => s.attempts.length));
    return {
      labels: Array.from({ length }, (_, i) => `#${i + 1}`),
      datasets: practice.map((s, i) => ({
        label: s.name,
        data: s.attempts.map((a) => a.percent),
        color: SECTION_COLORS[i % SECTION_COLORS.length]
      }))
    };
  }, [practice]);

  return (
    <>
      <div className="adm-two-col">
        <div className="adm-panel adm-panel-pad">
          <div className="adm-card-head">
            <h3>Full {course.label} Test</h3>
            {latestFull && <ScoreHeader correct={latestFull.correct} total={latestFull.total} />}
          </div>
          {latestFull ? (
            <>
              {sections.map((s, i) => {
                const r = sectionResult(latestFull, s.code);
                return (
                  <div key={s.code} className="adm-section-row">
                    <span className="adm-section-name" style={{ color: SECTION_COLORS[i % SECTION_COLORS.length] }}>{s.name}</span>
                    {r ? <ScoreText correct={r.correct} total={r.total} /> : <ScoreText />}
                  </div>
                );
              })}
              <button type="button" className="adm-btn adm-btn-purple adm-btn-block" onClick={() => onReview(latestFull)}>
                View Full Analysis &rarr;
              </button>
              <div className="adm-card-foot">{fulls.length} attempts &middot; {formatDateTime(latestFull.date)}</div>
            </>
          ) : (
            <p className="adm-muted-cell mb-0">No full-length test taken yet.</p>
          )}
        </div>

        <div className="adm-panel adm-panel-pad">
          <div className="adm-card-head">
            <h3>Module Practice</h3>
            {practiceTotal > 0 && <ScoreHeader correct={practiceCorrect} total={practiceTotal} />}
          </div>
          {practice.length ? practice.map((s, i) => {
            const latest = s.attempts[s.attempts.length - 1];
            const wrong = latest.total - latest.correct - latest.unattempted;
            return (
              <div key={s.code} className="adm-section-row">
                <div>
                  <span className="adm-section-name" style={{ color: SECTION_COLORS[i % SECTION_COLORS.length] }}>{s.name}</span>
                  <span className="adm-att-chip">{s.attempts.length} att</span>
                  <div className="adm-section-meta">
                    <span className="tone-high">{latest.correct}✓</span>{' '}
                    <span className="tone-low">{wrong}✗</span>{' '}
                    <span>{latest.unattempted}—</span> &middot; acc {latest.percent}%
                  </div>
                </div>
                <div className="adm-section-right">
                  <ScoreText correct={latest.correct} total={latest.total} />
                  <button type="button" className="adm-btn adm-btn-blue adm-btn-xs" onClick={() => onReview(latest)}>
                    Analyze
                  </button>
                </div>
              </div>
            );
          }) : <p className="adm-muted-cell mb-0">No module practice yet.</p>}
        </div>
      </div>

      {fulls.length > 0 && (
        <>
          <h4 className="adm-insight-title">Full {course.label} Test — Insights</h4>
          <div className="adm-two-col">
            <div className="adm-panel">
              <div className="adm-panel-head adm-panel-head-sm">
                <span>Session History <small className="adm-muted-cell">({fulls.length} sessions)</small></span>
              </div>
              <div className="table-responsive adm-scroll">
                <table className="adm-table adm-table-compact">
                  <thead>
                    <tr>
                      <th>#</th>
                      {sections.map((s) => <th key={s.code}>{s.name}</th>)}
                      <th>Total</th>
                      <th>Date</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...fulls].reverse().map((a, idx) => (
                      <tr key={a._id || idx}>
                        <td>#{fulls.length - idx}</td>
                        {sections.map((s) => {
                          const r = sectionResult(a, s.code);
                          return <td key={s.code}>{r ? <ScoreText correct={r.correct} total={r.total} /> : <ScoreText />}</td>;
                        })}
                        <td><ScoreText correct={a.correct} total={a.total} /></td>
                        <td className="adm-muted-cell">{formatDateTime(a.date)}</td>
                        <td>
                          <button type="button" className="adm-icon-btn" onClick={() => onReview(a)} aria-label="Review questions">
                            <i className="bi bi-bar-chart-fill"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="adm-panel">
              <div className="adm-panel-head adm-panel-head-sm"><span>Score Trend (%)</span></div>
              <div className="adm-panel-pad">
                <TrendChart labels={fullChart.labels} datasets={fullChart.datasets} />
              </div>
            </div>
          </div>
        </>
      )}

      {history.length > 0 && (
        <>
          <h4 className="adm-insight-title adm-insight-title-dark">Module Practice — Insights</h4>
          <div className="adm-two-col">
            <div className="adm-panel">
              <div className="adm-panel-head adm-panel-head-sm"><span>Practice History</span></div>
              <div className="table-responsive adm-scroll">
                <table className="adm-table adm-table-compact">
                  <thead>
                    <tr>
                      <th>Section</th>
                      <th>#</th>
                      <th>Score</th>
                      <th>✓</th>
                      <th>✗</th>
                      <th>Acc</th>
                      <th>Date</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map(({ attempt: a, number }, idx) => (
                      <tr key={a._id || idx}>
                        <td className="adm-student-name">{a.section_name || a.section}</td>
                        <td>#{number}</td>
                        <td><ScoreText correct={a.correct} total={a.total} /></td>
                        <td className="tone-high">{a.correct}</td>
                        <td className="tone-low">{a.total - a.correct - a.unattempted}</td>
                        <td className={`tone-${scoreTone(a.percent)}`}>{a.percent}%</td>
                        <td className="adm-muted-cell">{formatDateTime(a.date)}</td>
                        <td>
                          <button type="button" className="adm-icon-btn" onClick={() => onReview(a)} aria-label="Review questions">
                            <i className="bi bi-bar-chart-fill"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="adm-panel">
              <div className="adm-panel-head adm-panel-head-sm"><span>Subject Score Trend (%)</span></div>
              <div className="adm-panel-pad">
                <TrendChart labels={practiceChart.labels} datasets={practiceChart.datasets} />
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

// Headline numbers at the top of the page. Averages and best use completed attempts only; the
// unfinished count and its caveat sit right beside them.
function MathHeadline({ report }) {
  const { summary: s, chapters } = report;
  return (
    <div>
      <div className="adm-detail-label">Performance Summary</div>
      <p>
        Attempts: <strong>{s.attempts}</strong>{' '}
        <small className="adm-muted-cell">({s.completed} completed · {s.partial} partial · {s.abandoned} abandoned)</small>
      </p>
      <p>Completion rate: <strong className={`tone-${scoreTone(s.completionRate)}`}>{s.completionRate ?? 0}%</strong> <small className="adm-muted-cell">of attempts completed</small></p>
      {s.unfinished > 0 && (
        <p className="adm-caveat" role="note">
          <i className="bi bi-hourglass-split" aria-hidden="true"></i>{' '}
          <strong>{s.unfinished} unfinished</strong> attempt{s.unfinished === 1 ? '' : 's'} left out of the scores below. Scores may understate what the student knows.
        </p>
      )}
      <p>Average score: <ScorePct value={s.average} /> <small className="adm-muted-cell">completed attempts</small></p>
      <p>Best score: <ScorePct value={s.best?.percent ?? null} /> <small className="adm-muted-cell">completed attempts</small></p>
      <p>
        Chapters attempted: <strong>{chapters.attempted}</strong>{' '}
        <small className="adm-muted-cell">({chapters.withDiagnosticData} with diagnostic data)</small>
      </p>
    </div>
  );
}

const ScorePct = ({ value }) => (value === null || value === undefined
  ? <strong className="tone-muted">n/a</strong>
  : <strong className={`tone-${scoreTone(value)}`}>{value}%</strong>);

// Latest attempt. A completed one is compared with the previous completed attempt; an unfinished
// one says so plainly instead of showing a collapse.
function LatestScoreCard({ summary: s }) {
  const latest = s.latest;
  const meta = (a) => (
    <div className="adm-latest-meta">
      <em><strong>{a.chapter_name}</strong> &middot; Grade {gradeNumber(a.grade)} &middot; Level {a.level}</em>
      <span>{formatDateTime(a.date)}</span>
    </div>
  );

  if (!s.latestIsCompleted) {
    const d = latest.phases.diagnostic;
    return (
      <div>
        <div className="adm-detail-label">Latest Attempt</div>
        <div className="adm-latest-focus focus-muted" aria-label="Latest attempt not completed">
          <div className="adm-latest-incomplete">
            <StatusChip status={latest.status} />
            <strong>Attempt not completed</strong>
          </div>
          <p className="adm-latest-note">
            Warm-up {latest.phases.warmup.correct}/{latest.phases.warmup.answered} ·{' '}
            {d.answered ? `Diagnostic ${d.answered} of ${d.offered} answered` : 'Diagnostic not submitted'}
            {latest.timing.lastQuestionReached > 0 && ` · reached question ${latest.timing.lastQuestionReached} of ${d.offered}`}
            {latest.timing.exitReason && ` · ${EXIT_LABELS[latest.timing.exitReason] || latest.timing.exitReason}`}
          </p>
          {meta(latest)}
          {s.latestCompleted && (
            <p className="adm-latest-last">
              Last completed: <ScorePct value={s.latestCompleted.percent} /> · {s.latestCompleted.chapter_name} L{s.latestCompleted.level} · {formatDateTime(s.latestCompleted.date)}
            </p>
          )}
        </div>
      </div>
    );
  }

  const change = s.change;
  return (
    <div>
      <div className="adm-detail-label">Latest Score</div>
      <div className={`adm-latest-focus focus-${scoreTone(latest.percent)}`} aria-label={`Latest score ${latest.correct} out of ${latest.answered} answered, ${latest.percent}%`}>
        <div className="adm-latest-big">
          <strong>{latest.correct}</strong>
          <span className="adm-latest-of">/ {latest.answered}</span>
          <span className={`adm-pct-badge tone-${scoreTone(latest.percent)}`}>{latest.percent}%</span>
        </div>
        {change !== null ? (
          <div className={`adm-latest-change ${change < 0 ? 'is-down' : change > 0 ? 'is-up' : ''}`}>
            <i className={`bi ${change < 0 ? 'bi-arrow-down-right' : change > 0 ? 'bi-arrow-up-right' : 'bi-dash'}`}></i>
            {change === 0 ? 'Same as' : `${Math.abs(change)} pts ${change < 0 ? 'lower than' : 'higher than'}`} the previous completed attempt ({s.previousCompleted.percent}%)
          </div>
        ) : <div className="adm-latest-change">First completed attempt</div>}
        {meta(latest)}
      </div>
    </div>
  );
}

function MathSections({ report, catalog, username, onReview }) {
  const { entries, summary: s } = report;
  const latest = s.latest;
  const [trendMetric, setTrendMetric] = useState('total');

  // Completed attempts form the trend line; unfinished ones are hollow points, not joined.
  const chart = useMemo(() => {
    const m = TREND_METRICS[trendMetric];
    const value = (a) => m.percent(a);
    return {
      labels: entries.map((_, i) => `A${i + 1}`),
      datasets: [
        {
          label: `${m.label} · completed`,
          data: entries.map((a) => (isCompleted(a) ? value(a) : null)),
          color: m.color,
          details: entries.map((a) => trendDetails(trendMetric, a))
        },
        {
          label: 'Not completed',
          hollow: true,
          data: entries.map((a) => (isCompleted(a) ? null : value(a))),
          color: '#64748b',
          details: entries.map((a) => [`Status: ${STATUS[a.status].label}`, ...trendDetails(trendMetric, a)])
        }
      ]
    };
  }, [entries, trendMetric]);

  return (
    <>
      <div className="adm-two-col">
        <div className="adm-panel adm-panel-pad">
          <div className="adm-card-head">
            <h3>Latest Attempt <StatusChip status={latest.status} /></h3>
            {latest.percent !== null && <ScoreHeader correct={latest.correct} total={latest.answered} />}
          </div>
          <div className="adm-section-row"><span className="adm-section-name">Warmup</span><PhaseCell attempt={latest} phase="warmup" /></div>
          <div className="adm-section-row"><span className="adm-section-name">Diagnostic</span><PhaseCell attempt={latest} phase="diagnostic" /></div>
          <div className="adm-section-row"><span className="adm-section-name">Recheck</span><PhaseCell attempt={latest} phase="recheck" /></div>
          <div className="adm-section-row"><span className="adm-section-name">Points</span><strong>{pointsDisplay(latest)}</strong></div>
          <button type="button" className="adm-btn adm-btn-purple adm-btn-block" onClick={() => onReview(latest)}>
            View Full Analysis &rarr;
          </button>
          <div className="adm-card-foot">{formatDateTime(latest.date)} · scores count answered questions only</div>
        </div>

        <div className="adm-panel adm-panel-pad">
          <div className="adm-card-head"><h3>Progress</h3><small className="adm-muted-cell">completed attempts only</small></div>
          <div className="adm-section-row">
            <span className="adm-section-name">Attempts</span>
            <span><strong>{s.attempts}</strong> <small className="adm-muted-cell">· {s.completed} completed · {s.unfinished} unfinished</small></span>
          </div>
          <div className="adm-section-row"><span className="adm-section-name">Best score</span><span className="adm-score"><ScorePct value={s.best?.percent ?? null} /></span></div>
          <div className="adm-section-row"><span className="adm-section-name">Average score</span><span className="adm-score"><ScorePct value={s.average} /></span></div>
          <div className="adm-section-row">
            <span className="adm-section-name">First &rarr; Latest</span>
            {s.first ? (
              <span>
                <ScorePct value={s.first.percent} />{' '}&rarr;{' '}<ScorePct value={s.latestCompleted.percent} />
              </span>
            ) : <span className="adm-not-reached">No completed attempt yet</span>}
          </div>
          <div className="adm-section-row">
            <span className="adm-section-name" title={GUESS_RULE.text}>Very fast answering</span>
            <span>{s.possibleGuessing ? <span className="adm-fast-chip"><i className="bi bi-lightning-charge-fill" aria-hidden="true"></i>{s.possibleGuessing} attempt{s.possibleGuessing === 1 ? '' : 's'}</span> : <span className="adm-muted-cell">not flagged</span>}</span>
          </div>
        </div>
      </div>

      <h4 className="adm-insight-title">Attempts — Insights</h4>
      <div className="adm-two-col">
        <div className="adm-panel">
          <div className="adm-panel-head adm-panel-head-sm">
            <span>Attempt History <small className="adm-muted-cell">({s.attempts} attempts · {s.unfinished} unfinished)</small></span>
          </div>
          <div className="table-responsive adm-scroll">
            <table className="adm-table adm-table-compact">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Chapter</th>
                  <th>Grade</th>
                  <th>Level</th>
                  <th>Status</th>
                  <th>Warmup</th>
                  <th>Diagnostic</th>
                  <th>Recheck</th>
                  <th>Points</th>
                  <th>Timing</th>
                  <th>Date</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {[...entries].reverse().map((a, idx) => (
                  <tr key={a._id || idx} className={isCompleted(a) ? '' : 'is-unfinished'}>
                    <td>#{entries.length - idx}</td>
                    <td>{a.chapter_name}</td>
                    <td>{gradeNumber(a.grade)}</td>
                    <td>{a.level}</td>
                    <td><StatusChip status={a.status} /></td>
                    <td><PhaseCell attempt={a} phase="warmup" /></td>
                    <td><PhaseCell attempt={a} phase="diagnostic" /></td>
                    <td><PhaseCell attempt={a} phase="recheck" /></td>
                    <td>{pointsDisplay(a)}</td>
                    <td><TimingCell attempt={a} /></td>
                    <td className="adm-muted-cell">{formatDateTime(a.date)}</td>
                    <td>
                      <button type="button" className="adm-icon-btn" onClick={() => onReview(a)} aria-label="Review questions">
                        <i className="bi bi-bar-chart-fill"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="adm-panel">
          <div className="adm-panel-head adm-panel-head-sm">
            <span>{TREND_METRICS[trendMetric].label} Score Trend (%)</span>
            <select
              className="adm-trend-select"
              value={trendMetric}
              onChange={(e) => setTrendMetric(e.target.value)}
              aria-label="Score to show"
            >
              {Object.entries(TREND_METRICS).map(([k, m]) => <option key={k} value={k}>{m.label}</option>)}
            </select>
          </div>
          <div className="adm-panel-pad">
            <TrendChart labels={chart.labels} datasets={chart.datasets} />
            <p className="adm-chart-note">
              The line joins completed attempts only. Open circles are unfinished attempts, scored on the questions answered; they are not part of the trend or the averages.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <StudentDiagnosis report={report} catalog={catalog} username={username} />
      </div>
    </>
  );
}

// Per-phase time in seconds. Older attempts saved before phase timers existed fall back to the
// per-question times (only recorded on timed diagnostics); 0 means "not recorded".
function phaseSeconds(a, phase) {
  const stored = a[`${phase}_time`];
  if (stored) return stored;
  return (a.answers || []).filter((x) => x.phase === phase).reduce((s, x) => s + (x.time_elapsed || 0), 0);
}

const timeText = (sec) => (sec > 0 ? formatDuration(sec) : 'not recorded');

// Percentages over answered questions (null = nothing answered in that phase, so no point).
const TREND_METRICS = {
  total: { label: 'Total', color: '#7c3aed', percent: (a) => a.percent },
  warmup: { label: 'Warmup', color: '#15803d', percent: (a) => a.warmupPercent },
  diagnostic: { label: 'Diagnostic', color: '#c2410c', percent: (a) => a.diagnosticPercent }
};

// Tooltip lines for one attempt: correct/answered and time spent, plus a per-phase breakdown for Total.
function trendDetails(metric, a) {
  const w = phaseSeconds(a, 'warmup');
  const d = phaseSeconds(a, 'diagnostic');
  const r = phaseSeconds(a, 'recheck');
  const date = `Date: ${formatDateTime(a.date)}`;
  const ph = a.phases;
  if (metric === 'warmup') return [`Correct: ${ph.warmup.correct}/${ph.warmup.answered}`, `Time: ${timeText(w)}`, date];
  if (metric === 'diagnostic') {
    return [`Correct: ${ph.diagnostic.correct}/${ph.diagnostic.answered} answered (of ${ph.diagnostic.offered})`, `Time: ${timeText(d)}`, date];
  }
  return [
    `Correct: ${a.correct}/${a.answered} answered`,
    ...(ph.diagnostic.answered < ph.diagnostic.offered ? [`Diagnostic: ${ph.diagnostic.answered} of ${ph.diagnostic.offered} answered`] : []),
    `Total time: ${timeText(w + d + r)}`,
    `  Warmup: ${timeText(w)}`,
    `  Diagnostic: ${timeText(d)}`,
    ...(a.recheck_total ? [`  Recheck: ${timeText(r)}`] : []),
    date
  ];
}

function formatDuration(seconds) {
  const s = Math.max(0, Math.round(seconds || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return h ? `${h}h ${m}m` : `${m}m ${s % 60}s`;
}

function ExamAnswerBreakdown({ attempt }) {
  const answers = attempt.answers || [];
  if (!answers.length) return <p className="text-muted mb-0">No question-level data recorded for this attempt.</p>;

  return (
    <>
      <p className="mb-2 small">
        <strong>Mode:</strong> <span className="text-capitalize">{attempt.mode}</span>
        {' · '}<strong>Time:</strong> {formatDuration(attempt.time_spent)}
        {' · '}<strong>Unanswered:</strong> {attempt.unattempted}
        {attempt.section_results?.length > 1 && (
          <>
            {' · '}<strong>By section:</strong>{' '}
            {attempt.section_results.map((s) => `${s.section}: ${s.correct}/${s.total} (${s.percent}%)`).join(' · ')}
          </>
        )}
      </p>
      <table className="table table-sm table-bordered mb-0 adm-breakdown">
        <thead>
          <tr>
            <th>Section</th>
            <th>Q</th>
            <th>Question</th>
            <th>Student&apos;s Answer</th>
            <th>Correct Answer</th>
            <th>Result</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {answers.map((ans, idx) => (
            <tr key={`${ans.item_id}-${idx}`}>
              <td>{ans.section}</td>
              <td>{ans.question_number ?? '—'}</td>
              <td>{ans.question_text || ans.item_id}</td>
              <td>{ans.skipped ? 'Not answered' : (ans.response_text || ans.response || '—')}</td>
              <td>{ans.correct_text || '—'}</td>
              <td>
                <span className={`result-pill ${ans.is_correct ? 'result-pill-correct' : 'result-pill-incorrect'}`}>
                  <i className={`bi ${ans.is_correct ? 'bi-check-circle-fill' : 'bi-x-circle-fill'}`}></i>
                  {ans.is_correct ? 'Correct' : ans.skipped ? 'Skipped' : 'Incorrect'}
                </span>
              </td>
              <td>{ans.time_elapsed ? `${ans.time_elapsed}s` : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

// "8s", "45s", "1m 05s", "12m 30s" — per-question and phase times in the question review.
function formatSeconds(seconds) {
  const s = Math.max(0, Math.round(seconds || 0));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ${String(s % 60).padStart(2, '0')}s`;
  return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;
}

function MathAnswerBreakdown({ attempt }) {
  const answers = attempt?.answers;
  if (!answers?.length) return <p className="text-muted mb-0">No question-level data recorded for this attempt.</p>;

  const reached = answers.filter((a) => !a.not_attempted);
  const correct = answers.filter((a) => a.is_correct).length;
  const wrong = reached.filter((a) => !a.is_correct && !a.skipped).length;

  // Time: per phase (active seconds), and per answered question.
  const timed = answers.filter((a) => a.time_elapsed > 0 && !a.skipped && !a.not_attempted);
  const avg = timed.length ? timed.reduce((s, a) => s + a.time_elapsed, 0) / timed.length : null;
  const slowest = timed.reduce((m, a) => (!m || a.time_elapsed > m.time_elapsed ? a : m), null);
  const phases = ['warmup', 'diagnostic', 'recheck']
    .map((p) => ({ p, label: { warmup: 'Warm-up', diagnostic: 'Diagnostic', recheck: 'Recheck' }[p], sec: phaseSeconds(attempt, p) }))
    .filter((x) => x.sec > 0);
  const total = phases.reduce((s, x) => s + x.sec, 0);

  return (
    <>
    <p className="mb-2 small">
      <strong>Answered:</strong> {reached.length - reached.filter((a) => a.skipped).length} of {answers.length}
      {' · '}<span className="tone-high"><strong>Correct:</strong> {correct}</span>
      {' · '}<span className="tone-low"><strong>Wrong:</strong> {wrong}</span>
      {' · '}<strong>Not attempted / skipped:</strong> {answers.length - correct - wrong}
    </p>
    <p className="mb-2 small adm-time-summary">
      <i className="bi bi-stopwatch" aria-hidden="true"></i>{' '}
      <strong>Time taken:</strong>{' '}
      {phases.length
        ? <>{phases.map((x) => `${x.label} ${formatSeconds(x.sec)}`).join(' · ')} · <strong>Total {formatSeconds(total)}</strong></>
        : 'not recorded'}
      {avg !== null && <>{' · '}<strong>Average per question:</strong> {formatSeconds(avg)}</>}
      {slowest && <>{' · '}<strong>Slowest:</strong> {formatSeconds(slowest.time_elapsed)}</>}
      {!timed.length && <span className="adm-muted-cell"> · per-question time is recorded for attempts made after this update</span>}
    </p>
    <table className="table table-sm table-bordered mb-0 adm-breakdown">
      <thead>
        <tr>
          <th>Phase</th>
          <th>Cluster</th>
          <th>Question</th>
          <th>Your Answer</th>
          <th>Correct Answer</th>
          <th>Result</th>
          <th>Why they got it wrong</th>
          <th>Time</th>
          <th>Points</th>
        </tr>
      </thead>
      <tbody>
        {answers.map((ans, idx) => (
          <tr key={`${ans.item_id}-${idx}`}>
            <td>{ans.phase}</td>
            <td>{ans.cluster}</td>
            <td>{ans.question_text || ans.item_id}</td>
            <td>{ans.not_attempted ? 'Not attempted' : ans.skipped ? 'Skipped' : (ans.chosen_text ?? '—')}</td>
            <td>{ans.correct_text ?? '—'}</td>
            <td>
              {ans.skipped ? (
                <span className="result-pill result-pill-muted">
                  <i className="bi bi-dash-circle"></i>
                  {ans.not_attempted ? 'Not attempted' : 'Skipped'}
                </span>
              ) : (
                <span className={`result-pill ${ans.is_correct ? 'result-pill-correct' : 'result-pill-incorrect'}`}>
                  <i className={`bi ${ans.is_correct ? 'bi-check-circle-fill' : 'bi-x-circle-fill'}`}></i>
                  {ans.is_correct ? 'Correct' : 'Incorrect'}
                </span>
              )}
            </td>
            <td className="mistake-detail-cell">
              {!ans.is_correct && ans.mistake_tag && (
                <span className="mistake-tag-pill">{ans.mistake_tag}</span>
              )}
              {!ans.is_correct && ans.mistake_description && (
                <div className="mistake-description"><strong>What:</strong> {ans.mistake_description}</div>
              )}
              {!ans.is_correct && ans.mistake_why && (
                <div className="mistake-why">
                  <strong>Why:</strong> {ans.mistake_why}{' '}
                  <small className="mp-source">({ans.mistake_source === 'model-inferred' ? 'likely reason' : 'from a designed wrong answer'})</small>
                </div>
              )}
              {!ans.is_correct && ans.mistake_fix && (
                <div className="mistake-fix"><strong>Fix:</strong> {ans.mistake_fix}</div>
              )}
              {(ans.is_correct || (!ans.mistake_tag && !ans.mistake_description && !ans.mistake_why && !ans.mistake_fix)) && '—'}
            </td>
            <td className="text-nowrap">
              {ans.time_elapsed > 0 ? (
                <>
                  <span title={`${ans.time_elapsed} seconds`}>{formatSeconds(ans.time_elapsed)}</span>
                  {ans.time_elapsed < GUESS_RULE.seconds && !ans.skipped && (
                    <i className="bi bi-lightning-charge-fill adm-fast-icon" title={`Answered in under ${GUESS_RULE.seconds} seconds`} aria-label="very fast"></i>
                  )}
                </>
              ) : '—'}
            </td>
            <td>{ans.points_awarded}</td>
          </tr>
        ))}
      </tbody>
    </table>
    </>
  );
}
