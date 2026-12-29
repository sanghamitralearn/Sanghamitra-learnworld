import { Fragment, useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { apiFetch } from '../../api/client';
import {
  courseStudents, findCourse, formatDateTime, gradeNumber, isExamCourse, latestWhere, loadSections, percentOf, recentAttempts, scoreTone, studentUrl
} from './adminCourses';
import { PhaseCell, StatusChip } from './attemptUi';
import { isCompleted } from '../../shared/attemptMetrics';
import './admin.css';

export function ScoreText({ correct, total }) {
  if (total === undefined || total === null) return <span className="adm-score tone-muted">—</span>;
  return <span className={`adm-score tone-${scoreTone(percentOf(correct, total))}`}>{correct}/{total}</span>;
}

function StudentName({ student }) {
  return (
    <>
      <div className="adm-student-name">{student.username}</div>
      <div className="adm-student-email">{student.emailMasked}</div>
    </>
  );
}

function ViewButton({ student, onOpen }) {
  if (!student.studentId) {
    return <span className="adm-muted-cell" title="Scores exist but no login account matches them">No account</span>;
  }
  return (
    <button type="button" className="adm-btn adm-btn-blue adm-btn-sm" onClick={(e) => { e.stopPropagation(); onOpen(student.studentId); }}>
      View &rarr;
    </button>
  );
}

function AttemptCells({ attempt, activeAt, note }) {
  return (
    <>
      <td>
        <div>{attempt.chapter_name}</div>
        <div className="adm-muted-cell">Grade {gradeNumber(attempt.grade)} &middot; Level {attempt.level}</div>
        {note}
      </td>
      <td><StatusChip status={attempt.status} /></td>
      <td><PhaseCell attempt={attempt} phase="warmup" /></td>
      <td><PhaseCell attempt={attempt} phase="diagnostic" /></td>
      <td><PhaseCell attempt={attempt} phase="recheck" /></td>
      <td className="adm-muted-cell">{formatDateTime(activeAt)}</td>
    </>
  );
}

// One student: their latest attempt, and on click all their earlier ones in the same columns.
// If the latest is unfinished, the last completed exam is named too, so a finished exam is never
// hidden just because the student has started another one.
function MathStudentRows({ student, open, onToggle, onOpen }) {
  const [latest, ...older] = recentAttempts(student);
  const lastDone = isCompleted(latest.attempt) ? null : older.find((r) => isCompleted(r.attempt));
  const count = older.length + 1;
  return (
    <Fragment>
      <tr className={`${older.length ? 'adm-row-toggle' : ''} ${open ? 'is-open' : ''}`} onClick={older.length ? onToggle : undefined}>
        <td>
          <StudentName student={student} />
          {older.length > 0 ? (
            <button type="button" className="adm-attempts-toggle" aria-expanded={open}
              onClick={(e) => { e.stopPropagation(); onToggle(); }}>
              <i className={`bi bi-chevron-${open ? 'up' : 'down'}`} aria-hidden="true"></i> {open ? 'Hide' : 'Show all'} {count} attempts
            </button>
          ) : <div className="adm-muted-cell">1 attempt</div>}
        </td>
        <AttemptCells attempt={latest.attempt} activeAt={latest.activeAt} note={lastDone && !open && (
          <div className="adm-last-done">
            <i className="bi bi-check-circle-fill" aria-hidden="true"></i> Last completed: {lastDone.attempt.chapter_name} L{lastDone.attempt.level} &middot; {formatDateTime(lastDone.activeAt)}
          </div>
        )} />
        <td><ViewButton student={student} onOpen={onOpen} /></td>
      </tr>
      {open && older.map((r) => (
        <tr key={r.key} className="adm-row-older">
          <td className="adm-muted-cell">{student.username}</td>
          <AttemptCells attempt={r.attempt} activeAt={r.activeAt} />
          <td></td>
        </tr>
      ))}
    </Fragment>
  );
}
const SUBTITLES = {
  maths: 'Monitor warmup, diagnostic & recheck performance'
};

export default function AdminCourseDashboard() {
  const { course: key } = useParams();
  const course = findCourse(key);
  const exam = isExamCourse(key);
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openRows, setOpenRows] = useState(() => new Set());

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await apiFetch('/admin/scores');
      if (!response.ok) throw new Error('Failed to load admin data');
      const rows = courseStudents({ math: [], exams: [], ...(await response.json()) }, key);
      setStudents(rows);
      setSections(exam ? await loadSections(key, rows.flatMap((r) => r.entries)) : []);
      setError(null);
    } catch (err) {
      console.error('Error loading course dashboard:', err);
      setError('Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, [key, exam]);

  useEffect(() => {
    if (course) load();
  }, [course, load]);

  if (!course) {
    return (
      <section className="adm-page">
        <div className="container py-5">
          <p>Unknown course.</p>
          <Link to="/admin" className="adm-btn adm-btn-dark">&larr; Admin</Link>
        </div>
      </section>
    );
  }

  const allEntries = students.flatMap((s) => s.entries);
  // Maths: averages use completed attempts only (shared/attemptMetrics.js); unfinished are counted apart.
  const scored = exam ? allEntries : allEntries.filter(isCompleted);
  const unfinished = exam ? 0 : allEntries.length - scored.length;
  const avg = scored.length ? Math.round(scored.reduce((sum, a) => sum + a.percent, 0) / scored.length) : null;
  const toggleRow = (rowKey) => setOpenRows((prev) => {
    const next = new Set(prev);
    if (!next.delete(rowKey)) next.add(rowKey);
    return next;
  });
  const openStudent = (studentId) => navigate(studentUrl(studentId, key));

  return (
    <section className="adm-page">
      <div className="container-fluid adm-wrap">
        <div className="adm-page-head">
          <div>
            <h1 className="adm-page-title">{course.label} Dashboard</h1>
            <p className="adm-page-subtitle">
              {SUBTITLES[key] || `Monitor Full ${course.label} Test & module practice performance`}
            </p>
          </div>
          <div className="adm-head-actions">
            <Link to="/admin" className="adm-btn adm-btn-dark">&larr; Admin</Link>
            <button type="button" className="adm-btn adm-btn-blue" onClick={load} disabled={loading}>
              <i className="bi bi-arrow-clockwise"></i> Refresh
            </button>
          </div>
        </div>

        {error && <p className="text-danger">{error}</p>}

        <div className="adm-stat-row">
          <div className="adm-stat-card">
            <div className="adm-stat-icon tone-blue"><i className="bi bi-people-fill"></i></div>
            <div>
              <div className="adm-stat-value">{students.length}</div>
              <div className="adm-stat-label">Total Students</div>
            </div>
          </div>
          <div className="adm-stat-card">
            <div className="adm-stat-icon tone-green"><i className="bi bi-bar-chart-fill"></i></div>
            <div>
              <div className="adm-stat-value">{avg === null ? 'n/a' : `${avg}%`}</div>
              <div className="adm-stat-label">Average Score{exam ? '' : ' (completed attempts)'}</div>
            </div>
          </div>
          <div className="adm-stat-card">
            <div className="adm-stat-icon tone-orange"><i className="bi bi-journals"></i></div>
            <div>
              <div className="adm-stat-value">{allEntries.length}</div>
              <div className="adm-stat-label">Total Submissions{unfinished ? ` · ${unfinished} unfinished` : ''}</div>
            </div>
          </div>
        </div>

        <div className="adm-panel">
          <div className="adm-panel-head">
            <span>Recent Exam Activity</span>
            <span className="adm-pill-blue">{students.length} {students.length === 1 ? 'student' : 'students'}</span>
          </div>
          <div className="table-responsive">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Student</th>
                  {exam ? (
                    <>
                      <th>Full Test</th>
                      {sections.map((s) => <th key={s.code}>{s.name} Module</th>)}
                    </>
                  ) : (
                    <>
                      <th>Chapter</th>
                      <th>Status</th>
                      <th>Warmup</th>
                      <th>Diagnostic</th>
                      <th>Recheck</th>
                    </>
                  )}
                  <th>Last Active</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {exam ? students.map((s) => {
                  const latest = s.entries[s.entries.length - 1];
                  const full = latestWhere(s.entries, (a) => a.scope === 'full');
                  return (
                    <tr key={s.rowKey}>
                      <td><StudentName student={s} /></td>
                      <td>{full ? <ScoreText correct={full.correct} total={full.total} /> : <ScoreText />}</td>
                      {sections.map((sec) => {
                        const mod = latestWhere(s.entries, (a) => a.scope === 'module' && a.section === sec.code);
                        return <td key={sec.code}>{mod ? <ScoreText correct={mod.correct} total={mod.total} /> : <ScoreText />}</td>;
                      })}
                      <td className="adm-muted-cell">{formatDateTime(latest.date)}</td>
                      <td><ViewButton student={s} onOpen={openStudent} /></td>
                    </tr>
                  );
                }) : students.map((s) => (
                  <MathStudentRows key={s.rowKey} student={s} open={openRows.has(s.rowKey)}
                    onToggle={() => toggleRow(s.rowKey)} onOpen={openStudent} />
                ))}
                {!loading && students.length === 0 && (
                  <tr>
                    <td colSpan={20} className="adm-empty">
                      <i className="bi bi-inbox"></i>
                      No attempts recorded yet.
                    </td>
                  </tr>
                )}
                {loading && students.length === 0 && (
                  <tr><td colSpan={20} className="adm-empty">Loading&hellip;</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
