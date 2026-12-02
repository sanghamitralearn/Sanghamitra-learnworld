// Gives every existing account an opaque publicId (random UUID) and builds the unique index.
// Safe to run more than once: accounts that already have one are left alone.
// Run once after deploying the publicId change, from the Server directory:
//   node scripts/backfillPublicIds.js
// Prints counts only, never emails or names.
const path = require('path');
const crypto = require('crypto');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const User = require('../model/userSchema');

(async () => {
    try {
        await mongoose.connect(process.env.DATABASE);
        const missing = await User.find({ publicId: { $exists: false } }).select('_id').lean();
        let updated = 0;
        for (const { _id } of missing) {
            const r = await User.updateOne({ _id, publicId: { $exists: false } }, { $set: { publicId: crypto.randomUUID() } });
            updated += r.modifiedCount;
        }
        await User.syncIndexes();
        const total = await User.countDocuments();
        console.log(`publicId backfill: ${updated} accounts updated, ${total - missing.length} already had one, ${total} total.`);
        await mongoose.disconnect();
        process.exit(0);
    } catch (err) {
        console.error('publicId backfill failed:', err.message);
        process.exit(1);
    }
})();
