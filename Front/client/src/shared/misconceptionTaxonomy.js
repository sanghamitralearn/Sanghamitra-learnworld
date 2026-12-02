// Consolidated misconception taxonomy. The question bank tags each wrong option with a very
// specific label ("Second-Step-Drop", "Final-Step Omission", "Missing Final Step" …), about 1,400
// distinct labels in total, so one student's mistakes rarely repeat and can't be counted. This
// file groups those labels into a few dozen named families that recur across chapters and grades.
// The original label is kept as the sub-type, so nothing is lost.
//
// Families are matched in order by keywords in the label; the first match wins. Coverage of the
// current bank is checked by Server/test/taxonomy.test.js. To refine a family, edit its `match`
// list and re-run the tests. Plain JS (no React) so the server tests can import it.

export const FAMILIES = [
  // ---- Direction and operation (merges Operation-Reversal, Direction-Reversal, Same-Sign Default …)
  {
    id: 'reversed-operation',
    name: 'Reversed operation or direction',
    why: 'Uses the opposite operation or works in the wrong direction (adds instead of subtracts, multiplies instead of divides, reverses an order or a ratio).',
    fix: 'Before calculating, say in words what the question asks you to do, and check the answer makes sense in the other direction.',
    match: [/revers/i, /direction/i, /same-sign/i, /inverse operation/i, /wrong inverse/i, /instead of (multiplication|division|addition|subtraction)/i, /addition-instead/i,
      /wrong-operation|wrong operation|operation (substitut|selection|confus|reversed|type)|operation substituted/i, /multiplication\/division/i, /direct-addition/i]
  },
  {
    id: 'missing-step',
    name: 'Stops before the last step',
    why: 'Does part of a multi-step problem correctly but leaves out a step, often the final one.',
    fix: 'Write the steps as a short plan first and tick each one off; reread the question before giving the answer.',
    match: [/omi(t|ss)/i, /missing/i, /incomplete/i, /drop/i, /stopped early/i, /not (applied|completed|continued|derived|computed|reduced|extracted|solved|performed|subtracted)/i, /skipp/i, /neglect/i, /no-operation/i, /partial/i, /underused/i, /left[- ]unconverted/i, /not actually computed/i,
      /abandon/i, /premature stop|premature stopping|premature-stop|undershoot/i, /ignored/i]
  },
  {
    id: 'extra-step',
    name: 'Adds a step that isn’t needed',
    why: 'Does an extra operation (doubles, halves, divides again) or over-reduces, so a correct working is spoiled.',
    fix: 'After each step, ask what the question needs next; stop when that is found.',
    match: [/extraneous/i, /\bextra\b/i, /over-reduction|over-subtraction/i, /premature multiplication/i, /repeated subtraction/i, /halved incorrectly|wrong dimension halved/i]
  },
  // ---- Number
  {
    id: 'place-value',
    name: 'Place value and powers of ten',
    why: 'Loses track of place value: shifts digits the wrong number of places, miscounts zeros or puts a digit in the wrong column.',
    fix: 'Use a place-value chart and line up digits by column; count the zeros or decimal places out loud.',
    match: [/power-of-ten|power of ten/i, /zero/i, /shift/i, /place/i, /column/i, /digit/i, /magnitude/i, /decimal/i, /period promotion/i, /comma/i, /grouping/i, /regroup/i, /roman/i, /numeral/i]
  },
  {
    id: 'rounding-estimation',
    name: 'Rounding and estimation',
    why: 'Rounds in the wrong direction or at the wrong place, rounds too early, or treats an estimate as exact.',
    fix: 'Circle the rounding digit, look only at the next digit, and round once at the end.',
    match: [/round/i, /truncat/i, /estimat/i, /approximat/i, /nearest/i]
  },
  {
    id: 'computation-slip',
    name: 'Calculation slip',
    why: 'Chooses the right method but makes an arithmetic slip (a times-table fact, a carry or a borrow).',
    fix: 'Check the answer with the inverse operation or a quick estimate.',
    match: [/computation/i, /arithmetic/i, /slip/i, /borrow/i, /carry/i, /calculation/i, /multiplication error|division error|subtraction error|addition error/i, /fact table/i]
  },
  {
    id: 'factors-multiples',
    name: 'Factors, multiples and primes',
    why: 'Confuses factors with multiples (HCF with LCM), misses a factor, or stops before finding the highest or lowest one.',
    fix: 'List factors in pairs, or use a factor tree; check the answer divides (or is divided by) every number.',
    match: [/factor/i, /multiple/i, /prime/i, /\bhcf\b|highest common/i, /\blcm\b|least common multiple|least-vs-common/i, /divisor/i, /divisib/i]
  },
  {
    id: 'fractions',
    name: 'Fraction rules mixed up',
    why: 'Applies whole-number habits to fractions: adds denominators, flips the wrong fraction, or leaves the answer unsimplified.',
    fix: 'Use fraction strips or a number line; keep the denominator when adding like fractions; simplify at the end.',
    match: [/denominator/i, /numerator/i, /reciprocal/i, /fraction/i, /improper/i, /proper-as/i, /unsimplif/i, /simplif/i, /equivalen/i, /mixed number/i]
  },
  {
    id: 'percent-ratio',
    name: 'Percentages, ratio and rate',
    why: 'Uses the wrong base for a percentage, reverses a ratio, or misreads a rate.',
    fix: 'Ask "percent of what?" and label each quantity with its unit before calculating.',
    match: [/percent/i, /ratio/i, /\brate\b/i, /proportion/i, /multiplier/i, /scale/i, /growth/i, /interest/i]
  },
  {
    id: 'negatives-signs',
    name: 'Negative numbers and signs',
    why: 'Drops or mixes up a minus sign, especially when multiplying, squaring or substituting negatives.',
    fix: 'Put negative numbers in brackets when substituting, and apply the sign rules one step at a time.',
    match: [/sign/i, /negative/i, /absolute value/i, /double-negative/i]
  },
  // ---- Algebra
  {
    id: 'powers-roots',
    name: 'Powers, roots and index laws',
    why: 'Misapplies an index law, treats a power as multiplication, or distributes a root over addition.',
    fix: 'Write the power out as repeated multiplication to check the rule.',
    match: [/exponent/i, /\bpower/i, /index|indices/i, /root/i, /squar/i, /cube/i, /surd/i]
  },
  {
    id: 'order-brackets',
    name: 'Order of operations and brackets',
    why: 'Works left to right or ignores brackets, so operations are done in the wrong order.',
    fix: 'Mark brackets first, then powers, then × ÷, then + −; show each step on a new line.',
    match: [/order of operations/i, /bracket/i, /parenthes/i, /scope/i, /distribut/i, /expan/i, /cross term/i]
  },
  {
    id: 'equations',
    name: 'Equations, expressions and formulae',
    why: 'Undoes operations in the wrong order, mixes up an expression and an equation, or substitutes incorrectly.',
    fix: 'Do the same to both sides, one operation at a time, and substitute the answer back to check it.',
    match: [/equation/i, /formula/i, /expression/i, /substitut/i, /variable/i, /like terms?/i, /constant/i, /term/i, /cancel/i, /rearrang/i]
  },
  {
    id: 'patterns-sequences',
    name: 'Patterns and sequences',
    why: 'Misreads the rule of a pattern, miscounts the step, or extends it to the wrong term.',
    fix: 'Write the term number above each term and test the rule on two terms before using it.',
    match: [/pattern/i, /sequence/i, /common difference/i, /\bn\b used|value of n/i, /cycle/i, /nth|n-th/i, /arithmetic pattern/i]
  },
  // ---- Measures, shape, data
  {
    id: 'units-measures',
    name: 'Units, time and conversions',
    why: 'Mixes units, uses the wrong conversion factor, or compares quantities in different units.',
    fix: 'Convert everything to the same unit first and write the unit next to every number.',
    match: [/unit/i, /conver/i, /am\/pm|time/i, /money|rupee|paise/i, /calendar|clock/i, /midnight|minutes|bridging/i, /metric prefix/i, /weight|fee|charge/i]
  },
  {
    id: 'shape-geometry',
    name: 'Shape and angle properties',
    why: 'Confuses shapes, angle types or 3D properties, or uses the wrong area or perimeter formula.',
    fix: 'Sketch and label the shape, and name the property being used before calculating.',
    match: [/shape/i, /angle/i, /polygon|triangle|quadrilateral|circle|vertex|vertices|edge|face/i, /3d|solid/i, /perimeter|area|volume/i, /symmetr/i, /reflect|rotat|translat/i, /parallel|perpendicular/i]
  },
  {
    id: 'coordinates-graphs',
    name: 'Coordinates, graphs and data reading',
    why: 'Reads the wrong row, bar, axis or key, or mixes up the x and y coordinates.',
    fix: 'Put a finger on the axis label first, then trace across or up with a ruler.',
    match: [/coordinate/i, /axis|axes/i, /quadrant/i, /graph/i, /\bbar\b/i, /\brow\b/i, /\bkey\b/i, /table/i, /chart/i, /reading/i, /mean|median|mode|range|midpoint/i]
  },
  // ---- Reading and reasoning
  {
    id: 'wrong-value-reported',
    name: 'Answers a different question',
    why: 'Works something out but reports another number: a given value, an intermediate result or the wrong part of the answer.',
    fix: 'Underline what the question asks for and check the final answer matches it.',
    match: [/report/i, /restat/i, /given (value|number)/i, /wrong (value|number|component|row)/i, /selected/i, /operand/i, /component/i]
  },
  {
    id: 'misreads-question',
    name: 'Misreads words or symbols',
    why: 'Misreads a maths word, keyword or symbol, so the right method is applied to the wrong problem.',
    fix: 'Build a word wall of maths vocabulary; read the question twice and restate it in your own words.',
    match: [/vocabulary/i, /keyword/i, /misread/i, /wording|word problem/i, /definition/i, /notation/i, /term(inology)?\b.*confus/i, /label/i]
  },
  {
    id: 'counting-off-by-one',
    name: 'Counting and off-by-one',
    why: 'Counts one too many or too few (fence-post errors), or leaves an item out of a total.',
    fix: 'Count with a small example first (e.g. 1 to 3) and check whether the ends are included.',
    match: [/off-by-one|off by one/i, /count/i, /miscount/i, /plus-one/i, /addend/i, /sum/i, /total/i, /tally/i, /half symbol/i]
  },
  {
    id: 'guess-no-check',
    name: 'Guesses without checking',
    why: 'Picks an answer that looks right without testing it against all the conditions.',
    fix: 'Test the chosen answer against every condition in the question before committing.',
    match: [/guess/i, /untested/i, /verif/i, /check/i, /counter-example/i, /condition/i, /constraint/i, /boundar/i, /assum/i, /bias/i, /surface/i, /candidate/i, /not actually compared/i, /compar/i,
      /endpoint/i, /bound/i, /interval/i, /non-minimal|minimal choice/i, /visual similarity/i, /error (location|type) misidentified/i]
  },
  {
    id: 'rule-misapplied',
    name: 'Rule applied where it doesn’t fit',
    why: 'Uses a familiar rule or method in a situation where it doesn’t apply, or applies it inconsistently.',
    fix: 'Ask "does this rule apply here?" and try it on a simple case you know the answer to.',
    match: [/rule/i, /misappl/i, /method/i, /overgeneral/i, /relationship/i, /classif/i, /convention/i, /case analysis/i,
      /category/i, /confusion/i, /swap/i, /compound/i, /probability/i]
  }
];

export const OTHER_FAMILY = {
  id: 'other',
  name: 'Other (not yet grouped)',
  why: '',
  fix: '',
  match: []
};

const cache = new Map();

// The family for one bank label (e.g. "Second-Step-Drop" -> "Stops before the last step").
export function familyFor(tag) {
  const key = String(tag || '').trim();
  if (!key) return OTHER_FAMILY;
  if (cache.has(key)) return cache.get(key);
  const family = FAMILIES.find((f) => f.match.some((re) => re.test(key))) || OTHER_FAMILY;
  cache.set(key, family);
  return family;
}
