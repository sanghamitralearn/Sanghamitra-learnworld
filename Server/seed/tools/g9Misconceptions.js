// Grade 9 misconception catalog: a few dozen named misconceptions that the Grade 9 question bank's
// wrong options are tagged with (by convertG9Json.js).
//
// The bank's JSON has no misconception field, but every wrong option has author-written feedback
// that names the error ("Chose 7x^{30}, adding the coefficients and multiplying the powers. Do the
// opposite: …"). The converter matches that feedback against `match` below (first match wins,
// error clause first, then the whole feedback) and keeps the author's own words as the "why" and
// the "fix". `family` is the consolidated family in Front/client/src/shared/misconceptionTaxonomy.js
// that `label` must map to; Server/test/g9Misconceptions.test.js checks it.
//
// To refine: edit a `match` list (or add an entry), re-run
//   node seed/tools/convertG9Json.js seed/g9-json
// then re-seed Grade 9 and run the tests.

const ENTRIES = [
  // ---- Reading the question / choosing a step
  { id: 'G9-STEP', label: 'Error Location Misidentified', family: 'guess-no-check',
    fix: 'Check each step against the one before it; the first line that does not follow is the error.',
    match: [/step \d+ is correct/i, /first line that does not follow/i, /^Chose "?Step/i, /^Step \d+ is wrong/i] },
  { id: 'G9-WRONGQ', label: 'Wrong Value Reported', family: 'wrong-value-reported',
    fix: 'Underline what the question asks for and check the final answer matches it.',
    match: [/the question asks/i, /asks for/i, /\brather than\b/i, /right [a-z ]+ but the wrong/i,/^It is the [a-z ]+ (for|of|after|before|in) /i, /^They are the /i, /reports it as/i, /the other end ?point/i, /to the whole/i, /coefficient of the first term written/i,/, not the (number|value|time|amount|answer|length|total|cost)/i, /\bit is the [^.]*, not\b/i, /\bnot how much\b/i, /\bis the time for\b/i, /\bnot the local\b/i] },

  // ---- Number
  { id: 'G9-NUMSET', label: 'Number Set Classification Confused', family: 'rule-misapplied',
    fix: 'A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats.',
    match: [/\b(ir)?rational\b/i, /\bnatural numbers?\b/i, /\bwhole numbers?\b/i, /decimal (stops|never stops|repeats|recurs)/i, /recurs|recurring|terminat|never ends/i] },
  { id: 'G9-SURD', label: 'Surd Rule Misapplied (Square Root)', family: 'powers-roots',
    fix: 'Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared.',
    match: [/surd|rationalis/i, /in front of the root/i,/squar(es|ing) only the \\sqrt/i, /root (away|stays|of a sum|over)/i, /cancell?ing the root/i, /(takes?|taking) (the |its )?(square |cube )?root/i, /instead of taking its root/i, /\\sqrt\[3\]|cube root/i, /\\sqrt\{[^}]*\} (as|with|for)\b/i, /under the root/i] },
  { id: 'G9-INDEX', label: 'Exponent Rule Confused', family: 'powers-roots',
    fix: 'Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply.',
    match: [/\bpowers?\b(?! of 10)/i, /\bindex|indices|exponent/i, /different bases|same base/i] },
  { id: 'G9-STDFORM', label: 'Standard Form Power-of-Ten Shift', family: 'place-value',
    fix: 'In standard form A × 10^n, 1 ≤ A < 10; compare the powers of 10 first, then the front numbers.',
    match: [/standard form/i, /power of 10/i, /× 10\^/i] },
  { id: 'G9-ROUND', label: 'Rounding or Significant Figures Error', family: 'rounding-estimation',
    fix: 'Circle the last digit to keep, look only at the next digit, and round every number before estimating.',
    match: [/\bround/i, /significant figure/i, /decimal places?/i, /estimat/i, /\bcuts? [^.]* to \d/i, /truncat/i] },
  { id: 'G9-BOUNDS', label: 'Bounds Misapplied (Upper/Lower Boundary)', family: 'guess-no-check',
    fix: 'Bounds are half the rounding unit either side; for a maximum or minimum, pick the bound of each value that pushes the answer that way.',
    match: [/\bbounds?\b/i, /half (the|a) (rounding )?unit/i, /rounding unit/i, /either side/i] },
  { id: 'G9-DECIMAL', label: 'Decimal Point Shift', family: 'place-value',
    fix: 'Line digits up by place value; multiplying by 100 moves digits two places.',
    match: [/decimal point/i, /one place out/i, /\bplaces? (to the )?(left|right)\b/i] },

  // ---- Percentages, ratio and rate
  { id: 'G9-REVERSE', label: 'Percentage Taken of the New Amount Instead of the Original', family: 'percent-ratio',
    fix: 'To find the original, divide by the multiplier; do not take the percentage of the new amount.',
    match: [/undoes? only/i, /reverse/i, /original (price|amount|value|number)/i, /of the new (amount|price|value)/i, /divide by the multiplier/i] },
  { id: 'G9-MULTIPLIER', label: 'Percentage Multiplier Misapplied', family: 'percent-ratio',
    fix: 'Turn each percentage change into a multiplier (e.g. +5% → 1.05, −20% → 0.80) and multiply the multipliers.',
    match: [/multiplier/i, /adds the percentages/i, /multiplies the percentages/i, /percentage (change|increase|decrease)/i, /\\%|%/] },
  { id: 'G9-GROWTH', label: 'Growth and Decay Confused (Interest)', family: 'percent-ratio',
    fix: 'Rising values use a multiplier above 1, falling values below 1; compound interest multiplies once per year.',
    match: [/growth|decay|depreciat|compound|simple interest|interest/i, /value is falling|value is rising/i] },
  { id: 'G9-RATIO', label: 'Ratio Parts or Order Mixed Up', family: 'percent-ratio',
    fix: 'Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question.',
    match: [/\bratio\b/i, /\bparts?\b/i, /\bshares?\b/i, /wrong way round/i] },
  { id: 'G9-PROPORTION', label: 'Direct and Inverse Proportion Confused', family: 'percent-ratio',
    fix: 'Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first.',
    match: [/proportional|proportion/i, /\\propto|∝/, /constant of proportionality/i, /\binverse(ly)?\b/i, /taps|workers|days/i] },
  { id: 'G9-RATE', label: 'Rate Misread (Speed, Density, Average)', family: 'percent-ratio',
    fix: 'Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time.',
    match: [/\bspeed\b|km\/h|\bdensity\b|average speed|total distance|total time/i, /\brate\b/i, /exchange/i] },
  { id: 'G9-TIME', label: 'Time Conversion Error (Hours/Minutes, Time Zones)', family: 'units-measures',
    fix: 'An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses.',
    match: [/\bhours?\b|\bminutes?\b|hundredths of an hour|a\.m\.|p\.m\.|time zone|local time|arrival time/i] },
  { id: 'G9-UNITS', label: 'Unit Conversion Error', family: 'units-measures',
    fix: 'Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number.',
    match: [/\bml\b|litres? to|to litres|\bkm\b to|metres? to|to metres|\bcm\b to|to \bcm\b|kg to|grams? to|convert|conversion|using 100 instead of 1000|instead of 1000/i, /area grows|area by|volume grows/i] },

  // ---- Algebra
  { id: 'G9-FACTORPAIR', label: 'Factor Pair Sum/Product Mixed Up', family: 'factors-multiples',
    fix: 'For x² + bx + c, find two numbers that multiply to c and add to b; check by expanding.',
    match: [/multiply to [^.]*add to/i, /add to [^.]*multiply to/i, /add(s)? to −?\d+, not/i] },
  { id: 'G9-MIDDLE', label: 'Cross Term Lost When Expanding Brackets', family: 'order-brackets',
    fix: '(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost.',
    match: [/middle term/i, /cross (term|product)/i, /squaring each term/i] },
  { id: 'G9-IDENTITY', label: 'Algebraic Identity Misapplied', family: 'rule-misapplied',
    fix: 'Match the expression to the identity first: a² − b² = (a − b)(a + b) has exactly two square terms.',
    match: [/difference of (two )?squares/i, /\bidentity\b/i, /perfect square/i] },
  { id: 'G9-FACTORTHM', label: 'Factor Theorem Not Verified', family: 'factors-multiples',
    fix: '(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get.',
    match: [/factor theorem|remainder theorem|\bremainder\b|is not a factor|makes \([^)]*\) zero/i, /\bdivisor\b|value of the polynomial|^Substituting x = /i] },
  { id: 'G9-FACTORISE', label: 'Factorisation Not Finished', family: 'factors-multiples',
    fix: 'Take out the highest common factor first, then check whether what is left factorises again.',
    match: [/factoris/i, /common factor/i, /\bhcf\b/i] },
  { id: 'G9-CANCEL', label: 'Fraction Not Fully Simplified (Cancelling)', family: 'fractions',
    fix: 'Factorise top and bottom fully, then cancel only whole factors that appear on both.',
    match: [/cancel/i, /not fully simplified/i, /simplif/i] },
  { id: 'G9-FRACTION', label: 'Fraction Rule Misapplied (Denominators)', family: 'fractions',
    fix: 'Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal.',
    match: [/denominator|numerator|\btops?\b|\bbottoms?\b|reciprocal|fraction bar|common denominator|upside down/i] },
  { id: 'G9-PARTIAL', label: 'Partial Operation Applied (Brackets Not Respected)', family: 'missing-step',
    fix: 'Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside.',
    match: [/\bonly the (first|second|top|bottom|one|x|y)\b/i, /not squaring the (first|second|other)/i, /on its own/i, /squaring [a-z] − [a-z]/i,/\bonly [a-z0-9]+ by\b/i, /every term/i, /whole of/i, /each term/i, /\bonly one\b/i, /but not the/i] },
  { id: 'G9-REARRANGE', label: 'Inverse Operations Applied in Wrong Order', family: 'reversed-operation',
    fix: 'To change the subject, undo the operations in reverse order, doing the same to both sides each time.',
    match: [/both sides/i, /\bsubject\b/i, /other side/i, /moves? the \d+ across|across without/i, /\bundo/i, /before (dividing|multiplying)/i] },
  { id: 'G9-QUADRATIC', label: 'Quadratic Equation Solved Incorrectly (Lost Solution)', family: 'equations',
    fix: 'Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a.',
    match: [/divides by x/i, /loses the root/i, /sum and the product of the (solutions|roots)/i, /roots of the/i,/\\pm|±/, /\b2a\b/i, /completing the square|half of it/i, /both (roots|solutions|x values)/i, /quadratic/i] },
  { id: 'G9-SIMULT', label: 'Simultaneous Equations Substitution Error', family: 'equations',
    fix: 'Substitute each x into the same original equation and check the pair satisfies both equations.',
    match: [/simultaneous/i, /\by = [^,.]*x/i, /\bpair\b/i, /(first|second) equation/i] },
  { id: 'G9-INEQUALITY', label: 'Inequality Direction Reversed', family: 'reversed-operation',
    fix: 'Multiplying or dividing an inequality by a negative number reverses its direction.',
    match: [/inequalit/i, /\bflip/i, /direction of the/i, /[<>≤≥]/] },
  { id: 'G9-SIGN', label: 'Sign Error (Negative Numbers)', family: 'negatives-signs',
    fix: 'Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end.',
    match: [/\bsigns?\b/i, /\bminus\b/i, /\bnegative/i] },
  { id: 'G9-DEGREE', label: 'Coefficient, Term or Degree Misread', family: 'equations',
    fix: 'The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree.',
    match: [/\bdegree\b/i, /power of x only/i, /number of terms|three terms|two terms/i, /\bcoefficients?\b/i, /constant term|no number is written|middle number/i] },
  { id: 'G9-COUNT', label: 'Counting Off-By-One', family: 'counting-off-by-one',
    fix: 'Count with a small case first and decide whether the end points are included.',
    match: [/\bcounts? the\b|\bcounted\b|\bcounting\b/i, /gaps between/i, /one too (many|few)|off by one/i, /strictly between/i] },
  { id: 'G9-SWAP', label: 'Values Swapped (Order Confused)', family: 'rule-misapplied',
    fix: 'Label each value before using it, and check it goes in the right place in the formula or answer.',
    match: [/\bswap(s|ping|ped)?\b/i, /wrong way round/i, /the other way round/i] },

  // ---- General
  { id: 'G9-COMPARE', label: 'Values Not Actually Compared', family: 'guess-no-check',
    fix: 'Work out each value before comparing; do not judge by how a number looks.',
    match: [/bigger|smaller|larger|greatest|least|compare|only looks like/i] },
  { id: 'G9-INCOMPLETE', label: 'Multi-Step Process Abandoned (Missing Final Step)', family: 'missing-step',
    fix: 'Write the steps as a short plan and tick each off; reread the question before giving the answer.',
    match: [/forgets?|forgetting/i, /leaves? (out|it)|leaving out/i, /left out/i, /has not been|was never|never taken/i, /stops|stopping/i, /ignor/i, /does not go on|not go on to|but does not/i, /\bonly\b/i, /without/i, /before finding/i] },
  { id: 'G9-WRONGOP', label: 'Wrong Operation Substituted', family: 'reversed-operation',
    fix: 'Say in words what the question asks before calculating, and check the answer makes sense.',
    match: [/\b(multiplies|divides|adds|subtracts|times|takes \d+ from)\b/i, /instead of/i, /\binstead\b/i, /opposite/i, /^(adding|subtracting|multiplying|dividing|halving|doubling|squaring|substituting)\b/i] },
  // Same mistake type as G9-WRONGOP, but only for explicit "instead of <operation>" wording, so it
  // is checked early (before topic words like "minutes" or "power" can claim it).
  { id: 'G9-OPSWAP', label: 'Wrong Operation Substituted', family: 'reversed-operation',
    fix: 'Say in words what the question asks before calculating, and check the answer makes sense.',
    match: [/instead of (dividing|multiplying|adding|subtracting|squaring|taking it away|taking away|halving|doubling)/i, /\b(doubling|halving|adding|multiplying|dividing|subtracting) instead of\b/i, /do the opposite/i] },
  { id: 'G9-ARITH', label: 'Computation Error', family: 'computation-slip',
    fix: 'Check the arithmetic with the inverse operation or a quick estimate.',
    match: [/slip|arithmetic|works? out|miscalculat|wrong total/i] },

  // ---- Graphs and rates of change (Ch9, Ch10). Listed last in ORDER so they only pick up feedback
  // that nothing above matches.
  { id: 'G9-GRADIENT', late: true, label: 'Gradient of a Graph Misread', family: 'coordinates-graphs',
    fix: 'The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive.',
    match: [/gradient/i, /tangent/i, /steep/i, /\bslope\b/i, /\b(rise|run)\b/i, /\bchord\b/i, /slowing down|speeding up/i, /the curve is flat/i] },
  { id: 'G9-DERIVATIVE', late: true, label: 'Differentiation Rule Misapplied', family: 'rule-misapplied',
    fix: 'Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating.',
    match: [/differentiat/i, /derivative/i, /\\frac\{d/i, /\bdy\/dx\b/i] },
  { id: 'G9-GRAPHREAD', late: true, label: 'Graph Read at the Wrong Grid Line', family: 'coordinates-graphs',
    fix: 'Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis.',
    match: [/grid (line|square)/i, /each square (up |across )?is|one square (up |across )?(is|as)|each square as/i, /read (back )?off the other axis/i, /\breads (the graph|one grid|[−\d])/i, /value at the end of (the|that)/i, /end of the graph/i, /then across/i, /is beyond it/i] },
  { id: 'G9-INTERCEPT', late: true, label: 'Axis Crossing Taken for the Point Asked For', family: 'coordinates-graphs',
    fix: 'An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve.',
    match: [/(crosses|meets?|crossing) (the |an )?[^.;]{0,25}axis/i, /intercept/i, /\bis a root\b|roots come from|gives a root/i, /where (the )?(sloping |added )?line [^.;]{0,25}(crosses|meets)/i, /where [yh] = 0/i] },
  { id: 'G9-TURNING', late: true, label: 'Turning Point Misidentified on a Graph', family: 'coordinates-graphs',
    fix: 'The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards.',
    match: [/turning point|stationary point|\bturn at\b/i, /\b(maximum|minimum)\b/i, /line of symmetry/i, /halfway between|midpoint of/i, /halves the gap/i, /not the (lowest|highest) point/i, /opens (up|down)wards/i, /curve goes up/i] },
  { id: 'G9-AREA', late: true, label: 'Area Under a Graph Taken as the Wrong Shape', family: 'shape-geometry',
    fix: 'Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for.',
    match: [/\b(rectangle|triangles?)\b/i, /distance for the whole/i, /distance in the first/i, /\barea\b/i] },
  { id: 'G9-REGION', late: true, label: 'Inequality Region Shading Convention Confused', family: 'rule-misapplied',
    fix: 'Use a broken line for < or >, a solid line for ≤ or ≥, and shade the side that is NOT wanted.',
    match: [/\bshad(e|es|ed|ing)\b/i, /broken line|solid line|line style/i, /strict boundary/i, /clear side/i] },
  { id: 'G9-GRAPHSOLVE', late: true, label: 'Missing Solution When Reading a Graph', family: 'missing-step',
    fix: 'Follow the line all the way across the grid and list every crossing; give the x-values of the meeting points.',
    match: [/twice/i, /meeting point/i, /give both/i, /row of points is missed|count each column/i, /\bmeets? the (line|curve)\b/i, /drawn line|added line/i, /factor x gives/i] },
  { id: 'G9-CONSTRAINT', late: true, label: 'Constraint Not Checked (Optimisation)', family: 'guess-no-check',
    fix: 'Test the chosen plan against every condition (cost, limits, strict or not) before deciding it is the best.',
    match: [/\bcosts? (exactly )?₹/i, /(more|less) than ₹/i, /same number of items/i, /as large as possible/i, /still behind or level|not yet more than/i] },
  { id: 'G9-EXPRULE', late: true, label: 'Exponential Growth Rule Misapplied', family: 'percent-ratio',
    fix: 'Exponential growth multiplies by the same factor each step; the starting value is the number in front and the asymptote gives the constant added.',
    match: [/asymptote/i, /factor between columns|right factor|right type of rule/i, /scaled by|each step uses the factor|scales by the number of steps/i, /one more step|next step is the first/i, /fits some values of the table/i] }
];

// Matching order: specific patterns before broad ones (first match wins).
const ORDER = [
  'G9-STEP', 'G9-WRONGQ', 'G9-OPSWAP', 'G9-FACTORPAIR', 'G9-MIDDLE', 'G9-IDENTITY', 'G9-FACTORTHM', 'G9-NUMSET',
  'G9-BOUNDS', 'G9-STDFORM', 'G9-ROUND', 'G9-DECIMAL', 'G9-INDEX', 'G9-SURD', 'G9-REVERSE', 'G9-MULTIPLIER', 'G9-GROWTH',
  'G9-PROPORTION', 'G9-RATE', 'G9-TIME', 'G9-UNITS', 'G9-RATIO', 'G9-QUADRATIC', 'G9-SIMULT',
  'G9-INEQUALITY', 'G9-FACTORISE', 'G9-CANCEL', 'G9-PARTIAL', 'G9-REARRANGE',
  'G9-FRACTION', 'G9-SIGN', 'G9-SWAP', 'G9-COUNT', 'G9-DEGREE', 'G9-COMPARE', 'G9-INCOMPLETE', 'G9-WRONGOP', 'G9-ARITH',
  'G9-GRADIENT', 'G9-DERIVATIVE', 'G9-GRAPHREAD', 'G9-INTERCEPT', 'G9-TURNING', 'G9-AREA', 'G9-REGION', 'G9-GRAPHSOLVE',
  'G9-CONSTRAINT', 'G9-EXPRULE'
];
const byId = Object.fromEntries(ENTRIES.map((e) => [e.id, e]));
if (ORDER.length !== ENTRIES.length || ORDER.some((id) => !byId[id])) throw new Error('g9Misconceptions: ORDER must list every entry once');

// Feedback that matches nothing: tagged honestly as unclassified (family "Other"), so a curriculum
// reviewer can find and label it.
const FALLBACK = {
  id: 'G9-OTHER', label: 'Not Yet Grouped (Grade 9)', family: 'other',
  fix: 'Compare your working with the worked solution to find the step that went wrong.', match: []
};

module.exports = ORDER.map((id) => byId[id]);
module.exports.FALLBACK = FALLBACK;
