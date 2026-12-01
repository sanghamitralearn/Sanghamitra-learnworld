// seed/examSeedAmc12.js
//
// AMC 12A (Mathematical Association of America) past papers, one full-length test per year:
// 25 multiple-choice problems, 75 minutes. (The real contest scores 6 per correct answer and 1.5 per
// blank; the platform scores every exam the same way: +1 per correct answer, no penalty.)
// Written to the amc_12_questions collection.
//
// Source: seed/exam-data/amc_12/<year>.json — one file per paper (format: see examSeedMaa.js).
// Figures live in Front/client/public/exam-images/amc-12a-<year>/ (SVG).
// Problems are © Mathematical Association of America; answer keys checked against the official keys.
//
// Run with: node seed/examSeedAmc12.js   (or: npm run seed:amc-12)

const { mcContest } = require('./examSeedMaa');

const contest = mcContest({
  family: 'amc-12',
  familyLabel: 'AMC 12',
  dir: 'amc_12',
  slugFor: (year) => `amc-12a-${year}`,
  labelFor: (year) => `AMC 12A ${year}`,
  citationFor: (year) => `${year} AMC 12A, Mathematical Association of America`,
  seconds: 75 * 60,
  expected: 25,
  description: '25 multiple-choice problems: algebra, geometry, trigonometry, number theory, counting and probability, complex numbers.',
  defaultTime: 180,
});

if (require.main === module) contest.run();

module.exports = { buildAll: contest.buildAll };
