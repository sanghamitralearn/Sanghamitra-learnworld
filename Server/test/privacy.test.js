// Part A privacy rules: opaque IDs, masked emails, audited reveal, audit log, demo isolation.
// All people here are fictional.
const { test, before, after, describe } = require('node:test');
const assert = require('node:assert/strict');
const { startTestApp, STUDENT, OTHER_STUDENT, ADMIN } = require('./helpers/testApp');
const { maskEmail, isStudentId } = require('../utils/privacy');
const AuditLog = require('../model/AuditLog');

let ctx;
const call = (method, path, user, { headers = {} } = {}) => fetch(`${ctx.baseUrl}${path}`, {
    method, headers: { ...(user ? { 'x-test-user': user } : {}), ...headers }
});
const json = async (method, path, user, opts) => {
    const res = await call(method, path, user, opts);
    assert.equal(res.status, 200, `${method} ${path} returned ${res.status}`);
    return { res, body: await res.json(), text: '' };
};
const REAL_EMAILS = [STUDENT, OTHER_STUDENT, ADMIN];
const assertNoRealEmail = (payload, where) => {
    const text = JSON.stringify(payload);
    REAL_EMAILS.forEach((e) => assert.ok(!text.includes(e), `${where} leaked a full email`));
};

before(async () => { ctx = await startTestApp(); });
after(async () => { await ctx.stop(); });

describe('maskEmail', () => {
    test('keeps two characters, a fixed number of stars and the domain', () => {
        assert.equal(maskEmail('chandra@gmail.com'), 'ch*******@gmail.com');
        assert.equal(maskEmail('al@example.com'), 'a*******@example.com');
        assert.equal(maskEmail('x@example.com'), 'x*******@example.com');
    });
    test('handles junk', () => {
        assert.equal(maskEmail(''), '');
        assert.equal(maskEmail(null), '');
        assert.equal(maskEmail('not-an-email'), '');
    });
});

describe('opaque student ids', () => {
    test('every account has a random UUID publicId', () => {
        const ids = Object.values(ctx.users).map((u) => u.publicId);
        ids.forEach((id) => assert.ok(isStudentId(id), `${id} is not a UUID`));
        assert.equal(new Set(ids).size, ids.length);
    });

    test('an email in the student path is rejected, not looked up', async () => {
        assert.equal((await call('GET', `/admin/students/${encodeURIComponent(STUDENT)}/math`, 'admin')).status, 400);
    });

    test('an unknown id is 404', async () => {
        assert.equal((await call('GET', '/admin/students/22222222-2222-4222-8222-222222222222/math', 'admin')).status, 404);
    });

    test('the old email-based routes are gone', async () => {
        assert.equal((await call('GET', `/admin/scores/math/${encodeURIComponent(STUDENT)}`, 'admin')).status, 404);
    });
});

describe('no full email in any admin response', () => {
    for (const path of ['/admin/scores', '/admin/scores?answers=1', '/admin/summary', '/admin/recent-activity', '/admin/exam-performance', '/admin/notifications']) {
        test(`GET ${path}`, async () => {
            const { body } = await json('GET', path, 'admin');
            assertNoRealEmail(body, path);
        });
    }

    test('student detail pages carry studentId and a masked email only', async () => {
        const id = ctx.users.asha.publicId;
        for (const course of ['math', 'exams', 'english']) {
            const { body } = await json('GET', `/admin/students/${id}/${course}`, 'admin');
            assertNoRealEmail(body, course);
            assert.equal(body.studentId, id);
            assert.equal(body.emailMasked, 'as*******@example.com');
        }
    });

    test('the list links students by studentId', async () => {
        const { body } = await json('GET', '/admin/scores', 'admin');
        const row = body.math.find((d) => d.username === 'Asha Rao');
        assert.equal(row.studentId, ctx.users.asha.publicId);
        assert.equal(row.email, undefined);
    });
});

describe('admin home summary and activity feed', () => {
    test('summary counts the students per course, matching the full list', async () => {
        const { body } = await json('GET', '/admin/summary', 'admin');
        const { body: scores } = await json('GET', '/admin/scores', 'admin');
        assert.equal(body.counts.maths, scores.math.filter((d) => d.attempts.length > 0).length);
        assert.equal(body.counts.maths, 1);
        assert.equal(body.counts.sat, 2);
        assert.equal(body.counts.gre, 0);
        assert.equal(body.demo, false);
    });

    test('summary in demo mode counts only fictional students', async () => {
        const { body } = await json('GET', '/admin/summary', 'demo');
        const { body: scores } = await json('GET', '/admin/scores', 'demo');
        assert.equal(body.demo, true);
        assert.equal(body.counts.maths, scores.math.length);
        assert.equal(body.counts.sat, 0);
    });

    test('activity feed lists every subject newest first, linked by studentId', async () => {
        const { body } = await json('GET', '/admin/recent-activity', 'admin');
        assert.deepEqual(body.map((a) => a.subject), ['exams', 'exams', 'maths', 'english']);
        const dates = body.map((a) => new Date(a.date).getTime());
        assert.deepEqual(dates, [...dates].sort((a, b) => b - a));
        const maths = body.find((a) => a.subject === 'maths');
        assert.equal(maths.studentId, ctx.users.asha.publicId);
        assert.equal(maths.topic, 'Numbers — Level 1');
        assert.equal(maths.percentage, 0);
        assert.equal(body.find((a) => a.subject === 'english').percentage, 0);
        assert.equal(body.find((a) => a.subject === 'exams').percentage, 25);
        assert.equal((await json('GET', '/admin/recent-activity?limit=2', 'admin')).body.length, 2);
    });
});

