// Mistake patterns for one student, grouped into the consolidated taxonomy so they can recur and
// be counted. Plain JS (no React) so the server tests can import it.
import { familyFor } from './misconceptionTaxonomy.js';

// Where a "Why" comes from. Today every explanation comes from a wrong option the question's
// author designed to catch a specific misconception. A future model-generated explanation must
// set mistake_source = 'model-inferred' on the answer row and is then shown as "Likely reason".
export const WHY_SOURCES = {
  'designed-option': { label: 'Designed wrong answer', hint: 'The student chose a wrong option written to catch this misconception.' },
  'model-inferred': { label: 'Likely reason', hint: 'Inferred from a single answer; treat as a guess until it recurs or a teacher confirms it.' }
};

// A mistake family seen only once is not yet a pattern.
export const MIN_PATTERN_COUNT = 2;

// How much one wrong answer says about a real gap: a slip at a lower level is more foundational,
// and a mistake made in the recheck, after feedback, weighs more.
const LEVEL_WEIGHT = { 1: 4, 2: 3, 3: 2, 4: 1 };
const weight = (level, phase) => (LEVEL_WEIGHT[level] || 1) * (phase === 'recheck' ? 1.5 : 1);

export const MISTAKE_SORTS = {
  important: { label: 'Top 5 · Most important', hint: 'Foundational levels and repeated-after-feedback mistakes first, then spread across chapters' },
  frequent: { label: 'Top 5 · Most frequent', hint: 'Mistake families with the most wrong answers first' }
};

export const RECHECK_STATUS = {
  persisted: { label: 'Still seen in recheck', tone: 'red', icon: 'bi-arrow-repeat' },
  cleared: { label: 'Cleared in recheck', tone: 'green', icon: 'bi-check2-circle' },
  'not-rechecked': { label: 'Not rechecked yet', tone: 'muted', icon: 'bi-dash-circle' }
};

const topCount = (map) => [...map.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || '';

// attempts: the latest attempt with diagnostic answers at each chapter + level (currentAttempts).
// reviews: { [familyId]: { status: 'confirmed' | 'dismissed', ... } } from the teacher.
export function mistakeFamilies(attempts, { reviews = {}, sort = 'important' } = {}) {
  const fams = new Map();
  let wrong = 0;
  const labels = new Set();

  attempts.forEach((a) => {
    const answers = a.answers || [];
    const recheckByCluster = new Map();
    answers.filter((x) => x.phase === 'recheck' && !x.skipped && !x.not_attempted).forEach((x) => {
      if (!recheckByCluster.has(x.cluster)) recheckByCluster.set(x.cluster, []);
      recheckByCluster.get(x.cluster).push(x);
    });

    answers.forEach((x) => {
      if (x.is_correct || !x.mistake_tag) return;
      wrong += 1;
      labels.add(x.mistake_tag);
      const family = familyFor(x.mistake_tag);
      const f = fams.get(family.id) || {
        id: family.id, name: family.name, familyWhy: family.why, familyFix: family.fix,
        count: 0, weight: 0, chapters: new Set(), subtypes: new Map(), whys: new Map(), fixes: new Map(),
        sources: new Set(), occurrences: []
      };
      f.count += 1;
      f.weight += weight(a.level, x.phase);
      f.chapters.add(a.chapter_name);
      f.subtypes.set(x.mistake_tag, (f.subtypes.get(x.mistake_tag) || 0) + 1);
      const why = x.mistake_why || x.mistake_description;
      if (why) f.whys.set(why, (f.whys.get(why) || 0) + 1);
      if (x.mistake_fix) f.fixes.set(x.mistake_fix, (f.fixes.get(x.mistake_fix) || 0) + 1);
      f.sources.add(x.mistake_source || 'designed-option');

      // Closing the loop: did the same family show up again in this attempt's recheck on that topic?
      if (x.phase !== 'recheck') {
        const re = recheckByCluster.get(x.cluster) || [];
        let outcome = 'not-rechecked';
        if (re.some((r) => !r.is_correct && r.mistake_tag && familyFor(r.mistake_tag).id === family.id)) outcome = 'persisted';
        else if (re.length) outcome = 'cleared';
        f.occurrences.push(outcome);
      }
      fams.set(family.id, f);
    });
  });

  const list = [...fams.values()].map((f) => {
    const recheck = f.occurrences.includes('persisted') ? 'persisted'
      : f.occurrences.includes('cleared') ? 'cleared' : 'not-rechecked';
    const sources = [...f.sources];
    return {
      id: f.id,
      name: f.name,
      count: f.count,
      recurring: f.count >= MIN_PATTERN_COUNT,
      importance: Math.round((f.weight + 2 * (f.chapters.size - 1)) * 10) / 10,
      chapters: [...f.chapters],
      subtypes: [...f.subtypes.entries()].sort((a, b) => b[1] - a[1]).map(([tag, n]) => ({ tag, count: n })),
      // The bank's own plain-language explanation (most common one), falling back to the family's.
      why: topCount(f.whys) || f.familyWhy,
      fix: topCount(f.fixes) || f.familyFix,
      familyFix: f.familyFix,
      source: sources.includes('model-inferred') && sources.length === 1 ? 'model-inferred' : 'designed-option',
      mixedSources: sources.length > 1,
      recheck,
      review: reviews[f.id] || null
    };
  });

  const byCount = (a, b) => b.count - a.count || b.importance - a.importance;
  const byImportance = (a, b) => b.importance - a.importance || b.count - a.count;
  // Teacher-dismissed patterns go last, whatever the sort.
  const dismissedLast = (a, b) => (a.review?.status === 'dismissed') - (b.review?.status === 'dismissed');
  list.sort((a, b) => dismissedLast(a, b) || (sort === 'frequent' ? byCount(a, b) : byImportance(a, b)));

  return { wrong, labels: labels.size, families: list };
}
