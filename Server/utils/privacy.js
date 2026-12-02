// Student identity on admin screens: an opaque publicId instead of the email, and a masked email
// by default. The full email only leaves the server through the audited reveal endpoint.
const crypto = require('crypto');
const User = require('../model/userSchema');

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const isStudentId = (value) => typeof value === 'string' && UUID_RE.test(value);

// "chandra@gmail.com" -> "ch*******@gmail.com". A fixed number of stars, so the mask does not leak
// the length of the local part. Short local parts keep only their first character.
function maskEmail(email) {
    if (typeof email !== 'string' || !email.includes('@')) return '';
    const at = email.lastIndexOf('@');
    const local = email.slice(0, at);
    const domain = email.slice(at + 1);
    const keep = local.length > 3 ? 2 : 1;
    return `${local.slice(0, keep)}*******@${domain}`;
}

// email -> publicId for the given emails. Accounts created before publicId existed get one here,
// written atomically so two concurrent requests can't assign different IDs.
async function publicIdsFor(emails) {
    const unique = [...new Set(emails.filter(Boolean))];
    if (!unique.length) return new Map();
    const users = await User.find({ email: { $in: unique } }).select('email publicId').lean();
    const missing = users.filter((u) => !u.publicId);
    await Promise.all(missing.map(async (u) => {
        await User.updateOne({ _id: u._id, publicId: { $exists: false } }, { $set: { publicId: crypto.randomUUID() } });
        const fresh = await User.findById(u._id).select('publicId').lean();
        u.publicId = fresh.publicId;
    }));
    return new Map(users.map((u) => [u.email, u.publicId]));
}

// The account behind a publicId (or null).
async function userByPublicId(studentId) {
    if (!isStudentId(studentId)) return null;
    return User.findOne({ publicId: studentId }).select('name email publicId role').lean();
}

// Replaces `email` on a score document with { studentId, emailMasked }. Mutates and returns doc.
function redactDoc(doc, ids) {
    const { email } = doc;
    doc.studentId = ids.get(email) || null;
    doc.emailMasked = maskEmail(email);
    delete doc.email;
    delete doc._id; // Mongo ids of score documents are not needed by the admin screens
    return doc;
}

module.exports = { isStudentId, maskEmail, publicIdsFor, userByPublicId, redactDoc };
