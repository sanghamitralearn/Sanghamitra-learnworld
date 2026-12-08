// Converts the Grade 4 v4 JSON question banks into seed/mathSeedG4Ch*L*.js scripts,
// using the same converter as Grade 9 (convertG9Json.js) with a Grade 4 config.
//
// Usage: node seed/tools/convertG4Json.js seed/g4-json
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
  }
};

const GRADE4 = {
  grade: 4, prefix: 'G4', tool: 'seed/tools/convertG4Json.js',
  chapters: CHAPTERS, clusters: require('./g4Clusters'), misconceptions: require('./g4Misconceptions')
};

module.exports = { GRADE4 };

if (require.main === module) {
  const dir = process.argv[2];
  if (!dir) { console.error('Usage: node seed/tools/convertG4Json.js <json folder>'); process.exit(1); }
  convertFolder(dir, GRADE4);
}
