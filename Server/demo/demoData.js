// Demo mode: fictional students for showing the admin screens to schools and funders.
//
// Every student here is invented. Their attempts are generated from a fixed seed against the real
// maths question bank (questions are curriculum content, not personal data), so the mistake
// patterns, topic map and trend chart look like the real thing while no real record is involved.
// The same seed always produces the same students, so a demo can be rehearsed.
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');
const { maskEmail } = require('../utils/privacy');

// Fixed, recognisable IDs: version-4 UUID shape with a "de30" (demo) marker in the last group.
const demoId = (n) => `00000000-0000-4000-8000-de3000000${String(n).padStart(3, '0')}`;

// First name + initial only, each tagged "(demo)" wherever it is shown. `grades` are the grades
// each student works in (a couple work across two grades), so the demo covers Grades 5, 8 and 9.
// A grade missing from the question bank falls back to whatever grades exist.
const PEOPLE = [
    { name: 'Meera K', skill: 0.82, quit: 0.05, speed: 1, grades: ['grade-5'] },
    { name: 'Arjun P', skill: 0.58, quit: 0.35, speed: 1, grades: ['grade-5'] },   // often leaves the diagnostic unfinished
    { name: 'Anaya G', skill: 0.67, quit: 0.12, speed: 1.1, grades: ['grade-5'] },
    { name: 'Zoya S', skill: 0.71, quit: 0.1, speed: 1, grades: ['grade-8'] },
    { name: 'Kabir N', skill: 0.44, quit: 0.15, speed: 0.4, grades: ['grade-8'] }, // answers very fast: possible guessing
    { name: 'Vihaan T', skill: 0.6, quit: 0.2, speed: 1, grades: ['grade-8'] },
    { name: 'Ishita R', skill: 0.9, quit: 0, speed: 1.2, grades: ['grade-9'] },
    { name: 'Dev M', skill: 0.63, quit: 0.2, speed: 1, grades: ['grade-9'] },
    { name: 'Sara L', skill: 0.5, quit: 0.3, speed: 0.8, grades: ['grade-9'] },
    { name: 'Tara B', skill: 0.52, quit: 0.1, speed: 1.4, grades: ['grade-5', 'grade-8'] },
    { name: 'Rohan J', skill: 0.76, quit: 0.25, speed: 0.9, grades: ['grade-8', 'grade-9'] }
];
const CHAPTERS_PER_GRADE = 2;

