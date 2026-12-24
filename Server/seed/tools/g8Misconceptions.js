// Grade 8 misconception catalog for the v4 JSON banks converted by convertG8Json.js.
// Matching works as in g9Misconceptions.js (first entry whose `match` fits the author's
// feedback wins). The Grade 8 chapters revisit Grade 7 and Grade 9 topics, so each chapter
// reuses the closest existing catalogs, renamed to G8 ids:
//   Ch1 Squares, Cubes and General Form   <- Grade 7 Ch1 (powers, roots) and Ch5 (algebra)
//   Ch2 Expressions and Identities         <- Grade 9 (polynomials, identities) and Grade 7 Ch5
//   Ch3 Percentages and Commercial Maths   <- Grade 7 Ch4 (ratio, percentages, profit, interest)
//   Ch4 Counting and Combinatorics         <- Grade 7 Ch13 (counting and logic)
const G7 = require('./g7Misconceptions');
const G9 = require('./g9Misconceptions');

const g8 = (e) => ({ ...e, id: e.id.replace(/^G[0-9]-/, 'G8-') });
const FALLBACK = { ...G7.FALLBACK, id: 'G8-OTHER', label: 'Not Yet Grouped (Grade 8)' };
const build = (...lists) => {
  const seen = new Set();
  const out = [];
  lists.flat().map(g8).forEach((e) => { if (!seen.has(e.id)) { seen.add(e.id); out.push(e); } });
  return Object.assign(out, { FALLBACK });
};

const CH1 = build(G7.forChapter('ch01-'), G7.forChapter('ch05-'));
const CH2 = build([...G9], G7.forChapter('ch05-'));
const CH3 = build(G7.forChapter('ch04-'));
const CH4 = build(G7.forChapter('ch13-'));
// Ch20 Quadrilaterals <- Grade 7 Ch8 (quadrilaterals, symmetry) and Ch7 (angles, constructions)
// Ch21 Areas and Solids <- Grade 7 Ch9 (area, volume, surface area) and Ch14 (circle area, sectors)
// Ch22 Logic, Deduction and Patterns <- Grade 7 Ch13 (counting and logic) and Ch6 (sequences)
// Ch23 Logical Reasoning <- Grade 7 Ch13 (logic) and Ch10 (reflection, rotation, direction)
const CH20 = build(G7.forChapter('ch08-'), G7.forChapter('ch07-'));
const CH21 = build(G7.forChapter('ch09-'), G7.forChapter('ch14-'));
const CH22 = build(G7.forChapter('ch13-'), G7.forChapter('ch06-'));
const CH23 = build(G7.forChapter('ch13-'), G7.forChapter('ch10-'));

const all = build(CH1, CH2, CH3, CH4, CH20, CH21, CH22, CH23);
module.exports = all;
module.exports.FALLBACK = FALLBACK;
module.exports.forChapter = (chapterKey) => {
  if (/^ch01-/.test(chapterKey)) return CH1;
  if (/^ch02-/.test(chapterKey)) return CH2;
  if (/^ch03-/.test(chapterKey)) return CH3;
  if (/^ch20-/.test(chapterKey)) return CH20;
  if (/^ch21-/.test(chapterKey)) return CH21;
  if (/^ch22-/.test(chapterKey)) return CH22;
  if (/^ch23-/.test(chapterKey)) return CH23;
  return CH4;
};
