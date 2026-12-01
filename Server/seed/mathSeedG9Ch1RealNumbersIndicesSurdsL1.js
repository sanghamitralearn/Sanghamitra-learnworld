// Real Numbers, Indices and Surds — Grade 9, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch01-real-numbers-indices-surds-level-1.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch1RealNumbersIndicesSurdsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-1-real-numbers-indices-surds";
const CHAPTER_NAME = "Real Numbers, Indices and Surds";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Number systems and rational numbers",
  "C2": "Decimal expansions",
  "C3": "Irrational numbers and the real line",
  "C4": "Laws of exponents",
  "C5": "Surds",
  "C6": "Mixed real-number problems"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "Here, natural numbers start at \\(1\\) and whole numbers start at \\(0\\). What is the smallest of these sets that contains the number \\(12\\)?",
    "options": [
      {
        "text": "Rational numbers",
        "correct": false,
        "feedback": "Chose Rational numbers. Rational numbers include fractions as well as integers, but \\(12\\) needs no fraction, so a narrower set fits: natural numbers."
      },
      {
        "text": "Whole numbers",
        "correct": false,
        "feedback": "Chose Whole numbers. Whole numbers add \\(0\\) to the natural numbers, but \\(12\\) is not \\(0\\), so a narrower set fits: natural numbers."
      },
      {
        "text": "Natural numbers",
        "correct": true,
        "feedback": "Correct. \\(12\\) is a natural number."
      },
      {
        "text": "Integers",
        "correct": false,
        "feedback": "Chose Integers. Integers include negative numbers, but \\(12\\) is not negative, so a narrower set fits: natural numbers."
      }
    ],
    "retryHint": "Ask what kind of number it is: a counting number, zero, a negative whole number or a fraction. Then choose the smallest set that contains it.",
    "backward": "The sets of numbers a number can belong to, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you use these sets to describe the values a letter can take."
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Write \\(5^{6} × 5^{5}\\) as a single power of \\(5\\).",
    "options": [
      {
        "text": "\\(5^{1}\\)",
        "correct": false,
        "feedback": "Chose \\(5^{1}\\), subtracting the powers: \\(6 − 5 = 1\\). Subtracting powers is for dividing; for multiplying you add."
      },
      {
        "text": "\\(55\\)",
        "correct": false,
        "feedback": "Chose \\(55\\), working out \\(5 × 11\\). A power is repeated multiplication of the base, not the base times the power."
      },
      {
        "text": "\\(5^{30}\\)",
        "correct": false,
        "feedback": "Chose \\(5^{30}\\), multiplying the powers: \\(6 × 5 = 30\\). When you multiply numbers with the same base, you add the powers."
      },
      {
        "text": "\\(5^{11}\\)",
        "correct": true,
        "feedback": "Correct. \\(5^{6} × 5^{5} = 5^{6+5} = 5^{11}\\)."
      }
    ],
    "retryHint": "Same base: what do you do with the powers when you multiply?",
    "backward": "What a power means as repeated multiplication, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in multiplying or dividing powers of the same base."
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "Which of these fractions is equal to a terminating decimal?",
    "options": [
      {
        "text": "\\(\\frac{1}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{7}\\). \\(7\\) is a prime number other than \\(2\\) or \\(5\\), so \\(\\frac{1}{7}\\) cannot stop: its decimal recurs."
      },
      {
        "text": "\\(\\frac{25}{36}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{25}{36}\\). \\(36 = 2 × 2 × 3 × 3\\), which has the factor \\(3\\), so \\(\\frac{25}{36}\\) cannot stop: its decimal recurs."
      },
      {
        "text": "\\(\\frac{9}{22}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{22}\\). \\(22 = 2 × 11\\), which has the factor \\(11\\), so \\(\\frac{9}{22}\\) cannot stop: its decimal recurs."
      },
      {
        "text": "\\(\\frac{1}{5}\\)",
        "correct": true,
        "feedback": "Correct. The bottom, \\(5\\), is made only of \\(2s\\) and \\(5s\\), so \\(\\frac{1}{5}\\) gives a terminating decimal."
      }
    ],
    "retryHint": "Look at the bottom number. Which prime factors does it have? Only \\(2s\\) and \\(5s\\) give a decimal that stops.",
    "backward": "The decimals that different denominators give, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter the same skill returns in deciding from the denominator whether a fraction terminates or recurs."
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "What is the value of \\((2\\sqrt{2})^{2}\\)?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), squaring only the \\(\\sqrt{2}\\). The \\(2\\) in front is also squared: \\(2^{2} = 4\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), adding \\(2^{2}\\) and \\(2\\). The square of a product is a product: \\(4 × 2\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. \\((2\\sqrt{2})^{2} = 2^{2} × (\\sqrt{2})^{2} = 4 × 2 = 8\\)."
      },
      {
        "text": "\\(4\\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\sqrt{2}\\), doubling instead of squaring. Squaring means multiplying the whole thing by itself."
      }
    ],
    "retryHint": "Square the number in front and square the root separately, then multiply.",
    "backward": "Squaring a product, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter squaring surd expressions checks solutions of quadratic equations."
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "Exactly one of these numbers is irrational. Which one?",
    "options": [
      {
        "text": "\\(\\sqrt{\\frac{4}{25}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{\\frac{4}{25}}\\). It looks like a root, but \\(\\sqrt{\\frac{4}{25}} = \\frac{2}{5}\\), because \\((\\frac{2}{5}) × (\\frac{2}{5}) = \\frac{4}{25}\\), so it is rational, not irrational."
      },
      {
        "text": "\\(\\sqrt[3]{27}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt[3]{27}\\). It looks like a root, but \\(\\sqrt[3]{27} = 3\\), because \\(3 × 3 × 3 = 27\\), so it is rational, not irrational."
      },
      {
        "text": "\\(\\sqrt{49}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{49}\\). It looks like a root, but \\(\\sqrt{49} = 7\\), because \\(7 × 7 = 49\\), so it is rational, not irrational."
      },
      {
        "text": "\\(\\sqrt{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\) lies between \\(1\\) and \\(4\\), so it is not a perfect square, and \\(\\sqrt{2}\\) is irrational. The other roots all simplify to fractions or whole numbers."
      }
    ],
    "retryHint": "Simplify each root if you can. A root that comes out as a whole number or a fraction is rational.",
    "backward": "Simplifying a root before you judge it, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use the same skill again for deciding which numbers are irrational."
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "Exactly one of these numbers is rational. Which one?",
    "options": [
      {
        "text": "\\(1.5\\)",
        "correct": true,
        "feedback": "Correct. \\(1.5\\) can be written as a fraction with integer top and bottom, so it is rational."
      },
      {
        "text": "\\(\\sqrt{30}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{30}\\). \\(30\\) lies between \\(5^{2} = 25\\) and \\(6^{2} = 36\\), so it is not a perfect square and \\(\\sqrt{30}\\) is irrational: it cannot be written as \\(\\frac{p}{q}\\)."
      },
      {
        "text": "\\(\\sqrt{13}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{13}\\). \\(13\\) lies between \\(3^{2} = 9\\) and \\(4^{2} = 16\\), so it is not a perfect square and \\(\\sqrt{13}\\) is irrational: it cannot be written as \\(\\frac{p}{q}\\)."
      },
      {
        "text": "\\(\\pi\\)",
        "correct": false,
        "feedback": "Chose \\(\\pi\\). \\(\\pi\\) is irrational: its decimal never ends and never repeats, so it cannot be written as \\(\\frac{p}{q}\\)."
      }
    ],
    "retryHint": "Ask of each number: does it equal a fraction of two whole numbers? A root of a perfect square does.",
    "backward": "Fractions as numbers of the form \\(\\frac{p}{q}\\), from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter you work with fractions that contain letters."
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Write \\(7^{7} ÷ 7^{5}\\) as a single power of \\(7\\).",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), dividing the bases first: \\(7 ÷ 7 = 1\\), and \\(1\\) to any power is \\(1\\). The bases are the same, so keep the base and subtract the powers: \\(7^{2}\\)."
      },
      {
        "text": "\\(7^{12}\\)",
        "correct": false,
        "feedback": "Chose \\(7^{12}\\), adding the powers: \\(7 + 5 = 12\\). Adding is for multiplying; when you divide, you subtract the powers."
      },
      {
        "text": "\\(7^{7}\\)",
        "correct": false,
        "feedback": "Chose \\(7^{7}\\), leaving out the division by \\(7^{5}\\). Dividing takes \\(5\\) away from the power: \\(7 − 5 = 2\\)."
      },
      {
        "text": "\\(7^{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(7^{7} ÷ 7^{5} = 7^{7−5} = 7^{2}\\)."
      }
    ],
    "retryHint": "Same base: what do you do with the powers when you divide?",
    "backward": "Cancelling repeated factors in a fraction, from earlier years.",
    "forward": "In a later chapter the product and quotient laws tidy up standard-form calculations."
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Write \\(\\sqrt{50}\\) in the form \\(a\\sqrt{b}\\) (\\(a\\), \\(b\\) integers, \\(b\\) as small as possible).",
    "options": [
      {
        "text": "\\(25\\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(25\\sqrt{2}\\), writing \\(25\\) outside the root. Only the root of \\(25\\) comes out: \\(\\sqrt{25} = 5\\), so the number outside is \\(5\\)."
      },
      {
        "text": "\\(2\\sqrt{5}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\sqrt{5}\\), swapping the numbers. \\(\\sqrt{50} = \\sqrt{25 × 2}\\), and the root of \\(25\\) is \\(5\\), which goes outside; \\(2\\) stays inside the root."
      },
      {
        "text": "\\(5 + \\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(5 + \\sqrt{2}\\), adding. \\(\\sqrt{25 × 2} = \\sqrt{25} × \\sqrt{2}\\): the parts are multiplied, so it is \\(5\\sqrt{2}\\)."
      },
      {
        "text": "\\(5\\sqrt{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(50 = 25 × 2\\) and \\(25\\) is a perfect square, so \\(\\sqrt{50} = \\sqrt{25} × \\sqrt{2} = 5\\sqrt{2}\\)."
      }
    ],
    "retryHint": "Find the largest square number that divides \\(50\\), take its root outside, and leave the rest inside.",
    "backward": "Square factors of a number, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter simplest surd form is the expected form for exact answers."
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Simplify \\(5x^{5} × 2x^{6}\\).",
    "options": [
      {
        "text": "\\(10x^{11}\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × 2 = 10\\) and \\(x^{5} × x^{6} = x^{11}\\), so the answer is \\(10x^{11}\\)."
      },
      {
        "text": "\\(7x^{30}\\)",
        "correct": false,
        "feedback": "Chose \\(7x^{30}\\), adding the coefficients and multiplying the powers. Do the opposite: multiply the coefficients, add the powers."
      },
      {
        "text": "\\(10x^{30}\\)",
        "correct": false,
        "feedback": "Chose \\(10x^{30}\\), multiplying the powers \\(5 × 6\\). When you multiply, you add the powers: \\(5 + 6 = 11\\)."
      },
      {
        "text": "\\(7x^{11}\\)",
        "correct": false,
        "feedback": "Chose \\(7x^{11}\\), adding the coefficients: \\(5 + 2\\). Multiplying terms multiplies the coefficients: \\(5 × 2 = 10\\)."
      }
    ],
    "backward": "Multiplying the numbers in front and adding the powers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in applying index laws to algebraic powers."
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "Between which two consecutive whole numbers does \\(\\sqrt{61}\\) lie?",
    "options": [
      {
        "text": "\\(6\\) and \\(7\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(7\\). \\(7^{2} = 49\\) is already smaller than \\(61\\), so \\(\\sqrt{61}\\) is bigger than \\(7\\) and cannot lie below it."
      },
      {
        "text": "\\(49\\) and \\(64\\)",
        "correct": false,
        "feedback": "Chose \\(49\\) and \\(64\\), which are the two perfect squares around \\(61\\). The question asks about \\(\\sqrt{61}\\), so give the square roots of those: \\(7\\) and \\(8\\)."
      },
      {
        "text": "\\(7\\) and \\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(7^{2} = 49\\) and \\(8^{2} = 64\\), and \\(49 &lt; 61 &lt; 64\\), so \\(7 &lt; \\sqrt{61} &lt; 8\\)."
      },
      {
        "text": "\\(8\\) and \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(8\\) and \\(9\\). \\(8^{2} = 64\\) is already bigger than \\(61\\), so \\(\\sqrt{61}\\) is smaller than \\(8\\) and cannot lie above it."
      }
    ],
    "backward": "Square numbers up to \\(15\\) squared, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in finding which consecutive integers a square root lies between."
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Simplify \\(\\sqrt{15} × \\sqrt{7}\\).",
    "options": [
      {
        "text": "\\(15\\sqrt{7}\\)",
        "correct": false,
        "feedback": "Chose \\(15\\sqrt{7}\\), treating \\(\\sqrt{15}\\) as \\(15\\). \\(\\sqrt{15}\\) is not \\(15\\); the two roots multiply as one root, \\(\\sqrt{105}\\)."
      },
      {
        "text": "\\(\\sqrt{105}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{15} × \\sqrt{7} = \\sqrt{15 × 7} = \\sqrt{105}\\)."
      },
      {
        "text": "\\(\\sqrt{15} + \\sqrt{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{15} + \\sqrt{7}\\), adding the two roots. The sign is multiply, and the product of two roots is one root: \\(\\sqrt{15 × 7}\\)."
      },
      {
        "text": "\\(105\\)",
        "correct": false,
        "feedback": "Chose \\(105\\), multiplying \\(15 × 7\\) and forgetting the root. The product of the roots is the root of the product: \\(\\sqrt{105}\\)."
      }
    ],
    "backward": "Square numbers and their square roots, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in multiplying surds."
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "Write \\(\\frac{1}{4}\\) as a decimal.",
    "options": [
      {
        "text": "\\(0.25\\)",
        "correct": true,
        "feedback": "Correct. \\(1 ÷ 4 = 0.25\\)."
      },
      {
        "text": "\\(0.4\\)",
        "correct": false,
        "feedback": "Chose \\(0.4\\), writing the bottom number after the point. The fraction bar means divide: \\(1 ÷ 4 = 0.25\\)."
      },
      {
        "text": "\\(0.75\\)",
        "correct": false,
        "feedback": "Chose \\(0.75\\), which is the part left over, \\(1 − \\frac{1}{4} = \\frac{3}{4}\\). The fraction \\(\\frac{1}{4}\\) itself is \\(1 ÷ 4 = 0.25\\)."
      },
      {
        "text": "\\(0.3\\)",
        "correct": false,
        "feedback": "Chose \\(0.3\\), which is the decimal rounded to \\(1\\) decimal place. The fraction \\(\\frac{1}{4}\\) gives exactly \\(0.25\\), so do not round it."
      }
    ],
    "backward": "Turning a fraction into a decimal with an equivalent fraction, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you use the same skill again for converting between a fraction and its decimal form."
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "Which of these statements about number sets is correct?",
    "options": [
      {
        "text": "Every rational number is an integer.",
        "correct": false,
        "feedback": "Chose \"Every rational number is an integer.\" Counter-example: \\(\\frac{3}{4}\\) is rational but not an integer, so the statement is false."
      },
      {
        "text": "Every integer is a natural number.",
        "correct": false,
        "feedback": "Chose \"Every integer is a natural number.\" Counter-example: \\(−2\\) is an integer but not a natural number, so the statement is false."
      },
      {
        "text": "Every integer is a whole number.",
        "correct": false,
        "feedback": "Chose \"Every integer is a whole number.\" Counter-example: \\(−2\\) is an integer but not a whole number, so the statement is false."
      },
      {
        "text": "Every natural number is a rational number.",
        "correct": true,
        "feedback": "Correct. Every natural number is also a rational number, because the sets are nested: each set sits inside the next, natural inside whole, whole inside integers, integers inside rational."
      }
    ],
    "backward": "Testing a statement with an example, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for judging statements about the number sets."
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "Write \\((\\sqrt{2})^{5}\\) in the form \\(a\\sqrt{b}\\) (\\(a\\), \\(b\\) integers, \\(b\\) as small as possible).",
    "options": [
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\), working out \\(2^{5}\\) and dropping the root. \\((\\sqrt{2})^{5}\\) still contains a root when the power is odd."
      },
      {
        "text": "\\(4\\sqrt{2}\\)",
        "correct": true,
        "feedback": "Correct. \\((\\sqrt{2})^{2} = 2\\), so \\((\\sqrt{2})^{5} = (\\sqrt{2})^{4} × \\sqrt{2} = 2^{2} × \\sqrt{2} = 4\\sqrt{2}\\)."
      },
      {
        "text": "\\(5\\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\sqrt{2}\\), treating the power \\(5\\) as a number in front. \\((\\sqrt{2})^{5}\\) means \\(\\sqrt{2}\\) multiplied \\(5\\) times, not \\(5 × \\sqrt{2}\\)."
      },
      {
        "text": "\\(8\\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(8\\sqrt{2}\\), one pair of roots too many. \\((\\sqrt{2})^{4} = 4\\), so the answer is \\(4\\sqrt{2}\\)."
      }
    ],
    "backward": "Pairs of a root multiplying to a whole number, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use the same skill again for combining index laws with surd forms."
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "Write \\(0.045\\) as a fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{9}{200}\\)",
        "correct": true,
        "feedback": "Correct. \\(0.045 = \\frac{45}{1000}\\), and dividing top and bottom by their highest common factor gives \\(\\frac{9}{200}\\)."
      },
      {
        "text": "\\(\\frac{45}{100}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{45}{100}\\), using \\(100\\) for the bottom. \\(0.045\\) has \\(3\\) decimal places, so the bottom is \\(1\\) followed by \\(3\\) zeros: \\(1000\\)."
      },
      {
        "text": "\\(\\frac{9}{1000}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{1000}\\), dividing only the top by \\(5\\). To keep the value, divide the top and the bottom by the same number: \\(\\frac{45}{1000} = \\frac{9}{200}\\)."
      },
      {
        "text": "\\(\\frac{9}{100}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{100}\\), dividing the top by \\(5\\) but the bottom by \\(10\\). Divide top and bottom by the same number: \\(\\frac{45}{1000} = \\frac{9}{200}\\)."
      }
    ],
    "backward": "Place value in decimals and simplifying fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter you give exact fractions instead of rounded decimals in your answers."
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "Work out \\(0.0004^{\\frac{1}{2}}\\).",
    "options": [
      {
        "text": "\\(0.02\\)",
        "correct": true,
        "feedback": "Correct. \\(0.0004 = \\frac{4}{10\\,000}\\), so its square root is \\(\\frac{\\sqrt{4}}{\\sqrt{10\\,000}} = \\frac{2}{100} = 0.02\\)."
      },
      {
        "text": "\\(0.2\\)",
        "correct": false,
        "feedback": "Chose \\(0.2\\), with one decimal place too few. \\(0.0004\\) has \\(4\\) decimal places, so its square root has \\(2\\)."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), taking the root of the digits \\(4\\) and losing the decimal point. \\(0.0004\\) has \\(4\\) decimal places, so its square root has \\(4 ÷ 2 = 2\\)."
      },
      {
        "text": "\\(0.0004\\)",
        "correct": false,
        "feedback": "Chose \\(0.0004\\), leaving the number as it is. A power of \\(\\frac{1}{2}\\) means take the square root."
      }
    ],
    "backward": "Decimals as fractions and their roots, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you use roots of decimals in area and length problems."
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "Which fraction lies between \\(\\frac{1}{3}\\) and \\(\\frac{1}{2}\\)?",
    "options": [
      {
        "text": "\\(\\frac{2}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{6}\\), which is equal to \\(\\frac{1}{3}\\), one of the two end values. Between means strictly inside."
      },
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": true,
        "feedback": "Correct. Over a common denominator \\(30\\): \\(\\frac{1}{3} = \\frac{10}{30}\\), \\(\\frac{2}{5} = \\frac{12}{30}\\) and \\(\\frac{1}{2} = \\frac{15}{30}\\). Since \\(10 &lt; 12 &lt; 15\\), \\(\\frac{2}{5}\\) lies strictly between them."
      },
      {
        "text": "\\(\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{5}\\), adding the bottoms, \\(3 + 2 = 5\\). That gives a fraction smaller than both \\(\\frac{1}{3}\\) and \\(\\frac{1}{2}\\)."
      },
      {
        "text": "\\(\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{6}\\), multiplying the bottoms, \\(3 × 2 = 6\\). That gives a fraction smaller than both \\(\\frac{1}{3}\\) and \\(\\frac{1}{2}\\)."
      }
    ],
    "backward": "Writing equivalent fractions with a larger denominator, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter you find numbers between two algebraic fractions."
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(\\pi\\) is exactly equal to \\(\\frac{22}{7}\\).",
        "correct": false,
        "feedback": "Chose \"\\(\\pi\\) is exactly equal to \\(\\frac{22}{7}\\).\" This is false. Counter-example: \\(\\frac{22}{7} = 3.142857142857\\ldots\\) recurs, while \\(\\pi\\) does not repeat. \\(\\frac{22}{7}\\) is only a rational approximation of \\(\\pi\\)."
      },
      {
        "text": "The decimal \\(0.333\\) is exactly equal to \\(\\frac{1}{3}\\).",
        "correct": false,
        "feedback": "Chose \"The decimal \\(0.333\\) is exactly equal to \\(\\frac{1}{3}\\).\" This is false. Counter-example: \\(0.333\\) stops after three places, while \\(\\frac{1}{3} = 0.3333\\ldots\\) never stops, so they are not equal."
      },
      {
        "text": "A decimal with a repeating block is irrational.",
        "correct": false,
        "feedback": "Chose \"A decimal with a repeating block is irrational.\" This is false. Counter-example: \\(0.2727\\ldots\\) repeats a block but equals \\(\\frac{3}{11}\\), which is rational."
      },
      {
        "text": "Every recurring decimal is a rational number.",
        "correct": true,
        "feedback": "Correct. A repeating block can always be turned into a fraction, as in \\(0.7777\\ldots = \\frac{7}{9}\\)."
      }
    ],
    "backward": "Facts about square roots and decimals, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in judging statements about irrational numbers."
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "What is the value of \\(4^{0} + 3^{0}\\)?",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": true,
        "feedback": "Correct. \\(4^{0} = 1\\) and \\(3^{0} = 1\\), so \\(4^{0} + 3^{0} = 1 + 1 = 2\\)."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), reading \\(3^{0}\\) as \\(3\\) but \\(4^{0}\\) as \\(1\\). Each power \\(0\\) is \\(1\\), so the sum is \\(1 + 1\\)."
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), treating \\(4^{0} + 3^{0}\\) as one power \\(0\\). Each power is worked out separately: \\(1 + 1\\)."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\), reading \\(4^{0}\\) as \\(4\\) but \\(3^{0}\\) as \\(1\\). Each power \\(0\\) is \\(1\\), so the sum is \\(1 + 1\\)."
      }
    ],
    "backward": "A number to the power zero, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter the zero index keeps formulas consistent when a factor drops out."
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Simplify \\(7\\sqrt{6} − 2\\sqrt{6}\\).",
    "options": [
      {
        "text": "\\(5\\sqrt{6}\\)",
        "correct": true,
        "feedback": "Correct. \\(7\\sqrt{6} − 2\\sqrt{6} = (7 − 2)\\sqrt{6} = 5\\sqrt{6}\\)."
      },
      {
        "text": "\\(9\\sqrt{6}\\)",
        "correct": false,
        "feedback": "Chose \\(9\\sqrt{6}\\), adding the numbers in front, \\(7 + 2\\), instead of subtracting them. \\(7 − 2 = 5\\)."
      },
      {
        "text": "\\(14\\sqrt{6}\\)",
        "correct": false,
        "feedback": "Chose \\(14\\sqrt{6}\\). It multiplies the numbers \\(7 × 2\\). Adding or subtracting like roots changes only the number in front: \\(7 − 2 = 5\\)."
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). It treats \\(\\sqrt{6}\\) as \\(6\\). \\(\\sqrt{6}\\) is an irrational square root, not the number \\(6\\); it stays as \\(\\sqrt{6}\\)."
      }
    ],
    "backward": "Adding like terms in algebra, from earlier years.",
    "forward": "Later in this chapter the same skill returns in collecting like surds."
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "Use these squares: \\(2.7^{2} = 7.29\\), \\(2.8^{2} = 7.84\\), \\(2.9^{2} = 8.41\\), \\(3.0^{2} = 9.00\\). Between which two numbers, one decimal place apart, does \\(\\sqrt{8}\\) lie?",
    "options": [
      {
        "text": "\\(2\\) and \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) and \\(3\\). \\(\\sqrt{8}\\) does lie there, but those numbers are a whole unit apart. The question asks for two numbers one decimal place apart."
      },
      {
        "text": "\\(2.8\\) and \\(2.9\\)",
        "correct": true,
        "feedback": "Correct. \\(7.84 &lt; 8 &lt; 8.41\\), so \\(2.8 &lt; \\sqrt{8} &lt; 2.9\\)."
      },
      {
        "text": "\\(2.9\\) and \\(3.0\\)",
        "correct": false,
        "feedback": "Chose \\(2.9\\) and \\(3.0\\). Both squares, \\(8.41\\) and \\(9.00\\), are bigger than \\(8\\), so \\(\\sqrt{8}\\) is smaller than both."
      },
      {
        "text": "\\(2.7\\) and \\(2.8\\)",
        "correct": false,
        "feedback": "Chose \\(2.7\\) and \\(2.8\\). Both squares, \\(7.29\\) and \\(7.84\\), are smaller than \\(8\\), so \\(\\sqrt{8}\\) is bigger than both."
      }
    ],
    "backward": "Squaring decimals and reading from a table, from earlier years.",
    "forward": "In a later chapter you use the same bracketing idea to solve equations by trial."
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Write \\((5^{5})^{3}\\) as a single power of \\(5\\).",
    "options": [
      {
        "text": "\\(5^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(5^{2}\\), subtracting the powers: \\(5 − 3 = 2\\). For a power of a power you multiply the powers."
      },
      {
        "text": "\\(5^{8}\\)",
        "correct": false,
        "feedback": "Chose \\(5^{8}\\), adding the powers: \\(5 + 3 = 8\\). Adding is for multiplying two powers; for a power of a power you multiply the powers."
      },
      {
        "text": "\\(5^{15}\\)",
        "correct": true,
        "feedback": "Correct. \\((5^{5})^{3} = 5^{5×3} = 5^{15}\\)."
      },
      {
        "text": "\\(5^{5}\\)",
        "correct": false,
        "feedback": "Chose \\(5^{5}\\), leaving the outer power \\(3\\) out. The outer power \\(3\\) multiplies the inner power \\(5\\), giving \\(5 × 3 = 15\\)."
      }
    ],
    "backward": "A power of a power, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use the same skill again for raising a power to a power."
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "What is the value of \\((\\sqrt{2})^{−4}\\)?",
    "options": [
      {
        "text": "\\(\\frac{1}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{8}\\), working out \\((\\sqrt{2})^{4}\\) as \\(2 × 4\\). The power means multiply \\(\\sqrt{2}\\) by itself four times: \\(\\sqrt{2} × \\sqrt{2} × \\sqrt{2} × \\sqrt{2} = 2 × 2 = 4\\), so the answer is \\(\\frac{1}{4}\\)."
      },
      {
        "text": "\\(\\frac{1}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\((\\sqrt{2})^{−4} = \\frac{1}{(\\sqrt{2})^{4}} = \\frac{1}{4}\\)."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), ignoring the negative sign in the power. A negative power means take the reciprocal."
      },
      {
        "text": "\\(\\frac{1}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{16}\\), raising \\(2\\) to the power \\(4\\) instead of \\(\\sqrt{2}\\). \\((\\sqrt{2})^{4} = 4\\), so the answer is \\(\\frac{1}{4}\\)."
      }
    ],
    "backward": "Negative indices as reciprocals, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you use negative powers in standard form."
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "Write \\(\\frac{45}{108}\\) in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{45}{12}\\)",
        "correct": false,
        "feedback": "Divided only the bottom by \\(9\\), giving \\(\\frac{45}{12}\\). A fraction stays equal only if the top and the bottom are divided by the same number."
      },
      {
        "text": "\\(\\frac{12}{5}\\)",
        "correct": false,
        "feedback": "Turned the fraction upside down, giving \\(\\frac{12}{5}\\). Simplifying keeps the value, so the top stays on top."
      },
      {
        "text": "\\(\\frac{5}{12}\\)",
        "correct": true,
        "feedback": "Correct. The top and bottom share the factor \\(9\\): \\(45÷9 = 5\\) and \\(108÷9 = 12\\), so the fraction is \\(\\frac{5}{12}\\)."
      },
      {
        "text": "\\(\\frac{5}{108}\\)",
        "correct": false,
        "feedback": "Divided only the top by \\(9\\), giving \\(\\frac{5}{108}\\). A fraction stays equal only if the top and the bottom are divided by the same number."
      }
    ],
    "backward": "Equivalent fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter fractions in simplest form keep probabilities and ratios tidy."
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Simplify \\(\\sqrt{30} ÷ \\sqrt{5}\\).",
    "options": [
      {
        "text": "\\(\\sqrt{6}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{30} ÷ \\sqrt{5} = \\sqrt{30 ÷ 5} = \\sqrt{6}\\)."
      },
      {
        "text": "\\(\\sqrt{25}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{25}\\), subtracting the numbers under the roots. When you divide roots you divide the numbers: \\(30 ÷ 5 = 6\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), dividing the numbers but forgetting the root. The answer is \\(\\sqrt{6}\\)."
      },
      {
        "text": "\\(\\frac{\\sqrt{30}}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{\\sqrt{30}}{5}\\), dividing by \\(5\\) outside the root instead of by \\(\\sqrt{5}\\). The divisor is \\(\\sqrt{5}\\), so divide under the root: \\(30 ÷ 5 = 6\\)."
      }
    ],
    "backward": "Square numbers and their square roots, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter dividing surds keeps exact side-length ratios tidy."
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "Write the recurring decimal \\(0.555\\ldots\\) as a fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{5}{9}\\)",
        "correct": true,
        "feedback": "Correct. Let \\(x = 0.555\\ldots\\). Then \\(10x = 5.555\\ldots\\), so \\(10x − x = 5\\), so \\(9x = 5\\) and \\(x = \\frac{5}{9}\\)."
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). It is \\(0.5\\) written as a fraction, as if the decimal stopped after one digit. The \\(5s\\) keep going, so \\(0.555\\ldots\\) is more than \\(0.5\\)."
      },
      {
        "text": "\\(\\frac{5}{99}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{99}\\), using \\(99\\) in the bottom although only one digit repeats. One repeating digit needs a single \\(9\\) in the bottom."
      },
      {
        "text": "\\(\\frac{9}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{5}\\), which is the correct fraction upside down. The decimal is less than \\(1\\), so the top must be smaller than the bottom."
      }
    ],
    "backward": "Simplifying a fraction to lowest terms, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter the same skill returns in writing a recurring decimal as a fraction."
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "Which of these is not allowed as a rational number \\(\\frac{p}{q}\\), with \\(p\\) and \\(q\\) integers?",
    "options": [
      {
        "text": "\\(−\\frac{11}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{11}{11}\\). This equals \\(−1\\), a fraction of two integers with a bottom that is not \\(0\\), so it is rational."
      },
      {
        "text": "\\(\\frac{0}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{0}{11}\\). This is zero divided by \\(11\\), which equals \\(0\\), and \\(0 = \\frac{0}{1}\\) is rational. Only a bottom of \\(0\\) is not allowed."
      },
      {
        "text": "\\(\\frac{11}{0}\\)",
        "correct": true,
        "feedback": "Correct. The bottom of \\(\\frac{11}{0}\\) is \\(0\\), and dividing by \\(0\\) is not defined, so \\(\\frac{11}{0}\\) is not a number at all. In \\(\\frac{p}{q}\\) the bottom \\(q\\) must not be \\(0\\)."
      },
      {
        "text": "\\(\\frac{11}{1}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{1}\\). This is the whole number \\(11\\) written as a fraction, so it is rational."
      }
    ],
    "backward": "Why you cannot divide by zero, from earlier years.",
    "forward": "Later in this chapter the same skill returns in explaining why a denominator must not be zero."
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "What is the value of \\(81^{\\frac{1}{2}}\\)?",
    "options": [
      {
        "text": "\\(−9\\)",
        "correct": false,
        "feedback": "Chose \\(−9\\), taking the negative square root. A power of \\(\\frac{1}{2}\\) means the positive square root."
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(81^{\\frac{1}{2}}\\) is the square root of \\(81\\), and \\(9^{2} = 81\\), so it equals \\(9\\)."
      },
      {
        "text": "\\(40.5\\)",
        "correct": false,
        "feedback": "Chose \\(40.5\\), halving \\(81\\). A power of \\(\\frac{1}{2}\\) is a square root, not half of the number."
      },
      {
        "text": "\\(6561\\)",
        "correct": false,
        "feedback": "Chose \\(6561\\), reading the power \\(\\frac{1}{2}\\) as \\(2\\). A power of \\(\\frac{1}{2}\\) means \"the square root\", not \"to the power \\(2\\)\"."
      }
    ],
    "backward": "Square roots and cube roots, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter fractional indices rewrite roots inside equations."
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "Which of these decimals cannot be written as a fraction?",
    "options": [
      {
        "text": "\\(0.142857142857\\ldots\\) (the block \\(142\\,857\\) repeats)",
        "correct": false,
        "feedback": "Chose \\(0.142857142857\\ldots\\) (the block \\(142\\,857\\) repeats). This is rational: the block \\(142\\,857\\) repeats for ever, so it is a recurring decimal, equal to \\(\\frac{1}{7}\\)."
      },
      {
        "text": "\\(0.083333\\ldots\\) (the \\(3\\) repeats)",
        "correct": false,
        "feedback": "Chose \\(0.083333\\ldots\\) (the \\(3\\) repeats). This is rational: the digit \\(3\\) repeats for ever, so the decimal recurs and is equal to \\(\\frac{1}{12}\\)."
      },
      {
        "text": "\\(0.123456789101112\\ldots\\) (the whole numbers in order)",
        "correct": true,
        "feedback": "Correct. In \\(0.123456789101112\\ldots\\), the digits are the whole numbers written one after another, so the pattern never repeats. A decimal that never ends and never repeats is irrational."
      },
      {
        "text": "\\(3.14159\\) (the decimal stops here)",
        "correct": false,
        "feedback": "Chose \\(3.14159\\) (the decimal stops here). This is rational: the decimal stops, so it equals \\(\\frac{314\\,159}{100\\,000}\\) and is rational. It only looks like \\(\\pi\\): \\(\\pi\\) itself never stops."
      }
    ],
    "backward": "Terminating and recurring decimals, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter you decide whether a decimal answer is exact or rounded."
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "How many digits come after the decimal point when \\(\\frac{27}{40}\\) is written as a decimal?",
    "options": [
      {
        "text": "\\(4\\) decimal places",
        "correct": false,
        "feedback": "Counted the digits of \\(10^{3} = 1000\\), which is \\(4\\), giving \\(4\\) decimal places. The number of places is the number of zeros, \\(3\\)."
      },
      {
        "text": "\\(3\\) decimal places",
        "correct": true,
        "feedback": "Correct. \\(40 = 2^{3} × 5^{1}\\). Scaling to a power of \\(10\\) needs \\(10^{3}\\), so the decimal has \\(3\\) decimal places: \\(\\frac{27}{40} = 0.675\\)."
      },
      {
        "text": "\\(2\\) decimal places",
        "correct": false,
        "feedback": "Counted the digits of the bottom number \\(40\\), giving \\(2\\) decimal places. The number of places depends on the powers of \\(2\\) and \\(5\\) in \\(40\\), not on how many digits it has."
      },
      {
        "text": "\\(1\\) decimal place",
        "correct": false,
        "feedback": "Used the smaller power, giving \\(1\\) decimal place. You need enough places for the larger power, because the bottom must be scaled up to a power of \\(10\\)."
      }
    ],
    "backward": "Prime factors \\(2\\) and \\(5\\) in a denominator, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter predicting decimal places helps when rounding money and measurements."
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "\\(2\\sqrt{3}\\) lies between which two consecutive whole numbers?",
    "options": [
      {
        "text": "\\(9\\) and \\(16\\)",
        "correct": false,
        "feedback": "Chose \\(9\\) and \\(16\\), which are the squares around \\(12\\). The question asks about the root, so give \\(3\\) and \\(4\\)."
      },
      {
        "text": "\\(4\\) and \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) and \\(5\\), one interval too high. \\(4^{2} = 16\\) is bigger than \\(12\\)."
      },
      {
        "text": "\\(2\\) and \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) and \\(3\\), one interval too low. \\(3^{2} = 9\\) is smaller than \\(12\\), so the value is above \\(3\\)."
      },
      {
        "text": "\\(3\\) and \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\sqrt{3} = \\sqrt{4 × 3} = \\sqrt{12}\\), and \\(9 &lt; 12 &lt; 16\\), so it lies between \\(3\\) and \\(4\\)."
      }
    ],
    "backward": "Estimating a square root, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use the same skill again for comparing a surd with nearby marks by squaring."
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "A surd is a root whose value is irrational. Which of these is a surd?",
    "options": [
      {
        "text": "\\(\\sqrt[3]{64}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt[3]{64}\\). This simplifies to \\(4\\), an exact whole number or fraction, so it is not a surd. A surd is a root whose value is irrational."
      },
      {
        "text": "\\(\\sqrt[3]{125}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt[3]{125}\\). This simplifies to \\(5\\), an exact whole number or fraction, so it is not a surd. A surd is a root whose value is irrational."
      },
      {
        "text": "\\(\\pi\\)",
        "correct": false,
        "feedback": "Chose \\(\\pi\\). \\(\\pi\\) is irrational, but it is not a root, so it is not a surd. A surd must be a root that cannot be simplified to a fraction."
      },
      {
        "text": "\\(\\sqrt[3]{9}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt[3]{9}\\) is a cube root and \\(9\\) is not a perfect cube (it lies between \\(8\\) and \\(27\\)), so its value is irrational: \\(\\sqrt[3]{9}\\) is a surd."
      }
    ],
    "backward": "Perfect squares, perfect cubes and their roots, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter knowing which roots are surds decides when answers stay exact."
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Simplify \\(6x^{6} × 4x^{3}\\).",
    "options": [
      {
        "text": "\\(10x^{9}\\)",
        "correct": false,
        "feedback": "Chose \\(10x^{9}\\), adding the coefficients: \\(6 + 4\\). Multiplying terms multiplies the coefficients: \\(6 × 4 = 24\\)."
      },
      {
        "text": "\\(10x^{18}\\)",
        "correct": false,
        "feedback": "Chose \\(10x^{18}\\), adding the coefficients and multiplying the powers. Do the opposite: multiply the coefficients, add the powers."
      },
      {
        "text": "\\(24x^{9}\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 4 = 24\\) and \\(x^{6} × x^{3} = x^{9}\\), so the answer is \\(24x^{9}\\)."
      },
      {
        "text": "\\(24x^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(24x^{3}\\), subtracting the powers. Subtracting is for dividing; here you multiply, so you add: \\(9\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for applying index laws to algebraic powers.",
    "forward": "In a later chapter the same index laws simplify products inside algebraic fractions."
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "Only one of these fractions gives a terminating decimal. Which one?",
    "options": [
      {
        "text": "\\(\\frac{18}{35}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{18}{35}\\). \\(35 = 5 × 7\\), which has the factor \\(7\\), so \\(\\frac{18}{35}\\) cannot stop: its decimal recurs."
      },
      {
        "text": "\\(\\frac{7}{16}\\)",
        "correct": true,
        "feedback": "Correct. \\(16 = 2 × 2 × 2 × 2\\), made only of \\(2s\\) and \\(5s\\), so \\(\\frac{7}{16}\\) gives a terminating decimal."
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). \\(3\\) is a prime number other than \\(2\\) or \\(5\\), so \\(\\frac{2}{3}\\) cannot stop: its decimal recurs."
      },
      {
        "text": "\\(\\frac{11}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{12}\\). \\(12 = 2 × 2 × 3\\), which has the factor \\(3\\), so \\(\\frac{11}{12}\\) cannot stop: its decimal recurs."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding from the denominator whether a fraction terminates or recurs.",
    "forward": "In a later chapter you decide whether a fraction in an equation gives a terminating decimal."
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "Which of these facts is correct?",
    "options": [
      {
        "text": "Every square root of a whole number is irrational.",
        "correct": false,
        "feedback": "Chose \"Every square root of a whole number is irrational.\" This is false. Counter-example: \\(\\sqrt{9} = 3\\), which is rational."
      },
      {
        "text": "Every terminating decimal is a rational number.",
        "correct": true,
        "feedback": "Correct. A terminating decimal such as \\(0.375\\) equals \\(\\frac{375}{1000}\\), a fraction of two integers."
      },
      {
        "text": "\\(\\sqrt{16}\\) is irrational because it is a square root.",
        "correct": false,
        "feedback": "Chose \"\\(\\sqrt{16}\\) is irrational because it is a square root.\" This is false. Counter-example: \\(\\sqrt{16} = 4\\), which is rational. A root is irrational only when the number inside is not a perfect square."
      },
      {
        "text": "Every decimal that never ends is irrational.",
        "correct": false,
        "feedback": "Chose \"Every decimal that never ends is irrational.\" This is false. Counter-example: \\(0.3333\\ldots\\) never ends, but it equals \\(\\frac{1}{3}\\), which is rational."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging statements about irrational numbers.",
    "forward": "In a later chapter you test claims about numbers with examples and counter-examples."
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "Write \\((\\sqrt{7})^{3}\\) in the form \\(a\\sqrt{b}\\) (\\(a\\), \\(b\\) integers, \\(b\\) as small as possible).",
    "options": [
      {
        "text": "\\(7\\sqrt{7}\\)",
        "correct": true,
        "feedback": "Correct. \\((\\sqrt{7})^{2} = 7\\), so \\((\\sqrt{7})^{3} = (\\sqrt{7})^{2} × \\sqrt{7} = 7^{1} × \\sqrt{7} = 7\\sqrt{7}\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\), stopping at \\((\\sqrt{7})^{2} = 7\\). There is still one more \\(\\sqrt{7}\\) to multiply in."
      },
      {
        "text": "\\(343\\)",
        "correct": false,
        "feedback": "Chose \\(343\\), working out \\(7^{3}\\) and dropping the root. \\((\\sqrt{7})^{3}\\) still contains a root when the power is odd."
      },
      {
        "text": "\\(49\\sqrt{7}\\)",
        "correct": false,
        "feedback": "Chose \\(49\\sqrt{7}\\), one pair of roots too many. \\((\\sqrt{7})^{2} = 7\\), so the answer is \\(7\\sqrt{7}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for combining index laws with surd forms.",
    "forward": "In a later chapter you simplify powers of roots in the quadratic formula."
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Simplify \\(8\\sqrt{5} + 2\\sqrt{5}\\).",
    "options": [
      {
        "text": "\\(16\\sqrt{5}\\)",
        "correct": false,
        "feedback": "Chose \\(16\\sqrt{5}\\), multiplying the numbers \\(8 × 2\\). Adding or subtracting like surds changes only the number in front: \\(8 + 2 = 10\\)."
      },
      {
        "text": "\\(10\\sqrt{10}\\)",
        "correct": false,
        "feedback": "Chose \\(10\\sqrt{10}\\), also adding the numbers under the roots \\((5 + 5)\\). The root part \\(\\sqrt{5}\\) stays the same; only the numbers in front combine."
      },
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\), treating \\(\\sqrt{5}\\) as \\(5\\). \\(\\sqrt{5}\\) is a surd, not the number \\(5\\); it stays as \\(\\sqrt{5}\\)."
      },
      {
        "text": "\\(10\\sqrt{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(8\\sqrt{5} + 2\\sqrt{5} = (8 + 2)\\sqrt{5} = 10\\sqrt{5}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for collecting like surds.",
    "forward": "In a later chapter you add and subtract surds in the answers to quadratic equations."
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "Only one of these statements is true. Which one?",
    "options": [
      {
        "text": "Every rational number is a whole number.",
        "correct": false,
        "feedback": "Chose \"Every rational number is a whole number.\" Counter-example: \\(\\frac{3}{4}\\) is rational but not a whole number, so the statement is false."
      },
      {
        "text": "Every whole number is an integer.",
        "correct": true,
        "feedback": "Correct. Every whole number is also an integer, because the sets are nested: every natural number is a whole number, every whole number is an integer, and every integer is a rational number."
      },
      {
        "text": "Every integer is a whole number.",
        "correct": false,
        "feedback": "Chose \"Every integer is a whole number.\" Counter-example: \\(−2\\) is an integer but not a whole number, so the statement is false."
      },
      {
        "text": "Every whole number is a natural number.",
        "correct": false,
        "feedback": "Chose \"Every whole number is a natural number.\" Counter-example: \\(0\\) is a whole number but not a natural number, so the statement is false."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging statements about the number sets.",
    "forward": "In a later chapter you test whether a statement about numbers holds for every value."
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Write \\((10^{2})^{4}\\) as a single power of \\(10\\).",
    "options": [
      {
        "text": "\\(10^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(10^{2}\\), subtracting the powers: \\(4 − 2 = 2\\). For a power of a power you multiply the powers."
      },
      {
        "text": "\\(10^{8}\\)",
        "correct": true,
        "feedback": "Correct. \\((10^{2})^{4} = 10^{2×4} = 10^{8}\\)."
      },
      {
        "text": "\\(10^{6}\\)",
        "correct": false,
        "feedback": "Chose \\(10^{6}\\), adding the powers: \\(2 + 4 = 6\\). Adding is for multiplying two powers; for a power of a power you multiply the powers."
      },
      {
        "text": "\\(10^{16}\\)",
        "correct": false,
        "feedback": "Chose \\(10^{16}\\), working out \\(2^{4} = 16\\) for the new power. The two powers are multiplied, \\(2 × 4\\), not raised to one another."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for raising a power to a power.",
    "forward": "In a later chapter the power-of-a-power law simplifies repeated growth factors."
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Simplify \\(\\sqrt{7} × \\sqrt{5}\\).",
    "options": [
      {
        "text": "\\(7\\sqrt{5}\\)",
        "correct": false,
        "feedback": "Chose \\(7\\sqrt{5}\\), treating \\(\\sqrt{7}\\) as \\(7\\). \\(\\sqrt{7}\\) is not \\(7\\); the two roots multiply as one root, \\(\\sqrt{35}\\)."
      },
      {
        "text": "\\(\\sqrt{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{12}\\), adding the numbers under the roots. When you multiply roots you multiply the numbers: \\(7 × 5 = 35\\)."
      },
      {
        "text": "\\(\\sqrt{35}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{7} × \\sqrt{5} = \\sqrt{7 × 5} = \\sqrt{35}\\)."
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\), multiplying \\(7 × 5\\) and forgetting the root. The product of the roots is the root of the product: \\(\\sqrt{35}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying surds.",
    "forward": "In a later chapter multiplying surds produces exact areas and lengths."
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "Write the recurring decimal \\(0.58666\\ldots\\) as a fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{44}{75}\\)",
        "correct": true,
        "feedback": "Correct. Let \\(x = 0.58666\\ldots\\). Then \\(100x = 58.666\\ldots\\) and \\(1000x = 586.666\\ldots\\). Subtracting, \\(900x = 528\\), so \\(x = \\frac{528}{900} = \\frac{44}{75}\\)."
      },
      {
        "text": "\\(\\frac{75}{44}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{75}{44}\\), which is the correct fraction upside down. The decimal is less than \\(1\\), so the top must be smaller than the bottom."
      },
      {
        "text": "\\(\\frac{293}{500}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{293}{500}\\), which is the decimal \\(0.586\\) written as a fraction. It treats the decimal as if it stopped, but it keeps going, so the value is not exact."
      },
      {
        "text": "\\(\\frac{586}{999}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{586}{999}\\), using one \\(9\\) in the bottom for every digit written. Use one \\(9\\) for each repeating digit only, then deal with the digits before the repeat separately."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a recurring decimal as a fraction.",
    "forward": "In a later chapter you give exact fractions instead of rounded decimals."
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "Between which two consecutive whole numbers does \\(3\\sqrt{5}\\) lie?",
    "options": [
      {
        "text": "\\(36\\) and \\(49\\)",
        "correct": false,
        "feedback": "Chose \\(36\\) and \\(49\\), which are the squares around \\(45\\). The question asks about the root, so give \\(6\\) and \\(7\\)."
      },
      {
        "text": "\\(7\\) and \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(7\\) and \\(8\\), one interval too high. \\(7^{2} = 49\\) is bigger than \\(45\\)."
      },
      {
        "text": "\\(5\\) and \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) and \\(6\\), one interval too low. \\(6^{2} = 36\\) is smaller than \\(45\\), so the value is above \\(6\\)."
      },
      {
        "text": "\\(6\\) and \\(7\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\sqrt{5} = \\sqrt{9 × 5} = \\sqrt{45}\\), and \\(36 &lt; 45 &lt; 49\\), so it lies between \\(6\\) and \\(7\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing a surd with nearby marks by squaring.",
    "forward": "In a later chapter you estimate lengths with surds in right-angled triangles."
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "Between which two consecutive whole numbers does \\(\\sqrt{102}\\) lie?",
    "options": [
      {
        "text": "\\(9\\) and \\(10\\)",
        "correct": false,
        "feedback": "Chose \\(9\\) and \\(10\\). \\(10^{2} = 100\\) is already smaller than \\(102\\), so \\(\\sqrt{102}\\) is bigger than \\(10\\) and cannot lie below it."
      },
      {
        "text": "\\(11\\) and \\(12\\)",
        "correct": false,
        "feedback": "Chose \\(11\\) and \\(12\\). \\(11^{2} = 121\\) is already bigger than \\(102\\), so \\(\\sqrt{102}\\) is smaller than \\(11\\) and cannot lie above it."
      },
      {
        "text": "\\(10\\) and \\(11\\)",
        "correct": true,
        "feedback": "Correct. \\(10^{2} = 100\\) and \\(11^{2} = 121\\), and \\(100 &lt; 102 &lt; 121\\), so \\(10 &lt; \\sqrt{102} &lt; 11\\)."
      },
      {
        "text": "\\(100\\) and \\(121\\)",
        "correct": false,
        "feedback": "Chose \\(100\\) and \\(121\\), which are the two perfect squares around \\(102\\). The question asks about \\(\\sqrt{102}\\), so give the square roots of those: \\(10\\) and \\(11\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which consecutive integers a square root lies between.",
    "forward": "In a later chapter you use the same estimate to check an answer for a length."
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "Which of these fractions is not a rational number?",
    "options": [
      {
        "text": "\\(\\frac{5}{1}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{1}\\). This is the whole number \\(5\\) written as a fraction, so it is rational."
      },
      {
        "text": "\\(\\frac{0}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{0}{5}\\). This is zero divided by \\(5\\), which equals \\(0\\), and \\(0 = \\frac{0}{1}\\) is rational. Only a bottom of \\(0\\) is not allowed."
      },
      {
        "text": "\\(\\frac{5}{0}\\)",
        "correct": true,
        "feedback": "Correct. The bottom of \\(\\frac{5}{0}\\) is \\(0\\), and dividing by \\(0\\) is not defined, so \\(\\frac{5}{0}\\) is not a number at all. In \\(\\frac{p}{q}\\) the bottom \\(q\\) must not be \\(0\\)."
      },
      {
        "text": "\\(−\\frac{5}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{5}{5}\\). This equals \\(−1\\), a fraction of two integers with a bottom that is not \\(0\\), so it is rational."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for explaining why a denominator must not be zero.",
    "forward": "In a later chapter the same zero-denominator check guards algebraic fractions."
  }
];

function buildDocs(phase, items) {
  return items.map((item) => ({ grade: GRADE, chapterSlug: CHAPTER_SLUG, chapterName: CHAPTER_NAME, level: LEVEL, phase, ...item }));
}

const allQuestions = [
  ...buildDocs('warmup', warmupItems),
  ...buildDocs('diagnostic', diagnosticItems),
  ...buildDocs('recheck', recheckItems)
];

const chapterDocs = [{
  grade: GRADE,
  gradeLabel: GRADE_LABEL,
  chapterSlug: CHAPTER_SLUG,
  chapterName: CHAPTER_NAME,
  level: LEVEL,
  title: "Real Numbers, Indices and Surds — Core Fluency",
  subtitle: "Grade 9 · Level 1 · Core Fluency",
  description: "Number sets and rational numbers, decimal expansions, irrational numbers and the real line, laws of indices, and surds — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It is a check on how secure your skills already are with: the number sets and rational numbers, decimal expansions, irrational numbers and the real line, the laws of indices, simplifying surds, and fractional powers mixed with surds. No calculator is needed. For each question, ask yourself first what kind of number or expression you are looking at, then work it out on paper before you choose. If a question feels awkward, that tells us exactly where to look next, so it is useful, not a failure.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
  timedSeconds: 0
}];

async function run() {
  await mongoose.connect(process.env.DATABASE);
  const filter = { grade: GRADE, chapterSlug: CHAPTER_SLUG, level: LEVEL };
  await MathChapter.deleteMany(filter);
  await MathQuestion.deleteMany(filter);
  await MathChapter.insertMany(chapterDocs);
  const inserted = await MathQuestion.insertMany(allQuestions);
  console.log(`Seeded ${CHAPTER_NAME} L${LEVEL}: ${inserted.length} questions (${warmupItems.length} warm-up, ${diagnosticItems.length} diagnostic, ${recheckItems.length} recheck)`);
  await mongoose.disconnect();
}

if (require.main === module) {
  run().catch(err => { console.error('Seed failed:', err); process.exit(1); });
}

module.exports = { chapterDocs, allQuestions };
