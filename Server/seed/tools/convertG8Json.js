// Converts the Grade 8 v4 JSON question banks into seed/mathSeedG8Ch*L*.js scripts,
// using the same converter as Grade 9 (convertG9Json.js) with a Grade 8 config.
//
// Usage: node seed/tools/convertG8Json.js seed/g8-json
// Each JSON file needs a cluster map entry in seed/tools/g8Clusters.js and its
// chapter needs an entry in CHAPTERS below.
//
// These chapters come after the existing Grade 8 chapters 1-15 (mathSeedCh*.js), as chapters
// 16-19 (source banks N1, N2, N3 and E1). The JSON file names keep the ch01-ch04 keys.
const { convertFolder } = require('./convertG9Json');

const CHAPTERS = {
  'ch01-squares-cubes-general-form': {
    num: 16, slug: 'ch-16-number-theory', name: 'Number Theory', file: 'NumberTheory',
    topics: 'Square numbers, square roots, cubes and cube roots, numbers in general form, divisibility by reasoning, and synthesis',
    short: 'number theory', l4Minutes: 25
  },
  'ch02-expressions-identities-factorising': {
    num: 17, slug: 'ch-17-identities-factorisation', name: 'Identities and Factorisation', file: 'IdentitiesFactorisation',
    topics: 'Terms and monomial products, expanding and the three identities, identities on numbers, factorising by common factors, factorising with identities and trinomials, division, and synthesis',
    short: 'identities and factorisation', l4Minutes: 25
  },
  'ch03-percentages-commercial-maths': {
    num: 18, slug: 'ch-18-commercial-arithmetic', name: 'Commercial Arithmetic', file: 'CommercialArithmetic',
    topics: 'Percentage change and chains, discount, profit and loss with overheads, tax and GST bills, compound ratio and partnership, simple and compound interest, growth and depreciation, and synthesis',
    short: 'commercial arithmetic', l4Minutes: 30
  },
  'ch04-counting-combinatorics': {
    num: 19, slug: 'ch-19-counting', name: 'Counting', file: 'Counting',
    topics: 'The rule of product, arrangements, selections, casework and complement, inclusion-exclusion and pigeonhole, and synthesis',
    short: 'counting and combinatorics', l4Minutes: 25
  },
  // Source banks N4, N5, E2 and E3 (2026-12-24); here the JSON file names carry the chapter number.
  'ch20-quadrilaterals': {
    num: 20, slug: 'ch-20-quadrilaterals', name: 'Quadrilaterals', file: 'Quadrilaterals',
    topics: 'The quadrilateral family, angles and sides, diagonals, how many measurements fix a quadrilateral, constructions, and congruent, similar and symmetric quadrilaterals',
    short: 'quadrilaterals', l4Minutes: 30
  },
  'ch21-areas-solids': {
    num: 21, slug: 'ch-21-areas-solids', name: 'Areas and Solids', file: 'AreasSolids',
    topics: 'Areas of trapeziums and other quadrilaterals, polygons and fields, circles, arcs and sectors, 3-D shapes drawn in 2-D, and nets and solids',
    short: 'areas and solids', l4Minutes: 30
  },
  'ch22-logic-deduction-patterns': {
    num: 22, slug: 'ch-22-logic-deduction-patterns', name: 'Logic, Deduction and Patterns', file: 'LogicDeductionPatterns',
    topics: 'Statement puzzles, conditionals and counterexamples, ordering, grids and tables, patterns and sequences, and extremal and invariant reasoning',
    short: 'logic, deduction and patterns', l4Minutes: 30
  },
  'ch23-logical-reasoning': {
    num: 23, slug: 'ch-23-logical-reasoning', name: 'Logical Reasoning', file: 'LogicalReasoning',
    topics: 'Series and operations, coding, decoding and classification, relations, direction and rank, figure series and odd figure out, and mirror and water images, dice and cubes',
    short: 'logical reasoning', l4Minutes: 30
  }
};

const GRADE8 = {
  grade: 8, prefix: 'G8', tool: 'seed/tools/convertG8Json.js',
  chapters: CHAPTERS, clusters: require('./g8Clusters'), misconceptions: require('./g8Misconceptions')
};

module.exports = { GRADE8, CHAPTERS };

if (require.main === module) {
  const dir = process.argv[2];
  if (!dir) { console.error('Usage: node seed/tools/convertG8Json.js <json folder>'); process.exit(1); }
  convertFolder(dir, GRADE8);
}
