// Converts the Grade 4 v4 JSON question banks into seed/mathSeedG4Ch*L*.js scripts,
// using the same converter as Grade 9 (convertG9Json.js) with a Grade 4 config.
//
// Usage: node seed/tools/convertG4Json.js seed/g4-json
// Files are named g4chNN-level-N.json (final set 2026-12-23 v2, 12 chapters; see seed/g4-json/MANIFEST.md).
// Each JSON file needs a cluster map entry in seed/tools/g4Clusters.js and its
// chapter needs an entry in CHAPTERS below.
const { convertFolder } = require('./convertG9Json');

const CHAPTERS = {
  'ch01-numbers-place-value': {
    num: 1, slug: 'ch-1-numbers-place-value', name: 'Numbers and Place Value', file: 'NumbersPlaceValue',
    topics: 'Reading, writing and place value, partitioning and building numbers, comparing, ordering and rounding, the number line and counting in steps, and negative numbers and temperature',
    short: 'numbers and place value', l4Minutes: 30
  },
  'ch02-addition-subtraction': {
    num: 2, slug: 'ch-2-addition-subtraction', name: 'Addition and Subtraction', file: 'AdditionSubtraction',
    topics: 'Counting on and back on the number line, written and mental methods, near multiples and adding several numbers, estimating and checking, and problems in context',
    short: 'addition and subtraction', l4Minutes: 35
  },
  'ch03-multiplication-division': {
    num: 3, slug: 'ch-3-multiplication-division', name: 'Multiplication and Division', file: 'MultiplicationDivision',
    topics: 'Table facts and what multiplying means, written multiplication, quick strategies and estimating, division with and without remainders, and problems in context',
    short: 'multiplication and division', l4Minutes: 40
  },
  'ch04-factors-multiples-patterns': {
    num: 4, slug: 'ch-4-factors-multiples-patterns', name: 'Factors, Multiples and Patterns', file: 'FactorsMultiplesPatterns',
    topics: 'Odd and even numbers, multiples, divisibility rules, factors and square numbers, number sequences, and repeating patterns and testing statements',
    short: 'factors, multiples and patterns', l4Minutes: 40
  },
  'ch05-fractions': {
    num: 5, slug: 'ch-5-fractions', name: 'Fractions', file: 'Fractions',
    topics: 'Equal parts and naming a fraction, fractions on a number line, comparing, adding and subtracting with the same denominator, equivalence, fractions of a quantity, and mixed numbers and proportion',
    short: 'fractions', l4Minutes: 40
  },
  'ch06-decimals-percentages-ratio': {
    num: 6, slug: 'ch-6-decimals-percentages-ratio', name: 'Decimals, Percentages and Ratio', file: 'DecimalsPercentagesRatio',
    topics: 'Decimal place value, comparing, ordering and rounding, adding and subtracting decimals, multiplying and dividing by 10 and 100, percentages and equivalence, and ratio and mixed problems',
    short: 'decimals, percentages and ratio', l4Minutes: 40
  },
  'ch07-length-mass-capacity': {
    num: 7, slug: 'ch-7-length-mass-capacity', name: 'Length, Mass and Capacity', file: 'LengthMassCapacity',
    topics: 'Length, mass and capacity, converting between units, reading scales, ordering and rounding measurements, and measure problems',
    short: 'length, mass and capacity', l4Minutes: 35
  },
  'ch08-time': {
    num: 8, slug: 'ch-8-time', name: 'Time', file: 'Time',
    topics: 'Units of time and reading clocks, the 24-hour clock, time intervals in a day, timetables, the calendar, and months, years and time problems',
    short: 'time', l4Minutes: 30
  },
  'ch09-shapes-perimeter-area': {
    num: 9, slug: 'ch-9-shapes-perimeter-area', name: 'Shapes, Perimeter and Area', file: 'ShapesPerimeterArea',
    topics: '2D shapes and triangles, parallel and perpendicular lines, 3D shapes, views and nets, perimeter, and area with mixed problems',
    short: 'shapes, perimeter and area', l4Minutes: 30
  },
  'ch10-angles-symmetry-position': {
    num: 10, slug: 'ch-10-angles-symmetry-position', name: 'Angles, Symmetry and Position', file: 'AnglesSymmetryPosition',
    topics: 'Angle types and estimating, measuring angles and angles on a line, line symmetry, rotational symmetry and regular polygons, coordinates, and reflection and translation',
    short: 'angles, symmetry and position', l4Minutes: 30
  },
  'ch11-handling-data': {
    num: 11, slug: 'ch-11-handling-data', name: 'Handling Data', file: 'HandlingData',
    topics: 'Collecting and organising data, pictograms, bar charts and scale, line graphs, the mode and conclusions, and the language of chance',
    short: 'handling data', l4Minutes: 30
  },
  'ch12-operations-problem-solving': {
    num: 12, slug: 'ch-12-operations-problem-solving', name: 'Order of Operations and Problem Solving', file: 'OperationsProblemSolving',
    topics: 'Brackets and the order of operations, one-step and two-step word problems, multi-step problems with money and measures, strategies and systems, and checking answers',
    short: 'order of operations and problem solving', l4Minutes: 30
  }
};

// The JSON files are named g4chNN-level-N.json; the chapter key is the CHAPTERS entry for chNN.
const KEY_BY_NUM = Object.fromEntries(Object.keys(CHAPTERS).map((k) => [k.slice(0, 4), k]));
function parseName(base) {
  const m = base.match(/^g4(ch\d\d)-level-(\d)$/);
  return m && KEY_BY_NUM[m[1]] ? { chapterKey: KEY_BY_NUM[m[1]], level: Number(m[2]) } : null;
}

const GRADE4 = {
  grade: 4, prefix: 'G4', tool: 'seed/tools/convertG4Json.js', parseName,
  chapters: CHAPTERS, clusters: require('./g4Clusters'), misconceptions: require('./g4Misconceptions')
};

module.exports = { GRADE4 };

if (require.main === module) {
  const dir = process.argv[2];
  if (!dir) { console.error('Usage: node seed/tools/convertG4Json.js <json folder>'); process.exit(1); }
  convertFolder(dir, GRADE4);
}
