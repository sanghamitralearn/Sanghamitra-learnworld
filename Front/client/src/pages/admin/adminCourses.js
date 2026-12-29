import { apiFetch } from '../../api/client';
import { activityDate, enrichAttempt } from '../../shared/attemptMetrics';

// Courses shown on the admin home, grouped the way the cards are laid out.
export const COURSE_GROUPS = [
  {
    title: 'Core Subjects',
    icon: 'bi-mortarboard-fill',
    courses: [
      { key: 'maths', label: 'Mathematics', icon: 'bi-calculator', tone: 'blue' }
    ]
  },
  {
    title: 'Competitive Exams',
    icon: 'bi-trophy-fill',
    courses: [
      { key: 'sat', label: 'SAT', icon: 'bi-pencil-fill', tone: 'purple' },
      { key: 'gre', label: 'GRE', icon: 'bi-mortarboard', tone: 'teal' },
      { key: 'gmat', label: 'GMAT', icon: 'bi-briefcase-fill', tone: 'slate' },
      { key: 'act', label: 'ACT', icon: 'bi-card-checklist', tone: 'pink' },
      { key: 'cat', label: 'CAT', icon: 'bi-check2-square', tone: 'green' },
      { key: 'jee-main', label: 'JEE Main', icon: 'bi-lightning-charge-fill', tone: 'yellow' },
      { key: 'jee-advanced', label: 'JEE Advanced', icon: 'bi-award-fill', tone: 'red' },
      { key: 'gate-da', label: 'GATE DA', icon: 'bi-cpu-fill', tone: 'blue' },
      { key: 'amc-8', label: 'AMC 8', icon: 'bi-calculator-fill', tone: 'orange' },
      { key: 'amc-10', label: 'AMC 10', icon: 'bi-calculator', tone: 'pink' },
      { key: 'amc-12', label: 'AMC 12', icon: 'bi-calculator', tone: 'green' },
      { key: 'aime', label: 'AIME', icon: 'bi-infinity', tone: 'teal' }
    ]
  }
];

export const ALL_COURSES = COURSE_GROUPS.flatMap((g) => g.courses);
export const findCourse = (key) => ALL_COURSES.find((c) => c.key === key);
export const isExamCourse = (key) => key !== 'maths';

export const percentOf = (correct, total) => (total ? Math.round((correct / total) * 100) : null);

export function scoreTone(pct) {
  if (pct === null || pct === undefined) return 'muted';
  if (pct >= 70) return 'high';
  if (pct >= 40) return 'mid';
  return 'low';
}

// Indian format and time zone, e.g. "24/11/2026, 3:45 pm".
export const formatDateTime = (date) =>
  new Date(date).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit', hour: 'numeric', minute: '2-digit'
  });

// Maths grades are stored as "grade-6"; shown as "6".
export const gradeNumber = (grade) => String(grade ?? '').replace(/^grade-/, '') || '—';

// One student's attempts in a course, oldest first. Every entry carries correct / total / percent
// so the dashboards can score maths and exam attempts the same way. Maths entries also carry a
// status (completed / partial / abandoned) and are scored over answered questions only, by the
// shared calculation layer (shared/attemptMetrics.js).
export function entriesFor(key, doc) {
  let entries;
  if (key === 'maths') {
    entries = (doc.attempts || []).map(enrichAttempt);
  } else {
    entries = (doc.attempts || []).filter((a) => a.family === key);
  }
  return entries.sort((a, b) => new Date(a.date) - new Date(b.date));
}

// Link to one student's page. Students are identified by an opaque studentId, never by email.
export const studentUrl = (studentId, course = 'maths') =>
  `/admin/user-detail?course=${encodeURIComponent(course)}&student=${encodeURIComponent(studentId)}`;

const newestFirst = (a, b) => b - a;
const lastActive = (entries) => Math.max(...entries.map((a) => +new Date(activityDate(a))));

// Every attempt of every student, one row each, most recent activity first. One row per student
// would hide an exam as soon as that student started another one.
export function recentAttempts(students) {
  return students
    .flatMap((student) => student.entries.map((attempt, i) => ({
      key: attempt._id || `${student.rowKey}-${i}`, student, attempt, activeAt: activityDate(attempt)
    })))
    .sort((a, b) => newestFirst(+new Date(a.activeAt), +new Date(b.activeAt)));
}

// Students who attempted the course (from /admin/scores), most recently active first.
// The server sends only studentId + emailMasked; a student with no login account has studentId null.
export function courseStudents(scores, key) {
  const docs = (key === 'maths' ? scores.math : scores.exams) || [];
  return docs
    .map((doc, i) => ({
      studentId: doc.studentId,
      rowKey: doc.studentId || `no-account-${i}`,
      username: doc.username,
      emailMasked: doc.emailMasked,
      entries: entriesFor(key, doc)
    }))
    .filter((r) => r.entries.length > 0)
    .sort((a, b) => newestFirst(lastActive(a.entries), lastActive(b.entries)));
}

// Sections of an exam family in paper order, e.g. [{ code: 'math', name: 'Math' }]. Sections that only
// appear in attempts (not in the catalog) are appended so no score is ever hidden.
export async function loadSections(family, entries = []) {
  const sections = [];
  const add = (code, name) => {
    if (code && !sections.some((s) => s.code === code)) sections.push({ code, name: name || code });
  };
  try {
    const response = await apiFetch('/exams/catalog');
    if (response.ok) {
      const modules = await response.json();
      modules
        .filter((m) => m.family === family)
        .sort((a, b) => a.sectionOrder - b.sectionOrder)
        .forEach((m) => add(m.section, m.sectionName));
    }
  } catch (err) {
    console.error('Error loading exam catalog:', err);
  }
  entries.forEach((a) => {
    if (a.scope === 'module') add(a.section, a.section_name);
    (a.section_results || []).forEach((s) => add(s.section));
  });
  return sections;
}

export const latestWhere = (entries, test) => [...entries].reverse().find(test) || null;
export const fullTests = (entries) => entries.filter((a) => a.scope === 'full');
export const moduleAttempts = (entries, code) => entries.filter((a) => a.scope === 'module' && a.section === code);
