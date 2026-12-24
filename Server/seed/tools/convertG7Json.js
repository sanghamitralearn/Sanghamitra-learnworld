// Converts the Grade 7 v4 JSON question banks into seed/mathSeedG7Ch*L*.js scripts,
// using the same converter as Grade 9 (convertG9Json.js) with a Grade 7 config.
//
// Usage: node seed/tools/convertG7Json.js seed/g7-json
// Each JSON file needs a cluster map entry in seed/tools/g7Clusters.js and its
// chapter needs an entry in CHAPTERS below.
const { convertFolder } = require('./convertG9Json');

const CHAPTERS = {
  'ch01-integers-powers-roots': {
    num: 1, slug: 'ch-1-integers-powers-roots', name: 'Integers, Powers and Roots', file: 'IntegersPowersRoots',
    topics: 'Integer operations, estimation and context, factors, multiples, primes, HCF and LCM, squares, cubes and roots, indices and the index laws, order of operations and number types, and synthesis',
    short: 'integers, powers and roots', l4Minutes: 30
  },
  'ch02-decimals': {
    num: 2, slug: 'ch-2-decimals', name: 'Decimals', file: 'Decimals',
    topics: 'Place value and powers of ten, comparing, ordering and rounding, multiplying decimals, dividing decimals, adding, subtracting and simplifying, and synthesis',
    short: 'decimals', l4Minutes: 25
  },
  'ch03-fractions': {
    num: 3, slug: 'ch-3-fractions', name: 'Fractions', file: 'Fractions',
    topics: 'Equivalent fractions, mixed numbers and rational numbers, comparing and ordering, recurring decimals, adding and subtracting, multiplying, and dividing fractions with the laws and order of operations',
    short: 'fractions', l4Minutes: 25
  },
  'ch04-ratio-proportion-percentages': {
    num: 4, slug: 'ch-4-ratio-proportion-percentages', name: 'Ratio, Proportion and Percentages', file: 'RatioProportionPercentages',
    topics: 'Writing, simplifying and comparing ratios, sharing in a ratio, the unitary method, direct proportion, rate and scale, percentages, percentage increase, decrease and the multiplier, and profit, loss, discount and simple interest',
    short: 'ratio, proportion and percentages', l4Minutes: 25
  },
  'ch05-algebraic-expressions-equations': {
    num: 5, slug: 'ch-5-algebraic-expressions-equations', name: 'Algebraic Expressions and Equations', file: 'AlgebraicExpressionsEquations',
    topics: 'Letters, terms and substitution, writing expressions from words, collecting and simplifying, expanding and factorising, formulae and changing the subject, and solving equations and inequalities',
    short: 'algebraic expressions and equations', l4Minutes: 25
  },
  'ch06-sequences-functions-graphs': {
    num: 6, slug: 'ch-6-sequences-functions-graphs', name: 'Sequences, Functions and Graphs', file: 'SequencesFunctionsGraphs',
    topics: 'Term-to-term rules, the nth term, function machines, tables of values and coordinates, straight-line graphs, gradient and intercept, and interpreting real-life graphs',
    short: 'sequences, functions and graphs', l4Minutes: 25
  },
  'ch07-angles-triangles-constructions': {
    num: 7, slug: 'ch-7-angles-triangles-constructions', name: 'Angles, Triangles and Constructions', file: 'AnglesTrianglesConstructions',
    topics: 'Angle pairs and angles on a line, parallel lines and a transversal, angles in a triangle, sides, altitudes and medians, congruent triangles, and constructions',
    short: 'angles, triangles and constructions', l4Minutes: 30
  },
  'ch08-quadrilaterals-polygons-circles-solids': {
    num: 8, slug: 'ch-8-quadrilaterals-polygons-circles-solids', name: 'Quadrilaterals, Polygons, Circles and 3D Shapes', file: 'QuadrilateralsPolygonsCirclesSolids',
    topics: 'Quadrilaterals and their properties, angles in quadrilaterals, line and rotational symmetry, regular polygons, circles, circumference and pi, and 3D shapes',
    short: 'quadrilaterals, polygons, circles and 3D shapes', l4Minutes: 30
  },
  'ch09-area-volume-surface-area': {
    num: 9, slug: 'ch-9-area-volume-surface-area', name: 'Area, Volume and Surface Area', file: 'AreaVolumeSurfaceArea',
    topics: 'Perimeter and area of rectilinear shapes and paths, triangles, parallelograms and rhombi, trapezium and compound areas, units of area and distance, volume, and surface area',
    short: 'area, volume and surface area', l4Minutes: 30
  },
  'ch10-bearings-transformations': {
    num: 10, slug: 'ch-10-bearings-transformations', name: 'Bearings and Transformations', file: 'BearingsTransformations',
    topics: 'Bearings, midpoint and distance on a grid, translation by a vector, reflection, rotation, and enlargement',
    short: 'bearings and transformations', l4Minutes: 30
  },
  'ch11-statistics': {
    num: 11, slug: 'ch-11-statistics', name: 'Statistics', file: 'Statistics',
    topics: 'Collecting data and sampling, organising data in tables and Venn diagrams, averages and range, comparing two distributions, bar and pie charts, and line graphs, scatter graphs and stem-and-leaf diagrams',
    short: 'statistics', l4Minutes: 30
  },
  'ch12-probability': {
    num: 12, slug: 'ch-12-probability', name: 'Probability', file: 'Probability',
    topics: 'Theoretical probability and the probability scale, complementary events, listing the outcomes of combined events, sample-space tables, and experimental probability, relative frequency and simulation',
    short: 'probability', l4Minutes: 30
  },
  'ch13-counting-logic': {
    num: 13, slug: 'ch-13-counting-logic', name: 'Counting and Logic', file: 'CountingLogic',
    topics: 'Systematic listing and fence-posts, the rule of product with constraints, ordered and unordered selections, casework, complement and overlap, and deduction',
    short: 'counting and logic', l4Minutes: 35
  },
  'ch14-rates-measure-puzzles': {
    num: 14, slug: 'ch-14-rates-measure-puzzles', name: 'Rates, Measure and Puzzles', file: 'RatesMeasurePuzzles',
    topics: 'Speed, distance and time, work and combined rates, circle area, sectors and rings, area scale factors, dissection and nets, and number puzzles',
    short: 'rates, measure and puzzles', l4Minutes: 40
  }
};

const GRADE7 = {
  grade: 7, prefix: 'G7', tool: 'seed/tools/convertG7Json.js',
  chapters: CHAPTERS, clusters: require('./g7Clusters'), misconceptions: require('./g7Misconceptions')
};

module.exports = { GRADE7 };

if (require.main === module) {
  const dir = process.argv[2];
  if (!dir) { console.error('Usage: node seed/tools/convertG7Json.js <json folder>'); process.exit(1); }
  convertFolder(dir, GRADE7);
}
