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
        "feedback": "Chose \\(\\frac{(x + 7)(x − 6)}{(x + 7)(x + 3)}\\), factorising correctly but not cancelling the common factor \\((x + 7)\\). The fraction is not fully simplified.",
        "misconceptionId": "G9-FACTORISE:w1-A"
      },
      {
        "text": "\\(\\frac{x + 6}{x + 3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 6}{x + 3}\\), getting the sign wrong in the bracket that is left on the top. The top factorises as \\((x + 7)(x − 6)\\), so \\((x − 6)\\) is left.",
        "misconceptionId": "G9-FRACTION:w1-B"
      },
      {
        "text": "\\(\\frac{x + 3}{x − 6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 3}{x − 6}\\), writing the answer upside down. The top of the answer is what is left of the numerator, not of the denominator.",
        "misconceptionId": "G9-FRACTION:w1-C"
      },
      {
        "text": "\\(\\frac{x − 6}{x + 3}\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(x^{2} + x − 42 = (x + 7)(x − 6)\\). The bottom factorises: \\(x^{2} + 10x + 21 = (x + 7)(x + 3)\\). The common factor \\((x + 7)\\) cancels from the top and the bottom, leaving \\(\\frac{x − 6}{x + 3}\\)."
      }
    ],
    "retryHint": "Factorise the top and the bottom into two brackets each. Find the bracket they share and cancel it.",
    "backward": "Factorising quadratics such as \\(x^{2} + 5x + 6\\) (Ch2).",
    "forward": "Later in this chapter you factorise two quadratics in a row when you multiply fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORISE:w1-A",
        "description": "Chose \\(\\frac{(x + 7)(x − 6)}{(x + 7)(x + 3)}\\)",
        "rootCause": "Factorisation Not Finished — Factorising correctly but not cancelling the common factor \\((x + 7)\\).",
        "remediation": "The fraction is not fully simplified."
      },
      {
        "misconceptionId": "G9-FRACTION:w1-B",
        "description": "Chose \\(\\frac{x + 6}{x + 3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Getting the sign wrong in the bracket that is left on the top.",
        "remediation": "The top factorises as \\((x + 7)(x − 6)\\), so \\((x − 6)\\) is left."
      },
      {
        "misconceptionId": "G9-FRACTION:w1-C",
        "description": "Chose \\(\\frac{x + 3}{x − 6}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Writing the answer upside down.",
        "remediation": "The top of the answer is what is left of the numerator, not of the denominator."
      }
    ]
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
        "feedback": "Chose \\(x + 1\\), getting a sign wrong in the bracket \\((x + 2)\\). The second top factorises as \\((x − 4)(x + 2)\\).",
        "misconceptionId": "G9-SIGN:w2-A"
      },
      {
        "text": "\\(\\frac{(x + 1)(x + 2)}{x − 2}\\)",
        "correct": true,
        "feedback": "Correct. Factorise: \\(x^{2} − 4x − 5 = (x + 1)(x − 5)\\); \\(x^{2} − 6x + 8 = (x − 4)(x − 2)\\); \\(x^{2} − 2x − 8 = (x − 4)(x + 2)\\). Multiply across: \\(\\frac{(x + 1)(x − 5)(x − 4)(x + 2)}{(x − 4)(x − 2)(x − 5)}\\). Then cancel the common factors to get \\(\\frac{(x + 1)(x + 2)}{x − 2}\\)."
      },
      {
        "text": "\\(\\frac{x + 1}{x − 2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 1}{x − 2}\\), losing the bracket \\((x + 2)\\). Only \\((x − 5)\\) and \\((x − 4)\\) cancel; \\((x + 2)\\) is still on the top.",
        "misconceptionId": "G9-CANCEL:w2-C"
      },
      {
        "text": "\\(\\frac{(x + 1)(x − 5)(x − 4)(x + 2)}{(x − 4)(x − 2)(x − 5)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x + 1)(x − 5)(x − 4)(x + 2)}{(x − 4)(x − 2)(x − 5)}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified.",
        "misconceptionId": "G9-CANCEL:w2-D"
      }
    ],
    "retryHint": "Factorise every top and bottom into brackets, then cancel any bracket that is on a top and on a bottom.",
    "backward": "Factorising two quadratics (Ch2).",
    "forward": "Later in this chapter you use this in a division of two quadratic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w2-A",
        "description": "Chose \\(x + 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting a sign wrong in the bracket \\((x + 2)\\).",
        "remediation": "The second top factorises as \\((x − 4)(x + 2)\\)."
      },
      {
        "misconceptionId": "G9-CANCEL:w2-C",
        "description": "Chose \\(\\frac{x + 1}{x − 2}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Losing the bracket \\((x + 2)\\).",
        "remediation": "Only \\((x − 5)\\) and \\((x − 4)\\) cancel; \\((x + 2)\\) is still on the top."
      },
      {
        "misconceptionId": "G9-CANCEL:w2-D",
        "description": "Chose \\(\\frac{(x + 1)(x − 5)(x − 4)(x + 2)}{(x − 4)(x − 2)(x − 5)}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Multiplying correctly but not cancelling the factors that appear on both the top and the bottom.",
        "remediation": "The answer is not fully simplified."
      }
    ]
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
        "feedback": "Chose \\(\\frac{−4x − 18}{(x − 6)(x + 4)}\\), subtracting only the first term of \\(x^{2} − 5x − 6\\). The minus must apply to every term of the second top, so the signs of all its terms change.",
        "misconceptionId": "G9-PARTIAL:w3-A"
      },
      {
        "text": "\\(\\frac{6x − 6}{(x − 6)(x + 4)}\\)",
        "correct": true,
        "feedback": "Correct. The common denominator is \\((x − 6)(x + 4)\\). Rewrite both fractions over it: the first top is multiplied by \\((x + 4)\\) and the second top is multiplied by \\((x − 6)\\). Then subtract the tops, taking care with every sign: \\(\\frac{6x − 6}{(x − 6)(x + 4)}\\)."
      },
      {
        "text": "\\(\\frac{x^{2} − 13}{(x − 6)(x + 4)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x^{2} − 13}{(x − 6)(x + 4)}\\), multiplying the first top by \\((x + 4)\\) but not the second top by what its bottom needed. Both tops must be scaled.",
        "misconceptionId": "G9-PARTIAL:w3-C"
      },
      {
        "text": "\\(−\\frac{4}{(x − 6)(x + 4)}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{4}{(x − 6)(x + 4)}\\), using the common denominator but not multiplying the tops by the factors that were missing. Each top must be multiplied by the same thing as its bottom.",
        "misconceptionId": "G9-FRACTION:w3-D"
      }
    ],
    "retryHint": "Make the common denominator from both bottoms. Multiply out each top carefully, then subtract, keeping the minus sign with every term.",
    "backward": "Expanding brackets (Ch2).",
    "forward": "Later in this chapter you use this when you subtract fractions whose tops are brackets.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:w3-A",
        "description": "Chose \\(\\frac{−4x − 18}{(x − 6)(x + 4)}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Subtracting only the first term of \\(x^{2} − 5x − 6\\).",
        "remediation": "The minus must apply to every term of the second top, so the signs of all its terms change."
      },
      {
        "misconceptionId": "G9-PARTIAL:w3-C",
        "description": "Chose \\(\\frac{x^{2} − 13}{(x − 6)(x + 4)}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplying the first top by \\((x + 4)\\) but not the second top by what its bottom needed.",
        "remediation": "Both tops must be scaled."
      },
      {
        "misconceptionId": "G9-FRACTION:w3-D",
        "description": "Chose \\(−\\frac{4}{(x − 6)(x + 4)}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Using the common denominator but not multiplying the tops by the factors that were missing.",
        "remediation": "Each top must be multiplied by the same thing as its bottom."
      }
    ]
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
        "feedback": "Chose \\(5(x − 10)^{2} − 102\\), halving \\(−20\\) to get \\(−10\\). The \\(5\\) in front of \\(x^{2}\\) must be taken out first: \\(5x^{2} − 20x = 5(x^{2} − 4x)\\), and half of \\(−4\\) is \\(−2\\). Expanding gives \\(5x^{2} − 100x + 398\\), not the original.",
        "misconceptionId": "G9-WRONGOP:w4-B"
      },
      {
        "text": "\\(5(x − 2)^{2} + 18\\)",
        "correct": false,
        "feedback": "Chose \\(5(x − 2)^{2} + 18\\), adding \\(20\\) instead of subtracting it. The square gives an extra \\(20\\), which must be taken away. Expanding gives \\(5x^{2} − 20x + 38\\), not the original.",
        "misconceptionId": "G9-OPSWAP:w4-C"
      },
      {
        "text": "\\(5(x − 2)^{2} − 6\\)",
        "correct": false,
        "feedback": "Chose \\(5(x − 2)^{2} − 6\\), subtracting \\(4\\) instead of \\(20\\). The bracket is multiplied by \\(5\\), so \\(5 × 4 = 20\\) must be taken away. Expanding gives \\(5x^{2} − 20x + 14\\), not the original.",
        "misconceptionId": "G9-WRONGOP:w4-D"
      }
    ],
    "retryHint": "Take the number in front of \\(x^{2}\\) out of the first two terms only. Complete the square inside the bracket, then fix the constant.",
    "backward": "Taking out a common factor (Ch2).",
    "forward": "Later in this chapter you find the least value of expressions with a number in front of \\(x^{2}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w4-B",
        "description": "Chose \\(5(x − 10)^{2} − 102\\)",
        "rootCause": "Wrong Operation Substituted — Halving \\(−20\\) to get \\(−10\\).",
        "remediation": "The \\(5\\) in front of \\(x^{2}\\) must be taken out first: \\(5x^{2} − 20x = 5(x^{2} − 4x)\\), and half of \\(−4\\) is \\(−2\\). Expanding gives \\(5x^{2} − 100x + 398\\), not the original."
      },
      {
        "misconceptionId": "G9-OPSWAP:w4-C",
        "description": "Chose \\(5(x − 2)^{2} + 18\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(20\\) instead of subtracting it.",
        "remediation": "The square gives an extra \\(20\\), which must be taken away. Expanding gives \\(5x^{2} − 20x + 38\\), not the original."
      },
      {
        "misconceptionId": "G9-WRONGOP:w4-D",
        "description": "Chose \\(5(x − 2)^{2} − 6\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(4\\) instead of \\(20\\).",
        "remediation": "The bracket is multiplied by \\(5\\), so \\(5 × 4 = 20\\) must be taken away. Expanding gives \\(5x^{2} − 20x + 14\\), not the original."
      }
    ]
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
        "feedback": "Chose \\(x = 7y + 2\\), forgetting to divide by \\(3\\). After adding \\(2\\), \\(7y + 2 = 3x\\).",
        "misconceptionId": "G9-INCOMPLETE:w5-A"
      },
      {
        "text": "\\(x = \\frac{7y − 2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{7y − 2}{3}\\), getting the sign wrong. After multiplying by \\(7\\), \\(7y = 3x − 2\\), so \\(2\\) is added.",
        "misconceptionId": "G9-SIGN:w5-B"
      },
      {
        "text": "\\(x = \\frac{7y + 2}{3}\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides by \\(7\\): \\(7y = 3x − 2\\). Add \\(2\\): \\(7y + 2 = 3x\\). Divide by \\(3\\): \\(x = \\frac{7y + 2}{3}\\)."
      },
      {
        "text": "\\(x = \\frac{7y}{3} + 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{7y}{3} + 2\\), dividing only \\(7y\\) by \\(3\\). The whole of \\(7y + 2\\) must be divided by \\(3\\).",
        "misconceptionId": "G9-PARTIAL:w5-D"
      }
    ],
    "retryHint": "Multiply both sides to clear the fraction. Then add or subtract, and divide by the number in front of \\(x\\).",
    "backward": "Fractions, from Stage 9 (S9-Ch8) and solving equations, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter (Ch8) you rearrange the equation of a straight line to make \\(y\\) the subject.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w5-A",
        "description": "Chose \\(x = 7y + 2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to divide by \\(3\\).",
        "remediation": "After adding \\(2\\), \\(7y + 2 = 3x\\)."
      },
      {
        "misconceptionId": "G9-SIGN:w5-B",
        "description": "Chose \\(x = \\frac{7y − 2}{3}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "After multiplying by \\(7\\), \\(7y = 3x − 2\\), so \\(2\\) is added."
      },
      {
        "misconceptionId": "G9-PARTIAL:w5-D",
        "description": "Chose \\(x = \\frac{7y}{3} + 2\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Dividing only \\(7y\\) by \\(3\\).",
        "remediation": "The whole of \\(7y + 2\\) must be divided by \\(3\\)."
      }
    ]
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
        "feedback": "Chose \\(x = \\sqrt{y + 5}\\), forgetting to divide by \\(5\\). After adding \\(5\\), \\(x^{2} = \\frac{y + 5}{5}\\).",
        "misconceptionId": "G9-INCOMPLETE:w6-A"
      },
      {
        "text": "\\(x = \\sqrt{\\frac{y + 5}{5}}\\)",
        "correct": true,
        "feedback": "Correct. Add \\(5\\) on both sides: \\(y + 5 = 5x^{2}\\). Divide by \\(5\\): \\(x^{2} = \\frac{y + 5}{5}\\). Take the positive square root: \\(x = \\sqrt{\\frac{y + 5}{5}}\\)."
      },
      {
        "text": "\\(x = \\sqrt{\\frac{y}{5}} + 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{\\frac{y}{5}} + 5\\), dividing only \\(y\\) by \\(5\\) and moving \\(5\\) outside the root. The whole of \\(y + 5\\) is divided by \\(5\\) inside the root.",
        "misconceptionId": "G9-PARTIAL:w6-C"
      },
      {
        "text": "\\(x = \\sqrt{\\frac{y − 5}{5}}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{\\frac{y − 5}{5}}\\), getting the sign wrong. To undo − \\(5\\), do the opposite: add \\(5\\).",
        "misconceptionId": "G9-SIGN:w6-D"
      }
    ],
    "retryHint": "Add or subtract first so that \\(x^{2}\\) is on its own. Then divide, and take the square root last.",
    "backward": "Square roots (Ch1) and solving equations, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter you solve equations of the form \\(ax^{2} + b = c\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w6-A",
        "description": "Chose \\(x = \\sqrt{y + 5}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to divide by \\(5\\).",
        "remediation": "After adding \\(5\\), \\(x^{2} = \\frac{y + 5}{5}\\)."
      },
      {
        "misconceptionId": "G9-PARTIAL:w6-C",
        "description": "Chose \\(x = \\sqrt{\\frac{y}{5}} + 5\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Dividing only \\(y\\) by \\(5\\) and moving \\(5\\) outside the root.",
        "remediation": "The whole of \\(y + 5\\) is divided by \\(5\\) inside the root."
      },
      {
        "misconceptionId": "G9-SIGN:w6-D",
        "description": "Chose \\(x = \\sqrt{\\frac{y − 5}{5}}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "To undo − \\(5\\), do the opposite: add \\(5\\)."
      }
    ]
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
        "feedback": "Chose \\(\\frac{x − 3}{2x}\\), writing the answer upside down. The top of the answer is what is left of the numerator, not of the denominator.",
        "misconceptionId": "G9-FRACTION:w7-A"
      },
      {
        "text": "\\(\\frac{2x(x − 2)}{(x − 2)(x − 3)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2x(x − 2)}{(x − 2)(x − 3)}\\), factorising correctly but not cancelling the common factor \\((x − 2)\\). The fraction is not fully simplified.",
        "misconceptionId": "G9-FACTORISE:w7-B"
      },
      {
        "text": "\\(\\frac{2x}{x − 3}\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(2x^{2} − 4x = 2x(x − 2)\\). The bottom factorises: \\(x^{2} − 5x + 6 = (x − 2)(x − 3)\\). The common factor \\((x − 2)\\) cancels from the top and the bottom, leaving \\(\\frac{2x}{x − 3}\\)."
      },
      {
        "text": "\\(\\frac{x}{x − 3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x}{x − 3}\\), forgetting the common factor \\(2\\), which stays on the top.",
        "misconceptionId": "G9-FACTORISE:w7-D"
      }
    ],
    "retryHint": "Take the common factor out of the top first. Then factorise the quadratic on the bottom and cancel the shared bracket.",
    "backward": "Taking out a common factor, then factorising a quadratic (Ch2).",
    "forward": "Later in this chapter you need the same two-stage factorising to find a common denominator.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:w7-A",
        "description": "Chose \\(\\frac{x − 3}{2x}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Writing the answer upside down.",
        "remediation": "The top of the answer is what is left of the numerator, not of the denominator."
      },
      {
        "misconceptionId": "G9-FACTORISE:w7-B",
        "description": "Chose \\(\\frac{2x(x − 2)}{(x − 2)(x − 3)}\\)",
        "rootCause": "Factorisation Not Finished — Factorising correctly but not cancelling the common factor \\((x − 2)\\).",
        "remediation": "The fraction is not fully simplified."
      },
      {
        "misconceptionId": "G9-FACTORISE:w7-D",
        "description": "Chose \\(\\frac{x}{x − 3}\\)",
        "rootCause": "Factorisation Not Finished — Forgetting the common factor \\(2\\), which stays on the top.",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      }
    ]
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
        "feedback": "Chose \\(x = \\frac{5 + 4}{y}\\), moving \\(4\\) only on the top. After multiplying out, \\(x − 4 = \\frac{5}{y}\\), so \\(4\\) is moved from the whole fraction.",
        "misconceptionId": "G9-FRACTION:w8-B"
      },
      {
        "text": "\\(x = \\frac{5}{y} − 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{5}{y} − 4\\), getting the sign wrong. From \\(y(x − 4) = 5\\), \\(x − 4 = \\frac{5}{y}\\), so \\(4\\) is added at the end.",
        "misconceptionId": "G9-SIGN:w8-C"
      },
      {
        "text": "\\(x = \\frac{y}{5} + 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{y}{5} + 4\\), turning the fraction upside down. The equation gives \\(x − 4 = \\frac{5}{y}\\), not \\(\\frac{y}{5}\\).",
        "misconceptionId": "G9-FRACTION:w8-D"
      }
    ],
    "retryHint": "Multiply both sides by the bracket on the bottom. Divide by \\(y\\), then add or subtract the number.",
    "backward": "Fractions, from Stage 9 (S9-Ch8) (reciprocals) and solving equations, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter you rearrange formulae where the subject appears twice.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:w8-B",
        "description": "Chose \\(x = \\frac{5 + 4}{y}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Moving \\(4\\) only on the top.",
        "remediation": "After multiplying out, \\(x − 4 = \\frac{5}{y}\\), so \\(4\\) is moved from the whole fraction."
      },
      {
        "misconceptionId": "G9-SIGN:w8-C",
        "description": "Chose \\(x = \\frac{5}{y} − 4\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "From \\(y(x − 4) = 5\\), \\(x − 4 = \\frac{5}{y}\\), so \\(4\\) is added at the end."
      },
      {
        "misconceptionId": "G9-FRACTION:w8-D",
        "description": "Chose \\(x = \\frac{y}{5} + 4\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Turning the fraction upside down.",
        "remediation": "The equation gives \\(x − 4 = \\frac{5}{y}\\), not \\(\\frac{y}{5}\\)."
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
    "question": "Two rectangles both have width \\((x + 4)\\) cm. Their areas are \\(x^{2} + 12x + 32\\) cm² and \\(x^{2} + 9x + 20\\) cm². Which expression gives the length of the first rectangle divided by the length of the second, fully simplified?",
    "options": [
      {
        "text": "\\(\\frac{x + 5}{x + 8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 5}{x + 8}\\), by writing the ratio upside down. The first length goes on top.",
        "misconceptionId": "G9-RATIO:d1-A"
      },
      {
        "text": "\\(\\frac{8}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{5}\\), by cancelling the \\(x\\) terms. \\(x\\) is added in \\(x + 8\\), not multiplied, so it cannot be cancelled.",
        "misconceptionId": "G9-CANCEL:d1-B"
      },
      {
        "text": "\\(\\frac{x + 8}{x + 5}\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} + 12x + 32 = (x + 4)(x + 8)\\) and \\(x^{2} + 9x + 20 = (x + 4)(x + 5)\\), so the lengths are \\((x + 8)\\) and \\((x + 5)\\). The ratio is \\(\\frac{x + 8}{x + 5}\\)."
      },
      {
        "text": "\\(\\frac{x + 4}{x + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 4}{x + 5}\\), by using the width \\((x + 4)\\) as the first length. Factorise \\(x^{2} + 12x + 32\\): the length is the other bracket, \\((x + 8)\\).",
        "misconceptionId": "G9-FACTORISE:d1-D"
      }
    ],
    "backward": "Factorising expressions and quadratics (Ch2).",
    "forward": "Later in this chapter you factorise first, then cancel, when you multiply and divide fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d1-A",
        "description": "Chose \\(\\frac{x + 5}{x + 8}\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — Writing the ratio upside down.",
        "remediation": "The first length goes on top."
      },
      {
        "misconceptionId": "G9-CANCEL:d1-B",
        "description": "Chose \\(\\frac{8}{5}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Cancelling the \\(x\\) terms.",
        "remediation": "\\(x\\) is added in \\(x + 8\\), not multiplied, so it cannot be cancelled."
      },
      {
        "misconceptionId": "G9-FACTORISE:d1-D",
        "description": "Chose \\(\\frac{x + 4}{x + 5}\\)",
        "rootCause": "Factorisation Not Finished — Using the width \\((x + 4)\\) as the first length.",
        "remediation": "Factorise \\(x^{2} + 12x + 32\\): the length is the other bracket, \\((x + 8)\\)."
      }
    ]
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
        "feedback": "Chose \\(\\frac{2(x − 3)(x + 1)}{5(x − 6)(x − 3)}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified.",
        "misconceptionId": "G9-CANCEL:d2-B"
      },
      {
        "text": "\\(\\frac{5(x − 6)}{2(x + 1)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5(x − 6)}{2(x + 1)}\\), turning the first fraction upside down instead of the second. Only the second fraction is turned over: \\(\\frac{x + 1}{5(x − 3)}\\).",
        "misconceptionId": "G9-FRACTION:d2-C"
      },
      {
        "text": "\\(\\frac{10(x − 3)^{2}}{(x − 6)(x + 1)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{10(x − 3)^{2}}{(x − 6)(x + 1)}\\), multiplying without flipping the second fraction. Dividing by a fraction means multiplying by its reciprocal.",
        "misconceptionId": "G9-INEQUALITY:d2-D"
      }
    ],
    "backward": "Taking out a common factor (Ch2).",
    "forward": "Later in this chapter you use this when you simplify before you add fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-CANCEL:d2-B",
        "description": "Chose \\(\\frac{2(x − 3)(x + 1)}{5(x − 6)(x − 3)}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Multiplying correctly but not cancelling the factors that appear on both the top and the bottom.",
        "remediation": "The answer is not fully simplified."
      },
      {
        "misconceptionId": "G9-FRACTION:d2-C",
        "description": "Chose \\(\\frac{5(x − 6)}{2(x + 1)}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Turning the first fraction upside down instead of the second.",
        "remediation": "Only the second fraction is turned over: \\(\\frac{x + 1}{5(x − 3)}\\)."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d2-D",
        "description": "Chose \\(\\frac{10(x − 3)^{2}}{(x − 6)(x + 1)}\\)",
        "rootCause": "Inequality Direction Reversed — Multiplying without flipping the second fraction.",
        "remediation": "Dividing by a fraction means multiplying by its reciprocal."
      }
    ]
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
        "feedback": "Chose \\(\\frac{2x + 4}{x + 4}\\), by leaving \\(x\\) out of the denominator. The common denominator is \\(x(x + 4)\\).",
        "misconceptionId": "G9-FRACTION:d3-A"
      },
      {
        "text": "\\(\\frac{2x + 4}{x(x + 4)}\\)",
        "correct": true,
        "feedback": "Correct. In one hour the taps fill \\(\\frac{1}{x}\\) and \\(\\frac{1}{x + 4}\\) of the tank. \\(\\frac{1}{x} + \\frac{1}{x + 4} = \\frac{x + 4 + x}{x(x + 4)} = \\frac{2x + 4}{x(x + 4)}\\)."
      },
      {
        "text": "\\(\\frac{2}{2x + 4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{2x + 4}\\), by adding the tops and adding the bottoms. Fractions are added over a common denominator: \\(x(x + 4)\\).",
        "misconceptionId": "G9-FRACTION:d3-C"
      },
      {
        "text": "\\(\\frac{1}{2x + 4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2x + 4}\\), by adding the times. Together the taps are faster, so add the rates \\(\\frac{1}{x}\\) and \\(\\frac{1}{x + 4}\\), not the times.",
        "misconceptionId": "G9-WRONGOP:d3-D"
      }
    ],
    "backward": "Adding fractions with different denominators, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter you solve equations with fractions like this to find how long the taps take.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d3-A",
        "description": "Chose \\(\\frac{2x + 4}{x + 4}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Leaving \\(x\\) out of the denominator.",
        "remediation": "The common denominator is \\(x(x + 4)\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:d3-C",
        "description": "Chose \\(\\frac{2}{2x + 4}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Adding the tops and adding the bottoms.",
        "remediation": "Fractions are added over a common denominator: \\(x(x + 4)\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d3-D",
        "description": "Chose \\(\\frac{1}{2x + 4}\\)",
        "rootCause": "Wrong Operation Substituted — Adding the times.",
        "remediation": "Together the taps are faster, so add the rates \\(\\frac{1}{x}\\) and \\(\\frac{1}{x + 4}\\), not the times."
      }
    ]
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
        "feedback": "Chose \\(b = 7\\), \\(c = 41\\), not doubling \\(7\\). The middle term of \\((x + 7)^{2}\\) is \\(2 × 7x = 14x\\).",
        "misconceptionId": "G9-MIDDLE:d4-A"
      },
      {
        "text": "\\(b = 7\\), \\(c = −8\\)",
        "correct": false,
        "feedback": "Chose \\(b = 7\\), \\(c = −8\\), reading the numbers straight from the bracket. Expand: \\((x + 7)^{2} = x^{2} + 14x + 49\\), so \\(b = 14\\).",
        "misconceptionId": "G9-OTHER:d4-B"
      },
      {
        "text": "\\(b = 14\\), \\(c = 41\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 7)^{2} − 8 = x^{2} + 14x + 49 − 8 = x^{2} + 14x + 41\\). So \\(b = 14\\) and \\(c = 41\\)."
      },
      {
        "text": "\\(b = 14\\), \\(c = 57\\)",
        "correct": false,
        "feedback": "Chose \\(b = 14\\), \\(c = 57\\), adding \\(8\\) instead of taking it away. \\(c = 49 − 8 = 41\\).",
        "misconceptionId": "G9-OPSWAP:d4-D"
      }
    ],
    "backward": "Expanding a squared bracket (Ch2).",
    "forward": "In a later chapter you complete the square to solve quadratic equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:d4-A",
        "description": "Chose \\(b = 7\\), \\(c = 41\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Not doubling \\(7\\).",
        "remediation": "The middle term of \\((x + 7)^{2}\\) is \\(2 × 7x = 14x\\)."
      },
      {
        "misconceptionId": "G9-OTHER:d4-B",
        "description": "Chose \\(b = 7\\), \\(c = −8\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Reading the numbers straight from the bracket.",
        "remediation": "Expand: \\((x + 7)^{2} = x^{2} + 14x + 49\\), so \\(b = 14\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:d4-D",
        "description": "Chose \\(b = 14\\), \\(c = 57\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(8\\) instead of taking it away.",
        "remediation": "\\(c = 49 − 8 = 41\\)."
      }
    ]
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
        "feedback": "Chose \\(d = 15(F − 40)\\), multiplying instead of dividing. The \\(15\\) multiplies \\(d\\), so divide by \\(15\\).",
        "misconceptionId": "G9-OPSWAP:d5-A"
      },
      {
        "text": "\\(d = \\frac{F − 40}{15}\\)",
        "correct": true,
        "feedback": "Correct. \\(F = 40 + 15d\\). Take away \\(40\\): \\(F − 40 = 15d\\). Divide by \\(15\\): \\(d = \\frac{F − 40}{15}\\)."
      },
      {
        "text": "\\(d = \\frac{F + 40}{15}\\)",
        "correct": false,
        "feedback": "Chose \\(d = \\frac{F + 40}{15}\\), getting the sign wrong. The ₹\\(40\\) is added to the fare, so it is taken away to undo it.",
        "misconceptionId": "G9-SIGN:d5-C"
      },
      {
        "text": "\\(d = \\frac{F}{15} − 40\\)",
        "correct": false,
        "feedback": "Chose \\(d = \\frac{F}{15} − 40\\), by dividing before taking away \\(40\\). \\(F = 40 + 15d\\), so take away \\(40\\) first, then divide the whole of \\(F − 40\\) by \\(15\\).",
        "misconceptionId": "G9-WRONGOP:d5-D"
      }
    ],
    "backward": "Forming expressions from words, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you find the gradient and intercept of a line like \\(F = 40 + 15d\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d5-A",
        "description": "Chose \\(d = 15(F − 40)\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying instead of dividing.",
        "remediation": "The \\(15\\) multiplies \\(d\\), so divide by \\(15\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d5-C",
        "description": "Chose \\(d = \\frac{F + 40}{15}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "The ₹\\(40\\) is added to the fare, so it is taken away to undo it."
      },
      {
        "misconceptionId": "G9-WRONGOP:d5-D",
        "description": "Chose \\(d = \\frac{F}{15} − 40\\)",
        "rootCause": "Wrong Operation Substituted — Dividing before taking away \\(40\\).",
        "remediation": "\\(F = 40 + 15d\\), so take away \\(40\\) first, then divide the whole of \\(F − 40\\) by \\(15\\)."
      }
    ]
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
        "feedback": "Chose \\(l = \\frac{gT}{2\\pi}\\), forgetting to square. To undo the square root, square both sides, which gives \\(T^{2}\\).",
        "misconceptionId": "G9-INCOMPLETE:d6-A"
      },
      {
        "text": "\\(l = gT^{2} − 4\\pi^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(l = gT^{2} − 4\\pi^{2}\\), subtracting \\(4\\pi^{2}\\). The \\(4\\pi^{2}\\) multiplies \\(\\frac{l}{g}\\), so it is undone by dividing.",
        "misconceptionId": "G9-WRONGOP:d6-B"
      },
      {
        "text": "\\(l = \\frac{gT^{2}}{4\\pi^{2}}\\)",
        "correct": true,
        "feedback": "Correct. Divide by \\(2\\pi\\): \\(\\frac{T}{2\\pi} = \\sqrt{\\frac{l}{g}}\\). Square both sides: \\(\\frac{T^{2}}{4\\pi^{2}} = \\frac{l}{g}\\). Multiply by \\(g\\): \\(l = \\frac{gT^{2}}{4\\pi^{2}}\\)."
      },
      {
        "text": "\\(l = \\frac{T^{2}}{4\\pi^{2}g}\\)",
        "correct": false,
        "feedback": "Chose \\(l = \\frac{T^{2}}{4\\pi^{2}g}\\), putting \\(g\\) on the bottom. The equation has \\(\\frac{l}{g}\\), so multiplying by \\(g\\) puts \\(g\\) on the top.",
        "misconceptionId": "G9-FRACTION:d6-D"
      }
    ],
    "backward": "Square roots and squaring (Ch1).",
    "forward": "In a later chapter (Ch21) you rearrange formulae with square roots when you use Pythagoras.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d6-A",
        "description": "Chose \\(l = \\frac{gT}{2\\pi}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to square.",
        "remediation": "To undo the square root, square both sides, which gives \\(T^{2}\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d6-B",
        "description": "Chose \\(l = gT^{2} − 4\\pi^{2}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(4\\pi^{2}\\).",
        "remediation": "The \\(4\\pi^{2}\\) multiplies \\(\\frac{l}{g}\\), so it is undone by dividing."
      },
      {
        "misconceptionId": "G9-FRACTION:d6-D",
        "description": "Chose \\(l = \\frac{T^{2}}{4\\pi^{2}g}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Putting \\(g\\) on the bottom.",
        "remediation": "The equation has \\(\\frac{l}{g}\\), so multiplying by \\(g\\) puts \\(g\\) on the top."
      }
    ]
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
        "feedback": "Chose \\(\\frac{3(x + 4)}{x − 1}\\), getting the sign wrong in the bracket that is left. The factors of \\(x^{2} − 16\\) are \\((x − 4)\\) and \\((x + 4)\\); after cancelling \\((x + 4)\\), \\((x − 4)\\) is left.",
        "misconceptionId": "G9-SIGN:d7-A"
      },
      {
        "text": "\\(\\frac{x − 4}{x − 1}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 4}{x − 1}\\), forgetting the common factor \\(3\\). The top is \\(3x^{2} − 48 = 3(x^{2} − 16)\\), so the \\(3\\) stays on the top.",
        "misconceptionId": "G9-FACTORISE:d7-B"
      },
      {
        "text": "\\(\\frac{3(x − 4)(x + 4)}{(x + 4)(x − 1)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3(x − 4)(x + 4)}{(x + 4)(x − 1)}\\), factorising correctly but not cancelling the common factor \\((x + 4)\\). The fraction is not fully simplified.",
        "misconceptionId": "G9-FACTORISE:d7-C"
      },
      {
        "text": "\\(\\frac{3(x − 4)}{x − 1}\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(3x^{2} − 48 = 3(x − 4)(x + 4)\\). The bottom factorises: \\(x^{2} + 3x − 4 = (x + 4)(x − 1)\\). The common factor \\((x + 4)\\) cancels from the top and the bottom, leaving \\(\\frac{3(x − 4)}{x − 1}\\)."
      }
    ],
    "backward": "A common factor and the difference of two squares (Ch2).",
    "forward": "Later in this chapter you combine factorising with cancelling in the middle of a longer multiplication.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d7-A",
        "description": "Chose \\(\\frac{3(x + 4)}{x − 1}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong in the bracket that is left.",
        "remediation": "The factors of \\(x^{2} − 16\\) are \\((x − 4)\\) and \\((x + 4)\\); after cancelling \\((x + 4)\\), \\((x − 4)\\) is left."
      },
      {
        "misconceptionId": "G9-FACTORISE:d7-B",
        "description": "Chose \\(\\frac{x − 4}{x − 1}\\)",
        "rootCause": "Factorisation Not Finished — Forgetting the common factor \\(3\\).",
        "remediation": "The top is \\(3x^{2} − 48 = 3(x^{2} − 16)\\), so the \\(3\\) stays on the top."
      },
      {
        "misconceptionId": "G9-FACTORISE:d7-C",
        "description": "Chose \\(\\frac{3(x − 4)(x + 4)}{(x + 4)(x − 1)}\\)",
        "rootCause": "Factorisation Not Finished — Factorising correctly but not cancelling the common factor \\((x + 4)\\).",
        "remediation": "The fraction is not fully simplified."
      }
    ]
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
        "feedback": "Chose \"Cancel the \\(x^{2}\\) terms first, then divide what is left over\". \\(x^{2}\\) is a term inside a bracket, not a factor, so it cannot be cancelled.",
        "misconceptionId": "G9-CANCEL:d8-B"
      },
      {
        "text": "Multiply the tops and the bottoms as they are, then cancel",
        "correct": false,
        "feedback": "Chose \"Multiply the tops and the bottoms as they are, then cancel\". That is the rule for multiplying. For a division, turn the second fraction upside down first.",
        "misconceptionId": "G9-CANCEL:d8-C"
      },
      {
        "text": "Find a common denominator first, as when adding fractions",
        "correct": false,
        "feedback": "Chose \"Find a common denominator first, as when adding fractions\". A common denominator is needed to add or subtract; to divide, multiply by the reciprocal.",
        "misconceptionId": "G9-FRACTION:d8-D"
      }
    ],
    "backward": "Fractions, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you use the same plan when the fractions have quadratic tops and bottoms.",
    "misconceptions": [
      {
        "misconceptionId": "G9-CANCEL:d8-B",
        "description": "Chose Cancel the \\(x^{2}\\) terms first, then divide what is left over",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Then divide what is left over\".",
        "remediation": "\\(x^{2}\\) is a term inside a bracket, not a factor, so it cannot be cancelled."
      },
      {
        "misconceptionId": "G9-CANCEL:d8-C",
        "description": "Chose Multiply the tops and the bottoms as they are, then cancel",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Then cancel\".",
        "remediation": "That is the rule for multiplying. For a division, turn the second fraction upside down first."
      },
      {
        "misconceptionId": "G9-FRACTION:d8-D",
        "description": "Chose Find a common denominator first, as when adding fractions",
        "rootCause": "Fraction Rule Misapplied (Denominators) — As when adding fractions\".",
        "remediation": "A common denominator is needed to add or subtract; to divide, multiply by the reciprocal."
      }
    ]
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
        "feedback": "Chose \\(−\\frac{4}{3x + 15}\\), combining the tops and combining the bottoms. Fractions with different bottoms cannot be combined like this: they need a common denominator first.",
        "misconceptionId": "G9-FRACTION:d9-B"
      },
      {
        "text": "\\(−\\frac{4}{4(x + 5)}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{4}{4(x + 5)}\\), using the common denominator but not multiplying the tops by the factors that were missing. Each top must be multiplied by the same thing as its bottom.",
        "misconceptionId": "G9-FRACTION:d9-C"
      },
      {
        "text": "\\(\\frac{−19x − 95}{(4x + 20)(x + 5)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{−19x − 95}{(4x + 20)(x + 5)}\\), using the product of the bottoms as the common denominator. This gives a fraction equal to the answer, but a smaller common denominator, \\(4(x + 5)\\), exists, so the answer is not fully simplified.",
        "misconceptionId": "G9-FRACTION:d9-D"
      }
    ],
    "backward": "Taking out a common factor (Ch2).",
    "forward": "Later in this chapter you simplify a bottom before you look for the common denominator.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d9-B",
        "description": "Chose \\(−\\frac{4}{3x + 15}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Combining the tops and combining the bottoms.",
        "remediation": "Fractions with different bottoms cannot be combined like this: they need a common denominator first."
      },
      {
        "misconceptionId": "G9-FRACTION:d9-C",
        "description": "Chose \\(−\\frac{4}{4(x + 5)}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Using the common denominator but not multiplying the tops by the factors that were missing.",
        "remediation": "Each top must be multiplied by the same thing as its bottom."
      },
      {
        "misconceptionId": "G9-FRACTION:d9-D",
        "description": "Chose \\(\\frac{−19x − 95}{(4x + 20)(x + 5)}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Using the product of the bottoms as the common denominator.",
        "remediation": "This gives a fraction equal to the answer, but a smaller common denominator, \\(4(x + 5)\\), exists, so the answer is not fully simplified."
      }
    ]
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
        "feedback": "Chose \\(43\\), adding \\(45\\) instead of subtracting it. The square has an extra \\(45\\), which must be taken away.",
        "misconceptionId": "G9-OPSWAP:d10-A"
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\), the value of \\(x\\) where the minimum occurs. The question asks for the minimum value of the expression.",
        "misconceptionId": "G9-WRONGQ:d10-B"
      },
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\), the constant term. The minimum value is the number added after the completed square.",
        "misconceptionId": "G9-DEGREE:d10-C"
      },
      {
        "text": "\\(−47\\)",
        "correct": true,
        "feedback": "Correct. \\(5x^{2} + 30x − 2 = 5(x + 3)^{2} − 47\\). The bracket squared is never negative, so the least value is the number added at the end, \\(−47\\), when \\(x = −3\\)."
      }
    ],
    "backward": "Completing the square (earlier in this chapter) and squares never being negative.",
    "forward": "In a later chapter you find turning points of curves in the same way.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d10-A",
        "description": "Chose \\(43\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(45\\) instead of subtracting it.",
        "remediation": "The square has an extra \\(45\\), which must be taken away."
      },
      {
        "misconceptionId": "G9-WRONGQ:d10-B",
        "description": "Chose \\(−3\\)",
        "rootCause": "Wrong Value Reported — The value of \\(x\\) where the minimum occurs.",
        "remediation": "The question asks for the minimum value of the expression."
      },
      {
        "misconceptionId": "G9-DEGREE:d10-C",
        "description": "Chose \\(−2\\)",
        "rootCause": "Coefficient, Term or Degree Misread — The constant term.",
        "remediation": "The minimum value is the number added after the completed square."
      }
    ]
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
        "feedback": "Chose \\(a = \\frac{2A − b}{h}\\), subtracting \\(b\\) before dividing by \\(h\\). The \\(b\\) is inside the bracket with \\(a\\), so divide by \\(h\\) first.",
        "misconceptionId": "G9-REARRANGE:d11-A"
      },
      {
        "text": "\\(a = \\frac{2A}{h} − b\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides by \\(2\\): \\(2A = (a + b)h\\). Divide both sides by \\(h\\): \\(\\frac{2A}{h} = a + b\\). Subtract \\(b\\): \\(a = \\frac{2A}{h} − b\\)."
      },
      {
        "text": "\\(a = \\frac{2A}{h} + b\\)",
        "correct": false,
        "feedback": "Chose \\(a = \\frac{2A}{h} + b\\), getting the sign wrong. After \\(\\frac{2A}{h} = a + b\\), subtract \\(b\\) from both sides.",
        "misconceptionId": "G9-SIGN:d11-C"
      },
      {
        "text": "\\(a = \\frac{A}{2h} − b\\)",
        "correct": false,
        "feedback": "Chose \\(a = \\frac{A}{2h} − b\\), dividing by \\(2\\) instead of multiplying by \\(2\\). The formula divides by \\(2\\), so undo it by multiplying both sides by \\(2\\) first.",
        "misconceptionId": "G9-OPSWAP:d11-D"
      }
    ],
    "backward": "The area of a trapezium and rearranging, from earlier years.",
    "forward": "In a later chapter you use the area of a trapezium when you find areas of compound shapes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:d11-A",
        "description": "Chose \\(a = \\frac{2A − b}{h}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Subtracting \\(b\\) before dividing by \\(h\\).",
        "remediation": "The \\(b\\) is inside the bracket with \\(a\\), so divide by \\(h\\) first."
      },
      {
        "misconceptionId": "G9-SIGN:d11-C",
        "description": "Chose \\(a = \\frac{2A}{h} + b\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "After \\(\\frac{2A}{h} = a + b\\), subtract \\(b\\) from both sides."
      },
      {
        "misconceptionId": "G9-OPSWAP:d11-D",
        "description": "Chose \\(a = \\frac{A}{2h} − b\\)",
        "rootCause": "Wrong Operation Substituted — Dividing by \\(2\\) instead of multiplying by \\(2\\).",
        "remediation": "The formula divides by \\(2\\), so undo it by multiplying both sides by \\(2\\) first."
      }
    ]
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
        "feedback": "Chose \\(x = \\frac{d − b}{a + c}\\), adding the \\(x\\) terms. \\(ax\\) and \\(cx\\) are on opposite sides, so \\(cx\\) is subtracted from both sides, which gives \\((a − c)x\\).",
        "misconceptionId": "G9-WRONGOP:d12-A"
      },
      {
        "text": "\\(x = \\frac{b − d}{a − c}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{b − d}{a − c}\\), getting the signs wrong when moving terms across. Subtracting \\(cx\\) and \\(b\\) from both sides gives \\(ax − cx = d − b\\).",
        "misconceptionId": "G9-SIGN:d12-B"
      },
      {
        "text": "\\(x = \\frac{d + b}{a − c}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{d + b}{a − c}\\), adding \\(b\\) to the right instead of subtracting it. To move +\\(b\\) to the right, subtract it from both sides.",
        "misconceptionId": "G9-OPSWAP:d12-C"
      },
      {
        "text": "\\(x = \\frac{d − b}{a − c}\\)",
        "correct": true,
        "feedback": "Correct. Collect the \\(x\\) terms on one side and the other terms on the other: \\(ax − cx = d − b\\). Factorise: \\(x(a − c) = d − b\\). Divide by \\((a − c)\\): \\(x = \\frac{d − b}{a − c}\\)."
      }
    ],
    "backward": "Factorising by taking out a common factor (Ch2).",
    "forward": "In a later chapter you use this when you solve simultaneous equations by rearranging.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d12-A",
        "description": "Chose \\(x = \\frac{d − b}{a + c}\\)",
        "rootCause": "Wrong Operation Substituted — Adding the \\(x\\) terms.",
        "remediation": "\\(ax\\) and \\(cx\\) are on opposite sides, so \\(cx\\) is subtracted from both sides, which gives \\((a − c)x\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d12-B",
        "description": "Chose \\(x = \\frac{b − d}{a − c}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the signs wrong when moving terms across.",
        "remediation": "Subtracting \\(cx\\) and \\(b\\) from both sides gives \\(ax − cx = d − b\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:d12-C",
        "description": "Chose \\(x = \\frac{d + b}{a − c}\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(b\\) to the right instead of subtracting it.",
        "remediation": "To move +\\(b\\) to the right, subtract it from both sides."
      }
    ]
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
        "feedback": "Chose \\(\\frac{x^{2} + 7x + 7}{x^{2} − 2x − 3}\\), by adding \\(6\\) and \\(1\\) for the number term on the top. Expanding \\((x + 6)(x + 1)\\) gives \\(6 × 1 = 6\\), not \\(7\\).",
        "misconceptionId": "G9-FRACTION:d13-B"
      },
      {
        "text": "\\(\\frac{x + 7}{x − 2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 7}{x − 2}\\), by adding \\(1\\) to each bracket. The factor \\((x + 1)\\) multiplies the top and the bottom; it is not added.",
        "misconceptionId": "G9-WRONGOP:d13-C"
      },
      {
        "text": "\\(\\frac{x^{2} + 7x + 6}{x^{2} + 4x + 3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x^{2} + 7x + 6}{x^{2} + 4x + 3}\\), by using \\((x + 3)\\) instead of \\((x − 3)\\) on the bottom. Multiply the bottom by \\((x + 1)\\): \\((x − 3)(x + 1) = x^{2} − 2x − 3\\).",
        "misconceptionId": "G9-FRACTION:d13-D"
      }
    ],
    "backward": "Expanding brackets (Ch2).",
    "forward": "Later in this chapter you check a simplified fraction by multiplying back like this.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d13-B",
        "description": "Chose \\(\\frac{x^{2} + 7x + 7}{x^{2} − 2x − 3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Adding \\(6\\) and \\(1\\) for the number term on the top.",
        "remediation": "Expanding \\((x + 6)(x + 1)\\) gives \\(6 × 1 = 6\\), not \\(7\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d13-C",
        "description": "Chose \\(\\frac{x + 7}{x − 2}\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(1\\) to each bracket.",
        "remediation": "The factor \\((x + 1)\\) multiplies the top and the bottom; it is not added."
      },
      {
        "misconceptionId": "G9-FRACTION:d13-D",
        "description": "Chose \\(\\frac{x^{2} + 7x + 6}{x^{2} + 4x + 3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Using \\((x + 3)\\) instead of \\((x − 3)\\) on the bottom.",
        "remediation": "Multiply the bottom by \\((x + 1)\\): \\((x − 3)(x + 1) = x^{2} − 2x − 3\\)."
      }
    ]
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
        "feedback": "Chose \\(\\frac{(x − 6)(x + 4)}{x + 5}\\), getting a sign wrong in the bracket \\((x + 6)\\). The second top factorises as \\((x − 5)(x + 6)\\).",
        "misconceptionId": "G9-SIGN:d14-A"
      },
      {
        "text": "\\(\\frac{x + 5}{(x + 4)(x + 6)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 5}{(x + 4)(x + 6)}\\), writing the answer upside down. The top and bottom of the answer have swapped places.",
        "misconceptionId": "G9-FRACTION:d14-B"
      },
      {
        "text": "\\(\\frac{(x + 4)(x + 6)}{x + 5}\\)",
        "correct": true,
        "feedback": "Correct. Factorise: \\(x^{2} + 6x + 8 = (x + 4)(x + 2)\\); \\(x^{2} − 25 = (x − 5)(x + 5)\\); \\(x^{2} + x − 30 = (x − 5)(x + 6)\\). Multiply across: \\(\\frac{(x + 4)(x + 2)(x − 5)(x + 6)}{(x − 5)(x + 5)(x + 2)}\\). Then cancel the common factors to get \\(\\frac{(x + 4)(x + 6)}{x + 5}\\)."
      },
      {
        "text": "\\(\\frac{x + 4}{x + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 4}{x + 5}\\), losing the bracket \\((x + 6)\\). Only \\((x + 2)\\) and \\((x − 5)\\) cancel; \\((x + 6)\\) is still on the top.",
        "misconceptionId": "G9-CANCEL:d14-D"
      }
    ],
    "backward": "Factorising two quadratics (Ch2).",
    "forward": "Later in this chapter you use this in a division of two quadratic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d14-A",
        "description": "Chose \\(\\frac{(x − 6)(x + 4)}{x + 5}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting a sign wrong in the bracket \\((x + 6)\\).",
        "remediation": "The second top factorises as \\((x − 5)(x + 6)\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:d14-B",
        "description": "Chose \\(\\frac{x + 5}{(x + 4)(x + 6)}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Writing the answer upside down.",
        "remediation": "The top and bottom of the answer have swapped places."
      },
      {
        "misconceptionId": "G9-CANCEL:d14-D",
        "description": "Chose \\(\\frac{x + 4}{x + 5}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Losing the bracket \\((x + 6)\\).",
        "remediation": "Only \\((x + 2)\\) and \\((x − 5)\\) cancel; \\((x + 6)\\) is still on the top."
      }
    ]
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
        "feedback": "Chose \\(\\frac{15(2x + 5)}{x + 5}\\), by leaving \\(x\\) out of the denominator. The common denominator is \\(x(x + 5)\\).",
        "misconceptionId": "G9-FRACTION:d15-A"
      },
      {
        "text": "\\(\\frac{30}{2x + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{30}{2x + 5}\\), by adding the tops and adding the bottoms. The times \\(\\frac{15}{x}\\) and \\(\\frac{15}{x + 5}\\) need a common denominator.",
        "misconceptionId": "G9-FRACTION:d15-B"
      },
      {
        "text": "\\(\\frac{15(2x + 5)}{x(x + 5)}\\)",
        "correct": true,
        "feedback": "Correct. Time is distance divided by speed, so the times are \\(\\frac{15}{x}\\) and \\(\\frac{15}{x + 5}\\). \\(\\frac{15}{x} + \\frac{15}{x + 5} = \\frac{15(x + 5) + 15x}{x(x + 5)} = \\frac{15(2x + 5)}{x(x + 5)}\\)."
      },
      {
        "text": "\\(\\frac{30}{x + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{30}{x + 5}\\), by using the return speed for both journeys. The first ride is at \\(x\\) km per hour.",
        "misconceptionId": "G9-RATE:d15-D"
      }
    ],
    "backward": "Speed, distance and time, from earlier years.",
    "forward": "In a later chapter you solve an equation like this to find the speed of the cyclist.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d15-A",
        "description": "Chose \\(\\frac{15(2x + 5)}{x + 5}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Leaving \\(x\\) out of the denominator.",
        "remediation": "The common denominator is \\(x(x + 5)\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:d15-B",
        "description": "Chose \\(\\frac{30}{2x + 5}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Adding the tops and adding the bottoms.",
        "remediation": "The times \\(\\frac{15}{x}\\) and \\(\\frac{15}{x + 5}\\) need a common denominator."
      },
      {
        "misconceptionId": "G9-RATE:d15-D",
        "description": "Chose \\(\\frac{30}{x + 5}\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — Using the return speed for both journeys.",
        "remediation": "The first ride is at \\(x\\) km per hour."
      }
    ]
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
        "feedback": "Chose \\(−1\\), subtracting \\(4\\) instead of adding it. \\(−x^{2} + 4x = −(x − 2)^{2} + 4\\), so \\(4\\) is added to \\(3\\).",
        "misconceptionId": "G9-OPSWAP:d16-B"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), the value of \\(x\\) where the maximum occurs. The question asks for the maximum value of the expression.",
        "misconceptionId": "G9-WRONGQ:d16-C"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), the constant term. The maximum is the constant plus the extra from completing the square.",
        "misconceptionId": "G9-DEGREE:d16-D"
      }
    ],
    "backward": "Completing the square (earlier in this chapter) and squares never being negative.",
    "forward": "In a later chapter you find the highest point of a curve that opens downwards.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d16-B",
        "description": "Chose \\(−1\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(4\\) instead of adding it.",
        "remediation": "\\(−x^{2} + 4x = −(x − 2)^{2} + 4\\), so \\(4\\) is added to \\(3\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:d16-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Wrong Value Reported — The value of \\(x\\) where the maximum occurs.",
        "remediation": "The question asks for the maximum value of the expression."
      },
      {
        "misconceptionId": "G9-DEGREE:d16-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Coefficient, Term or Degree Misread — The constant term.",
        "remediation": "The maximum is the constant plus the extra from completing the square."
      }
    ]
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
        "feedback": "Chose \\(F = \\frac{9C}{5} − 32\\), getting the sign wrong. After \\(\\frac{9C}{5} = F − 32\\), add \\(32\\) to both sides.",
        "misconceptionId": "G9-SIGN:d17-A"
      },
      {
        "text": "\\(F = \\frac{9C}{5} + 32\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides by \\(9\\): \\(9C = 5(F − 32)\\). Divide both sides by \\(5\\): \\(\\frac{9C}{5} = F − 32\\). Add \\(32\\): \\(F = \\frac{9C}{5} + 32\\)."
      },
      {
        "text": "\\(F = \\frac{9C + 32}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(F = \\frac{9C + 32}{5}\\), adding \\(32\\) before dividing by \\(5\\). The \\(32\\) belongs to \\(F\\), not to \\(9C\\), so divide by \\(5\\) first.",
        "misconceptionId": "G9-REARRANGE:d17-C"
      },
      {
        "text": "\\(F = \\frac{5C}{9} + 32\\)",
        "correct": false,
        "feedback": "Chose \\(F = \\frac{5C}{9} + 32\\), dividing by \\(9\\) instead of multiplying by \\(9\\) (and multiplying by \\(5\\)). Multiply both sides by \\(9\\), then divide by \\(5\\).",
        "misconceptionId": "G9-OPSWAP:d17-D"
      }
    ],
    "backward": "Expressions and formulae, from Stage 9 (S9-Ch2) (substituting into formulae) and fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter (Ch7) you find the inverse of a function by rearranging it like this.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d17-A",
        "description": "Chose \\(F = \\frac{9C}{5} − 32\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "After \\(\\frac{9C}{5} = F − 32\\), add \\(32\\) to both sides."
      },
      {
        "misconceptionId": "G9-REARRANGE:d17-C",
        "description": "Chose \\(F = \\frac{9C + 32}{5}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Adding \\(32\\) before dividing by \\(5\\).",
        "remediation": "The \\(32\\) belongs to \\(F\\), not to \\(9C\\), so divide by \\(5\\) first."
      },
      {
        "misconceptionId": "G9-OPSWAP:d17-D",
        "description": "Chose \\(F = \\frac{5C}{9} + 32\\)",
        "rootCause": "Wrong Operation Substituted — Dividing by \\(9\\) instead of multiplying by \\(9\\) (and multiplying by \\(5\\)).",
        "remediation": "Multiply both sides by \\(9\\), then divide by \\(5\\)."
      }
    ]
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
        "feedback": "Chose \\(a = \\frac{vb}{2b + v}\\), adding \\(va\\) instead of taking it away. \\(vb = 2ab − va\\), so the bracket is \\((2b − v)\\).",
        "misconceptionId": "G9-OPSWAP:d18-A"
      },
      {
        "text": "\\(a = \\frac{v(a + b)}{2b}\\)",
        "correct": false,
        "feedback": "Chose \\(a = \\frac{v(a + b)}{2b}\\), which still has a on the right. Expand the bracket, collect the a terms on one side, then factorise.",
        "misconceptionId": "G9-FACTORISE:d18-B"
      },
      {
        "text": "\\(a = \\frac{vb}{2b − v}\\)",
        "correct": true,
        "feedback": "Correct. Multiply by \\((a + b)\\): \\(va + vb = 2ab\\). Collect the a terms: \\(vb = 2ab − va = a(2b − v)\\). Divide: \\(a = \\frac{vb}{2b − v}\\)."
      },
      {
        "text": "\\(a = \\frac{vb}{v − 2b}\\)",
        "correct": false,
        "feedback": "Chose \\(a = \\frac{vb}{v − 2b}\\), getting the signs the wrong way round when collecting the a terms. From \\(va + vb = 2ab\\): \\(vb = 2ab − va = a(2b − v)\\).",
        "misconceptionId": "G9-ROUND:d18-D"
      }
    ],
    "backward": "Multiplying both sides of an equation by a bracket, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter you rearrange formulae like this to find an inverse function.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d18-A",
        "description": "Chose \\(a = \\frac{vb}{2b + v}\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(va\\) instead of taking it away.",
        "remediation": "\\(vb = 2ab − va\\), so the bracket is \\((2b − v)\\)."
      },
      {
        "misconceptionId": "G9-FACTORISE:d18-B",
        "description": "Chose \\(a = \\frac{v(a + b)}{2b}\\)",
        "rootCause": "Factorisation Not Finished — It still has a on the right.",
        "remediation": "Expand the bracket, collect the a terms on one side, then factorise."
      },
      {
        "misconceptionId": "G9-ROUND:d18-D",
        "description": "Chose \\(a = \\frac{vb}{v − 2b}\\)",
        "rootCause": "Rounding or Significant Figures Error — Getting the signs the wrong way round when collecting the a terms.",
        "remediation": "From \\(va + vb = 2ab\\): \\(vb = 2ab − va = a(2b − v)\\)."
      }
    ]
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
        "feedback": "Chose \\(−(x − 2)\\), getting the sign wrong in the bracket that is left. The top factorises as \\((x − 4)(x + 2)\\), so \\((x + 2)\\) is left.",
        "misconceptionId": "G9-SIGN:d19-A"
      },
      {
        "text": "\\(\\frac{(x − 4)(x + 2)}{4 − x}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 4)(x + 2)}{4 − x}\\), factorising the top but not cancelling. The factor \\((x − 4)\\) is on the top, and \\(4 − x\\) is its opposite, so they cancel with a minus sign. The fraction is not fully simplified.",
        "misconceptionId": "G9-FACTORISE:d19-B"
      },
      {
        "text": "\\(x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(x + 2\\), ignoring the sign. The bottom is \\(4 − x\\), which is \\(−1\\) times \\((x − 4)\\), so cancelling leaves a minus sign.",
        "misconceptionId": "G9-SIGN:d19-C"
      },
      {
        "text": "\\(−(x + 2)\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(x^{2} − 2x − 8 = (x − 4)(x + 2)\\). The bottom is a negative multiple of \\((x − 4)\\): \\(4 − x = −(x − 4)\\). Cancel \\((x − 4)\\), which leaves a minus sign: the answer is \\(−(x + 2)\\)."
      }
    ],
    "backward": "Factorising a quadratic and negative signs in brackets (Ch2).",
    "forward": "In a later chapter (Ch6) you solve equations with algebraic fractions, where reversed brackets appear again.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d19-A",
        "description": "Chose \\(−(x − 2)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong in the bracket that is left.",
        "remediation": "The top factorises as \\((x − 4)(x + 2)\\), so \\((x + 2)\\) is left."
      },
      {
        "misconceptionId": "G9-FACTORISE:d19-B",
        "description": "Chose \\(\\frac{(x − 4)(x + 2)}{4 − x}\\)",
        "rootCause": "Factorisation Not Finished — Factorising the top but not cancelling.",
        "remediation": "The factor \\((x − 4)\\) is on the top, and \\(4 − x\\) is its opposite, so they cancel with a minus sign. The fraction is not fully simplified."
      },
      {
        "misconceptionId": "G9-SIGN:d19-C",
        "description": "Chose \\(x + 2\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ignoring the sign.",
        "remediation": "The bottom is \\(4 − x\\), which is \\(−1\\) times \\((x − 4)\\), so cancelling leaves a minus sign."
      }
    ]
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
        "feedback": "Chose \\(\\frac{x + 2}{x + 5}\\), giving the target itself. Multiplying the given fraction by this would not return the target.",
        "misconceptionId": "G9-OTHER:d20-A"
      },
      {
        "text": "\\(\\frac{x − 5}{x + 2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 5}{x + 2}\\), giving the reciprocal of the given fraction. That would only make the product \\(1\\), not \\(\\frac{x + 2}{x + 5}\\).",
        "misconceptionId": "G9-FRACTION:d20-B"
      },
      {
        "text": "\\(\\frac{x + 5}{x − 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 5}{x − 5}\\), turning the answer upside down. The bracket \\((x − 5)\\) on the bottom of the given fraction has to be cancelled, so it belongs on the top of the answer, not the bottom.",
        "misconceptionId": "G9-FRACTION:d20-C"
      },
      {
        "text": "\\(\\frac{x − 5}{x + 5}\\)",
        "correct": true,
        "feedback": "Correct. Divide the target by the given fraction: \\((\\frac{x + 2}{x + 5}) ÷ (\\frac{x + 2}{x − 5}) = (\\frac{x + 2}{x + 5}) × (\\frac{x − 5}{x + 2}) = \\frac{x − 5}{x + 5}\\). Check: \\((\\frac{x + 2}{x − 5}) × (\\frac{x − 5}{x + 5})\\) cancels to \\(\\frac{x + 2}{x + 5}\\)."
      }
    ],
    "backward": "Multiplying and dividing fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter (Ch6) you multiply both sides of an equation by an expression to clear its fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d20-A",
        "description": "Chose \\(\\frac{x + 2}{x + 5}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Giving the target itself.",
        "remediation": "Multiplying the given fraction by this would not return the target."
      },
      {
        "misconceptionId": "G9-FRACTION:d20-B",
        "description": "Chose \\(\\frac{x − 5}{x + 2}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Giving the reciprocal of the given fraction.",
        "remediation": "That would only make the product \\(1\\), not \\(\\frac{x + 2}{x + 5}\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:d20-C",
        "description": "Chose \\(\\frac{x + 5}{x − 5}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Turning the answer upside down.",
        "remediation": "The bracket \\((x − 5)\\) on the bottom of the given fraction has to be cancelled, so it belongs on the top of the answer, not the bottom."
      }
    ]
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
        "feedback": "Chose \\(x − 6\\), using the factor of \\(x^{2} − 36\\) that is not in \\(x + 6\\). The common denominator needs both factors of \\(x^{2} − 36\\).",
        "misconceptionId": "G9-FRACTION:d21-B"
      },
      {
        "text": "\\((x − 6)(x + 6)^{2}\\)",
        "correct": false,
        "feedback": "Chose \\((x − 6)(x + 6)^{2}\\), multiplying the two bottoms together. The bottom \\(x + 6\\) is already a factor of \\(x^{2} − 36\\), so it does not need to be included again.",
        "misconceptionId": "G9-FRACTION:d21-C"
      },
      {
        "text": "\\(x + 6\\)",
        "correct": false,
        "feedback": "Chose \\(x + 6\\), using only the smaller bottom. The common denominator must be divisible by \\(x^{2} − 36\\) too, and \\(x + 6\\) is not.",
        "misconceptionId": "G9-FRACTION:d21-D"
      }
    ],
    "backward": "Factorising quadratics (Ch2).",
    "forward": "Later in this chapter you use the lowest common denominator to keep the working short.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d21-B",
        "description": "Chose \\(x − 6\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Using the factor of \\(x^{2} − 36\\) that is not in \\(x + 6\\).",
        "remediation": "The common denominator needs both factors of \\(x^{2} − 36\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:d21-C",
        "description": "Chose \\((x − 6)(x + 6)^{2}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Multiplying the two bottoms together.",
        "remediation": "The bottom \\(x + 6\\) is already a factor of \\(x^{2} − 36\\), so it does not need to be included again."
      },
      {
        "misconceptionId": "G9-FRACTION:d21-D",
        "description": "Chose \\(x + 6\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Using only the smaller bottom.",
        "remediation": "The common denominator must be divisible by \\(x^{2} − 36\\) too, and \\(x + 6\\) is not."
      }
    ]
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
        "feedback": "Chose \\(86\\), by adding \\(6^{2} = 36\\) instead of taking it away. \\(x^{2} − 12x = (x − 6)^{2} − 36\\).",
        "misconceptionId": "G9-OPSWAP:d22-A"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), which is the number of thousands of bottles a day that gives the least cost, not the cost itself.",
        "misconceptionId": "G9-WRONGQ:d22-B"
      },
      {
        "text": "\\(14\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} − 12x + 50 = (x − 6)^{2} − 36 + 50 = (x − 6)^{2} + 14\\). A square is never negative, so the least cost is ₹\\(14\\) a bottle, when the factory makes \\(6\\) thousand bottles a day."
      },
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\), which is the constant term. Completing the square gives \\(C = (x − 6)^{2} + 14\\), and the least value is \\(14\\).",
        "misconceptionId": "G9-DEGREE:d22-D"
      }
    ],
    "backward": "Expanding a squared bracket (Ch2).",
    "forward": "In a later chapter you find least and greatest values from the turning point of a graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d22-A",
        "description": "Chose \\(86\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(6^{2} = 36\\) instead of taking it away.",
        "remediation": "\\(x^{2} − 12x = (x − 6)^{2} − 36\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:d22-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Value Reported — It is the number of thousands of bottles a day that gives the least cost, not the cost itself.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-DEGREE:d22-D",
        "description": "Chose \\(50\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It is the constant term.",
        "remediation": "Completing the square gives \\(C = (x − 6)^{2} + 14\\), and the least value is \\(14\\)."
      }
    ]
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
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: the sign is wrong. To undo + \\(9\\), do the opposite: subtract \\(9\\) on both sides.",
        "misconceptionId": "G9-STEP:d23-A"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Step 1 is where the working goes wrong: the sign is wrong. To undo + \\(9\\), do the opposite: subtract \\(9\\) on both sides. This is the first line that does not follow from the line before it."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it writes \\(x\\) on the left. The first line that does not follow is Step 1.",
        "misconceptionId": "G9-STEP:d23-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it divides both sides by \\(4\\). The first line that does not follow is Step 1.",
        "misconceptionId": "G9-STEP:d23-D"
      }
    ],
    "backward": "Solving equations, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter (Ch6) you check each line of your working when you solve equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d23-A",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: the sign is wrong.",
        "remediation": "To undo + \\(9\\), do the opposite: subtract \\(9\\) on both sides."
      },
      {
        "misconceptionId": "G9-STEP:d23-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: it writes \\(x\\) on the left.",
        "remediation": "The first line that does not follow is Step 1."
      },
      {
        "misconceptionId": "G9-STEP:d23-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: it divides both sides by \\(4\\).",
        "remediation": "The first line that does not follow is Step 1."
      }
    ]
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
        "feedback": "Chose \\(x = \\sqrt{y} + 10\\), taking the square root of \\(y\\) only and leaving the \\(13\\) outside the root. The whole of \\(y + 13\\) must be square-rooted.",
        "misconceptionId": "G9-SURD:d24-A"
      },
      {
        "text": "\\(x = \\sqrt{y + 13} + 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y + 13} + 3\\), getting the sign of the bracket number wrong. After the square root, \\(x + 3 = \\sqrt{y + 13}\\), so \\(3\\) is subtracted.",
        "misconceptionId": "G9-SIGN:d24-B"
      },
      {
        "text": "\\(x = \\sqrt{y + 13} − 3\\)",
        "correct": true,
        "feedback": "Correct. Complete the square: \\(x^{2} + 6x − 4 = (x + 3)^{2} − 13\\), so \\(y = (x + 3)^{2} − 13\\). Add \\(13\\) on both sides: \\((x + 3)^{2} = y + 13\\). Take the square root, using the positive root: \\(x + 3 = \\sqrt{y + 13}\\). Then subtract \\(3\\): \\(x = \\sqrt{y + 13} − 3\\)."
      },
      {
        "text": "\\(x = \\sqrt{y − 13} − 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y − 13} − 3\\), getting the sign of \\(13\\) wrong. After completing the square, \\(y = (x + 3)^{2} − 13\\), so \\(13\\) is added to move it across.",
        "misconceptionId": "G9-SIGN:d24-D"
      }
    ],
    "backward": "Completing the square, earlier in this chapter.",
    "forward": "In a later chapter you use the same two steps to solve quadratics by completing the square.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:d24-A",
        "description": "Chose \\(x = \\sqrt{y} + 10\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — Taking the square root of \\(y\\) only and leaving the \\(13\\) outside the root.",
        "remediation": "The whole of \\(y + 13\\) must be square-rooted."
      },
      {
        "misconceptionId": "G9-SIGN:d24-B",
        "description": "Chose \\(x = \\sqrt{y + 13} + 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign of the bracket number wrong.",
        "remediation": "After the square root, \\(x + 3 = \\sqrt{y + 13}\\), so \\(3\\) is subtracted."
      },
      {
        "misconceptionId": "G9-SIGN:d24-D",
        "description": "Chose \\(x = \\sqrt{y − 13} − 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign of \\(13\\) wrong.",
        "remediation": "After completing the square, \\(y = (x + 3)^{2} − 13\\), so \\(13\\) is added to move it across."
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
    "question": "Simplify \\(\\frac{x^{2} − 4x + 3}{3 − x}\\).",
    "options": [
      {
        "text": "\\(\\frac{(x − 3)(x − 1)}{3 − x}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 3)(x − 1)}{3 − x}\\), factorising the top but not cancelling. The factor \\((x − 3)\\) is on the top, and \\(3 − x\\) is its opposite, so they cancel with a minus sign. The fraction is not fully simplified.",
        "misconceptionId": "G9-FACTORISE:r1-A"
      },
      {
        "text": "\\(−(x − 1)\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(x^{2} − 4x + 3 = (x − 3)(x − 1)\\). The bottom is a negative multiple of \\((x − 3)\\): \\(3 − x = −(x − 3)\\). Cancel \\((x − 3)\\), which leaves a minus sign: the answer is \\(−(x − 1)\\)."
      },
      {
        "text": "\\(x − 1\\)",
        "correct": false,
        "feedback": "Chose \\(x − 1\\), ignoring the sign. The bottom is \\(3 − x\\), which is \\(−1\\) times \\((x − 3)\\), so cancelling leaves a minus sign.",
        "misconceptionId": "G9-SIGN:r1-C"
      },
      {
        "text": "\\(−(x + 1)\\)",
        "correct": false,
        "feedback": "Chose \\(−(x + 1)\\), getting the sign wrong in the bracket that is left. The top factorises as \\((x − 3)(x − 1)\\), so \\((x − 1)\\) is left.",
        "misconceptionId": "G9-SIGN:r1-D"
      }
    ],
    "backward": "Factorising a quadratic and negative signs in brackets (Ch2).",
    "forward": "In a later chapter (Ch6) you solve equations with algebraic fractions, where reversed brackets appear again.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORISE:r1-A",
        "description": "Chose \\(\\frac{(x − 3)(x − 1)}{3 − x}\\)",
        "rootCause": "Factorisation Not Finished — Factorising the top but not cancelling.",
        "remediation": "The factor \\((x − 3)\\) is on the top, and \\(3 − x\\) is its opposite, so they cancel with a minus sign. The fraction is not fully simplified."
      },
      {
        "misconceptionId": "G9-SIGN:r1-C",
        "description": "Chose \\(x − 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ignoring the sign.",
        "remediation": "The bottom is \\(3 − x\\), which is \\(−1\\) times \\((x − 3)\\), so cancelling leaves a minus sign."
      },
      {
        "misconceptionId": "G9-SIGN:r1-D",
        "description": "Chose \\(−(x + 1)\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong in the bracket that is left.",
        "remediation": "The top factorises as \\((x − 3)(x − 1)\\), so \\((x − 1)\\) is left."
      }
    ]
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
        "feedback": "Chose \\(\\frac{x^{2} + 11x + 28}{x^{2} + 7x + 12}\\), by using \\((x + 3)\\) instead of \\((x − 3)\\) on the bottom. Multiply the bottom by \\((x + 4)\\): \\((x − 3)(x + 4) = x^{2} + x − 12\\).",
        "misconceptionId": "G9-FRACTION:r2-A"
      },
      {
        "text": "\\(\\frac{x^{2} + 11x + 11}{x^{2} + x − 12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x^{2} + 11x + 11}{x^{2} + x − 12}\\), by adding \\(7\\) and \\(4\\) for the number term on the top. Expanding \\((x + 7)(x + 4)\\) gives \\(7 × 4 = 28\\), not \\(11\\).",
        "misconceptionId": "G9-FRACTION:r2-B"
      },
      {
        "text": "\\(\\frac{x + 11}{x + 1}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 11}{x + 1}\\), by adding \\(4\\) to each bracket. The factor \\((x + 4)\\) multiplies the top and the bottom; it is not added.",
        "misconceptionId": "G9-WRONGOP:r2-C"
      },
      {
        "text": "\\(\\frac{x^{2} + 11x + 28}{x^{2} + x − 12}\\)",
        "correct": true,
        "feedback": "Correct. Multiply the top and the bottom by \\((x + 4)\\): \\((x + 7)(x + 4) = x^{2} + 11x + 28\\) and \\((x − 3)(x + 4) = x^{2} + x − 12\\). The fraction was \\(\\frac{x^{2} + 11x + 28}{x^{2} + x − 12}\\)."
      }
    ],
    "backward": "Expanding brackets (Ch2).",
    "forward": "Later in this chapter you check a simplified fraction by multiplying back like this.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:r2-A",
        "description": "Chose \\(\\frac{x^{2} + 11x + 28}{x^{2} + 7x + 12}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Using \\((x + 3)\\) instead of \\((x − 3)\\) on the bottom.",
        "remediation": "Multiply the bottom by \\((x + 4)\\): \\((x − 3)(x + 4) = x^{2} + x − 12\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:r2-B",
        "description": "Chose \\(\\frac{x^{2} + 11x + 11}{x^{2} + x − 12}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Adding \\(7\\) and \\(4\\) for the number term on the top.",
        "remediation": "Expanding \\((x + 7)(x + 4)\\) gives \\(7 × 4 = 28\\), not \\(11\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:r2-C",
        "description": "Chose \\(\\frac{x + 11}{x + 1}\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(4\\) to each bracket.",
        "remediation": "The factor \\((x + 4)\\) multiplies the top and the bottom; it is not added."
      }
    ]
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
        "feedback": "Chose \\(\\frac{(x + 4)(x − 4)(x + 5)(x − 5)}{(x + 5)(x + 1)(x − 4)}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified.",
        "misconceptionId": "G9-CANCEL:r3-A"
      },
      {
        "text": "\\(\\frac{x + 1}{(x − 5)(x + 4)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 1}{(x − 5)(x + 4)}\\), writing the answer upside down. The top and bottom of the answer have swapped places.",
        "misconceptionId": "G9-FRACTION:r3-B"
      },
      {
        "text": "\\(\\frac{(x + 4)(x + 5)}{x + 1}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x + 4)(x + 5)}{x + 1}\\), getting a sign wrong in the bracket \\((x − 5)\\). The second top factorises as \\((x + 5)(x − 5)\\).",
        "misconceptionId": "G9-SIGN:r3-C"
      },
      {
        "text": "\\(\\frac{(x − 5)(x + 4)}{x + 1}\\)",
        "correct": true,
        "feedback": "Correct. Factorise: \\(x^{2} − 16 = (x + 4)(x − 4)\\); \\(x^{2} + 6x + 5 = (x + 5)(x + 1)\\); \\(x^{2} − 25 = (x + 5)(x − 5)\\). Multiply across: \\(\\frac{(x + 4)(x − 4)(x + 5)(x − 5)}{(x + 5)(x + 1)(x − 4)}\\). Then cancel the common factors to get \\(\\frac{(x − 5)(x + 4)}{x + 1}\\)."
      }
    ],
    "backward": "Factorising two quadratics (Ch2).",
    "forward": "Later in this chapter you use this in a division of two quadratic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-CANCEL:r3-A",
        "description": "Chose \\(\\frac{(x + 4)(x − 4)(x + 5)(x − 5)}{(x + 5)(x + 1)(x − 4)}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Multiplying correctly but not cancelling the factors that appear on both the top and the bottom.",
        "remediation": "The answer is not fully simplified."
      },
      {
        "misconceptionId": "G9-FRACTION:r3-B",
        "description": "Chose \\(\\frac{x + 1}{(x − 5)(x + 4)}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Writing the answer upside down.",
        "remediation": "The top and bottom of the answer have swapped places."
      },
      {
        "misconceptionId": "G9-SIGN:r3-C",
        "description": "Chose \\(\\frac{(x + 4)(x + 5)}{x + 1}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting a sign wrong in the bracket \\((x − 5)\\).",
        "remediation": "The second top factorises as \\((x + 5)(x − 5)\\)."
      }
    ]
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
        "feedback": "Chose \\(\\frac{x + 8}{x + 1}\\), turning the answer upside down. The bracket \\((x + 1)\\) on the bottom of the given fraction has to be cancelled, so it belongs on the top of the answer, not the bottom.",
        "misconceptionId": "G9-FRACTION:r4-A"
      },
      {
        "text": "\\(\\frac{x + 1}{x + 8}\\)",
        "correct": true,
        "feedback": "Correct. Divide the target by the given fraction: \\((\\frac{x + 7}{x + 8}) ÷ (\\frac{x + 7}{x + 1}) = (\\frac{x + 7}{x + 8}) × (\\frac{x + 1}{x + 7}) = \\frac{x + 1}{x + 8}\\). Check: \\((\\frac{x + 7}{x + 1}) × (\\frac{x + 1}{x + 8})\\) cancels to \\(\\frac{x + 7}{x + 8}\\)."
      },
      {
        "text": "\\(\\frac{x + 7}{x + 8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 7}{x + 8}\\), giving the target itself. Multiplying the given fraction by this would not return the target.",
        "misconceptionId": "G9-OTHER:r4-C"
      },
      {
        "text": "\\(\\frac{x + 1}{x + 7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 1}{x + 7}\\), giving the reciprocal of the given fraction. That would only make the product \\(1\\), not \\(\\frac{x + 7}{x + 8}\\).",
        "misconceptionId": "G9-FRACTION:r4-D"
      }
    ],
    "backward": "Multiplying and dividing fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter (Ch6) you multiply both sides of an equation by an expression to clear its fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:r4-A",
        "description": "Chose \\(\\frac{x + 8}{x + 1}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Turning the answer upside down.",
        "remediation": "The bracket \\((x + 1)\\) on the bottom of the given fraction has to be cancelled, so it belongs on the top of the answer, not the bottom."
      },
      {
        "misconceptionId": "G9-OTHER:r4-C",
        "description": "Chose \\(\\frac{x + 7}{x + 8}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Giving the target itself.",
        "remediation": "Multiplying the given fraction by this would not return the target."
      },
      {
        "misconceptionId": "G9-FRACTION:r4-D",
        "description": "Chose \\(\\frac{x + 1}{x + 7}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Giving the reciprocal of the given fraction.",
        "remediation": "That would only make the product \\(1\\), not \\(\\frac{x + 7}{x + 8}\\)."
      }
    ]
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
        "feedback": "Chose \\(\\frac{24(x + 4)}{x + 8}\\), by leaving \\(x\\) out of the denominator. The common denominator is \\(x(x + 8)\\).",
        "misconceptionId": "G9-FRACTION:r5-B"
      },
      {
        "text": "\\(\\frac{24}{x + 8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{24}{x + 8}\\), by using the return speed for both journeys. The first ride is at \\(x\\) km per hour.",
        "misconceptionId": "G9-RATE:r5-C"
      },
      {
        "text": "\\(\\frac{24}{2x + 8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{24}{2x + 8}\\), by adding the tops and adding the bottoms. The times \\(\\frac{12}{x}\\) and \\(\\frac{12}{x + 8}\\) need a common denominator.",
        "misconceptionId": "G9-FRACTION:r5-D"
      }
    ],
    "backward": "Speed, distance and time, from earlier years.",
    "forward": "In a later chapter you solve an equation like this to find the speed of the cyclist.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:r5-B",
        "description": "Chose \\(\\frac{24(x + 4)}{x + 8}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Leaving \\(x\\) out of the denominator.",
        "remediation": "The common denominator is \\(x(x + 8)\\)."
      },
      {
        "misconceptionId": "G9-RATE:r5-C",
        "description": "Chose \\(\\frac{24}{x + 8}\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — Using the return speed for both journeys.",
        "remediation": "The first ride is at \\(x\\) km per hour."
      },
      {
        "misconceptionId": "G9-FRACTION:r5-D",
        "description": "Chose \\(\\frac{24}{2x + 8}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Adding the tops and adding the bottoms.",
        "remediation": "The times \\(\\frac{12}{x}\\) and \\(\\frac{12}{x + 8}\\) need a common denominator."
      }
    ]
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
        "feedback": "Chose \\(\\frac{2x + 6}{x + 6}\\), by leaving \\(x\\) out of the denominator. The common denominator is \\(x(x + 6)\\).",
        "misconceptionId": "G9-FRACTION:r6-A"
      },
      {
        "text": "\\(\\frac{2}{2x + 6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{2x + 6}\\), by adding the tops and adding the bottoms. Fractions are added over a common denominator: \\(x(x + 6)\\).",
        "misconceptionId": "G9-FRACTION:r6-B"
      },
      {
        "text": "\\(\\frac{1}{2x + 6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2x + 6}\\), by adding the times. Together the taps are faster, so add the rates \\(\\frac{1}{x}\\) and \\(\\frac{1}{x + 6}\\), not the times.",
        "misconceptionId": "G9-WRONGOP:r6-C"
      },
      {
        "text": "\\(\\frac{2x + 6}{x(x + 6)}\\)",
        "correct": true,
        "feedback": "Correct. In one hour the taps fill \\(\\frac{1}{x}\\) and \\(\\frac{1}{x + 6}\\) of the tank. \\(\\frac{1}{x} + \\frac{1}{x + 6} = \\frac{x + 6 + x}{x(x + 6)} = \\frac{2x + 6}{x(x + 6)}\\)."
      }
    ],
    "backward": "Adding fractions with different denominators, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter you solve equations with fractions like this to find how long the taps take.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:r6-A",
        "description": "Chose \\(\\frac{2x + 6}{x + 6}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Leaving \\(x\\) out of the denominator.",
        "remediation": "The common denominator is \\(x(x + 6)\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:r6-B",
        "description": "Chose \\(\\frac{2}{2x + 6}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Adding the tops and adding the bottoms.",
        "remediation": "Fractions are added over a common denominator: \\(x(x + 6)\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:r6-C",
        "description": "Chose \\(\\frac{1}{2x + 6}\\)",
        "rootCause": "Wrong Operation Substituted — Adding the times.",
        "remediation": "Together the taps are faster, so add the rates \\(\\frac{1}{x}\\) and \\(\\frac{1}{x + 6}\\), not the times."
      }
    ]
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
        "feedback": "Chose \\(59\\), which is the constant term. Completing the square gives \\(C = (x − 7)^{2} + 10\\), and the least value is \\(10\\).",
        "misconceptionId": "G9-DEGREE:r7-A"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\), which is the number of thousands of bottles a day that gives the least cost, not the cost itself.",
        "misconceptionId": "G9-WRONGQ:r7-B"
      },
      {
        "text": "\\(108\\)",
        "correct": false,
        "feedback": "Chose \\(108\\), by adding \\(7^{2} = 49\\) instead of taking it away. \\(x^{2} − 14x = (x − 7)^{2} − 49\\).",
        "misconceptionId": "G9-OPSWAP:r7-C"
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} − 14x + 59 = (x − 7)^{2} − 49 + 59 = (x − 7)^{2} + 10\\). A square is never negative, so the least cost is ₹\\(10\\) a bottle, when the factory makes \\(7\\) thousand bottles a day."
      }
    ],
    "backward": "Expanding a squared bracket (Ch2).",
    "forward": "In a later chapter you find least and greatest values from the turning point of a graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:r7-A",
        "description": "Chose \\(59\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It is the constant term.",
        "remediation": "Completing the square gives \\(C = (x − 7)^{2} + 10\\), and the least value is \\(10\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:r7-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Wrong Value Reported — It is the number of thousands of bottles a day that gives the least cost, not the cost itself.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-OPSWAP:r7-C",
        "description": "Chose \\(108\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(7^{2} = 49\\) instead of taking it away.",
        "remediation": "\\(x^{2} − 14x = (x − 7)^{2} − 49\\)."
      }
    ]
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
        "feedback": "Chose \\(1\\), the value of \\(x\\) where the minimum occurs. The question asks for the minimum value of the expression.",
        "misconceptionId": "G9-WRONGQ:r8-B"
      },
      {
        "text": "\\(−7\\)",
        "correct": false,
        "feedback": "Chose \\(−7\\), the constant term. The minimum value is the number added after the completed square.",
        "misconceptionId": "G9-DEGREE:r8-C"
      },
      {
        "text": "\\(−8\\)",
        "correct": false,
        "feedback": "Chose \\(−8\\), subtracting \\(1\\) instead of \\(3\\). The bracket is multiplied by \\(3\\), so \\(3 × 1 = 3\\) is taken away.",
        "misconceptionId": "G9-WRONGOP:r8-D"
      }
    ],
    "backward": "Completing the square (earlier in this chapter) and squares never being negative.",
    "forward": "In a later chapter you find turning points of curves in the same way.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r8-B",
        "description": "Chose \\(1\\)",
        "rootCause": "Wrong Value Reported — The value of \\(x\\) where the minimum occurs.",
        "remediation": "The question asks for the minimum value of the expression."
      },
      {
        "misconceptionId": "G9-DEGREE:r8-C",
        "description": "Chose \\(−7\\)",
        "rootCause": "Coefficient, Term or Degree Misread — The constant term.",
        "remediation": "The minimum value is the number added after the completed square."
      },
      {
        "misconceptionId": "G9-WRONGOP:r8-D",
        "description": "Chose \\(−8\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(1\\) instead of \\(3\\).",
        "remediation": "The bracket is multiplied by \\(3\\), so \\(3 × 1 = 3\\) is taken away."
      }
    ]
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
        "feedback": "Chose \\(d = 12(F − 50)\\), multiplying instead of dividing. The \\(12\\) multiplies \\(d\\), so divide by \\(12\\).",
        "misconceptionId": "G9-OPSWAP:r9-B"
      },
      {
        "text": "\\(d = \\frac{F}{12} − 50\\)",
        "correct": false,
        "feedback": "Chose \\(d = \\frac{F}{12} − 50\\), by dividing before taking away \\(50\\). \\(F = 50 + 12d\\), so take away \\(50\\) first, then divide the whole of \\(F − 50\\) by \\(12\\).",
        "misconceptionId": "G9-WRONGOP:r9-C"
      },
      {
        "text": "\\(d = \\frac{F + 50}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(d = \\frac{F + 50}{12}\\), getting the sign wrong. The ₹\\(50\\) is added to the fare, so it is taken away to undo it.",
        "misconceptionId": "G9-SIGN:r9-D"
      }
    ],
    "backward": "Forming expressions from words, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you find the gradient and intercept of a line like \\(F = 50 + 12d\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:r9-B",
        "description": "Chose \\(d = 12(F − 50)\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying instead of dividing.",
        "remediation": "The \\(12\\) multiplies \\(d\\), so divide by \\(12\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:r9-C",
        "description": "Chose \\(d = \\frac{F}{12} − 50\\)",
        "rootCause": "Wrong Operation Substituted — Dividing before taking away \\(50\\).",
        "remediation": "\\(F = 50 + 12d\\), so take away \\(50\\) first, then divide the whole of \\(F − 50\\) by \\(12\\)."
      },
      {
        "misconceptionId": "G9-SIGN:r9-D",
        "description": "Chose \\(d = \\frac{F + 50}{12}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "The ₹\\(50\\) is added to the fare, so it is taken away to undo it."
      }
    ]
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
        "feedback": "Chose \"Step 2\". Step 2 is correct: it divides both sides by \\(4\\). Every line follows from the one before it.",
        "misconceptionId": "G9-STEP:r10-A"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it adds \\(3\\) on both sides. Every line follows from the one before it.",
        "misconceptionId": "G9-STEP:r10-B"
      },
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is correct: step 1 adds \\(3\\) on both sides; step 2 divides both sides by \\(4\\); step 3 writes \\(x\\) on the left."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it writes \\(x\\) on the left. Every line follows from the one before it.",
        "misconceptionId": "G9-STEP:r10-D"
      }
    ],
    "backward": "Solving equations, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter (Ch6) you check each line of your working when you solve equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r10-A",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: it divides both sides by \\(4\\).",
        "remediation": "Every line follows from the one before it."
      },
      {
        "misconceptionId": "G9-STEP:r10-B",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it adds \\(3\\) on both sides.",
        "remediation": "Every line follows from the one before it."
      },
      {
        "misconceptionId": "G9-STEP:r10-D",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: it writes \\(x\\) on the left.",
        "remediation": "Every line follows from the one before it."
      }
    ]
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
        "feedback": "Chose \\(x = \\sqrt{y + 15 − 25}\\), treating \\((x + 5)^{2}\\) as \\(x^{2} + 25\\), which leaves \\(25\\) to take away inside the root. Squaring the bracket also gives a middle term, so take the square root of both sides first, \\(x + 5 = \\sqrt{y + 15}\\), then move the \\(5\\).",
        "misconceptionId": "G9-MIDDLE:r11-A"
      },
      {
        "text": "\\(x = \\sqrt{y + 15} − 5\\)",
        "correct": true,
        "feedback": "Correct. Complete the square: \\(x^{2} + 10x + 10 = (x + 5)^{2} − 15\\), so \\(y = (x + 5)^{2} − 15\\). Add \\(15\\) on both sides: \\((x + 5)^{2} = y + 15\\). Take the square root, using the positive root: \\(x + 5 = \\sqrt{y + 15}\\). Then subtract \\(5\\): \\(x = \\sqrt{y + 15} − 5\\)."
      },
      {
        "text": "\\(x = \\sqrt{y} + 10\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y} + 10\\), taking the square root of \\(y\\) only and leaving the \\(15\\) outside the root. The whole of \\(y + 15\\) must be square-rooted.",
        "misconceptionId": "G9-SURD:r11-C"
      },
      {
        "text": "\\(x = \\sqrt{y − 15} − 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y − 15} − 5\\), getting the sign of \\(15\\) wrong. After completing the square, \\(y = (x + 5)^{2} − 15\\), so \\(15\\) is added to move it across.",
        "misconceptionId": "G9-SIGN:r11-D"
      }
    ],
    "backward": "Completing the square, earlier in this chapter.",
    "forward": "In a later chapter you use the same two steps to solve quadratics by completing the square.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:r11-A",
        "description": "Chose \\(x = \\sqrt{y + 15 − 25}\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Treating \\((x + 5)^{2}\\) as \\(x^{2} + 25\\), which leaves \\(25\\) to take away inside the root.",
        "remediation": "Squaring the bracket also gives a middle term, so take the square root of both sides first, \\(x + 5 = \\sqrt{y + 15}\\), then move the \\(5\\)."
      },
      {
        "misconceptionId": "G9-SURD:r11-C",
        "description": "Chose \\(x = \\sqrt{y} + 10\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — Taking the square root of \\(y\\) only and leaving the \\(15\\) outside the root.",
        "remediation": "The whole of \\(y + 15\\) must be square-rooted."
      },
      {
        "misconceptionId": "G9-SIGN:r11-D",
        "description": "Chose \\(x = \\sqrt{y − 15} − 5\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign of \\(15\\) wrong.",
        "remediation": "After completing the square, \\(y = (x + 5)^{2} − 15\\), so \\(15\\) is added to move it across."
      }
    ]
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
        "feedback": "Chose \\(\\frac{x + 4}{x + 5}\\), by writing the ratio upside down. The first length goes on top.",
        "misconceptionId": "G9-RATIO:r12-A"
      },
      {
        "text": "\\(\\frac{5}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{4}\\), by cancelling the \\(x\\) terms. \\(x\\) is added in \\(x + 5\\), not multiplied, so it cannot be cancelled.",
        "misconceptionId": "G9-CANCEL:r12-B"
      },
      {
        "text": "\\(\\frac{x + 1}{x + 4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 1}{x + 4}\\), by using the width \\((x + 1)\\) as the first length. Factorise \\(x^{2} + 6x + 5\\): the length is the other bracket, \\((x + 5)\\).",
        "misconceptionId": "G9-FACTORISE:r12-C"
      },
      {
        "text": "\\(\\frac{x + 5}{x + 4}\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} + 6x + 5 = (x + 1)(x + 5)\\) and \\(x^{2} + 5x + 4 = (x + 1)(x + 4)\\), so the lengths are \\((x + 5)\\) and \\((x + 4)\\). The ratio is \\(\\frac{x + 5}{x + 4}\\)."
      }
    ],
    "backward": "Factorising expressions and quadratics (Ch2).",
    "forward": "Later in this chapter you factorise first, then cancel, when you multiply and divide fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:r12-A",
        "description": "Chose \\(\\frac{x + 4}{x + 5}\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — Writing the ratio upside down.",
        "remediation": "The first length goes on top."
      },
      {
        "misconceptionId": "G9-CANCEL:r12-B",
        "description": "Chose \\(\\frac{5}{4}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Cancelling the \\(x\\) terms.",
        "remediation": "\\(x\\) is added in \\(x + 5\\), not multiplied, so it cannot be cancelled."
      },
      {
        "misconceptionId": "G9-FACTORISE:r12-C",
        "description": "Chose \\(\\frac{x + 1}{x + 4}\\)",
        "rootCause": "Factorisation Not Finished — Using the width \\((x + 1)\\) as the first length.",
        "remediation": "Factorise \\(x^{2} + 6x + 5\\): the length is the other bracket, \\((x + 5)\\)."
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
