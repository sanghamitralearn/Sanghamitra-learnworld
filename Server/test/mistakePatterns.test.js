// Part E: consolidated misconception taxonomy, "why" provenance, recheck loop and teacher review.
const { test, before, after, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { startTestApp } = require('./helpers/testApp');
const AuditLog = require('../model/AuditLog');

const shared = (f) => pathToFileURL(path.resolve(__dirname, '../../Front/client/src/shared', f)).href;
let T;
let P;
let ctx;

before(async () => {
    T = await import(shared('misconceptionTaxonomy.js'));
    P = await import(shared('mistakePatterns.js'));
    ctx = await startTestApp();
});
after(async () => { await ctx.stop(); });

// Every "Label — explanation" rootCause in the maths seed files, with how often it is used.
function seedLabels() {
    const labels = new Map();
    const walk = (dir) => fs.readdirSync(dir).forEach((f) => {
        const p = path.join(dir, f);
        if (fs.statSync(p).isDirectory()) { if (!p.includes('exam-data')) walk(p); return; }
        if (!/\.(js|json)$/.test(f) || /^examSeed/.test(f)) return;
        const re = /["']?rootCause["']?\s*:\s*(["'`])((?:\\.|(?!\1).)*)\1/g;
        const text = fs.readFileSync(p, 'utf8');
        let m;
        while ((m = re.exec(text))) {
            const i = m[2].indexOf('—');
            const l = (i === -1 ? m[2] : m[2].slice(0, i)).trim();
            labels.set(l, (labels.get(l) || 0) + 1);
        }
    });
    walk(path.resolve(__dirname, '../seed'));
    return labels;
}

describe('taxonomy', () => {
    test('a few dozen families cover at least 95% of the bank', () => {
        const labels = seedLabels();
        assert.ok(labels.size > 500, `expected the seed bank to have many labels, found ${labels.size}`);
        let total = 0;
        let other = 0;
        labels.forEach((n, l) => { total += n; if (T.familyFor(l).id === 'other') other += n; });
        assert.ok(T.FAMILIES.length >= 15 && T.FAMILIES.length <= 40, `${T.FAMILIES.length} families`);
        assert.ok(other / total <= 0.05, `${((100 * other) / total).toFixed(1)}% of label uses unclassified`);
    });

    test('related families are merged, as asked in the review', () => {
        const id = (l) => T.familyFor(l).id;
        assert.equal(id('Operation-Reversal'), id('Direction-Reversal'));
        assert.equal(id('Operation-Reversal'), id('Same-Sign Default'));
        assert.equal(id('Final-Step Omission'), id('Second-Step-Drop'));
        assert.equal(id('Missing Final Step'), id('Incomplete Multi-Step'));
        assert.equal(id('HCF Method Confused With LCM Method'), 'factors-multiples');
        assert.equal(id(''), 'other');
    });

    test('every family has a plain-language why and fix', () => {
        T.FAMILIES.forEach((f) => {
            assert.ok(f.name && f.why.length > 20 && f.fix.length > 20, f.id);
        });
    });
});

describe('mistake families for one student', () => {
    const wrong = (cluster, tag, phase = 'diagnostic', extra = {}) => ({ phase, cluster, is_correct: false, mistake_tag: tag, mistake_why: `why ${tag}`, mistake_fix: `fix ${tag}`, mistake_source: 'designed-option', ...extra });
    const right = (cluster, phase = 'recheck') => ({ phase, cluster, is_correct: true });
    const attempts = [
        { level: 1, chapter_name: 'Fractions', answers: [wrong('A', 'Second-Step-Drop'), wrong('B', 'Final-Step Omission'), right('A'), right('B')] },
        { level: 2, chapter_name: 'Decimals', answers: [wrong('C', 'Operation-Reversal'), wrong('C', 'Direction-Reversal', 'recheck'), wrong('D', 'Computation Error')] }
    ];

    test('specific labels recur once grouped', () => {
        const r = P.mistakeFamilies(attempts);
        assert.equal(r.wrong, 5);
        assert.equal(r.labels, 5);
        const step = r.families.find((f) => f.id === 'missing-step');
        assert.equal(step.count, 2);
        assert.equal(step.recurring, true);
        assert.deepEqual(step.subtypes.map((s) => s.tag).sort(), ['Final-Step Omission', 'Second-Step-Drop']);
        assert.equal(r.families.find((f) => f.id === 'computation-slip').recurring, false, 'seen once');
    });

    test('recheck closes the loop: cleared, persisted or not rechecked', () => {
        const r = P.mistakeFamilies(attempts);
        assert.equal(r.families.find((f) => f.id === 'missing-step').recheck, 'cleared');
        assert.equal(r.families.find((f) => f.id === 'reversed-operation').recheck, 'persisted');
        assert.equal(r.families.find((f) => f.id === 'computation-slip').recheck, 'not-rechecked');
    });

    test('the why says where it comes from', () => {
        const r = P.mistakeFamilies([{ level: 1, chapter_name: 'X', answers: [wrong('A', 'Computation Error', 'diagnostic', { mistake_source: 'model-inferred' }), wrong('A', 'Arithmetic Slip', 'diagnostic', { mistake_source: 'model-inferred' })] }]);
        assert.equal(r.families[0].source, 'model-inferred');
        assert.equal(P.WHY_SOURCES['model-inferred'].label, 'Likely reason');
        assert.equal(P.mistakeFamilies(attempts).families[0].source, 'designed-option');
    });

    test('teacher-dismissed patterns sort last', () => {
        const r = P.mistakeFamilies(attempts, { reviews: { 'missing-step': { status: 'dismissed' } } });
        assert.equal(r.families[r.families.length - 1].id, 'missing-step');
        assert.equal(r.families[r.families.length - 1].review.status, 'dismissed');
    });
});

describe('teacher confirm / dismiss', () => {
    const put = (user, family, body, headers = {}) => fetch(`${ctx.baseUrl}/admin/students/${ctx.users.asha.publicId}/pattern-reviews/${family}`, {
        method: 'PUT', headers: { 'x-test-user': user, 'content-type': 'application/json', ...headers }, body: JSON.stringify(body)
    });
    const get = (user) => fetch(`${ctx.baseUrl}/admin/students/${ctx.users.asha.publicId}/pattern-reviews`, { headers: { 'x-test-user': user } });

    test('an admin can confirm, change and clear a pattern; each is audited', async () => {
        assert.equal((await put('admin', 'missing-step', { status: 'confirmed' })).status, 200);
        assert.equal((await (await get('admin')).json())['missing-step'].status, 'confirmed');
        assert.equal((await put('admin', 'missing-step', { status: 'dismissed' })).status, 200);
        assert.equal((await (await get('admin')).json())['missing-step'].by, 'Test Admin');
        assert.equal((await put('admin', 'missing-step', { status: null })).status, 200);
        assert.deepEqual(await (await get('admin')).json(), {});
        assert.equal(await AuditLog.countDocuments({ action: 'review_pattern', studentId: ctx.users.asha.publicId }), 3);
    });

    test('bad input, students, demo accounts and demo mode are refused', async () => {
        assert.equal((await put('admin', 'missing-step', { status: 'maybe' })).status, 400);
        assert.equal((await put('admin', 'Bad Id!', { status: 'confirmed' })).status, 400);
        assert.equal((await put('asha', 'missing-step', { status: 'confirmed' })).status, 403);
        assert.equal((await put('demo', 'missing-step', { status: 'confirmed' })).status, 403);
        assert.equal((await put('admin', 'missing-step', { status: 'confirmed' }, { 'x-demo-mode': '1' })).status, 409);
    });
});
