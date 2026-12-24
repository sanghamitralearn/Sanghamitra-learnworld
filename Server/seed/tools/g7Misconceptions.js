// Grade 7 misconception catalog: named misconceptions that the Grade 7 question bank's wrong
// options are tagged with (by convertG7Json.js). Matching works as in g9Misconceptions.js: the
// author's feedback is matched against `match` (first entry wins). `family` is the consolidated
// family in Front/client/src/shared/misconceptionTaxonomy.js that `label` must map to;
// Server/test/g7Misconceptions.test.js checks it.
//
// The Grade 7 chapters revisit Grade 6 topics, so each chapter reuses the matching Grade 6
// catalog, renamed to G7 ids:
//   Ch1 Integers, Powers and Roots  <- Grade 6 Ch2 (integers) and Ch3 (factors, indices, roots)
//   Ch2 Decimals                    <- Grade 6 Ch5 (decimals)
//   Ch3 Fractions                   <- Grade 6 Ch4 (fractions)
//   Ch4 Ratio, Proportion and %     <- Grade 6 Ch6 (percentages, ratio and proportion)
//   Ch5 Algebra, Ch6 Sequences and Graphs <- the general Grade 9 algebra and graph entries
// Each chapter's own Grade 7 entries cover wording the reused entries do not match.
const G6 = require('./g6Misconceptions');

const g7 = (e) => ({ ...e, id: e.id.replace(/^G6-/, 'G7-') });
const FALLBACK = { ...G6.FALLBACK, id: 'G7-OTHER', label: 'Not Yet Grouped (Grade 7)' };
const withFallback = (list) => Object.assign(list.map(g7), { FALLBACK });

const { step, rest, CH2_ENTRIES, CH3_ENTRIES, WORKING_ENTRIES } = G6.PARTS;

// Grade 7 Ch3 adds recurring decimals, negative fractions and the weak inequality signs,
// which the Grade 6 fraction wording does not cover. These come after the reused entries.
const G7_ENTRIES = [
  { id: 'G7-RECUR', label: 'Recurring Decimal Misread (Repeating Block)', family: 'place-value',
    fix: 'Divide the top by the bottom and watch the remainders: when a remainder comes back, the digits from that point repeat. A fraction in simplest form ends only if its denominator has no prime factors except 2 and 5.',
    match: [/recur|repeat|\bblock\b|never ends|\bends\b|…|odd places|even place|elevenths|ninths/i] },
  { id: 'G7-FRACDEC', label: 'Fraction Written as a Decimal by Joining Digits', family: 'place-value',
    fix: 'A fraction is a division: 3/8 = 3 ÷ 8 = 0.375. Writing the top and bottom side by side (0.38) gives a different number.',
    match: [/side by side|either side of the point|as the decimal|joining the digits|as tenths|by placing/i] },
  { id: 'G7-INEQ', label: 'Comparison Symbol Misread (Less Than or Equal and Greater Than or Equal)', family: 'misreads-question',
    fix: '≤ means less than or equal, ≥ means greater than or equal, ≠ means not equal. Work out both sides first, then pick the symbol that matches.',
    match: [/≤|≥|≠|weak signs|strict sign|the sign that|less than or equal|greater than or equal/i] },
  { id: 'G7-NEGNUM', label: 'Minus Sign Lost (Negative Numbers)', family: 'negatives-signs',
    fix: 'Keep the sign with the number. Of two negatives the one further from zero is smaller, and a negative mixed number such as −2 3/8 lies between −3 and −2.',
    match: [/minus|negative|zero/i] }
];

const CH1 = withFallback([step, ...CH2_ENTRIES, ...CH3_ENTRIES, ...rest, ...WORKING_ENTRIES]);
const CH2 = withFallback(G6.forChapter('ch05-'));
const CH3 = withFallback([...G6.forChapter('ch04-'), ...G7_ENTRIES, ...WORKING_ENTRIES]);

