// seed/examSeedAmc8.js
//
// AMC 8 (Mathematical Association of America) past papers, one full-length test per year:
// 25 multiple-choice problems, 40 minutes, +1 per correct answer and no penalty for wrong ones.
// Written to the amc_8_questions collection.
//
// Source: seed/exam-data/amc_8/<year>.json — one file per paper (format: see examSeedMaa.js).
// Figures live in Front/client/public/exam-images/amc-8-<year>/ (SVG).
// Problems are © Mathematical Association of America; answer keys checked against the official keys.
//
// Run with: node seed/examSeedAmc8.js   (or: npm run seed:amc-8)

const { mcContest } = require('./examSeedMaa');

const contest = mcContest({
  family: 'amc-8',
  familyLabel: 'AMC 8',
  dir: 'amc_8',
  slugFor: (year) => `amc-8-${year}`,
  labelFor: (year) => `AMC 8 ${year}`,
  citationFor: (year) => `${year} AMC 8, Mathematical Association of America`,
  seconds: 40 * 60,
  expected: 25,
  description: '25 multiple-choice problems: arithmetic, algebra, geometry, counting, probability and number theory.',
  defaultTime: 96,
});

if (require.main === module) contest.run();

module.exports = { buildAll: contest.buildAll };
