const AuditLog = require('../model/AuditLog');

// Records one admin action. Awaited by callers and allowed to throw: if the entry can't be written,
// the student data is not served (fail closed).
async function audit(req, action, { studentId = null, course = '', detail = '' } = {}) {
    await AuditLog.create({
        actorId: req.rootUser._id,
        actorRole: req.rootUser.role,
        action,
        studentId,
        course,
        route: `${req.baseUrl}${req.path}`,
        demo: !!req.demo,
        detail
    });
}

module.exports = { audit };
