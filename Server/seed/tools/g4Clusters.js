// Cluster per question for the Grade 4 v4 JSON banks (the JSON itself has no
// per-question cluster). One digit per item, in id order: "3" means C3.
// Key = JSON file basename without ".json" (g4chNN-level-N). Ch1-6 keep the maps checked
// against the earlier banks: the 2026-12-23 v2 rewrites (Ch1-4 rechecks, Ch5 pictures) test the same skills.
module.exports = {
  // Ch1 Numbers and Place Value — L1-L3 follow the standard shuffle (checked by content); L4 by content.
  'g4ch01-level-1': { w: '14253645', d: '435216261345346152143265', r: '423651452631' },
  'g4ch01-level-2': { w: '14253645', d: '416523246351346251316524', r: '231652631454' },
  'g4ch01-level-3': { w: '14253614', d: '235416461523165243435621', r: '124543626351' },
  'g4ch01-level-4': { w: '14253614', d: '11651325316254243624', r: '3452165214' },

  // Ch2 Addition and Subtraction — same shuffle; the warm-up item on adding in a good order is C3.
  'g4ch02-level-1': { w: '14253635', d: '435216261345346152143265', r: '423651452631' },
  'g4ch02-level-2': { w: '14253635', d: '416523246351346251316524', r: '231652631454' },
  'g4ch02-level-3': { w: '14253613', d: '235416461523165243435621', r: '124543626351' },
  'g4ch02-level-4': { w: '14253614', d: '25243165631241635624', r: '2364643531' },

  // Ch3 Multiplication and Division — diagnostics follow the standard shuffle (checked by content);
  // L1/L2 rechecks are in a different order, so each takes the cluster of the matching diagnostic skill.
  'g4ch03-level-1': { w: '14253645', d: '435216261345346152143265', r: '215314514236' },
  'g4ch03-level-2': { w: '14253645', d: '416523246351346251316524', r: '131542621354' },
  'g4ch03-level-3': { w: '14253614', d: '235416461523165243435621', r: '124543626351' },
  'g4ch03-level-4': { w: '14253614', d: '4232141356246315656', r: '65164213562' },

  // Ch4 Factors, Multiples and Patterns — clusters rotate C1,C4,C2,C5,C3,C6 (checked by content).
  'g4ch04-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'g4ch04-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'g4ch04-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'g4ch04-level-4': { w: '14253616', d: '14253614253614253625', r: '2536425142' },

  // Ch5 Fractions — L1-L3 rotate C1,C4,C2,C5,C3,C6 (checked by content); L4 by content,
  // each L4 recheck taking the cluster of the diagnostic skill it re-tests.
  'g4ch05-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'g4ch05-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'g4ch05-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'g4ch05-level-4': { w: '14253613', d: '14253614253111253665', r: '3662562511' },

  // Ch6 Decimals, Percentages and Ratio — same rotation; L3 D12 (ordering a decimal, a percentage
  // and a fraction) is C5, and L4 rechecks follow the diagnostic skill they re-test.
  'g4ch06-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'g4ch06-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'g4ch06-level-3': { w: '14253536', d: '142536142535142536142536', r: '142536142536' },
  'g4ch06-level-4': { w: '14253615', d: '14253614253614253625', r: '3622562514' },

  // Ch7 Length, Mass and Capacity: L1-L3 rotate C1,C4,C2,C5,C3,C6 (checked by content); L4 by content.
  'g4ch07-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'g4ch07-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'g4ch07-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'g4ch07-level-4': { w: '14253612', d: '14253614253614253625', r: '3622561514' },

  // Ch8 Time: L1-L3 rotate C1,C4,C2,C5,C3,C6 (checked by content); L4 by content.
  'g4ch08-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'g4ch08-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'g4ch08-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'g4ch08-level-4': { w: '14253616', d: '14253614253614253625', r: '3622562514' },

  // Ch9 Shapes, Perimeter and Area: L1-L3 rotate C1,C4,C2,C5,C3,C6 (checked by content); L4 by content.
  'g4ch09-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'g4ch09-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'g4ch09-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'g4ch09-level-4': { w: '14253616', d: '14253614253614253625', r: '3622562514' },

  // Ch10 Angles, Symmetry and Position: L1-L3 rotate C1,C4,C2,C5,C3,C6 (checked by content); L4 by content.
  'g4ch10-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'g4ch10-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'g4ch10-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'g4ch10-level-4': { w: '14253616', d: '14253614253614253625', r: '3622562514' },

  // Ch11 Handling Data: L1-L3 rotate C1,C4,C2,C5,C3,C6 (checked by content); L4 by content.
  'g4ch11-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'g4ch11-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'g4ch11-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'g4ch11-level-4': { w: '14253611', d: '14253614253614253634', r: '3632562514' },

  // Ch12 Order of Operations and Problem Solving: L1-L3 rotate C1,C4,C2,C5,C3,C6 (checked by content); L4 by content.
  'g4ch12-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'g4ch12-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'g4ch12-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'g4ch12-level-4': { w: '14253661', d: '14253614253614253624', r: '3622562514' }
};
