// One-off CLI helper to change an existing account's role.
// Usage (run from the Server directory):
//   node scripts/setAdminRole.js you@example.com          -> admin
//   node scripts/setAdminRole.js demo@example.com demo    -> demo (read-only, fictional students only)
//   node scripts/setAdminRole.js someone@example.com user -> back to a normal student account
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const User = require('../model/userSchema');

const email = process.argv[2];
const role = process.argv[3] || 'admin';

if (!email || !['admin', 'demo', 'user'].includes(role)) {
    console.log('Usage: node scripts/setAdminRole.js <email> [admin|demo|user]');
    process.exit(1);
}

mongoose.connect(process.env.DATABASE)
    .then(async () => {
        const user = await User.findOneAndUpdate({ email }, { role }, { new: true });
        console.log(user ? `Account updated: role is now "${role}".` : 'No account found with that email.');
        await mongoose.disconnect();
        process.exit(0);
    })
    .catch((err) => {
        console.error('Failed to connect / update:', err.message);
        process.exit(1);
    });
