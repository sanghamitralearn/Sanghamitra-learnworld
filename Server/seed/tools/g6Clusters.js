// Cluster per question for the Grade 6 v4 JSON banks (the JSON itself has no
// per-question cluster). One digit per item, in id order: "3" means C3.
// Key = JSON file basename without ".json".
module.exports = {
  // Ch1 Large Numbers — L1-L3 rotate C1,C4,C2,C5,C3,C6 (checked by content); L4 by content,
  // each L4 recheck taking the cluster of the diagnostic skill it re-tests.
  'ch01-large-numbers-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'ch01-large-numbers-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch01-large-numbers-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'ch01-large-numbers-level-4': { w: '14253616', d: '14253614253614253625', r: '3622562514' },

  // Ch2 Integers — L1-L3 same rotation (checked by content); L4 by content.
  'ch02-integers-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'ch02-integers-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch02-integers-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'ch02-integers-level-4': { w: '14253616', d: '14263414263514253626', r: '3622624614' },

  // Ch3 Factors, Primes, Indices and Roots — diagnostics and rechecks rotate (checked by content;
  // L3 D15, LCM − HCF, is C3); warm-ups and L4 by content.
  'ch03-factors-primes-indices-roots-level-1': { w: '14252314', d: '142536142536142536142536', r: '142536142536' },
  'ch03-factors-primes-indices-roots-level-2': { w: '14253225', d: '142536142536142536142536', r: '142536142536' },
  'ch03-factors-primes-indices-roots-level-3': { w: '14253633', d: '142536142536143536142536', r: '142536142536' },
  'ch03-factors-primes-indices-roots-level-4': { w: '14253213', d: '14253614253614253325', r: '3322562514' },

  // Ch4 Fractions — diagnostics and rechecks L1-L3 rotate (checked by content); warm-ups and L4 by content.
  'ch04-fractions-level-1': { w: '14251514', d: '142536142536142536142536', r: '142536142536' },
  'ch04-fractions-level-2': { w: '14253124', d: '142536142536142536142536', r: '142536142536' },
  'ch04-fractions-level-3': { w: '14253536', d: '142536142536142536142536', r: '142536142536' },
  'ch04-fractions-level-4': { w: '14253612', d: '14253614253614253626', r: '3622562514' },

  // Ch5 Decimals — same pattern.
  'ch05-decimals-level-1': { w: '14223414', d: '142536142536142536142536', r: '142536142536' },
  'ch05-decimals-level-2': { w: '14253624', d: '142536142536142536142536', r: '142536142536' },
  'ch05-decimals-level-3': { w: '14253655', d: '142536142536142536142536', r: '142536142536' },
  'ch05-decimals-level-4': { w: '14253615', d: '14253614253614253625', r: '3622562514' },

  // Ch6 Percentages, Ratio and Proportion — same pattern.
  'ch06-percentages-ratio-proportion-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'ch06-percentages-ratio-proportion-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch06-percentages-ratio-proportion-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'ch06-percentages-ratio-proportion-level-4': { w: '14253614', d: '14253614253614253425', r: '3422562514' },

  // Ch7 Algebraic Expressions and Equations — diagnostics and rechecks L1-L3 rotate (checked by
  // content); warm-ups and L4 by content.
  'ch07-algebraic-expressions-equations-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'ch07-algebraic-expressions-equations-level-2': { w: '14253425', d: '142536142536142536142536', r: '142536142536' },
  'ch07-algebraic-expressions-equations-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'ch07-algebraic-expressions-equations-level-4': { w: '14253614', d: '14253614253614253425', r: '3422562514' },

  // Ch8 Sequences, Functions and Graphs — same pattern (L4 D18, a worked nth term, is C2).
  'ch08-sequences-functions-graphs-level-1': { w: '14243515', d: '142536142536142536142536', r: '142536142536' },
  'ch08-sequences-functions-graphs-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch08-sequences-functions-graphs-level-3': { w: '14253235', d: '142536142536142536142536', r: '142536142536' },
  'ch08-sequences-functions-graphs-level-4': { w: '14243513', d: '14253614253614253225', r: '3222552154' },

  // Ch9 Lines and Angles — same pattern (L4 D18, two bisectors on a line, is C6).
  'ch09-lines-angles-level-1': { w: '12253313', d: '142536142536142536142536', r: '142536142536' },
  'ch09-lines-angles-level-2': { w: '14253325', d: '142536142536142536142536', r: '142536142536' },
  'ch09-lines-angles-level-3': { w: '14253633', d: '142536142536142536142536', r: '142536142536' },
  'ch09-lines-angles-level-4': { w: '14253616', d: '14253614253614253625', r: '3622532514' },

  // Ch10 Shapes, Symmetry and Transformations — same pattern.
  'ch10-shapes-symmetry-transformations-level-1': { w: '14253313', d: '142536142536142536142536', r: '142536142536' },
  'ch10-shapes-symmetry-transformations-level-2': { w: '14253225', d: '142536142536142536142536', r: '142536142536' },
  'ch10-shapes-symmetry-transformations-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'ch10-shapes-symmetry-transformations-level-4': { w: '14253612', d: '14253614253614253425', r: '2514533525' },

  // Ch11 Perimeter, Area and Volume — diagnostics and rechecks L1-L3 rotate; warm-ups, L4
  // challenge items (D17-D20) and L4 rechecks by content.
  'ch11-perimeter-area-volume-level-1': { w: '14251514', d: '142536142536142536142536', r: '142536142536' },
  'ch11-perimeter-area-volume-level-2': { w: '14253525', d: '142536142536142536142536', r: '142536142536' },
  'ch11-perimeter-area-volume-level-3': { w: '14253535', d: '142536142536142536142536', r: '142536142536' },
  'ch11-perimeter-area-volume-level-4': { w: '64253241', d: '14253614253614253425', r: '2514233425' },

  // Ch12 Statistics and Probability — same pattern.
  'ch12-statistics-probability-level-1': { w: '14253114', d: '142536142536142536142536', r: '142536142536' },
  'ch12-statistics-probability-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch12-statistics-probability-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'ch12-statistics-probability-level-4': { w: '14253623', d: '14253614253614253625', r: '2514333625' },

  // Ch13 Counting and Logic — same pattern.
  'ch13-counting-logic-level-1': { w: '14253113', d: '142536142536142536142536', r: '142536142536' },
  'ch13-counting-logic-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch13-counting-logic-level-3': { w: '14253633', d: '142536142536142536142536', r: '142536142536' },
  'ch13-counting-logic-level-4': { w: '14253616', d: '14253614253614253624', r: '3431655325' },

  // Ch14 Number Puzzles — same pattern.
  'ch14-number-puzzles-level-1': { w: '14253514', d: '142536142536142536142536', r: '142536142536' },
  'ch14-number-puzzles-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch14-number-puzzles-level-3': { w: '14253632', d: '142536142536142536142536', r: '142536142536' },
  'ch14-number-puzzles-level-4': { w: '16253614', d: '14253614253614253325', r: '1425352565' }
};
