// Every API route and the access checks in front of it, in one place, so the real app (app.js)
// and the tests (test/helpers/testApp.js) mount exactly the same thing.
const authRouter = require('./router/auth');
const mathRouter = require('./router/math');
const examsRouter = require('./router/exams');
const adminRouter = require('./router/admin');
const meRouter = require('./router/me');
const authenticate = require('./middleware/authenticate');
const { requireStaff } = require('./middleware/staff');

// Admin responses carry student data: never cache them, and never send the page URL onward.
function adminHeaders(req, res, next) {
    res.set('Cache-Control', 'private, no-store');
    res.set('Referrer-Policy', 'no-referrer');
    next();
}

function mountRoutes(app) {
    app.use('/api', authRouter);
    app.use('/api/math', mathRouter);
    app.use('/api/exams', examsRouter);
    // Server-side gate for every admin endpoint: 401 without a session, 403 for students.
    // Demo accounts get in read-only and only ever see fictional students; write routes inside
    // the admin router additionally require the real admin role (requireAdmin).
    app.use('/api/admin', adminHeaders, authenticate, requireStaff, adminRouter);
    app.use('/api/me', meRouter);
}

module.exports = { mountRoutes };