// Ch4 Ratio, Proportion and Percentages <- Grade 6 Ch6 (percentages, ratio and proportion).
const CH4_ENTRIES = [
  { id: 'G7-PCTCHANGE', label: 'Percentage Change Taken of the Wrong Amount (Rate of Change)', family: 'percent-ratio',
    fix: 'Percentage change = change ÷ original × 100. Profit and loss percentages are taken of the cost price; a reverse percentage divides by the multiplier.',
    match: [/new (value|price|volume)|selling price|cost price|original|marked price|the old|multiplier|\\\(0\.\d+\\\)|\\\(1\.\d+\\\)|\bgain\b|\bloss\b|discount|interest|principal|percent(age)?|%/i] },
  { id: 'G7-RATIOLINK', label: 'Ratios Linked Without Matching the Middle Term (Ratio Chain)', family: 'percent-ratio',
    fix: 'To join a : b and b : c, scale both so the shared term b is the same number, then read off a : b : c.',
    match: [/middle term|shared term|matching|matches|same scale|scaled? (by|both|the)|outer numbers|link/i] },
  { id: 'G7-SCALE', label: 'Map or Model Scale Used the Wrong Way (Scale Ratio)', family: 'percent-ratio',
    fix: 'On a 1 : n scale, real length = map length × n; map length = real length ÷ n. Then change the unit.',
    match: [/\bscale\b|\bmap\b|\bplan\b|\bmodel\b/i] }
];
const CH4 = withFallback([...G6.forChapter('ch06-'), ...CH4_ENTRIES]);

// Ch5 Algebra and Ch6 Sequences and Graphs <- the general Grade 9 algebra and graph entries.
// An id already used by the Grade 6 chain keeps its Grade 6 version (same label, extra wording).
const G9 = require('./g9Misconceptions');
const known = Object.fromEntries([step, ...rest].map((e) => [e.id.replace(/^G6-/, 'G7-'), g7(e)]));
const fromG9 = (ids) => ids.map((id) => {
  const e = G9.find((x) => x.id === id);
  if (!e) throw new Error(`g7Misconceptions: no Grade 9 entry ${id}`);
  const gid = id.replace(/^G9-/, 'G7-');
  if (known[gid]) return known[gid];
  const { late, ...rest9 } = e;
  return { ...rest9, id: gid };
});

// Ch5 Algebraic Expressions and Equations and Ch6 Sequences, Functions and Graphs: the Grade 6
// Ch7 and Ch8 entries (wording the Grade 9 entries do not cover), renamed by withFallback.
const { ALG_ENTRIES: CH5_ENTRIES, SEQ_ENTRIES: CH6_ENTRIES } = G6.PARTS;
const CH5 = withFallback([
  ...fromG9(['G9-STEP', 'G9-WRONGQ', 'G9-OPSWAP', 'G9-MIDDLE', 'G9-FACTORISE', 'G9-PARTIAL', 'G9-REARRANGE', 'G9-INEQUALITY']),
  ...CH5_ENTRIES,
  ...fromG9(['G9-SIGN', 'G9-DEGREE', 'G9-SWAP', 'G9-COMPARE', 'G9-INCOMPLETE', 'G9-WRONGOP', 'G9-ARITH'])
]);
const CH6 = withFallback([
  ...fromG9(['G9-STEP', 'G9-WRONGQ', 'G9-OPSWAP', 'G9-GRADIENT', 'G9-GRAPHREAD', 'G9-INTERCEPT', 'G9-REARRANGE']),
  ...CH6_ENTRIES, CH5_ENTRIES.find((e) => e.id === 'G6-SOLVEEND'),
  ...fromG9(['G9-SIGN', 'G9-SWAP', 'G9-COUNT', 'G9-COMPARE', 'G9-INCOMPLETE', 'G9-WRONGOP', 'G9-ARITH'])
]);

