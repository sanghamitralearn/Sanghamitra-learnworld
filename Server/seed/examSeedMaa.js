// seed/examSeedMaa.js
//
// Shared builder for the MAA multiple-choice contests (AMC 8, AMC 10): one full-length paper per
// year, five options A–E, +1 per correct answer and no penalty on the platform.
//
// Each contest keeps one JSON file per year in seed/exam-data/<dir>/<year>.json, in the same question
// format as the other exam exports (question_text / options / option_images / correct_answer /
// solution_explanation, inline LaTeX in $…$). Figures live in Front/client/public/exam-images/<slug>/.
//
// A paper may leave out a problem whose figure could not be reproduced faithfully: list its number in
// that year's file under "omitted" instead of including it (see mcContest's `expected` count).

const fs = require('fs');
const path = require('path');
const { html, publicImage, explanationHtml, seedFamily, run } = require('./examSeedCommon');

const OPTION_IDS = ['A', 'B', 'C', 'D', 'E'];

function mcContest({ family, familyLabel, dir, slugFor, labelFor, citationFor, seconds, expected, description, defaultTime }) {
  const DATA_DIR = path.join(__dirname, 'exam-data', dir);
  const SECTION = { slug: 'mathematics', name: 'Mathematics', order: 1, seconds, description };

  const examFor = (year) => ({ slug: slugFor(year), label: labelFor(year), order: year, citation: citationFor(year) });

  function buildQuestion(q, exam) {
    const n = q.question_number;
    const optionImages = q.option_images || {};
    const options = (q.options || []).map((o) => {
      const id = String(o.option_id).toUpperCase();
      const image = publicImage(exam.slug, optionImages[id]);
      return { id, text: image ? '' : html(o.text), image };
    });
    const correct = String(q.correct_answer).trim().toUpperCase();
    if (options.length !== 5 || options.some((o, i) => o.id !== OPTION_IDS[i])) throw new Error(`${exam.label} Q${n}: expected options A–E`);
    if (!OPTION_IDS.includes(correct)) throw new Error(`${exam.label} Q${n}: bad answer ${q.correct_answer}`);

    return {
      exam: exam.slug,
      section: SECTION.slug,
      module: 1,
      questionNumber: n,
      itemId: `${exam.slug}:${SECTION.slug}:m1:q${String(n).padStart(2, '0')}`,
      sourceId: q.question_id || '',
      type: 'multiple_choice',
      topic: q.topic || '',
      subtopic: q.subtopic || '',
      difficulty: ['easy', 'medium', 'hard'].includes(q.difficulty) ? q.difficulty : 'medium',
      passage: html(q.passage || ''),
      question: html(q.question_text),
      image: publicImage(exam.slug, q.image_url),
      imageAlt: q.image_alt || `Figure for problem ${n}`,
      options,
      correctAnswer: correct,
      acceptedAnswers: [],
      explanation: explanationHtml(q),
      points: 1,
      averageTimeSeconds: q.average_time_seconds || defaultTime,
      _meta: { exam, section: SECTION },
    };
  }

  // A year file is either an array of questions, or { omitted: [numbers], omitted_reason, questions: [...] }.
  function loadPapers() {
    return fs.readdirSync(DATA_DIR)
      .filter((f) => /^\d{4}\.json$/.test(f))
      .sort()
      .map((f) => {
        const raw = JSON.parse(fs.readFileSync(path.join(DATA_DIR, f), 'utf8'));
        const paper = Array.isArray(raw) ? { omitted: [], questions: raw } : raw;
        return { year: Number(f.slice(0, 4)), ...paper };
      });
  }

  function buildAll() {
    return loadPapers().flatMap(({ year, questions, omitted = [], omitted_reason: why }) => {
      const exam = examFor(year);
      const numbers = questions.map((q) => q.question_number).concat(omitted).sort((a, b) => a - b);
      const ok = numbers.length === expected && numbers.every((n, i) => n === i + 1);
      if (!ok) throw new Error(`${exam.label}: problems 1–${expected} must each appear once (as a question or in "omitted")`);
      if (omitted.length) console.warn(`  ${exam.label}: problem(s) ${omitted.join(', ')} left out${why ? `: ${why}` : ''}`);
      return questions.map((q) => buildQuestion(q, exam));
    });
  }

  const seed = () => seedFamily({ family, familyLabel, built: buildAll(), label: familyLabel });
  return { buildAll, seed, run: () => run(seed) };
}

module.exports = { mcContest };
