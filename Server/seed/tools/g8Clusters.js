// Cluster per question for the Grade 8 v4 JSON banks (the JSON itself has no
// per-question cluster). One digit per item, in id order: "3" means C3.
// Key = JSON file basename without ".json".
// Diagnostics and rechecks rotate through the clusters (checked by content):
//   ch01 and ch04 rotate C1,C4,C2,C5,C3,C6; ch02 and ch03 rotate C1..C6 in order.
// L4 D19-D20, the L4 rechecks and all warm-ups are assigned by content.
const R142 = '142536'.repeat(4), R123 = '123456'.repeat(4);
const r142 = '142536'.repeat(2), r123 = '123456'.repeat(2);

module.exports = {
  'ch01-squares-cubes-general-form-level-1': { w: '14243314', d: R142, r: r142 },
  'ch01-squares-cubes-general-form-level-2': { w: '14253625', d: R142, r: r142 },
  'ch01-squares-cubes-general-form-level-3': { w: '14253636', d: R142, r: r142 },
  'ch01-squares-cubes-general-form-level-4': { w: '14253325', d: '14253614253614253625', r: '4512335325' },

  'ch02-expressions-identities-factorising-level-1': { w: '12342212', d: R123, r: r123 },
  'ch02-expressions-identities-factorising-level-2': { w: '12345225', d: R123, r: r123 },
  'ch02-expressions-identities-factorising-level-3': { w: '12345536', d: R123, r: r123 },
  'ch02-expressions-identities-factorising-level-4': { w: '13345615', d: '12345612345612345612', r: '1363245565' },

  'ch03-percentages-commercial-maths-level-1': { w: '12345614', d: R123, r: r123 },
  'ch03-percentages-commercial-maths-level-2': { w: '12345625', d: R123, r: r123 },
  'ch03-percentages-commercial-maths-level-3': { w: '12345636', d: R123, r: r123 },
  'ch03-percentages-commercial-maths-level-4': { w: '12345616', d: '12345612345612345612', r: '1233455525' },

  'ch04-counting-combinatorics-level-1': { w: '12153214', d: R142, r: r142 },
  'ch04-counting-combinatorics-level-2': { w: '14253425', d: R142, r: r142 },
  'ch04-counting-combinatorics-level-3': { w: '14253434', d: R142, r: r142 },
  'ch04-counting-combinatorics-level-4': { w: '54254524', d: '14253614253614253625', r: '1245234526' },

  // ch20-ch23 rotate C1..C6 in order.
  'ch20-quadrilaterals-level-1': { w: '12345612', d: R123, r: r123 },
  'ch20-quadrilaterals-level-2': { w: '12345625', d: R123, r: r123 },
  'ch20-quadrilaterals-level-3': { w: '12345626', d: R123, r: r123 },
  'ch20-quadrilaterals-level-4': { w: '36325616', d: '12345612345612345612', r: '1233456625' },

  'ch21-areas-solids-level-1': { w: '33346634', d: R123, r: r123 },
  'ch21-areas-solids-level-2': { w: '12345626', d: R123, r: r123 },
  'ch21-areas-solids-level-3': { w: '32345636', d: R123, r: r123 },
  'ch21-areas-solids-level-4': { w: '12346616', d: '12345612345612345612', r: '1233466625' },

  'ch22-logic-deduction-patterns-level-1': { w: '12345435', d: R123, r: r123 },
  'ch22-logic-deduction-patterns-level-2': { w: '12345625', d: R123, r: r123 },
  'ch22-logic-deduction-patterns-level-3': { w: '12345634', d: R123, r: r123 },
  'ch22-logic-deduction-patterns-level-4': { w: '12345634', d: '12345612345612345612', r: '1235451356' },

  'ch23-logical-reasoning-level-1': { w: '12345214', d: R123, r: r123 },
  'ch23-logical-reasoning-level-2': { w: '12345225', d: R123, r: r123 },
  'ch23-logical-reasoning-level-3': { w: '12345233', d: R123, r: r123 },
  'ch23-logical-reasoning-level-4': { w: '12345635', d: '12345612345612345612', r: '1223316145' }
};
