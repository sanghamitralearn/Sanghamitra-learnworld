// Cluster per question for the Grade 7 v4 JSON banks (the JSON itself has no
// per-question cluster). One digit per item, in id order: "3" means C3.
// Key = JSON file basename without ".json".
// Diagnostics and rechecks rotate C1,C4,C2,C5,C3,C6 (checked by content); L4 D19-D20 and the
// L4 rechecks (each taking the cluster of the diagnostic skill it re-tests) and all warm-ups
// are assigned by content.
module.exports = {
  'ch01-integers-powers-roots-level-1': { w: '14213213', d: '142536142536142536142536', r: '142536142536' },
  'ch01-integers-powers-roots-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch01-integers-powers-roots-level-3': { w: '14253232', d: '142536142536142536142536', r: '142536142536' },
  'ch01-integers-powers-roots-level-4': { w: '14253652', d: '14253614253614253625', r: '3622562514' },

  'ch02-decimals-level-1': { w: '14153114', d: '142536142536142536142536', r: '142536142536' },
  'ch02-decimals-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch02-decimals-level-3': { w: '44253652', d: '142536142536142536142536', r: '142536142536' },
  'ch02-decimals-level-4': { w: '14253616', d: '14253614253614253625', r: '3622562514' },

  'ch03-fractions-level-1': { w: '61211614', d: '142536142536142536142536', r: '142536142536' },
  'ch03-fractions-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch03-fractions-level-3': { w: '14251636', d: '142536142536142536142536', r: '142536142536' },
  'ch03-fractions-level-4': { w: '14253626', d: '14253614253614253625', r: '3622562514' },

  'ch04-ratio-proportion-percentages-level-1': { w: '14243412', d: '142536142536142536142536', r: '142536142536' },
  'ch04-ratio-proportion-percentages-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch04-ratio-proportion-percentages-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'ch04-ratio-proportion-percentages-level-4': { w: '14253615', d: '14253614253614253625', r: '3622562514' },

  'ch05-algebraic-expressions-equations-level-1': { w: '14236614', d: '142536142536142536142536', r: '142536142536' },
  'ch05-algebraic-expressions-equations-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch05-algebraic-expressions-equations-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'ch05-algebraic-expressions-equations-level-4': { w: '11253616', d: '14253614253614253625', r: '3622562514' },

  'ch06-sequences-functions-graphs-level-1': { w: '14253314', d: '142536142536142536142536', r: '142536142536' },
  'ch06-sequences-functions-graphs-level-2': { w: '14253425', d: '142536142536142536142536', r: '142536142536' },
  'ch06-sequences-functions-graphs-level-3': { w: '14253236', d: '142536142536142536142536', r: '142536142536' },
  'ch06-sequences-functions-graphs-level-4': { w: '14253616', d: '14253614253614253625', r: '3622562514' },

  'ch07-angles-triangles-constructions-level-1': { w: '14153614', d: '142536142536142536142536', r: '142536142536' },
  'ch07-angles-triangles-constructions-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch07-angles-triangles-constructions-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'ch07-angles-triangles-constructions-level-4': { w: '14253614', d: '14253614253614253625', r: '3622562514' },

  'ch08-quadrilaterals-polygons-circles-solids-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'ch08-quadrilaterals-polygons-circles-solids-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch08-quadrilaterals-polygons-circles-solids-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'ch08-quadrilaterals-polygons-circles-solids-level-4': { w: '14253615', d: '14253614253614253625', r: '3622562514' },

  'ch09-area-volume-surface-area-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'ch09-area-volume-surface-area-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch09-area-volume-surface-area-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'ch09-area-volume-surface-area-level-4': { w: '14253615', d: '14253614253614253625', r: '3622562514' },

  'ch10-bearings-transformations-level-1': { w: '13243214', d: '142536142536142536142536', r: '142536142536' },
  'ch10-bearings-transformations-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch10-bearings-transformations-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'ch10-bearings-transformations-level-4': { w: '14253616', d: '14253614253614253625', r: '3622562514' },

  'ch11-statistics-level-1': { w: '13223613', d: '142536142536142536142536', r: '142536142536' },
  'ch11-statistics-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch11-statistics-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'ch11-statistics-level-4': { w: '14253616', d: '14253614253614253655', r: '3652562514' },

  'ch12-probability-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'ch12-probability-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch12-probability-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'ch12-probability-level-4': { w: '14253616', d: '14253614253614253625', r: '3622562514' },

  'ch13-counting-logic-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'ch13-counting-logic-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch13-counting-logic-level-3': { w: '14253236', d: '142536142536142536142536', r: '142536142536' },
  'ch13-counting-logic-level-4': { w: '14253616', d: '14253614253614253625', r: '3622562514' },

  'ch14-rates-measure-puzzles-level-1': { w: '14254314', d: '142536142536142536142536', r: '142536142536' },
  'ch14-rates-measure-puzzles-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch14-rates-measure-puzzles-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'ch14-rates-measure-puzzles-level-4': { w: '14253616', d: '14253614253614253625', r: '3622562514' }
};