// Ch7-10 are geometry and measure: they reuse the Grade 6 Ch9 (lines and angles), Ch10 (shapes,
// symmetry and transformations) and Ch11 (perimeter, area and volume) catalogs.
const uniq = (list) => list.filter((e, i) => e && list.findIndex((x) => x && x.id === e.id) === i);
// Ch7 adds triangles, congruence and constructions, which the Grade 6 angle wording does not cover.
const CH7_ENTRIES = [
  { id: 'G7-XNOTANGLE', label: 'Wrong Value Reported (Solved for x Only)', family: 'wrong-value-reported',
    fix: 'After solving for x, put x back into the expression the question asks about.',
    match: [/gave x|x itself|giving the value of x|gave the middle|gave ∠[A-Z]{3}, |and gave it as/i] },
  { id: 'G7-CONSTDROP', label: 'Terms Ignored When Collecting (Constants Dropped)', family: 'missing-step',
    fix: 'Collect the x terms and the number terms separately; then undo each operation, dividing at the end.',
    match: [/dropped the|constants|did not divide|skipping the division|without dividing/i] },
  { id: 'G7-TRIINEQ', label: 'Triangle Side Rule Misapplied (Two Shorter Sides Must Total More)', family: 'shape-geometry',
    fix: 'Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two.',
    match: [/shorter (sides|rods|ones)|longest (side|rod)|lie flat|sum and difference|(upper|lower) limit|(largest|smallest) value|the limits|arcs (miss|cross|meet)/i] },
  { id: 'G7-ALTMED', label: 'Altitude, Median and Side Confused (Lines in a Triangle Geometry)', family: 'shape-geometry',
    fix: 'An altitude meets the opposite side at 90°; a median goes to the midpoint of the opposite side.',
    match: [/altitude|median|midpoint/i] },
  { id: 'G7-CONGRUENCE', label: 'Congruence Condition Misread (SSS, SAS, ASA, RHS Shape)', family: 'shape-geometry',
    fix: 'SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence.',
    match: [/\b(SSS|SAS|ASA|RHS|SSA|AAA)\b|congruen|matching (side|angle|corner)/i] },
  { id: 'G7-EXTANGLE', label: 'Exterior Angle Rule Misused (Triangle Angle)', family: 'shape-geometry',
    fix: 'An exterior angle of a triangle equals the sum of the two opposite interior angles.',
    match: [/exterior angle|inside angle at|opposite interior|interior opposite/i] },
  { id: 'G7-PARALLELPAIR', label: 'Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180)', family: 'shape-geometry',
    fix: 'On parallel lines, alternate and corresponding angles are equal; co-interior angles add to 180°.',
    match: [/co-interior|alternate|corresponding|made the angles equal|add to 360/i] },
  { id: 'G7-COMPSUPP', label: 'Complementary and Supplementary Angles Confused', family: 'shape-geometry',
    fix: 'Complementary angles add to 90°; supplementary angles (and angles on a straight line) add to 180°.',
    match: [/complement|supplement|subtracted from 90|from 90/i] },
  { id: 'G7-THIRDANGLE', label: 'Third Angle Not Taken From the Total (Angle Sum)', family: 'shape-geometry',
    fix: 'The angles of a triangle add to 180°: add the known angles, then take the total away from 180°.',
    match: [/what is left|third angle|base angles?|given angles|apex|both come off|by position|belongs to ∠/i] }
];
const ch9 = [...G6.forChapter('ch09-')];
const ch9At = ch9.findIndex((e) => e.id === 'G6-OPPOSITE') + 1;
// The parallel-line and congruence entries go first: the Grade 6 wording would take them otherwise.
const early = (id) => ['G7-PARALLELPAIR', 'G7-CONGRUENCE'].includes(id);
const CH7 = withFallback([...ch9.slice(0, 3), ...CH7_ENTRIES.filter((e) => early(e.id)), ...ch9.slice(3, ch9At),
  ...CH7_ENTRIES.filter((e) => !early(e.id)), ...ch9.slice(ch9At)]);
const COMMON = CH7_ENTRIES.filter((e) => ['G7-XNOTANGLE', 'G7-CONSTDROP'].includes(e.id));

