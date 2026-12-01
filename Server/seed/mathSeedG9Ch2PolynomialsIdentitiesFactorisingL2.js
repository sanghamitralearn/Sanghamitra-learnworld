// Polynomials, Identities and Factorising — Grade 9, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch02-polynomials-identities-factorising-level-2.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch2PolynomialsIdentitiesFactorisingL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-2-polynomials-identities-factorising";
const CHAPTER_NAME = "Polynomials, Identities and Factorising";
const LEVEL = 2;

const CLUSTER_NAMES = {
  "C1": "Polynomial basics and substitution",
  "C2": "Collecting and expanding",
  "C3": "Factorising I: common factors, grouping, squares",
  "C4": "Factorising quadratics",
  "C5": "Identities",
  "C6": "Remainder and factor theorems"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "Which expression below has degree \\(5\\)?",
    "options": [
      {
        "text": "\\(−4x^{5} − 4\\)",
        "correct": true,
        "feedback": "Correct. The degree is the highest power of \\(x\\). In this polynomial the highest power is \\(x^{5}\\)."
      },
      {
        "text": "\\(−4 − x^{4}\\)",
        "correct": false,
        "feedback": "Chose \\(−4 − x^{4}\\), but its highest power is \\(x^{4}\\), so its degree is \\(4\\), not \\(5\\)."
      },
      {
        "text": "\\(x^{6} + x^{3} + 6\\)",
        "correct": false,
        "feedback": "Chose \\(x^{6} + x^{3} + 6\\), but its highest power is \\(x^{6}\\), so its degree is \\(6\\), not \\(5\\)."
      },
      {
        "text": "\\(−3x^{2} − 4\\)",
        "correct": false,
        "feedback": "Chose \\(−3x^{2} − 4\\), but its highest power is \\(x^{2}\\), so its degree is \\(2\\), not \\(5\\)."
      }
    ],
    "retryHint": "Find the highest power of \\(x\\) in each option, wherever it is written. That power is the degree.",
    "backward": "Powers of a letter, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you name quadratics and cubics by their degree when you factorise and divide."
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Factorise \\(x^{2} − 12x + 32\\).",
    "options": [
      {
        "text": "\\((x − 32)(x − 1)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 32)(x − 1)\\), using \\(−32\\) and \\(−1\\), which multiply to \\(32\\) but add to \\(−33\\), not \\(−12\\)."
      },
      {
        "text": "\\((x − 8)(x − 4)\\)",
        "correct": true,
        "feedback": "Correct. Find two numbers that multiply to \\(32\\) and add to \\(−12\\): \\(−8\\) and \\(−4\\). So \\(x^{2} − 12x + 32 = (x − 8)(x − 4)\\)."
      },
      {
        "text": "\\((x + 8)(x − 4)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 8)(x − 4)\\), changing the sign of one number. Expanding gives \\(x^{2} + 4x − 32\\), not the original."
      },
      {
        "text": "\\((x + 4)(x + 8)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 4)(x + 8)\\), the signs the wrong way round. Expanding gives \\(x^{2} + 12x + 32\\), not the original."
      }
    ],
    "retryHint": "The last term is positive and the middle term is negative, so both numbers are negative. List the factor pairs of the last term and test their sum.",
    "backward": "Adding negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you meet the same sign pattern in quadratics with a number in front of \\(x^{2}\\)."
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Expand \\(−2x(−5x^{2} − 3x + 3)\\).",
    "options": [
      {
        "text": "\\(10x^{3} − 3x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(10x^{3} − 3x + 3\\), by multiplying the first term only and leaving the others as they were. Every term inside the bracket is multiplied."
      },
      {
        "text": "\\(10x^{2} + 6x − 6\\)",
        "correct": false,
        "feedback": "Chose \\(10x^{2} + 6x − 6\\), by writing the new powers as the product of the old ones. When you multiply by \\(x\\) you add \\(1\\) to each power."
      },
      {
        "text": "\\(10x^{3} + 6x^{2} − 6x\\)",
        "correct": true,
        "feedback": "Correct. Multiply every term in the bracket by \\(−2x\\): \\(−2x × (−5x^{2}) = 10x^{3}\\); \\(−2x × (−3x) = 6x^{2}\\); \\(−2x × (3) = −6x\\). The result is \\(10x^{3} + 6x^{2} − 6x\\)."
      },
      {
        "text": "\\(10x^{3} + 6x^{2} + 3\\)",
        "correct": false,
        "feedback": "Chose \\(10x^{3} + 6x^{2} + 3\\), by forgetting to multiply the last term. Every term inside the bracket is multiplied, including the last."
      }
    ],
    "retryHint": "Multiply every term in the bracket by the term outside, one at a time. A negative times a negative is positive.",
    "backward": "Multiplying by a negative term, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch3) you take out a negative common factor when you simplify algebraic fractions."
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Expand \\((4x − 5)^{2}\\).",
    "options": [
      {
        "text": "\\(16x^{2} − 40x + 25\\)",
        "correct": true,
        "feedback": "Correct. Using \\((a − b)^{2} = a^{2} − 2ab + b^{2}\\) with \\(a = 4x\\) and \\(b = 5\\) gives \\(16x^{2} − 40x + 25\\)."
      },
      {
        "text": "\\(4x^{2} − 40x + 25\\)",
        "correct": false,
        "feedback": "Chose \\(4x^{2} − 40x + 25\\), not squaring the \\(4\\) in the first term. \\((4x)^{2} = 16x^{2}\\)."
      },
      {
        "text": "\\(16x^{2} + 40x + 25\\)",
        "correct": false,
        "feedback": "Chose \\(16x^{2} + 40x + 25\\), getting the sign of the middle term wrong. It has the same sign as the term \\(−5\\) in the bracket."
      },
      {
        "text": "\\(16x^{2} − 20x + 25\\)",
        "correct": false,
        "feedback": "Chose \\(16x^{2} − 20x + 25\\), using \\(−20x\\) for the middle term. The middle term is twice the product, \\(−40x\\)."
      }
    ],
    "retryHint": "Square the whole first term, including its number. Then find twice the product of the two terms, and square the last term.",
    "backward": "Squaring a product such as \\(4x\\), from the laws of indices (Ch1).",
    "forward": "Later in this chapter you factorise perfect squares that have a number in front of \\(x^{2}\\)."
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise completely \\(5x^{3} − 15x^{2}\\).",
    "options": [
      {
        "text": "\\(5x^{2}(x + 3)\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{2}(x + 3)\\), getting a sign wrong inside the bracket. Expanding gives \\(5x^{3} + 15x^{2}\\), not the original."
      },
      {
        "text": "\\(5x^{2}(x − 3)\\)",
        "correct": true,
        "feedback": "Correct. The highest common factor is \\(5x^{2}\\). Dividing each term by \\(5x^{2}\\) leaves \\(x − 3\\), so \\(5x^{3} − 15x^{2} = 5x^{2}(x − 3)\\)."
      },
      {
        "text": "\\(5x^{2}(x − 15)\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{2}(x − 15)\\), dividing the last term by \\(x^{2}\\) but not by \\(5\\). Every term must be divided by the whole common factor \\(5x^{2}\\)."
      },
      {
        "text": "\\(x^{2}(5x − 15)\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2}(5x − 15)\\), taking out only \\(x^{2}\\). The bracket still has the common factor \\(5\\), so it is not fully factorised."
      }
    ],
    "retryHint": "Find the largest number and the highest power of \\(x\\) that divide both terms. Take them out, then expand to check.",
    "backward": "Taking out a common factor, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you take out common factors before you use other methods."
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "What is the leading coefficient of \\(−3 + x^{4} + 6x^{2}\\)?",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": true,
        "feedback": "Correct. The highest power is \\(x^{4}\\), in the term \\(x^{4}\\), so the leading coefficient is \\(1\\), even though that term is not written first."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), which is the highest power, not the number in front of it. The leading coefficient is the number multiplying \\(x^{4}\\)."
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\), which is the coefficient of the first term written. The leading term is the one with the highest power, wherever it is written."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), which is the coefficient of the last term written. The leading term is the one with the highest power."
      }
    ],
    "retryHint": "The leading term has the highest power of \\(x\\), wherever it is written. Its coefficient is the number in front of it.",
    "backward": "Writing a polynomial in order of powers, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch9) you use the leading term to describe the shape of the graph of a polynomial."
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Which two numbers multiply to \\(−54\\) and add to \\(−3\\)?",
    "options": [
      {
        "text": "\\(5\\) and \\(−8\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) and \\(−8\\), which add to \\(−3\\) but multiply to \\(−40\\), not \\(−54\\)."
      },
      {
        "text": "\\(6\\) and \\(−9\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × (−9) = −54\\) and \\(6 + (−9) = −3\\), so the pair is \\(6\\) and \\(−9\\)."
      },
      {
        "text": "\\(−6\\) and \\(−9\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\) and \\(−9\\), which multiply to \\(54\\) and add to \\(−15\\). Neither matches."
      },
      {
        "text": "\\(9\\) and \\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(9\\) and \\(−6\\), which multiply to \\(−54\\) but add to \\(3\\), not \\(−3\\). The signs are the wrong way round."
      }
    ],
    "retryHint": "Rule out pairs by their product first. Then add the pairs that are left and look for the sum you need.",
    "backward": "Calculating with negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use this pair to split the middle term of harder quadratics."
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Expand and simplify \\((3x − 8)(3x + 8)\\).",
    "options": [
      {
        "text": "\\(9x^{2} − 48x + 64\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} − 48x + 64\\), treating it as a square. There are two different brackets, so the middle terms cancel."
      },
      {
        "text": "\\(9x^{2} − 8\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} − 8\\), not squaring the second term. \\(8^{2} = 64\\)."
      },
      {
        "text": "\\(9x^{2} + 64\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} + 64\\), adding the squares. The last term is \\(−8 × 8\\), which is negative: \\(−64\\)."
      },
      {
        "text": "\\(9x^{2} − 64\\)",
        "correct": true,
        "feedback": "Correct. Using \\((a − b)(a + b) = a^{2} − b^{2}\\) with \\(a = 3x\\) and \\(b = 8\\) gives \\(9x^{2} − 64\\). The middle terms cancel."
      }
    ],
    "retryHint": "The two brackets differ only in the sign between the terms. Square each term and put a minus between the squares.",
    "backward": "Squaring terms with a number in front, from the laws of indices (Ch1).",
    "forward": "Later in this chapter you reverse this pattern to factorise a difference of two squares with a number in front."
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "Find the value of \\(2x^{3} − 2x + 2\\) when \\(x = −2\\).",
    "options": [
      {
        "text": "\\(−10\\)",
        "correct": true,
        "feedback": "Correct. Substitute \\(x = −2\\) into every term: \\(2(−2)^{3} − 2(−2) + 2 = −10\\)."
      },
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\), by reading each power as a multiplication by its index, so \\((−2)^{3}\\) became \\(3 × (−2) = −6\\), and the lower powers changed in the same way. A power means repeated multiplication: \\((−2)^{3} = −8\\)."
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\), by ignoring the minus sign and substituting \\(2\\) instead of \\(−2\\). Substitute exactly the value given, keeping its sign."
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\), by reading \\((−2)^{3}\\) as \\(8\\). A negative number to an odd power stays negative: \\((−2)^{3} = −8\\)."
      }
    ],
    "backward": "Powers of negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you find remainders by putting negative numbers into cubics."
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Factorise \\(2x^{2} + 13x + 20\\) completely.",
    "options": [
      {
        "text": "\\((2x + 4)(x + 5)\\)",
        "correct": false,
        "feedback": "Chose \\((2x + 4)(x + 5)\\), putting the numbers \\(5\\) and \\(4\\) in the wrong brackets. Expanding gives \\(2x^{2} + 14x + 20\\), not the original."
      },
      {
        "text": "\\((2x − 5)(x − 4)\\)",
        "correct": false,
        "feedback": "Chose \\((2x − 5)(x − 4)\\), the signs the wrong way round. Expanding gives \\(2x^{2} − 13x + 20\\), not the original."
      },
      {
        "text": "\\((2x + 5)(x + 4)\\)",
        "correct": true,
        "feedback": "Correct. Look for two numbers that multiply to \\(2 × 20 = 40\\) and add to \\(13\\): \\(8\\) and \\(5\\). Splitting the middle term and grouping gives \\(2x^{2} + 13x + 20 = (2x + 5)(x + 4)\\). Check by expanding."
      },
      {
        "text": "\\((2x + 5)(x − 4)\\)",
        "correct": false,
        "feedback": "Chose \\((2x + 5)(x − 4)\\), changing the sign of one number. Expanding gives \\(2x^{2} − 3x − 20\\), not the original."
      }
    ],
    "backward": "Factor pairs of larger numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you solve quadratic equations by factorising them like this."
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Multiply out and simplify \\((2x + 1)(3x − 5)\\).",
    "options": [
      {
        "text": "\\(6x^{2} + 13x − 5\\)",
        "correct": false,
        "feedback": "Chose \\(6x^{2} + 13x − 5\\), by ignoring the minus signs when adding the cross products. Keep the signs: \\(−10x\\) and \\(3x\\)."
      },
      {
        "text": "\\(6x^{2} − 7x − 5\\)",
        "correct": true,
        "feedback": "Correct. Multiply each term in the first bracket by each term in the second: \\(6x^{2} − 10x + 3x − 5\\). Collecting the \\(x\\) terms gives \\(6x^{2} − 7x − 5\\)."
      },
      {
        "text": "\\(6x^{2} − 7x + 5\\)",
        "correct": false,
        "feedback": "Chose \\(6x^{2} − 7x + 5\\), by writing the last term as \\(5\\). Multiplying the last terms gives \\(1 × (−5) = −5\\)."
      },
      {
        "text": "\\(5x^{2} − 7x − 5\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{2} − 7x − 5\\), by adding \\(2\\) and \\(3\\) for the \\(x^{2}\\) term. Multiply them: \\(2 × 3 = 6\\)."
      }
    ],
    "backward": "Multiplying brackets with a number in front of \\(x\\), from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you factorise quadratics with a number in front of \\(x^{2}\\), which is this expansion run backwards."
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Expand \\((x + 1)^{3}\\).",
    "options": [
      {
        "text": "\\(x^{3} + 3x^{2} + 3x + 1\\)",
        "correct": true,
        "feedback": "Correct. Using \\((a + b)^{3} = a^{3} + 3a^{2}b + 3ab^{2} + b^{3}\\) with \\(a = x\\) and \\(b = 1\\) gives \\(x^{3} + 3x^{2} + 3x + 1\\)."
      },
      {
        "text": "\\(x^{3} + 2x^{2} + 2x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} + 2x^{2} + 2x + 1\\), using \\(2\\) as the coefficient of both middle terms. They are \\(3a^{2}b\\) and \\(3ab^{2}\\)."
      },
      {
        "text": "\\(x^{3} + 1\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} + 1\\), cubing each term and leaving out the middle terms. \\((x + 1)^{3}\\) has two more terms."
      },
      {
        "text": "\\(x^{3} + 3x^{2} − 3x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} + 3x^{2} − 3x + 1\\), getting the sign of the third term wrong. When the bracket has a plus sign, every term of the expansion is added."
      }
    ],
    "backward": "Expanding two brackets and then a third, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use the cube identities in problems about numbers such as \\(a^{3} + b^{3}\\)."
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise \\(25x^{2} − 36\\).",
    "options": [
      {
        "text": "\\((5x − 6)(5x + 6)\\)",
        "correct": true,
        "feedback": "Correct. \\(25x^{2} − 36 = (5x)^{2} − 6^{2}\\), a difference of two squares, so it equals \\((5x − 6)(5x + 6)\\)."
      },
      {
        "text": "\\((25x − 6)(25x + 6)\\)",
        "correct": false,
        "feedback": "Chose \\((25x − 6)(25x + 6)\\), using \\(25x\\) instead of its square root \\(5x\\). Expanding gives \\(625x^{2} − 36\\), not the original."
      },
      {
        "text": "\\((5x + 6)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((5x + 6)^{2}\\), treating it as a perfect square. Expanding gives \\(25x^{2} + 60x + 36\\), which has a middle term the original does not have."
      },
      {
        "text": "\\((5x − 6)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((5x − 6)^{2}\\), treating it as a perfect square. Expanding gives \\(25x^{2} − 60x + 36\\), which has a middle term the original does not have."
      }
    ],
    "backward": "Square numbers and their square roots, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you factorise a difference of two squares that has a common factor as well."
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "Find the remainder when \\(f(x) = 3x^{3} + 14x^{2} + 5x − 11\\) is divided by \\((3x + 2)\\).",
    "options": [
      {
        "text": "\\(79\\)",
        "correct": false,
        "feedback": "Chose \\(79\\), by substituting \\(x = 2\\). The divisor \\((3x + 2)\\) is zero when \\(x = −\\frac{2}{3}\\)."
      },
      {
        "text": "\\(−11\\)",
        "correct": false,
        "feedback": "Chose \\(−11\\), by giving the constant term, which is the value at \\(x = 0\\). Substitute the number that makes the divisor zero."
      },
      {
        "text": "\\(−9\\)",
        "correct": true,
        "feedback": "Correct. The divisor \\((3x + 2)\\) is zero when \\(x = −\\frac{2}{3}\\). By the remainder theorem the remainder is \\(f(−\\frac{2}{3}) = −9\\)."
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\), by substituting \\(x = −2\\). The divisor \\((3x + 2)\\) is zero when \\(x = −\\frac{2}{3}\\), not when \\(x = −2\\)."
      }
    ],
    "backward": "Solving a simple equation for \\(x\\), from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter you use a zero remainder to prove that a bracket with a number in front of \\(x\\) is a factor."
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "Which option is not a polynomial?",
    "options": [
      {
        "text": "\\(−5x^{4} − 5x^{2} − 6x\\)",
        "correct": false,
        "feedback": "Chose \\(−5x^{4} − 5x^{2} − 6x\\), but it is a polynomial. Its powers of \\(x\\) are \\(4\\), \\(2\\), \\(1\\), all whole numbers, and \\(x\\) is in no denominator. Look for the option that breaks that rule."
      },
      {
        "text": "\\(3x^{3} − 2x^{2} + x\\)",
        "correct": false,
        "feedback": "Chose \\(3x^{3} − 2x^{2} + x\\), but it is a polynomial. Its powers of \\(x\\) are \\(3\\), \\(2\\), \\(1\\), all whole numbers, and \\(x\\) is in no denominator. Look for the option that breaks that rule."
      },
      {
        "text": "\\(6x^{2} − 4x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(6x^{2} − 4x − 2\\), but it is a polynomial. Its powers of \\(x\\) are \\(2\\), \\(1\\), \\(0\\), all whole numbers, and \\(x\\) is in no denominator. Look for the option that breaks that rule."
      },
      {
        "text": "\\(x^{3} − \\frac{2}{x^{2}}\\)",
        "correct": true,
        "feedback": "Correct. A polynomial only has whole-number powers of \\(x\\), none below zero. Here it has \\(x\\) in a denominator, so this is not a polynomial."
      }
    ],
    "backward": "Whole-number powers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you find the zeroes and remainders of polynomials like these."
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "Factorise \\(x^{2} − 4xy − 12y^{2}\\).",
    "options": [
      {
        "text": "\\((x + 6y)(x + 2y)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 6y)(x + 2y)\\), changing the sign of one number. Expanding gives \\(x^{2} + 8xy + 12y^{2}\\), not the original."
      },
      {
        "text": "\\((x − 2y)(x + 6y)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 2y)(x + 6y)\\), the signs the wrong way round. Expanding gives \\(x^{2} + 4xy − 12y^{2}\\), not the original."
      },
      {
        "text": "\\((x − 5y)(x + y)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 5y)(x + y)\\), using \\(−5\\) and \\(1\\), which add to \\(−4\\) but multiply to \\(−5\\), not \\(−12\\)."
      },
      {
        "text": "\\((x − 6y)(x + 2y)\\)",
        "correct": true,
        "feedback": "Correct. Find two numbers that multiply to \\(−12\\) and add to \\(−4\\): \\(−6\\) and \\(2\\). So \\(x^{2} − 4xy − 12y^{2} = (x − 6y)(x + 2y)\\)."
      }
    ],
    "backward": "Expanding two brackets with two letters, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you use factorising like this to simplify algebraic fractions."
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Expand and simplify \\((−2x^{2} − 4x − 2)(x − 1)\\).",
    "options": [
      {
        "text": "\\(−2x^{3} − 4x^{2} − 2x\\)",
        "correct": false,
        "feedback": "Chose \\(−2x^{3} − 4x^{2} − 2x\\), by multiplying only by the first term of \\((x − 1)\\) and leaving out \\(−1\\). Both terms of the second bracket are used."
      },
      {
        "text": "\\(−x^{3} − 2x^{2} + 2x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(−x^{3} − 2x^{2} + 2x + 2\\), by adding the coefficients \\(−2\\) and \\(1\\) for the \\(x^{3}\\) term. Multiply them: \\(−2\\)."
      },
      {
        "text": "\\(−2x^{3} − 2x^{2} + 2x + 2\\)",
        "correct": true,
        "feedback": "Correct. Multiply each of the three terms in the first bracket by each term in the second: \\(−2x^{3} − 4x^{2} − 2x + 2x^{2} + 4x + 2\\). Collecting like terms gives \\(−2x^{3} − 2x^{2} + 2x + 2\\)."
      },
      {
        "text": "\\(−2x^{3} − 2x^{2} − 6x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(−2x^{3} − 2x^{2} − 6x + 2\\), by a sign slip in the product \\(−1 × −4x\\). Check the sign of each of the six products."
      }
    ],
    "backward": "Multiplying a longer bracket, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you divide cubics by linear factors, which undoes a product like this."
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Use \\(a^{2} − b^{2} = (a − b)(a + b)\\) to work out \\(43^{2} − 7^{2}\\) without a calculator.",
    "options": [
      {
        "text": "\\(180\\)",
        "correct": false,
        "feedback": "Chose \\(180\\), by working out \\(36 × 5\\) instead of \\(36 × 50\\): \\(43 + 7 = 50\\), not \\(5\\)."
      },
      {
        "text": "\\(1800\\)",
        "correct": true,
        "feedback": "Correct. \\(43^{2} − 7^{2} = (43 − 7)(43 + 7) = 36 × 50 = 1800\\)."
      },
      {
        "text": "\\(1842\\)",
        "correct": false,
        "feedback": "Chose \\(1842\\), by not squaring \\(7\\). Both numbers are squared before subtracting."
      },
      {
        "text": "\\(1296\\)",
        "correct": false,
        "feedback": "Chose \\(1296\\), by squaring the difference. \\(43^{2} − 7^{2} = (43 − 7)(43 + 7)\\), not \\((43 − 7)^{2}\\)."
      }
    ],
    "backward": "Factors and products of whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you factorise a difference of squares with letters in the same way."
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise completely \\(x^{3} − 4x^{2} + 3x − 12\\).",
    "options": [
      {
        "text": "\\((x + 4)(x^{2} + 3)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 4)(x^{2} + 3)\\), getting the sign of \\(−4\\) wrong in the common bracket. Expanding gives \\(x^{3} + 4x^{2} + 3x + 12\\), not the original."
      },
      {
        "text": "\\((x^{2} − 4)(x + 3)\\)",
        "correct": false,
        "feedback": "Chose \\((x^{2} − 4)(x + 3)\\), swapping the two numbers \\(−4\\) and \\(3\\). Expanding gives \\(x^{3} + 3x^{2} − 4x − 12\\), not the original."
      },
      {
        "text": "\\((x − 4)(x^{2} + 3)\\)",
        "correct": true,
        "feedback": "Correct. Group in pairs: \\(x^{2}(x − 4) + 3(x − 4)\\). The bracket \\((x − 4)\\) is common, so \\(x^{3} − 4x^{2} + 3x − 12 = (x − 4)(x^{2} + 3)\\)."
      },
      {
        "text": "\\((x − 4)(x^{2} − 3)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 4)(x^{2} − 3)\\), getting the sign of \\(3\\) wrong when taking out the second common factor. Expanding gives \\(x^{3} − 4x^{2} − 3x + 12\\), not the original."
      }
    ],
    "backward": "Common factors of pairs of terms, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use grouping again when you factorise quadratics with a number in front of \\(x^{2}\\)."
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "Divide \\(x^{3} + 2x^{2} − 5x − 10\\) by \\((x + 2)\\). What is the quotient?",
    "options": [
      {
        "text": "\\(x^{2} − 3\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 3\\), by a slip in the second subtraction of the long division, which gives the wrong \\(x\\) term to divide and so the wrong constant term. Multiplying back: \\((x + 2) × (x^{2} − 3) = x^{3} + 2x^{2} − 3x − 6\\), not \\(x^{3} + 2x^{2} − 5x − 10\\)."
      },
      {
        "text": "\\(x^{2} + 4x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 4x + 3\\), by dividing by \\((x − 2)\\) instead of \\((x + 2)\\). Check by multiplying back: \\((x + 2) × (x^{2} + 4x + 3)\\) does not give \\(x^{3} + 2x^{2} − 5x − 10\\)."
      },
      {
        "text": "\\(x^{2} − 5\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{3} + 2x^{2} − 5x − 10 = (x + 2)(x^{2} − 5)\\), so the quotient is \\(x^{2} − 5\\). Check: expanding \\((x + 2)(x^{2} − 5)\\) gives \\(x^{3} + 2x^{2} − 5x − 10\\)."
      },
      {
        "text": "\\(x^{2} + 5\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 5\\), by changing the sign of the constant term in the quotient. Multiplying back: \\((x + 2) × (x^{2} + 5) = x^{3} + 2x^{2} + 5x + 10\\), not \\(x^{3} + 2x^{2} − 5x − 10\\)."
      }
    ],
    "backward": "Long division of numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use division to factorise a cubic once one factor is known."
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "Which of these values is a zero of \\(p(x) = x^{2} − 4\\)?",
    "options": [
      {
        "text": "\\(−2\\)",
        "correct": true,
        "feedback": "Correct. A zero is a value of \\(x\\) that makes \\(p(x)\\) equal to \\(0\\). Substituting \\(x = −2\\) gives \\(p(−2) = 0\\), so it is a zero."
      },
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\), which is the constant term. \\(p(−4) = 12\\), not \\(0\\)."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), which is the constant term with its sign changed. \\(p(4) = 12\\), not \\(0\\)."
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\), which is the coefficient of \\(x\\). \\(p(0) = −4\\), not \\(0\\)."
      }
    ],
    "backward": "Substituting into expressions, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter a zero of a polynomial gives you a factor, and a factor gives you a zero."
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "\\(x^{2} + 5x + k = (x − 3)(x + 8)\\). Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(−19\\)",
        "correct": false,
        "feedback": "Chose \\(−19\\), by adding the sum to the product. The last term is the product only."
      },
      {
        "text": "\\(−24\\)",
        "correct": true,
        "feedback": "Correct. Expanding gives \\(x^{2} + (−3 + 8)x + (−3) × 8\\). The constant term is \\(−3 × 8 = −24\\), so \\(k = −24\\)."
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\), by ignoring the signs. A positive times a negative is negative; two of the same sign give a positive."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\), by adding \\(−3\\) and \\(8\\). The last term comes from multiplying the numbers."
      }
    ],
    "backward": "Multiplying numbers with signs, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you use the same comparison of the number term to find unknown constants."
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Simplify \\((4x^{2} − 5x + 5) + (3x^{2} − 2x − 1) − (3x^{2} + x + 3)\\).",
    "options": [
      {
        "text": "\\(4x^{2} − 8x + 7\\)",
        "correct": false,
        "feedback": "Chose \\(4x^{2} − 8x + 7\\), by changing the signs of the first two terms of the third bracket but not its constant. All three terms change."
      },
      {
        "text": "\\(−2x^{2} − 4x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(−2x^{2} − 4x + 3\\), by applying the minus sign to the second bracket as well. Only the third bracket has a minus in front."
      },
      {
        "text": "\\(10x^{2} − 6x + 7\\)",
        "correct": false,
        "feedback": "Chose \\(10x^{2} − 6x + 7\\), by leaving the sign of the third bracket unchanged. The minus in front of it changes every term inside."
      },
      {
        "text": "\\(4x^{2} − 8x + 1\\)",
        "correct": true,
        "feedback": "Correct. Remove the brackets, changing every sign in the third one, then collect like terms. The \\(x^{2}\\) terms give \\(4 + 3 − 3 = 4\\), the \\(x\\) terms give \\(−8\\) and the constants give \\(1\\)."
      }
    ],
    "backward": "Collecting like terms across three brackets, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch3) you collect like terms in the same way when you add algebraic fractions."
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "\\(x^{2} + kx + 121\\) is a perfect square and \\(k\\) is positive. Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(22\\)",
        "correct": true,
        "feedback": "Correct. A perfect square has the form \\((x + 11)^{2} = x^{2} + 22x + 121\\). So \\(k = 2 × 11 = 22\\)."
      },
      {
        "text": "\\(242\\)",
        "correct": false,
        "feedback": "Chose \\(242\\), by doubling the last term. The middle term is twice the square root, not twice the last term."
      },
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\), by doubling twice. The middle term is \\(2 × 11 = 22\\) only."
      },
      {
        "text": "\\(121\\)",
        "correct": false,
        "feedback": "Chose \\(121\\), by using the last term. The middle term is twice the square root of the last term."
      }
    ],
    "backward": "Square roots and doubling, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you complete the square, which builds a perfect square on purpose."
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise \\(9x^{2} + 30x + 25\\).",
    "options": [
      {
        "text": "\\((9x + 5)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((9x + 5)^{2}\\), using \\(9x\\) instead of \\(3x\\), the square root of \\(9x^{2}\\). Expanding gives \\(81x^{2} + 90x + 25\\), not the original."
      },
      {
        "text": "\\((3x + 5)(3x − 5)\\)",
        "correct": false,
        "feedback": "Chose \\((3x + 5)(3x − 5)\\), using the difference-of-squares pattern. Expanding gives \\(9x^{2} − 25\\), which has no middle term."
      },
      {
        "text": "\\((3x + 5)^{2}\\)",
        "correct": true,
        "feedback": "Correct. The first and last terms are squares: \\(9x^{2} = (3x)^{2}\\) and \\(25 = 5^{2}\\), and the middle term \\(30x\\) is twice \\(3x × 5\\). So \\(9x^{2} + 30x + 25 = (3x + 5)^{2}\\)."
      },
      {
        "text": "\\((3x − 5)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((3x − 5)^{2}\\), getting the sign wrong. Expanding gives \\(9x^{2} − 30x + 25\\), not the original."
      }
    ],
    "backward": "Square roots of numbers and twice a product, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you factorise other quadratics with a number in front of \\(x^{2}\\)."
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "Exactly one of these brackets is a factor of \\(3x^{3} + 17x^{2} + 25x + 10\\). Which one?",
    "options": [
      {
        "text": "\\(x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(x − 2\\), but substituting the value that makes \\((x − 2)\\) zero gives \\(152\\), which is not \\(0\\), so \\((x − 2)\\) is not a factor."
      },
      {
        "text": "\\(3x + 2\\)",
        "correct": true,
        "feedback": "Correct. The bracket \\((3x + 2)\\) is zero when \\(x = −\\frac{2}{3}\\). Substituting gives \\(0\\), so by the factor theorem \\((3x + 2)\\) is a factor."
      },
      {
        "text": "\\(x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(x + 2\\), but substituting the value that makes \\((x + 2)\\) zero gives \\(4\\), which is not \\(0\\), so \\((x + 2)\\) is not a factor."
      },
      {
        "text": "\\(3x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(3x − 2\\), but substituting the value that makes \\((3x − 2)\\) zero, \\(x = \\frac{2}{3}\\), gives \\(\\frac{316}{9}\\), which is not \\(0\\), so \\((3x − 2)\\) is not a factor."
      }
    ],
    "backward": "Finding the value that makes a bracket zero (earlier in this chapter).",
    "forward": "Later in this chapter you factorise cubics whose first term has a number in front."
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "A rectangle has length \\((x + 4)\\) cm and width \\((x − 3)\\) cm. Find its perimeter when \\(x = 9\\).",
    "options": [
      {
        "text": "\\(32\\) cm",
        "correct": false,
        "feedback": "Chose \\(32\\) cm, by doubling the length but not the width: \\(2 × 13 + 6\\). Both pairs of sides count."
      },
      {
        "text": "\\(78\\) cm",
        "correct": false,
        "feedback": "Chose \\(78\\) cm, by multiplying \\(13 × 6\\), which is the area. The perimeter adds the four sides."
      },
      {
        "text": "\\(44\\) cm",
        "correct": false,
        "feedback": "Chose \\(44\\) cm, by using \\(x = 9\\) as the width instead of \\(6\\). The width is \\((x − 3)\\), which is \\(6\\)."
      },
      {
        "text": "\\(38\\) cm",
        "correct": true,
        "feedback": "Correct. Length = \\(9 + 4 = 13\\) cm and width = \\(9 − 3 = 6\\) cm. Perimeter = \\(2 × (13 + 6) = 38\\) cm."
      }
    ],
    "backward": "Writing a perimeter as an algebraic expression, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch16) you write the perimeters and areas of shapes as expressions."
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "A learner factorises \\(x^{2} − 7x + 10\\) and checks the answer by expanding. Step 1: \\(x^{2} − 7x + 10 = (x − 5)(x − 2)\\); Step 2: \\((x − 5)(x − 2) = x^{2} − 2x − 5x + 10\\); Step 3: \\(x^{2} − 2x − 5x + 10 = x^{2} − 7x + 10\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is correct: step 1 writes the factorised form; step 2 multiplies out the two brackets correctly; step 3 collects the like terms correctly."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it multiplies out the two brackets correctly. Every line follows from the one before it."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it collects the like terms correctly. Every line follows from the one before it."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it writes the factorised form. Every line follows from the one before it."
      }
    ],
    "backward": "Checking a factorisation by expanding, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch3) you factorise first and then cancel when you simplify algebraic fractions."
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "A learner expands \\((x − 6)(x − 5)\\) like this. Step 1: \\((x − 6)(x − 5) = x(x − 5) − 6(x + 5)\\); Step 2: \\(x(x − 5) − 6(x + 5) = x^{2} − 5x − 6x − 30\\); Step 3: \\(x^{2} − 5x − 6x − 30 = x^{2} − 11x − 30\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: the bracket after \\(−6\\) should be \\((x − 5)\\), the same as in the first part, but its sign was changed to \\((x + 5)\\)."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it collects the like terms correctly. The first line that does not follow is Step 1."
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Step 1 is where the working goes wrong: the bracket after \\(−6\\) should be \\((x − 5)\\), the same as in the first part, but its sign was changed to \\((x + 5)\\). This is the first line that does not follow from the line before it."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it multiplies out each part correctly. The first line that does not follow is Step 1."
      }
    ],
    "backward": "Expanding two brackets term by term, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you check factorisations by expanding in the same careful steps."
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Expand \\((3x + y)^{2}\\).",
    "options": [
      {
        "text": "\\(9x^{2} + 6xy + y^{2}\\)",
        "correct": true,
        "feedback": "Correct. Using \\((a + b)^{2} = a^{2} + 2ab + b^{2}\\) with \\(a = 3x\\) and \\(b = y\\) gives \\(9x^{2} + 6xy + y^{2}\\)."
      },
      {
        "text": "\\(9x^{2} − 6xy + y^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} − 6xy + y^{2}\\), getting the sign of the middle term wrong. It has the same sign as the term \\(y\\) in the bracket."
      },
      {
        "text": "\\(9x^{2} + 3xy + y^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} + 3xy + y^{2}\\), using \\(3xy\\) for the middle term. The middle term is twice the product, \\(6xy\\)."
      },
      {
        "text": "\\(9x^{2} + y^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} + y^{2}\\), squaring each term and leaving out the middle term. \\((3x + y)^{2}\\) means \\((3x + y)(3x + y)\\), so there is a middle term \\(6xy\\)."
      }
    ],
    "backward": "Squaring a bracket with two letters, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you expand squares of two-letter brackets when you work with the identities."
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "A learner factorises \\(−9x^{2} + 15x\\) and checks the answer by expanding. Step 1: \\(−9x^{2} + 15x = 3(−3x^{2} + 5x)\\); Step 2: \\(3(−3x^{2} + 5x) = 3x(−3x + 5)\\); Step 3: \\(3x(−3x + 5) = −9x^{2} + 5x\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it takes out the common number correctly. The first line that does not follow is Step 3."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it takes the common \\(x\\) out of the bracket correctly. The first line that does not follow is Step 3."
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: multiplying \\(3x\\) by \\(5\\) gives \\(15x\\), but the last term was written as \\(5x\\)."
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. Step 3 is where the working goes wrong: multiplying \\(3x\\) by \\(5\\) gives \\(15x\\), but the last term was written as \\(5x\\). This is the first line that does not follow from the line before it."
      }
    ],
    "backward": "Taking out a common factor and checking by expanding, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch3) you factorise first and then cancel when you simplify algebraic fractions."
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "\\((x − 2)\\) is a factor of \\(x^{3} + 4x^{2} + kx − 12\\). Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\), by substituting \\(x = −2\\). The factor \\((x − 2)\\) is zero when \\(x = 2\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), by solving \\(2k + 12 = 0\\) with a sign slip, so \\(k = 6\\). Move the number term to the other side and change its sign before dividing."
      },
      {
        "text": "\\(−6\\)",
        "correct": true,
        "feedback": "Correct. Since \\((x − 2)\\) is a factor, \\(f(2) = 0\\). Substituting \\(x = 2\\) gives \\(2k + 12 = 0\\), so \\(k = −6\\)."
      },
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\), by leaving out the number term \\(−12\\), so the equation became \\(2k + 24 = 0\\). The whole polynomial must equal zero."
      }
    ],
    "backward": "Substituting into a polynomial and solving for a letter (earlier in this chapter).",
    "forward": "In a later chapter (Ch6) you solve a pair of simultaneous equations to find two unknown coefficients."
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "Which of these values is a zero of \\(p(x) = x^{2} − x − 12\\)?",
    "options": [
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\), which is the constant term. \\(p(−12) = 144\\), not \\(0\\)."
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. A zero is a value of \\(x\\) that makes \\(p(x)\\) equal to \\(0\\). Substituting \\(x = 4\\) gives \\(p(4) = 0\\), so it is a zero."
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), which is the coefficient of \\(x\\) with its sign changed. \\(p(1) = −12\\), not \\(0\\)."
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), which has the wrong sign. \\(p(3) = −6\\), not \\(0\\)."
      }
    ],
    "backward": "Substituting into expressions, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter a zero of a polynomial gives you a factor, and a factor gives you a zero."
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Polynomial basics and substitution",
    "question": "If \\(p(x) = −3x^{3} − x^{2} − 2\\), find \\(p(2)\\).",
    "options": [
      {
        "text": "\\(−222\\)",
        "correct": false,
        "feedback": "Chose \\(−222\\), by applying the power \\(3\\) to the coefficient as well, as if the term were \\((−3x)^{3}\\). The power applies to \\(x\\) only: \\(−3 × (2)^{3}\\)."
      },
      {
        "text": "\\(−24\\)",
        "correct": false,
        "feedback": "Chose \\(−24\\), by reading each power as a multiplication by its index, so \\((2)^{3}\\) became \\(3 × (2) = 6\\), and the lower powers changed in the same way. A power means repeated multiplication: \\((2)^{3} = 8\\)."
      },
      {
        "text": "\\(−28\\)",
        "correct": false,
        "feedback": "Chose \\(−28\\), by leaving out the constant term \\(−2\\). Every term counts, including the number on its own."
      },
      {
        "text": "\\(−30\\)",
        "correct": true,
        "feedback": "Correct. Substitute \\(x = 2\\) into every term: \\(−3(2)^{3} − (2)^{2} − 2 = −30\\)."
      }
    ],
    "backward": "Powers of negative numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you find remainders by putting negative numbers into cubics."
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "A learner expands \\((x + 5)(x − 3)\\) like this. Step 1: \\((x + 5)(x − 3) = x(x − 3) + 5(x − 3)\\); Step 2: \\(x(x − 3) + 5(x − 3) = x^{2} − 3x + 5x + 15\\); Step 3: \\(x^{2} − 3x + 5x + 15 = x^{2} + 2x + 15\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 2 is wrong: \\(5 × (−3) = −15\\), but the last term was written as \\(15\\)."
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. Step 2 is where the working goes wrong: \\(5 × (−3) = −15\\), but the last term was written as \\(15\\). This is the first line that does not follow from the line before it."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it collects the like terms correctly. The first line that does not follow is Step 2."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it splits the first bracket over the second correctly. The first line that does not follow is Step 2."
      }
    ],
    "backward": "Expanding two brackets term by term, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you check factorisations by expanding in the same careful steps."
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Collecting and expanding",
    "question": "Expand and simplify \\((3x − 1)(3x − 1)\\).",
    "options": [
      {
        "text": "\\(6x^{2} − 6x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(6x^{2} − 6x + 1\\), by adding \\(3\\) and \\(3\\) for the \\(x^{2}\\) term. Multiply them: \\(3 × 3 = 9\\)."
      },
      {
        "text": "\\(9x^{2} + 6x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} + 6x + 1\\), by ignoring the minus signs when adding the cross products. Keep the signs: \\(−3x\\) and \\(−3x\\)."
      },
      {
        "text": "\\(9x^{2} − 6x − 1\\)",
        "correct": false,
        "feedback": "Chose \\(9x^{2} − 6x − 1\\), by writing the last term as \\(−1\\). Multiplying the last terms gives \\(−1 × (−1) = 1\\)."
      },
      {
        "text": "\\(9x^{2} − 6x + 1\\)",
        "correct": true,
        "feedback": "Correct. Multiply each term in the first bracket by each term in the second: \\(9x^{2} − 3x − 3x + 1\\). Collecting the \\(x\\) terms gives \\(9x^{2} − 6x + 1\\)."
      }
    ],
    "backward": "Multiplying brackets with a number in front of \\(x\\), from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you factorise quadratics with a number in front of \\(x^{2}\\), which is this expansion run backwards."
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "A learner factorises \\(−15x^{2} + 25x\\) and checks the answer by expanding. Step 1: \\(−15x^{2} + 25x = 5(−3x^{2} + 25x)\\); Step 2: \\(5(−3x^{2} + 25x) = 5x(−3x + 25)\\); Step 3: \\(5x(−3x + 25) = −15x^{2} + 125x\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Step 1 is where the working goes wrong: only the first term was divided by \\(5\\): the second term \\(25x\\) should become \\(5x\\), not stay as \\(25x\\). This is the first line that does not follow from the line before it."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it expands the factorised form correctly to check it. The first line that does not follow is Step 1."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it takes the common \\(x\\) out of the bracket correctly. The first line that does not follow is Step 1."
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: only the first term was divided by \\(5\\): the second term \\(25x\\) should become \\(5x\\), not stay as \\(25x\\)."
      }
    ],
    "backward": "Taking out a common factor and checking by expanding, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch3) you factorise first and then cancel when you simplify algebraic fractions."
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Factorising I: common factors, grouping, squares",
    "question": "Factorise completely \\(x^{3} + 5x^{2} + 2x + 10\\).",
    "options": [
      {
        "text": "\\((x + 5)(x^{2} − 2)\\)",
        "correct": false,
        "feedback": "Chose \\((x + 5)(x^{2} − 2)\\), getting the sign of \\(2\\) wrong when taking out the second common factor. Expanding gives \\(x^{3} + 5x^{2} − 2x − 10\\), not the original."
      },
      {
        "text": "\\((x + 5)(x^{2} + 2)\\)",
        "correct": true,
        "feedback": "Correct. Group in pairs: \\(x^{2}(x + 5) + 2(x + 5)\\). The bracket \\((x + 5)\\) is common, so \\(x^{3} + 5x^{2} + 2x + 10 = (x + 5)(x^{2} + 2)\\)."
      },
      {
        "text": "\\(x^{2}(x + 5) + 2(x + 5)\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2}(x + 5) + 2(x + 5)\\), stopping half-way. The expression \\(x^{2}\\)(...) + ... is not a product until the common bracket is taken out as a factor."
      },
      {
        "text": "\\((x − 5)(x^{2} + 2)\\)",
        "correct": false,
        "feedback": "Chose \\((x − 5)(x^{2} + 2)\\), getting the sign of \\(5\\) wrong in the common bracket. Expanding gives \\(x^{3} − 5x^{2} + 2x − 10\\), not the original."
      }
    ],
    "backward": "Common factors of pairs of terms, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use grouping again when you factorise quadratics with a number in front of \\(x^{2}\\)."
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "A learner factorises \\(x^{2} + 2x − 15\\) and checks the answer by expanding. Step 1: \\(x^{2} + 2x − 15 = (x − 3)(x + 5)\\); Step 2: \\((x − 3)(x + 5) = x^{2} + 5x − 3x + 15\\); Step 3: \\(x^{2} + 5x − 3x + 15 = x^{2} + 2x + 15\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it gives two brackets that multiply to the right quadratic. The first line that does not follow is Step 2."
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 2 is wrong: \\((−3) × 5 = −15\\), but the last term was written as \\(15\\)."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it collects the like terms correctly. The first line that does not follow is Step 2."
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. Step 2 is where the working goes wrong: \\((−3) × 5 = −15\\), but the last term was written as \\(15\\). The mistake is the first line that does not follow from the line before it."
      }
    ],
    "backward": "Checking a factorisation by expanding, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch3) you factorise first and then cancel when you simplify algebraic fractions."
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Factorising quadratics",
    "question": "\\(x^{2} − 5x + k = (x − 3)(x − 2)\\). Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\), by getting the sign wrong. Multiplying \\(−3 × (−2)\\) gives \\(6\\)."
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), by adding the sum to the product. The last term is the product only."
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. Expanding gives \\(x^{2} + (−3 + (−2))x + (−3) × (−2)\\). The constant term is \\(−3 × (−2) = 6\\), so \\(k = 6\\)."
      },
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\), by adding \\(−3\\) and \\(−2\\). The last term comes from multiplying the numbers."
      }
    ],
    "backward": "Multiplying numbers with signs, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you use the same comparison of the number term to find unknown constants."
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Expand \\((x + 3)^{3}\\).",
    "options": [
      {
        "text": "\\(x^{3} + 6x^{2} + 18x + 27\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} + 6x^{2} + 18x + 27\\), using \\(2\\) as the coefficient of both middle terms. They are \\(3a^{2}b\\) and \\(3ab^{2}\\)."
      },
      {
        "text": "\\(x^{3} + 9x^{2} + 27x + 27\\)",
        "correct": true,
        "feedback": "Correct. Using \\((a + b)^{3} = a^{3} + 3a^{2}b + 3ab^{2} + b^{3}\\) with \\(a = x\\) and \\(b = 3\\) gives \\(x^{3} + 9x^{2} + 27x + 27\\)."
      },
      {
        "text": "\\(x^{3} + 27\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} + 27\\), cubing each term and leaving out the middle terms. \\((x + 3)^{3}\\) has two more terms."
      },
      {
        "text": "\\(x^{3} + 9x^{2} − 27x + 27\\)",
        "correct": false,
        "feedback": "Chose \\(x^{3} + 9x^{2} − 27x + 27\\), getting the sign of the third term wrong. When the bracket has a plus sign, every term of the expansion is added."
      }
    ],
    "backward": "Expanding two brackets and then a third, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter you use the cube identities in problems about numbers such as \\(a^{3} + b^{3}\\)."
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Identities",
    "question": "Use \\(a^{2} − b^{2} = (a − b)(a + b)\\) to work out \\(23^{2} − 7^{2}\\) without a calculator.",
    "options": [
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\), by a place-value slip in \\(16 × 30\\). Check the multiplication."
      },
      {
        "text": "\\(256\\)",
        "correct": false,
        "feedback": "Chose \\(256\\), by squaring the difference. \\(23^{2} − 7^{2} = (23 − 7)(23 + 7)\\), not \\((23 − 7)^{2}\\)."
      },
      {
        "text": "\\(480\\)",
        "correct": true,
        "feedback": "Correct. \\(23^{2} − 7^{2} = (23 − 7)(23 + 7) = 16 × 30 = 480\\)."
      },
      {
        "text": "\\(900\\)",
        "correct": false,
        "feedback": "Chose \\(900\\), by squaring the sum only. \\(23^{2} − 7^{2} = (23 − 7)(23 + 7)\\), so the sum \\(30\\) is multiplied by the difference \\(16\\)."
      }
    ],
    "backward": "Factors and products of whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you factorise a difference of squares with letters in the same way."
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "Divide \\(x^{3} − 7x^{2} + 14x − 6\\) by \\((x − 3)\\). What is the quotient?",
    "options": [
      {
        "text": "\\(x^{2} − 4x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 4x + 3\\), by a slip in the second subtraction of the long division, which gives the wrong \\(x\\) term to divide and so the wrong constant term. Multiplying back: \\((x − 3) × (x^{2} − 4x + 3) = x^{3} − 7x^{2} + 15x − 9\\), not \\(x^{3} − 7x^{2} + 14x − 6\\)."
      },
      {
        "text": "\\(x^{2} − 4x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 4x − 2\\), by changing the sign of the constant term in the quotient. Multiplying back: \\((x − 3) × (x^{2} − 4x − 2) = x^{3} − 7x^{2} + 10x + 6\\), not \\(x^{3} − 7x^{2} + 14x − 6\\)."
      },
      {
        "text": "\\(x^{2} − 10x + 44\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 10x + 44\\), by dividing by \\((x + 3)\\) instead of \\((x − 3)\\). Check by multiplying back: \\((x − 3) × (x^{2} − 10x + 44)\\) does not give \\(x^{3} − 7x^{2} + 14x − 6\\)."
      },
      {
        "text": "\\(x^{2} − 4x + 2\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{3} − 7x^{2} + 14x − 6 = (x − 3)(x^{2} − 4x + 2)\\), so the quotient is \\(x^{2} − 4x + 2\\). Check: expanding \\((x − 3)(x^{2} − 4x + 2)\\) gives \\(x^{3} − 7x^{2} + 14x − 6\\)."
      }
    ],
    "backward": "Long division of numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use division to factorise a cubic once one factor is known."
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Remainder and factor theorems",
    "question": "\\((x + 1)\\) is a factor of \\(x^{3} − 2x^{2} + kx + 5\\). Find the value of \\(k\\).",
    "options": [
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\), by solving \\(−k + 2 = 0\\) with a sign slip, so \\(k = −2\\). Move the number term to the other side and change its sign before dividing."
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\), by leaving out the number term \\(5\\), so the equation became \\(−k − 3 = 0\\). The whole polynomial must equal zero."
      },
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\), by substituting \\(x = 1\\). The factor \\((x + 1)\\) is zero when \\(x = −1\\)."
      },
      {
        "text": "\\(2\\)",
        "correct": true,
        "feedback": "Correct. Since \\((x + 1)\\) is a factor, \\(f(−1) = 0\\). Substituting \\(x = −1\\) gives \\(−k + 2 = 0\\), so \\(k = 2\\)."
      }
    ],
    "backward": "Substituting into a polynomial and solving for a letter (earlier in this chapter).",
    "forward": "In a later chapter (Ch6) you solve a pair of simultaneous equations to find two unknown coefficients."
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
  title: "Polynomials, Identities and Factorising — Advanced Core",
  subtitle: "Grade 9 · Level 2 · Advanced Core",
  description: "Polynomial basics and substitution, collecting and expanding, factorising, the standard identities, and the remainder and factor theorems — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The diagnostic that follows is not timed, but most questions now take two steps: for example, expand and then collect, or take out a common factor and then factorise what is left. Write each step on paper before you choose. Some options are a half-finished step, so check that a factorisation is complete. Some questions show a learner's working and ask for the first step that goes wrong. Most wrong options come from a common mistake, and the feedback names it, so reading the feedback after each question is part of the work.</p><p>You will meet all six topics, mixed together.</p>",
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
