// Algebraic Fractions and Rearranging Formulae — Grade 9, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-algebraic-fractions-rearranging-formulae-level-3.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch3AlgebraicFractionsRearrangingFormulaeL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-3-algebraic-fractions-rearranging-formulae";
const CHAPTER_NAME = "Algebraic Fractions and Rearranging Formulae";
const LEVEL = 3;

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
    "question": "Simplify fully \\(\\frac{x^{2} + x − 42}{x^{2} + 10x + 21}\\).",
    "options": [
      {
        "text": "\\(\\frac{(x + 7)(x − 6)}{(x + 7)(x + 3)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x + 7)(x − 6)}{(x + 7)(x + 3)}\\), factorising correctly but not cancelling the common factor \\((x + 7)\\). The fraction is not fully simplified."
      },
      {
        "text": "\\(\\frac{x + 6}{x + 3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 6}{x + 3}\\), getting the sign wrong in the bracket that is left on the top. The top factorises as \\((x + 7)(x − 6)\\), so \\((x − 6)\\) is left."
      },
      {
        "text": "\\(\\frac{x + 3}{x − 6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 3}{x − 6}\\), writing the answer upside down. The top of the answer is what is left of the numerator, not of the denominator."
      },
      {
        "text": "\\(\\frac{x − 6}{x + 3}\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(x^{2} + x − 42 = (x + 7)(x − 6)\\). The bottom factorises: \\(x^{2} + 10x + 21 = (x + 7)(x + 3)\\). The common factor \\((x + 7)\\) cancels from the top and the bottom, leaving \\(\\frac{x − 6}{x + 3}\\)."
      }
    ],
    "retryHint": "Factorise the top and the bottom into two brackets each. Find the bracket they share and cancel it.",
    "backward": "Factorising quadratics such as \\(x^{2} + 5x + 6\\) (Ch2).",
    "forward": "Later in this chapter you factorise two quadratics in a row when you multiply fractions."
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "Simplify fully \\((\\frac{x^{2} − 4x − 5}{x^{2} − 6x + 8}) × (\\frac{x^{2} − 2x − 8}{x − 5})\\).",
    "options": [
      {
        "text": "\\(x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(x + 1\\), getting a sign wrong in the bracket \\((x + 2)\\). The second top factorises as \\((x − 4)(x + 2)\\)."
      },
      {
        "text": "\\(\\frac{(x + 1)(x + 2)}{x − 2}\\)",
        "correct": true,
        "feedback": "Correct. Factorise: \\(x^{2} − 4x − 5 = (x + 1)(x − 5)\\); \\(x^{2} − 6x + 8 = (x − 4)(x − 2)\\); \\(x^{2} − 2x − 8 = (x − 4)(x + 2)\\). Multiply across: \\(\\frac{(x + 1)(x − 5)(x − 4)(x + 2)}{(x − 4)(x − 2)(x − 5)}\\). Then cancel the common factors to get \\(\\frac{(x + 1)(x + 2)}{x − 2}\\)."
      },
      {
        "text": "\\(\\frac{x + 1}{x − 2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 1}{x − 2}\\), losing the bracket \\((x + 2)\\). Only \\((x − 5)\\) and \\((x − 4)\\) cancel; \\((x + 2)\\) is still on the top."
      },
      {
        "text": "\\(\\frac{(x + 1)(x − 5)(x − 4)(x + 2)}{(x − 4)(x − 2)(x − 5)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x + 1)(x − 5)(x − 4)(x + 2)}{(x − 4)(x − 2)(x − 5)}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified."
      }
    ],
    "retryHint": "Factorise every top and bottom into brackets, then cancel any bracket that is on a top and on a bottom.",
    "backward": "Factorising two quadratics (Ch2).",
    "forward": "Later in this chapter you use this in a division of two quadratic fractions."
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "Write \\(\\frac{x − 3}{x − 6} − \\frac{x + 1}{x + 4}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{−4x − 18}{(x − 6)(x + 4)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{−4x − 18}{(x − 6)(x + 4)}\\), subtracting only the first term of \\(x^{2} − 5x − 6\\). The minus must apply to every term of the second top, so the signs of all its terms change."
      },
      {
        "text": "\\(\\frac{6x − 6}{(x − 6)(x + 4)}\\)",
        "correct": true,
        "feedback": "Correct. The common denominator is \\((x − 6)(x + 4)\\). Rewrite both fractions over it: the first top is multiplied by \\((x + 4)\\) and the second top is multiplied by \\((x − 6)\\). Then subtract the tops, taking care with every sign: \\(\\frac{6x − 6}{(x − 6)(x + 4)}\\)."
      },
      {
        "text": "\\(\\frac{x^{2} − 13}{(x − 6)(x + 4)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x^{2} − 13}{(x − 6)(x + 4)}\\), multiplying the first top by \\((x + 4)\\) but not the second top by what its bottom needed. Both tops must be scaled."
      },
      {
        "text": "\\(−\\frac{4}{(x − 6)(x + 4)}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{4}{(x − 6)(x + 4)}\\), using the common denominator but not multiplying the tops by the factors that were missing. Each top must be multiplied by the same thing as its bottom."
      }
    ],
    "retryHint": "Make the common denominator from both bottoms. Multiply out each top carefully, then subtract, keeping the minus sign with every term.",
    "backward": "Expanding brackets (Ch2).",
    "forward": "Later in this chapter you use this when you subtract fractions whose tops are brackets."
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "Write \\(5x^{2} − 20x − 2\\) in the form \\(a(x + p)^{2} + q\\).",
    "options": [
      {
        "text": "\\(5(x − 2)^{2} − 22\\)",
        "correct": true,
        "feedback": "Correct. Take out \\(5\\): \\(5x^{2} − 20x − 2 = 5(x^{2} − 4x) − 2\\). Half of \\(−4\\) is \\(−2\\), so \\((x − 2)^{2}\\) gives \\(x^{2} − 4x + 4\\), an extra \\(4\\) inside the bracket, which is \\(20\\) once the \\(5\\) is multiplied in. So \\(5x^{2} − 20x − 2 = 5(x − 2)^{2} − 22\\)."
      },
      {
        "text": "\\(5(x − 10)^{2} − 102\\)",
        "correct": false,
        "feedback": "Chose \\(5(x − 10)^{2} − 102\\), halving \\(−20\\) to get \\(−10\\). The \\(5\\) in front of \\(x^{2}\\) must be taken out first: \\(5x^{2} − 20x = 5(x^{2} − 4x)\\), and half of \\(−4\\) is \\(−2\\). Expanding gives \\(5x^{2} − 100x + 398\\), not the original."
      },
      {
        "text": "\\(5(x − 2)^{2} + 18\\)",
        "correct": false,
        "feedback": "Chose \\(5(x − 2)^{2} + 18\\), adding \\(20\\) instead of subtracting it. The square gives an extra \\(20\\), which must be taken away. Expanding gives \\(5x^{2} − 20x + 38\\), not the original."
      },
      {
        "text": "\\(5(x − 2)^{2} − 6\\)",
        "correct": false,
        "feedback": "Chose \\(5(x − 2)^{2} − 6\\), subtracting \\(4\\) instead of \\(20\\). The bracket is multiplied by \\(5\\), so \\(5 × 4 = 20\\) must be taken away. Expanding gives \\(5x^{2} − 20x + 14\\), not the original."
      }
    ],
    "retryHint": "Take the number in front of \\(x^{2}\\) out of the first two terms only. Complete the square inside the bracket, then fix the constant.",
    "backward": "Taking out a common factor (Ch2).",
    "forward": "Later in this chapter you find the least value of expressions with a number in front of \\(x^{2}\\)."
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "Make \\(x\\) the subject of \\(y = \\frac{3x − 2}{7}\\).",
    "options": [
      {
        "text": "\\(x = 7y + 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 7y + 2\\), forgetting to divide by \\(3\\). After adding \\(2\\), \\(7y + 2 = 3x\\)."
      },
      {
        "text": "\\(x = \\frac{7y − 2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{7y − 2}{3}\\), getting the sign wrong. After multiplying by \\(7\\), \\(7y = 3x − 2\\), so \\(2\\) is added."
      },
      {
        "text": "\\(x = \\frac{7y + 2}{3}\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides by \\(7\\): \\(7y = 3x − 2\\). Add \\(2\\): \\(7y + 2 = 3x\\). Divide by \\(3\\): \\(x = \\frac{7y + 2}{3}\\)."
      },
      {
        "text": "\\(x = \\frac{7y}{3} + 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{7y}{3} + 2\\), dividing only \\(7y\\) by \\(3\\). The whole of \\(7y + 2\\) must be divided by \\(3\\)."
      }
    ],
    "retryHint": "Multiply both sides to clear the fraction. Then add or subtract, and divide by the number in front of \\(x\\).",
    "backward": "Fractions, from Stage 9 (S9-Ch8) and solving equations, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter (Ch8) you rearrange the equation of a straight line to make \\(y\\) the subject."
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "question": "Make \\(x\\) the subject of \\(y = 5x^{2} − 5\\), where \\(x\\) is positive.",
    "options": [
      {
        "text": "\\(x = \\sqrt{y + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y + 5}\\), forgetting to divide by \\(5\\). After adding \\(5\\), \\(x^{2} = \\frac{y + 5}{5}\\)."
      },
      {
        "text": "\\(x = \\sqrt{\\frac{y + 5}{5}}\\)",
        "correct": true,
        "feedback": "Correct. Add \\(5\\) on both sides: \\(y + 5 = 5x^{2}\\). Divide by \\(5\\): \\(x^{2} = \\frac{y + 5}{5}\\). Take the positive square root: \\(x = \\sqrt{\\frac{y + 5}{5}}\\)."
      },
      {
        "text": "\\(x = \\sqrt{\\frac{y}{5}} + 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{\\frac{y}{5}} + 5\\), dividing only \\(y\\) by \\(5\\) and moving \\(5\\) outside the root. The whole of \\(y + 5\\) is divided by \\(5\\) inside the root."
      },
      {
        "text": "\\(x = \\sqrt{\\frac{y − 5}{5}}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{\\frac{y − 5}{5}}\\), getting the sign wrong. To undo − \\(5\\), do the opposite: add \\(5\\)."
      }
    ],
    "retryHint": "Add or subtract first so that \\(x^{2}\\) is on its own. Then divide, and take the square root last.",
    "backward": "Square roots (Ch1) and solving equations, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter you solve equations of the form \\(ax^{2} + b = c\\)."
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Simplify fully \\(\\frac{2x^{2} − 4x}{x^{2} − 5x + 6}\\).",
    "options": [
      {
        "text": "\\(\\frac{x − 3}{2x}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 3}{2x}\\), writing the answer upside down. The top of the answer is what is left of the numerator, not of the denominator."
      },
      {
        "text": "\\(\\frac{2x(x − 2)}{(x − 2)(x − 3)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2x(x − 2)}{(x − 2)(x − 3)}\\), factorising correctly but not cancelling the common factor \\((x − 2)\\). The fraction is not fully simplified."
      },
      {
        "text": "\\(\\frac{2x}{x − 3}\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(2x^{2} − 4x = 2x(x − 2)\\). The bottom factorises: \\(x^{2} − 5x + 6 = (x − 2)(x − 3)\\). The common factor \\((x − 2)\\) cancels from the top and the bottom, leaving \\(\\frac{2x}{x − 3}\\)."
      },
      {
        "text": "\\(\\frac{x}{x − 3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x}{x − 3}\\), forgetting the common factor \\(2\\), which stays on the top."
      }
    ],
    "retryHint": "Take the common factor out of the top first. Then factorise the quadratic on the bottom and cancel the shared bracket.",
    "backward": "Taking out a common factor, then factorising a quadratic (Ch2).",
    "forward": "Later in this chapter you need the same two-stage factorising to find a common denominator."
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "Make \\(x\\) the subject of \\(y = \\frac{5}{x − 4}\\).",
    "options": [
      {
        "text": "\\(x = \\frac{5}{y} + 4\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides by \\((x − 4)\\): \\(y(x − 4) = 5\\). Divide both sides by \\(y\\): \\(x − 4 = \\frac{5}{y}\\). Then add \\(4\\): \\(x = \\frac{5}{y} + 4\\)."
      },
      {
        "text": "\\(x = \\frac{5 + 4}{y}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{5 + 4}{y}\\), moving \\(4\\) only on the top. After multiplying out, \\(x − 4 = \\frac{5}{y}\\), so \\(4\\) is moved from the whole fraction."
      },
      {
        "text": "\\(x = \\frac{5}{y} − 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{5}{y} − 4\\), getting the sign wrong. From \\(y(x − 4) = 5\\), \\(x − 4 = \\frac{5}{y}\\), so \\(4\\) is added at the end."
      },
      {
        "text": "\\(x = \\frac{y}{5} + 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{y}{5} + 4\\), turning the fraction upside down. The equation gives \\(x − 4 = \\frac{5}{y}\\), not \\(\\frac{y}{5}\\)."
      }
    ],
    "retryHint": "Multiply both sides by the bracket on the bottom. Divide by \\(y\\), then add or subtract the number.",
    "backward": "Fractions, from Stage 9 (S9-Ch8) (reciprocals) and solving equations, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter you rearrange formulae where the subject appears twice."
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Two rectangles both have width \\((x + 4)\\) cm. Their areas are \\(x^{2} + 12x + 32\\) cm² and \\(x^{2} + 9x + 20\\) cm². Which expression gives the length of the first rectangle divided by the length of the second, fully simplified?",
    "options": [
      {
        "text": "\\(\\frac{x + 5}{x + 8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 5}{x + 8}\\), by writing the ratio upside down. The first length goes on top."
      },
      {
        "text": "\\(\\frac{8}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{5}\\), by cancelling the \\(x\\) terms. \\(x\\) is added in \\(x + 8\\), not multiplied, so it cannot be cancelled."
      },
      {
        "text": "\\(\\frac{x + 8}{x + 5}\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} + 12x + 32 = (x + 4)(x + 8)\\) and \\(x^{2} + 9x + 20 = (x + 4)(x + 5)\\), so the lengths are \\((x + 8)\\) and \\((x + 5)\\). The ratio is \\(\\frac{x + 8}{x + 5}\\)."
      },
      {
        "text": "\\(\\frac{x + 4}{x + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 4}{x + 5}\\), by using the width \\((x + 4)\\) as the first length. Factorise \\(x^{2} + 12x + 32\\): the length is the other bracket, \\((x + 8)\\)."
      }
    ],
    "backward": "Factorising expressions and quadratics (Ch2).",
    "forward": "Later in this chapter you factorise first, then cancel, when you multiply and divide fractions."
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "Simplify fully \\((\\frac{2x − 6}{x − 6}) ÷ (\\frac{5x − 15}{x + 1})\\).",
    "options": [
      {
        "text": "\\(\\frac{2(x + 1)}{5(x − 6)}\\)",
        "correct": true,
        "feedback": "Correct. Factorise: \\(2x − 6 = 2(x − 3)\\); \\(5x − 15 = 5(x − 3)\\). Dividing means multiplying by the reciprocal of the second fraction, so the second fraction is turned upside down. Multiply across: \\(\\frac{2(x − 3)(x + 1)}{5(x − 6)(x − 3)}\\). Then cancel the common factors to get \\(\\frac{2(x + 1)}{5(x − 6)}\\)."
      },
      {
        "text": "\\(\\frac{2(x − 3)(x + 1)}{5(x − 6)(x − 3)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2(x − 3)(x + 1)}{5(x − 6)(x − 3)}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified."
      },
      {
        "text": "\\(\\frac{5(x − 6)}{2(x + 1)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5(x − 6)}{2(x + 1)}\\), turning the first fraction upside down instead of the second. Only the second fraction is turned over: \\(\\frac{x + 1}{5(x − 3)}\\)."
      },
      {
        "text": "\\(\\frac{10(x − 3)^{2}}{(x − 6)(x + 1)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{10(x − 3)^{2}}{(x − 6)(x + 1)}\\), multiplying without flipping the second fraction. Dividing by a fraction means multiplying by its reciprocal."
      }
    ],
    "backward": "Taking out a common factor (Ch2).",
    "forward": "Later in this chapter you use this when you simplify before you add fractions."
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "One tap fills a tank in \\(x\\) hours and a second tap fills it in \\(x + 4\\) hours. Which single fraction gives the part of the tank both taps fill together in one hour?",
    "options": [
      {
        "text": "\\(\\frac{2x + 4}{x + 4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2x + 4}{x + 4}\\), by leaving \\(x\\) out of the denominator. The common denominator is \\(x(x + 4)\\)."
      },
      {
        "text": "\\(\\frac{2x + 4}{x(x + 4)}\\)",
        "correct": true,
        "feedback": "Correct. In one hour the taps fill \\(\\frac{1}{x}\\) and \\(\\frac{1}{x + 4}\\) of the tank. \\(\\frac{1}{x} + \\frac{1}{x + 4} = \\frac{x + 4 + x}{x(x + 4)} = \\frac{2x + 4}{x(x + 4)}\\)."
      },
      {
        "text": "\\(\\frac{2}{2x + 4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{2x + 4}\\), by adding the tops and adding the bottoms. Fractions are added over a common denominator: \\(x(x + 4)\\)."
      },
      {
        "text": "\\(\\frac{1}{2x + 4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2x + 4}\\), by adding the times. Together the taps are faster, so add the rates \\(\\frac{1}{x}\\) and \\(\\frac{1}{x + 4}\\), not the times."
      }
    ],
    "backward": "Adding fractions with different denominators, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter you solve equations with fractions like this to find how long the taps take."
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "\\(x^{2}\\) + bx + \\(c\\) is written in completed-square form as \\((x + 7)^{2} − 8\\). What are \\(b\\) and \\(c\\)?",
    "options": [
      {
        "text": "\\(b = 7\\), \\(c = 41\\)",
        "correct": false,
        "feedback": "Chose \\(b = 7\\), \\(c = 41\\), not doubling \\(7\\). The middle term of \\((x + 7)^{2}\\) is \\(2 × 7x = 14x\\)."
      },
      {
        "text": "\\(b = 7\\), \\(c = −8\\)",
        "correct": false,
        "feedback": "Chose \\(b = 7\\), \\(c = −8\\), reading the numbers straight from the bracket. Expand: \\((x + 7)^{2} = x^{2} + 14x + 49\\), so \\(b = 14\\)."
      },
      {
        "text": "\\(b = 14\\), \\(c = 41\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 7)^{2} − 8 = x^{2} + 14x + 49 − 8 = x^{2} + 14x + 41\\). So \\(b = 14\\) and \\(c = 41\\)."
      },
      {
        "text": "\\(b = 14\\), \\(c = 57\\)",
        "correct": false,
        "feedback": "Chose \\(b = 14\\), \\(c = 57\\), adding \\(8\\) instead of taking it away. \\(c = 49 − 8 = 41\\)."
      }
    ],
    "backward": "Expanding a squared bracket (Ch2).",
    "forward": "In a later chapter you complete the square to solve quadratic equations."
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "A taxi charges ₹\\(40\\) to start plus ₹\\(15\\) for each kilometre. The fare for \\(d\\) km is ₹\\(F\\). Which formula gives \\(d\\) in terms of \\(F\\)?",
    "options": [
      {
        "text": "\\(d = 15(F − 40)\\)",
        "correct": false,
        "feedback": "Chose \\(d = 15(F − 40)\\), multiplying instead of dividing. The \\(15\\) multiplies \\(d\\), so divide by \\(15\\)."
      },
      {
        "text": "\\(d = \\frac{F − 40}{15}\\)",
        "correct": true,
        "feedback": "Correct. \\(F = 40 + 15d\\). Take away \\(40\\): \\(F − 40 = 15d\\). Divide by \\(15\\): \\(d = \\frac{F − 40}{15}\\)."
      },
      {
        "text": "\\(d = \\frac{F + 40}{15}\\)",
        "correct": false,
        "feedback": "Chose \\(d = \\frac{F + 40}{15}\\), getting the sign wrong. The ₹\\(40\\) is added to the fare, so it is taken away to undo it."
      },
      {
        "text": "\\(d = \\frac{F}{15} − 40\\)",
        "correct": false,
        "feedback": "Chose \\(d = \\frac{F}{15} − 40\\), by dividing before taking away \\(40\\). \\(F = 40 + 15d\\), so take away \\(40\\) first, then divide the whole of \\(F − 40\\) by \\(15\\)."
      }
    ],
    "backward": "Forming expressions from words, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you find the gradient and intercept of a line like \\(F = 40 + 15d\\)."
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "question": "The time for one complete swing (there and back) of a pendulum of length \\(l\\) is \\(T = 2\\pi\\sqrt{\\frac{l}{g}}\\), where \\(g\\) is a fixed number. Make \\(l\\) the subject.",
    "options": [
      {
        "text": "\\(l = \\frac{gT}{2\\pi}\\)",
        "correct": false,
        "feedback": "Chose \\(l = \\frac{gT}{2\\pi}\\), forgetting to square. To undo the square root, square both sides, which gives \\(T^{2}\\)."
      },
      {
        "text": "\\(l = gT^{2} − 4\\pi^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(l = gT^{2} − 4\\pi^{2}\\), subtracting \\(4\\pi^{2}\\). The \\(4\\pi^{2}\\) multiplies \\(\\frac{l}{g}\\), so it is undone by dividing."
      },
      {
        "text": "\\(l = \\frac{gT^{2}}{4\\pi^{2}}\\)",
        "correct": true,
        "feedback": "Correct. Divide by \\(2\\pi\\): \\(\\frac{T}{2\\pi} = \\sqrt{\\frac{l}{g}}\\). Square both sides: \\(\\frac{T^{2}}{4\\pi^{2}} = \\frac{l}{g}\\). Multiply by \\(g\\): \\(l = \\frac{gT^{2}}{4\\pi^{2}}\\)."
      },
      {
        "text": "\\(l = \\frac{T^{2}}{4\\pi^{2}g}\\)",
        "correct": false,
        "feedback": "Chose \\(l = \\frac{T^{2}}{4\\pi^{2}g}\\), putting \\(g\\) on the bottom. The equation has \\(\\frac{l}{g}\\), so multiplying by \\(g\\) puts \\(g\\) on the top."
      }
    ],
    "backward": "Square roots and squaring (Ch1).",
    "forward": "In a later chapter (Ch21) you rearrange formulae with square roots when you use Pythagoras."
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Simplify fully \\(\\frac{3x^{2} − 48}{x^{2} + 3x − 4}\\).",
    "options": [
      {
        "text": "\\(\\frac{3(x + 4)}{x − 1}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3(x + 4)}{x − 1}\\), getting the sign wrong in the bracket that is left. The factors of \\(x^{2} − 16\\) are \\((x − 4)\\) and \\((x + 4)\\); after cancelling \\((x + 4)\\), \\((x − 4)\\) is left."
      },
      {
        "text": "\\(\\frac{x − 4}{x − 1}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 4}{x − 1}\\), forgetting the common factor \\(3\\). The top is \\(3x^{2} − 48 = 3(x^{2} − 16)\\), so the \\(3\\) stays on the top."
      },
      {
        "text": "\\(\\frac{3(x − 4)(x + 4)}{(x + 4)(x − 1)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3(x − 4)(x + 4)}{(x + 4)(x − 1)}\\), factorising correctly but not cancelling the common factor \\((x + 4)\\). The fraction is not fully simplified."
      },
      {
        "text": "\\(\\frac{3(x − 4)}{x − 1}\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(3x^{2} − 48 = 3(x − 4)(x + 4)\\). The bottom factorises: \\(x^{2} + 3x − 4 = (x + 4)(x − 1)\\). The common factor \\((x + 4)\\) cancels from the top and the bottom, leaving \\(\\frac{3(x − 4)}{x − 1}\\)."
      }
    ],
    "backward": "A common factor and the difference of two squares (Ch2).",
    "forward": "Later in this chapter you combine factorising with cancelling in the middle of a longer multiplication."
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "Which is the best plan for simplifying \\((\\frac{x^{2} − 1}{x + 5}) ÷ (\\frac{x − 1}{x^{2} + 5x})\\)?",
    "options": [
      {
        "text": "Turn the second fraction over, multiply, factorise, then cancel",
        "correct": true,
        "feedback": "Correct. Dividing by a fraction is multiplying by its reciprocal: \\(\\frac{x^{2} − 1}{x + 5} × \\frac{x^{2} + 5x}{x − 1}\\). Then \\(x^{2} − 1 = (x − 1)(x + 1)\\) and \\(x^{2} + 5x = x(x + 5)\\), so \\((x − 1)\\) and \\((x + 5)\\) cancel, leaving \\(x(x + 1)\\)."
      },
      {
        "text": "Cancel the \\(x^{2}\\) terms first, then divide what is left over",
        "correct": false,
        "feedback": "Chose \"Cancel the \\(x^{2}\\) terms first, then divide what is left over\". \\(x^{2}\\) is a term inside a bracket, not a factor, so it cannot be cancelled."
      },
      {
        "text": "Multiply the tops and the bottoms as they are, then cancel",
        "correct": false,
        "feedback": "Chose \"Multiply the tops and the bottoms as they are, then cancel\". That is the rule for multiplying. For a division, turn the second fraction upside down first."
      },
      {
        "text": "Find a common denominator first, as when adding fractions",
        "correct": false,
        "feedback": "Chose \"Find a common denominator first, as when adding fractions\". A common denominator is needed to add or subtract; to divide, multiply by the reciprocal."
      }
    ],
    "backward": "Fractions, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you use the same plan when the fractions have quadratic tops and bottoms."
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "Write \\(\\frac{1}{4x + 20} − \\frac{5}{x + 5}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(−\\frac{19}{4(x + 5)}\\)",
        "correct": true,
        "feedback": "Correct. The common denominator is \\(4(x + 5)\\). Rewrite both fractions over it: the second top is multiplied by \\(4\\). Then subtract the tops, taking care with every sign: \\(−\\frac{19}{4(x + 5)}\\)."
      },
      {
        "text": "\\(−\\frac{4}{3x + 15}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{4}{3x + 15}\\), combining the tops and combining the bottoms. Fractions with different bottoms cannot be combined like this: they need a common denominator first."
      },
      {
        "text": "\\(−\\frac{4}{4(x + 5)}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{4}{4(x + 5)}\\), using the common denominator but not multiplying the tops by the factors that were missing. Each top must be multiplied by the same thing as its bottom."
      },
      {
        "text": "\\(\\frac{−19x − 95}{(4x + 20)(x + 5)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{−19x − 95}{(4x + 20)(x + 5)}\\), using the product of the bottoms as the common denominator. This gives a fraction equal to the answer, but a smaller common denominator, \\(4(x + 5)\\), exists, so the answer is not fully simplified."
      }
    ],
    "backward": "Taking out a common factor (Ch2).",
    "forward": "Later in this chapter you simplify a bottom before you look for the common denominator."
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "What is the minimum value of \\(5x^{2} + 30x − 2\\)?",
    "options": [
      {
        "text": "\\(43\\)",
        "correct": false,
        "feedback": "Chose \\(43\\), adding \\(45\\) instead of subtracting it. The square has an extra \\(45\\), which must be taken away."
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\), the value of \\(x\\) where the minimum occurs. The question asks for the minimum value of the expression."
      },
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\), the constant term. The minimum value is the number added after the completed square."
      },
      {
        "text": "\\(−47\\)",
        "correct": true,
        "feedback": "Correct. \\(5x^{2} + 30x − 2 = 5(x + 3)^{2} − 47\\). The bracket squared is never negative, so the least value is the number added at the end, \\(−47\\), when \\(x = −3\\)."
      }
    ],
    "backward": "Completing the square (earlier in this chapter) and squares never being negative.",
    "forward": "In a later chapter you find turning points of curves in the same way."
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "A trapezium has parallel sides \\(a\\) and \\(b\\) and height \\(h\\). Its area is \\(A = \\frac{(a + b)h}{2}\\). Make \\(a\\) the subject.",
    "options": [
      {
        "text": "\\(a = \\frac{2A − b}{h}\\)",
        "correct": false,
        "feedback": "Chose \\(a = \\frac{2A − b}{h}\\), subtracting \\(b\\) before dividing by \\(h\\). The \\(b\\) is inside the bracket with \\(a\\), so divide by \\(h\\) first."
      },
      {
        "text": "\\(a = \\frac{2A}{h} − b\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides by \\(2\\): \\(2A = (a + b)h\\). Divide both sides by \\(h\\): \\(\\frac{2A}{h} = a + b\\). Subtract \\(b\\): \\(a = \\frac{2A}{h} − b\\)."
      },
      {
        "text": "\\(a = \\frac{2A}{h} + b\\)",
        "correct": false,
        "feedback": "Chose \\(a = \\frac{2A}{h} + b\\), getting the sign wrong. After \\(\\frac{2A}{h} = a + b\\), subtract \\(b\\) from both sides."
      },
      {
        "text": "\\(a = \\frac{A}{2h} − b\\)",
        "correct": false,
        "feedback": "Chose \\(a = \\frac{A}{2h} − b\\), dividing by \\(2\\) instead of multiplying by \\(2\\). The formula divides by \\(2\\), so undo it by multiplying both sides by \\(2\\) first."
      }
    ],
    "backward": "The area of a trapezium and rearranging, from earlier years.",
    "forward": "In a later chapter you use the area of a trapezium when you find areas of compound shapes."
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "question": "Make \\(x\\) the subject of \\(ax + b = cx + d\\), where a ≠ \\(c\\).",
    "options": [
      {
        "text": "\\(x = \\frac{d − b}{a + c}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{d − b}{a + c}\\), adding the \\(x\\) terms. \\(ax\\) and \\(cx\\) are on opposite sides, so \\(cx\\) is subtracted from both sides, which gives \\((a − c)x\\)."
      },
      {
        "text": "\\(x = \\frac{b − d}{a − c}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{b − d}{a − c}\\), getting the signs wrong when moving terms across. Subtracting \\(cx\\) and \\(b\\) from both sides gives \\(ax − cx = d − b\\)."
      },
      {
        "text": "\\(x = \\frac{d + b}{a − c}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{d + b}{a − c}\\), adding \\(b\\) to the right instead of subtracting it. To move +\\(b\\) to the right, subtract it from both sides."
      },
      {
        "text": "\\(x = \\frac{d − b}{a − c}\\)",
        "correct": true,
        "feedback": "Correct. Collect the \\(x\\) terms on one side and the other terms on the other: \\(ax − cx = d − b\\). Factorise: \\(x(a − c) = d − b\\). Divide by \\((a − c)\\): \\(x = \\frac{d − b}{a − c}\\)."
      }
    ],
    "backward": "Factorising by taking out a common factor (Ch2).",
    "forward": "In a later chapter you use this when you solve simultaneous equations by rearranging."
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "A fraction was simplified by cancelling the common factor \\((x + 1)\\). The answer was \\(\\frac{x + 6}{x − 3}\\). What was the fraction before it was simplified?",
    "options": [
      {
        "text": "\\(\\frac{x^{2} + 7x + 6}{x^{2} − 2x − 3}\\)",
        "correct": true,
        "feedback": "Correct. Multiply the top and the bottom by \\((x + 1)\\): \\((x + 6)(x + 1) = x^{2} + 7x + 6\\) and \\((x − 3)(x + 1) = x^{2} − 2x − 3\\). The fraction was \\(\\frac{x^{2} + 7x + 6}{x^{2} − 2x − 3}\\)."
      },
      {
        "text": "\\(\\frac{x^{2} + 7x + 7}{x^{2} − 2x − 3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x^{2} + 7x + 7}{x^{2} − 2x − 3}\\), by adding \\(6\\) and \\(1\\) for the number term on the top. Expanding \\((x + 6)(x + 1)\\) gives \\(6 × 1 = 6\\), not \\(7\\)."
      },
      {
        "text": "\\(\\frac{x + 7}{x − 2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 7}{x − 2}\\), by adding \\(1\\) to each bracket. The factor \\((x + 1)\\) multiplies the top and the bottom; it is not added."
      },
      {
        "text": "\\(\\frac{x^{2} + 7x + 6}{x^{2} + 4x + 3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x^{2} + 7x + 6}{x^{2} + 4x + 3}\\), by using \\((x + 3)\\) instead of \\((x − 3)\\) on the bottom. Multiply the bottom by \\((x + 1)\\): \\((x − 3)(x + 1) = x^{2} − 2x − 3\\)."
      }
    ],
    "backward": "Expanding brackets (Ch2).",
    "forward": "Later in this chapter you check a simplified fraction by multiplying back like this."
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "Simplify fully \\((\\frac{x^{2} + 6x + 8}{x^{2} − 25}) × (\\frac{x^{2} + x − 30}{x + 2})\\).",
    "options": [
      {
        "text": "\\(\\frac{(x − 6)(x + 4)}{x + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 6)(x + 4)}{x + 5}\\), getting a sign wrong in the bracket \\((x + 6)\\). The second top factorises as \\((x − 5)(x + 6)\\)."
      },
      {
        "text": "\\(\\frac{x + 5}{(x + 4)(x + 6)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 5}{(x + 4)(x + 6)}\\), writing the answer upside down. The top and bottom of the answer have swapped places."
      },
      {
        "text": "\\(\\frac{(x + 4)(x + 6)}{x + 5}\\)",
        "correct": true,
        "feedback": "Correct. Factorise: \\(x^{2} + 6x + 8 = (x + 4)(x + 2)\\); \\(x^{2} − 25 = (x − 5)(x + 5)\\); \\(x^{2} + x − 30 = (x − 5)(x + 6)\\). Multiply across: \\(\\frac{(x + 4)(x + 2)(x − 5)(x + 6)}{(x − 5)(x + 5)(x + 2)}\\). Then cancel the common factors to get \\(\\frac{(x + 4)(x + 6)}{x + 5}\\)."
      },
      {
        "text": "\\(\\frac{x + 4}{x + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 4}{x + 5}\\), losing the bracket \\((x + 6)\\). Only \\((x + 2)\\) and \\((x − 5)\\) cancel; \\((x + 6)\\) is still on the top."
      }
    ],
    "backward": "Factorising two quadratics (Ch2).",
    "forward": "Later in this chapter you use this in a division of two quadratic fractions."
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "A cyclist rides \\(15\\) km to a village at \\(x\\) km per hour and rides back at \\((x + 5)\\) km per hour. Which single fraction gives the total time in hours?",
    "options": [
      {
        "text": "\\(\\frac{15(2x + 5)}{x + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{15(2x + 5)}{x + 5}\\), by leaving \\(x\\) out of the denominator. The common denominator is \\(x(x + 5)\\)."
      },
      {
        "text": "\\(\\frac{30}{2x + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{30}{2x + 5}\\), by adding the tops and adding the bottoms. The times \\(\\frac{15}{x}\\) and \\(\\frac{15}{x + 5}\\) need a common denominator."
      },
      {
        "text": "\\(\\frac{15(2x + 5)}{x(x + 5)}\\)",
        "correct": true,
        "feedback": "Correct. Time is distance divided by speed, so the times are \\(\\frac{15}{x}\\) and \\(\\frac{15}{x + 5}\\). \\(\\frac{15}{x} + \\frac{15}{x + 5} = \\frac{15(x + 5) + 15x}{x(x + 5)} = \\frac{15(2x + 5)}{x(x + 5)}\\)."
      },
      {
        "text": "\\(\\frac{30}{x + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{30}{x + 5}\\), by using the return speed for both journeys. The first ride is at \\(x\\) km per hour."
      }
    ],
    "backward": "Speed, distance and time, from earlier years.",
    "forward": "In a later chapter you solve an equation like this to find the speed of the cyclist."
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "What is the maximum value of \\(−x^{2} + 4x + 3\\)?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. \\(−x^{2} + 4x + 3 = 7 − (x − 2)^{2}\\). The bracket squared is at least \\(0\\), so \\(7 − (x − 2)^{2}\\) is at most \\(7\\). The maximum value is \\(7\\), when \\(x = 2\\)."
      },
      {
        "text": "\\(−1\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\), subtracting \\(4\\) instead of adding it. \\(−x^{2} + 4x = −(x − 2)^{2} + 4\\), so \\(4\\) is added to \\(3\\)."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), the value of \\(x\\) where the maximum occurs. The question asks for the maximum value of the expression."
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), the constant term. The maximum is the constant plus the extra from completing the square."
      }
    ],
    "backward": "Completing the square (earlier in this chapter) and squares never being negative.",
    "forward": "In a later chapter you find the highest point of a curve that opens downwards."
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "Temperatures in degrees Fahrenheit and Celsius are linked by \\(C = \\frac{5(F − 32)}{9}\\). Make \\(F\\) the subject.",
    "options": [
      {
        "text": "\\(F = \\frac{9C}{5} − 32\\)",
        "correct": false,
        "feedback": "Chose \\(F = \\frac{9C}{5} − 32\\), getting the sign wrong. After \\(\\frac{9C}{5} = F − 32\\), add \\(32\\) to both sides."
      },
      {
        "text": "\\(F = \\frac{9C}{5} + 32\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides by \\(9\\): \\(9C = 5(F − 32)\\). Divide both sides by \\(5\\): \\(\\frac{9C}{5} = F − 32\\). Add \\(32\\): \\(F = \\frac{9C}{5} + 32\\)."
      },
      {
        "text": "\\(F = \\frac{9C + 32}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(F = \\frac{9C + 32}{5}\\), adding \\(32\\) before dividing by \\(5\\). The \\(32\\) belongs to \\(F\\), not to \\(9C\\), so divide by \\(5\\) first."
      },
      {
        "text": "\\(F = \\frac{5C}{9} + 32\\)",
        "correct": false,
        "feedback": "Chose \\(F = \\frac{5C}{9} + 32\\), dividing by \\(9\\) instead of multiplying by \\(9\\) (and multiplying by \\(5\\)). Multiply both sides by \\(9\\), then divide by \\(5\\)."
      }
    ],
    "backward": "Expressions and formulae, from Stage 9 (S9-Ch2) (substituting into formulae) and fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter (Ch7) you find the inverse of a function by rearranging it like this."
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "question": "The average speed for a journey there at a km per hour and back at \\(b\\) km per hour is \\(v = \\frac{2ab}{a + b}\\). Make \\(a\\) the subject.",
    "options": [
      {
        "text": "\\(a = \\frac{vb}{2b + v}\\)",
        "correct": false,
        "feedback": "Chose \\(a = \\frac{vb}{2b + v}\\), adding \\(va\\) instead of taking it away. \\(vb = 2ab − va\\), so the bracket is \\((2b − v)\\)."
      },
      {
        "text": "\\(a = \\frac{v(a + b)}{2b}\\)",
        "correct": false,
        "feedback": "Chose \\(a = \\frac{v(a + b)}{2b}\\), which still has a on the right. Expand the bracket, collect the a terms on one side, then factorise."
      },
      {
        "text": "\\(a = \\frac{vb}{2b − v}\\)",
        "correct": true,
        "feedback": "Correct. Multiply by \\((a + b)\\): \\(va + vb = 2ab\\). Collect the a terms: \\(vb = 2ab − va = a(2b − v)\\). Divide: \\(a = \\frac{vb}{2b − v}\\)."
      },
      {
        "text": "\\(a = \\frac{vb}{v − 2b}\\)",
        "correct": false,
        "feedback": "Chose \\(a = \\frac{vb}{v − 2b}\\), getting the signs the wrong way round when collecting the a terms. From \\(va + vb = 2ab\\): \\(vb = 2ab − va = a(2b − v)\\)."
      }
    ],
    "backward": "Multiplying both sides of an equation by a bracket, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter you rearrange formulae like this to find an inverse function."
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Simplify \\(\\frac{x^{2} − 2x − 8}{4 − x}\\).",
    "options": [
      {
        "text": "\\(−(x − 2)\\)",
        "correct": false,
        "feedback": "Chose \\(−(x − 2)\\), getting the sign wrong in the bracket that is left. The top factorises as \\((x − 4)(x + 2)\\), so \\((x + 2)\\) is left."
      },
      {
        "text": "\\(\\frac{(x − 4)(x + 2)}{4 − x}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 4)(x + 2)}{4 − x}\\), factorising the top but not cancelling. The factor \\((x − 4)\\) is on the top, and \\(4 − x\\) is its opposite, so they cancel with a minus sign. The fraction is not fully simplified."
      },
      {
        "text": "\\(x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(x + 2\\), ignoring the sign. The bottom is \\(4 − x\\), which is \\(−1\\) times \\((x − 4)\\), so cancelling leaves a minus sign."
      },
      {
        "text": "\\(−(x + 2)\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(x^{2} − 2x − 8 = (x − 4)(x + 2)\\). The bottom is a negative multiple of \\((x − 4)\\): \\(4 − x = −(x − 4)\\). Cancel \\((x − 4)\\), which leaves a minus sign: the answer is \\(−(x + 2)\\)."
      }
    ],
    "backward": "Factorising a quadratic and negative signs in brackets (Ch2).",
    "forward": "In a later chapter (Ch6) you solve equations with algebraic fractions, where reversed brackets appear again."
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "What must \\(\\frac{x + 2}{x − 5}\\) be multiplied by to give \\(\\frac{x + 2}{x + 5}\\)?",
    "options": [
      {
        "text": "\\(\\frac{x + 2}{x + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 2}{x + 5}\\), giving the target itself. Multiplying the given fraction by this would not return the target."
      },
      {
        "text": "\\(\\frac{x − 5}{x + 2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 5}{x + 2}\\), giving the reciprocal of the given fraction. That would only make the product \\(1\\), not \\(\\frac{x + 2}{x + 5}\\)."
      },
      {
        "text": "\\(\\frac{x + 5}{x − 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 5}{x − 5}\\), turning the answer upside down. The bracket \\((x − 5)\\) on the bottom of the given fraction has to be cancelled, so it belongs on the top of the answer, not the bottom."
      },
      {
        "text": "\\(\\frac{x − 5}{x + 5}\\)",
        "correct": true,
        "feedback": "Correct. Divide the target by the given fraction: \\((\\frac{x + 2}{x + 5}) ÷ (\\frac{x + 2}{x − 5}) = (\\frac{x + 2}{x + 5}) × (\\frac{x − 5}{x + 2}) = \\frac{x − 5}{x + 5}\\). Check: \\((\\frac{x + 2}{x − 5}) × (\\frac{x − 5}{x + 5})\\) cancels to \\(\\frac{x + 2}{x + 5}\\)."
      }
    ],
    "backward": "Multiplying and dividing fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter (Ch6) you multiply both sides of an equation by an expression to clear its fractions."
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "What is the lowest common denominator of \\(\\frac{1}{x^{2} − 36} + \\frac{1}{x + 6}\\)?",
    "options": [
      {
        "text": "\\((x − 6)(x + 6)\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} − 36 = (x − 6)(x + 6)\\), which already contains the other bottom \\((x + 6)\\). So the lowest common denominator is \\((x − 6)(x + 6)\\)."
      },
      {
        "text": "\\(x − 6\\)",
        "correct": false,
        "feedback": "Chose \\(x − 6\\), using the factor of \\(x^{2} − 36\\) that is not in \\(x + 6\\). The common denominator needs both factors of \\(x^{2} − 36\\)."
      },
      {
        "text": "\\((x − 6)(x + 6)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((x − 6)(x + 6)^{2}\\), multiplying the two bottoms together. The bottom \\(x + 6\\) is already a factor of \\(x^{2} − 36\\), so it does not need to be included again."
      },
      {
        "text": "\\(x + 6\\)",
        "correct": false,
        "feedback": "Chose \\(x + 6\\), using only the smaller bottom. The common denominator must be divisible by \\(x^{2} − 36\\) too, and \\(x + 6\\) is not."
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
    "question": "When a factory makes \\(x\\) thousand bottles a day, the cost of making each bottle is \\(C\\) rupees, where \\(C = x^{2} − 12x + 50\\). By completing the square, find the least possible cost of a bottle.",
    "options": [
      {
        "text": "\\(86\\)",
        "correct": false,
        "feedback": "Chose \\(86\\), by adding \\(6^{2} = 36\\) instead of taking it away. \\(x^{2} − 12x = (x − 6)^{2} − 36\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), which is the number of thousands of bottles a day that gives the least cost, not the cost itself."
      },
      {
        "text": "\\(14\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} − 12x + 50 = (x − 6)^{2} − 36 + 50 = (x − 6)^{2} + 14\\). A square is never negative, so the least cost is ₹\\(14\\) a bottle, when the factory makes \\(6\\) thousand bottles a day."
      },
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\), which is the constant term. Completing the square gives \\(C = (x − 6)^{2} + 14\\), and the least value is \\(14\\)."
      }
    ],
    "backward": "Expanding a squared bracket (Ch2).",
    "forward": "In a later chapter you find least and greatest values from the turning point of a graph."
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "A learner makes \\(x\\) the subject of \\(y = 4x + 9\\). Step 1: \\(y + 9 = 4x\\); Step 2: \\(\\frac{y + 9}{4} = x\\); Step 3: \\(x = \\frac{y + 9}{4}\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: the sign is wrong. To undo + \\(9\\), do the opposite: subtract \\(9\\) on both sides."
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Step 1 is where the working goes wrong: the sign is wrong. To undo + \\(9\\), do the opposite: subtract \\(9\\) on both sides. This is the first line that does not follow from the line before it."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it writes \\(x\\) on the left. The first line that does not follow is Step 1."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it divides both sides by \\(4\\). The first line that does not follow is Step 1."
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
    "question": "Make \\(x\\) the subject of \\(y = x^{2} + 6x − 4\\), where \\(x + 3\\) is positive.",
    "options": [
      {
        "text": "\\(x = \\sqrt{y} + 10\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y} + 10\\), taking the square root of \\(y\\) only and leaving the \\(13\\) outside the root. The whole of \\(y + 13\\) must be square-rooted."
      },
      {
        "text": "\\(x = \\sqrt{y + 13} + 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y + 13} + 3\\), getting the sign of the bracket number wrong. After the square root, \\(x + 3 = \\sqrt{y + 13}\\), so \\(3\\) is subtracted."
      },
      {
        "text": "\\(x = \\sqrt{y + 13} − 3\\)",
        "correct": true,
        "feedback": "Correct. Complete the square: \\(x^{2} + 6x − 4 = (x + 3)^{2} − 13\\), so \\(y = (x + 3)^{2} − 13\\). Add \\(13\\) on both sides: \\((x + 3)^{2} = y + 13\\). Take the square root, using the positive root: \\(x + 3 = \\sqrt{y + 13}\\). Then subtract \\(3\\): \\(x = \\sqrt{y + 13} − 3\\)."
      },
      {
        "text": "\\(x = \\sqrt{y − 13} − 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y − 13} − 3\\), getting the sign of \\(13\\) wrong. After completing the square, \\(y = (x + 3)^{2} − 13\\), so \\(13\\) is added to move it across."
      }
    ],
    "backward": "Completing the square, earlier in this chapter.",
    "forward": "In a later chapter you use the same two steps to solve quadratics by completing the square."
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Simplify \\(\\frac{x^{2} − 4x + 3}{3 − x}\\).",
    "options": [
      {
        "text": "\\(\\frac{(x − 3)(x − 1)}{3 − x}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 3)(x − 1)}{3 − x}\\), factorising the top but not cancelling. The factor \\((x − 3)\\) is on the top, and \\(3 − x\\) is its opposite, so they cancel with a minus sign. The fraction is not fully simplified."
      },
      {
        "text": "\\(−(x − 1)\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(x^{2} − 4x + 3 = (x − 3)(x − 1)\\). The bottom is a negative multiple of \\((x − 3)\\): \\(3 − x = −(x − 3)\\). Cancel \\((x − 3)\\), which leaves a minus sign: the answer is \\(−(x − 1)\\)."
      },
      {
        "text": "\\(x − 1\\)",
        "correct": false,
        "feedback": "Chose \\(x − 1\\), ignoring the sign. The bottom is \\(3 − x\\), which is \\(−1\\) times \\((x − 3)\\), so cancelling leaves a minus sign."
      },
      {
        "text": "\\(−(x + 1)\\)",
        "correct": false,
        "feedback": "Chose \\(−(x + 1)\\), getting the sign wrong in the bracket that is left. The top factorises as \\((x − 3)(x − 1)\\), so \\((x − 1)\\) is left."
      }
    ],
    "backward": "Factorising a quadratic and negative signs in brackets (Ch2).",
    "forward": "In a later chapter (Ch6) you solve equations with algebraic fractions, where reversed brackets appear again."
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "A fraction was simplified by cancelling the common factor \\((x + 4)\\). The answer was \\(\\frac{x + 7}{x − 3}\\). What was the fraction before it was simplified?",
    "options": [
      {
        "text": "\\(\\frac{x^{2} + 11x + 28}{x^{2} + 7x + 12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x^{2} + 11x + 28}{x^{2} + 7x + 12}\\), by using \\((x + 3)\\) instead of \\((x − 3)\\) on the bottom. Multiply the bottom by \\((x + 4)\\): \\((x − 3)(x + 4) = x^{2} + x − 12\\)."
      },
      {
        "text": "\\(\\frac{x^{2} + 11x + 11}{x^{2} + x − 12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x^{2} + 11x + 11}{x^{2} + x − 12}\\), by adding \\(7\\) and \\(4\\) for the number term on the top. Expanding \\((x + 7)(x + 4)\\) gives \\(7 × 4 = 28\\), not \\(11\\)."
      },
      {
        "text": "\\(\\frac{x + 11}{x + 1}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 11}{x + 1}\\), by adding \\(4\\) to each bracket. The factor \\((x + 4)\\) multiplies the top and the bottom; it is not added."
      },
      {
        "text": "\\(\\frac{x^{2} + 11x + 28}{x^{2} + x − 12}\\)",
        "correct": true,
        "feedback": "Correct. Multiply the top and the bottom by \\((x + 4)\\): \\((x + 7)(x + 4) = x^{2} + 11x + 28\\) and \\((x − 3)(x + 4) = x^{2} + x − 12\\). The fraction was \\(\\frac{x^{2} + 11x + 28}{x^{2} + x − 12}\\)."
      }
    ],
    "backward": "Expanding brackets (Ch2).",
    "forward": "Later in this chapter you check a simplified fraction by multiplying back like this."
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "Simplify fully \\((\\frac{x^{2} − 16}{x^{2} + 6x + 5}) × (\\frac{x^{2} − 25}{x − 4})\\).",
    "options": [
      {
        "text": "\\(\\frac{(x + 4)(x − 4)(x + 5)(x − 5)}{(x + 5)(x + 1)(x − 4)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x + 4)(x − 4)(x + 5)(x − 5)}{(x + 5)(x + 1)(x − 4)}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified."
      },
      {
        "text": "\\(\\frac{x + 1}{(x − 5)(x + 4)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 1}{(x − 5)(x + 4)}\\), writing the answer upside down. The top and bottom of the answer have swapped places."
      },
      {
        "text": "\\(\\frac{(x + 4)(x + 5)}{x + 1}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x + 4)(x + 5)}{x + 1}\\), getting a sign wrong in the bracket \\((x − 5)\\). The second top factorises as \\((x + 5)(x − 5)\\)."
      },
      {
        "text": "\\(\\frac{(x − 5)(x + 4)}{x + 1}\\)",
        "correct": true,
        "feedback": "Correct. Factorise: \\(x^{2} − 16 = (x + 4)(x − 4)\\); \\(x^{2} + 6x + 5 = (x + 5)(x + 1)\\); \\(x^{2} − 25 = (x + 5)(x − 5)\\). Multiply across: \\(\\frac{(x + 4)(x − 4)(x + 5)(x − 5)}{(x + 5)(x + 1)(x − 4)}\\). Then cancel the common factors to get \\(\\frac{(x − 5)(x + 4)}{x + 1}\\)."
      }
    ],
    "backward": "Factorising two quadratics (Ch2).",
    "forward": "Later in this chapter you use this in a division of two quadratic fractions."
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "What must \\(\\frac{x + 7}{x + 1}\\) be multiplied by to give \\(\\frac{x + 7}{x + 8}\\)?",
    "options": [
      {
        "text": "\\(\\frac{x + 8}{x + 1}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 8}{x + 1}\\), turning the answer upside down. The bracket \\((x + 1)\\) on the bottom of the given fraction has to be cancelled, so it belongs on the top of the answer, not the bottom."
      },
      {
        "text": "\\(\\frac{x + 1}{x + 8}\\)",
        "correct": true,
        "feedback": "Correct. Divide the target by the given fraction: \\((\\frac{x + 7}{x + 8}) ÷ (\\frac{x + 7}{x + 1}) = (\\frac{x + 7}{x + 8}) × (\\frac{x + 1}{x + 7}) = \\frac{x + 1}{x + 8}\\). Check: \\((\\frac{x + 7}{x + 1}) × (\\frac{x + 1}{x + 8})\\) cancels to \\(\\frac{x + 7}{x + 8}\\)."
      },
      {
        "text": "\\(\\frac{x + 7}{x + 8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 7}{x + 8}\\), giving the target itself. Multiplying the given fraction by this would not return the target."
      },
      {
        "text": "\\(\\frac{x + 1}{x + 7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 1}{x + 7}\\), giving the reciprocal of the given fraction. That would only make the product \\(1\\), not \\(\\frac{x + 7}{x + 8}\\)."
      }
    ],
    "backward": "Multiplying and dividing fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter (Ch6) you multiply both sides of an equation by an expression to clear its fractions."
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "A cyclist rides \\(12\\) km to a village at \\(x\\) km per hour and rides back at \\((x + 8)\\) km per hour. Which single fraction gives the total time in hours?",
    "options": [
      {
        "text": "\\(\\frac{24(x + 4)}{x(x + 8)}\\)",
        "correct": true,
        "feedback": "Correct. Time is distance divided by speed, so the times are \\(\\frac{12}{x}\\) and \\(\\frac{12}{x + 8}\\). \\(\\frac{12}{x} + \\frac{12}{x + 8} = \\frac{12(x + 8) + 12x}{x(x + 8)} = \\frac{24(x + 4)}{x(x + 8)}\\)."
      },
      {
        "text": "\\(\\frac{24(x + 4)}{x + 8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{24(x + 4)}{x + 8}\\), by leaving \\(x\\) out of the denominator. The common denominator is \\(x(x + 8)\\)."
      },
      {
        "text": "\\(\\frac{24}{x + 8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{24}{x + 8}\\), by using the return speed for both journeys. The first ride is at \\(x\\) km per hour."
      },
      {
        "text": "\\(\\frac{24}{2x + 8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{24}{2x + 8}\\), by adding the tops and adding the bottoms. The times \\(\\frac{12}{x}\\) and \\(\\frac{12}{x + 8}\\) need a common denominator."
      }
    ],
    "backward": "Speed, distance and time, from earlier years.",
    "forward": "In a later chapter you solve an equation like this to find the speed of the cyclist."
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "One tap fills a tank in \\(x\\) hours and a second tap fills it in \\(x + 6\\) hours. Which single fraction gives the part of the tank both taps fill together in one hour?",
    "options": [
      {
        "text": "\\(\\frac{2x + 6}{x + 6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2x + 6}{x + 6}\\), by leaving \\(x\\) out of the denominator. The common denominator is \\(x(x + 6)\\)."
      },
      {
        "text": "\\(\\frac{2}{2x + 6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{2x + 6}\\), by adding the tops and adding the bottoms. Fractions are added over a common denominator: \\(x(x + 6)\\)."
      },
      {
        "text": "\\(\\frac{1}{2x + 6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2x + 6}\\), by adding the times. Together the taps are faster, so add the rates \\(\\frac{1}{x}\\) and \\(\\frac{1}{x + 6}\\), not the times."
      },
      {
        "text": "\\(\\frac{2x + 6}{x(x + 6)}\\)",
        "correct": true,
        "feedback": "Correct. In one hour the taps fill \\(\\frac{1}{x}\\) and \\(\\frac{1}{x + 6}\\) of the tank. \\(\\frac{1}{x} + \\frac{1}{x + 6} = \\frac{x + 6 + x}{x(x + 6)} = \\frac{2x + 6}{x(x + 6)}\\)."
      }
    ],
    "backward": "Adding fractions with different denominators, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter you solve equations with fractions like this to find how long the taps take."
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "When a factory makes \\(x\\) thousand bottles a day, the cost of making each bottle is \\(C\\) rupees, where \\(C = x^{2} − 14x + 59\\). By completing the square, find the least possible cost of a bottle.",
    "options": [
      {
        "text": "\\(59\\)",
        "correct": false,
        "feedback": "Chose \\(59\\), which is the constant term. Completing the square gives \\(C = (x − 7)^{2} + 10\\), and the least value is \\(10\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\), which is the number of thousands of bottles a day that gives the least cost, not the cost itself."
      },
      {
        "text": "\\(108\\)",
        "correct": false,
        "feedback": "Chose \\(108\\), by adding \\(7^{2} = 49\\) instead of taking it away. \\(x^{2} − 14x = (x − 7)^{2} − 49\\)."
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} − 14x + 59 = (x − 7)^{2} − 49 + 59 = (x − 7)^{2} + 10\\). A square is never negative, so the least cost is ₹\\(10\\) a bottle, when the factory makes \\(7\\) thousand bottles a day."
      }
    ],
    "backward": "Expanding a squared bracket (Ch2).",
    "forward": "In a later chapter you find least and greatest values from the turning point of a graph."
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "What is the minimum value of \\(3x^{2} − 6x − 7\\)?",
    "options": [
      {
        "text": "\\(−10\\)",
        "correct": true,
        "feedback": "Correct. \\(3x^{2} − 6x − 7 = 3(x − 1)^{2} − 10\\). The bracket squared is never negative, so the least value is the number added at the end, \\(−10\\), when \\(x = 1\\)."
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), the value of \\(x\\) where the minimum occurs. The question asks for the minimum value of the expression."
      },
      {
        "text": "\\(−7\\)",
        "correct": false,
        "feedback": "Chose \\(−7\\), the constant term. The minimum value is the number added after the completed square."
      },
      {
        "text": "\\(−8\\)",
        "correct": false,
        "feedback": "Chose \\(−8\\), subtracting \\(1\\) instead of \\(3\\). The bracket is multiplied by \\(3\\), so \\(3 × 1 = 3\\) is taken away."
      }
    ],
    "backward": "Completing the square (earlier in this chapter) and squares never being negative.",
    "forward": "In a later chapter you find turning points of curves in the same way."
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "A taxi charges ₹\\(50\\) to start plus ₹\\(12\\) for each kilometre. The fare for \\(d\\) km is ₹\\(F\\). Which formula gives \\(d\\) in terms of \\(F\\)?",
    "options": [
      {
        "text": "\\(d = \\frac{F − 50}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(F = 50 + 12d\\). Take away \\(50\\): \\(F − 50 = 12d\\). Divide by \\(12\\): \\(d = \\frac{F − 50}{12}\\)."
      },
      {
        "text": "\\(d = 12(F − 50)\\)",
        "correct": false,
        "feedback": "Chose \\(d = 12(F − 50)\\), multiplying instead of dividing. The \\(12\\) multiplies \\(d\\), so divide by \\(12\\)."
      },
      {
        "text": "\\(d = \\frac{F}{12} − 50\\)",
        "correct": false,
        "feedback": "Chose \\(d = \\frac{F}{12} − 50\\), by dividing before taking away \\(50\\). \\(F = 50 + 12d\\), so take away \\(50\\) first, then divide the whole of \\(F − 50\\) by \\(12\\)."
      },
      {
        "text": "\\(d = \\frac{F + 50}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(d = \\frac{F + 50}{12}\\), getting the sign wrong. The ₹\\(50\\) is added to the fare, so it is taken away to undo it."
      }
    ],
    "backward": "Forming expressions from words, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you find the gradient and intercept of a line like \\(F = 50 + 12d\\)."
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "A learner makes \\(x\\) the subject of \\(y = 4x − 3\\). Step 1: \\(y + 3 = 4x\\); Step 2: \\(\\frac{y + 3}{4} = x\\); Step 3: \\(x = \\frac{y + 3}{4}\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it divides both sides by \\(4\\). Every line follows from the one before it."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it adds \\(3\\) on both sides. Every line follows from the one before it."
      },
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is correct: step 1 adds \\(3\\) on both sides; step 2 divides both sides by \\(4\\); step 3 writes \\(x\\) on the left."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it writes \\(x\\) on the left. Every line follows from the one before it."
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
    "question": "Make \\(x\\) the subject of \\(y = x^{2} + 10x + 10\\), where \\(x + 5\\) is positive.",
    "options": [
      {
        "text": "\\(x = \\sqrt{y + 15 − 25}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y + 15 − 25}\\), treating \\((x + 5)^{2}\\) as \\(x^{2} + 25\\), which leaves \\(25\\) to take away inside the root. Squaring the bracket also gives a middle term, so take the square root of both sides first, \\(x + 5 = \\sqrt{y + 15}\\), then move the \\(5\\)."
      },
      {
        "text": "\\(x = \\sqrt{y + 15} − 5\\)",
        "correct": true,
        "feedback": "Correct. Complete the square: \\(x^{2} + 10x + 10 = (x + 5)^{2} − 15\\), so \\(y = (x + 5)^{2} − 15\\). Add \\(15\\) on both sides: \\((x + 5)^{2} = y + 15\\). Take the square root, using the positive root: \\(x + 5 = \\sqrt{y + 15}\\). Then subtract \\(5\\): \\(x = \\sqrt{y + 15} − 5\\)."
      },
      {
        "text": "\\(x = \\sqrt{y} + 10\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y} + 10\\), taking the square root of \\(y\\) only and leaving the \\(15\\) outside the root. The whole of \\(y + 15\\) must be square-rooted."
      },
      {
        "text": "\\(x = \\sqrt{y − 15} − 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y − 15} − 5\\), getting the sign of \\(15\\) wrong. After completing the square, \\(y = (x + 5)^{2} − 15\\), so \\(15\\) is added to move it across."
      }
    ],
    "backward": "Completing the square, earlier in this chapter.",
    "forward": "In a later chapter you use the same two steps to solve quadratics by completing the square."
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Two rectangles both have width \\((x + 1)\\) cm. Their areas are \\(x^{2} + 6x + 5\\) cm² and \\(x^{2} + 5x + 4\\) cm². Which expression gives the length of the first rectangle divided by the length of the second, fully simplified?",
    "options": [
      {
        "text": "\\(\\frac{x + 4}{x + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 4}{x + 5}\\), by writing the ratio upside down. The first length goes on top."
      },
      {
        "text": "\\(\\frac{5}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{4}\\), by cancelling the \\(x\\) terms. \\(x\\) is added in \\(x + 5\\), not multiplied, so it cannot be cancelled."
      },
      {
        "text": "\\(\\frac{x + 1}{x + 4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 1}{x + 4}\\), by using the width \\((x + 1)\\) as the first length. Factorise \\(x^{2} + 6x + 5\\): the length is the other bracket, \\((x + 5)\\)."
      },
      {
        "text": "\\(\\frac{x + 5}{x + 4}\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} + 6x + 5 = (x + 1)(x + 5)\\) and \\(x^{2} + 5x + 4 = (x + 1)(x + 4)\\), so the lengths are \\((x + 5)\\) and \\((x + 4)\\). The ratio is \\(\\frac{x + 5}{x + 4}\\)."
      }
    ],
    "backward": "Factorising expressions and quadratics (Ch2).",
    "forward": "Later in this chapter you factorise first, then cancel, when you multiply and divide fractions."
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
  title: "Algebraic Fractions and Rearranging Formulae — Synthesis",
  subtitle: "Grade 9 · Level 3 · Synthesis",
  description: "Simplifying, multiplying, dividing, adding and subtracting algebraic fractions, completing the square, and changing the subject of a formula — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This diagnostic mixes the ideas. Some questions describe a situation, such as two taps, a journey or a taxi fare, and you form the fraction or formula yourself. Some ask you to choose a plan, and some give you a result and ask you to work backwards. Before you calculate, decide what the question is really asking and which topics it needs, then plan the order of your steps. There is no calculator and no time limit: the thinking is the point. If you get stuck, look for the common factor or the operation you can undo first.</p><p>A question may show a learner's working: look for the first line that is not equal to the line before it. You will meet all six topics, mixed together, and some items need two of them at once.</p>",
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
