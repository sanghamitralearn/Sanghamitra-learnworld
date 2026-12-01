// seed/examSeedAime.js
//
// AIME I (American Invitational Mathematics Examination, Mathematical Association of America)
// past papers, one full-length test per year: 15 problems, 3 hours. Every answer is an integer
// from 000 to 999, typed in (student_produced_response); "033", "33" and "33.0" all count.
// +1 per correct answer, no penalty. Written to the aime_questions collection.
//
// Source: seed/exam-data/aime/<year>.json — one file per paper, same question format as the
// AMC 8 files (question_text / correct_answer / solution_explanation, inline LaTeX in $…$).
// Figures live in Front/client/public/exam-images/aime-i-<year>/ (SVG).
//
// Problems are © Mathematical Association of America; answers checked against the official keys.
//
// Run with: node seed/examSeedAime.js   (or: npm run seed:aime)

const fs = require('fs');
const path = require('path');
const { html, publicImage, explanationHtml, seedFamily, run } = require('./examSeedCommon');

const DATA_DIR = path.join(__dirname, 'exam-data', 'aime');

const SECTION = {
  slug: 'mathematics',
  name: 'Mathematics',
  order: 1,
  seconds: 3 * 60 * 60,
  description: '15 problems, each with an integer answer from 000 to 999.',
};

const examFor = (year) => ({
  slug: `aime-i-${year}`,
  label: `AIME I ${year}`,
  order: year, // newest paper is listed first on the hub
  citation: `${year} AIME I, Mathematical Association of America`,
});

function buildQuestion(q, exam) {
  const n = q.question_number;
  const answer = String(q.correct_answer).trim();
  if (!/^\d{1,3}$/.test(answer)) throw new Error(`${exam.label} Q${n}: answer must be an integer 0–999, got ${answer}`);
  const value = String(Number(answer)); // "033" -> "33"; the runner compares numerically

  return {
    exam: exam.slug,
    section: SECTION.slug,
    module: 1,
    questionNumber: n,
    itemId: `${exam.slug}:${SECTION.slug}:m1:q${String(n).padStart(2, '0')}`,
    sourceId: q.question_id || '',
    type: 'student_produced_response',
    topic: q.topic || '',
    subtopic: q.subtopic || '',
    difficulty: ['easy', 'medium', 'hard'].includes(q.difficulty) ? q.difficulty : 'hard',
    passage: html(q.passage || ''),
    question: html(q.question_text),
    image: publicImage(exam.slug, q.image_url),
    imageAlt: q.image_alt || `Figure for problem ${n}`,
    options: [],
    correctAnswer: value,
    acceptedAnswers: [value],
    explanation: explanationHtml(q),
    points: 1,
    averageTimeSeconds: q.average_time_seconds || 720,
    _meta: { exam, section: SECTION },
  };
}

function loadPapers() {
  return fs.readdirSync(DATA_DIR)
    .filter((f) => /^\d{4}\.json$/.test(f))
    .sort()
    .map((f) => ({ year: Number(f.slice(0, 4)), questions: JSON.parse(fs.readFileSync(path.join(DATA_DIR, f), 'utf8')) }));
}

function buildAll() {
  return loadPapers().flatMap(({ year, questions }) => {
    const exam = examFor(year);
    if (questions.length !== 15) throw new Error(`${exam.label}: expected 15 problems, found ${questions.length}`);
    return questions.map((q) => buildQuestion(q, exam));
  });
}

if (require.main === module) {
  run(() => seedFamily({ family: 'aime', familyLabel: 'AIME', built: buildAll(), label: 'AIME' }));
}

module.exports = { buildAll };
