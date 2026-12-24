// Grade 6 misconception tags: every wrong option in the generated Grade 6 seeds carries a tag,
// the tags resolve, and each catalog label lands in its intended consolidated family.
const { test, before, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const CATALOG = require('../seed/tools/g6Misconceptions');

let T;
before(async () => {
    T = await import(pathToFileURL(path.resolve(__dirname, '../../Front/client/src/shared/misconceptionTaxonomy.js')).href);
});

// Generated seed files only run against the database when executed directly, so requiring them is safe.
const seedDir = path.resolve(__dirname, '../seed');
const g6 = fs.readdirSync(seedDir).filter((f) => /^mathSeedG6.*\.js$/.test(f))
    .flatMap((f) => require(path.join(seedDir, f)).allQuestions);

describe('Grade 6 misconception catalog', () => {
    test('named misconceptions, each in its intended family', () => {
        assert.ok(CATALOG.length >= 20 && CATALOG.length <= 220, `${CATALOG.length} entries`);
        assert.equal(new Set(CATALOG.map((e) => e.id)).size, CATALOG.length, 'ids must be unique');
        [...CATALOG, CATALOG.FALLBACK].forEach((e) => {
            assert.match(e.id, /^G6-/);
            assert.equal(T.familyFor(e.label).id, e.family, `${e.id} "${e.label}"`);
            assert.ok(e.fix.length > 20, `${e.id} needs a fix`);
            assert.ok(!e.label.includes('—'), `${e.id} label must not contain an em dash`);
        });
    });
});

describe('Grade 6 seeds', () => {
    test('the bank is all there', () => {
        assert.equal(g6.length, 2380); // 14 chapters × (44 + 44 + 44 + 38)
        g6.forEach((q) => {
            assert.equal(q.grade, 'grade-6');
            assert.equal(q.options.filter((o) => o.correct).length, 1, `${q.chapterSlug} L${q.level} ${q.itemId}`);
        });
    });

    test('every wrong option is tagged and its tag resolves', () => {
        let wrong = 0;
        g6.forEach((q) => q.options.filter((o) => !o.correct).forEach((o) => {
            wrong += 1;
            assert.match(o.misconceptionId || '', /^G6-/, `${q.chapterSlug} L${q.level} ${q.phase} ${q.itemId}`);
            const m = q.misconceptions.find((x) => x.misconceptionId === o.misconceptionId);
            assert.ok(m, `no misconception for ${o.misconceptionId}`);
            assert.match(m.rootCause, /^[^—]+ — /);
            assert.ok(m.description && m.remediation);
        }));
        assert.equal(wrong, 7140); // 14 chapters × 510 wrong options
    });

    test('at least 90% of wrong options get a named misconception (not "not yet grouped")', () => {
        const tags = g6.flatMap((q) => q.misconceptions.map((m) => m.misconceptionId.split(':')[0]));
        const other = tags.filter((t) => t === CATALOG.FALLBACK.id).length;
        assert.ok(other / tags.length <= 0.1, `${((100 * other) / tags.length).toFixed(1)}% not yet grouped`);
    });
});