// Ch8 <- Grade 6 Ch10 (shapes, symmetry) with the Grade 6 Ch11 solid-shape entries spliced in
// before the general entries, plus quadrilateral angle totals and cube stacks.
const CH8_ENTRIES = [
  { id: 'G7-QUADANGLE', label: 'Quadrilateral Angle Sum Misused (Equal Angles and 360)', family: 'shape-geometry',
    fix: 'The angles of a quadrilateral add to 360°. Use the equal angles a shape has (kite, rhombus, parallelogram), then take the known angles from 360°.',
    match: [/and stopped|what is left of|doubled the|two equal angles|averaged the|took ∠[A-Z]{3} as equal|in place of ∠|triangle total|marked sides/i] },
  { id: 'G7-STACK', label: 'Stack Count From Views Misjudged (3D Solid Shapes)', family: 'shape-geometry',
    fix: 'Each tower shows in the top view once; its height comes from the front and side views. The fewest blocks fill only what the views force.',
    match: [/towers?|most cubes|fewest|side view|top view|front view/i] }
];
const ch10 = [...G6.forChapter('ch10-')];
// Grade 6 Ch10 mixes shapes and transformations; Grade 7 splits them into Ch8 and Ch10.
const without = (list, ids) => list.filter((e) => !ids.includes(e.id.replace(/^G6-/, '')));
const MOVES = ['ENLARGE', 'MAPSCALE', 'CONGRUENT', 'REFLECT', 'TRANSLATE', 'GRIDDIST', 'COORDORDER'];
const SHAPES = ['CIRCLE', 'POLYNAME', 'QUADNAME'];
const ch11 = [...G6.forChapter('ch11-')];
const ch10At = ch10.findIndex((e) => e.id === 'G6-ALWAYSTRUE') + 1;
const ch11Own = ch11.slice(ch11.findIndex((e) => e.id === 'G6-HALFSQ'), ch11.findIndex((e) => e.id === 'G6-WORKBACK'));
const CH8 = withFallback([...without(ch10.slice(0, ch10At), MOVES), ...ch11Own, ...CH8_ENTRIES, ...COMMON, ...ch10.slice(ch10At)]);

const ch11At = ch11.findIndex((e) => e.id === 'G6-WORKBACK');
// Ch9 adds hectares and miles, prism surface areas and working back from a trapezium's area.
const CH9_ENTRIES = [
  { id: 'G7-HAUNIT', label: 'Unit Conversion Error (Hectares and Miles)', family: 'units-measures',
    fix: '1 ha = 100 m × 100 m = 10000 m²; 1 mile = 1.6 km; 1 m = 100 cm. Change every length to one unit before working out an area.',
    match: [/too few zeros|dropping a zero|10000|hectare|\bha\b|\bkm\b|miles?|cm as|\bmm\b|1000 to get/i] },
  { id: 'G7-RECTSQUARE', label: 'Area Found From One Side Only (Rectangle Area)', family: 'shape-geometry',
    fix: 'A rectangle\'s area is length × width; squaring one side only works for a square.',
    match: [/were (a )?square|by itself|added (its sides|them)/i] },
  { id: 'G7-PRISMENDS', label: 'Prism Ends Miscounted (Surface Area Faces)', family: 'shape-geometry',
    fix: 'A prism has two equal ends plus one rectangle for each edge of the end; a cuboid has three pairs of matching faces.',
    match: [/\bends?\b|did not double|forgot the other|three rectangles|matching|three different faces/i] },
  { id: 'G7-TRAPBACK', label: 'Parallel Sides Total Not Recovered (Trapezium Area)', family: 'shape-geometry',
    fix: 'Area ÷ height gives the average of the parallel sides; double it for their sum, then take away the known side.',
    match: [/average of the sides|sum le/i] },
  { id: 'G7-BASEHEIGHT', label: 'Wrong Base or Height Chosen (Area of a Triangle or Parallelogram)', family: 'shape-geometry',
    fix: 'Use a base with the height perpendicular to it. A triangle on the same base and between the same parallels is half the parallelogram.',
    match: [/base|height|diagonal|quarter of|cut-out|what is left|as the answer|width/i] }
];
const CH9 = withFallback([...ch11.slice(0, ch11At), ...CH9_ENTRIES, ...COMMON, ...ch11.slice(ch11At)]);
// Ch10 adds bearings, midpoints and working back from an image, which Grade 6 does not cover.
const CH10_ENTRIES = [
  { id: 'G7-MIDPOINT', label: 'Midpoint Not Halved (Coordinates)', family: 'coordinates-graphs',
    fix: 'Midpoint = (half the sum of the first numbers, half the sum of the second numbers). Halve both sums.',
    match: [/did not halve|halve|midpoint|added the coordinates/i] },
  { id: 'G7-BEARING', label: 'Bearing Angle Measured From the Wrong Line', family: 'shape-geometry',
    fix: 'A bearing is measured clockwise from north, written with three figures. The back bearing is the bearing ± 180°.',
    match: [/bearing|\b(north|south|east|west)|clockwise from/i] },
  { id: 'G7-VECTORWAY', label: 'Translation Vector Used the Wrong Way (Coordinates)', family: 'shape-geometry',
    fix: 'Image = start + vector; to find the start, take the vector away from the image. The vector is the move, not the image point.',
    match: [/vector|offset|never added|took the vector|landing point/i] },
  { id: 'G7-COORDORD', label: 'Coordinates Written in the Wrong Order', family: 'coordinates-graphs',
    fix: 'A point is (across, up): the x-coordinate first, then the y-coordinate. A point on an axis has a zero coordinate.',
    match: [/up-and-down number first|on an axis|level with|second number/i] }
];
// Bearings go first: the Grade 6 rotation wording (turns, clockwise) would take them otherwise.
const isBearing = (e) => e.id === 'G7-BEARING';
const CH10 = withFallback([...ch10.slice(0, 3), ...CH10_ENTRIES.filter(isBearing), ...without(ch10.slice(3, ch10At), SHAPES),
  ...CH10_ENTRIES.filter((e) => !isBearing(e)), ...COMMON, ...ch10.slice(ch10At)]);

