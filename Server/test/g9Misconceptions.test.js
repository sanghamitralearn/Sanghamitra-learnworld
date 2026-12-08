// Grade 9 misconception tags: every wrong option in the generated Grade 9 seeds carries a tag,
// the tags resolve, and each catalog label lands in its intended consolidated family.
const { test, before, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const CATALOG = require('../seed/tools/g9Misconceptions');
const { splitWrongFeedback } = require('../seed/tools/convertG9Json');
const { mathReviewRows } = require('../utils/attemptReview');

let T;
before(async () => {
    T = await import(pathToFileURL(path.resolve(__dirname, '../../Front/client/src/shared/misconceptionTaxonomy.js')).href);
});

// Generated seed files only run against the database when executed directly, so requiring them is safe.
const seedDir = path.resolve(__dirname, '../seed');
const g9 = fs.readdirSync(seedDir).filter((f) => /^mathSeedG9.*\.js$/.test(f))
    .flatMap((f) => require(path.join(seedDir, f)).allQuestions);

describe('Grade 9 misconception catalog', () => {
    test('a few dozen named misconceptions, each in its intended family', () => {
        assert.ok(CATALOG.length >= 25 && CATALOG.length <= 50, `${CATALOG.length} entries`);
        [...CATALOG, CATALOG.FALLBACK].forEach((e) => {
            assert.equal(T.familyFor(e.label).id, e.family, `${e.id} "${e.label}"`);
            assert.ok(e.fix.length > 20, `${e.id} needs a fix`);
            assert.ok(!e.label.includes('—'), `${e.id} label must not contain an em dash`);
        });
    });
});

describe('Grade 9 seeds', () => {
    test('the bank is all there', () => {
        assert.equal(g9.length > 900, true, `${g9.length} questions`);
    });

    test('every wrong option is tagged and its tag resolves', () => {
        let wrong = 0;
        g9.forEach((q) => q.options.filter((o) => !o.correct).forEach((o) => {
            wrong += 1;
            assert.ok(o.misconceptionId, `${q.chapterSlug} L${q.level} ${q.phase} ${q.itemId}`);
            const m = q.misconceptions.find((x) => x.misconceptionId === o.misconceptionId);
            assert.ok(m, `no misconception for ${o.misconceptionId}`);
            assert.match(m.rootCause, /^[^—]+ — /);
            assert.ok(m.description && m.remediation);
        }));
        assert.equal(wrong, 5100); // 10 chapters × 510 wrong options
    });

    test('at least 90% of wrong options get a named misconception (not "not yet grouped")', () => {
        const tags = g9.flatMap((q) => q.misconceptions.map((m) => m.misconceptionId.split(':')[0]));
        const other = tags.filter((t) => t === CATALOG.FALLBACK.id).length;
        assert.ok(other / tags.length <= 0.1, `${((100 * other) / tags.length).toFixed(1)}% not yet grouped`);
    });

    test('a wrong answer shows its mistake type, the author\'s why and the fix on the admin page', () => {
        const q = g9.find((x) => x.phase === 'diagnostic' && x.chapterSlug === 'ch-1-real-numbers-indices-surds' && x.level === 1 && x.itemId === 'd1');
        const wrongIdx = q.options.findIndex((o) => !o.correct);
        const [row] = mathReviewRows(
            { answers: [{ item_id: 'd1', phase: 'diagnostic', cluster: q.cluster, chosen_index: wrongIdx, option_index: wrongIdx, is_correct: false, misconception_id: q.options[wrongIdx].misconceptionId }] },
            [q]
        ).filter((r) => r.item_id === 'd1');
        assert.ok(row.mistake_tag && row.mistake_why && row.mistake_fix, JSON.stringify(row));
        assert.equal(row.mistake_source, 'designed-option');
        assert.notEqual(T.familyFor(row.mistake_tag).id, 'other');
    });
});

describe('attempts saved before Grade 9 was tagged', () => {
    test('pick up the tag from the chosen option', () => {
        const q = g9.find((x) => x.phase === 'diagnostic' && x.itemId === 'd1' && x.level === 1 && x.chapterSlug === 'ch-1-real-numbers-indices-surds');
        const wrongIdx = q.options.findIndex((o) => !o.correct);
        const rows = mathReviewRows({ answers: [{ item_id: 'd1', phase: 'diagnostic', cluster: q.cluster, chosen_index: 0, option_index: wrongIdx, is_correct: false, misconception_id: '' }] }, [q]);
        const row = rows.find((r) => r.item_id === 'd1');
        assert.ok(row.mistake_tag, 'old attempt should still show a mistake type');
        assert.equal(row.mistake_source, 'designed-option');
    });
});

describe('splitting author feedback', () => {
    test('"Chose X, clause. Fix." -> why = clause, fix = the rest', () => {
        assert.deepEqual(
            splitWrongFeedback('Chose \\(7x^{30}\\), adding the coefficients and multiplying the powers. Do the opposite: multiply the coefficients, add the powers.', '\\(7x^{30}\\)'),
            { why: 'Adding the coefficients and multiplying the powers.', fix: 'Do the opposite: multiply the coefficients, add the powers.' }
        );
    });
    test('"Chose X. Explanation. Fix." -> why = second sentence', () => {
        assert.deepEqual(
            splitWrongFeedback('Chose \\(1 : 1\\). It changes litres to ml using 100 instead of 1000. There are 1000 ml in 1 litre.', '\\(1 : 1\\)'),
            { why: 'It changes litres to ml using 100 instead of 1000.', fix: 'There are 1000 ml in 1 litre.' }
        );
    });
    test('does not split inside maths', () => {
        const { why } = splitWrongFeedback('Chose \\(3\\). It rounds \\(2.5\\) down. Round half up.', '\\(3\\)');
        assert.equal(why, 'It rounds \\(2.5\\) down.');
    });
});
