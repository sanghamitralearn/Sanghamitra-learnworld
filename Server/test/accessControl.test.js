// Server-side access control. Every admin route is enumerated from the router itself, so a route
// added later is covered without editing this file. All people here are fictional.
const { test, before, after, describe } = require('node:test');
const assert = require('node:assert/strict');
const { startTestApp, STUDENT, OTHER_STUDENT } = require('./helpers/testApp');
const adminRouter = require('../router/admin');
const { MathScore } = require('../model/MathScore');

let ctx;
const call = (method, path, user, body) => fetch(`${ctx.baseUrl}${path}`, {
    method,
    headers: { ...(user ? { 'x-test-user': user } : {}), ...(body ? { 'content-type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined
});

// Every (method, path) the admin router serves, with route params filled by a dummy value.
const DUMMY = { studentId: '11111111-1111-4111-8111-111111111111', id: '000000000000000000000000' };
const adminRoutes = adminRouter.stack
    .filter((layer) => layer.route)
    .flatMap((layer) => Object.keys(layer.route.methods).map((method) => ({
        method: method.toUpperCase(),
        path: `/admin${layer.route.path.replace(/:([A-Za-z]+)/g, (m, name) => DUMMY[name] || DUMMY.id)}`
    })));
const WRITE_ROUTES = adminRoutes.filter((r) => r.method !== 'GET' && !r.path.endsWith('/reveal-email'));

before(async () => { ctx = await startTestApp(); });
after(async () => { await ctx.stop(); });

describe('admin routes', () => {
    test('the router exposes routes to check', () => {
        assert.ok(adminRoutes.length >= 10, `only found ${adminRoutes.length} admin routes`);
    });

    for (const { method, path } of adminRoutes) {
        test(`${method} ${path} → 401 without a session`, async () => {
            assert.equal((await call(method, path, null)).status, 401);
        });
        test(`${method} ${path} → 403 for a student`, async () => {
            assert.equal((await call(method, path, 'asha')).status, 403);
        });
        test(`${method} ${path} → not 401/403 for an admin`, async () => {
            const { status } = await call(method, path, 'admin');
            assert.ok(status !== 401 && status !== 403, `admin got ${status}`);
        });
    }

    for (const { method, path } of WRITE_ROUTES) {
        test(`${method} ${path} → 403 for a demo account (read-only)`, async () => {
            assert.equal((await call(method, path, 'demo')).status, 403);
        });
    }

    test('the audit log is for real admins only', async () => {
        assert.equal((await call('GET', '/admin/audit-log', 'demo')).status, 403);
    });

    test('admin responses are not cacheable and send no referrer', async () => {
        const res = await call('GET', '/admin/scores', 'admin');
        assert.equal(res.headers.get('cache-control'), 'private, no-store');
        assert.equal(res.headers.get('referrer-policy'), 'no-referrer');
    });
});

describe('student endpoints only ever touch the signed-in student', () => {
    test('GET /math/scores ignores an email in the query', async () => {
        const res = await call('GET', `/math/scores?email=${encodeURIComponent(STUDENT)}`, 'ravi');
        // Ravi has no maths attempts; Asha's must not be returned.
        assert.equal(res.status, 404);
    });

    test('GET /exams/scores ignores an email in the query', async () => {
        const res = await call('GET', `/exams/scores?email=${encodeURIComponent(STUDENT)}`, 'ravi');
        const body = await res.json();
        assert.equal(res.status, 200);
        assert.equal(body.username, 'Ravi');
        assert.equal(body.email, undefined);
    });

    test('GET /vocabscores ignores an email in the query', async () => {
        const res = await call('GET', `/vocabscores?email=${encodeURIComponent(STUDENT)}`, 'ravi');
        assert.equal(res.status, 404);
    });

    test('POST /math/scores saves to the session user, not the body email', async () => {
        const res = await call('POST', '/math/scores', 'ravi', {
            username: 'Asha Rao', email: STUDENT,
            attempt: { grade: 'grade-6', chapter_slug: 'ch-1-numbers', chapter_name: 'Numbers', level: 1 }
        });
        assert.equal(res.status, 201);
        const asha = await MathScore.findOne({ email: STUDENT }).lean();
        const ravi = await MathScore.findOne({ email: OTHER_STUDENT }).lean();
        assert.equal(asha.attempts.length, 1, "Asha's record must not gain an attempt");
        assert.equal(ravi.attempts.length, 1);
    });

    test("PATCH /math/scores/:id cannot edit another student's attempt", async () => {
        const asha = await MathScore.findOne({ email: STUDENT }).lean();
        const res = await call('PATCH', `/math/scores/${asha.attempts[0]._id}`, 'ravi', {
            email: STUDENT, updates: { diagnostic_correct: 99 }
        });
        assert.equal(res.status, 404);
        const after = await MathScore.findOne({ email: STUDENT }).lean();
        assert.notEqual(after.attempts[0].diagnostic_correct, 99);
    });

    test('write endpoints that used to be open now need a session', async () => {
        assert.equal((await call('POST', '/vocabscoreadd', null, { username: 'x', email: STUDENT, assessments: [{}] })).status, 401);
        assert.equal((await call('POST', '/gre_writing_response', null, { username: 'x', email: STUDENT })).status, 401);
        assert.equal((await call('POST', '/math/scores', null, { attempt: {} })).status, 401);
        assert.equal((await call('POST', '/exams/scores', null, { attempt: {} })).status, 401);
    });
});
