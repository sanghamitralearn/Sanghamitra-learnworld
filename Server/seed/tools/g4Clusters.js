// Cluster per question for the Grade 4 v4 JSON banks (the JSON itself has no
// per-question cluster). One digit per item, in id order: "3" means C3.
// Key = JSON file basename without ".json".
module.exports = {
  // Ch1 Numbers and Place Value — L1-L3 follow the standard shuffle (checked by content); L4 by content.
  'ch01-numbers-place-value-level-1': { w: '14253645', d: '435216261345346152143265', r: '423651452631' },
  'ch01-numbers-place-value-level-2': { w: '14253645', d: '416523246351346251316524', r: '231652631454' },
  'ch01-numbers-place-value-level-3': { w: '14253614', d: '235416461523165243435621', r: '124543626351' },
  'ch01-numbers-place-value-level-4': { w: '14253614', d: '11651325316254243624', r: '3452165214' },

  // Ch2 Addition and Subtraction — same shuffle; the warm-up item on adding in a good order is C3.
  'ch02-addition-subtraction-level-1': { w: '14253635', d: '435216261345346152143265', r: '423651452631' },
  'ch02-addition-subtraction-level-2': { w: '14253635', d: '416523246351346251316524', r: '231652631454' },
  'ch02-addition-subtraction-level-3': { w: '14253613', d: '235416461523165243435621', r: '124543626351' },
  'ch02-addition-subtraction-level-4': { w: '14253614', d: '25243165631241635624', r: '2364643531' },

  // Ch3 Multiplication and Division — diagnostics follow the standard shuffle (checked by content);
  // L1/L2 rechecks are in a different order, so each takes the cluster of the matching diagnostic skill.
  'ch03-multiplication-division-level-1': { w: '14253645', d: '435216261345346152143265', r: '215314514236' },
  'ch03-multiplication-division-level-2': { w: '14253645', d: '416523246351346251316524', r: '131542621354' },
  'ch03-multiplication-division-level-3': { w: '14253614', d: '235416461523165243435621', r: '124543626351' },
  'ch03-multiplication-division-level-4': { w: '14253614', d: '4232141356246315656', r: '65164213562' },

  // Ch4 Factors, Multiples and Patterns — clusters rotate C1,C4,C2,C5,C3,C6 (checked by content).
  'ch04-factors-multiples-patterns-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'ch04-factors-multiples-patterns-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch04-factors-multiples-patterns-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'ch04-factors-multiples-patterns-level-4': { w: '14253616', d: '14253614253614253625', r: '2536425142' },

  // Ch5 Fractions — L1-L3 rotate C1,C4,C2,C5,C3,C6 (checked by content); L4 by content,
  // each L4 recheck taking the cluster of the diagnostic skill it re-tests.
  'ch05-fractions-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'ch05-fractions-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch05-fractions-level-3': { w: '14253636', d: '142536142536142536142536', r: '142536142536' },
  'ch05-fractions-level-4': { w: '14253613', d: '14253614253111253665', r: '3662562511' },

  // Ch6 Decimals, Percentages and Ratio — same rotation; L3 D12 (ordering a decimal, a percentage
  // and a fraction) is C5, and L4 rechecks follow the diagnostic skill they re-test.
  'ch06-decimals-percentages-ratio-level-1': { w: '14253614', d: '142536142536142536142536', r: '142536142536' },
  'ch06-decimals-percentages-ratio-level-2': { w: '14253625', d: '142536142536142536142536', r: '142536142536' },
  'ch06-decimals-percentages-ratio-level-3': { w: '14253536', d: '142536142535142536142536', r: '142536142536' },
  'ch06-decimals-percentages-ratio-level-4': { w: '14253615', d: '14253614253614253625', r: '3622562514' }
};
