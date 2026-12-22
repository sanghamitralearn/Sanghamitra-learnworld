// Moves hidden math chapter rows (hidden: true, see seed/hideOldG8Chapters.js) out of
// math_chapters into math_chapters_archived, so a server that does not yet filter on `hidden`
// stops listing them. Nothing is deleted: the rows are copied first and only then removed, and
// questions (math_questions) are not touched. Re-runnable.
//
// Run with: node seed/archiveHiddenChapters.js            (archive hidden rows)
//           node seed/archiveHiddenChapters.js --restore  (put every archived row back, still hidden)
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

async function run() {
  await mongoose.connect(process.env.DATABASE);
  const db = mongoose.connection.db;
  const live = db.collection('math_chapters');
  const archive = db.collection('math_chapters_archived');
  const [from, to] = process.argv.includes('--restore') ? [archive, live] : [live, archive];
  const filter = from === live ? { hidden: true } : {};
  const rows = await from.find(filter).toArray();
  for (const row of rows) {
    await to.replaceOne({ _id: row._id }, { ...row, hidden: true }, { upsert: true });
  }
  const ids = rows.map((r) => r._id);
  const copied = await to.countDocuments({ _id: { $in: ids } });
  if (copied !== rows.length) throw new Error(`Only ${copied} of ${rows.length} rows copied; nothing removed`);
  const { deletedCount } = await from.deleteMany({ _id: { $in: ids } });
  console.log(`Moved ${deletedCount} rows from ${from.collectionName} to ${to.collectionName}.`);
  await mongoose.disconnect();
}

run().catch((err) => { console.error('Failed:', err); process.exit(1); });
