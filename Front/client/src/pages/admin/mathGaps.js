// Chapter / cluster / gap analytics for maths, shared by the class insights page and the student page.
//
// "Topic" here is a question's `cluster` field (e.g. HCF, ROUND) — the skill a question tests inside a
// chapter. "Cluster" in the UI means a performance band of students (Advanced, Proficient, …).
import { apiFetch } from '../../api/client';
import { gradeNumber } from './adminCourses';
import { DEFAULT_THRESHOLD, currentAttempts, isCompleted } from '../../shared/attemptMetrics';

export { DEFAULT_THRESHOLD };

// Performance bands, best first. A student's band comes from their average chapter score.
export const BANDS = [
  { id: 'advanced', label: 'Advanced', min: 85, tone: 'green' },
  { id: 'proficient', label: 'Proficient', min: 70, tone: 'blue' },
  { id: 'developing', label: 'Developing', min: 50, tone: 'amber' },
  { id: 'at-risk', label: 'At-Risk', min: 0, tone: 'red' }
];

export const bandFor = (pct) => BANDS.find((b) => pct >= b.min) || BANDS[BANDS.length - 1];

export const SEVERITIES = ['high', 'medium', 'low'];
export const SEVERITY_LABEL = { high: 'High', medium: 'Medium', low: 'Low' };

// How far below the threshold one student's topic score is.
export function studentSeverity(pct, threshold) {
  if (pct < threshold * 0.6) return 'high';
  if (pct < threshold * 0.85) return 'medium';
  return 'low';
}

export const ACTIONS = {
  high: { label: 'Teacher support', icon: 'bi-person-raised-hand' },
  medium: { label: 'Revision', icon: 'bi-book' },
  low: { label: 'Practice set', icon: 'bi-pencil-square' }
};

// How widespread a topic gap is across the students who attempted the chapter.
export function chapterGapSeverity(affected, attempted) {
  const share = attempted ? affected / attempted : 0;
  if (share >= 0.5) return 'high';
  if (share >= 0.25) return 'medium';
  return 'low';
}

export const STATUS = {
  'on-track': { label: 'On Track', tone: 'green' },
  attention: { label: 'Needs Attention', tone: 'amber' },
  critical: { label: 'Critical', tone: 'red' }
};

// 'green' | 'amber' | 'red' for a score, relative to the gap threshold.
export function ragTone(pct, threshold = DEFAULT_THRESHOLD) {
  if (pct === null || pct === undefined) return 'muted';
  if (pct >= 70 && pct >= threshold) return 'green';
  if (pct >= threshold) return 'amber';
  return 'red';
}

const avg = (nums) => (nums.length ? Math.round(nums.reduce((s, n) => s + n, 0) / nums.length) : 0);
const pctOf = (c, t) => (t ? Math.round((c / t) * 100) : 0);
export const chapterKey = (a) => `${a.grade}|${a.chapter_slug}`;

let catalogPromise = null;
// { chapters: [{ key, grade, chapterName, levels: [1,2,3,4], topics: { HCF: 'Highest Common Factor' } }] }
export function loadMathCatalog() {
  if (!catalogPromise) {
    catalogPromise = apiFetch('/admin/math/catalog')
      .then((r) => (r.ok ? r.json() : { chapters: [] }))
      .catch(() => ({ chapters: [] }));
    catalogPromise.then((c) => { if (!c.chapters.length) catalogPromise = null; });
  }
  return catalogPromise;
}

// One student's results per chapter (class insights page). Within a chapter, only the latest
// attempt with diagnostic answers at each level counts (shared currentAttempts rule), so a retake
// that improved replaces the old mistakes and an abandoned restart doesn't wipe them out.
// Questions the student never answered are left out of topic scores.
export function studentChapters(entries, catalogByKey) {
  const byChapter = new Map();
  entries.forEach((a) => {
    const key = chapterKey(a);
    if (!byChapter.has(key)) byChapter.set(key, []);
    byChapter.get(key).push(a);
  });

  return [...byChapter.entries()].map(([key, attempts]) => {
    const latest = currentAttempts(attempts);
    const latestByLevel = new Map(latest.map((a) => [a.level, a]));
    const catalog = catalogByKey.get(key);

    const topics = new Map();
    latest.forEach((a) => (a.answers || []).forEach((ans) => {
      if (ans.not_attempted || ans.skipped || !ans.cluster) return;
      const t = topics.get(ans.cluster) || {
        code: ans.cluster,
        name: catalog?.topics?.[ans.cluster] || ans.cluster_name || ans.cluster,
        correct: 0,
        total: 0
      };
      t.total += 1;
      if (ans.is_correct) t.correct += 1;
      topics.set(ans.cluster, t);
    }));
    topics.forEach((t) => { t.percent = pctOf(t.correct, t.total); });

    const levelsTotal = catalog?.levels?.length || Math.max(...latest.map((a) => a.level), 1);
    const first = attempts[0];
    return {
      key,
      chapterName: first.chapter_name,
      grade: first.grade,
      percent: avg(latest.map((a) => a.percent).filter((p) => p !== null)),
      attempts: attempts.length,
      completedAttempts: attempts.filter(isCompleted).length,
      levelsDone: latestByLevel.size,
      levelsTotal,
      completion: Math.min(100, pctOf(latestByLevel.size, levelsTotal)),
      lastDate: attempts.reduce((d, a) => (new Date(a.date) > new Date(d) ? a.date : d), first.date),
      topics: [...topics.values()].sort((x, y) => x.percent - y.percent)
    };
  });
}

