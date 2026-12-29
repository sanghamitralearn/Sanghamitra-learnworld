import { useCallback, useEffect, useState } from 'react';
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

const PAGE_SIZE = 50;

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
  const [visible, setVisible] = useState(PAGE_SIZE);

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
  // Maths: one row per attempt, so every exam shows. Competitive exams: one row per student, with
  // the latest score in each full test / module column.
  const rows = exam
    ? students.map((s) => ({ key: s.rowKey, student: s, attempt: s.entries[s.entries.length - 1], activeAt: s.entries[s.entries.length - 1].date }))
    : recentAttempts(students);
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
                {rows.slice(0, visible).map(({ key: rowKey, student: s, attempt: latest, activeAt }) => {
                  const full = exam ? latestWhere(s.entries, (a) => a.scope === 'full') : null;
                  return (
                    <tr key={rowKey}>
                      <td>
                        <div className="adm-student-name">{s.username}</div>
                        <div className="adm-student-email">{s.emailMasked}</div>
                      </td>
                      {exam ? (
                        <>
                          <td>{full ? <ScoreText correct={full.correct} total={full.total} /> : <ScoreText />}</td>
                          {sections.map((sec) => {
                            const mod = latestWhere(s.entries, (a) => a.scope === 'module' && a.section === sec.code);
                            return <td key={sec.code}>{mod ? <ScoreText correct={mod.correct} total={mod.total} /> : <ScoreText />}</td>;
                          })}
                        </>
                      ) : (
                        <>
                          <td>
                            <div>{latest.chapter_name}</div>
                            <div className="adm-muted-cell">Grade {gradeNumber(latest.grade)} &middot; Level {latest.level}</div>
                          </td>
                          <td><StatusChip status={latest.status} /></td>
                          <td><PhaseCell attempt={latest} phase="warmup" /></td>
                          <td><PhaseCell attempt={latest} phase="diagnostic" /></td>
                          <td><PhaseCell attempt={latest} phase="recheck" /></td>
                        </>
                      )}
                      <td className="adm-muted-cell">{formatDateTime(activeAt)}</td>
                      <td>
                        {s.studentId ? (
                          <button type="button" className="adm-btn adm-btn-blue adm-btn-sm" onClick={() => openStudent(s.studentId)}>
                            View &rarr;
                          </button>
                        ) : <span className="adm-muted-cell" title="Scores exist but no login account matches them">No account</span>}
                      </td>
                    </tr>
                  );
                })}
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
          {rows.length > visible && (
            <div className="text-center p-3">
              <button type="button" className="adm-btn adm-btn-blue adm-btn-sm" onClick={() => setVisible((n) => n + PAGE_SIZE)}>
                Show more ({rows.length - visible} older)
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
