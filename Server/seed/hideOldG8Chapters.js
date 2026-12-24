// Decides which Grade 8 chapters show on the public maths catalog (Math hub).
// Every Grade 8 chapter NOT in VISIBLE is hidden. Nothing is deleted: hidden chapters and their
// questions stay in the database, the admin pages still see them, and old attempts keep resolving.
//
// VISIBLE: all of chapters 1-15 (mathSeedCh*.js) and the v4 chapters 16-19 added after them
// (seed/tools/convertG8Json.js). When a new Grade 8 chapter is added, put its slug here.
//
// Run with: node seed/hideOldG8Chapters.js   (re-runnable)
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');

const GRADE = 'grade-8';
const VISIBLE = [
  'ch-1-integers-exponents',
  'ch-2-algebra-expressions',
  'ch-3-decimals-percentages-rounding',
  'ch-4-equations-inequalities',
  'ch-5-angles',
  'ch-6-statistical-investigations',
  'ch-7-shapes-measurements',
  'ch-8-fractions',
  'ch-9-sequences-functions',
  'ch-10-graphs',
  'ch-11-ratio-proportion',
  'ch-12-probability',
  'ch-13-position-transformation',
  'ch-14-volume-surface-area-symmetry',
  'ch-15-interpreting-discussing-results',
  'ch-16-number-theory',
  'ch-17-identities-factorisation',
  'ch-18-commercial-arithmetic',
  'ch-19-counting',
  'ch-20-quadrilaterals',
  'ch-21-areas-solids',
  'ch-22-logic-deduction-patterns',
  'ch-23-logical-reasoning'
];

async function run() {
  await mongoose.connect(process.env.DATABASE);
  await MathChapter.updateMany({ grade: GRADE, chapterSlug: { $in: VISIBLE } }, { $set: { hidden: false } });
  await MathChapter.updateMany({ grade: GRADE, chapterSlug: { $nin: VISIBLE } }, { $set: { hidden: true } });
  const shown = await MathChapter.distinct('chapterSlug', { grade: GRADE, hidden: { $ne: true } });
  const missing = VISIBLE.filter((s) => !shown.includes(s));
  console.log(`Grade 8 now shows: ${shown.sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).join(', ')}`);
  if (missing.length) console.log(`Not in the database yet: ${missing.join(', ')}`);
  await mongoose.disconnect();
}

run().catch((err) => { console.error('Failed:', err); process.exit(1); });