describe('reveal and audit log', () => {
    test('viewing a student writes who/which/when to the audit log', async () => {
        const before = await AuditLog.countDocuments({ action: 'view_student' });
        await json('GET', `/admin/students/${ctx.users.asha.publicId}/math`, 'admin');
        const entries = await AuditLog.find({ action: 'view_student' }).sort({ at: -1 }).lean();
        assert.equal(entries.length, before + 1);
        const [e] = entries;
        assert.equal(String(e.actorId), String(ctx.users.admin._id));
        assert.equal(e.studentId, ctx.users.asha.publicId);
        assert.equal(e.course, 'maths');
        assert.ok(e.at instanceof Date);
        assertNoRealEmail(e, 'audit entry');
        assert.equal(e.ip, undefined);
    });

    test('reveal returns the full email and is logged', async () => {
        const res = await call('POST', `/admin/students/${ctx.users.asha.publicId}/reveal-email`, 'admin');
        assert.equal(res.status, 200);
        assert.deepEqual(await res.json(), { email: STUDENT });
        const e = await AuditLog.findOne({ action: 'reveal_email' }).sort({ at: -1 }).lean();
        assert.equal(e.studentId, ctx.users.asha.publicId);
        assert.equal(String(e.actorId), String(ctx.users.admin._id));
    });

    test('students cannot reveal', async () => {
        assert.equal((await call('POST', `/admin/students/${ctx.users.asha.publicId}/reveal-email`, 'ravi')).status, 403);
    });

    test('admins can read the audit log, with names not emails', async () => {
        const { body } = await json('GET', `/admin/audit-log?student=${ctx.users.asha.publicId}`, 'admin');
        assert.ok(body.length >= 2);
        assert.ok(body.every((e) => e.studentId === ctx.users.asha.publicId));
        assert.equal(body[0].actor, 'Test Admin');
        assertNoRealEmail(body, 'audit log');
    });
});

describe('demo mode', () => {
    for (const [who, opts] of [['demo account', ['demo']], ['admin with demo switch on', ['admin', { headers: { 'x-demo-mode': '1' } }]]]) {
        test(`${who}: the list holds only fictional students`, async () => {
            const { res, body } = await json('GET', '/admin/scores', ...opts);
            assert.equal(res.headers.get('x-demo-mode'), '1');
            assert.equal(body.demo, true);
            assert.ok(body.math.length > 0);
            assert.ok(body.math.every((d) => d.username.endsWith('(demo)')));
            assert.ok(body.math.every((d) => d.studentId.includes('-de3000000')));
            assert.deepEqual([body.english, body.exams], [[], []]);
            assertNoRealEmail(body, 'demo list');
            assert.ok(!JSON.stringify(body).includes('Asha'));
        });
    }

    test('fictional attempts are generated from the question bank', async () => {
        const { body } = await json('GET', '/admin/scores?answers=1', 'demo');
        const attempts = body.math.flatMap((d) => d.attempts);
        assert.ok(attempts.length >= body.math.length, 'every demo student should have attempts');
        assert.ok(attempts.every((a) => a.chapter_name === 'Numbers'));
    });

    test('a demo account cannot open a real student, even with the switch header off', async () => {
        const res = await call('GET', `/admin/students/${ctx.users.asha.publicId}/math`, 'demo', { headers: { 'x-demo-mode': '0' } });
        assert.equal(res.status, 404);
    });

    test('a demo account can open a fictional student and reveal a fictional email', async () => {
        const { body: list } = await json('GET', '/admin/scores', 'demo');
        const id = list.math[0].studentId;
        const { body } = await json('GET', `/admin/students/${id}/math`, 'demo');
        assert.equal(body.demo, true);
        const res = await call('POST', `/admin/students/${id}/reveal-email`, 'demo');
        assert.match((await res.json()).email, /@demo\.example$/);
    });

    test('demo notifications are empty (real ones name real students)', async () => {
        const { body } = await json('GET', '/admin/notifications', 'demo');
        assert.deepEqual(body, []);
    });

    // Runs last: adds Grade 5, 8 and 9 chapters to the bank and regenerates the demo students.
    test('demo students work across Grades 5, 8 and 9', async () => {
        const MathChapter = require('../model/MathChapter');
        const MathQuestion = require('../model/MathQuestion');
        const { resetDemoCache } = require('../demo/demoData');
        for (const g of [5, 8, 9]) {
            await MathChapter.create({ grade: `grade-${g}`, gradeLabel: `Grade ${g}`, chapterSlug: 'ch-1-demo', chapterName: `Demo Chapter G${g}`, level: 1, title: 't' });
            await MathQuestion.create({
                grade: `grade-${g}`, chapterSlug: 'ch-1-demo', chapterName: `Demo Chapter G${g}`, level: 1, phase: 'diagnostic', itemId: 'd1', order: 1,
                cluster: 'c1', clusterName: 'Topic', question: 'Q?', options: [{ text: 'a', correct: true, feedback: 'f' }, { text: 'b', correct: false, feedback: 'f', misconceptionId: 'M-1' }]
            });
        }
        resetDemoCache();
        const { body } = await json('GET', '/admin/scores', 'demo');
        const gradesOf = (d) => new Set(d.attempts.map((a) => a.grade));
        const all = new Set(body.math.flatMap((d) => [...gradesOf(d)]));
        ['grade-5', 'grade-8', 'grade-9'].forEach((g) => assert.ok(all.has(g), `no demo student in ${g}`));
        assert.ok(body.math.some((d) => gradesOf(d).size >= 2), 'some demo students work in two grades');
        assert.ok(body.math.every((d) => d.attempts.length > 0));
        resetDemoCache();
    });
});
