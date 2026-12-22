// Decides which Grade 8 chapters show on the public maths catalog (Math hub).
// Every Grade 8 chapter NOT in VISIBLE is hidden. Nothing is deleted: hidden chapters and their
// questions stay in the database, the admin pages still see them, and old attempts keep resolving.
//
// VISIBLE right now: the new v4 chapters 1-3 (seed/tools/convertG8Json.js) and the older
// chapters 10-15 (mathSeedCh10..Ch15). When a new Grade 8 chapter is added, convert it with
// convertG8Json.js and put its slug here; do not bring back the old chapter it replaces.
//
// Run with: node seed/hideOldG8Chapters.js   (re-runnable)
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');

const GRADE = 'grade-8';
const VISIBLE = [
  'ch-1-squares-cubes-general-form',
  'ch-2-expressions-identities-factorising',
  'ch-3-percentages-commercial-maths',
  'ch-10-graphs',
  'ch-11-ratio-proportion',
  'ch-12-probability',
  'ch-13-position-transformation',
  'ch-14-volume-surface-area-symmetry',
  'ch-15-interpreting-discussing-results'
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
