// Algebraic Fractions and Rearranging Formulae — Grade 9, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-algebraic-fractions-rearranging-formulae-level-2.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch3AlgebraicFractionsRearrangingFormulaeL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-3-algebraic-fractions-rearranging-formulae";
const CHAPTER_NAME = "Algebraic Fractions and Rearranging Formulae";
const LEVEL = 2;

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
    "question": "Simplify fully \\(\\frac{9x}{18x^{3}}\\).",
    "options": [
      {
        "text": "\\(\\frac{1}{2x^{2}}\\)",
        "correct": true,
        "feedback": "Correct. Divide the top and the bottom by their highest common factor \\(9x\\): the numbers become \\(1\\) and \\(2\\), and \\(x ÷ x^{3}\\) leaves \\(x^{2}\\) on the bottom. The answer is \\(\\frac{1}{2x^{2}}\\)."
      },
      {
        "text": "\\(\\frac{9}{18x^{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{18x^{2}}\\), cancelling the powers of \\(x\\) but not the numbers \\(9\\) and \\(18\\), which have the common factor \\(9\\). The fraction is not fully simplified."
      },
      {
        "text": "\\(\\frac{1}{2x^{4}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2x^{4}}\\), adding the powers, \\(1 + 3 = 4\\), instead of subtracting them. Dividing \\(x\\) by \\(x^{3}\\) subtracts the powers."
      },
      {
        "text": "\\(\\frac{1}{2x^{3}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2x^{3}}\\), keeping \\(x^{3}\\) as it was, as if the single \\(x\\) did not cancel. One \\(x\\) cancels, so the power is \\(2\\)."
      }
    ],
    "retryHint": "Divide the numbers first. Then subtract the powers of \\(x\\): the bottom has more \\(x\\), so some \\(x\\) stays on the bottom.",
    "backward": "The laws of indices for dividing powers (Ch1).",
    "forward": "Later in this chapter you meet fractions where the bracket left over sits on the bottom after cancelling."
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "Simplify fully \\((\\frac{x − 4}{x − 6}) × (\\frac{x − 6}{x − 3})\\).",
    "options": [
      {
        "text": "\\(\\frac{(x − 4)(x − 6)}{(x − 6)(x − 3)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 4)(x − 6)}{(x − 6)(x − 3)}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified."
      },
      {
        "text": "\\(\\frac{x − 4}{x − 3}\\)",
        "correct": true,
        "feedback": "Correct. Multiply across: \\(\\frac{(x − 4)(x − 6)}{(x − 6)(x − 3)}\\). Then cancel the common factors to get \\(\\frac{x − 4}{x − 3}\\)."
      },
      {
        "text": "\\(\\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{3}\\), cancelling the \\(x\\) terms. They are parts of brackets, so only whole brackets can be cancelled."
      },
      {
        "text": "\\(\\frac{x + 4}{x − 3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 4}{x − 3}\\), getting a sign wrong in the bracket that is left on the top. The bracket left is \\((x − 4)\\)."
      }
    ],
    "retryHint": "Look for a bracket on a top that matches a bracket on the bottom of the other fraction, and cancel it before you multiply.",
    "backward": "Fractions, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you do the same with quadratics that have to be factorised first."
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "Write \\(x^{2} − 2x − 4\\) in the form \\((x + p)^{2} + q\\).",
    "options": [
      {
        "text": "\\((x − 2)^{2} − 8\\)",
        "correct": false,
        "feedback": "Chose \\((x − 2)^{2} − 8\\), using \\(−2\\) in the bracket instead of half of it. The number in the bracket is half the number in front of \\(x\\), which is \\(−1\\). Expanding gives \\(x^{2} − 4x − 4\\), not the original."
      },
      {
        "text": "\\((x − 1)^{2} + 5\\)",
        "correct": false,
        "feedback": "Chose \\((x − 1)^{2} + 5\\), getting the sign of the last number wrong. \\(−4 − 1 = −5\\), so the constant after the bracket is \\(−5\\). Expanding gives \\(x^{2} − 2x + 6\\), not the original."
      },
      {
        "text": "\\((x − 1)^{2} − 5\\)",
        "correct": true,
        "feedback": "Correct. Half of \\(−2\\) is \\(−1\\), so write \\((x − 1)^{2}\\). This equals \\(x^{2} − 2x + 1\\), which has an extra \\(1\\). Take it away: \\(x^{2} − 2x − 4 = (x − 1)^{2} − 5\\)."
      },
      {
        "text": "\\((x + 1)^{2} − 5\\)",
        "correct": false,
        "feedback": "Chose \\((x + 1)^{2} − 5\\), getting the sign of the number in the bracket wrong. The bracket is \\((x − 1)\\), because \\(−2\\) is the number in front of \\(x\\) and half of it is \\(−1\\). Expanding gives \\(x^{2} + 2x − 4\\), not the original."
      }
    ],
    "retryHint": "Halve the number in front of \\(x\\). Put it in the bracket. Take its square away from the constant term.",
    "backward": "Squaring a bracket (Ch2).",
    "forward": "Later in this chapter you complete the square when the number in front of \\(x\\) is odd."
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "Make \\(x\\) the subject of \\(y = 1 − 2x\\).",
    "options": [
      {
        "text": "\\(x = \\frac{1 − y}{2}\\)",
        "correct": true,
        "feedback": "Correct. Add \\(2x\\) to both sides: \\(2x + y = 1\\). Subtract \\(y\\) from both sides: \\(2x = 1 − y\\). Divide by \\(2\\): \\(x = \\frac{1 − y}{2}\\)."
      },
      {
        "text": "\\(x = 1 − \\frac{y}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1 − \\frac{y}{2}\\), dividing only \\(y\\) by \\(2\\). The whole of \\(1 − y\\) must be divided by \\(2\\)."
      },
      {
        "text": "\\(x = \\frac{y − 1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{y − 1}{2}\\), writing \\(y − 1\\) instead of \\(1 − y\\). From \\(y = 1 − 2x\\), the equation \\(2x = 1 − y\\) is the result, so the top is \\(1 − y\\)."
      },
      {
        "text": "\\(x = 1 − y\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1 − y\\), forgetting to divide by \\(2\\). The equation \\(2x = 1 − y\\) must be divided by \\(2\\)."
      }
    ],
    "retryHint": "Subtract the constant from both sides first. Then divide both sides by the number in front of \\(x\\), keeping the minus sign.",
    "backward": "Solving equations, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter (Ch6) you solve equations where the unknown has a negative coefficient."
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "Write \\(\\frac{4}{x − 7} − \\frac{1}{x − 2}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{3x − 15}{(x − 7)(x − 2)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3x − 15}{(x − 7)(x − 2)}\\), subtracting only the first term of \\(x − 7\\). The minus must apply to every term of the second top, so the signs of all its terms change."
      },
      {
        "text": "\\(\\frac{3x − 1}{(x − 7)(x − 2)}\\)",
        "correct": true,
        "feedback": "Correct. The common denominator is \\((x − 7)(x − 2)\\). Rewrite both fractions over it: the first top is multiplied by \\((x − 2)\\) and the second top is multiplied by \\((x − 7)\\). Then subtract the tops, taking care with every sign: \\(\\frac{3x − 1}{(x − 7)(x − 2)}\\)."
      },
      {
        "text": "\\(\\frac{4x − 9}{(x − 7)(x − 2)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4x − 9}{(x − 7)(x − 2)}\\), multiplying the first top by \\((x − 2)\\) but not the second top by what its bottom needed. Both tops must be scaled."
      },
      {
        "text": "\\(\\frac{3}{(x − 7)(x − 2)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{(x − 7)(x − 2)}\\), using the common denominator but not multiplying the tops by the factors that were missing. Each top must be multiplied by the same thing as its bottom."
      }
    ],
    "retryHint": "Multiply the two bottoms together to make the common denominator. Multiply each top by the bracket it was missing, then combine.",
    "backward": "Common denominators, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter (Ch6) you use a common denominator to clear the fractions in an equation before you solve it."
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Simplify fully \\(\\frac{6x^{2} + 8x}{6x}\\).",
    "options": [
      {
        "text": "\\(\\frac{3x + 4}{3}\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(6x^{2} + 8x = 2x(3x + 4)\\). The common factor \\(2x\\) cancels from the top and the bottom, leaving \\(\\frac{3x + 4}{3}\\)."
      },
      {
        "text": "\\(\\frac{3}{3x + 4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{3x + 4}\\), writing the answer upside down. The top of the answer is what is left of the numerator, not of the denominator."
      },
      {
        "text": "\\(\\frac{2x(3x + 4)}{6x}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2x(3x + 4)}{6x}\\), factorising correctly but not cancelling the common factor \\(2x\\). The fraction is not fully simplified."
      },
      {
        "text": "\\(\\frac{6x^{2} + 4}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6x^{2} + 4}{3}\\), dividing only the last term of the top by \\(2x\\). Every term on the top must be divided by \\(2x\\)."
      }
    ],
    "retryHint": "Take the common factor out of the top, then cancel it with the same factor on the bottom.",
    "backward": "Taking out a common factor (Ch2).",
    "forward": "Later in this chapter you factorise tops and bottoms that are quadratics and cancel whole brackets."
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "Make \\(x\\) the subject of \\(y = 4(x + 2)\\).",
    "options": [
      {
        "text": "\\(x = \\frac{y}{4} − 8\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{y}{4} − 8\\), multiplying \\(2\\) by \\(4\\). After dividing both sides by \\(4\\), the bracket is just \\(x + 2\\), so only \\(2\\) is moved."
      },
      {
        "text": "\\(x = \\frac{y}{4} − 2\\)",
        "correct": true,
        "feedback": "Correct. Divide both sides by \\(4\\): \\(\\frac{y}{4} = x + 2\\). Then subtract \\(2\\) from both sides: \\(x = \\frac{y}{4} − 2\\)."
      },
      {
        "text": "\\(x = y − 4 − 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = y − 4 − 2\\), subtracting \\(4\\) instead of dividing by \\(4\\). The \\(4\\) multiplies the whole bracket, so both sides must be divided by \\(4\\)."
      },
      {
        "text": "\\(x = \\frac{y − 2}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{y − 2}{4}\\), subtracting \\(2\\) from \\(y\\) before dividing. The \\(2\\) is inside the bracket with \\(x\\), so it is not part of \\(y\\). Divide by \\(4\\) first, then deal with the \\(2\\)."
      }
    ],
    "retryHint": "Either divide both sides by the number outside the bracket, or expand the bracket first. Then subtract the number.",
    "backward": "Solving equations, from Stage 9 (S9-Ch4) (equations with brackets).",
    "forward": "Later in this chapter you rearrange formulae with a bracket and a fraction together."
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "Simplify fully \\((\\frac{x − 4}{x + 8}) ÷ (\\frac{x + 2}{x + 8})\\).",
    "options": [
      {
        "text": "\\(\\frac{x + 2}{x − 4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 2}{x − 4}\\), flipping the first fraction instead of the second. The answer is turned upside down."
      },
      {
        "text": "\\(\\frac{(x − 4)(x + 8)}{(x + 8)(x + 2)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 4)(x + 8)}{(x + 8)(x + 2)}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified."
      },
      {
        "text": "\\(\\frac{(x − 4)(x + 2)}{(x + 8)^{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 4)(x + 2)}{(x + 8)^{2}}\\), multiplying without flipping the second fraction. Dividing by a fraction means multiplying by its reciprocal."
      },
      {
        "text": "\\(\\frac{x − 4}{x + 2}\\)",
        "correct": true,
        "feedback": "Correct. Dividing means multiplying by the reciprocal of the second fraction, so the second fraction is turned upside down. Multiply across: \\(\\frac{(x − 4)(x + 8)}{(x + 8)(x + 2)}\\). Then cancel the common factors to get \\(\\frac{x − 4}{x + 2}\\)."
      }
    ],
    "retryHint": "Flip the second fraction and change to a multiplication. Then cancel the bracket that appears twice.",
    "backward": "Fractions, from Stage 9 (S9-Ch8) (dividing by a fraction).",
    "forward": "Later in this chapter you divide fractions that contain quadratics."
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Simplify fully \\(\\frac{x^{2} − 16}{x + 4}\\).",
    "options": [
      {
        "text": "\\(x − 4\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(x^{2} − 16 = (x − 4)(x + 4)\\). The common factor \\((x + 4)\\) cancels from the top and the bottom, leaving \\(x − 4\\)."
      },
      {
        "text": "\\(x^{2} − 4\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 4\\), dividing only the last term by the number in the bracket: \\(−16 ÷ 4 = −4\\). The whole top must be factorised first, not divided term by term."
      },
      {
        "text": "\\(x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(x + 4\\), giving the bracket that was cancelled. After cancelling \\((x + 4)\\), the bracket left on the top is \\((x − 4)\\)."
      },
      {
        "text": "\\(\\frac{(x − 4)(x + 4)}{x + 4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 4)(x + 4)}{x + 4}\\), factorising correctly but not cancelling the common factor \\((x + 4)\\). The fraction is not fully simplified."
      }
    ],
    "backward": "The difference of two squares (Ch2).",
    "forward": "Later in this chapter you use the same pattern when the squares have a number in front."
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "Simplify fully \\((\\frac{x^{2} − 9x + 14}{x − 3}) × (\\frac{x − 3}{x − 7})\\).",
    "options": [
      {
        "text": "\\(\\frac{1}{x − 2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{x − 2}\\), writing the answer upside down. The top and bottom of the answer have swapped places."
      },
      {
        "text": "\\(\\frac{(x − 7)(x − 2)(x − 3)}{(x − 3)(x − 7)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 7)(x − 2)(x − 3)}{(x − 3)(x − 7)}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified."
      },
      {
        "text": "\\(x − 2\\)",
        "correct": true,
        "feedback": "Correct. Factorise: \\(x^{2} − 9x + 14 = (x − 7)(x − 2)\\). Multiply across: \\(\\frac{(x − 7)(x − 2)(x − 3)}{(x − 3)(x − 7)}\\). Then cancel the common factors to get \\(x − 2\\)."
      },
      {
        "text": "\\(x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(x + 2\\), getting the sign wrong in the bracket that is left. The factors of the first top are \\((x − 7)\\) and \\((x − 2)\\); \\((x − 7)\\) cancels, leaving \\((x − 2)\\)."
      }
    ],
    "backward": "Factorising a quadratic (Ch2).",
    "forward": "Later in this chapter you factorise two quadratics in one multiplication."
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "Write \\(\\frac{5}{x} − \\frac{2}{x − 6}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{5x − 32}{x(x − 6)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5x − 32}{x(x − 6)}\\), multiplying the first top by \\((x − 6)\\) but not the second top by what its bottom needed. Both tops must be scaled."
      },
      {
        "text": "\\(\\frac{3x − 30}{x(x − 6)}\\)",
        "correct": true,
        "feedback": "Correct. The common denominator is \\(x(x − 6)\\). Rewrite both fractions over it: the first top is multiplied by \\((x − 6)\\) and the second top is multiplied by \\(x\\). Then subtract the tops, taking care with every sign: \\(\\frac{3x − 30}{x(x − 6)}\\)."
      },
      {
        "text": "\\(\\frac{3}{x(x − 6)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{x(x − 6)}\\), using the common denominator but not multiplying the tops by the factors that were missing. Each top must be multiplied by the same thing as its bottom."
      },
      {
        "text": "\\(\\frac{3}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{6}\\), combining the tops and combining the bottoms. Fractions with different bottoms cannot be combined like this: they need a common denominator first."
      }
    ],
    "backward": "Fractions, from Stage 9 (S9-Ch8) (common denominators).",
    "forward": "Later in this chapter you do the same when the tops are also brackets."
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "Write \\(x^{2} + 3x − 7\\) in the form \\((x + p)^{2} + q\\).",
    "options": [
      {
        "text": "\\((x + \\frac{3}{2})^{2} − \\frac{37}{4}\\)",
        "correct": true,
        "feedback": "Correct. Half of \\(3\\) is \\(\\frac{3}{2}\\), so write \\((x + \\frac{3}{2})^{2}\\). This equals \\(x^{2} + 3x + \\frac{9}{4}\\), which has an extra \\(\\frac{9}{4}\\). Take it away: \\(x^{2} + 3x − 7 = (x + \\frac{3}{2})^{2} − \\frac{37}{4}\\)."
      },
      {
        "text": "\\((x + 1)^{2} − 8\\)",
        "correct": false,
        "feedback": "Chose \\((x + 1)^{2} − 8\\), rounding half of \\(3\\) to \\(1\\). Half of \\(3\\) is \\(\\frac{3}{2}\\), a fraction, and the bracket must use it exactly. Expanding gives \\(x^{2} + 2x − 7\\), not the original."
      },
      {
        "text": "\\((x − \\frac{3}{2})^{2} − \\frac{37}{4}\\)",
        "correct": false,
        "feedback": "Chose \\((x − \\frac{3}{2})^{2} − \\frac{37}{4}\\), getting the sign of the number in the bracket wrong. The bracket is \\((x + \\frac{3}{2})\\). Expanding gives \\(x^{2} − 3x − 7\\), not the original."
      },
      {
        "text": "\\((x + \\frac{3}{2})^{2} − 7\\)",
        "correct": false,
        "feedback": "Chose \\((x + \\frac{3}{2})^{2} − 7\\), forgetting to subtract \\(\\frac{9}{4}\\). The square \\((x + \\frac{3}{2})^{2}\\) contains an extra \\(\\frac{9}{4}\\), which must be taken away. Expanding gives \\(x^{2} + 3x − \\frac{19}{4}\\), not the original."
      }
    ],
    "backward": "Squaring a bracket (Ch2).",
    "forward": "In a later chapter you use completing the square to solve quadratics that do not factorise."
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "Rearrange \\(y = \\frac{3x − 4}{2}\\) to make \\(x\\) the subject.",
    "options": [
      {
        "text": "\\(x = \\frac{2y + 4}{3}\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides by \\(2\\): \\(2y = 3x − 4\\). Add \\(4\\): \\(2y + 4 = 3x\\). Divide by \\(3\\): \\(x = \\frac{2y + 4}{3}\\)."
      },
      {
        "text": "\\(x = 2y + 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2y + 4\\), forgetting to divide by \\(3\\). After adding \\(4\\), \\(2y + 4 = 3x\\)."
      },
      {
        "text": "\\(x = \\frac{2y}{3} + 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{2y}{3} + 4\\), dividing only \\(2y\\) by \\(3\\). The whole of \\(2y + 4\\) must be divided by \\(3\\)."
      },
      {
        "text": "\\(x = \\frac{y + 4}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{y + 4}{6}\\), adding \\(4\\) to \\(y\\) before clearing the \\(2\\), and then dividing by \\(2\\) as well as by \\(3\\). Multiply both sides by \\(2\\) first: \\(2y = 3x − 4\\), then \\(2y + 4 = 3x\\)."
      }
    ],
    "backward": "Fractions, from Stage 9 (S9-Ch8) and solving equations, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter (Ch8) you rearrange the equation of a straight line to make \\(y\\) the subject."
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "question": "Make \\(x\\) the subject of \\(y = 2x^{2} − 6\\), where \\(x\\) is positive.",
    "options": [
      {
        "text": "\\(x = \\sqrt{\\frac{y − 6}{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{\\frac{y − 6}{2}}\\), getting the sign wrong. To undo − \\(6\\), do the opposite: add \\(6\\)."
      },
      {
        "text": "\\(x = \\frac{\\sqrt{y + 6}}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{\\sqrt{y + 6}}{2}\\), taking the root of the top only. The whole of \\(\\frac{y + 6}{2}\\) must be square-rooted."
      },
      {
        "text": "\\(x = \\sqrt{\\frac{y + 6}{2}}\\)",
        "correct": true,
        "feedback": "Correct. Add \\(6\\) on both sides: \\(y + 6 = 2x^{2}\\). Divide by \\(2\\): \\(x^{2} = \\frac{y + 6}{2}\\). Take the positive square root: \\(x = \\sqrt{\\frac{y + 6}{2}}\\)."
      },
      {
        "text": "\\(x = \\sqrt{\\frac{y}{2}} + 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{\\frac{y}{2}} + 6\\), dividing only \\(y\\) by \\(2\\) and moving \\(6\\) outside the root. The whole of \\(y + 6\\) is divided by \\(2\\) inside the root."
      }
    ],
    "backward": "Square roots (Ch1) and solving equations, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter you solve equations of the form \\(ax^{2} + b = c\\)."
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Simplify fully \\(\\frac{x^{2} − 2x − 48}{x + 6}\\).",
    "options": [
      {
        "text": "\\(x + 6\\)",
        "correct": false,
        "feedback": "Chose \\(x + 6\\), giving the bracket that was cancelled. After cancelling \\((x + 6)\\), the bracket left on the top is \\((x − 8)\\)."
      },
      {
        "text": "\\(x + 8\\)",
        "correct": false,
        "feedback": "Chose \\(x + 8\\), getting the sign wrong in the bracket that is left. The top factorises as \\((x − 8)(x + 6)\\), so \\((x − 8)\\) is left."
      },
      {
        "text": "\\(x^{2} − 2x − 8\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 2x − 8\\), dividing only the last term, \\(−48\\), by \\(6\\). The whole top must be factorised first, not divided term by term."
      },
      {
        "text": "\\(x − 8\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(x^{2} − 2x − 48 = (x − 8)(x + 6)\\). The common factor \\((x + 6)\\) cancels from the top and the bottom, leaving \\(x − 8\\)."
      }
    ],
    "backward": "Factorising a quadratic (Ch2).",
    "forward": "Later in this chapter you multiply and divide fractions where a quadratic on one top cancels a bracket on another bottom."
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "Simplify fully \\((\\frac{x^{2} − 7x + 6}{x + 3}) ÷ (\\frac{x^{2} − 5x + 4}{x^{2} + 8x + 15})\\).",
    "options": [
      {
        "text": "\\(\\frac{(x − 6)(x − 4)(x − 1)^{2}}{(x + 5)(x + 3)^{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 6)(x − 4)(x − 1)^{2}}{(x + 5)(x + 3)^{2}}\\), multiplying without flipping the second fraction. Dividing by a fraction means multiplying by its reciprocal."
      },
      {
        "text": "\\(\\frac{(x − 6)(x − 1)(x + 3)(x + 5)}{(x + 3)(x − 1)(x − 4)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 6)(x − 1)(x + 3)(x + 5)}{(x + 3)(x − 1)(x − 4)}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified."
      },
      {
        "text": "\\(\\frac{x − 6}{x − 4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 6}{x − 4}\\), losing the bracket \\((x + 5)\\). When the second fraction is flipped, \\((x + 5)\\) moves to the top of the answer."
      },
      {
        "text": "\\(\\frac{(x − 6)(x + 5)}{x − 4}\\)",
        "correct": true,
        "feedback": "Correct. Factorise: \\(x^{2} − 7x + 6 = (x − 6)(x − 1)\\); \\(x^{2} − 5x + 4 = (x − 1)(x − 4)\\); \\(x^{2} + 8x + 15 = (x + 3)(x + 5)\\). Dividing means multiplying by the reciprocal of the second fraction, so the second fraction is turned upside down. Multiply across: \\(\\frac{(x − 6)(x − 1)(x + 3)(x + 5)}{(x + 3)(x − 1)(x − 4)}\\). Then cancel the common factors to get \\(\\frac{(x − 6)(x + 5)}{x − 4}\\)."
      }
    ],
    "backward": "Factorising quadratics (Ch2).",
    "forward": "Later in this chapter you follow the same steps when the fraction you divide by has a common factor to take out first."
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "Write \\(\\frac{x + 5}{x + 1} − \\frac{4x + 8}{x + 1}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{−3x − 3}{2x + 2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{−3x − 3}{2x + 2}\\), adding the bottoms as well as the tops. When the bottoms are already the same, they stay the same."
      },
      {
        "text": "\\(\\frac{−3x + 13}{x + 1}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{−3x + 13}{x + 1}\\), subtracting only the first term of \\(4x + 8\\). The minus must apply to every term of the second top, so every sign in it changes."
      },
      {
        "text": "\\(−3\\)",
        "correct": true,
        "feedback": "Correct. The bottoms are the same, so combine the tops: \\(x + 5 − (4x + 8) = −3x − 3\\). The top is \\(−3(x + 1)\\), so the bracket cancels with the bottom and the answer is \\(−3\\)."
      },
      {
        "text": "\\(\\frac{−3x − 3}{x + 1}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{−3x − 3}{x + 1}\\), combining the tops correctly but not simplifying. The top \\(−3x − 3 = −3(x + 1)\\) has the factor \\((x + 1)\\), which cancels with the bottom."
      }
    ],
    "backward": "Subtracting a bracket and cancelling, from Stage 9 (S9-Ch8) and Ch2.",
    "forward": "Later in this chapter you meet answers that need factorising once the tops are combined."
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "\\(x^{2} − 6x − 5 = (x − 3)^{2} − 14\\). At what value of \\(x\\) does \\(x^{2} − 6x − 5\\) have its minimum value?",
    "options": [
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\), the number in the bracket exactly as it is written. The minimum is where the bracket equals \\(0\\): \\(x − 3 = 0\\), so \\(x = 3\\)."
      },
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. The bracket \\((x − 3)^{2}\\) is \\(0\\) when \\(x − 3 = 0\\), so \\(x = 3\\). That is where the minimum occurs, and the minimum value is \\(−14\\)."
      },
      {
        "text": "\\(−14\\)",
        "correct": false,
        "feedback": "Chose \\(−14\\), the minimum value of the expression. The question asks for the value of \\(x\\) where it occurs, which is \\(3\\)."
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\), the wrong sign of the minimum value. The question asks for the value of \\(x\\) where the minimum occurs."
      }
    ],
    "backward": "Squares are never negative (Ch1).",
    "forward": "In a later chapter you give the coordinates of a turning point from a completed square."
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "Two resistances \\(p\\) and \\(q\\) joined in parallel act like one resistance \\(R\\), where \\(\\frac{1}{R} = \\frac{1}{p} + \\frac{1}{q}\\). Make \\(q\\) the subject.",
    "options": [
      {
        "text": "\\(q = R − p\\)",
        "correct": false,
        "feedback": "Chose \\(q = R − p\\), turning each term upside down separately. From \\(\\frac{1}{q} = \\frac{1}{R} − \\frac{1}{p}\\), first write the right side as one fraction, then turn it over."
      },
      {
        "text": "\\(q = \\frac{p − R}{pR}\\)",
        "correct": false,
        "feedback": "Chose \\(q = \\frac{p − R}{pR}\\), stopping at \\(\\frac{1}{q}\\). The working gives \\(\\frac{1}{q} = \\frac{p − R}{pR}\\), so \\(q\\) is the reciprocal of this."
      },
      {
        "text": "\\(q = \\frac{pR}{p − R}\\)",
        "correct": true,
        "feedback": "Correct. Subtract \\(\\frac{1}{p}\\) from both sides: \\(\\frac{1}{q} = \\frac{1}{R} − \\frac{1}{p}\\). Write the right side over a common denominator: \\(\\frac{1}{q} = \\frac{p − R}{pR}\\). Turn both sides over: \\(q = \\frac{pR}{p − R}\\)."
      },
      {
        "text": "\\(q = \\frac{pR}{R − p}\\)",
        "correct": false,
        "feedback": "Chose \\(q = \\frac{pR}{R − p}\\), getting the order of the subtraction wrong. \\(\\frac{1}{R} − \\frac{1}{p} = \\frac{p − R}{pR}\\), not \\(\\frac{R − p}{pR}\\)."
      }
    ],
    "backward": "Fractions, from Stage 9 (S9-Ch8) (adding fractions) and solving equations, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter (Ch6) you solve equations with fractions, such as \\(\\frac{1}{x} + \\frac{1}{x + 2} = \\frac{1}{2}\\), in the same way."
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "question": "The volume of a cylinder of radius \\(r\\) and height \\(h\\) is \\(V = \\pi r^{2}h\\). Make \\(r\\) the subject, where \\(r\\) is positive.",
    "options": [
      {
        "text": "\\(r = \\frac{\\sqrt{\\frac{V}{\\pi}}}{h}\\)",
        "correct": false,
        "feedback": "Chose \\(r = \\frac{\\sqrt{\\frac{V}{\\pi}}}{h}\\), taking \\(h\\) outside the root. The \\(h\\) divides \\(r^{2}\\) along with \\(\\pi\\), so it is inside the square root."
      },
      {
        "text": "\\(r = \\frac{\\sqrt{V}}{\\pi h}\\)",
        "correct": false,
        "feedback": "Chose \\(r = \\frac{\\sqrt{V}}{\\pi h}\\), taking the square root of \\(V\\) only. The whole of \\(\\frac{V}{\\pi h}\\) must be square-rooted."
      },
      {
        "text": "\\(r = \\sqrt{\\frac{V}{\\pi h}}\\)",
        "correct": true,
        "feedback": "Correct. Divide both sides by \\(\\pi h\\): \\(r^{2} = \\frac{V}{\\pi h}\\). Take the square root of both sides, using the positive root: \\(r = \\sqrt{\\frac{V}{\\pi h}}\\)."
      },
      {
        "text": "\\(r = \\sqrt{V\\pi h}\\)",
        "correct": false,
        "feedback": "Chose \\(r = \\sqrt{V\\pi h}\\), multiplying by \\(\\pi\\) and \\(h\\) instead of dividing. They multiply \\(r^{2}\\), so they are undone by dividing."
      }
    ],
    "backward": "Square roots (Ch1) and the volume of a cylinder, from earlier years.",
    "forward": "In a later chapter you find the radius of a cylinder from its volume."
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Simplify \\(\\frac{x^{2} − 4}{x + 8}\\) as far as possible.",
    "options": [
      {
        "text": "It cannot be simplified",
        "correct": true,
        "feedback": "Correct. The top factorises as \\(x^{2} − 4 = (x − 2)(x + 2)\\). The bottom is \\(x + 8\\), which is not the same as either bracket. There is no common factor, so the fraction cannot be simplified."
      },
      {
        "text": "\\(\\frac{x^{2} − 4}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x^{2} − 4}{8}\\), cancelling the \\(x\\) on the bottom with an \\(x\\) on the top. The \\(x\\) on the bottom is part of a sum, so it cannot be cancelled."
      },
      {
        "text": "\\(x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(x − 2\\), cancelling \\((x + 2)\\) on the top with \\((x + 8)\\) on the bottom as if they were the same. They are different brackets, so nothing cancels."
      },
      {
        "text": "\\(x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(x + 2\\), cancelling \\((x − 2)\\) on the top with \\((x + 8)\\) on the bottom as if they were the same. They are different brackets, so nothing cancels."
      }
    ],
    "backward": "The difference of two squares (Ch2).",
    "forward": "Later in this chapter you check that a bracket really appears on both lines before you cancel."
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "What must \\(\\frac{x + 3}{x + 1}\\) be multiplied by to give \\(\\frac{x + 3}{x − 4}\\)?",
    "options": [
      {
        "text": "\\(\\frac{x + 1}{x + 3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 1}{x + 3}\\), giving the reciprocal of the given fraction. That would only make the product \\(1\\), not \\(\\frac{x + 3}{x − 4}\\)."
      },
      {
        "text": "\\(\\frac{x + 1}{x − 4}\\)",
        "correct": true,
        "feedback": "Correct. Divide the target by the given fraction: \\((\\frac{x + 3}{x − 4}) ÷ (\\frac{x + 3}{x + 1}) = (\\frac{x + 3}{x − 4}) × (\\frac{x + 1}{x + 3}) = \\frac{x + 1}{x − 4}\\). Check: \\((\\frac{x + 3}{x + 1}) × (\\frac{x + 1}{x − 4})\\) cancels to \\(\\frac{x + 3}{x − 4}\\)."
      },
      {
        "text": "\\(\\frac{x + 3}{x − 4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 3}{x − 4}\\), giving the target itself. Multiplying the given fraction by this would not return the target."
      },
      {
        "text": "\\(\\frac{x − 4}{x + 1}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 4}{x + 1}\\), turning the answer upside down. The bracket \\((x + 1)\\) on the bottom of the given fraction has to be cancelled, so it belongs on the top of the answer, not the bottom."
      }
    ],
    "backward": "Multiplying and dividing fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter (Ch6) you multiply both sides of an equation by an expression to clear its fractions."
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "Write \\(\\frac{2}{x + 6} − \\frac{5}{x − 5}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{−3x + 20}{(x − 5)(x + 6)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{−3x + 20}{(x − 5)(x + 6)}\\), subtracting only the first term of \\(5x + 30\\). The minus must apply to every term of the second top, so the signs of all its terms change."
      },
      {
        "text": "\\(−\\frac{3}{(x − 5)(x + 6)}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{3}{(x − 5)(x + 6)}\\), using the common denominator but not multiplying the tops by the factors that were missing. Each top must be multiplied by the same thing as its bottom."
      },
      {
        "text": "\\(−\\frac{3}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{3}{11}\\), combining the tops and combining the bottoms. Fractions with different bottoms cannot be combined like this: they need a common denominator first."
      },
      {
        "text": "\\(\\frac{−3x − 40}{(x − 5)(x + 6)}\\)",
        "correct": true,
        "feedback": "Correct. The common denominator is \\((x − 5)(x + 6)\\). Rewrite both fractions over it: the first top is multiplied by \\((x − 5)\\) and the second top is multiplied by \\((x + 6)\\). Then subtract the tops, taking care with every sign: \\(\\frac{−3x − 40}{(x − 5)(x + 6)}\\)."
      }
    ],
    "backward": "Common denominators, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter (Ch6) you use a common denominator to clear the fractions in an equation before you solve it."
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "\\(x^{2} + 8x + 9 = (x + p)^{2} + q\\). What is the value of \\(p\\)?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. \\((x + p)^{2} = x^{2} + 2px + p^{2}\\), so \\(2p = 8\\) and \\(p = 4\\). Then \\(q = 9 − 16 = −7\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\), the whole number in front of \\(x\\). \\(p\\) is half of \\(8\\), which is \\(4\\)."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\), the constant term. \\(p\\) comes from the number in front of \\(x\\), not from the constant."
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\), the square of \\(p\\). \\(p\\) itself is half of \\(8\\), which is \\(4\\)."
      }
    ],
    "backward": "Squaring a bracket (Ch2).",
    "forward": "Later in this chapter you use completed squares to find the smallest or largest value of a quadratic."
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "An object starts at speed \\(u\\) and speeds up steadily with acceleration \\(a\\). After time \\(t\\) its speed is \\(v = u + at\\). Make \\(t\\) the subject.",
    "options": [
      {
        "text": "\\(t = a(v − u)\\)",
        "correct": false,
        "feedback": "Chose \\(t = a(v − u)\\), multiplying by \\(a\\) instead of dividing. The \\(a\\) multiplies \\(t\\), so it is undone by dividing by \\(a\\)."
      },
      {
        "text": "\\(t = \\frac{v + u}{a}\\)",
        "correct": false,
        "feedback": "Chose \\(t = \\frac{v + u}{a}\\), getting the sign wrong. To undo + \\(u\\), subtract \\(u\\) from both sides."
      },
      {
        "text": "\\(t = \\frac{v − u}{a}\\)",
        "correct": true,
        "feedback": "Correct. Subtract \\(u\\) from both sides: \\(v − u = at\\). Divide both sides by \\(a\\): \\(t = \\frac{v − u}{a}\\)."
      },
      {
        "text": "\\(t = v − \\frac{u}{a}\\)",
        "correct": false,
        "feedback": "Chose \\(t = v − \\frac{u}{a}\\), dividing only \\(u\\) by \\(a\\). The whole of \\(v − u\\) must be divided by \\(a\\)."
      }
    ],
    "backward": "Expressions and formulae, from Stage 9 (S9-Ch2) (substituting into formulae).",
    "forward": "In a later chapter you use rearranged motion formulae in problems about speed and time."
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "question": "Make \\(x\\) the subject of \\(y = \\sqrt{x} − 6\\).",
    "options": [
      {
        "text": "\\(x = y^{2} + 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = y^{2} + 6\\), squaring \\(y\\) before dealing with the \\(6\\). First add \\(6\\) to isolate \\(\\sqrt{x}\\), then square both sides."
      },
      {
        "text": "\\(x = (y + 6)^{2}\\)",
        "correct": true,
        "feedback": "Correct. Add \\(6\\) on both sides: \\(\\sqrt{x} = y + 6\\). Square both sides: \\(x = (y + 6)^{2}\\)."
      },
      {
        "text": "\\(x = \\sqrt{y + 6}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y + 6}\\), taking a square root instead of squaring. \\(\\sqrt{x}\\) is undone by squaring."
      },
      {
        "text": "\\(x = y^{2} + 36\\)",
        "correct": false,
        "feedback": "Chose \\(x = y^{2} + 36\\), squaring each term separately: \\(y^{2}\\) and \\(6^{2} = 36\\). The whole of \\(y + 6\\) must be squared, which also gives a middle term + \\(12y\\)."
      }
    ],
    "backward": "Square roots and squaring (Ch1).",
    "forward": "In a later chapter you work with inverse functions that contain roots."
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "A learner simplifies \\(\\frac{x^{2} − 25}{x^{2} + 5x}\\). Step 1: \\(\\frac{x^{2} − 25}{x^{2} + 5x} = \\frac{(x − 5)(x + 5)}{x(x + 5)}\\); Step 2: \\(\\frac{(x − 5)(x + 5)}{x(x + 5)} = \\frac{x − 5}{x}\\); Step 3: \\(\\frac{x − 5}{x} = 1 − \\frac{5}{x}\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it splits the fraction into two parts. Every line follows from the one before it."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it factorises the top and the bottom. Every line follows from the one before it."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it cancels the common bracket. Every line follows from the one before it."
      },
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is correct: step 1 factorises the top and the bottom; step 2 cancels the common bracket; step 3 splits the fraction into two parts."
      }
    ],
    "backward": "Factorising and cancelling (Ch2).",
    "forward": "In a later chapter (Ch11) you check each step of a proof follows from the one before."
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "A learner works out \\((\\frac{x − 7}{x + 6}) ÷ (\\frac{x − 2}{x + 6})\\). Step 1: \\((\\frac{x − 7}{x + 6}) ÷ (\\frac{x − 2}{x + 6}) = (\\frac{x − 7}{x + 6}) × (\\frac{x + 6}{x − 2})\\); Step 2: \\((\\frac{x − 7}{x + 6}) × (\\frac{x + 6}{x − 2}) = \\frac{(x − 7)(x + 6)}{(x + 6)(x − 2)}\\); Step 3: \\(\\frac{(x − 7)(x + 6)}{(x + 6)(x − 2)} = \\frac{7}{2}\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. Step 3 is where the working goes wrong: the \\(x\\) terms are parts of brackets, so they cannot be cancelled. Cancelling the whole bracket \\((x + 6)\\) leaves \\(\\frac{x − 7}{x − 2}\\). This is the first line that does not follow from the line before it."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it changes the division into a multiplication by the reciprocal. The first line that does not follow is Step 3."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it multiplies the tops and multiplies the bottoms. The first line that does not follow is Step 3."
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: the \\(x\\) terms are parts of brackets, so they cannot be cancelled. Cancelling the whole bracket \\((x + 6)\\) leaves \\(\\frac{x − 7}{x − 2}\\)."
      }
    ],
    "backward": "Dividing fractions, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you check each line of your own working against the line before it."
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "What is the lowest common denominator of \\(\\frac{1}{x^{2} − 16} + \\frac{1}{x + 4}\\)?",
    "options": [
      {
        "text": "\\(x − 4\\)",
        "correct": false,
        "feedback": "Chose \\(x − 4\\), using the factor of \\(x^{2} − 16\\) that is not in \\(x + 4\\). The common denominator needs both factors of \\(x^{2} − 16\\)."
      },
      {
        "text": "\\((x − 4)(x + 4)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((x − 4)(x + 4)^{2}\\), multiplying the two bottoms together. The bottom \\(x + 4\\) is already a factor of \\(x^{2} − 16\\), so it does not need to be included again."
      },
      {
        "text": "\\((x − 4)(x + 4)\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} − 16 = (x − 4)(x + 4)\\), which already contains the other bottom \\((x + 4)\\). So the lowest common denominator is \\((x − 4)(x + 4)\\)."
      },
      {
        "text": "\\(x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(x + 4\\), using only the smaller bottom. The common denominator must be divisible by \\(x^{2} − 16\\) too, and \\(x + 4\\) is not."
      }
    ],
    "backward": "Factorising quadratics (Ch2).",
    "forward": "Later in this chapter you use the lowest common denominator to keep the working short."
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "A learner completes the square for \\(x^{2} + 12x + 11\\). Step 1: \\(x^{2} + 12x + 11 = (x + 12)^{2} − 144 + 11\\); Step 2: \\((x + 12)^{2} − 144 + 11 = (x + 12)^{2} − 133\\); Step 3: \\((x + 12)^{2} − 133 = x^{2} + 24x + 11\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Step 1 is where the working goes wrong: the number in the bracket must be half of \\(12\\), which is \\(6\\), not \\(12\\). This is the first line that does not follow from the line before it."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it collects the constant terms. The first line that does not follow is Step 1."
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: the number in the bracket must be half of \\(12\\), which is \\(6\\), not \\(12\\)."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it expands the answer to check it. The first line that does not follow is Step 1."
      }
    ],
    "backward": "Expanding brackets (Ch2).",
    "forward": "Later in this chapter you check a completed square by expanding it."
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "A learner makes \\(x\\) the subject of \\(y = 2(x + 9)\\). Step 1: \\(\\frac{y}{2} = x + 9\\); Step 2: \\(\\frac{y}{2} − 9 = x\\); Step 3: \\(x = \\frac{y}{2} − 18\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it divides both sides by \\(2\\). The first line that does not follow is Step 3."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it subtracts \\(9\\) on both sides. The first line that does not follow is Step 3."
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: the \\(9\\) was multiplied by \\(2\\). After dividing both sides by \\(2\\) the bracket is just \\(x + 9\\), so only \\(9\\) is moved."
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. Step 3 is where the working goes wrong: the \\(9\\) was multiplied by \\(2\\). After dividing both sides by \\(2\\) the bracket is just \\(x + 9\\), so only \\(9\\) is moved. This is the first line that does not follow from the line before it."
      }
    ],
    "backward": "Solving equations, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter (Ch6) you check each line of your working when you solve equations."
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "question": "Which equation is equivalent to \\(y = \\sqrt{x + 5}\\), where \\(y\\) is positive?",
    "options": [
      {
        "text": "\\(\\sqrt{y} = x + 5\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{y} = x + 5\\), which takes a root instead of squaring. A square root is undone by squaring both sides."
      },
      {
        "text": "\\(y^{2} = x + 25\\)",
        "correct": false,
        "feedback": "Chose \\(y^{2} = x + 25\\), which squares the \\(5\\) as well. Squaring a square root gives back what was inside it, \\(x + 5\\)."
      },
      {
        "text": "\\(y^{2} = x + 5\\)",
        "correct": true,
        "feedback": "Correct. Squaring both sides of \\(y = \\sqrt{x + 5}\\) gives \\(y^{2} = x + 5\\). The square root and the square cancel."
      },
      {
        "text": "\\(y^{2} = x^{2} + 5\\)",
        "correct": false,
        "feedback": "Chose \\(y^{2} = x^{2} + 5\\), which squares \\(x\\) but not the \\(5\\). The whole of \\(x + 5\\) is under the root, so squaring gives \\(x + 5\\)."
      }
    ],
    "backward": "Squares and square roots (Ch1).",
    "forward": "In a later chapter you check an inverse function by substituting numbers."
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Simplify fully \\(\\frac{x^{2} − 36}{x − 6}\\).",
    "options": [
      {
        "text": "\\(x − 6\\)",
        "correct": false,
        "feedback": "Chose \\(x − 6\\), giving the bracket that was cancelled. After cancelling \\((x − 6)\\), the bracket left on the top is \\((x + 6)\\)."
      },
      {
        "text": "\\(x^{2} + 6\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 6\\), dividing only the last term by the number in the bracket: \\(−36 ÷ (−6) = 6\\). The whole top must be factorised first, not divided term by term."
      },
      {
        "text": "\\(\\frac{(x − 6)(x + 6)}{x − 6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 6)(x + 6)}{x − 6}\\), factorising correctly but not cancelling the common factor \\((x − 6)\\). The fraction is not fully simplified."
      },
      {
        "text": "\\(x + 6\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(x^{2} − 36 = (x − 6)(x + 6)\\). The common factor \\((x − 6)\\) cancels from the top and the bottom, leaving \\(x + 6\\)."
      }
    ],
    "backward": "The difference of two squares (Ch2).",
    "forward": "Later in this chapter you use the same pattern when the squares have a number in front."
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "A learner simplifies \\(\\frac{x^{2} − 4}{x^{2} + 2x}\\). Step 1: \\(\\frac{x^{2} − 4}{x^{2} + 2x} = \\frac{(x − 2)(x + 2)}{x(x − 2)}\\); Step 2: \\(\\frac{(x − 2)(x + 2)}{x(x − 2)} = \\frac{x + 2}{x}\\); Step 3: \\(\\frac{x + 2}{x} = 1 + \\frac{2}{x}\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it splits the fraction into two parts. The first line that does not follow is Step 1."
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Step 1 is where the working goes wrong: the bottom \\(x^{2} + 2x\\) factorises as \\(x(x + 2)\\), not \\(x(x − 2)\\). The mistake is the first line that does not follow from the line before it."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it cancels the common bracket. The first line that does not follow is Step 1."
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: the bottom \\(x^{2} + 2x\\) factorises as \\(x(x + 2)\\), not \\(x(x − 2)\\)."
      }
    ],
    "backward": "Factorising and cancelling (Ch2).",
    "forward": "In a later chapter (Ch11) you check each step of a proof follows from the one before."
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "What must \\(\\frac{x − 5}{x − 7}\\) be multiplied by to give \\(\\frac{x − 5}{x − 4}\\)?",
    "options": [
      {
        "text": "\\(\\frac{x − 4}{x − 7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 4}{x − 7}\\), turning the answer upside down. The bracket \\((x − 7)\\) on the bottom of the given fraction has to be cancelled, so it belongs on the top of the answer, not the bottom."
      },
      {
        "text": "\\(\\frac{x − 5}{x − 4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 5}{x − 4}\\), giving the target itself. Multiplying the given fraction by this would not return the target."
      },
      {
        "text": "\\(\\frac{x − 7}{x − 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 7}{x − 5}\\), giving the reciprocal of the given fraction. That would only make the product \\(1\\), not \\(\\frac{x − 5}{x − 4}\\)."
      },
      {
        "text": "\\(\\frac{x − 7}{x − 4}\\)",
        "correct": true,
        "feedback": "Correct. Divide the target by the given fraction: \\((\\frac{x − 5}{x − 4}) ÷ (\\frac{x − 5}{x − 7}) = (\\frac{x − 5}{x − 4}) × (\\frac{x − 7}{x − 5}) = \\frac{x − 7}{x − 4}\\). Check: \\((\\frac{x − 5}{x − 7}) × (\\frac{x − 7}{x − 4})\\) cancels to \\(\\frac{x − 5}{x − 4}\\)."
      }
    ],
    "backward": "Multiplying and dividing fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter (Ch6) you multiply both sides of an equation by an expression to clear its fractions."
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "Simplify fully \\((\\frac{x^{2} − 3x + 2}{x − 5}) × (\\frac{x − 5}{x − 2})\\).",
    "options": [
      {
        "text": "\\(\\frac{(x − 2)(x − 1)(x − 5)}{(x − 5)(x − 2)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 2)(x − 1)(x − 5)}{(x − 5)(x − 2)}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified."
      },
      {
        "text": "\\(x − 1\\)",
        "correct": true,
        "feedback": "Correct. Factorise: \\(x^{2} − 3x + 2 = (x − 2)(x − 1)\\). Multiply across: \\(\\frac{(x − 2)(x − 1)(x − 5)}{(x − 5)(x − 2)}\\). Then cancel the common factors to get \\(x − 1\\)."
      },
      {
        "text": "\\(x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(x + 1\\), getting the sign wrong in the bracket that is left. The factors of the first top are \\((x − 2)\\) and \\((x − 1)\\); \\((x − 2)\\) cancels, leaving \\((x − 1)\\)."
      },
      {
        "text": "\\(\\frac{1}{x − 1}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{x − 1}\\), writing the answer upside down. The top and bottom of the answer have swapped places."
      }
    ],
    "backward": "Factorising a quadratic (Ch2).",
    "forward": "Later in this chapter you factorise two quadratics in one multiplication."
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "Write \\(\\frac{3}{x − 5} − \\frac{2}{x + 2}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{x + 16}{(x − 5)(x + 2)}\\)",
        "correct": true,
        "feedback": "Correct. The common denominator is \\((x − 5)(x + 2)\\). Rewrite both fractions over it: the first top is multiplied by \\((x + 2)\\) and the second top is multiplied by \\((x − 5)\\). Then subtract the tops, taking care with every sign: \\(\\frac{x + 16}{(x − 5)(x + 2)}\\)."
      },
      {
        "text": "\\(\\frac{3x + 4}{(x − 5)(x + 2)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3x + 4}{(x − 5)(x + 2)}\\), multiplying the first top by \\((x + 2)\\) but not the second top by what its bottom needed. Both tops must be scaled."
      },
      {
        "text": "\\(\\frac{1}{(x − 5)(x + 2)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{(x − 5)(x + 2)}\\), using the common denominator but not multiplying the tops by the factors that were missing. Each top must be multiplied by the same thing as its bottom."
      },
      {
        "text": "\\(\\frac{x − 4}{(x − 5)(x + 2)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 4}{(x − 5)(x + 2)}\\), subtracting only the first term of \\(2x − 10\\). The minus must apply to every term of the second top, so the signs of all its terms change."
      }
    ],
    "backward": "Common denominators, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter (Ch6) you use a common denominator to clear the fractions in an equation before you solve it."
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "Write \\(\\frac{5}{x} + \\frac{3}{x − 4}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{8}{x(x − 4)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{x(x − 4)}\\), using the common denominator but not multiplying the tops by the factors that were missing. Each top must be multiplied by the same thing as its bottom."
      },
      {
        "text": "\\(\\frac{5x − 17}{x(x − 4)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5x − 17}{x(x − 4)}\\), multiplying the first top by \\((x − 4)\\) but not the second top by what its bottom needed. Both tops must be scaled."
      },
      {
        "text": "\\(\\frac{8x − 20}{x(x − 4)}\\)",
        "correct": true,
        "feedback": "Correct. The common denominator is \\(x(x − 4)\\). Rewrite both fractions over it: the first top is multiplied by \\((x − 4)\\) and the second top is multiplied by \\(x\\). Then add the tops: \\(\\frac{8x − 20}{x(x − 4)}\\)."
      },
      {
        "text": "\\(\\frac{8}{2x − 4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{2x − 4}\\), combining the tops and combining the bottoms. Fractions with different bottoms cannot be combined like this: they need a common denominator first."
      }
    ],
    "backward": "Fractions, from Stage 9 (S9-Ch8) (common denominators).",
    "forward": "Later in this chapter you do the same when the tops are also brackets."
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "\\(x^{2} − 12x − 4 = (x + p)^{2} + q\\). What is the value of \\(p\\)?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), the answer with the wrong sign. The bracket is \\((x + p)\\), and \\(2p = −12\\), so \\(p = −6\\)."
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\), the square of \\(p\\). \\(p\\) itself is half of \\(−12\\), which is \\(−6\\)."
      },
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\), the constant term. \\(p\\) comes from the number in front of \\(x\\), not from the constant."
      },
      {
        "text": "\\(−6\\)",
        "correct": true,
        "feedback": "Correct. \\((x + p)^{2} = x^{2} + 2px + p^{2}\\), so \\(2p = −12\\) and \\(p = −6\\). Then \\(q = −4 − 36 = −40\\)."
      }
    ],
    "backward": "Squaring a bracket (Ch2).",
    "forward": "Later in this chapter you use completed squares to find the smallest or largest value of a quadratic."
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "Write \\(x^{2} − 3x + 10\\) in the form \\((x + p)^{2} + q\\).",
    "options": [
      {
        "text": "\\((x + \\frac{3}{2})^{2} + \\frac{31}{4}\\)",
        "correct": false,
        "feedback": "Chose \\((x + \\frac{3}{2})^{2} + \\frac{31}{4}\\), getting the sign of the number in the bracket wrong. The bracket is \\((x − \\frac{3}{2})\\). Expanding gives \\(x^{2} + 3x + 10\\), not the original."
      },
      {
        "text": "\\((x − \\frac{3}{2})^{2} + 10\\)",
        "correct": false,
        "feedback": "Chose \\((x − \\frac{3}{2})^{2} + 10\\), forgetting to subtract \\(\\frac{9}{4}\\). The square \\((x − \\frac{3}{2})^{2}\\) contains an extra \\(\\frac{9}{4}\\), which must be taken away. Expanding gives \\(x^{2} − 3x + \\frac{49}{4}\\), not the original."
      },
      {
        "text": "\\((x − \\frac{3}{2})^{2} + \\frac{31}{4}\\)",
        "correct": true,
        "feedback": "Correct. Half of \\(−3\\) is \\(−\\frac{3}{2}\\), so write \\((x − \\frac{3}{2})^{2}\\). This equals \\(x^{2} − 3x + \\frac{9}{4}\\), which has an extra \\(\\frac{9}{4}\\). Take it away: \\(x^{2} − 3x + 10 = (x − \\frac{3}{2})^{2} + \\frac{31}{4}\\)."
      },
      {
        "text": "\\((x − 1)^{2} + 9\\)",
        "correct": false,
        "feedback": "Chose \\((x − 1)^{2} + 9\\), rounding half of \\(−3\\) to \\(−1\\). Half of \\(−3\\) is \\(−\\frac{3}{2}\\), a fraction, and the bracket must use it exactly. Expanding gives \\(x^{2} − 2x + 10\\), not the original."
      }
    ],
    "backward": "Squaring a bracket (Ch2).",
    "forward": "In a later chapter you use completing the square to solve quadratics that do not factorise."
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "Make \\(x\\) the subject of \\(y = \\frac{5x + 7}{3}\\).",
    "options": [
      {
        "text": "\\(x = \\frac{y − 7}{15}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{y − 7}{15}\\), dividing by \\(3\\) instead of multiplying by \\(3\\), and subtracting \\(7\\) from \\(y\\) too early. Multiply both sides by \\(3\\) first."
      },
      {
        "text": "\\(x = \\frac{3y − 7}{5}\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides by \\(3\\): \\(3y = 5x + 7\\). Subtract \\(7\\): \\(3y − 7 = 5x\\). Divide by \\(5\\): \\(x = \\frac{3y − 7}{5}\\)."
      },
      {
        "text": "\\(x = 3y − 7\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3y − 7\\), forgetting to divide by \\(5\\). After taking away \\(7\\), \\(3y − 7 = 5x\\)."
      },
      {
        "text": "\\(x = \\frac{3y + 7}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{3y + 7}{5}\\), getting the sign wrong. After multiplying by \\(3\\), \\(3y = 5x + 7\\), so \\(7\\) is subtracted."
      }
    ],
    "backward": "Fractions, from Stage 9 (S9-Ch8) and solving equations, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter (Ch8) you rearrange the equation of a straight line to make \\(y\\) the subject."
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "A learner makes \\(x\\) the subject of \\(y = 4x + 7\\). Step 1: \\(y − 7 = 4x\\); Step 2: \\(\\frac{y − 7}{4} = x\\); Step 3: \\(x = \\frac{y}{4} − 7\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it divides both sides by \\(4\\). The first line that does not follow is Step 3."
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. Step 3 is where the working goes wrong: the \\(7\\) was not divided by \\(4\\). Splitting \\(\\frac{y − 7}{4}\\) gives \\(\\frac{y}{4} − \\frac{7}{4}\\). This is the first line that does not follow from the line before it."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it subtracts \\(7\\) on both sides. The first line that does not follow is Step 3."
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: the \\(7\\) was not divided by \\(4\\). Splitting \\(\\frac{y − 7}{4}\\) gives \\(\\frac{y}{4} − \\frac{7}{4}\\)."
      }
    ],
    "backward": "Solving equations, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter (Ch6) you check each line of your working when you solve equations."
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "question": "Make \\(x\\) the subject of \\(y = 5x^{2} + 6\\), where \\(x\\) is positive.",
    "options": [
      {
        "text": "\\(x = \\frac{\\sqrt{y − 6}}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{\\sqrt{y − 6}}{5}\\), taking the root of the top only. The whole of \\(\\frac{y − 6}{5}\\) must be square-rooted."
      },
      {
        "text": "\\(x = \\sqrt{\\frac{y}{5}} − 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{\\frac{y}{5}} − 6\\), dividing only \\(y\\) by \\(5\\) and moving \\(6\\) outside the root. The whole of \\(y − 6\\) is divided by \\(5\\) inside the root."
      },
      {
        "text": "\\(x = \\sqrt{y − 6}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y − 6}\\), forgetting to divide by \\(5\\). After subtracting \\(6\\), \\(x^{2} = \\frac{y − 6}{5}\\)."
      },
      {
        "text": "\\(x = \\sqrt{\\frac{y − 6}{5}}\\)",
        "correct": true,
        "feedback": "Correct. Subtract \\(6\\) on both sides: \\(y − 6 = 5x^{2}\\). Divide by \\(5\\): \\(x^{2} = \\frac{y − 6}{5}\\). Take the positive square root: \\(x = \\sqrt{\\frac{y − 6}{5}}\\)."
      }
    ],
    "backward": "Square roots (Ch1) and solving equations, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter you solve equations of the form \\(ax^{2} + b = c\\)."
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "question": "Make \\(x\\) the subject of \\(y = \\sqrt{x} − 3\\).",
    "options": [
      {
        "text": "\\(x = (y − 3)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = (y − 3)^{2}\\), getting the sign wrong. To undo − \\(3\\), do the opposite: add \\(3\\)."
      },
      {
        "text": "\\(x = y^{2} + 9\\)",
        "correct": false,
        "feedback": "Chose \\(x = y^{2} + 9\\), squaring each term separately: \\(y^{2}\\) and \\(3^{2} = 9\\). The whole of \\(y + 3\\) must be squared, which also gives a middle term + \\(6y\\)."
      },
      {
        "text": "\\(x = y^{2} + 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = y^{2} + 3\\), squaring \\(y\\) before dealing with the \\(3\\). First add \\(3\\) to isolate \\(\\sqrt{x}\\), then square both sides."
      },
      {
        "text": "\\(x = (y + 3)^{2}\\)",
        "correct": true,
        "feedback": "Correct. Add \\(3\\) on both sides: \\(\\sqrt{x} = y + 3\\). Square both sides: \\(x = (y + 3)^{2}\\)."
      }
    ],
    "backward": "Square roots and squaring (Ch1).",
    "forward": "In a later chapter you work with inverse functions that contain roots."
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
  title: "Algebraic Fractions and Rearranging Formulae — Advanced Core",
  subtitle: "Grade 9 · Level 2 · Advanced Core",
  description: "Simplifying, multiplying, dividing, adding and subtracting algebraic fractions, completing the square, and changing the subject of a formula — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The diagnostic that follows is not timed, but most questions now take two steps: for example, factorise and then cancel, or multiply out and then collect. Write each step on paper before you choose. Some options are a half-finished step, so check that a fraction is fully simplified. Some questions show a learner's working and ask for the first step that goes wrong. Every wrong option describes a common route, so reading the feedback after each question is part of the work.</p><p>You will meet all six topics, mixed together.</p>",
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
