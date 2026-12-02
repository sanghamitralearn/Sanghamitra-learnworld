// Who looked at which student record, and when. Append-only from the app's point of view: there is
// no update or delete route. By decision, entries are kept indefinitely and store no IP address or
// user agent (both are personal data about the admin). See docs/PRIVACY.md.
const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
    at: { type: Date, default: Date.now, index: true },
    actorId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
    actorRole: { type: String, required: true },
    // view_student | reveal_email | view_student_list | view_audit_log
    action: { type: String, required: true },
    studentId: { type: String, default: null, index: true },   // the student's publicId, never the email
    course: { type: String, default: '' },
    route: { type: String, default: '' },                      // path only, no query string
    demo: { type: Boolean, default: false },                   // true when fictional data was served
    detail: { type: String, default: '' }
}, { versionKey: false });

module.exports = mongoose.model('AuditLog', auditLogSchema, 'audit_log');
