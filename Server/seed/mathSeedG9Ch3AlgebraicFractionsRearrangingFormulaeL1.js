// Algebraic Fractions and Rearranging Formulae — Grade 9, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-algebraic-fractions-rearranging-formulae-level-1.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch3AlgebraicFractionsRearrangingFormulaeL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-3-algebraic-fractions-rearranging-formulae";
const CHAPTER_NAME = "Algebraic Fractions and Rearranging Formulae";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Simplifying algebraic fractions",
  "C2": "Multiplying and dividing algebraic fractions",
  "C3": "Adding and subtracting algebraic fractions",
  "C4": "Completing the square",
  "C5": "Changing the subject I",
  "C6": "Changing the subject II"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Simplify fully \\(\\frac{4x^{3}}{14x}\\).",
    "options": [
      {
        "text": "\\(\\frac{4x^{2}}{14}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4x^{2}}{14}\\), cancelling the powers of \\(x\\) but not the numbers \\(4\\) and \\(14\\), which have the common factor \\(2\\). The fraction is not fully simplified.",
        "misconceptionId": "G9-INDEX:w1-A"
      },
      {
        "text": "\\(\\frac{2x^{3}}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2x^{3}}{7}\\), keeping \\(x^{3}\\) as it was, as if the single \\(x\\) did not cancel. One \\(x\\) cancels, so the power is \\(2\\).",
        "misconceptionId": "G9-CANCEL:w1-B"
      },
      {
        "text": "\\(\\frac{2x^{2}}{7}\\)",
        "correct": true,
        "feedback": "Correct. Divide the top and the bottom by their highest common factor \\(2x\\): the numbers become \\(2\\) and \\(7\\), and \\(x^{3} ÷ x\\) leaves \\(x^{2}\\) on the top. The answer is \\(\\frac{2x^{2}}{7}\\)."
      },
      {
        "text": "\\(−10x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(−10x^{2}\\), subtracting the numbers, \\(4 − 14 = −10\\), instead of dividing them. The numbers are divided, the powers are subtracted.",
        "misconceptionId": "G9-OPSWAP:w1-D"
      }
    ],
    "retryHint": "Divide the numbers first. Then subtract the powers of \\(x\\): the top has more \\(x\\), so some \\(x\\) stays on the top.",
    "backward": "Cancelling a common factor in a fraction, and the laws of indices (Ch1).",
    "forward": "Later in this chapter you cancel brackets in the same way, once the top and bottom are factorised.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w1-A",
        "description": "Chose \\(\\frac{4x^{2}}{14}\\)",
        "rootCause": "Exponent Rule Confused — Cancelling the powers of \\(x\\) but not the numbers \\(4\\) and \\(14\\), which have the common factor \\(2\\).",
        "remediation": "The fraction is not fully simplified."
      },
      {
        "misconceptionId": "G9-CANCEL:w1-B",
        "description": "Chose \\(\\frac{2x^{3}}{7}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Keeping \\(x^{3}\\) as it was, as if the single \\(x\\) did not cancel.",
        "remediation": "One \\(x\\) cancels, so the power is \\(2\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:w1-D",
        "description": "Chose \\(−10x^{2}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting the numbers, \\(4 − 14 = −10\\), instead of dividing them.",
        "remediation": "The numbers are divided, the powers are subtracted."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "Simplify fully \\((\\frac{x^{2}}{8x}) × (\\frac{5x^{2}}{2x})\\).",
    "options": [
      {
        "text": "\\(\\frac{16}{5x^{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{16}{5x^{2}}\\), writing the answer upside down. The top and bottom of the answer have swapped places.",
        "misconceptionId": "G9-FRACTION:w2-A"
      },
      {
        "text": "\\(\\frac{5x^{2}}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5x^{2}}{8}\\), multiplying the tops but using only one of the bottom numbers. Both bottoms, \\(8\\) and \\(2\\), must be multiplied.",
        "misconceptionId": "G9-PARTIAL:w2-B"
      },
      {
        "text": "\\(\\frac{5x^{4}}{16x^{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5x^{4}}{16x^{2}}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified.",
        "misconceptionId": "G9-CANCEL:w2-C"
      },
      {
        "text": "\\(\\frac{5x^{2}}{16}\\)",
        "correct": true,
        "feedback": "Correct. Multiply across: \\(\\frac{5x^{4}}{16x^{2}}\\). Then cancel the common factors to get \\(\\frac{5x^{2}}{16}\\)."
      }
    ],
    "retryHint": "Multiply the tops, multiply the bottoms, then cancel the numbers and the powers of \\(x\\).",
    "backward": "Fractions, from Stage 9 (S9-Ch8) and the laws of indices (Ch1).",
    "forward": "Later in this chapter you cancel brackets across two fractions in the same way you cancel powers of \\(x\\) here.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:w2-A",
        "description": "Chose \\(\\frac{16}{5x^{2}}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Writing the answer upside down.",
        "remediation": "The top and bottom of the answer have swapped places."
      },
      {
        "misconceptionId": "G9-PARTIAL:w2-B",
        "description": "Chose \\(\\frac{5x^{2}}{8}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplying the tops but using only one of the bottom numbers.",
        "remediation": "Both bottoms, \\(8\\) and \\(2\\), must be multiplied."
      },
      {
        "misconceptionId": "G9-CANCEL:w2-C",
        "description": "Chose \\(\\frac{5x^{4}}{16x^{2}}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Multiplying correctly but not cancelling the factors that appear on both the top and the bottom.",
        "remediation": "The answer is not fully simplified."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "Write \\(x^{2} + 6x − 5\\) in the form \\((x + p)^{2} + q\\).",
    "options": [
      {
        "text": "\\((x + 6)^{2} − 41\\)",
        "correct": false,
        "feedback": "Chose \\((x + 6)^{2} − 41\\), using \\(6\\) in the bracket instead of half of it. The number in the bracket is half the number in front of \\(x\\), which is \\(3\\). Expanding gives \\(x^{2} + 12x − 5\\), not the original.",
        "misconceptionId": "G9-QUADRATIC:w3-A"
      },
      {
        "text": "\\((x + 3)^{2} − 5\\)",
        "correct": false,
        "feedback": "Chose \\((x + 3)^{2} − 5\\), forgetting to subtract \\(9\\). The square \\((x + 3)^{2}\\) contains an extra \\(9\\), which must be taken away. Expanding gives \\(x^{2} + 6x + 4\\), not the original.",
        "misconceptionId": "G9-INCOMPLETE:w3-B"
      },
      {
        "text": "\\((x + 3)^{2} + 14\\)",
        "correct": false,
        "feedback": "Chose \\((x + 3)^{2} + 14\\), getting the sign of the last number wrong. \\(−5 − 9 = −14\\), so the constant after the bracket is \\(−14\\). Expanding gives \\(x^{2} + 6x + 23\\), not the original.",
        "misconceptionId": "G9-SIGN:w3-C"
      },
      {
        "text": "\\((x + 3)^{2} − 14\\)",
        "correct": true,
        "feedback": "Correct. Half of \\(6\\) is \\(3\\), so write \\((x + 3)^{2}\\). This equals \\(x^{2} + 6x + 9\\), which has an extra \\(9\\). Take it away: \\(x^{2} + 6x − 5 = (x + 3)^{2} − 14\\)."
      }
    ],
    "retryHint": "Halve the number in front of \\(x\\) for the bracket. Square it and subtract that square from the constant.",
    "backward": "Expanding a squared bracket (Ch2).",
    "forward": "Later in this chapter you use the completed square to find the least value of an expression.",
    "misconceptions": [
      {
        "misconceptionId": "G9-QUADRATIC:w3-A",
        "description": "Chose \\((x + 6)^{2} − 41\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — Using \\(6\\) in the bracket instead of half of it.",
        "remediation": "The number in the bracket is half the number in front of \\(x\\), which is \\(3\\). Expanding gives \\(x^{2} + 12x − 5\\), not the original."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w3-B",
        "description": "Chose \\((x + 3)^{2} − 5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to subtract \\(9\\).",
        "remediation": "The square \\((x + 3)^{2}\\) contains an extra \\(9\\), which must be taken away. Expanding gives \\(x^{2} + 6x + 4\\), not the original."
      },
      {
        "misconceptionId": "G9-SIGN:w3-C",
        "description": "Chose \\((x + 3)^{2} + 14\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign of the last number wrong.",
        "remediation": "\\(−5 − 9 = −14\\), so the constant after the bracket is \\(−14\\). Expanding gives \\(x^{2} + 6x + 23\\), not the original."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "Make \\(x\\) the subject of \\(y = 5x + 6\\).",
    "options": [
      {
        "text": "\\(x = y − 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = y − 6\\), forgetting to divide by \\(5\\). After taking away \\(6\\), the equation is \\(y − 6 = 5x\\), so both sides must be divided by \\(5\\).",
        "misconceptionId": "G9-INCOMPLETE:w4-A"
      },
      {
        "text": "\\(x = 5(y − 6)\\)",
        "correct": false,
        "feedback": "Chose \\(x = 5(y − 6)\\), multiplying by \\(5\\) instead of dividing. The \\(5\\) is multiplying \\(x\\), so it is undone by dividing by \\(5\\).",
        "misconceptionId": "G9-OPSWAP:w4-B"
      },
      {
        "text": "\\(x = \\frac{y − 6}{5}\\)",
        "correct": true,
        "feedback": "Correct. Subtract \\(6\\) from both sides: \\(y − 6 = 5x\\). Then divide both sides by \\(5\\): \\(x = \\frac{y − 6}{5}\\)."
      },
      {
        "text": "\\(x = y − \\frac{6}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(x = y − \\frac{6}{5}\\), dividing only the \\(6\\) by \\(5\\). The whole of \\(y − 6\\) must be divided by \\(5\\).",
        "misconceptionId": "G9-INCOMPLETE:w4-D"
      }
    ],
    "retryHint": "Undo the operations on \\(x\\) in reverse order: first undo the addition, then undo the multiplication.",
    "backward": "Solving equations, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter you rearrange formulae with brackets and fractions in them.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w4-A",
        "description": "Chose \\(x = y − 6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to divide by \\(5\\).",
        "remediation": "After taking away \\(6\\), the equation is \\(y − 6 = 5x\\), so both sides must be divided by \\(5\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:w4-B",
        "description": "Chose \\(x = 5(y − 6)\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying by \\(5\\) instead of dividing.",
        "remediation": "The \\(5\\) is multiplying \\(x\\), so it is undone by dividing by \\(5\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w4-D",
        "description": "Chose \\(x = y − \\frac{6}{5}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Dividing only the \\(6\\) by \\(5\\).",
        "remediation": "The whole of \\(y − 6\\) must be divided by \\(5\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "Write \\(\\frac{x − 3}{4} − \\frac{3x − 6}{5}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{−7x − 39}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{−7x − 39}{20}\\), subtracting only the first term of \\(12x − 24\\). The minus must apply to every term of the second top, so the signs of all its terms change.",
        "misconceptionId": "G9-PARTIAL:w5-A"
      },
      {
        "text": "\\(\\frac{2x − 9}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2x − 9}{20}\\), multiplying the first top by \\(5\\) but not the second top by what its bottom needed. Both tops must be scaled.",
        "misconceptionId": "G9-PARTIAL:w5-B"
      },
      {
        "text": "\\(\\frac{−2x + 3}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{−2x + 3}{20}\\), using the common denominator but not multiplying the tops by the factors that were missing. Each top must be multiplied by the same thing as its bottom.",
        "misconceptionId": "G9-FRACTION:w5-C"
      },
      {
        "text": "\\(\\frac{−7x + 9}{20}\\)",
        "correct": true,
        "feedback": "Correct. The common denominator is \\(20\\). Rewrite both fractions over it: the first top is multiplied by \\(5\\) and the second top is multiplied by \\(4\\). Then subtract the tops, taking care with every sign: \\(\\frac{−7x + 9}{20}\\)."
      }
    ],
    "retryHint": "Find the smallest number that both bottoms go into. Rewrite each fraction with it, then combine the tops, taking care with the minus sign.",
    "backward": "Fractions, from Stage 9 (S9-Ch8) (common denominators).",
    "forward": "Later in this chapter you use a common denominator in the same way with brackets on the bottom.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:w5-A",
        "description": "Chose \\(\\frac{−7x − 39}{20}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Subtracting only the first term of \\(12x − 24\\).",
        "remediation": "The minus must apply to every term of the second top, so the signs of all its terms change."
      },
      {
        "misconceptionId": "G9-PARTIAL:w5-B",
        "description": "Chose \\(\\frac{2x − 9}{20}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplying the first top by \\(5\\) but not the second top by what its bottom needed.",
        "remediation": "Both tops must be scaled."
      },
      {
        "misconceptionId": "G9-FRACTION:w5-C",
        "description": "Chose \\(\\frac{−2x + 3}{20}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Using the common denominator but not multiplying the tops by the factors that were missing.",
        "remediation": "Each top must be multiplied by the same thing as its bottom."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Simplify fully \\(\\frac{16x + 20}{20}\\).",
    "options": [
      {
        "text": "\\(\\frac{4x + 5}{5}\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(16x + 20 = 4(4x + 5)\\). The common factor \\(4\\) cancels from the top and the bottom, leaving \\(\\frac{4x + 5}{5}\\)."
      },
      {
        "text": "\\(\\frac{4(4x + 5)}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4(4x + 5)}{20}\\), factorising correctly but not cancelling the common factor \\(4\\). The fraction is not fully simplified.",
        "misconceptionId": "G9-FACTORISE:w6-B"
      },
      {
        "text": "\\(\\frac{4x + 20}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4x + 20}{5}\\), dividing only the first term of the top by \\(4\\). Every term on the top must be divided by \\(4\\).",
        "misconceptionId": "G9-PARTIAL:w6-C"
      },
      {
        "text": "\\(\\frac{5}{4x + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{4x + 5}\\), writing the answer upside down. The top of the answer is what is left of the numerator, not of the denominator.",
        "misconceptionId": "G9-FRACTION:w6-D"
      }
    ],
    "retryHint": "Find the biggest number that divides every term on the top and also the bottom, then divide both by it.",
    "backward": "Fractions, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you take a common factor out of a top and bottom before cancelling a bracket.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORISE:w6-B",
        "description": "Chose \\(\\frac{4(4x + 5)}{20}\\)",
        "rootCause": "Factorisation Not Finished — Factorising correctly but not cancelling the common factor \\(4\\).",
        "remediation": "The fraction is not fully simplified."
      },
      {
        "misconceptionId": "G9-PARTIAL:w6-C",
        "description": "Chose \\(\\frac{4x + 20}{5}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Dividing only the first term of the top by \\(4\\).",
        "remediation": "Every term on the top must be divided by \\(4\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:w6-D",
        "description": "Chose \\(\\frac{5}{4x + 5}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Writing the answer upside down.",
        "remediation": "The top of the answer is what is left of the numerator, not of the denominator."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "Make \\(x\\) the subject of \\(y = \\frac{x}{6} + 7\\).",
    "options": [
      {
        "text": "\\(x = \\frac{y − 7}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{y − 7}{6}\\), dividing by \\(6\\) instead of multiplying. The \\(x\\) is divided by \\(6\\), so it is undone by multiplying by \\(6\\).",
        "misconceptionId": "G9-OPSWAP:w7-A"
      },
      {
        "text": "\\(x = 6(y + 7)\\)",
        "correct": false,
        "feedback": "Chose \\(x = 6(y + 7)\\), getting the sign wrong. To undo + \\(7\\), do the opposite: subtract \\(7\\).",
        "misconceptionId": "G9-SIGN:w7-B"
      },
      {
        "text": "\\(x = 6y − 7\\)",
        "correct": false,
        "feedback": "Chose \\(x = 6y − 7\\), multiplying only \\(y\\) by \\(6\\). After subtracting \\(7\\), the whole of \\(y − 7\\) is multiplied by \\(6\\), so the bracket is needed.",
        "misconceptionId": "G9-PARTIAL:w7-C"
      },
      {
        "text": "\\(x = 6(y − 7)\\)",
        "correct": true,
        "feedback": "Correct. Subtract \\(7\\) on both sides: \\(\\frac{x}{6} = y − 7\\). Multiply both sides by \\(6\\): \\(x = 6(y − 7)\\)."
      }
    ],
    "retryHint": "Subtract the number from both sides, then multiply both sides by the number \\(x\\) is divided by.",
    "backward": "Solving equations, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter you rearrange formulae where the subject is inside a fraction with other terms.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:w7-A",
        "description": "Chose \\(x = \\frac{y − 7}{6}\\)",
        "rootCause": "Wrong Operation Substituted — Dividing by \\(6\\) instead of multiplying.",
        "remediation": "The \\(x\\) is divided by \\(6\\), so it is undone by multiplying by \\(6\\)."
      },
      {
        "misconceptionId": "G9-SIGN:w7-B",
        "description": "Chose \\(x = 6(y + 7)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "To undo + \\(7\\), do the opposite: subtract \\(7\\)."
      },
      {
        "misconceptionId": "G9-PARTIAL:w7-C",
        "description": "Chose \\(x = 6y − 7\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplying only \\(y\\) by \\(6\\).",
        "remediation": "After subtracting \\(7\\), the whole of \\(y − 7\\) is multiplied by \\(6\\), so the bracket is needed."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "Simplify fully \\((\\frac{x + 5}{5}) ÷ (\\frac{x + 5}{6})\\).",
    "options": [
      {
        "text": "\\(\\frac{(x + 5)^{2}}{30}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x + 5)^{2}}{30}\\), multiplying without flipping the second fraction. Dividing by a fraction means multiplying by its reciprocal.",
        "misconceptionId": "G9-INEQUALITY:w8-A"
      },
      {
        "text": "\\(\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\), flipping the first fraction instead of the second. The answer is turned upside down.",
        "misconceptionId": "G9-INEQUALITY:w8-B"
      },
      {
        "text": "\\(\\frac{6(x + 5)}{5(x + 5)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6(x + 5)}{5(x + 5)}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified.",
        "misconceptionId": "G9-CANCEL:w8-C"
      },
      {
        "text": "\\(\\frac{6}{5}\\)",
        "correct": true,
        "feedback": "Correct. Dividing means multiplying by the reciprocal of the second fraction, so the second fraction is turned upside down. Multiply across: \\(\\frac{6(x + 5)}{5(x + 5)}\\). Then cancel the common factors to get \\(\\frac{6}{5}\\)."
      }
    ],
    "retryHint": "Turn the second fraction upside down and multiply. Then cancel what is shared.",
    "backward": "Fractions, from Stage 9 (S9-Ch8) (dividing by a fraction).",
    "forward": "Later in this chapter you divide algebraic fractions whose tops and bottoms must be factorised first.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:w8-A",
        "description": "Chose \\(\\frac{(x + 5)^{2}}{30}\\)",
        "rootCause": "Inequality Direction Reversed — Multiplying without flipping the second fraction.",
        "remediation": "Dividing by a fraction means multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-INEQUALITY:w8-B",
        "description": "Chose \\(\\frac{5}{6}\\)",
        "rootCause": "Inequality Direction Reversed — Flipping the first fraction instead of the second.",
        "remediation": "The answer is turned upside down."
      },
      {
        "misconceptionId": "G9-CANCEL:w8-C",
        "description": "Chose \\(\\frac{6(x + 5)}{5(x + 5)}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Multiplying correctly but not cancelling the factors that appear on both the top and the bottom.",
        "remediation": "The answer is not fully simplified."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Simplify fully \\(\\frac{14x}{2x^{3}}\\).",
    "options": [
      {
        "text": "\\(\\frac{7}{x^{2}}\\)",
        "correct": true,
        "feedback": "Correct. Divide the top and the bottom by their highest common factor \\(2x\\): the numbers become \\(7\\) and \\(1\\), and \\(x ÷ x^{3}\\) leaves \\(x^{2}\\) on the bottom. The answer is \\(\\frac{7}{x^{2}}\\)."
      },
      {
        "text": "\\(\\frac{7}{x^{3}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{x^{3}}\\), keeping \\(x^{3}\\) as it was, as if the single \\(x\\) did not cancel. One \\(x\\) cancels, so the power is \\(2\\).",
        "misconceptionId": "G9-CANCEL:d1-B"
      },
      {
        "text": "\\(\\frac{7}{x^{4}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{x^{4}}\\), adding the powers, \\(1 + 3 = 4\\), instead of subtracting them. Dividing \\(x\\) by \\(x^{3}\\) subtracts the powers.",
        "misconceptionId": "G9-OPSWAP:d1-C"
      },
      {
        "text": "\\(\\frac{14}{2x^{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{14}{2x^{2}}\\), cancelling the powers of \\(x\\) but not the numbers \\(14\\) and \\(2\\), which have the common factor \\(2\\). The fraction is not fully simplified.",
        "misconceptionId": "G9-INDEX:d1-D"
      }
    ],
    "backward": "The laws of indices for dividing powers (Ch1).",
    "forward": "Later in this chapter you meet fractions where the bracket left over sits on the bottom after cancelling.",
    "misconceptions": [
      {
        "misconceptionId": "G9-CANCEL:d1-B",
        "description": "Chose \\(\\frac{7}{x^{3}}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Keeping \\(x^{3}\\) as it was, as if the single \\(x\\) did not cancel.",
        "remediation": "One \\(x\\) cancels, so the power is \\(2\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:d1-C",
        "description": "Chose \\(\\frac{7}{x^{4}}\\)",
        "rootCause": "Wrong Operation Substituted — Adding the powers, \\(1 + 3 = 4\\), instead of subtracting them.",
        "remediation": "Dividing \\(x\\) by \\(x^{3}\\) subtracts the powers."
      },
      {
        "misconceptionId": "G9-INDEX:d1-D",
        "description": "Chose \\(\\frac{14}{2x^{2}}\\)",
        "rootCause": "Exponent Rule Confused — Cancelling the powers of \\(x\\) but not the numbers \\(14\\) and \\(2\\), which have the common factor \\(2\\).",
        "remediation": "The fraction is not fully simplified."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "Simplify fully \\((\\frac{x − 8}{x + 8}) × (\\frac{x + 8}{x + 6})\\).",
    "options": [
      {
        "text": "\\(\\frac{(x − 8)(x + 8)}{(x + 8)(x + 6)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 8)(x + 8)}{(x + 8)(x + 6)}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified.",
        "misconceptionId": "G9-CANCEL:d2-A"
      },
      {
        "text": "\\(\\frac{x + 6}{x − 8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 6}{x − 8}\\), writing the answer upside down. The top and bottom of the answer have swapped places.",
        "misconceptionId": "G9-FRACTION:d2-B"
      },
      {
        "text": "\\(\\frac{x − 8}{x + 6}\\)",
        "correct": true,
        "feedback": "Correct. Multiply across: \\(\\frac{(x − 8)(x + 8)}{(x + 8)(x + 6)}\\). Then cancel the common factors to get \\(\\frac{x − 8}{x + 6}\\)."
      },
      {
        "text": "\\(\\frac{x + 8}{x + 6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 8}{x + 6}\\), cancelling the wrong bracket. The \\((x + 8)\\) on the top cancels with the \\((x + 8)\\) on the bottom, so the \\((x − 8)\\) is what is left on the top.",
        "misconceptionId": "G9-CANCEL:d2-D"
      }
    ],
    "backward": "Fractions, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you do the same with quadratics that have to be factorised first.",
    "misconceptions": [
      {
        "misconceptionId": "G9-CANCEL:d2-A",
        "description": "Chose \\(\\frac{(x − 8)(x + 8)}{(x + 8)(x + 6)}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Multiplying correctly but not cancelling the factors that appear on both the top and the bottom.",
        "remediation": "The answer is not fully simplified."
      },
      {
        "misconceptionId": "G9-FRACTION:d2-B",
        "description": "Chose \\(\\frac{x + 6}{x − 8}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Writing the answer upside down.",
        "remediation": "The top and bottom of the answer have swapped places."
      },
      {
        "misconceptionId": "G9-CANCEL:d2-D",
        "description": "Chose \\(\\frac{x + 8}{x + 6}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Cancelling the wrong bracket.",
        "remediation": "The \\((x + 8)\\) on the top cancels with the \\((x + 8)\\) on the bottom, so the \\((x − 8)\\) is what is left on the top."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "Write \\(\\frac{4x + 8}{x − 6} − \\frac{2x − 5}{x − 6}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{2x + 3}{x − 6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2x + 3}{x − 6}\\), subtracting only the first term of \\(2x − 5\\). The minus must apply to every term of the second top, so every sign in it changes.",
        "misconceptionId": "G9-PARTIAL:d3-A"
      },
      {
        "text": "\\(\\frac{2x + 13}{x − 6}\\)",
        "correct": true,
        "feedback": "Correct. The bottoms are the same, so combine the tops and keep the bottom: \\(4x + 8 − (2x − 5) = 2x + 13\\). The answer is \\(\\frac{2x + 13}{x − 6}\\)."
      },
      {
        "text": "\\(\\frac{2x + 13}{2x − 12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2x + 13}{2x − 12}\\), adding the bottoms as well as the tops. When the bottoms are already the same, they stay the same.",
        "misconceptionId": "G9-FRACTION:d3-C"
      },
      {
        "text": "\\(2x + 13\\)",
        "correct": false,
        "feedback": "Chose \\(2x + 13\\), dropping the bottom \\(x − 6\\). The bottom stays when the tops are combined.",
        "misconceptionId": "G9-FRACTION:d3-D"
      }
    ],
    "backward": "Adding and subtracting fractions with the same denominator, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you simplify the answer after combining, which uses factorising.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d3-A",
        "description": "Chose \\(\\frac{2x + 3}{x − 6}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Subtracting only the first term of \\(2x − 5\\).",
        "remediation": "The minus must apply to every term of the second top, so every sign in it changes."
      },
      {
        "misconceptionId": "G9-FRACTION:d3-C",
        "description": "Chose \\(\\frac{2x + 13}{2x − 12}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Adding the bottoms as well as the tops.",
        "remediation": "When the bottoms are already the same, they stay the same."
      },
      {
        "misconceptionId": "G9-FRACTION:d3-D",
        "description": "Chose \\(2x + 13\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Dropping the bottom \\(x − 6\\).",
        "remediation": "The bottom stays when the tops are combined."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "Write \\(x^{2} + 12x + 9\\) in the form \\((x + p)^{2} + q\\).",
    "options": [
      {
        "text": "\\((x + 6)^{2} − 27\\)",
        "correct": true,
        "feedback": "Correct. Half of \\(12\\) is \\(6\\), so write \\((x + 6)^{2}\\). This equals \\(x^{2} + 12x + 36\\), which has an extra \\(36\\). Take it away: \\(x^{2} + 12x + 9 = (x + 6)^{2} − 27\\)."
      },
      {
        "text": "\\((x + 12)^{2} − 135\\)",
        "correct": false,
        "feedback": "Chose \\((x + 12)^{2} − 135\\), using \\(12\\) in the bracket instead of half of it. The number in the bracket is half the number in front of \\(x\\), which is \\(6\\). Expanding gives \\(x^{2} + 24x + 9\\), not the original.",
        "misconceptionId": "G9-QUADRATIC:d4-B"
      },
      {
        "text": "\\((x + 6)^{2} + 45\\)",
        "correct": false,
        "feedback": "Chose \\((x + 6)^{2} + 45\\), adding \\(36\\) instead of subtracting it. The square \\((x + 6)^{2}\\) has an extra \\(36\\), so \\(36\\) must be taken away from the constant. Expanding gives \\(x^{2} + 12x + 81\\), not the original.",
        "misconceptionId": "G9-OPSWAP:d4-C"
      },
      {
        "text": "\\((x + 6)^{2} + 9\\)",
        "correct": false,
        "feedback": "Chose \\((x + 6)^{2} + 9\\), forgetting to subtract \\(36\\). The square \\((x + 6)^{2}\\) contains an extra \\(36\\), which must be taken away. Expanding gives \\(x^{2} + 12x + 45\\), not the original.",
        "misconceptionId": "G9-INCOMPLETE:d4-D"
      }
    ],
    "backward": "Squaring a bracket (Ch2).",
    "forward": "Later in this chapter you complete the square when the number in front of \\(x\\) is odd.",
    "misconceptions": [
      {
        "misconceptionId": "G9-QUADRATIC:d4-B",
        "description": "Chose \\((x + 12)^{2} − 135\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — Using \\(12\\) in the bracket instead of half of it.",
        "remediation": "The number in the bracket is half the number in front of \\(x\\), which is \\(6\\). Expanding gives \\(x^{2} + 24x + 9\\), not the original."
      },
      {
        "misconceptionId": "G9-OPSWAP:d4-C",
        "description": "Chose \\((x + 6)^{2} + 45\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(36\\) instead of subtracting it.",
        "remediation": "The square \\((x + 6)^{2}\\) has an extra \\(36\\), so \\(36\\) must be taken away from the constant. Expanding gives \\(x^{2} + 12x + 81\\), not the original."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d4-D",
        "description": "Chose \\((x + 6)^{2} + 9\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to subtract \\(36\\).",
        "remediation": "The square \\((x + 6)^{2}\\) contains an extra \\(36\\), which must be taken away. Expanding gives \\(x^{2} + 12x + 45\\), not the original."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "Make \\(x\\) the subject of \\(y = 4(x + 3)\\).",
    "options": [
      {
        "text": "\\(x = \\frac{y}{4} + 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{y}{4} + 3\\), getting the sign wrong. Dividing both sides by \\(4\\) gives \\(\\frac{y}{4} = x + 3\\), so \\(3\\) must then be subtracted.",
        "misconceptionId": "G9-SIGN:d5-A"
      },
      {
        "text": "\\(x = \\frac{y}{4} − 12\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{y}{4} − 12\\), multiplying \\(3\\) by \\(4\\). After dividing both sides by \\(4\\), the bracket is just \\(x + 3\\), so only \\(3\\) is moved.",
        "misconceptionId": "G9-WRONGOP:d5-B"
      },
      {
        "text": "\\(x = y − 4 − 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = y − 4 − 3\\), subtracting \\(4\\) instead of dividing by \\(4\\). The \\(4\\) multiplies the whole bracket, so both sides must be divided by \\(4\\).",
        "misconceptionId": "G9-OPSWAP:d5-C"
      },
      {
        "text": "\\(x = \\frac{y}{4} − 3\\)",
        "correct": true,
        "feedback": "Correct. Divide both sides by \\(4\\): \\(\\frac{y}{4} = x + 3\\). Then subtract \\(3\\) from both sides: \\(x = \\frac{y}{4} − 3\\)."
      }
    ],
    "backward": "Solving equations, from Stage 9 (S9-Ch4) (equations with brackets).",
    "forward": "Later in this chapter you rearrange formulae with a bracket and a fraction together.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d5-A",
        "description": "Chose \\(x = \\frac{y}{4} + 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "Dividing both sides by \\(4\\) gives \\(\\frac{y}{4} = x + 3\\), so \\(3\\) must then be subtracted."
      },
      {
        "misconceptionId": "G9-WRONGOP:d5-B",
        "description": "Chose \\(x = \\frac{y}{4} − 12\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying \\(3\\) by \\(4\\).",
        "remediation": "After dividing both sides by \\(4\\), the bracket is just \\(x + 3\\), so only \\(3\\) is moved."
      },
      {
        "misconceptionId": "G9-OPSWAP:d5-C",
        "description": "Chose \\(x = y − 4 − 3\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(4\\) instead of dividing by \\(4\\).",
        "remediation": "The \\(4\\) multiplies the whole bracket, so both sides must be divided by \\(4\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "question": "Make \\(x\\) the subject of \\(y = 3x^{2}\\), where \\(x\\) is positive.",
    "options": [
      {
        "text": "\\(x = \\frac{y}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{y}{3}\\), forgetting the square root. The equation gives \\(x^{2} = \\frac{y}{3}\\), and \\(x\\) is the square root of that.",
        "misconceptionId": "G9-INCOMPLETE:d6-A"
      },
      {
        "text": "\\(x = \\sqrt{\\frac{y}{3}}\\)",
        "correct": true,
        "feedback": "Correct. Divide both sides by \\(3\\): \\(x^{2} = \\frac{y}{3}\\). Take the square root of both sides, using the positive root: \\(x = \\sqrt{\\frac{y}{3}}\\)."
      },
      {
        "text": "\\(x = \\sqrt{3y}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{3y}\\), multiplying by \\(3\\) instead of dividing. The \\(3\\) multiplies \\(x^{2}\\), so it is undone by dividing by \\(3\\).",
        "misconceptionId": "G9-OPSWAP:d6-C"
      },
      {
        "text": "\\(x = \\frac{\\sqrt{y}}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{\\sqrt{y}}{3}\\), taking the square root of \\(y\\) only. The whole of \\(\\frac{y}{3}\\) must be square-rooted.",
        "misconceptionId": "G9-SURD:d6-D"
      }
    ],
    "backward": "Square roots (Ch1).",
    "forward": "In a later chapter you use square roots to solve quadratic equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d6-A",
        "description": "Chose \\(x = \\frac{y}{3}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting the square root.",
        "remediation": "The equation gives \\(x^{2} = \\frac{y}{3}\\), and \\(x\\) is the square root of that."
      },
      {
        "misconceptionId": "G9-OPSWAP:d6-C",
        "description": "Chose \\(x = \\sqrt{3y}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying by \\(3\\) instead of dividing.",
        "remediation": "The \\(3\\) multiplies \\(x^{2}\\), so it is undone by dividing by \\(3\\)."
      },
      {
        "misconceptionId": "G9-SURD:d6-D",
        "description": "Chose \\(x = \\frac{\\sqrt{y}}{3}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — Taking the square root of \\(y\\) only.",
        "remediation": "The whole of \\(\\frac{y}{3}\\) must be square-rooted."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Simplify fully \\(\\frac{10x + 10}{6x + 6}\\).",
    "options": [
      {
        "text": "\\(\\frac{5}{3}\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(10x + 10 = 10(x + 1)\\). The bottom factorises: \\(6x + 6 = 6(x + 1)\\). The common factor \\(2(x + 1)\\) cancels from the top and the bottom, leaving \\(\\frac{5}{3}\\)."
      },
      {
        "text": "\\(\\frac{5x + 5}{3x + 3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5x + 5}{3x + 3}\\), cancelling only the common factor \\(2\\) of the numbers. The same bracket is still on the top and the bottom, so the fraction is not fully simplified.",
        "misconceptionId": "G9-FACTORISE:d7-B"
      },
      {
        "text": "\\(\\frac{5x + 5}{6x + 6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5x + 5}{6x + 6}\\), dividing the top by \\(2\\) but not the bottom. Whatever you divide the top by, you must divide the bottom by as well.",
        "misconceptionId": "G9-PARTIAL:d7-C"
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\), writing the answer upside down. The top of the answer is what is left of the numerator, not of the denominator.",
        "misconceptionId": "G9-FRACTION:d7-D"
      }
    ],
    "backward": "Taking out a common factor (Ch2).",
    "forward": "Later in this chapter you recognise the same bracket on a top and a bottom when it is hidden inside a quadratic.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORISE:d7-B",
        "description": "Chose \\(\\frac{5x + 5}{3x + 3}\\)",
        "rootCause": "Factorisation Not Finished — Cancelling only the common factor \\(2\\) of the numbers.",
        "remediation": "The same bracket is still on the top and the bottom, so the fraction is not fully simplified."
      },
      {
        "misconceptionId": "G9-PARTIAL:d7-C",
        "description": "Chose \\(\\frac{5x + 5}{6x + 6}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Dividing the top by \\(2\\) but not the bottom.",
        "remediation": "Whatever you divide the top by, you must divide the bottom by as well."
      },
      {
        "misconceptionId": "G9-FRACTION:d7-D",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Writing the answer upside down.",
        "remediation": "The top of the answer is what is left of the numerator, not of the denominator."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "To divide by \\(\\frac{x + 2}{x − 6}\\), what do you multiply by?",
    "options": [
      {
        "text": "\\(\\frac{x − 6}{x + 2}\\)",
        "correct": true,
        "feedback": "Correct. The reciprocal of \\(\\frac{x + 2}{x − 6}\\) is \\(\\frac{x − 6}{x + 2}\\): the top and the bottom swap places and nothing else changes. Dividing by \\(\\frac{x + 2}{x − 6}\\) is the same as multiplying by this reciprocal."
      },
      {
        "text": "\\(−\\frac{x − 6}{x + 2}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{x − 6}{x + 2}\\), which has an extra minus sign. The reciprocal of a fraction has the same sign as the fraction.",
        "misconceptionId": "G9-SIGN:d8-B"
      },
      {
        "text": "\\(\\frac{x + 6}{x − 2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 6}{x − 2}\\), which swaps the top and bottom but also changes the signs inside the brackets. The reciprocal swaps the two expressions and keeps each one unchanged.",
        "misconceptionId": "G9-FRACTION:d8-C"
      },
      {
        "text": "\\(\\frac{x + 2}{x − 6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 2}{x − 6}\\), which leaves the fraction unchanged. Dividing by a fraction means multiplying by its reciprocal, so the top and bottom must swap places.",
        "misconceptionId": "G9-FRACTION:d8-D"
      }
    ],
    "backward": "Dividing by a fraction, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you spot, without working it out, what a division needs before it can be cancelled.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d8-B",
        "description": "Chose \\(−\\frac{x − 6}{x + 2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — It has an extra minus sign.",
        "remediation": "The reciprocal of a fraction has the same sign as the fraction."
      },
      {
        "misconceptionId": "G9-FRACTION:d8-C",
        "description": "Chose \\(\\frac{x + 6}{x − 2}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It swaps the top and bottom but also changes the signs inside the brackets.",
        "remediation": "The reciprocal swaps the two expressions and keeps each one unchanged."
      },
      {
        "misconceptionId": "G9-FRACTION:d8-D",
        "description": "Chose \\(\\frac{x + 2}{x − 6}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It leaves the fraction unchanged.",
        "remediation": "Dividing by a fraction means multiplying by its reciprocal, so the top and bottom must swap places."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "Write \\(\\frac{7}{6x} + \\frac{3}{4x}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{46x}{24x^{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{46x}{24x^{2}}\\), using the product of the bottoms as the common denominator. This gives a fraction equal to the answer, but a smaller common denominator, \\(12x\\), exists, so the answer is not fully simplified.",
        "misconceptionId": "G9-FRACTION:d9-A"
      },
      {
        "text": "\\(\\frac{23}{12x}\\)",
        "correct": true,
        "feedback": "Correct. The common denominator is \\(12x\\). Rewrite both fractions over it: the first top is multiplied by \\(2\\) and the second top is multiplied by \\(3\\). Then add the tops: \\(\\frac{23}{12x}\\)."
      },
      {
        "text": "\\(\\frac{10}{12x}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{12x}\\), using the common denominator but not multiplying the tops by the factors that were missing. Each top must be multiplied by the same thing as its bottom.",
        "misconceptionId": "G9-FRACTION:d9-C"
      },
      {
        "text": "\\(\\frac{10}{10x}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{10x}\\), combining the tops and combining the bottoms. Fractions with different bottoms cannot be combined like this: they need a common denominator first.",
        "misconceptionId": "G9-FRACTION:d9-D"
      }
    ],
    "backward": "Finding a common multiple of two numbers, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you use a common denominator when one of the bottoms is a bracket.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d9-A",
        "description": "Chose \\(\\frac{46x}{24x^{2}}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Using the product of the bottoms as the common denominator.",
        "remediation": "This gives a fraction equal to the answer, but a smaller common denominator, \\(12x\\), exists, so the answer is not fully simplified."
      },
      {
        "misconceptionId": "G9-FRACTION:d9-C",
        "description": "Chose \\(\\frac{10}{12x}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Using the common denominator but not multiplying the tops by the factors that were missing.",
        "remediation": "Each top must be multiplied by the same thing as its bottom."
      },
      {
        "misconceptionId": "G9-FRACTION:d9-D",
        "description": "Chose \\(\\frac{10}{10x}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Combining the tops and combining the bottoms.",
        "remediation": "Fractions with different bottoms cannot be combined like this: they need a common denominator first."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "\\(x^{2} + 10x + 7 = (x + 5)^{2} − 18\\). What is the minimum value of \\(x^{2} + 10x + 7\\)?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\), the original constant term. The completed square has a different constant, \\(−18\\), and that is the minimum value.",
        "misconceptionId": "G9-DEGREE:d10-A"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\), the value with the wrong sign. The minimum value is the number added at the end of the form, \\(−18\\), not \\(18\\).",
        "misconceptionId": "G9-SIGN:d10-B"
      },
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\), the value of \\(x\\) where the minimum occurs. The question asks for the minimum value of the expression, which is \\(−18\\).",
        "misconceptionId": "G9-WRONGQ:d10-C"
      },
      {
        "text": "\\(−18\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 5)^{2}\\) is never negative and is \\(0\\) when \\(x = −5\\). So the least value of \\(x^{2} + 10x + 7\\) is the number added at the end: \\(−18\\)."
      }
    ],
    "backward": "Squares are never negative (Ch1).",
    "forward": "Later in this chapter you find greatest values as well as least values.",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:d10-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Coefficient, Term or Degree Misread — The original constant term.",
        "remediation": "The completed square has a different constant, \\(−18\\), and that is the minimum value."
      },
      {
        "misconceptionId": "G9-SIGN:d10-B",
        "description": "Chose \\(18\\)",
        "rootCause": "Sign Error (Negative Numbers) — The value with the wrong sign.",
        "remediation": "The minimum value is the number added at the end of the form, \\(−18\\), not \\(18\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:d10-C",
        "description": "Chose \\(−5\\)",
        "rootCause": "Wrong Value Reported — The value of \\(x\\) where the minimum occurs.",
        "remediation": "The question asks for the minimum value of the expression, which is \\(−18\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "Make \\(x\\) the subject of \\(y = \\frac{x − 5}{2}\\).",
    "options": [
      {
        "text": "\\(x = 2y + 5\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides by \\(2\\): \\(2y = x − 5\\). Then add \\(5\\) on both sides: \\(x = 2y + 5\\)."
      },
      {
        "text": "\\(x = \\frac{y + 5}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{y + 5}{2}\\), dividing by \\(2\\) instead of multiplying. The \\(2\\) is under \\(x − 5\\), so it is undone by multiplying by \\(2\\).",
        "misconceptionId": "G9-OPSWAP:d11-B"
      },
      {
        "text": "\\(x = 2(y + 5)\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2(y + 5)\\), combining the \\(5\\) with \\(y\\) before multiplying. The \\(5\\) is inside the fraction with \\(x\\), so multiply both sides by \\(2\\) first.",
        "misconceptionId": "G9-REARRANGE:d11-C"
      },
      {
        "text": "\\(x = y + 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = y + 5\\), forgetting to multiply by \\(2\\). Multiply both sides by \\(2\\): \\(2y = x − 5\\).",
        "misconceptionId": "G9-INCOMPLETE:d11-D"
      }
    ],
    "backward": "Solving equations, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter you rearrange formulae where the fraction has a bracket on top.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d11-B",
        "description": "Chose \\(x = \\frac{y + 5}{2}\\)",
        "rootCause": "Wrong Operation Substituted — Dividing by \\(2\\) instead of multiplying.",
        "remediation": "The \\(2\\) is under \\(x − 5\\), so it is undone by multiplying by \\(2\\)."
      },
      {
        "misconceptionId": "G9-REARRANGE:d11-C",
        "description": "Chose \\(x = 2(y + 5)\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Combining the \\(5\\) with \\(y\\) before multiplying.",
        "remediation": "The \\(5\\) is inside the fraction with \\(x\\), so multiply both sides by \\(2\\) first."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d11-D",
        "description": "Chose \\(x = y + 5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to multiply by \\(2\\).",
        "remediation": "Multiply both sides by \\(2\\): \\(2y = x − 5\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "question": "The area of a circle is \\(A = \\pi r^{2}\\). Make \\(r\\) the subject, where \\(r\\) is positive.",
    "options": [
      {
        "text": "\\(r = \\sqrt{\\frac{A}{\\pi}}\\)",
        "correct": true,
        "feedback": "Correct. Divide both sides by \\(\\pi\\): \\(r^{2} = \\frac{A}{\\pi}\\). Take the square root of both sides, using the positive root: \\(r = \\sqrt{\\frac{A}{\\pi}}\\)."
      },
      {
        "text": "\\(r = \\frac{A}{2\\pi}\\)",
        "correct": false,
        "feedback": "Chose \\(r = \\frac{A}{2\\pi}\\), treating \\(r^{2}\\) as \\(2r\\). Squaring is undone by a square root, not by dividing by \\(2\\).",
        "misconceptionId": "G9-REARRANGE:d12-B"
      },
      {
        "text": "\\(r = \\frac{\\sqrt{A}}{\\pi}\\)",
        "correct": false,
        "feedback": "Chose \\(r = \\frac{\\sqrt{A}}{\\pi}\\), taking the square root of \\(A\\) only. The whole of \\(\\frac{A}{\\pi}\\) must be square-rooted, because \\(r^{2} = \\frac{A}{\\pi}\\).",
        "misconceptionId": "G9-SURD:d12-C"
      },
      {
        "text": "\\(r = \\sqrt{A\\pi}\\)",
        "correct": false,
        "feedback": "Chose \\(r = \\sqrt{A\\pi}\\), multiplying by \\(\\pi\\) instead of dividing. The \\(\\pi\\) multiplies \\(r^{2}\\), so it is undone by dividing by \\(\\pi\\).",
        "misconceptionId": "G9-OPSWAP:d12-D"
      }
    ],
    "backward": "Square roots (Ch1) and the area of a circle, from earlier years.",
    "forward": "In a later chapter you find the radius of a circle when you know its area.",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:d12-B",
        "description": "Chose \\(r = \\frac{A}{2\\pi}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Treating \\(r^{2}\\) as \\(2r\\).",
        "remediation": "Squaring is undone by a square root, not by dividing by \\(2\\)."
      },
      {
        "misconceptionId": "G9-SURD:d12-C",
        "description": "Chose \\(r = \\frac{\\sqrt{A}}{\\pi}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — Taking the square root of \\(A\\) only.",
        "remediation": "The whole of \\(\\frac{A}{\\pi}\\) must be square-rooted, because \\(r^{2} = \\frac{A}{\\pi}\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:d12-D",
        "description": "Chose \\(r = \\sqrt{A\\pi}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying by \\(\\pi\\) instead of dividing.",
        "remediation": "The \\(\\pi\\) multiplies \\(r^{2}\\), so it is undone by dividing by \\(\\pi\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Simplify fully \\(\\frac{6x^{2} + 10x}{10x}\\).",
    "options": [
      {
        "text": "\\(\\frac{5}{3x + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{3x + 5}\\), writing the answer upside down. The top of the answer is what is left of the numerator, not of the denominator.",
        "misconceptionId": "G9-FRACTION:d13-A"
      },
      {
        "text": "\\(\\frac{3x + 5}{5}\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(6x^{2} + 10x = 2x(3x + 5)\\). The common factor \\(2x\\) cancels from the top and the bottom, leaving \\(\\frac{3x + 5}{5}\\)."
      },
      {
        "text": "\\(\\frac{6x + 10}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6x + 10}{10}\\), cancelling only the \\(x\\). The top and the bottom still have the common factor \\(2\\), so the fraction is not fully simplified.",
        "misconceptionId": "G9-CANCEL:d13-C"
      },
      {
        "text": "\\(\\frac{6x^{2} + 5}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6x^{2} + 5}{5}\\), dividing only the last term of the top by \\(2x\\). Every term on the top must be divided by \\(2x\\).",
        "misconceptionId": "G9-FRACTION:d13-D"
      }
    ],
    "backward": "Taking out a common factor (Ch2).",
    "forward": "Later in this chapter you factorise tops and bottoms that are quadratics and cancel whole brackets.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d13-A",
        "description": "Chose \\(\\frac{5}{3x + 5}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Writing the answer upside down.",
        "remediation": "The top of the answer is what is left of the numerator, not of the denominator."
      },
      {
        "misconceptionId": "G9-CANCEL:d13-C",
        "description": "Chose \\(\\frac{6x + 10}{10}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Cancelling only the \\(x\\).",
        "remediation": "The top and the bottom still have the common factor \\(2\\), so the fraction is not fully simplified."
      },
      {
        "misconceptionId": "G9-FRACTION:d13-D",
        "description": "Chose \\(\\frac{6x^{2} + 5}{5}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Dividing only the last term of the top by \\(2x\\).",
        "remediation": "Every term on the top must be divided by \\(2x\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "Simplify fully \\((\\frac{2x}{x − 5}) × (\\frac{x − 5}{8})\\).",
    "options": [
      {
        "text": "\\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\), cancelling the \\(x\\) with the \\(x\\) inside \\((x − 5)\\). Only a whole bracket can be cancelled, so the \\(x\\) stays.",
        "misconceptionId": "G9-CANCEL:d14-A"
      },
      {
        "text": "\\(\\frac{4}{x}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{x}\\), writing the answer upside down. The top and bottom of the answer have swapped places.",
        "misconceptionId": "G9-FRACTION:d14-B"
      },
      {
        "text": "\\(\\frac{x}{4}\\)",
        "correct": true,
        "feedback": "Correct. Multiply across: \\(\\frac{2x(x − 5)}{8(x − 5)}\\). Then cancel the common factors to get \\(\\frac{x}{4}\\)."
      },
      {
        "text": "\\(\\frac{2x(x − 5)}{8(x − 5)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2x(x − 5)}{8(x − 5)}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified.",
        "misconceptionId": "G9-CANCEL:d14-D"
      }
    ],
    "backward": "Taking out a common factor (Ch2).",
    "forward": "Later in this chapter you factorise a quadratic as well before cancelling across two fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-CANCEL:d14-A",
        "description": "Chose \\(\\frac{1}{4}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Cancelling the \\(x\\) with the \\(x\\) inside \\((x − 5)\\).",
        "remediation": "Only a whole bracket can be cancelled, so the \\(x\\) stays."
      },
      {
        "misconceptionId": "G9-FRACTION:d14-B",
        "description": "Chose \\(\\frac{4}{x}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Writing the answer upside down.",
        "remediation": "The top and bottom of the answer have swapped places."
      },
      {
        "misconceptionId": "G9-CANCEL:d14-D",
        "description": "Chose \\(\\frac{2x(x − 5)}{8(x − 5)}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Multiplying correctly but not cancelling the factors that appear on both the top and the bottom.",
        "remediation": "The answer is not fully simplified."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "Write \\(\\frac{x − 3}{6} + \\frac{3x + 4}{4}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{22x + 12}{24}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{22x + 12}{24}\\), using the product of the bottoms as the common denominator. This gives a fraction equal to the answer, but a smaller common denominator, \\(12\\), exists, so the answer is not fully simplified.",
        "misconceptionId": "G9-FRACTION:d15-A"
      },
      {
        "text": "\\(\\frac{11x + 6}{12}\\)",
        "correct": true,
        "feedback": "Correct. The common denominator is \\(12\\). Rewrite both fractions over it: the first top is multiplied by \\(2\\) and the second top is multiplied by \\(3\\). Then add the tops: \\(\\frac{11x + 6}{12}\\)."
      },
      {
        "text": "\\(\\frac{5x − 2}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5x − 2}{12}\\), multiplying the first top by \\(2\\) but not the second top by what its bottom needed. Both tops must be scaled.",
        "misconceptionId": "G9-PARTIAL:d15-C"
      },
      {
        "text": "\\(\\frac{4x + 1}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4x + 1}{10}\\), combining the tops and combining the bottoms. Fractions with different bottoms cannot be combined like this: they need a common denominator first.",
        "misconceptionId": "G9-FRACTION:d15-D"
      }
    ],
    "backward": "Fractions, from Stage 9 (S9-Ch8) (common denominators).",
    "forward": "Later in this chapter you use a common denominator in the same way with brackets on the bottom.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d15-A",
        "description": "Chose \\(\\frac{22x + 12}{24}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Using the product of the bottoms as the common denominator.",
        "remediation": "This gives a fraction equal to the answer, but a smaller common denominator, \\(12\\), exists, so the answer is not fully simplified."
      },
      {
        "misconceptionId": "G9-PARTIAL:d15-C",
        "description": "Chose \\(\\frac{5x − 2}{12}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplying the first top by \\(2\\) but not the second top by what its bottom needed.",
        "remediation": "Both tops must be scaled."
      },
      {
        "misconceptionId": "G9-FRACTION:d15-D",
        "description": "Chose \\(\\frac{4x + 1}{10}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Combining the tops and combining the bottoms.",
        "remediation": "Fractions with different bottoms cannot be combined like this: they need a common denominator first."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "\\(x^{2} − 6x − 5 = (x + p)^{2} + q\\). What is the value of \\(q\\)?",
    "options": [
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\), the answer with the wrong sign. \\(−5 − 9 = −14\\).",
        "misconceptionId": "G9-SIGN:d16-A"
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\), the number in the bracket, \\(p\\). The question asks for \\(q\\), the number added after the bracket.",
        "misconceptionId": "G9-WRONGQ:d16-B"
      },
      {
        "text": "\\(−14\\)",
        "correct": true,
        "feedback": "Correct. Half of \\(−6\\) is \\(−3\\), so \\(p = −3\\). Then \\((x − 3)^{2} = x^{2} − 6x + 9\\), so \\(q = −5 − 9 = −14\\)."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), adding \\(9\\) instead of subtracting it. \\(−5 − 9 = −14\\).",
        "misconceptionId": "G9-OPSWAP:d16-D"
      }
    ],
    "backward": "Expanding a squared bracket (Ch2).",
    "forward": "Later in this chapter you use the constant outside the bracket as a least value.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d16-A",
        "description": "Chose \\(14\\)",
        "rootCause": "Sign Error (Negative Numbers) — The answer with the wrong sign.",
        "remediation": "\\(−5 − 9 = −14\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:d16-B",
        "description": "Chose \\(−3\\)",
        "rootCause": "Wrong Value Reported — The number in the bracket, \\(p\\).",
        "remediation": "The question asks for \\(q\\), the number added after the bracket."
      },
      {
        "misconceptionId": "G9-OPSWAP:d16-D",
        "description": "Chose \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(9\\) instead of subtracting it.",
        "remediation": "\\(−5 − 9 = −14\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "An object starts at speed \\(u\\) and speeds up steadily with acceleration \\(a\\). After time \\(t\\) its speed is \\(v = u + at\\). Make \\(u\\) the subject.",
    "options": [
      {
        "text": "\\(u = v − at\\)",
        "correct": true,
        "feedback": "Correct. Subtract at from both sides: \\(u = v − at\\)."
      },
      {
        "text": "\\(u = v + at\\)",
        "correct": false,
        "feedback": "Chose \\(u = v + at\\), getting the sign wrong. To undo + \\(at\\), subtract at from both sides.",
        "misconceptionId": "G9-SIGN:d17-B"
      },
      {
        "text": "\\(u = at − v\\)",
        "correct": false,
        "feedback": "Chose \\(u = at − v\\), writing the terms in the wrong order. \\(u = v − at\\), which is not the same as \\(at − v\\).",
        "misconceptionId": "G9-OTHER:d17-C"
      },
      {
        "text": "\\(u = v − a − t\\)",
        "correct": false,
        "feedback": "Chose \\(u = v − a − t\\), treating at as two separate terms. \\(at\\) is one term, \\(a\\) multiplied by \\(t\\), so it is subtracted as a whole.",
        "misconceptionId": "G9-OTHER:d17-D"
      }
    ],
    "backward": "Expressions and formulae, from Stage 9 (S9-Ch2) (substituting into formulae).",
    "forward": "Later in this chapter you use the same steps for formulae with a square or a root.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d17-B",
        "description": "Chose \\(u = v + at\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "To undo + \\(at\\), subtract at from both sides."
      },
      {
        "misconceptionId": "G9-OTHER:d17-C",
        "description": "Chose \\(u = at − v\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Writing the terms in the wrong order.",
        "remediation": "\\(u = v − at\\), which is not the same as \\(at − v\\)."
      },
      {
        "misconceptionId": "G9-OTHER:d17-D",
        "description": "Chose \\(u = v − a − t\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Treating at as two separate terms.",
        "remediation": "\\(at\\) is one term, \\(a\\) multiplied by \\(t\\), so it is subtracted as a whole."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "question": "Make \\(x\\) the subject of \\(y = \\sqrt{x − 5}\\).",
    "options": [
      {
        "text": "\\(x = y^{2} + 5\\)",
        "correct": true,
        "feedback": "Correct. Square both sides: \\(y^{2} = x − 5\\). Add \\(5\\) on both sides: \\(x = y^{2} + 5\\)."
      },
      {
        "text": "\\(x = \\sqrt{y} + 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y} + 5\\), taking the square root of \\(y\\) instead of squaring. A square root is undone by squaring.",
        "misconceptionId": "G9-OPSWAP:d18-B"
      },
      {
        "text": "\\(x = (y + 5)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = (y + 5)^{2}\\), subtracting \\(5\\) before squaring. The \\(5\\) is inside the root, so square both sides first.",
        "misconceptionId": "G9-WRONGOP:d18-C"
      },
      {
        "text": "\\(x = y^{2} + 25\\)",
        "correct": false,
        "feedback": "Chose \\(x = y^{2} + 25\\), squaring the \\(5\\) as well, so \\(y^{2} = x − 25\\) and \\(x = y^{2} + 25\\). Only the square root is undone: \\(y^{2} = x − 5\\), so \\(x = y^{2} + 5\\).",
        "misconceptionId": "G9-WRONGOP:d18-D"
      }
    ],
    "backward": "Square roots and squaring (Ch1).",
    "forward": "In a later chapter you rearrange to find the inverse of a function.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d18-B",
        "description": "Chose \\(x = \\sqrt{y} + 5\\)",
        "rootCause": "Wrong Operation Substituted — Taking the square root of \\(y\\) instead of squaring.",
        "remediation": "A square root is undone by squaring."
      },
      {
        "misconceptionId": "G9-WRONGOP:d18-C",
        "description": "Chose \\(x = (y + 5)^{2}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(5\\) before squaring.",
        "remediation": "The \\(5\\) is inside the root, so square both sides first."
      },
      {
        "misconceptionId": "G9-WRONGOP:d18-D",
        "description": "Chose \\(x = y^{2} + 25\\)",
        "rootCause": "Wrong Operation Substituted — Squaring the \\(5\\) as well, so \\(y^{2} = x − 25\\) and \\(x = y^{2} + 25\\).",
        "remediation": "Only the square root is undone: \\(y^{2} = x − 5\\), so \\(x = y^{2} + 5\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Which of these is a correct simplification?",
    "options": [
      {
        "text": "\\(\\frac{4x + 5}{4} = x + 5\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4x + 5}{4} = x + 5\\), dividing only the first term by \\(4\\). Every term on the top must be divided by \\(4\\).",
        "misconceptionId": "G9-PARTIAL:d19-A"
      },
      {
        "text": "\\(\\frac{x + 4}{4} = x\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 4}{4} = x\\), cancelling the \\(4\\) on the bottom with the \\(4\\) in the sum on the top. Only a factor of the whole top can be cancelled, and \\(4\\) is not a factor of \\(x + 4\\).",
        "misconceptionId": "G9-CANCEL:d19-B"
      },
      {
        "text": "\\(\\frac{x^{2} + 4x}{x} = x + 4\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{x^{2} + 4x}{x} = x + 4\\) is true: take the factor \\(x\\) out of the top, then cancel. In each wrong line a term, not a factor, was cancelled, or only part of the top was divided."
      },
      {
        "text": "\\(\\frac{x + 4}{x + 5} = \\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 4}{x + 5} = \\frac{4}{5}\\), cancelling the \\(x\\) terms. They are parts of sums, not factors.",
        "misconceptionId": "G9-CANCEL:d19-D"
      }
    ],
    "backward": "Cancelling factors, not terms (Ch2).",
    "forward": "Later in this chapter you test whether a cancelling step is allowed before you write it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d19-A",
        "description": "Chose \\(\\frac{4x + 5}{4} = x + 5\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Dividing only the first term by \\(4\\).",
        "remediation": "Every term on the top must be divided by \\(4\\)."
      },
      {
        "misconceptionId": "G9-CANCEL:d19-B",
        "description": "Chose \\(\\frac{x + 4}{4} = x\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Cancelling the \\(4\\) on the bottom with the \\(4\\) in the sum on the top.",
        "remediation": "Only a factor of the whole top can be cancelled, and \\(4\\) is not a factor of \\(x + 4\\)."
      },
      {
        "misconceptionId": "G9-CANCEL:d19-D",
        "description": "Chose \\(\\frac{x + 4}{x + 5} = \\frac{4}{5}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Cancelling the \\(x\\) terms.",
        "remediation": "They are parts of sums, not factors."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "Which of these is equal to \\((\\frac{x − 7}{x − 1}) ÷ (\\frac{x + 6}{x + 5})\\)?",
    "options": [
      {
        "text": "\\((\\frac{x − 7}{x − 1}) × (\\frac{x + 6}{x + 5})\\)",
        "correct": false,
        "feedback": "Chose \\((\\frac{x − 7}{x − 1}) × (\\frac{x + 6}{x + 5})\\), which multiplies without flipping the second fraction. The second fraction must be turned upside down.",
        "misconceptionId": "G9-INEQUALITY:d20-A"
      },
      {
        "text": "\\((\\frac{x − 7}{x − 1}) × (\\frac{x + 5}{x + 6})\\)",
        "correct": true,
        "feedback": "Correct. Dividing by \\((\\frac{x + 6}{x + 5})\\) means multiplying by its reciprocal \\((\\frac{x + 5}{x + 6})\\), and the first fraction stays as it is. So \\((\\frac{x − 7}{x − 1}) ÷ (\\frac{x + 6}{x + 5}) = (\\frac{x − 7}{x − 1}) × (\\frac{x + 5}{x + 6})\\)."
      },
      {
        "text": "\\((\\frac{x − 1}{x − 7}) × (\\frac{x + 6}{x + 5})\\)",
        "correct": false,
        "feedback": "Chose \\((\\frac{x − 1}{x − 7}) × (\\frac{x + 6}{x + 5})\\), which flips the first fraction instead of the second. Only the fraction you divide by is flipped.",
        "misconceptionId": "G9-INEQUALITY:d20-C"
      },
      {
        "text": "\\((\\frac{x − 1}{x − 7}) × (\\frac{x + 5}{x + 6})\\)",
        "correct": false,
        "feedback": "Chose \\((\\frac{x − 1}{x − 7}) × (\\frac{x + 5}{x + 6})\\), which flips both fractions. Only the second fraction, the one you divide by, is flipped.",
        "misconceptionId": "G9-INEQUALITY:d20-D"
      }
    ],
    "backward": "Dividing by a fraction, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you rewrite a division as a multiplication as the first line of your working.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d20-A",
        "description": "Chose \\((\\frac{x − 7}{x − 1}) × (\\frac{x + 6}{x + 5})\\)",
        "rootCause": "Inequality Direction Reversed — It multiplies without flipping the second fraction.",
        "remediation": "The second fraction must be turned upside down."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d20-C",
        "description": "Chose \\((\\frac{x − 1}{x − 7}) × (\\frac{x + 6}{x + 5})\\)",
        "rootCause": "Inequality Direction Reversed — It flips the first fraction instead of the second.",
        "remediation": "Only the fraction you divide by is flipped."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d20-D",
        "description": "Chose \\((\\frac{x − 1}{x − 7}) × (\\frac{x + 5}{x + 6})\\)",
        "rootCause": "Inequality Direction Reversed — It flips both fractions.",
        "remediation": "Only the second fraction, the one you divide by, is flipped."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "Write \\(\\frac{4x − 1}{x + 5} + \\frac{3x − 2}{x + 5}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{7x − 3}{2x + 10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7x − 3}{2x + 10}\\), adding the bottoms as well as the tops. When the bottoms are already the same, they stay the same.",
        "misconceptionId": "G9-FRACTION:d21-A"
      },
      {
        "text": "\\(\\frac{x + 1}{x + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 1}{x + 5}\\), doing the opposite operation on the tops: the question has +, so the tops must be added.",
        "misconceptionId": "G9-FRACTION:d21-B"
      },
      {
        "text": "\\(\\frac{7x − 3}{x + 5}\\)",
        "correct": true,
        "feedback": "Correct. The bottoms are the same, so combine the tops and keep the bottom: \\(4x − 1 + (3x − 2) = 7x − 3\\). The answer is \\(\\frac{7x − 3}{x + 5}\\)."
      },
      {
        "text": "\\(7x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(7x − 3\\), dropping the bottom \\(x + 5\\). The bottom stays when the tops are combined.",
        "misconceptionId": "G9-FRACTION:d21-D"
      }
    ],
    "backward": "Adding fractions with the same denominator, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you simplify the answer after combining, which uses factorising.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d21-A",
        "description": "Chose \\(\\frac{7x − 3}{2x + 10}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Adding the bottoms as well as the tops.",
        "remediation": "When the bottoms are already the same, they stay the same."
      },
      {
        "misconceptionId": "G9-FRACTION:d21-B",
        "description": "Chose \\(\\frac{x + 1}{x + 5}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Doing the opposite operation on the tops: the question has +, so the tops must be added.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-FRACTION:d21-D",
        "description": "Chose \\(7x − 3\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Dropping the bottom \\(x + 5\\).",
        "remediation": "The bottom stays when the tops are combined."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "Which expression is equal to \\((x + 5)^{2} + 11\\)?",
    "options": [
      {
        "text": "\\(x^{2} + 5x + 36\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 5x + 36\\), getting the middle term as \\(5x\\). \\((x + 5)^{2} = x^{2} + 10x + 25\\), so the middle term is \\(10x\\).",
        "misconceptionId": "G9-MIDDLE:d22-A"
      },
      {
        "text": "\\(x^{2} + 10x + 36\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 5)^{2} = x^{2} + 10x + 25\\), so \\((x + 5)^{2} + 11 = x^{2} + 10x + 36\\)."
      },
      {
        "text": "\\(x^{2} + 36\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 36\\), squaring each term separately and missing the middle term. \\((x + 5)^{2} = x^{2} + 10x + 25\\).",
        "misconceptionId": "G9-MIDDLE:d22-C"
      },
      {
        "text": "\\(x^{2} + 10x + 11\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 10x + 11\\), forgetting the constant \\(25\\) from squaring. \\((x + 5)^{2}\\) has a last term of \\(25\\).",
        "misconceptionId": "G9-INCOMPLETE:d22-D"
      }
    ],
    "backward": "Expanding a squared bracket (Ch2).",
    "forward": "Later in this chapter you check a completed square by expanding it back.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:d22-A",
        "description": "Chose \\(x^{2} + 5x + 36\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Getting the middle term as \\(5x\\).",
        "remediation": "\\((x + 5)^{2} = x^{2} + 10x + 25\\), so the middle term is \\(10x\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:d22-C",
        "description": "Chose \\(x^{2} + 36\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squaring each term separately and missing the middle term.",
        "remediation": "\\((x + 5)^{2} = x^{2} + 10x + 25\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d22-D",
        "description": "Chose \\(x^{2} + 10x + 11\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting the constant \\(25\\) from squaring.",
        "remediation": "\\((x + 5)^{2}\\) has a last term of \\(25\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "Which equation is equivalent to \\(y = 3x + 3\\)?",
    "options": [
      {
        "text": "\\(y + 3 = 3x\\)",
        "correct": false,
        "feedback": "Chose \\(y + 3 = 3x\\), which has the wrong sign. To undo + \\(3\\), do the opposite: subtract \\(3\\) on both sides.",
        "misconceptionId": "G9-SIGN:d23-A"
      },
      {
        "text": "\\(y − 3 = x\\)",
        "correct": false,
        "feedback": "Chose \\(y − 3 = x\\), which has lost the \\(3\\). The \\(3x\\) term stays as \\(3x\\) until both sides are divided by \\(3\\).",
        "misconceptionId": "G9-REARRANGE:d23-B"
      },
      {
        "text": "\\(\\frac{y}{3} − 3 = x\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{y}{3} − 3 = x\\), which divides only \\(y\\) by \\(3\\). The whole of \\(y − 3\\) would have to be divided by \\(3\\).",
        "misconceptionId": "G9-PARTIAL:d23-C"
      },
      {
        "text": "\\(y − 3 = 3x\\)",
        "correct": true,
        "feedback": "Correct. Subtract \\(3\\) on both sides of \\(y = 3x + 3\\): \\(y − 3 = 3x\\). The other equations change the sign, lose the \\(3\\), or divide only one term."
      }
    ],
    "backward": "Solving equations, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter (Ch6) you check a solution by putting it back into the original equation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d23-A",
        "description": "Chose \\(y + 3 = 3x\\)",
        "rootCause": "Sign Error (Negative Numbers) — It has the wrong sign.",
        "remediation": "To undo + \\(3\\), do the opposite: subtract \\(3\\) on both sides."
      },
      {
        "misconceptionId": "G9-REARRANGE:d23-B",
        "description": "Chose \\(y − 3 = x\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It has lost the \\(3\\).",
        "remediation": "The \\(3x\\) term stays as \\(3x\\) until both sides are divided by \\(3\\)."
      },
      {
        "misconceptionId": "G9-PARTIAL:d23-C",
        "description": "Chose \\(\\frac{y}{3} − 3 = x\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It divides only \\(y\\) by \\(3\\).",
        "remediation": "The whole of \\(y − 3\\) would have to be divided by \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "question": "Which equation is equivalent to \\(y = (x + 2)^{2}\\), where \\(x + 2\\) is positive?",
    "options": [
      {
        "text": "\\(\\sqrt{y} = x^{2} + 2\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{y} = x^{2} + 2\\), which squares \\(x\\) on its own. The square root of \\((x + 2)^{2}\\) is \\(x + 2\\).",
        "misconceptionId": "G9-PARTIAL:d24-A"
      },
      {
        "text": "\\(y^{2} = x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y^{2} = x + 2\\), which squares \\(y\\) instead of taking its root. A square is undone by a square root.",
        "misconceptionId": "G9-SURD:d24-B"
      },
      {
        "text": "\\(\\sqrt{y} = x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{y} = x + 4\\), which squares the \\(2\\). The square root of \\((x + 2)^{2}\\) is \\(x + 2\\).",
        "misconceptionId": "G9-OTHER:d24-C"
      },
      {
        "text": "\\(\\sqrt{y} = x + 2\\)",
        "correct": true,
        "feedback": "Correct. Taking the square root of both sides of \\(y = (x + 2)^{2}\\) gives \\(\\sqrt{y} = x + 2\\), using the positive root because \\(x + 2\\) is positive."
      }
    ],
    "backward": "Squares and square roots (Ch1).",
    "forward": "In a later chapter you decide whether a rearranged formula is equivalent by testing values.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d24-A",
        "description": "Chose \\(\\sqrt{y} = x^{2} + 2\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It squares \\(x\\) on its own.",
        "remediation": "The square root of \\((x + 2)^{2}\\) is \\(x + 2\\)."
      },
      {
        "misconceptionId": "G9-SURD:d24-B",
        "description": "Chose \\(y^{2} = x + 2\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It squares \\(y\\) instead of taking its root.",
        "remediation": "A square is undone by a square root."
      },
      {
        "misconceptionId": "G9-OTHER:d24-C",
        "description": "Chose \\(\\sqrt{y} = x + 4\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It squares the \\(2\\).",
        "remediation": "The square root of \\((x + 2)^{2}\\) is \\(x + 2\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Simplify fully \\(\\frac{9x − 27}{15x − 45}\\).",
    "options": [
      {
        "text": "\\(\\frac{3x − 9}{15x − 45}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3x − 9}{15x − 45}\\), dividing the top by \\(3\\) but not the bottom. Whatever you divide the top by, you must divide the bottom by as well.",
        "misconceptionId": "G9-PARTIAL:r1-A"
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(9x − 27 = 9(x − 3)\\). The bottom factorises: \\(15x − 45 = 15(x − 3)\\). The common factor \\(3(x − 3)\\) cancels from the top and the bottom, leaving \\(\\frac{3}{5}\\)."
      },
      {
        "text": "\\(\\frac{5}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{3}\\), writing the answer upside down. The top of the answer is what is left of the numerator, not of the denominator.",
        "misconceptionId": "G9-FRACTION:r1-C"
      },
      {
        "text": "\\(\\frac{9(x − 3)}{15(x − 3)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9(x − 3)}{15(x − 3)}\\), factorising correctly but not cancelling the common factor \\(3(x − 3)\\). The fraction is not fully simplified.",
        "misconceptionId": "G9-FACTORISE:r1-D"
      }
    ],
    "backward": "Taking out a common factor (Ch2).",
    "forward": "Later in this chapter you recognise the same bracket on a top and a bottom when it is hidden inside a quadratic.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:r1-A",
        "description": "Chose \\(\\frac{3x − 9}{15x − 45}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Dividing the top by \\(3\\) but not the bottom.",
        "remediation": "Whatever you divide the top by, you must divide the bottom by as well."
      },
      {
        "misconceptionId": "G9-FRACTION:r1-C",
        "description": "Chose \\(\\frac{5}{3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Writing the answer upside down.",
        "remediation": "The top of the answer is what is left of the numerator, not of the denominator."
      },
      {
        "misconceptionId": "G9-FACTORISE:r1-D",
        "description": "Chose \\(\\frac{9(x − 3)}{15(x − 3)}\\)",
        "rootCause": "Factorisation Not Finished — Factorising correctly but not cancelling the common factor \\(3(x − 3)\\).",
        "remediation": "The fraction is not fully simplified."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Simplify fully \\(\\frac{6x^{2} + 15x}{15x}\\).",
    "options": [
      {
        "text": "\\(\\frac{6x^{2} + 5}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6x^{2} + 5}{5}\\), dividing only the last term of the top by \\(3x\\). Every term on the top must be divided by \\(3x\\).",
        "misconceptionId": "G9-FRACTION:r2-A"
      },
      {
        "text": "\\(\\frac{3x(2x + 5)}{15x}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3x(2x + 5)}{15x}\\), factorising correctly but not cancelling the common factor \\(3x\\). The fraction is not fully simplified.",
        "misconceptionId": "G9-FACTORISE:r2-B"
      },
      {
        "text": "\\(\\frac{2x + 5}{5}\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(6x^{2} + 15x = 3x(2x + 5)\\). The common factor \\(3x\\) cancels from the top and the bottom, leaving \\(\\frac{2x + 5}{5}\\)."
      },
      {
        "text": "\\(\\frac{5}{2x + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{2x + 5}\\), writing the answer upside down. The top of the answer is what is left of the numerator, not of the denominator.",
        "misconceptionId": "G9-FRACTION:r2-D"
      }
    ],
    "backward": "Taking out a common factor (Ch2).",
    "forward": "Later in this chapter you factorise tops and bottoms that are quadratics and cancel whole brackets.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:r2-A",
        "description": "Chose \\(\\frac{6x^{2} + 5}{5}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Dividing only the last term of the top by \\(3x\\).",
        "remediation": "Every term on the top must be divided by \\(3x\\)."
      },
      {
        "misconceptionId": "G9-FACTORISE:r2-B",
        "description": "Chose \\(\\frac{3x(2x + 5)}{15x}\\)",
        "rootCause": "Factorisation Not Finished — Factorising correctly but not cancelling the common factor \\(3x\\).",
        "remediation": "The fraction is not fully simplified."
      },
      {
        "misconceptionId": "G9-FRACTION:r2-D",
        "description": "Chose \\(\\frac{5}{2x + 5}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Writing the answer upside down.",
        "remediation": "The top of the answer is what is left of the numerator, not of the denominator."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "Which of these is equal to \\((\\frac{x + 5}{x − 6}) ÷ (\\frac{x − 2}{x + 2})\\)?",
    "options": [
      {
        "text": "\\((\\frac{x + 5}{x − 6}) × (\\frac{x + 2}{x − 2})\\)",
        "correct": true,
        "feedback": "Correct. Dividing by \\((\\frac{x − 2}{x + 2})\\) means multiplying by its reciprocal \\((\\frac{x + 2}{x − 2})\\), and the first fraction stays as it is. So \\((\\frac{x + 5}{x − 6}) ÷ (\\frac{x − 2}{x + 2}) = (\\frac{x + 5}{x − 6}) × (\\frac{x + 2}{x − 2})\\)."
      },
      {
        "text": "\\((\\frac{x + 5}{x − 6}) × (\\frac{x − 2}{x + 2})\\)",
        "correct": false,
        "feedback": "Chose \\((\\frac{x + 5}{x − 6}) × (\\frac{x − 2}{x + 2})\\), which multiplies without flipping the second fraction. The second fraction must be turned upside down.",
        "misconceptionId": "G9-INEQUALITY:r3-B"
      },
      {
        "text": "\\((\\frac{x − 6}{x + 5}) × (\\frac{x − 2}{x + 2})\\)",
        "correct": false,
        "feedback": "Chose \\((\\frac{x − 6}{x + 5}) × (\\frac{x − 2}{x + 2})\\), which flips the first fraction instead of the second. Only the fraction you divide by is flipped.",
        "misconceptionId": "G9-INEQUALITY:r3-C"
      },
      {
        "text": "\\((\\frac{x − 6}{x + 5}) × (\\frac{x + 2}{x − 2})\\)",
        "correct": false,
        "feedback": "Chose \\((\\frac{x − 6}{x + 5}) × (\\frac{x + 2}{x − 2})\\), which flips both fractions. Only the second fraction, the one you divide by, is flipped.",
        "misconceptionId": "G9-INEQUALITY:r3-D"
      }
    ],
    "backward": "Dividing by a fraction, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you rewrite a division as a multiplication as the first line of your working.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:r3-B",
        "description": "Chose \\((\\frac{x + 5}{x − 6}) × (\\frac{x − 2}{x + 2})\\)",
        "rootCause": "Inequality Direction Reversed — It multiplies without flipping the second fraction.",
        "remediation": "The second fraction must be turned upside down."
      },
      {
        "misconceptionId": "G9-INEQUALITY:r3-C",
        "description": "Chose \\((\\frac{x − 6}{x + 5}) × (\\frac{x − 2}{x + 2})\\)",
        "rootCause": "Inequality Direction Reversed — It flips the first fraction instead of the second.",
        "remediation": "Only the fraction you divide by is flipped."
      },
      {
        "misconceptionId": "G9-INEQUALITY:r3-D",
        "description": "Chose \\((\\frac{x − 6}{x + 5}) × (\\frac{x + 2}{x − 2})\\)",
        "rootCause": "Inequality Direction Reversed — It flips both fractions.",
        "remediation": "Only the second fraction, the one you divide by, is flipped."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "To divide by \\(\\frac{x − 1}{x + 6}\\), what do you multiply by?",
    "options": [
      {
        "text": "\\(\\frac{x − 1}{x + 6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 1}{x + 6}\\), which leaves the fraction unchanged. Dividing by a fraction means multiplying by its reciprocal, so the top and bottom must swap places.",
        "misconceptionId": "G9-FRACTION:r4-A"
      },
      {
        "text": "\\(\\frac{x + 6}{x − 1}\\)",
        "correct": true,
        "feedback": "Correct. The reciprocal of \\(\\frac{x − 1}{x + 6}\\) is \\(\\frac{x + 6}{x − 1}\\): the top and the bottom swap places and nothing else changes. Dividing by \\(\\frac{x − 1}{x + 6}\\) is the same as multiplying by this reciprocal."
      },
      {
        "text": "\\(\\frac{x − 6}{x + 1}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 6}{x + 1}\\), which swaps the top and bottom but also changes the signs inside the brackets. The reciprocal swaps the two expressions and keeps each one unchanged.",
        "misconceptionId": "G9-FRACTION:r4-C"
      },
      {
        "text": "\\(−\\frac{x + 6}{x − 1}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{x + 6}{x − 1}\\), which has an extra minus sign. The reciprocal of a fraction has the same sign as the fraction.",
        "misconceptionId": "G9-SIGN:r4-D"
      }
    ],
    "backward": "Dividing by a fraction, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you spot, without working it out, what a division needs before it can be cancelled.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:r4-A",
        "description": "Chose \\(\\frac{x − 1}{x + 6}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It leaves the fraction unchanged.",
        "remediation": "Dividing by a fraction means multiplying by its reciprocal, so the top and bottom must swap places."
      },
      {
        "misconceptionId": "G9-FRACTION:r4-C",
        "description": "Chose \\(\\frac{x − 6}{x + 1}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It swaps the top and bottom but also changes the signs inside the brackets.",
        "remediation": "The reciprocal swaps the two expressions and keeps each one unchanged."
      },
      {
        "misconceptionId": "G9-SIGN:r4-D",
        "description": "Chose \\(−\\frac{x + 6}{x − 1}\\)",
        "rootCause": "Sign Error (Negative Numbers) — It has an extra minus sign.",
        "remediation": "The reciprocal of a fraction has the same sign as the fraction."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "Write \\(\\frac{3x − 5}{x − 5} − \\frac{2x − 7}{x − 5}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{x − 12}{x − 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 12}{x − 5}\\), subtracting only the first term of \\(2x − 7\\). The minus must apply to every term of the second top, so every sign in it changes.",
        "misconceptionId": "G9-PARTIAL:r5-A"
      },
      {
        "text": "\\(\\frac{x + 2}{x − 5}\\)",
        "correct": true,
        "feedback": "Correct. The bottoms are the same, so combine the tops and keep the bottom: \\(3x − 5 − (2x − 7) = x + 2\\). The answer is \\(\\frac{x + 2}{x − 5}\\)."
      },
      {
        "text": "\\(\\frac{5x − 12}{x − 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5x − 12}{x − 5}\\), doing the opposite operation on the tops: the question has −, so the tops must be subtracted.",
        "misconceptionId": "G9-FRACTION:r5-C"
      },
      {
        "text": "\\(\\frac{x + 2}{2x − 10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 2}{2x − 10}\\), adding the bottoms as well as the tops. When the bottoms are already the same, they stay the same.",
        "misconceptionId": "G9-FRACTION:r5-D"
      }
    ],
    "backward": "Adding and subtracting fractions with the same denominator, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you simplify the answer after combining, which uses factorising.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:r5-A",
        "description": "Chose \\(\\frac{x − 12}{x − 5}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Subtracting only the first term of \\(2x − 7\\).",
        "remediation": "The minus must apply to every term of the second top, so every sign in it changes."
      },
      {
        "misconceptionId": "G9-FRACTION:r5-C",
        "description": "Chose \\(\\frac{5x − 12}{x − 5}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Doing the opposite operation on the tops: the question has −, so the tops must be subtracted.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-FRACTION:r5-D",
        "description": "Chose \\(\\frac{x + 2}{2x − 10}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Adding the bottoms as well as the tops.",
        "remediation": "When the bottoms are already the same, they stay the same."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "Write \\(\\frac{1}{4x} + \\frac{7}{6x}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{34x}{24x^{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{34x}{24x^{2}}\\), using the product of the bottoms as the common denominator. This gives a fraction equal to the answer, but a smaller common denominator, \\(12x\\), exists, so the answer is not fully simplified.",
        "misconceptionId": "G9-FRACTION:r6-A"
      },
      {
        "text": "\\(\\frac{8}{10x}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{10x}\\), combining the tops and combining the bottoms. Fractions with different bottoms cannot be combined like this: they need a common denominator first.",
        "misconceptionId": "G9-FRACTION:r6-B"
      },
      {
        "text": "\\(\\frac{10}{12x}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{12x}\\), multiplying the first top by \\(3\\) but not the second top by what its bottom needed. Both tops must be scaled.",
        "misconceptionId": "G9-PARTIAL:r6-C"
      },
      {
        "text": "\\(\\frac{17}{12x}\\)",
        "correct": true,
        "feedback": "Correct. The common denominator is \\(12x\\). Rewrite both fractions over it: the first top is multiplied by \\(3\\) and the second top is multiplied by \\(2\\). Then add the tops: \\(\\frac{17}{12x}\\)."
      }
    ],
    "backward": "Finding a common multiple of two numbers, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you use a common denominator when one of the bottoms is a bracket.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:r6-A",
        "description": "Chose \\(\\frac{34x}{24x^{2}}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Using the product of the bottoms as the common denominator.",
        "remediation": "This gives a fraction equal to the answer, but a smaller common denominator, \\(12x\\), exists, so the answer is not fully simplified."
      },
      {
        "misconceptionId": "G9-FRACTION:r6-B",
        "description": "Chose \\(\\frac{8}{10x}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Combining the tops and combining the bottoms.",
        "remediation": "Fractions with different bottoms cannot be combined like this: they need a common denominator first."
      },
      {
        "misconceptionId": "G9-PARTIAL:r6-C",
        "description": "Chose \\(\\frac{10}{12x}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplying the first top by \\(3\\) but not the second top by what its bottom needed.",
        "remediation": "Both tops must be scaled."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "Which expression is equal to \\((x + 5)^{2} − 9\\)?",
    "options": [
      {
        "text": "\\(x^{2} + 16\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 16\\), squaring each term separately and missing the middle term. \\((x + 5)^{2} = x^{2} + 10x + 25\\).",
        "misconceptionId": "G9-MIDDLE:r7-A"
      },
      {
        "text": "\\(x^{2} + 5x + 16\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 5x + 16\\), getting the middle term as \\(5x\\). \\((x + 5)^{2} = x^{2} + 10x + 25\\), so the middle term is \\(10x\\).",
        "misconceptionId": "G9-MIDDLE:r7-B"
      },
      {
        "text": "\\(x^{2} + 10x + 16\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 5)^{2} = x^{2} + 10x + 25\\), so \\((x + 5)^{2} − 9 = x^{2} + 10x + 16\\)."
      },
      {
        "text": "\\(x^{2} + 10x − 34\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 10x − 34\\), getting the sign of \\(25\\) wrong. A square is positive, so \\((x + 5)^{2}\\) ends with +\\(25\\).",
        "misconceptionId": "G9-SIGN:r7-D"
      }
    ],
    "backward": "Expanding a squared bracket (Ch2).",
    "forward": "Later in this chapter you check a completed square by expanding it back.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:r7-A",
        "description": "Chose \\(x^{2} + 16\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squaring each term separately and missing the middle term.",
        "remediation": "\\((x + 5)^{2} = x^{2} + 10x + 25\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:r7-B",
        "description": "Chose \\(x^{2} + 5x + 16\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Getting the middle term as \\(5x\\).",
        "remediation": "\\((x + 5)^{2} = x^{2} + 10x + 25\\), so the middle term is \\(10x\\)."
      },
      {
        "misconceptionId": "G9-SIGN:r7-D",
        "description": "Chose \\(x^{2} + 10x − 34\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign of \\(25\\) wrong.",
        "remediation": "A square is positive, so \\((x + 5)^{2}\\) ends with +\\(25\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "\\(x^{2} − 4x + 9 = (x − 2)^{2} + 5\\). What is the minimum value of \\(x^{2} − 4x + 9\\)?",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), the value of \\(x\\) where the minimum occurs. The question asks for the minimum value of the expression, which is \\(5\\).",
        "misconceptionId": "G9-WRONGQ:r8-A"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. \\((x − 2)^{2}\\) is never negative and is \\(0\\) when \\(x = 2\\). So the least value of \\(x^{2} − 4x + 9\\) is the number added at the end: \\(5\\)."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\), the original constant term. The completed square has a different constant, \\(5\\), and that is the minimum value.",
        "misconceptionId": "G9-DEGREE:r8-C"
      },
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\), the number in the bracket. The minimum value is the number added at the end, \\(5\\).",
        "misconceptionId": "G9-TURNING:r8-D"
      }
    ],
    "backward": "Squares are never negative (Ch1).",
    "forward": "Later in this chapter you find greatest values as well as least values.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r8-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Wrong Value Reported — The value of \\(x\\) where the minimum occurs.",
        "remediation": "The question asks for the minimum value of the expression, which is \\(5\\)."
      },
      {
        "misconceptionId": "G9-DEGREE:r8-C",
        "description": "Chose \\(9\\)",
        "rootCause": "Coefficient, Term or Degree Misread — The original constant term.",
        "remediation": "The completed square has a different constant, \\(5\\), and that is the minimum value."
      },
      {
        "misconceptionId": "G9-TURNING:r8-D",
        "description": "Chose \\(−2\\)",
        "rootCause": "Turning Point Misidentified on a Graph — The number in the bracket.",
        "remediation": "The minimum value is the number added at the end, \\(5\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "Which equation is equivalent to \\(y = 5x − 4\\)?",
    "options": [
      {
        "text": "\\(y + 4 = 5x\\)",
        "correct": true,
        "feedback": "Correct. Add \\(4\\) on both sides of \\(y = 5x − 4\\): \\(y + 4 = 5x\\). The other equations change the sign, lose the \\(5\\), or divide only one term."
      },
      {
        "text": "\\(y + 4 = x\\)",
        "correct": false,
        "feedback": "Chose \\(y + 4 = x\\), which has lost the \\(5\\). The \\(5x\\) term stays as \\(5x\\) until both sides are divided by \\(5\\).",
        "misconceptionId": "G9-REARRANGE:r9-B"
      },
      {
        "text": "\\(\\frac{y}{5} + 4 = x\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{y}{5} + 4 = x\\), which divides only \\(y\\) by \\(5\\). The whole of \\(y + 4\\) would have to be divided by \\(5\\).",
        "misconceptionId": "G9-PARTIAL:r9-C"
      },
      {
        "text": "\\(y − 4 = 5x\\)",
        "correct": false,
        "feedback": "Chose \\(y − 4 = 5x\\), which has the wrong sign. To undo − \\(4\\), do the opposite: add \\(4\\) on both sides.",
        "misconceptionId": "G9-SIGN:r9-D"
      }
    ],
    "backward": "Solving equations, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter (Ch6) you check a solution by putting it back into the original equation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:r9-B",
        "description": "Chose \\(y + 4 = x\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It has lost the \\(5\\).",
        "remediation": "The \\(5x\\) term stays as \\(5x\\) until both sides are divided by \\(5\\)."
      },
      {
        "misconceptionId": "G9-PARTIAL:r9-C",
        "description": "Chose \\(\\frac{y}{5} + 4 = x\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It divides only \\(y\\) by \\(5\\).",
        "remediation": "The whole of \\(y + 4\\) would have to be divided by \\(5\\)."
      },
      {
        "misconceptionId": "G9-SIGN:r9-D",
        "description": "Chose \\(y − 4 = 5x\\)",
        "rootCause": "Sign Error (Negative Numbers) — It has the wrong sign.",
        "remediation": "To undo − \\(4\\), do the opposite: add \\(4\\) on both sides."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "Rearrange \\(y = \\frac{x + 5}{6}\\) to make \\(x\\) the subject.",
    "options": [
      {
        "text": "\\(x = y − 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = y − 5\\), forgetting to multiply by \\(6\\). Multiply both sides by \\(6\\): \\(6y = x + 5\\).",
        "misconceptionId": "G9-INCOMPLETE:r10-A"
      },
      {
        "text": "\\(x = 6y + 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = 6y + 5\\), getting the sign wrong. After multiplying both sides by \\(6\\), \\(6y = x + 5\\), so \\(5\\) is subtracted.",
        "misconceptionId": "G9-SIGN:r10-B"
      },
      {
        "text": "\\(x = \\frac{y − 5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{y − 5}{6}\\), dividing by \\(6\\) instead of multiplying. The \\(6\\) is under \\(x + 5\\), so it is undone by multiplying by \\(6\\).",
        "misconceptionId": "G9-OPSWAP:r10-C"
      },
      {
        "text": "\\(x = 6y − 5\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides by \\(6\\): \\(6y = x + 5\\). Then subtract \\(5\\) on both sides: \\(x = 6y − 5\\)."
      }
    ],
    "backward": "Solving equations, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter you rearrange formulae where the fraction has a bracket on top.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r10-A",
        "description": "Chose \\(x = y − 5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to multiply by \\(6\\).",
        "remediation": "Multiply both sides by \\(6\\): \\(6y = x + 5\\)."
      },
      {
        "misconceptionId": "G9-SIGN:r10-B",
        "description": "Chose \\(x = 6y + 5\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "After multiplying both sides by \\(6\\), \\(6y = x + 5\\), so \\(5\\) is subtracted."
      },
      {
        "misconceptionId": "G9-OPSWAP:r10-C",
        "description": "Chose \\(x = \\frac{y − 5}{6}\\)",
        "rootCause": "Wrong Operation Substituted — Dividing by \\(6\\) instead of multiplying.",
        "remediation": "The \\(6\\) is under \\(x + 5\\), so it is undone by multiplying by \\(6\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "question": "Which equation is equivalent to \\(y = (x + 8)^{2}\\), where \\(x + 8\\) is positive?",
    "options": [
      {
        "text": "\\(\\sqrt{y} = x^{2} + 8\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{y} = x^{2} + 8\\), which squares \\(x\\) on its own. The square root of \\((x + 8)^{2}\\) is \\(x + 8\\).",
        "misconceptionId": "G9-PARTIAL:r11-A"
      },
      {
        "text": "\\(y^{2} = x + 8\\)",
        "correct": false,
        "feedback": "Chose \\(y^{2} = x + 8\\), which squares \\(y\\) instead of taking its root. A square is undone by a square root.",
        "misconceptionId": "G9-SURD:r11-B"
      },
      {
        "text": "\\(\\sqrt{y} = x + 8\\)",
        "correct": true,
        "feedback": "Correct. Taking the square root of both sides of \\(y = (x + 8)^{2}\\) gives \\(\\sqrt{y} = x + 8\\), using the positive root because \\(x + 8\\) is positive."
      },
      {
        "text": "\\(\\sqrt{y} = x + 64\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{y} = x + 64\\), which squares the \\(8\\). The square root of \\((x + 8)^{2}\\) is \\(x + 8\\).",
        "misconceptionId": "G9-OTHER:r11-D"
      }
    ],
    "backward": "Squares and square roots (Ch1).",
    "forward": "In a later chapter you decide whether a rearranged formula is equivalent by testing values.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:r11-A",
        "description": "Chose \\(\\sqrt{y} = x^{2} + 8\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It squares \\(x\\) on its own.",
        "remediation": "The square root of \\((x + 8)^{2}\\) is \\(x + 8\\)."
      },
      {
        "misconceptionId": "G9-SURD:r11-B",
        "description": "Chose \\(y^{2} = x + 8\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It squares \\(y\\) instead of taking its root.",
        "remediation": "A square is undone by a square root."
      },
      {
        "misconceptionId": "G9-OTHER:r11-D",
        "description": "Chose \\(\\sqrt{y} = x + 64\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It squares the \\(8\\).",
        "remediation": "The square root of \\((x + 8)^{2}\\) is \\(x + 8\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "question": "Make \\(x\\) the subject of \\(y = \\sqrt{x − 1}\\).",
    "options": [
      {
        "text": "\\(x = (y + 1)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = (y + 1)^{2}\\), subtracting \\(1\\) before squaring. The \\(1\\) is inside the root, so square both sides first.",
        "misconceptionId": "G9-WRONGOP:r12-A"
      },
      {
        "text": "\\(x = y^{2} − 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = y^{2} − 1\\), getting the sign wrong. To undo − \\(1\\), do the opposite: add \\(1\\).",
        "misconceptionId": "G9-SIGN:r12-B"
      },
      {
        "text": "\\(x = y^{2} + 1\\)",
        "correct": true,
        "feedback": "Correct. Square both sides: \\(y^{2} = x − 1\\). Add \\(1\\) on both sides: \\(x = y^{2} + 1\\)."
      },
      {
        "text": "\\(x = \\sqrt{y} + 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y} + 1\\), taking the square root of \\(y\\) instead of squaring. A square root is undone by squaring.",
        "misconceptionId": "G9-OPSWAP:r12-D"
      }
    ],
    "backward": "Square roots and squaring (Ch1).",
    "forward": "In a later chapter you rearrange to find the inverse of a function.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r12-A",
        "description": "Chose \\(x = (y + 1)^{2}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(1\\) before squaring.",
        "remediation": "The \\(1\\) is inside the root, so square both sides first."
      },
      {
        "misconceptionId": "G9-SIGN:r12-B",
        "description": "Chose \\(x = y^{2} − 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "To undo − \\(1\\), do the opposite: add \\(1\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:r12-D",
        "description": "Chose \\(x = \\sqrt{y} + 1\\)",
        "rootCause": "Wrong Operation Substituted — Taking the square root of \\(y\\) instead of squaring.",
        "remediation": "A square root is undone by squaring."
      }
    ]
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
  title: "Algebraic Fractions and Rearranging Formulae — Core Fluency",
  subtitle: "Grade 9 · Level 1 · Core Fluency",
  description: "Simplifying, multiplying, dividing, adding and subtracting algebraic fractions, completing the square, and changing the subject of a formula — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with these skills: simplifying algebraic fractions, multiplying and dividing them, adding and subtracting them, completing the square, changing the subject of a formula, and formulae with roots or with the subject in two places. No calculator is needed. For each question, ask yourself first what kind of fraction or formula you are looking at, then work it out on paper before you choose. If a question feels awkward, that tells us exactly where to look next, so it is useful, not a failure.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