// Small deterministic PRNG (mulberry32).
function rng(seed) {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6D2B79F5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
const hexId = (rand) => Array.from({ length: 24 }, () => Math.floor(rand() * 16).toString(16)).join('');

// For every grade in the catalog: up to CHAPTERS_PER_GRADE chapters x levels 1-3, preferring
// chapters whose wrong options carry misconception tags (so mistake patterns show; the Grade 9
// bank currently has none, so it uses its first chapters). { 'grade-5': { levels, questions } }
async function loadBanks() {
    const catalog = await MathChapter.find({ level: { $lte: 3 } }).select('grade chapterSlug chapterName level').lean();
    const byGrade = new Map();
    catalog.forEach((c) => {
        if (!byGrade.has(c.grade)) byGrade.set(c.grade, []);
        byGrade.get(c.grade).push(c);
    });
    const byNumber = (a, b) => a.localeCompare(b, undefined, { numeric: true });
    const banks = {};
    for (const [grade, rows] of byGrade) {
        const tagged = new Set(await MathQuestion.distinct('chapterSlug', { grade, 'options.misconceptionId': { $nin: ['', null] } }));
        const slugs = [...new Set(rows.map((c) => c.chapterSlug))]
            .sort((a, b) => (tagged.has(b) - tagged.has(a)) || byNumber(a, b))
            .slice(0, CHAPTERS_PER_GRADE)
            .sort(byNumber);
        const levels = rows.filter((c) => slugs.includes(c.chapterSlug))
            .sort((a, b) => byNumber(a.chapterSlug, b.chapterSlug) || a.level - b.level);
        const questions = await MathQuestion.find({ grade, chapterSlug: { $in: slugs }, level: { $lte: 3 } })
            .select('grade chapterSlug level phase itemId order cluster options.correct options.misconceptionId recheckFor points')
            .lean();
        if (questions.length) banks[grade] = { levels, questions };
    }
    return banks;
}

// The grades a demo student works in, falling back to the available grades in the bank.
function gradesFor(person, i, available) {
    const own = person.grades.filter((g) => available.includes(g));
    if (own.length) return own;
    return available.length ? [available[i % available.length]] : [];
}

function answerFor(q, phase, rand, p, speed) {
    const correctIdx = q.options.findIndex((o) => o.correct);
    const isCorrect = rand() < p;
    let optionIndex = correctIdx;
    if (!isCorrect) {
        const wrong = q.options.map((o, i) => i).filter((i) => i !== correctIdx);
        // Prefer options that carry a designed misconception, so patterns recur as they do in class.
        const tagged = wrong.filter((i) => q.options[i].misconceptionId);
        const pool = tagged.length && rand() < 0.8 ? tagged : wrong;
        optionIndex = pool[Math.floor(rand() * pool.length)] ?? -1;
    }
    const seconds = Math.max(1, Math.round((8 + rand() * 50) * speed));
    return {
        item_id: q.itemId,
        phase,
        cluster: q.cluster,
        chosen_index: optionIndex,
        option_index: optionIndex,
        is_correct: isCorrect,
        misconception_id: !isCorrect && optionIndex >= 0 ? (q.options[optionIndex].misconceptionId || '') : '',
        skipped: false,
        time_elapsed: seconds,
        points_awarded: isCorrect ? (q.points || 10) : 0
    };
}

function buildAttempt({ lv, bank, rand, person, date, outcome }) {
    const qs = bank.filter((q) => q.chapterSlug === lv.chapterSlug && q.level === lv.level);
    const byPhase = (ph) => qs.filter((q) => q.phase === ph).sort((a, b) => a.order - b.order);
    const warm = byPhase('warmup');
    const diag = byPhase('diagnostic');
    const recheckBank = byPhase('recheck');
    // Harder levels are a little harder for everyone; each topic has its own offset per student.
    const levelPenalty = (lv.level - 1) * 0.07;
    const topicOffset = new Map();
    const pFor = (q, phase) => {
        if (!topicOffset.has(q.cluster)) topicOffset.set(q.cluster, (rand() - 0.5) * 0.4);
        const base = person.skill - levelPenalty + topicOffset.get(q.cluster) + (phase === 'warmup' ? 0.12 : 0);
        return Math.min(0.97, Math.max(0.05, base));
    };

    const answers = warm.map((q) => answerFor(q, 'warmup', rand, pFor(q, 'warmup'), person.speed));
    let diagAnswered = [];
    if (outcome === 'completed') diagAnswered = diag;
    if (outcome === 'partial') diagAnswered = diag.slice(0, Math.max(1, Math.floor(diag.length * (0.2 + rand() * 0.5))));
    const diagAnswers = diagAnswered.map((q) => answerFor(q, 'diagnostic', rand, pFor(q, 'diagnostic'), person.speed));
    // Diagnostic questions not reached in a partial attempt are stored as skipped, as the app does.
    if (outcome === 'partial') {
        diag.slice(diagAnswered.length).forEach((q) => diagAnswers.push({
            item_id: q.itemId, phase: 'diagnostic', cluster: q.cluster, chosen_index: -1, option_index: -1,
            is_correct: false, misconception_id: '', skipped: true, time_elapsed: 0, points_awarded: 0
        }));
    }
    answers.push(...(outcome === 'abandoned' ? [] : diagAnswers));

    // Recheck: one item per diagnostic mistake, a better chance after feedback.
    let recheck = [];
    if (outcome === 'completed') {
        const missed = new Set(diagAnswers.filter((a) => !a.is_correct).map((a) => a.item_id));
        recheck = recheckBank.filter((q) => missed.has(q.recheckFor))
            .map((q) => answerFor(q, 'recheck', rand, Math.min(0.95, pFor(q, 'diagnostic') + 0.2), person.speed));
        answers.push(...recheck);
    }

    const count = (list) => list.filter((a) => a.is_correct).length;
    const warmAns = answers.filter((a) => a.phase === 'warmup');
    const diagSkipped = outcome === 'abandoned' ? diag.length : diagAnswers.filter((a) => a.skipped).length;
    const time = (list) => list.reduce((s, a) => s + a.time_elapsed, 0);
    const startedAt = new Date(date);

    // Timing data, as the app saves it during the diagnostic. Half the abandoned attempts got
    // a few questions into the diagnostic before leaving.
    let reached = 0;
    let seconds = diagAnswers.filter((a) => !a.skipped).map((a) => a.time_elapsed);
    if (outcome === 'completed') reached = diag.length;
    if (outcome === 'partial') reached = Math.min(diag.length, diagAnswered.length + 1);
    if (outcome === 'abandoned' && diag.length && rand() < 0.5) {
        reached = 1 + Math.floor(rand() * Math.min(10, diag.length));
        seconds = Array.from({ length: reached - 1 }, () => Math.max(1, Math.round((8 + rand() * 40) * person.speed)));
    }
    return {
        _id: hexId(rand),
        date: startedAt,
        grade: lv.grade,
        chapter_slug: lv.chapterSlug,
        chapter_name: lv.chapterName,
        level: lv.level,
        warmup_correct: count(warmAns),
        warmup_total: warm.length,
        diagnostic_correct: outcome === 'abandoned' ? 0 : count(diagAnswers),
        diagnostic_total: diag.length,
        diagnostic_unattempted: diagSkipped,
        recheck_correct: count(recheck),
        recheck_total: recheck.length,
        total_score: answers.filter((a) => a.phase !== 'warmup').reduce((s, a) => s + a.points_awarded, 0),
        warmup_time: time(warmAns),
        diagnostic_time: time(diagAnswers),
        recheck_time: time(recheck),
        started_at: startedAt,
        diagnostic_started_at: reached ? new Date(startedAt.getTime() + time(warmAns) * 1000) : null,
        diagnostic_submitted_at: outcome === 'abandoned' ? null : new Date(startedAt.getTime() + time(answers) * 1000),
        last_question_reached: reached,
        diagnostic_answer_seconds: seconds,
        exit_reason: outcome === 'abandoned' ? ['tab_hidden', 'page_closed', 'restarted'][Math.floor(rand() * 3)] : '',
        exits: outcome === 'completed' ? 0 : 1,
        answers
    };
}

let cache = null;

// [{ studentId, username, emailMasked, demoEmail, attempts }] — generated once per process.
async function demoStudents() {
    if (cache) return cache;
    const banks = await loadBanks();
    const available = Object.keys(banks).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    const end = Date.UTC(2026, 10, 28, 10, 0); // fixed "today" so every demo looks the same
    cache = PEOPLE.map((person, i) => {
        const rand = rng(1000 + i);
        const attempts = [];
        let t = end - 42 * 864e5 + Math.floor(rand() * 3) * 864e5;
        gradesFor(person, i, available).forEach((grade) => {
            const { levels, questions } = banks[grade];
            levels.forEach((lv) => {
                // Try each level until completed (at most 3 tries); quitting students restart quickly.
                for (let tries = 0; tries < 3; tries += 1) {
                    const r = rand();
                    const outcome = r < person.quit ? 'abandoned' : r < person.quit * 1.3 ? 'partial' : 'completed';
                    attempts.push(buildAttempt({ lv, bank: questions, rand, person, date: t, outcome }));
                    t += outcome === 'completed' ? (1 + Math.floor(rand() * 2)) * 864e5 : (3 + Math.floor(rand() * 5)) * 60e3;
                    if (outcome === 'completed' && (rand() < 0.7 || tries === 2)) break;
                }
            });
        });
        const demoEmail = `${person.name.toLowerCase().replace(/\s+/g, '.')}@demo.example`;
        return {
            studentId: demoId(i + 1),
            username: `${person.name} (demo)`,
            emailMasked: maskEmail(demoEmail),
            demoEmail,
            demo: true,
            attempts
        };
    });
    return cache;
}

const clone = (v) => JSON.parse(JSON.stringify(v));

async function demoMathDocs({ withAnswers = false } = {}) {
    const students = await demoStudents();
    return students.map(({ demoEmail, ...s }) => {
        const doc = clone(s);
        if (!withAnswers) doc.attempts.forEach((a) => { delete a.answers; });
        return doc;
    });
}

async function demoMathDoc(studentId) {
    const s = (await demoStudents()).find((d) => d.studentId === studentId);
    if (!s) return null;
    const { demoEmail, ...doc } = clone(s);
    return doc;
}

async function demoEmailFor(studentId) {
    const s = (await demoStudents()).find((d) => d.studentId === studentId);
    return s ? s.demoEmail : null;
}

const isDemoId = (id) => typeof id === 'string' && id.includes('-de3000000');

// For tests: forget the cached students (e.g. after reseeding the question bank).
const resetDemoCache = () => { cache = null; };

module.exports = { demoMathDocs, demoMathDoc, demoEmailFor, isDemoId, resetDemoCache, demoId };