// Topics below the threshold, weakest first, each with a severity and suggested action.
export function topicGaps(chapter, threshold) {
  return chapter.topics
    .filter((t) => t.total > 0 && t.percent < threshold)
    .map((t) => {
      const severity = studentSeverity(t.percent, threshold);
      return { ...t, severity, action: ACTIONS[severity] };
    });
}

// ---------- One student's page ----------
// The student page's numbers (status, verdict, gaps, trend) come from shared/attemptMetrics.js.

const LEVEL_NAMES = { 1: 'Core', 2: 'Advanced Core', 3: 'Synthesis', 4: 'Speed Run' };
export const levelName = (n) => LEVEL_NAMES[n] || `Level ${n}`;

export const DIAGNOSIS_STATUS = {
  critical: { label: 'Needs intervention', tone: 'red', icon: 'bi-exclamation-octagon-fill' },
  attention: { label: 'Needs attention', tone: 'amber', icon: 'bi-exclamation-triangle-fill' },
  'on-track': { label: 'On track', tone: 'green', icon: 'bi-check-circle-fill' }
};

// The latest attempt with diagnostic answers at each chapter + level (shared rule).
export { currentAttempts };

// How much one wrong answer says about a real gap. A slip at a lower level is more foundational
// (Core > Advanced Core > Synthesis > Speed Run), and a mistake made in the recheck, after the
// student already had feedback on that idea, weighs more than one in the warm-up or diagnostic.
const MISTAKE_LEVEL_WEIGHT = { 1: 4, 2: 3, 3: 2, 4: 1 };
const mistakeWeight = (level, phase) => (MISTAKE_LEVEL_WEIGHT[level] || 1) * (phase === 'recheck' ? 1.5 : 1);

export const MISTAKE_SORTS = {
  important: { label: 'Top 5 · Most important', hint: 'Foundational levels and repeated-after-feedback mistakes first, then spread across chapters' },
  frequent: { label: 'Top 5 · Most frequent', hint: 'Mistake types with the most wrong answers first' }
};

// Mistake types (misconception tags) behind wrong answers in the given attempts.
// sort: 'frequent' (most wrong answers first) or 'important' (highest importance score first).
export function mistakePatterns(attempts, limit = 6, sort = 'frequent') {
  const tagMap = new Map();
  attempts.forEach((a) => (a.answers || []).forEach((x) => {
    if (x.is_correct || !x.mistake_tag) return;
    const e = tagMap.get(x.mistake_tag) || { tag: x.mistake_tag, count: 0, weight: 0, fix: x.mistake_fix, why: x.mistake_why || x.mistake_description, chapters: new Set() };
    e.count += 1;
    e.weight += mistakeWeight(a.level, x.phase);
    e.chapters.add(a.chapter_name);
    tagMap.set(x.mistake_tag, e);
  }));
  const list = [...tagMap.values()].map((m) => ({
    ...m,
    // A mistake that shows up in several chapters is a habit, not a one-off.
    importance: Math.round((m.weight + 2 * (m.chapters.size - 1)) * 10) / 10,
    chapters: [...m.chapters]
  }));
  const byCount = (a, b) => b.count - a.count || b.importance - a.importance;
  const byImportance = (a, b) => b.importance - a.importance || b.count - a.count;
  return list.sort(sort === 'important' ? byImportance : byCount).slice(0, limit);
}

