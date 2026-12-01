// seed/examSeedAmc10.js
//
// AMC 10A (Mathematical Association of America) past papers, one full-length test per year:
// 25 multiple-choice problems, 75 minutes. (The real contest scores 6 per correct answer and 1.5 per
// blank; the platform scores every exam the same way: +1 per correct answer, no penalty.)
// Written to the amc_10_questions collection.
//
// Source: seed/exam-data/amc_10/<year>.json — one file per paper (format: see examSeedMaa.js).
// Figures live in Front/client/public/exam-images/amc-10a-<year>/ (SVG).
// Problems are © Mathematical Association of America; answer keys checked against the official keys.
//
// Run with: node seed/examSeedAmc10.js   (or: npm run seed:amc-10)

const { mcContest } = require('./examSeedMaa');

const contest = mcContest({
  family: 'amc-10',
  familyLabel: 'AMC 10',
  dir: 'amc_10',
  slugFor: (year) => `amc-10a-${year}`,
  labelFor: (year) => `AMC 10A ${year}`,
  citationFor: (year) => `${year} AMC 10A, Mathematical Association of America`,
  seconds: 75 * 60,
  expected: 25,
  description: '25 multiple-choice problems: algebra, geometry, number theory, counting and probability.',
  defaultTime: 180,
});

if (require.main === module) contest.run();

module.exports = { buildAll: contest.buildAll };