// Ch11 Statistics and Ch12 Probability <- Grade 6 Ch12 (statistics and probability);
// Ch13 Counting and Logic <- Grade 6 Ch13; Ch14 Rates, Measure and Puzzles <- Grade 6 Ch14
// (number puzzles), with the Grade 6 Ch11 area entries for circles, rings and scale factors.
const CH11 = withFallback([...G6.forChapter('ch12-')]);
// Ch12 is probability only: the complement and combined-event wording comes first, and the
// pie-chart entry is left out (its "sectors" and "angles" would take the spinner items).
const CH12_ENTRIES = [
  { id: 'G7-COMPLEMENT', label: 'Complement Rule Not Used (Probability of Not Happening)', family: 'rule-misapplied',
    fix: 'P(not A) = 1 − P(A), or 100% − P(A). The probabilities of all the outcomes add to 1, so a missing one is 1 minus all the others.',
    match: [/what is left of|is the rest|itself; not|chance of no|added the .{0,12}to .{0,4}100|the question is about (not|red or|green or)|complement|out of the known total/i] },
  { id: 'G7-ONESTAGE', label: 'Only One Stage Counted (Combined Events)', family: 'counting-off-by-one',
    fix: 'Each outcome of the first stage goes with every outcome of the second: multiply the counts, and count the outcomes of both stages together.',
    match: [/added the .{0,10}(coin|sizes|mains|captains|presidents)|goes with every|comes in every|can have any of|must be paired|two stages|used one (die|spinner|coin)|alone \(|can also show|treated ht and th|outcomes in all/i] },
  { id: 'G7-PROBFORM', label: 'Probability Written in the Wrong Form (Fraction, Decimal or Percentage)', family: 'place-value',
    fix: '0.9 is 9 tenths = 90%; 3/10 = 30%; 0.25 = 25/100 = 1/4. Change the form, not the value.',
    match: [/hundredths|tenths|top number of|read the digits|as the bottom|tops and the bottoms/i] }
];
const CH12 = withFallback([...CH12_ENTRIES, ...G6.forChapter('ch12-').filter((e) => e.id !== 'G6-PIEANGLE')]);
const CH13 = withFallback([...G6.forChapter('ch13-')]);
// Ch14 adds circle areas, rings and sectors, area scale factors, work and average speed.
const CH14_ENTRIES = [
  { id: 'G7-RADIUSDIAM', label: 'Diameter Used as the Radius (Circle Area)', family: 'shape-geometry',
    fix: 'The radius is half the diameter. A circle that just fits in a square has the side as its diameter. Area = π × radius × radius.',
    match: [/as the radius|radius is half|side is the diameter/i] },
  { id: 'G7-SECTORFRAC', label: 'Sector Part of the Circle Left Out (Circle Area)', family: 'shape-geometry',
    fix: 'A sector of angle a° is a ÷ 360 of the whole circle; a quarter ring is a quarter of the ring.',
    match: [/with no fraction|outside the sector|÷ 360/i] },
  { id: 'G7-RINGAREA', label: 'Ring or Cut-Out Area Found Wrongly (Circle Area)', family: 'shape-geometry',
    fix: 'A ring is the big circle\'s area minus the small circle\'s area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered.',
    match: [/radii away|added the (two circles|outer circle)|holds no|forgot the (island|platform)|whole outer circle|ring's width|inner circle|\bisland\b|\bcore\b|rest of the (courtyard|floor)|paved the|tiled the|\bhole\b|plain centre/i] },
  { id: 'G7-AREASCALE', label: 'Area Scaled Like a Length (Enlargement Scale)', family: 'percent-ratio',
    fix: 'When every length is multiplied by k, the area is multiplied by k × k. Twice the radius gives four times the area.',
    match: [/as if the area|(tripled|doubled) the area|equal areas|added the radii|squared the difference|added the (first tile|area of)/i] },
  { id: 'G7-WORKRATE', label: 'Combined Work Rate Misused (Work and Time)', family: 'percent-ratio',
    fix: 'Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate.',
    match: [/workers?\b|days of one|together take less|shared .* among|as quick as|on her own|helps as well|worked by both/i] },
  { id: 'G7-SPEEDDT', label: 'Speed, Distance and Time Relation Misused', family: 'units-measures',
    fix: 'Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first.',
    match: [/speeds?|left it in km|distance by the time/i] },
  { id: 'G7-PIVALUE', label: 'Wrong Value of Pi or Last Step Missing (Circle Area)', family: 'missing-step',
    fix: 'Use the value of π the question gives, then finish the last step: cost = area × rate, litres = area ÷ cover.',
    match: [/stem says|stopped at the|each m² costs|each litre covers/i] }
];
const CH14 = withFallback(uniq([...CH14_ENTRIES, ...G6.forChapter('ch14-'), ...ch11Own]));

// The full catalog: every entry once.
const all = [...CH1, ...CH2, ...CH3, ...CH4, ...CH5, ...CH6, ...CH7, ...CH8, ...CH9, ...CH10,
  ...CH11, ...CH12, ...CH13, ...CH14];
module.exports = all.filter((e, i) => all.findIndex((x) => x.id === e.id) === i);
module.exports.FALLBACK = FALLBACK;
module.exports.forChapter = (chapterKey) => {
  if (/^ch01-/.test(chapterKey)) return CH1;
  if (/^ch02-/.test(chapterKey)) return CH2;
  if (/^ch04-/.test(chapterKey)) return CH4;
  if (/^ch05-/.test(chapterKey)) return CH5;
  if (/^ch06-/.test(chapterKey)) return CH6;
  if (/^ch07-/.test(chapterKey)) return CH7;
  if (/^ch08-/.test(chapterKey)) return CH8;
  if (/^ch09-/.test(chapterKey)) return CH9;
  if (/^ch10-/.test(chapterKey)) return CH10;
  if (/^ch11-/.test(chapterKey)) return CH11;
  if (/^ch12-/.test(chapterKey)) return CH12;
  if (/^ch13-/.test(chapterKey)) return CH13;
  if (/^ch14-/.test(chapterKey)) return CH14;
  return CH3;
};