// Everything the insights page shows, from the students' attempts and the chapter catalog.
// students: [{ studentId, rowKey, emailMasked, username, entries }] from courseStudents().
export function buildInsights(students, catalog, threshold = DEFAULT_THRESHOLD) {
  const catalogByKey = new Map((catalog?.chapters || []).map((c) => [c.key, c]));

  const people = students.map((s) => {
    const chapters = studentChapters(s.entries, catalogByKey);
    const gaps = chapters.flatMap((c) => topicGaps(c, threshold).map((g) => ({ ...g, chapterKey: c.key, chapterName: c.chapterName })));
    const percent = avg(chapters.map((c) => c.percent));
    return {
      studentId: s.studentId,
      rowKey: s.rowKey,
      emailMasked: s.emailMasked,
      username: s.username,
      percent,
      band: bandFor(percent).id,
      chapters,
      chapterByKey: new Map(chapters.map((c) => [c.key, c])),
      gaps
    };
  });

  // Chapter summaries, in grade then chapter order.
  const chapterKeys = [...new Set(people.flatMap((p) => p.chapters.map((c) => c.key)))];
  const chapters = chapterKeys.map((key) => {
    const rows = people.map((p) => ({ person: p, ch: p.chapterByKey.get(key) })).filter((r) => r.ch);
    const sample = rows[0].ch;
    const percent = avg(rows.map((r) => r.ch.percent));
    const bandCounts = Object.fromEntries(BANDS.map((b) => [b.id, 0]));
    rows.forEach((r) => { bandCounts[bandFor(r.ch.percent).id] += 1; });

    const topicMap = new Map();
    rows.forEach(({ person, ch }) => ch.topics.forEach((t) => {
      const e = topicMap.get(t.code) || { code: t.code, name: t.name, scores: [], affected: [] };
      e.scores.push(t.percent);
      if (t.percent < threshold) e.affected.push({ rowKey: person.rowKey, studentId: person.studentId, username: person.username, percent: t.percent });
      topicMap.set(t.code, e);
    }));
    const topics = [...topicMap.values()].map((t) => ({
      code: t.code,
      name: t.name,
      percent: avg(t.scores),
      attempted: t.scores.length,
      affected: t.affected.sort((a, b) => a.percent - b.percent),
      severity: t.affected.length ? chapterGapSeverity(t.affected.length, t.scores.length) : null
    })).sort((a, b) => b.affected.length - a.affected.length || a.percent - b.percent);

    const withGaps = rows.filter((r) => r.ch.topics.some((t) => t.percent < threshold)).length;
    const atRiskShare = rows.length ? bandCounts['at-risk'] / rows.length : 0;
    let status = 'on-track';
    if (percent < 50 || atRiskShare >= 0.4) status = 'critical';
    else if (percent < 70 || topics.some((t) => t.severity === 'high')) status = 'attention';

    return {
      key,
      chapterName: sample.chapterName,
      grade: sample.grade,
      gradeLabel: `Grade ${gradeNumber(sample.grade)}`,
      students: rows.length,
      percent,
      completion: avg(rows.map((r) => r.ch.completion)),
      bandCounts,
      withGaps,
      status,
      topics
    };
  }).sort((a, b) => a.grade.localeCompare(b.grade, undefined, { numeric: true }) || a.key.localeCompare(b.key, undefined, { numeric: true }));

  // Performance clusters (by each student's overall average).
  const clusters = BANDS.map((b) => {
    const members = people.filter((p) => p.band === b.id).sort((x, y) => y.percent - x.percent);
    const weak = new Map();
    members.forEach((p) => p.gaps.forEach((g) => {
      const k = `${g.chapterKey}|${g.code}`;
      const e = weak.get(k) || { name: g.name, chapterName: g.chapterName, count: 0 };
      e.count += 1;
      weak.set(k, e);
    }));
    return {
      ...b,
      members,
      percent: avg(members.map((p) => p.percent)),
      weakTopics: [...weak.values()].sort((x, y) => y.count - x.count).slice(0, 3)
    };
  });

  // Grade-level roll-up for the high-level summary.
  const grades = [...new Set(chapters.map((c) => c.grade))].map((grade) => {
    const gChapters = chapters.filter((c) => c.grade === grade);
    const keys = new Set(gChapters.map((c) => c.key));
    const members = people
      .map((p) => ({ p, chs: p.chapters.filter((c) => keys.has(c.key)) }))
      .filter((m) => m.chs.length);
    const bandCounts = Object.fromEntries(BANDS.map((b) => [b.id, 0]));
    members.forEach((m) => { bandCounts[bandFor(avg(m.chs.map((c) => c.percent))).id] += 1; });
    const statusCounts = { 'on-track': 0, attention: 0, critical: 0 };
    gChapters.forEach((c) => { statusCounts[c.status] += 1; });
    return {
      grade,
      gradeLabel: gChapters[0].gradeLabel,
      chapters: gChapters,
      students: members.length,
      percent: avg(members.map((m) => avg(m.chs.map((c) => c.percent)))),
      withGaps: members.filter((m) => m.p.gaps.some((g) => keys.has(g.chapterKey))).length,
      bandCounts,
      statusCounts
    };
  });

  return { people, chapters, clusters, grades, threshold };
}
