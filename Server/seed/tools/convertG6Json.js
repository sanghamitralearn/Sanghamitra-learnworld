// Converts the Grade 6 v4 JSON question banks into seed/mathSeedG6Ch*L*.js scripts,
// using the same converter as Grade 9 (convertG9Json.js) with a Grade 6 config.
//
// Usage: node seed/tools/convertG6Json.js seed/g6-json
// Each JSON file needs a cluster map entry in seed/tools/g6Clusters.js and its
// chapter needs an entry in CHAPTERS below.
const { convertFolder } = require('./convertG9Json');

const CHAPTERS = {
  'ch01-large-numbers': {
    num: 1, slug: 'ch-1-large-numbers', name: 'Large Numbers', file: 'LargeNumbers',
    topics: 'Place value and expanded form, the Indian and international systems, comparing, ordering and rounding, powers of ten, whole numbers and their properties, and large numbers in daily life',
    short: 'large numbers', l4Minutes: 24
  },
  'ch02-integers': {
    num: 2, slug: 'ch-2-integers', name: 'Integers', file: 'Integers',
    topics: 'Where negative numbers come from, integers on the number line, comparing and ordering, adding and subtracting, multiplying and dividing, and mixed multi-step integer problems',
    short: 'integers', l4Minutes: 22
  },
  'ch03-factors-primes-indices-roots': {
    num: 3, slug: 'ch-3-factors-primes-indices-roots', name: 'Factors, Primes, Indices and Roots', file: 'FactorsPrimesIndicesRoots',
    topics: 'Divisibility tests, factors, primes and prime factorisation, HCF and LCM, indices, squares, cubes and roots, and patterns and synthesis',
    short: 'factors, primes, indices and roots', l4Minutes: 30
  },
  'ch04-fractions': {
    // Same slug as the old demo chapter in seed/mathSeed.js, so this full bank replaces it.
    num: 4, slug: 'ch-4-fractions', name: 'Fractions', file: 'Fractions',
    topics: 'Fractions and mixed numbers, equivalent fractions and lowest form, comparing and ordering, adding and subtracting, multiplying and dividing proper fractions, and synthesis',
    short: 'fractions', l4Minutes: 24
  },
  'ch05-decimals': {
    num: 5, slug: 'ch-5-decimals', name: 'Decimals', file: 'Decimals',
    topics: 'Decimal place value and reading, comparing, ordering and rounding, adding and subtracting, multiplying and dividing by powers of ten and whole numbers, estimating and checking, and mixed multi-step decimal problems',
    short: 'decimals', l4Minutes: 30
  },
  'ch06-percentages-ratio-proportion': {
    num: 6, slug: 'ch-6-percentages-ratio-proportion', name: 'Percentages, Ratio and Proportion', file: 'PercentagesRatioProportion',
    topics: 'Percent meaning and equivalence, percentages of quantities, ratio meaning, simplifying and comparing, dividing in a ratio, proportion and the unitary method, and mixed multi-step problems',
    short: 'percentages, ratio and proportion', l4Minutes: 30
  },
  'ch07-algebraic-expressions-equations': {
    num: 7, slug: 'ch-7-algebraic-expressions-equations', name: 'Algebraic Expressions and Equations', file: 'AlgebraicExpressionsEquations',
    topics: 'Letters, terms and notation, building expressions and formulae from words, substituting into formulae, collecting like terms and expanding brackets, equations and inequalities, and synthesis',
    short: 'algebra', l4Minutes: 28
  },
  'ch08-sequences-functions-graphs': {
    num: 8, slug: 'ch-8-sequences-functions-graphs', name: 'Sequences, Functions and Graphs', file: 'SequencesFunctionsGraphs',
    topics: 'Sequences and term-to-term rules, the nth term, functions and function machines, words and rules in two variables, coordinates, straight-line graphs and rates, and synthesis',
    short: 'sequences, functions and graphs', l4Minutes: 28
  },
  'ch09-lines-angles': {
    num: 9, slug: 'ch-9-lines-angles', name: 'Lines and Angles', file: 'LinesAngles',
    topics: 'Points, lines and the language of angles, measuring and classifying angles, angles at a point, on a line, in a triangle and in a quadrilateral, intersecting, perpendicular and parallel lines, constructions, and synthesis',
    short: 'lines and angles', l4Minutes: 24
  },
  'ch10-shapes-symmetry-transformations': {
    num: 10, slug: 'ch-10-shapes-symmetry-transformations', name: 'Shapes, Symmetry and Transformations', file: 'ShapesSymmetryTransformations',
    topics: 'Triangles, quadrilaterals, circles and regular polygons, symmetry and congruence, maps, plans and distance on a grid, translation and reflection, rotation and enlargement, and synthesis',
    short: 'shapes, symmetry and transformations', l4Minutes: 24
  },
  'ch11-perimeter-area-volume': {
    num: 11, slug: 'ch-11-perimeter-area-volume', name: 'Perimeter, Area and Volume', file: 'PerimeterAreaVolume',
    topics: 'Perimeter and area of rectilinear shapes, units of area and hectares, the area of a triangle and compound shapes, 3D shapes, views and nets, volume and surface area of cubes and cuboids, and synthesis',
    short: 'perimeter, area and volume', l4Minutes: 26
  },
  'ch12-statistics-probability': {
    num: 12, slug: 'ch-12-statistics-probability', name: 'Statistics and Probability', file: 'StatisticsProbability',
    topics: 'Collecting and organising data, pictograms and bar charts, averages and range, pie charts, waffle diagrams, line graphs and choosing a representation, probability, and synthesis',
    short: 'statistics and probability', l4Minutes: 26
  },
  'ch13-counting-logic': {
    num: 13, slug: 'ch-13-counting-logic', name: 'Counting and Logic', file: 'CountingLogic',
    topics: 'Systematic listing, the rule of product, casework and complementary counting, two-set overlap, logical deduction, and synthesis',
    short: 'counting and logic', l4Minutes: 35
  },
  'ch14-number-puzzles': {
    num: 14, slug: 'ch-14-number-puzzles', name: 'Number Puzzles', file: 'NumberPuzzles',
    topics: 'Digits and building numbers, units digits and remainders, factors, divisors and Euclid, missing digits and cryptarithms, sums, sequences and defined operations, and synthesis',
    short: 'number puzzles', l4Minutes: 30
  }
};

const GRADE6 = {
  grade: 6, prefix: 'G6', tool: 'seed/tools/convertG6Json.js',
  chapters: CHAPTERS, clusters: require('./g6Clusters'), misconceptions: require('./g6Misconceptions')
};

module.exports = { GRADE6 };

if (require.main === module) {
  const dir = process.argv[2];
  if (!dir) { console.error('Usage: node seed/tools/convertG6Json.js <json folder>'); process.exit(1); }
  convertFolder(dir, GRADE6);
}
