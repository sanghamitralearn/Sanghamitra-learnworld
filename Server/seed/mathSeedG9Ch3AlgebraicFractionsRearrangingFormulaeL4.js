// Algebraic Fractions and Rearranging Formulae — Grade 9, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-algebraic-fractions-rearranging-formulae-level-4.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch3AlgebraicFractionsRearrangingFormulaeL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-3-algebraic-fractions-rearranging-formulae";
const CHAPTER_NAME = "Algebraic Fractions and Rearranging Formulae";
const LEVEL = 4;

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
    "tier": "S",
    "question": "Simplify fully \\(\\frac{10x − 60}{15x − 90}\\).",
    "options": [
      {
        "text": "\\(\\frac{2x − 12}{15x − 90}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2x − 12}{15x − 90}\\), dividing the top by \\(5\\) but not the bottom. Whatever you divide the top by, you must divide the bottom by as well.",
        "misconceptionId": "G9-PARTIAL:w1-A"
      },
      {
        "text": "\\(\\frac{10(x − 6)}{15(x − 6)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{10(x − 6)}{15(x − 6)}\\), factorising correctly but not cancelling the common factor \\(5(x − 6)\\). The fraction is not fully simplified.",
        "misconceptionId": "G9-FACTORISE:w1-B"
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(10x − 60 = 10(x − 6)\\). The bottom factorises: \\(15x − 90 = 15(x − 6)\\). The common factor \\(5(x − 6)\\) cancels from the top and the bottom, leaving \\(\\frac{2}{3}\\)."
      },
      {
        "text": "\\(\\frac{3}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{2}\\), writing the answer upside down. The top of the answer is what is left of the numerator, not of the denominator.",
        "misconceptionId": "G9-FRACTION:w1-D"
      }
    ],
    "retryHint": "Factorise the top and the bottom separately. Spot the bracket that appears on both, and cancel it.",
    "backward": "Taking out a common factor (Ch2).",
    "forward": "In a later chapter you simplify fractions like this when you solve fractional equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:w1-A",
        "description": "Chose \\(\\frac{2x − 12}{15x − 90}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Dividing the top by \\(5\\) but not the bottom.",
        "remediation": "Whatever you divide the top by, you must divide the bottom by as well."
      },
      {
        "misconceptionId": "G9-FACTORISE:w1-B",
        "description": "Chose \\(\\frac{10(x − 6)}{15(x − 6)}\\)",
        "rootCause": "Factorisation Not Finished — Factorising correctly but not cancelling the common factor \\(5(x − 6)\\).",
        "remediation": "The fraction is not fully simplified."
      },
      {
        "misconceptionId": "G9-FRACTION:w1-D",
        "description": "Chose \\(\\frac{3}{2}\\)",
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
    "tier": "S",
    "question": "Simplify fully \\((\\frac{2x}{x − 7}) × (\\frac{x − 7}{4})\\).",
    "options": [
      {
        "text": "\\(\\frac{2x(x − 7)}{4(x − 7)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2x(x − 7)}{4(x − 7)}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified.",
        "misconceptionId": "G9-CANCEL:w2-A"
      },
      {
        "text": "\\(\\frac{x}{2}\\)",
        "correct": true,
        "feedback": "Correct. Multiply across: \\(\\frac{2x(x − 7)}{4(x − 7)}\\). Then cancel the common factors to get \\(\\frac{x}{2}\\)."
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\), cancelling the \\(x\\) with the \\(x\\) inside \\((x − 7)\\). Only a whole bracket can be cancelled, so the \\(x\\) stays.",
        "misconceptionId": "G9-CANCEL:w2-C"
      },
      {
        "text": "\\(\\frac{8x}{(x − 7)^{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8x}{(x − 7)^{2}}\\), turning the second fraction upside down, as if this were a division. For a product, multiply straight across and cancel \\((x − 7)\\).",
        "misconceptionId": "G9-FRACTION:w2-D"
      }
    ],
    "retryHint": "Cancel the common bracket across the two fractions first. Then deal with the numbers and the \\(x\\) on top and bottom.",
    "backward": "Taking out a common factor (Ch2).",
    "forward": "In a later chapter you multiply and divide algebraic fractions while solving fractional equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-CANCEL:w2-A",
        "description": "Chose \\(\\frac{2x(x − 7)}{4(x − 7)}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Multiplying correctly but not cancelling the factors that appear on both the top and the bottom.",
        "remediation": "The answer is not fully simplified."
      },
      {
        "misconceptionId": "G9-CANCEL:w2-C",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Cancelling the \\(x\\) with the \\(x\\) inside \\((x − 7)\\).",
        "remediation": "Only a whole bracket can be cancelled, so the \\(x\\) stays."
      },
      {
        "misconceptionId": "G9-FRACTION:w2-D",
        "description": "Chose \\(\\frac{8x}{(x − 7)^{2}}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Turning the second fraction upside down, as if this were a division.",
        "remediation": "For a product, multiply straight across and cancel \\((x − 7)\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "tier": "S",
    "question": "Write \\(\\frac{1}{x} − \\frac{2}{x − 2}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{−x − 2}{x(x − 2)}\\)",
        "correct": true,
        "feedback": "Correct. The common denominator is \\(x(x − 2)\\). Rewrite both fractions over it: the first top is multiplied by \\((x − 2)\\) and the second top is multiplied by \\(x\\). Then subtract the tops, taking care with every sign: \\(\\frac{−x − 2}{x(x − 2)}\\)."
      },
      {
        "text": "\\(−\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{1}{2}\\), combining the tops and combining the bottoms. Fractions with different bottoms cannot be combined like this: they need a common denominator first.",
        "misconceptionId": "G9-FRACTION:w3-B"
      },
      {
        "text": "\\(\\frac{x − 4}{x(x − 2)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 4}{x(x − 2)}\\), multiplying the first top by \\((x − 2)\\) but not the second top by what its bottom needed. Both tops must be scaled.",
        "misconceptionId": "G9-PARTIAL:w3-C"
      },
      {
        "text": "\\(−\\frac{1}{x(x − 2)}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{1}{x(x − 2)}\\), using the common denominator but not multiplying the tops by the factors that were missing. Each top must be multiplied by the same thing as its bottom.",
        "misconceptionId": "G9-FRACTION:w3-D"
      }
    ],
    "retryHint": "The common denominator is the product of the two bottoms. Multiply each top by the part its bottom was missing.",
    "backward": "Fractions, from Stage 9 (S9-Ch8) (common denominators).",
    "forward": "In a later chapter you combine fractions like this to solve fractional equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:w3-B",
        "description": "Chose \\(−\\frac{1}{2}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Combining the tops and combining the bottoms.",
        "remediation": "Fractions with different bottoms cannot be combined like this: they need a common denominator first."
      },
      {
        "misconceptionId": "G9-PARTIAL:w3-C",
        "description": "Chose \\(\\frac{x − 4}{x(x − 2)}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplying the first top by \\((x − 2)\\) but not the second top by what its bottom needed.",
        "remediation": "Both tops must be scaled."
      },
      {
        "misconceptionId": "G9-FRACTION:w3-D",
        "description": "Chose \\(−\\frac{1}{x(x − 2)}\\)",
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
    "tier": "S",
    "question": "What number must be added to \\(x^{2} + 6x\\) to make a perfect square?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), half of \\(6\\). The number to add is the square of half the number in front of \\(x\\), so \\(9\\).",
        "misconceptionId": "G9-OTHER:w4-A"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\), the square of \\(6\\). The number to add is the square of half of \\(6\\), so \\(9\\).",
        "misconceptionId": "G9-OTHER:w4-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), the number in front of \\(x\\). The number to add is the square of half of it, so \\(9\\).",
        "misconceptionId": "G9-QUADRATIC:w4-C"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. \\((x + 3)^{2} = x^{2} + 6x + 9\\). Compared with \\(x^{2} + 6x\\), the extra term is \\(9\\), so \\(9\\) must be added to make a perfect square."
      }
    ],
    "retryHint": "Half the number in front of \\(x\\), then square it. That is the number to add.",
    "backward": "Perfect squares such as \\((x + 3)^{2}\\) (Ch2).",
    "forward": "In a later chapter you complete the square to solve quadratic equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w4-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Half of \\(6\\).",
        "remediation": "The number to add is the square of half the number in front of \\(x\\), so \\(9\\)."
      },
      {
        "misconceptionId": "G9-OTHER:w4-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The square of \\(6\\).",
        "remediation": "The number to add is the square of half of \\(6\\), so \\(9\\)."
      },
      {
        "misconceptionId": "G9-QUADRATIC:w4-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — The number in front of \\(x\\).",
        "remediation": "The number to add is the square of half of it, so \\(9\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "tier": "S",
    "question": "Make \\(x\\) the subject of \\(y = \\frac{x − 6}{2}\\).",
    "options": [
      {
        "text": "\\(x = y + 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = y + 6\\), forgetting to multiply by \\(2\\). Multiply both sides by \\(2\\): \\(2y = x − 6\\).",
        "misconceptionId": "G9-INCOMPLETE:w5-A"
      },
      {
        "text": "\\(x = 2y + 6\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides by \\(2\\): \\(2y = x − 6\\). Then add \\(6\\) on both sides: \\(x = 2y + 6\\)."
      },
      {
        "text": "\\(x = \\frac{y + 6}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{y + 6}{2}\\), dividing by \\(2\\) instead of multiplying. The \\(2\\) is under \\(x − 6\\), so it is undone by multiplying by \\(2\\).",
        "misconceptionId": "G9-OPSWAP:w5-C"
      },
      {
        "text": "\\(x = 2(y + 6)\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2(y + 6)\\), combining the \\(6\\) with \\(y\\) before multiplying. The \\(6\\) is inside the fraction with \\(x\\), so multiply both sides by \\(2\\) first.",
        "misconceptionId": "G9-REARRANGE:w5-D"
      }
    ],
    "retryHint": "Multiply both sides by the number on the bottom first. Then undo the number that is added to or taken away from \\(x\\).",
    "backward": "Solving equations, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter (Ch7) you find an inverse function by making \\(x\\) the subject.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w5-A",
        "description": "Chose \\(x = y + 6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to multiply by \\(2\\).",
        "remediation": "Multiply both sides by \\(2\\): \\(2y = x − 6\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:w5-C",
        "description": "Chose \\(x = \\frac{y + 6}{2}\\)",
        "rootCause": "Wrong Operation Substituted — Dividing by \\(2\\) instead of multiplying.",
        "remediation": "The \\(2\\) is under \\(x − 6\\), so it is undone by multiplying by \\(2\\)."
      },
      {
        "misconceptionId": "G9-REARRANGE:w5-D",
        "description": "Chose \\(x = 2(y + 6)\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Combining the \\(6\\) with \\(y\\) before multiplying.",
        "remediation": "The \\(6\\) is inside the fraction with \\(x\\), so multiply both sides by \\(2\\) first."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "tier": "S",
    "question": "Make \\(x\\) the subject of \\(y = 5x^{2}\\), where \\(x\\) is positive.",
    "options": [
      {
        "text": "\\(x = \\sqrt{5y}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{5y}\\), multiplying by \\(5\\) instead of dividing. The \\(5\\) multiplies \\(x^{2}\\), so it is undone by dividing by \\(5\\).",
        "misconceptionId": "G9-OPSWAP:w6-A"
      },
      {
        "text": "\\(x = \\sqrt{\\frac{y}{5}}\\)",
        "correct": true,
        "feedback": "Correct. Divide both sides by \\(5\\): \\(x^{2} = \\frac{y}{5}\\). Take the square root of both sides, using the positive root: \\(x = \\sqrt{\\frac{y}{5}}\\)."
      },
      {
        "text": "\\(x = \\frac{\\sqrt{y}}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{\\sqrt{y}}{5}\\), taking the square root of \\(y\\) only. The whole of \\(\\frac{y}{5}\\) must be square-rooted.",
        "misconceptionId": "G9-SURD:w6-C"
      },
      {
        "text": "\\(x = \\frac{y}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{y}{5}\\), forgetting the square root. The equation gives \\(x^{2} = \\frac{y}{5}\\), and \\(x\\) is the square root of that.",
        "misconceptionId": "G9-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "Divide both sides by the number in front of \\(x^{2}\\). Then take the square root of both sides.",
    "backward": "Square roots (Ch1).",
    "forward": "In a later chapter you use square roots to solve quadratic equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:w6-A",
        "description": "Chose \\(x = \\sqrt{5y}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying by \\(5\\) instead of dividing.",
        "remediation": "The \\(5\\) multiplies \\(x^{2}\\), so it is undone by dividing by \\(5\\)."
      },
      {
        "misconceptionId": "G9-SURD:w6-C",
        "description": "Chose \\(x = \\frac{\\sqrt{y}}{5}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — Taking the square root of \\(y\\) only.",
        "remediation": "The whole of \\(\\frac{y}{5}\\) must be square-rooted."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w6-D",
        "description": "Chose \\(x = \\frac{y}{5}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting the square root.",
        "remediation": "The equation gives \\(x^{2} = \\frac{y}{5}\\), and \\(x\\) is the square root of that."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "tier": "S",
    "question": "Simplify fully \\(\\frac{6x − 36}{x^{2} − 6x}\\).",
    "options": [
      {
        "text": "\\(\\frac{x}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x}{6}\\), writing the answer upside down. The top of the answer is what is left of the numerator, not of the denominator.",
        "misconceptionId": "G9-FRACTION:w7-A"
      },
      {
        "text": "\\(\\frac{6(x − 6)}{x(x − 6)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6(x − 6)}{x(x − 6)}\\), factorising correctly but not cancelling the common factor \\((x − 6)\\). The fraction is not fully simplified.",
        "misconceptionId": "G9-FACTORISE:w7-B"
      },
      {
        "text": "\\(\\frac{6}{x(x − 6)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{x(x − 6)}\\), crossing out the bracket on the top but keeping it on the bottom. A common factor cancels from the top and the bottom together, so \\((x − 6)\\) goes from both.",
        "misconceptionId": "G9-FRACTION:w7-C"
      },
      {
        "text": "\\(\\frac{6}{x}\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(6x − 36 = 6(x − 6)\\). The bottom factorises: \\(x^{2} − 6x = x(x − 6)\\). The common factor \\((x − 6)\\) cancels from the top and the bottom, leaving \\(\\frac{6}{x}\\)."
      }
    ],
    "retryHint": "Take the common factor out of the top. Then factorise the bottom: look for an \\(x\\) you can take out. Cancel what is shared.",
    "backward": "Taking out a common factor (Ch2).",
    "forward": "In a later chapter you simplify fractions like this when you solve fractional equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:w7-A",
        "description": "Chose \\(\\frac{x}{6}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Writing the answer upside down.",
        "remediation": "The top of the answer is what is left of the numerator, not of the denominator."
      },
      {
        "misconceptionId": "G9-FACTORISE:w7-B",
        "description": "Chose \\(\\frac{6(x − 6)}{x(x − 6)}\\)",
        "rootCause": "Factorisation Not Finished — Factorising correctly but not cancelling the common factor \\((x − 6)\\).",
        "remediation": "The fraction is not fully simplified."
      },
      {
        "misconceptionId": "G9-FRACTION:w7-C",
        "description": "Chose \\(\\frac{6}{x(x − 6)}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Crossing out the bracket on the top but keeping it on the bottom.",
        "remediation": "A common factor cancels from the top and the bottom together, so \\((x − 6)\\) goes from both."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "tier": "S",
    "question": "Make \\(x\\) the subject of \\(y = \\frac{4}{x}\\).",
    "options": [
      {
        "text": "\\(x = \\frac{y}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{y}{4}\\), turning the fraction upside down. Multiply both sides by \\(x\\) to get \\(xy = 4\\), then divide by \\(y\\).",
        "misconceptionId": "G9-FRACTION:w8-A"
      },
      {
        "text": "\\(x = 4 − y\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4 − y\\), subtracting. The equation \\(y = \\frac{4}{x}\\) means \\(xy = 4\\), so \\(x = \\frac{4}{y}\\).",
        "misconceptionId": "G9-WRONGOP:w8-B"
      },
      {
        "text": "\\(x = 4y\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4y\\), multiplying by \\(y\\) instead of dividing. From \\(xy = 4\\), divide both sides by \\(y\\).",
        "misconceptionId": "G9-OPSWAP:w8-C"
      },
      {
        "text": "\\(x = \\frac{4}{y}\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides by \\(x\\): \\(xy = 4\\). Divide both sides by \\(y\\): \\(x = \\frac{4}{y}\\)."
      }
    ],
    "retryHint": "Multiply both sides by \\(x\\) to get it off the bottom. Then divide both sides by \\(y\\).",
    "backward": "Fractions, from Stage 9 (S9-Ch8) (reciprocals).",
    "forward": "In a later chapter (Ch7) you find an inverse function by making \\(x\\) the subject.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:w8-A",
        "description": "Chose \\(x = \\frac{y}{4}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Turning the fraction upside down.",
        "remediation": "Multiply both sides by \\(x\\) to get \\(xy = 4\\), then divide by \\(y\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:w8-B",
        "description": "Chose \\(x = 4 − y\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting.",
        "remediation": "The equation \\(y = \\frac{4}{x}\\) means \\(xy = 4\\), so \\(x = \\frac{4}{y}\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:w8-C",
        "description": "Chose \\(x = 4y\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying by \\(y\\) instead of dividing.",
        "remediation": "From \\(xy = 4\\), divide both sides by \\(y\\)."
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
    "tier": "T",
    "question": "Work out \\(\\frac{x^{2} − 36}{x − 6}\\) when \\(x = 97\\). Simplify first.",
    "options": [
      {
        "text": "\\(9373\\)",
        "correct": false,
        "feedback": "Chose \\(9373\\), which is only the top, \\(x^{2} − 36\\). It still has to be divided by \\(x − 6\\).",
        "misconceptionId": "G9-PARTIAL:d1-A"
      },
      {
        "text": "\\(91\\)",
        "correct": false,
        "feedback": "Chose \\(91\\), which is \\(x − 6\\). The bottom cancels with one factor of the top, \\((x − 6)(x + 6)\\), leaving \\(x + 6\\).",
        "misconceptionId": "G9-CANCEL:d1-B"
      },
      {
        "text": "\\(103\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{x^{2} − 36}{x − 6} = \\frac{(x − 6)(x + 6)}{x − 6} = x + 6\\). When \\(x = 97\\) this is \\(103\\)."
      },
      {
        "text": "\\(9403\\)",
        "correct": false,
        "feedback": "Chose \\(9403\\), by cancelling only the numbers, \\(36\\) with \\(6\\), and keeping \\(x^{2}\\). That gives \\(97^{2} − 6 = 9403\\). Factorise first: \\(x^{2} − 36 = (x − 6)(x + 6)\\).",
        "misconceptionId": "G9-CANCEL:d1-D"
      }
    ],
    "backward": "The difference of two squares (Ch2).",
    "forward": "In a later chapter you simplify before substituting to evaluate functions quickly.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d1-A",
        "description": "Chose \\(9373\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It is only the top, \\(x^{2} − 36\\).",
        "remediation": "It still has to be divided by \\(x − 6\\)."
      },
      {
        "misconceptionId": "G9-CANCEL:d1-B",
        "description": "Chose \\(91\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — It is \\(x − 6\\).",
        "remediation": "The bottom cancels with one factor of the top, \\((x − 6)(x + 6)\\), leaving \\(x + 6\\)."
      },
      {
        "misconceptionId": "G9-CANCEL:d1-D",
        "description": "Chose \\(9403\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Cancelling only the numbers, \\(36\\) with \\(6\\), and keeping \\(x^{2}\\).",
        "remediation": "That gives \\(97^{2} − 6 = 9403\\). Factorise first: \\(x^{2} − 36 = (x − 6)(x + 6)\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "tier": "C",
    "question": "Simplify \\((\\frac{6x}{x^{2} − 16}) ÷ (\\frac{3x}{x + 4})\\).",
    "options": [
      {
        "text": "\\(\\frac{x − 4}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 4}{2}\\), by turning the first fraction upside down instead of the second. Only the second fraction is turned over.",
        "misconceptionId": "G9-FRACTION:d2-A"
      },
      {
        "text": "\\(\\frac{18x^{2}}{(x^{2} − 16)(x + 4)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{18x^{2}}{(x^{2} − 16)(x + 4)}\\), by multiplying without turning the second fraction over. To divide, multiply by the reciprocal.",
        "misconceptionId": "G9-INCOMPLETE:d2-B"
      },
      {
        "text": "\\(\\frac{2}{x − 4}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{6x}{(x − 4)(x + 4)} × \\frac{x + 4}{3x}\\): \\(3x\\) and \\((x + 4)\\) cancel, leaving \\(\\frac{2}{x − 4}\\)."
      },
      {
        "text": "\\(\\frac{2}{x + 4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{x + 4}\\), by cancelling \\((x − 4)\\) instead of \\((x + 4)\\). After turning the second fraction over, \\((x + 4)\\) is on the top and cancels with the bottom.",
        "misconceptionId": "G9-CANCEL:d2-D"
      }
    ],
    "backward": "Factorising (Ch2).",
    "forward": "In a later chapter you divide algebraic fractions while solving equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d2-A",
        "description": "Chose \\(\\frac{x − 4}{2}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Turning the first fraction upside down instead of the second.",
        "remediation": "Only the second fraction is turned over."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d2-B",
        "description": "Chose \\(\\frac{18x^{2}}{(x^{2} − 16)(x + 4)}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplying without turning the second fraction over.",
        "remediation": "To divide, multiply by the reciprocal."
      },
      {
        "misconceptionId": "G9-CANCEL:d2-D",
        "description": "Chose \\(\\frac{2}{x + 4}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Cancelling \\((x − 4)\\) instead of \\((x + 4)\\).",
        "remediation": "After turning the second fraction over, \\((x + 4)\\) is on the top and cancels with the bottom."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "tier": "T",
    "question": "Write \\(\\frac{1}{x − 2} − \\frac{1}{x + 2}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{2x}{x^{2} − 4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2x}{x^{2} − 4}\\), by adding the tops instead of subtracting: \\((x + 2) + (x − 2) = 2x\\). The question has a minus sign.",
        "misconceptionId": "G9-OPSWAP:d3-A"
      },
      {
        "text": "\\(\\frac{4}{x^{2} − 4}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{x − 2} − \\frac{1}{x + 2} = \\frac{(x + 2) − (x − 2)}{(x − 2)(x + 2)} = \\frac{4}{x^{2} − 4}\\)."
      },
      {
        "text": "\\(−\\frac{4}{x^{2} − 4}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{4}{x^{2} − 4}\\), by taking \\((x − 2)\\) away from \\((x + 2)\\) the wrong way round. The top is \\((x + 2) − (x − 2) = 4\\).",
        "misconceptionId": "G9-ROUND:d3-C"
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\), by subtracting the tops and the bottoms. Use the common denominator \\((x − 2)(x + 2) = x^{2} − 4\\).",
        "misconceptionId": "G9-FRACTION:d3-D"
      }
    ],
    "backward": "The difference of two squares (Ch2).",
    "forward": "In a later chapter you solve equations with fractions like these.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d3-A",
        "description": "Chose \\(\\frac{2x}{x^{2} − 4}\\)",
        "rootCause": "Wrong Operation Substituted — Adding the tops instead of subtracting: \\((x + 2) + (x − 2) = 2x\\).",
        "remediation": "The question has a minus sign."
      },
      {
        "misconceptionId": "G9-ROUND:d3-C",
        "description": "Chose \\(−\\frac{4}{x^{2} − 4}\\)",
        "rootCause": "Rounding or Significant Figures Error — Taking \\((x − 2)\\) away from \\((x + 2)\\) the wrong way round.",
        "remediation": "The top is \\((x + 2) − (x − 2) = 4\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:d3-D",
        "description": "Chose \\(0\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Subtracting the tops and the bottoms.",
        "remediation": "Use the common denominator \\((x − 2)(x + 2) = x^{2} − 4\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "tier": "T",
    "question": "For which value of \\(x\\) is \\(x^{2} − 10x + 13\\) smallest?",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} − 10x + 13 = (x − 5)^{2} − 12\\). The square is never negative and is \\(0\\) when \\(x = 5\\)."
      },
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\), which is the smallest value of the expression, not the value of \\(x\\) that gives it.",
        "misconceptionId": "G9-WRONGQ:d4-B"
      },
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\), which has the wrong sign. \\(x^{2} − 10x + 13 = (x − 5)^{2} − 12\\), and the square is \\(0\\) when \\(x = 5\\).",
        "misconceptionId": "G9-SIGN:d4-C"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\), which is the size of the coefficient of \\(x\\), \\(−10\\). Halve it and change the sign: the square is \\((x − 5)^{2}\\), so \\(x = 5\\).",
        "misconceptionId": "G9-WRONGQ:d4-D"
      }
    ],
    "backward": "Expanding a squared bracket (Ch2).",
    "forward": "In a later chapter you read this value as the turning point of a curve.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d4-B",
        "description": "Chose \\(−12\\)",
        "rootCause": "Wrong Value Reported — It is the smallest value of the expression, not the value of \\(x\\) that gives it.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-SIGN:d4-C",
        "description": "Chose \\(−5\\)",
        "rootCause": "Sign Error (Negative Numbers) — It has the wrong sign.",
        "remediation": "\\(x^{2} − 10x + 13 = (x − 5)^{2} − 12\\), and the square is \\(0\\) when \\(x = 5\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:d4-D",
        "description": "Chose \\(10\\)",
        "rootCause": "Wrong Value Reported — It is the size of the coefficient of \\(x\\), \\(−10\\).",
        "remediation": "Halve it and change the sign: the square is \\((x − 5)^{2}\\), so \\(x = 5\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "tier": "S",
    "question": "The volume of a pyramid is \\(V = \\frac{Ah}{3}\\), where \\(A\\) is the area of the base. Make \\(h\\) the subject.",
    "options": [
      {
        "text": "\\(h = 3\\)VA",
        "correct": false,
        "feedback": "Chose \\(h = 3\\)VA, multiplying by \\(A\\) instead of dividing. \\(A\\) multiplies \\(h\\), so divide by \\(A\\).",
        "misconceptionId": "G9-OPSWAP:d5-A"
      },
      {
        "text": "\\(h = \\frac{3V}{A}\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides by \\(3\\): \\(3V = Ah\\). Divide both sides by \\(A\\): \\(h = \\frac{3V}{A}\\)."
      },
      {
        "text": "\\(h = \\frac{A}{3V}\\)",
        "correct": false,
        "feedback": "Chose \\(h = \\frac{A}{3V}\\), which is upside down. From \\(3V = Ah\\), divide both sides by \\(A\\).",
        "misconceptionId": "G9-FRACTION:d5-C"
      },
      {
        "text": "\\(h = \\frac{V}{3A}\\)",
        "correct": false,
        "feedback": "Chose \\(h = \\frac{V}{3A}\\), dividing by \\(3\\) instead of multiplying. \\(h\\) is divided by \\(3\\), so multiply both sides by \\(3\\).",
        "misconceptionId": "G9-OPSWAP:d5-D"
      }
    ],
    "backward": "Rearranging formulae (earlier in this chapter).",
    "forward": "In a later chapter (Ch18) you rearrange volume formulae like this for cones and spheres.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d5-A",
        "description": "Chose \\(h = 3\\)VA",
        "rootCause": "Wrong Operation Substituted — Multiplying by \\(A\\) instead of dividing.",
        "remediation": "\\(A\\) multiplies \\(h\\), so divide by \\(A\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:d5-C",
        "description": "Chose \\(h = \\frac{A}{3V}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It is upside down.",
        "remediation": "From \\(3V = Ah\\), divide both sides by \\(A\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:d5-D",
        "description": "Chose \\(h = \\frac{V}{3A}\\)",
        "rootCause": "Wrong Operation Substituted — Dividing by \\(3\\) instead of multiplying.",
        "remediation": "\\(h\\) is divided by \\(3\\), so multiply both sides by \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "tier": "C",
    "question": "The surface area of a sphere is \\(A = 4\\pi r^{2}\\). Make \\(r\\) the subject (\\(r\\) is positive).",
    "options": [
      {
        "text": "\\(r = \\sqrt{\\frac{A}{4\\pi}}\\)",
        "correct": true,
        "feedback": "Correct. Divide both sides by \\(4\\pi\\): \\(r^{2} = \\frac{A}{4\\pi}\\). Take the positive square root: \\(r = \\sqrt{\\frac{A}{4\\pi}}\\)."
      },
      {
        "text": "\\(r = \\frac{\\sqrt{A}}{4\\pi}\\)",
        "correct": false,
        "feedback": "Chose \\(r = \\frac{\\sqrt{A}}{4\\pi}\\), taking the square root before dividing. Divide by \\(4\\pi\\) first, then take the square root of the whole fraction.",
        "misconceptionId": "G9-SURD:d6-B"
      },
      {
        "text": "\\(r = \\sqrt{4\\pi A}\\)",
        "correct": false,
        "feedback": "Chose \\(r = \\sqrt{4\\pi A}\\), multiplying by \\(4\\pi\\) instead of dividing. \\(4\\pi\\) multiplies \\(r^{2}\\), so divide both sides by \\(4\\pi\\).",
        "misconceptionId": "G9-OPSWAP:d6-C"
      },
      {
        "text": "\\(r = \\frac{A}{4\\pi}\\)",
        "correct": false,
        "feedback": "Chose \\(r = \\frac{A}{4\\pi}\\), which is \\(r^{2}\\). Take the square root as the last step.",
        "misconceptionId": "G9-SURD:d6-D"
      }
    ],
    "backward": "Square roots (Ch1).",
    "forward": "In a later chapter you rearrange formulae for areas and volumes like this.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:d6-B",
        "description": "Chose \\(r = \\frac{\\sqrt{A}}{4\\pi}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — Taking the square root before dividing.",
        "remediation": "Divide by \\(4\\pi\\) first, then take the square root of the whole fraction."
      },
      {
        "misconceptionId": "G9-OPSWAP:d6-C",
        "description": "Chose \\(r = \\sqrt{4\\pi A}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying by \\(4\\pi\\) instead of dividing.",
        "remediation": "\\(4\\pi\\) multiplies \\(r^{2}\\), so divide both sides by \\(4\\pi\\)."
      },
      {
        "misconceptionId": "G9-SURD:d6-D",
        "description": "Chose \\(r = \\frac{A}{4\\pi}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It is \\(r^{2}\\).",
        "remediation": "Take the square root as the last step."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "tier": "C",
    "question": "What is the common factor of the top and the bottom of \\(\\frac{x^{2} − 64}{x^{2} + 9x + 8}\\)?",
    "options": [
      {
        "text": "\\(x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(x + 1\\), taking the other factor of the bottom, \\((x + 1)\\). It does not divide the top, \\(x^{2} − 64\\).",
        "misconceptionId": "G9-FRACTION:d7-A"
      },
      {
        "text": "\\(x + 8\\)",
        "correct": true,
        "feedback": "Correct. The top factorises as \\(x^{2} − 64 = (x − 8)(x + 8)\\) and the bottom as \\(x^{2} + 9x + 8 = (x + 8)(x + 1)\\). The factor on both is \\((x + 8)\\)."
      },
      {
        "text": "\\(x\\)",
        "correct": false,
        "feedback": "Chose \\(x\\), taking out \\(x\\). The last term of the top has no \\(x\\), so \\(x\\) is not a factor of the top.",
        "misconceptionId": "G9-FACTORTHM:d7-C"
      },
      {
        "text": "\\(x − 8\\)",
        "correct": false,
        "feedback": "Chose \\(x − 8\\), taking the other factor of the top, \\((x − 8)\\). It does not divide the bottom, \\(x^{2} + 9x + 8\\).",
        "misconceptionId": "G9-FRACTION:d7-D"
      }
    ],
    "backward": "Finding factors of a top and a bottom (Ch2).",
    "forward": "In a later chapter you simplify fractions like this when you solve fractional equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d7-A",
        "description": "Chose \\(x + 1\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Taking the other factor of the bottom, \\((x + 1)\\).",
        "remediation": "It does not divide the top, \\(x^{2} − 64\\)."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d7-C",
        "description": "Chose \\(x\\)",
        "rootCause": "Factor Theorem Not Verified — Taking out \\(x\\).",
        "remediation": "The last term of the top has no \\(x\\), so \\(x\\) is not a factor of the top."
      },
      {
        "misconceptionId": "G9-FRACTION:d7-D",
        "description": "Chose \\(x − 8\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Taking the other factor of the top, \\((x − 8)\\).",
        "remediation": "It does not divide the bottom, \\(x^{2} + 9x + 8\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "tier": "H",
    "question": "Simplify fully \\((\\frac{x^{2} + 2x − 15}{x − 1}) ÷ (\\frac{x^{2} − 2x − 3}{x^{2} − 7x + 6})\\).",
    "options": [
      {
        "text": "\\(\\frac{(x + 5)(x − 3)(x − 1)(x − 6)}{(x − 1)(x − 3)(x + 1)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x + 5)(x − 3)(x − 1)(x − 6)}{(x − 1)(x − 3)(x + 1)}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified.",
        "misconceptionId": "G9-CANCEL:d8-A"
      },
      {
        "text": "\\(\\frac{(x + 5)(x + 6)}{x + 1}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x + 5)(x + 6)}{x + 1}\\), getting a sign wrong in the bracket \\((x − 6)\\). The second bottom factorises as \\((x − 1)(x − 6)\\).",
        "misconceptionId": "G9-SIGN:d8-B"
      },
      {
        "text": "\\(\\frac{(x − 6)(x + 5)}{x + 1}\\)",
        "correct": true,
        "feedback": "Correct. Factorise: \\(x^{2} + 2x − 15 = (x + 5)(x − 3)\\); \\(x^{2} − 2x − 3 = (x − 3)(x + 1)\\); \\(x^{2} − 7x + 6 = (x − 1)(x − 6)\\). Dividing means multiplying by the reciprocal of the second fraction, so the second fraction is turned upside down. Multiply across: \\(\\frac{(x + 5)(x − 3)(x − 1)(x − 6)}{(x − 1)(x − 3)(x + 1)}\\). Then cancel the common factors to get \\(\\frac{(x − 6)(x + 5)}{x + 1}\\)."
      },
      {
        "text": "\\(\\frac{(x + 1)(x + 5)(x − 3)^{2}}{(x − 6)(x − 1)^{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x + 1)(x + 5)(x − 3)^{2}}{(x − 6)(x − 1)^{2}}\\), multiplying without flipping the second fraction. Dividing by a fraction means multiplying by its reciprocal.",
        "misconceptionId": "G9-INEQUALITY:d8-D"
      }
    ],
    "backward": "Factorising quadratics (Ch2).",
    "forward": "In a later chapter you multiply and divide algebraic fractions while solving fractional equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-CANCEL:d8-A",
        "description": "Chose \\(\\frac{(x + 5)(x − 3)(x − 1)(x − 6)}{(x − 1)(x − 3)(x + 1)}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Multiplying correctly but not cancelling the factors that appear on both the top and the bottom.",
        "remediation": "The answer is not fully simplified."
      },
      {
        "misconceptionId": "G9-SIGN:d8-B",
        "description": "Chose \\(\\frac{(x + 5)(x + 6)}{x + 1}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting a sign wrong in the bracket \\((x − 6)\\).",
        "remediation": "The second bottom factorises as \\((x − 1)(x − 6)\\)."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d8-D",
        "description": "Chose \\(\\frac{(x + 1)(x + 5)(x − 3)^{2}}{(x − 6)(x − 1)^{2}}\\)",
        "rootCause": "Inequality Direction Reversed — Multiplying without flipping the second fraction.",
        "remediation": "Dividing by a fraction means multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "tier": "T",
    "question": "Simplify \\(\\frac{x}{x + 3} − \\frac{x − 7}{x + 3}\\).",
    "options": [
      {
        "text": "\\(\\frac{2x − 7}{x + 3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2x − 7}{x + 3}\\), by taking away only the \\(x\\). The minus sign applies to the whole top: \\(x − (x − 7) = x − x + 7 = 7\\).",
        "misconceptionId": "G9-PARTIAL:d9-A"
      },
      {
        "text": "\\(−\\frac{7}{x + 3}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{7}{x + 3}\\), by getting the sign of \\(7\\) wrong. − \\((x − 7) = −x + 7\\), so the top is +\\(7\\).",
        "misconceptionId": "G9-FRACTION:d9-B"
      },
      {
        "text": "\\(\\frac{7}{x + 3}\\)",
        "correct": true,
        "feedback": "Correct. The denominators match, so subtract the tops: \\(x − (x − 7) = x − x + 7 = 7\\). The answer is \\(\\frac{7}{x + 3}\\)."
      },
      {
        "text": "\\(\\frac{7}{2x + 6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{2x + 6}\\), by adding the bottoms as well. The denominators are already the same, so keep \\(x + 3\\).",
        "misconceptionId": "G9-FRACTION:d9-D"
      }
    ],
    "backward": "Subtracting a bracket, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you clear fractions like this when you solve equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d9-A",
        "description": "Chose \\(\\frac{2x − 7}{x + 3}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Taking away only the \\(x\\).",
        "remediation": "The minus sign applies to the whole top: \\(x − (x − 7) = x − x + 7 = 7\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:d9-B",
        "description": "Chose \\(−\\frac{7}{x + 3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Getting the sign of \\(7\\) wrong. − \\((x − 7) = −x + 7\\), so the top is +\\(7\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-FRACTION:d9-D",
        "description": "Chose \\(\\frac{7}{2x + 6}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Adding the bottoms as well.",
        "remediation": "The denominators are already the same, so keep \\(x + 3\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "tier": "C",
    "question": "Write \\(3x^{2} − 18x + 12\\) in the form \\(a(x + p)^{2} + q\\).",
    "options": [
      {
        "text": "\\(3(x − 3)^{2} − 15\\)",
        "correct": true,
        "feedback": "Correct. Take out \\(3\\): \\(3x^{2} − 18x + 12 = 3(x^{2} − 6x) + 12\\). Half of \\(−6\\) is \\(−3\\), so \\((x − 3)^{2}\\) gives \\(x^{2} − 6x + 9\\), an extra \\(9\\) inside the bracket, which is \\(27\\) once the \\(3\\) is multiplied in. So \\(3x^{2} − 18x + 12 = 3(x − 3)^{2} − 15\\)."
      },
      {
        "text": "\\(3(x − 9)^{2} − 69\\)",
        "correct": false,
        "feedback": "Chose \\(3(x − 9)^{2} − 69\\), halving \\(−18\\) to get \\(−9\\). The \\(3\\) in front of \\(x^{2}\\) must be taken out first: \\(3x^{2} − 18x = 3(x^{2} − 6x)\\), and half of \\(−6\\) is \\(−3\\). Expanding gives \\(3x^{2} − 54x + 174\\), not the original.",
        "misconceptionId": "G9-WRONGOP:d10-B"
      },
      {
        "text": "\\(3(x − 3)^{2} + 39\\)",
        "correct": false,
        "feedback": "Chose \\(3(x − 3)^{2} + 39\\), adding \\(27\\) instead of subtracting it. The square gives an extra \\(27\\), which must be taken away. Expanding gives \\(3x^{2} − 18x + 66\\), not the original.",
        "misconceptionId": "G9-OPSWAP:d10-C"
      },
      {
        "text": "\\(3(x − 3)^{2} + 3\\)",
        "correct": false,
        "feedback": "Chose \\(3(x − 3)^{2} + 3\\), subtracting \\(9\\) instead of \\(27\\). The bracket is multiplied by \\(3\\), so \\(3 × 9 = 27\\) must be taken away. Expanding gives \\(3x^{2} − 18x + 30\\), not the original.",
        "misconceptionId": "G9-WRONGOP:d10-D"
      }
    ],
    "backward": "Taking out a common factor (Ch2).",
    "forward": "In a later chapter you complete the square to solve quadratic equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d10-B",
        "description": "Chose \\(3(x − 9)^{2} − 69\\)",
        "rootCause": "Wrong Operation Substituted — Halving \\(−18\\) to get \\(−9\\).",
        "remediation": "The \\(3\\) in front of \\(x^{2}\\) must be taken out first: \\(3x^{2} − 18x = 3(x^{2} − 6x)\\), and half of \\(−6\\) is \\(−3\\). Expanding gives \\(3x^{2} − 54x + 174\\), not the original."
      },
      {
        "misconceptionId": "G9-OPSWAP:d10-C",
        "description": "Chose \\(3(x − 3)^{2} + 39\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(27\\) instead of subtracting it.",
        "remediation": "The square gives an extra \\(27\\), which must be taken away. Expanding gives \\(3x^{2} − 18x + 66\\), not the original."
      },
      {
        "misconceptionId": "G9-WRONGOP:d10-D",
        "description": "Chose \\(3(x − 3)^{2} + 3\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(9\\) instead of \\(27\\).",
        "remediation": "The bracket is multiplied by \\(3\\), so \\(3 × 9 = 27\\) must be taken away. Expanding gives \\(3x^{2} − 18x + 30\\), not the original."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "tier": "C",
    "question": "The mean of four numbers is \\(m\\). Three of the numbers are \\(x\\), \\(x + 5\\) and \\(x + 10\\), and the fourth is \\(2x\\). Make \\(x\\) the subject.",
    "options": [
      {
        "text": "\\(x = \\frac{4m − 15}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{4m − 15}{4}\\), counting the \\(x\\) terms as four. \\(x + x + x + 2x = 5x\\).",
        "misconceptionId": "G9-COUNT:d11-A"
      },
      {
        "text": "\\(x = \\frac{4m + 15}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{4m + 15}{5}\\), adding \\(15\\) instead of taking it away. \\(4m = 5x + 15\\), so \\(5x = 4m − 15\\).",
        "misconceptionId": "G9-OPSWAP:d11-B"
      },
      {
        "text": "\\(x = \\frac{m − 15}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{m − 15}{5}\\), using \\(m\\) as the total. The total of four numbers with mean \\(m\\) is \\(4m\\).",
        "misconceptionId": "G9-OTHER:d11-C"
      },
      {
        "text": "\\(x = \\frac{4m − 15}{5}\\)",
        "correct": true,
        "feedback": "Correct. The total is \\(4m = x + (x + 5) + (x + 10) + 2x = 5x + 15\\). So \\(5x = 4m − 15\\) and \\(x = \\frac{4m − 15}{5}\\)."
      }
    ],
    "backward": "The mean, from earlier years.",
    "forward": "In a later chapter you form and solve equations from averages like this.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:d11-A",
        "description": "Chose \\(x = \\frac{4m − 15}{4}\\)",
        "rootCause": "Counting Off-By-One — Counting the \\(x\\) terms as four.",
        "remediation": "\\(x + x + x + 2x = 5x\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:d11-B",
        "description": "Chose \\(x = \\frac{4m + 15}{5}\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(15\\) instead of taking it away.",
        "remediation": "\\(4m = 5x + 15\\), so \\(5x = 4m − 15\\)."
      },
      {
        "misconceptionId": "G9-OTHER:d11-C",
        "description": "Chose \\(x = \\frac{m − 15}{5}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Using \\(m\\) as the total.",
        "remediation": "The total of four numbers with mean \\(m\\) is \\(4m\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "tier": "S",
    "question": "Make \\(x\\) the subject of \\(y = (x − 5)^{2}\\), where \\(x − 5\\) is positive.",
    "options": [
      {
        "text": "\\(x = \\sqrt{y} − 25\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y} − 25\\), subtracting \\(25\\) instead of \\(5\\). After the square root, the bracket is just \\(x − 5\\), so \\(5\\) is moved.",
        "misconceptionId": "G9-WRONGOP:d12-A"
      },
      {
        "text": "\\(x = \\sqrt{y} + 5\\)",
        "correct": true,
        "feedback": "Correct. Take the square root of both sides, using the positive root where \\(x − 5\\) is positive: \\(\\sqrt{y} = x − 5\\). Then add \\(5\\): \\(x = \\sqrt{y} + 5\\)."
      },
      {
        "text": "\\(x = \\sqrt{y + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y + 5}\\), taking \\(5\\) away from \\(y\\) before the square root. The \\(5\\) is inside the bracket that is squared, so take the root first.",
        "misconceptionId": "G9-SURD:d12-C"
      },
      {
        "text": "\\(x = y − 25\\)",
        "correct": false,
        "feedback": "Chose \\(x = y − 25\\), subtracting instead of taking the square root. A square is undone by a square root.",
        "misconceptionId": "G9-OPSWAP:d12-D"
      }
    ],
    "backward": "Laws of indices and square roots (Ch1).",
    "forward": "In a later chapter you use the idea of undoing a power to find inverse functions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d12-A",
        "description": "Chose \\(x = \\sqrt{y} − 25\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(25\\) instead of \\(5\\).",
        "remediation": "After the square root, the bracket is just \\(x − 5\\), so \\(5\\) is moved."
      },
      {
        "misconceptionId": "G9-SURD:d12-C",
        "description": "Chose \\(x = \\sqrt{y + 5}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — Taking \\(5\\) away from \\(y\\) before the square root.",
        "remediation": "The \\(5\\) is inside the bracket that is squared, so take the root first."
      },
      {
        "misconceptionId": "G9-OPSWAP:d12-D",
        "description": "Chose \\(x = y − 25\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting instead of taking the square root.",
        "remediation": "A square is undone by a square root."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "tier": "C",
    "question": "Simplify fully \\(\\frac{5x^{2} − 20}{x^{2} + 6x + 8}\\).",
    "options": [
      {
        "text": "\\(\\frac{x + 4}{5(x − 2)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 4}{5(x − 2)}\\), writing the answer upside down. The top of the answer is what is left of the numerator, not of the denominator.",
        "misconceptionId": "G9-FRACTION:d13-A"
      },
      {
        "text": "\\(\\frac{5(x − 2)}{x + 4}\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(5x^{2} − 20 = 5(x − 2)(x + 2)\\). The bottom factorises: \\(x^{2} + 6x + 8 = (x + 2)(x + 4)\\). The common factor \\((x + 2)\\) cancels from the top and the bottom, leaving \\(\\frac{5(x − 2)}{x + 4}\\)."
      },
      {
        "text": "\\(\\frac{x − 2}{x + 4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 2}{x + 4}\\), forgetting the common factor \\(5\\). The top is \\(5x^{2} − 20 = 5(x^{2} − 4)\\), so the \\(5\\) stays on the top.",
        "misconceptionId": "G9-FACTORISE:d13-C"
      },
      {
        "text": "\\(\\frac{5(x − 2)(x + 2)}{(x + 2)(x + 4)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5(x − 2)(x + 2)}{(x + 2)(x + 4)}\\), factorising correctly but not cancelling the common factor \\((x + 2)\\). The fraction is not fully simplified.",
        "misconceptionId": "G9-FACTORISE:d13-D"
      }
    ],
    "backward": "A common factor and the difference of two squares (Ch2).",
    "forward": "In a later chapter you simplify fractions like this when you solve fractional equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d13-A",
        "description": "Chose \\(\\frac{x + 4}{5(x − 2)}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Writing the answer upside down.",
        "remediation": "The top of the answer is what is left of the numerator, not of the denominator."
      },
      {
        "misconceptionId": "G9-FACTORISE:d13-C",
        "description": "Chose \\(\\frac{x − 2}{x + 4}\\)",
        "rootCause": "Factorisation Not Finished — Forgetting the common factor \\(5\\).",
        "remediation": "The top is \\(5x^{2} − 20 = 5(x^{2} − 4)\\), so the \\(5\\) stays on the top."
      },
      {
        "misconceptionId": "G9-FACTORISE:d13-D",
        "description": "Chose \\(\\frac{5(x − 2)(x + 2)}{(x + 2)(x + 4)}\\)",
        "rootCause": "Factorisation Not Finished — Factorising correctly but not cancelling the common factor \\((x + 2)\\).",
        "remediation": "The fraction is not fully simplified."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "tier": "H",
    "question": "Simplify fully \\((\\frac{2x^{2} − 9x + 4}{x^{2} − 4}) × (\\frac{x^{2} + 3x − 10}{x − 4})\\).",
    "options": [
      {
        "text": "\\(\\frac{(x + 5)(2x − 1)}{x + 2}\\)",
        "correct": true,
        "feedback": "Correct. Factorise: \\(2x^{2} − 9x + 4 = (2x − 1)(x − 4)\\); \\(x^{2} − 4 = (x − 2)(x + 2)\\); \\(x^{2} + 3x − 10 = (x − 2)(x + 5)\\). Multiply across: \\(\\frac{(2x − 1)(x − 4)(x − 2)(x + 5)}{(x − 2)(x + 2)(x − 4)}\\). Then cancel the common factors to get \\(\\frac{(x + 5)(2x − 1)}{x + 2}\\)."
      },
      {
        "text": "\\(\\frac{2x − 1}{x + 2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2x − 1}{x + 2}\\), losing the bracket \\((x + 5)\\). Only \\((x − 4)\\) and \\((x − 2)\\) cancel; \\((x + 5)\\) is still on the top.",
        "misconceptionId": "G9-CANCEL:d14-B"
      },
      {
        "text": "\\(\\frac{(x − 5)(2x − 1)}{x + 2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 5)(2x − 1)}{x + 2}\\), getting a sign wrong in the bracket \\((x + 5)\\). The second top factorises as \\((x − 2)(x + 5)\\).",
        "misconceptionId": "G9-SIGN:d14-C"
      },
      {
        "text": "\\(\\frac{(2x − 1)(x − 4)(x − 2)(x + 5)}{(x − 2)(x + 2)(x − 4)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(2x − 1)(x − 4)(x − 2)(x + 5)}{(x − 2)(x + 2)(x − 4)}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified.",
        "misconceptionId": "G9-CANCEL:d14-D"
      }
    ],
    "backward": "Factorising a quadratic with a number in front of \\(x^{2}\\) (Ch2).",
    "forward": "In a later chapter you multiply and divide algebraic fractions while solving fractional equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-CANCEL:d14-B",
        "description": "Chose \\(\\frac{2x − 1}{x + 2}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Losing the bracket \\((x + 5)\\).",
        "remediation": "Only \\((x − 4)\\) and \\((x − 2)\\) cancel; \\((x + 5)\\) is still on the top."
      },
      {
        "misconceptionId": "G9-SIGN:d14-C",
        "description": "Chose \\(\\frac{(x − 5)(2x − 1)}{x + 2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting a sign wrong in the bracket \\((x + 5)\\).",
        "remediation": "The second top factorises as \\((x − 2)(x + 5)\\)."
      },
      {
        "misconceptionId": "G9-CANCEL:d14-D",
        "description": "Chose \\(\\frac{(2x − 1)(x − 4)(x − 2)(x + 5)}{(x − 2)(x + 2)(x − 4)}\\)",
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
    "tier": "H",
    "question": "Write \\(\\frac{4}{x^{2} + 8x + 15} + \\frac{5}{x^{2} + 2x − 3}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{9}{(x − 1)(x + 3)(x + 5)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{(x − 1)(x + 3)(x + 5)}\\), using the common denominator but not multiplying the tops by the factors that were missing. Each top must be multiplied by the same thing as its bottom.",
        "misconceptionId": "G9-FRACTION:d15-A"
      },
      {
        "text": "\\(\\frac{9x − 29}{(x − 1)(x + 3)(x + 5)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9x − 29}{(x − 1)(x + 3)(x + 5)}\\), multiplying the second top by \\((x − 5)\\) instead of \\((x + 5)\\). The factor missing from its bottom is \\((x + 5)\\), with the sign it has in the other bottom.",
        "misconceptionId": "G9-FRACTION:d15-B"
      },
      {
        "text": "\\(\\frac{9x + 21}{(x − 1)(x + 3)(x + 5)}\\)",
        "correct": true,
        "feedback": "Correct. The common denominator is \\((x − 1)(x + 3)(x + 5)\\). Rewrite both fractions over it: the first top is multiplied by \\((x − 1)\\) and the second top is multiplied by \\((x + 5)\\). Then add the tops: \\(\\frac{9x + 21}{(x − 1)(x + 3)(x + 5)}\\)."
      },
      {
        "text": "\\(\\frac{9x^{2} + 48x + 63}{(x^{2} + 8x + 15)(x^{2} + 2x − 3)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9x^{2} + 48x + 63}{(x^{2} + 8x + 15)(x^{2} + 2x − 3)}\\), using the product of the bottoms as the common denominator. This gives a fraction equal to the answer, but a smaller common denominator, \\((x − 1)(x + 3)(x + 5)\\), exists, so the answer is not fully simplified.",
        "misconceptionId": "G9-FRACTION:d15-D"
      }
    ],
    "backward": "Factorising quadratics (Ch2).",
    "forward": "In a later chapter you combine fractions like this to solve fractional equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d15-A",
        "description": "Chose \\(\\frac{9}{(x − 1)(x + 3)(x + 5)}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Using the common denominator but not multiplying the tops by the factors that were missing.",
        "remediation": "Each top must be multiplied by the same thing as its bottom."
      },
      {
        "misconceptionId": "G9-FRACTION:d15-B",
        "description": "Chose \\(\\frac{9x − 29}{(x − 1)(x + 3)(x + 5)}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Multiplying the second top by \\((x − 5)\\) instead of \\((x + 5)\\).",
        "remediation": "The factor missing from its bottom is \\((x + 5)\\), with the sign it has in the other bottom."
      },
      {
        "misconceptionId": "G9-FRACTION:d15-D",
        "description": "Chose \\(\\frac{9x^{2} + 48x + 63}{(x^{2} + 8x + 15)(x^{2} + 2x − 3)}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Using the product of the bottoms as the common denominator.",
        "remediation": "This gives a fraction equal to the answer, but a smaller common denominator, \\((x − 1)(x + 3)(x + 5)\\), exists, so the answer is not fully simplified."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "tier": "C",
    "question": "Write \\(x^{2} − 5x − 3\\) in the form \\((x + p)^{2} + q\\).",
    "options": [
      {
        "text": "\\((x + \\frac{5}{2})^{2} − \\frac{37}{4}\\)",
        "correct": false,
        "feedback": "Chose \\((x + \\frac{5}{2})^{2} − \\frac{37}{4}\\), getting the sign of the number in the bracket wrong. The bracket is \\((x − \\frac{5}{2})\\). Expanding gives \\(x^{2} + 5x − 3\\), not the original.",
        "misconceptionId": "G9-SIGN:d16-A"
      },
      {
        "text": "\\((x − \\frac{5}{2})^{2} − 3\\)",
        "correct": false,
        "feedback": "Chose \\((x − \\frac{5}{2})^{2} − 3\\), forgetting to subtract \\(\\frac{25}{4}\\). The square \\((x − \\frac{5}{2})^{2}\\) contains an extra \\(\\frac{25}{4}\\), which must be taken away. Expanding gives \\(x^{2} − 5x + \\frac{13}{4}\\), not the original.",
        "misconceptionId": "G9-INCOMPLETE:d16-B"
      },
      {
        "text": "\\((x − 5)^{2} − 28\\)",
        "correct": false,
        "feedback": "Chose \\((x − 5)^{2} − 28\\), using \\(−5\\) in the bracket instead of half of it. The number in the bracket is half the number in front of \\(x\\), which is \\(−\\frac{5}{2}\\). Expanding gives \\(x^{2} − 10x − 3\\), not the original.",
        "misconceptionId": "G9-QUADRATIC:d16-C"
      },
      {
        "text": "\\((x − \\frac{5}{2})^{2} − \\frac{37}{4}\\)",
        "correct": true,
        "feedback": "Correct. Half of \\(−5\\) is \\(−\\frac{5}{2}\\), so write \\((x − \\frac{5}{2})^{2}\\). This equals \\(x^{2} − 5x + \\frac{25}{4}\\), which has an extra \\(\\frac{25}{4}\\). Take it away: \\(x^{2} − 5x − 3 = (x − \\frac{5}{2})^{2} − \\frac{37}{4}\\)."
      }
    ],
    "backward": "Squaring a bracket (Ch2).",
    "forward": "In a later chapter you use completing the square to solve quadratics that do not factorise.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d16-A",
        "description": "Chose \\((x + \\frac{5}{2})^{2} − \\frac{37}{4}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign of the number in the bracket wrong.",
        "remediation": "The bracket is \\((x − \\frac{5}{2})\\). Expanding gives \\(x^{2} + 5x − 3\\), not the original."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d16-B",
        "description": "Chose \\((x − \\frac{5}{2})^{2} − 3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to subtract \\(\\frac{25}{4}\\).",
        "remediation": "The square \\((x − \\frac{5}{2})^{2}\\) contains an extra \\(\\frac{25}{4}\\), which must be taken away. Expanding gives \\(x^{2} − 5x + \\frac{13}{4}\\), not the original."
      },
      {
        "misconceptionId": "G9-QUADRATIC:d16-C",
        "description": "Chose \\((x − 5)^{2} − 28\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — Using \\(−5\\) in the bracket instead of half of it.",
        "remediation": "The number in the bracket is half the number in front of \\(x\\), which is \\(−\\frac{5}{2}\\). Expanding gives \\(x^{2} − 10x − 3\\), not the original."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "tier": "S",
    "question": "An object starts at speed \\(u\\) and speeds up steadily with acceleration \\(a\\). After time \\(t\\) its speed is \\(v = u + at\\). Make \\(a\\) the subject.",
    "options": [
      {
        "text": "\\(a = v − \\frac{u}{t}\\)",
        "correct": false,
        "feedback": "Chose \\(a = v − \\frac{u}{t}\\), dividing only \\(u\\) by \\(t\\). The whole of \\(v − u\\) must be divided by \\(t\\).",
        "misconceptionId": "G9-PARTIAL:d17-A"
      },
      {
        "text": "\\(a = \\frac{v − u}{t}\\)",
        "correct": true,
        "feedback": "Correct. Subtract \\(u\\) from both sides: \\(v − u = at\\). Divide both sides by \\(t\\): \\(a = \\frac{v − u}{t}\\)."
      },
      {
        "text": "\\(a = v − u − t\\)",
        "correct": false,
        "feedback": "Chose \\(a = v − u − t\\), subtracting \\(t\\) instead of dividing by \\(t\\). The \\(t\\) is multiplying \\(a\\), so both sides must be divided by \\(t\\).",
        "misconceptionId": "G9-OPSWAP:d17-C"
      },
      {
        "text": "\\(a = t(v − u)\\)",
        "correct": false,
        "feedback": "Chose \\(a = t(v − u)\\), multiplying by \\(t\\) instead of dividing. The \\(t\\) multiplies \\(a\\), so it is undone by dividing by \\(t\\).",
        "misconceptionId": "G9-OPSWAP:d17-D"
      }
    ],
    "backward": "Expressions and formulae, from Stage 9 (S9-Ch2) (substituting into formulae).",
    "forward": "In a later chapter you use rearranged formulae to find acceleration from measurements.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d17-A",
        "description": "Chose \\(a = v − \\frac{u}{t}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Dividing only \\(u\\) by \\(t\\).",
        "remediation": "The whole of \\(v − u\\) must be divided by \\(t\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:d17-C",
        "description": "Chose \\(a = v − u − t\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(t\\) instead of dividing by \\(t\\).",
        "remediation": "The \\(t\\) is multiplying \\(a\\), so both sides must be divided by \\(t\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:d17-D",
        "description": "Chose \\(a = t(v − u)\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying by \\(t\\) instead of dividing.",
        "remediation": "The \\(t\\) multiplies \\(a\\), so it is undone by dividing by \\(t\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "tier": "H",
    "question": "Make \\(x\\) the subject of \\(y = \\frac{x + 1}{x − 5}\\).",
    "options": [
      {
        "text": "\\(x = \\frac{5y + 1}{y − 1}\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides by \\((x − 5)\\): \\(y(x − 5) = x + 1\\). Multiply out: \\(xy − 5y = x + 1\\). Get the \\(x\\) terms on one side: \\(xy − x = 5y + 1\\). Factorise: \\(x(y − 1) = 5y + 1\\). Divide: \\(x = \\frac{5y + 1}{y − 1}\\)."
      },
      {
        "text": "\\(x = \\frac{6}{y − 1}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{6}{y − 1}\\), forgetting to multiply \\(5\\) by \\(y\\). Multiplying out \\(y(x − 5)\\) gives \\(xy − 5y\\).",
        "misconceptionId": "G9-INCOMPLETE:d18-B"
      },
      {
        "text": "\\(x = \\frac{−5y + 1}{y − 1}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{−5y + 1}{y − 1}\\), getting the sign of the \\(y\\) term wrong. From \\(xy − 5y = x + 1\\), moving \\(−5y\\) across changes its sign.",
        "misconceptionId": "G9-SIGN:d18-C"
      },
      {
        "text": "\\(x = \\frac{5y + 1}{y + 1}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{5y + 1}{y + 1}\\), getting the sign wrong in the bracket. Collecting \\(x\\) terms gives \\(xy − x = x(y − 1)\\), not \\(x(y + 1)\\).",
        "misconceptionId": "G9-SIGN:d18-D"
      }
    ],
    "backward": "Collecting the subject on one side and factorising (Ch2).",
    "forward": "In a later chapter you find inverse functions that are fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d18-B",
        "description": "Chose \\(x = \\frac{6}{y − 1}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to multiply \\(5\\) by \\(y\\).",
        "remediation": "Multiplying out \\(y(x − 5)\\) gives \\(xy − 5y\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d18-C",
        "description": "Chose \\(x = \\frac{−5y + 1}{y − 1}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign of the \\(y\\) term wrong.",
        "remediation": "From \\(xy − 5y = x + 1\\), moving \\(−5y\\) across changes its sign."
      },
      {
        "misconceptionId": "G9-SIGN:d18-D",
        "description": "Chose \\(x = \\frac{5y + 1}{y + 1}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong in the bracket.",
        "remediation": "Collecting \\(x\\) terms gives \\(xy − x = x(y − 1)\\), not \\(x(y + 1)\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "tier": "H",
    "question": "Simplify \\(\\frac{x^{2} − 6x + 8}{4 − 2x}\\).",
    "options": [
      {
        "text": "\\(\\frac{(x − 2)(x − 4)}{4 − 2x}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 2)(x − 4)}{4 − 2x}\\), factorising the top but not cancelling. The factor \\((x − 2)\\) is on the top, and \\(4 − 2x\\) is its opposite times \\(2\\), so they cancel with a minus sign. The fraction is not fully simplified.",
        "misconceptionId": "G9-FACTORISE:d19-A"
      },
      {
        "text": "\\(\\frac{x − 4}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 4}{2}\\), ignoring the sign. The bottom is \\(4 − 2x\\), which is \\(−2\\) times \\((x − 2)\\), so cancelling leaves a minus sign.",
        "misconceptionId": "G9-SIGN:d19-B"
      },
      {
        "text": "\\(−\\frac{x + 4}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{x + 4}{2}\\), getting the sign wrong in the bracket that is left. The top factorises as \\((x − 2)(x − 4)\\), so \\((x − 4)\\) is left.",
        "misconceptionId": "G9-SIGN:d19-C"
      },
      {
        "text": "\\(−\\frac{x − 4}{2}\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(x^{2} − 6x + 8 = (x − 2)(x − 4)\\). The bottom is a negative multiple of \\((x − 2)\\): \\(4 − 2x = −2(x − 2)\\). Cancel \\((x − 2)\\), which leaves a minus sign: the answer is \\(−\\frac{x − 4}{2}\\)."
      }
    ],
    "backward": "Taking out a negative common factor (Ch2).",
    "forward": "In a later chapter you simplify fractions like this when you solve fractional equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORISE:d19-A",
        "description": "Chose \\(\\frac{(x − 2)(x − 4)}{4 − 2x}\\)",
        "rootCause": "Factorisation Not Finished — Factorising the top but not cancelling.",
        "remediation": "The factor \\((x − 2)\\) is on the top, and \\(4 − 2x\\) is its opposite times \\(2\\), so they cancel with a minus sign. The fraction is not fully simplified."
      },
      {
        "misconceptionId": "G9-SIGN:d19-B",
        "description": "Chose \\(\\frac{x − 4}{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ignoring the sign.",
        "remediation": "The bottom is \\(4 − 2x\\), which is \\(−2\\) times \\((x − 2)\\), so cancelling leaves a minus sign."
      },
      {
        "misconceptionId": "G9-SIGN:d19-C",
        "description": "Chose \\(−\\frac{x + 4}{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong in the bracket that is left.",
        "remediation": "The top factorises as \\((x − 2)(x − 4)\\), so \\((x − 4)\\) is left."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "tier": "H",
    "question": "Three positive quantities are linked by \\(\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}\\). Make \\(v\\) the subject.",
    "options": [
      {
        "text": "\\(v = \\frac{fu}{f − u}\\)",
        "correct": false,
        "feedback": "Chose \\(v = \\frac{fu}{f − u}\\), getting the order of the subtraction wrong. \\(\\frac{1}{f} − \\frac{1}{u} = \\frac{u − f}{fu}\\), not \\(\\frac{f − u}{fu}\\).",
        "misconceptionId": "G9-OTHER:d20-A"
      },
      {
        "text": "\\(v = \\frac{u − f}{fu}\\)",
        "correct": false,
        "feedback": "Chose \\(v = \\frac{u − f}{fu}\\), stopping at \\(\\frac{1}{v}\\). The working gives \\(\\frac{1}{v} = \\frac{u − f}{fu}\\), so \\(v\\) is the reciprocal of this.",
        "misconceptionId": "G9-INCOMPLETE:d20-B"
      },
      {
        "text": "\\(v = f − u\\)",
        "correct": false,
        "feedback": "Chose \\(v = f − u\\), turning each term upside down separately. From \\(\\frac{1}{v} = \\frac{1}{f} − \\frac{1}{u}\\) you cannot turn each term over on its own: first write the right side as one fraction, then turn it over.",
        "misconceptionId": "G9-PARTIAL:d20-C"
      },
      {
        "text": "\\(v = \\frac{fu}{u − f}\\)",
        "correct": true,
        "feedback": "Correct. Subtract \\(\\frac{1}{u}\\) from both sides: \\(\\frac{1}{v} = \\frac{1}{f} − \\frac{1}{u}\\). Write the right side over a common denominator: \\(\\frac{1}{v} = \\frac{u − f}{fu}\\). Turn both sides over: \\(v = \\frac{fu}{u − f}\\)."
      }
    ],
    "backward": "Fractions, from Stage 9 (S9-Ch8) (adding fractions) and solving equations, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter (Ch6) you solve equations with fractions, such as \\(\\frac{1}{x} + \\frac{1}{x + 2} = \\frac{1}{2}\\), in the same way.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d20-A",
        "description": "Chose \\(v = \\frac{fu}{f − u}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Getting the order of the subtraction wrong.",
        "remediation": "\\(\\frac{1}{f} − \\frac{1}{u} = \\frac{u − f}{fu}\\), not \\(\\frac{f − u}{fu}\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d20-B",
        "description": "Chose \\(v = \\frac{u − f}{fu}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopping at \\(\\frac{1}{v}\\).",
        "remediation": "The working gives \\(\\frac{1}{v} = \\frac{u − f}{fu}\\), so \\(v\\) is the reciprocal of this."
      },
      {
        "misconceptionId": "G9-PARTIAL:d20-C",
        "description": "Chose \\(v = f − u\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Turning each term upside down separately.",
        "remediation": "From \\(\\frac{1}{v} = \\frac{1}{f} − \\frac{1}{u}\\) you cannot turn each term over on its own: first write the right side as one fraction, then turn it over."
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
    "question": "Work out \\(\\frac{x^{2} − 49}{x − 7}\\) when \\(x = 103\\). Simplify first.",
    "options": [
      {
        "text": "\\(110\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{x^{2} − 49}{x − 7} = \\frac{(x − 7)(x + 7)}{x − 7} = x + 7\\). When \\(x = 103\\) this is \\(110\\)."
      },
      {
        "text": "\\(10\\,560\\)",
        "correct": false,
        "feedback": "Chose \\(10\\,560\\), which is only the top, \\(x^{2} − 49\\). It still has to be divided by \\(x − 7\\).",
        "misconceptionId": "G9-PARTIAL:r1-B"
      },
      {
        "text": "\\(10\\,602\\)",
        "correct": false,
        "feedback": "Chose \\(10\\,602\\), by cancelling only the numbers, \\(49\\) with \\(7\\), and keeping \\(x^{2}\\). That gives \\(103^{2} − 7 = 10\\,602\\). Factorise first: \\(x^{2} − 49 = (x − 7)(x + 7)\\).",
        "misconceptionId": "G9-CANCEL:r1-C"
      },
      {
        "text": "\\(96\\)",
        "correct": false,
        "feedback": "Chose \\(96\\), which is \\(x − 7\\). The bottom cancels with one factor of the top, \\((x − 7)(x + 7)\\), leaving \\(x + 7\\).",
        "misconceptionId": "G9-CANCEL:r1-D"
      }
    ],
    "backward": "The difference of two squares (Ch2).",
    "forward": "In a later chapter you simplify before substituting to evaluate functions quickly.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:r1-B",
        "description": "Chose \\(10\\,560\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It is only the top, \\(x^{2} − 49\\).",
        "remediation": "It still has to be divided by \\(x − 7\\)."
      },
      {
        "misconceptionId": "G9-CANCEL:r1-C",
        "description": "Chose \\(10\\,602\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Cancelling only the numbers, \\(49\\) with \\(7\\), and keeping \\(x^{2}\\).",
        "remediation": "That gives \\(103^{2} − 7 = 10\\,602\\). Factorise first: \\(x^{2} − 49 = (x − 7)(x + 7)\\)."
      },
      {
        "misconceptionId": "G9-CANCEL:r1-D",
        "description": "Chose \\(96\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — It is \\(x − 7\\).",
        "remediation": "The bottom cancels with one factor of the top, \\((x − 7)(x + 7)\\), leaving \\(x + 7\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Simplifying algebraic fractions",
    "question": "Simplify \\(\\frac{x^{2} + 3x − 28}{8 − 2x}\\).",
    "options": [
      {
        "text": "\\(\\frac{(x − 4)(x + 7)}{8 − 2x}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 4)(x + 7)}{8 − 2x}\\), factorising the top but not cancelling. The factor \\((x − 4)\\) is on the top, and \\(8 − 2x\\) is its opposite times \\(2\\), so they cancel with a minus sign. The fraction is not fully simplified.",
        "misconceptionId": "G9-FACTORISE:r2-A"
      },
      {
        "text": "\\(−\\frac{x − 7}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{x − 7}{2}\\), getting the sign wrong in the bracket that is left. The top factorises as \\((x − 4)(x + 7)\\), so \\((x + 7)\\) is left.",
        "misconceptionId": "G9-SIGN:r2-B"
      },
      {
        "text": "\\(−\\frac{x + 7}{2}\\)",
        "correct": true,
        "feedback": "Correct. The top factorises: \\(x^{2} + 3x − 28 = (x − 4)(x + 7)\\). The bottom is a negative multiple of \\((x − 4)\\): \\(8 − 2x = −2(x − 4)\\). Cancel \\((x − 4)\\), which leaves a minus sign: the answer is \\(−\\frac{x + 7}{2}\\)."
      },
      {
        "text": "\\(\\frac{x + 7}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 7}{2}\\), ignoring the sign. The bottom is \\(8 − 2x\\), which is \\(−2\\) times \\((x − 4)\\), so cancelling leaves a minus sign.",
        "misconceptionId": "G9-SIGN:r2-D"
      }
    ],
    "backward": "Taking out a negative common factor (Ch2).",
    "forward": "In a later chapter you simplify fractions like this when you solve fractional equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORISE:r2-A",
        "description": "Chose \\(\\frac{(x − 4)(x + 7)}{8 − 2x}\\)",
        "rootCause": "Factorisation Not Finished — Factorising the top but not cancelling.",
        "remediation": "The factor \\((x − 4)\\) is on the top, and \\(8 − 2x\\) is its opposite times \\(2\\), so they cancel with a minus sign. The fraction is not fully simplified."
      },
      {
        "misconceptionId": "G9-SIGN:r2-B",
        "description": "Chose \\(−\\frac{x − 7}{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong in the bracket that is left.",
        "remediation": "The top factorises as \\((x − 4)(x + 7)\\), so \\((x + 7)\\) is left."
      },
      {
        "misconceptionId": "G9-SIGN:r2-D",
        "description": "Chose \\(\\frac{x + 7}{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ignoring the sign.",
        "remediation": "The bottom is \\(8 − 2x\\), which is \\(−2\\) times \\((x − 4)\\), so cancelling leaves a minus sign."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "Simplify fully \\((\\frac{x^{2} + 7x + 6}{x − 3}) ÷ (\\frac{x^{2} + 2x − 24}{x^{2} − 9x + 18})\\).",
    "options": [
      {
        "text": "\\(\\frac{(x − 6)(x + 1)}{x − 4}\\)",
        "correct": true,
        "feedback": "Correct. Factorise: \\(x^{2} + 7x + 6 = (x + 1)(x + 6)\\); \\(x^{2} + 2x − 24 = (x + 6)(x − 4)\\); \\(x^{2} − 9x + 18 = (x − 3)(x − 6)\\). Dividing means multiplying by the reciprocal of the second fraction, so the second fraction is turned upside down. Multiply across: \\(\\frac{(x + 1)(x + 6)(x − 3)(x − 6)}{(x − 3)(x + 6)(x − 4)}\\). Then cancel the common factors to get \\(\\frac{(x − 6)(x + 1)}{x − 4}\\)."
      },
      {
        "text": "\\(\\frac{(x + 1)(x + 6)(x − 3)(x − 6)}{(x − 3)(x + 6)(x − 4)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x + 1)(x + 6)(x − 3)(x − 6)}{(x − 3)(x + 6)(x − 4)}\\), multiplying correctly but not cancelling the factors that appear on both the top and the bottom. The answer is not fully simplified.",
        "misconceptionId": "G9-CANCEL:r3-B"
      },
      {
        "text": "\\(\\frac{x + 1}{x − 4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x + 1}{x − 4}\\), losing the bracket \\((x − 6)\\). When the second fraction is flipped, \\((x − 6)\\) moves to the top of the answer.",
        "misconceptionId": "G9-INEQUALITY:r3-C"
      },
      {
        "text": "\\(\\frac{(x − 4)(x + 1)(x + 6)^{2}}{(x − 6)(x − 3)^{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{(x − 4)(x + 1)(x + 6)^{2}}{(x − 6)(x − 3)^{2}}\\), multiplying without flipping the second fraction. Dividing by a fraction means multiplying by its reciprocal.",
        "misconceptionId": "G9-INEQUALITY:r3-D"
      }
    ],
    "backward": "Factorising quadratics (Ch2).",
    "forward": "In a later chapter you multiply and divide algebraic fractions while solving fractional equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-CANCEL:r3-B",
        "description": "Chose \\(\\frac{(x + 1)(x + 6)(x − 3)(x − 6)}{(x − 3)(x + 6)(x − 4)}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Multiplying correctly but not cancelling the factors that appear on both the top and the bottom.",
        "remediation": "The answer is not fully simplified."
      },
      {
        "misconceptionId": "G9-INEQUALITY:r3-C",
        "description": "Chose \\(\\frac{x + 1}{x − 4}\\)",
        "rootCause": "Inequality Direction Reversed — Losing the bracket \\((x − 6)\\).",
        "remediation": "When the second fraction is flipped, \\((x − 6)\\) moves to the top of the answer."
      },
      {
        "misconceptionId": "G9-INEQUALITY:r3-D",
        "description": "Chose \\(\\frac{(x − 4)(x + 1)(x + 6)^{2}}{(x − 6)(x − 3)^{2}}\\)",
        "rootCause": "Inequality Direction Reversed — Multiplying without flipping the second fraction.",
        "remediation": "Dividing by a fraction means multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Multiplying and dividing algebraic fractions",
    "question": "Simplify \\((\\frac{4x}{x^{2} − 36}) ÷ (\\frac{2x}{x + 6})\\).",
    "options": [
      {
        "text": "\\(\\frac{x − 6}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{x − 6}{2}\\), by turning the first fraction upside down instead of the second. Only the second fraction is turned over.",
        "misconceptionId": "G9-FRACTION:r4-A"
      },
      {
        "text": "\\(\\frac{2}{x + 6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{x + 6}\\), by cancelling \\((x − 6)\\) instead of \\((x + 6)\\). After turning the second fraction over, \\((x + 6)\\) is on the top and cancels with the bottom.",
        "misconceptionId": "G9-CANCEL:r4-B"
      },
      {
        "text": "\\(\\frac{8x^{2}}{(x^{2} − 36)(x + 6)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8x^{2}}{(x^{2} − 36)(x + 6)}\\), by multiplying without turning the second fraction over. To divide, multiply by the reciprocal.",
        "misconceptionId": "G9-INCOMPLETE:r4-C"
      },
      {
        "text": "\\(\\frac{2}{x − 6}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{4x}{(x − 6)(x + 6)} × \\frac{x + 6}{2x}\\): \\(2x\\) and \\((x + 6)\\) cancel, leaving \\(\\frac{2}{x − 6}\\)."
      }
    ],
    "backward": "Factorising (Ch2).",
    "forward": "In a later chapter you divide algebraic fractions while solving equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:r4-A",
        "description": "Chose \\(\\frac{x − 6}{2}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Turning the first fraction upside down instead of the second.",
        "remediation": "Only the second fraction is turned over."
      },
      {
        "misconceptionId": "G9-CANCEL:r4-B",
        "description": "Chose \\(\\frac{2}{x + 6}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Cancelling \\((x − 6)\\) instead of \\((x + 6)\\).",
        "remediation": "After turning the second fraction over, \\((x + 6)\\) is on the top and cancels with the bottom."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r4-C",
        "description": "Chose \\(\\frac{8x^{2}}{(x^{2} − 36)(x + 6)}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplying without turning the second fraction over.",
        "remediation": "To divide, multiply by the reciprocal."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "Write \\(\\frac{3}{x^{2} + 2x − 3} + \\frac{5}{x^{2} − 3x − 18}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{3x − 13}{(x − 6)(x − 1)(x + 3)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3x − 13}{(x − 6)(x − 1)(x + 3)}\\), multiplying the first top by \\((x − 6)\\) but not the second top by what its bottom needed. Both tops must be scaled.",
        "misconceptionId": "G9-PARTIAL:r5-A"
      },
      {
        "text": "\\(\\frac{8x − 23}{(x − 6)(x − 1)(x + 3)}\\)",
        "correct": true,
        "feedback": "Correct. The common denominator is \\((x − 6)(x − 1)(x + 3)\\). Rewrite both fractions over it: the first top is multiplied by \\((x − 6)\\) and the second top is multiplied by \\((x − 1)\\). Then add the tops: \\(\\frac{8x − 23}{(x − 6)(x − 1)(x + 3)}\\)."
      },
      {
        "text": "\\(\\frac{8}{2x^{2} − x − 21}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{2x^{2} − x − 21}\\), combining the tops and combining the bottoms. Fractions with different bottoms cannot be combined like this: they need a common denominator first.",
        "misconceptionId": "G9-FRACTION:r5-C"
      },
      {
        "text": "\\(\\frac{8}{(x − 6)(x − 1)(x + 3)}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{(x − 6)(x − 1)(x + 3)}\\), using the common denominator but not multiplying the tops by the factors that were missing. Each top must be multiplied by the same thing as its bottom.",
        "misconceptionId": "G9-FRACTION:r5-D"
      }
    ],
    "backward": "Factorising quadratics (Ch2).",
    "forward": "In a later chapter you combine fractions like this to solve fractional equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:r5-A",
        "description": "Chose \\(\\frac{3x − 13}{(x − 6)(x − 1)(x + 3)}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Multiplying the first top by \\((x − 6)\\) but not the second top by what its bottom needed.",
        "remediation": "Both tops must be scaled."
      },
      {
        "misconceptionId": "G9-FRACTION:r5-C",
        "description": "Chose \\(\\frac{8}{2x^{2} − x − 21}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Combining the tops and combining the bottoms.",
        "remediation": "Fractions with different bottoms cannot be combined like this: they need a common denominator first."
      },
      {
        "misconceptionId": "G9-FRACTION:r5-D",
        "description": "Chose \\(\\frac{8}{(x − 6)(x − 1)(x + 3)}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Using the common denominator but not multiplying the tops by the factors that were missing.",
        "remediation": "Each top must be multiplied by the same thing as its bottom."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Adding and subtracting algebraic fractions",
    "question": "Simplify \\(\\frac{x}{x + 5} − \\frac{x − 2}{x + 5}\\).",
    "options": [
      {
        "text": "\\(\\frac{2}{x + 5}\\)",
        "correct": true,
        "feedback": "Correct. The denominators match, so subtract the tops: \\(x − (x − 2) = x − x + 2 = 2\\). The answer is \\(\\frac{2}{x + 5}\\)."
      },
      {
        "text": "\\(\\frac{2x − 2}{x + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2x − 2}{x + 5}\\), by taking away only the \\(x\\). The minus sign applies to the whole top: \\(x − (x − 2) = x − x + 2 = 2\\).",
        "misconceptionId": "G9-PARTIAL:r6-B"
      },
      {
        "text": "\\(−\\frac{2}{x + 5}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{2}{x + 5}\\), by getting the sign of \\(2\\) wrong. − \\((x − 2) = −x + 2\\), so the top is +\\(2\\).",
        "misconceptionId": "G9-FRACTION:r6-C"
      },
      {
        "text": "\\(\\frac{2}{2x + 10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{2x + 10}\\), by adding the bottoms as well. The denominators are already the same, so keep \\(x + 5\\).",
        "misconceptionId": "G9-FRACTION:r6-D"
      }
    ],
    "backward": "Subtracting a bracket, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter you clear fractions like this when you solve equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:r6-B",
        "description": "Chose \\(\\frac{2x − 2}{x + 5}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Taking away only the \\(x\\).",
        "remediation": "The minus sign applies to the whole top: \\(x − (x − 2) = x − x + 2 = 2\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:r6-C",
        "description": "Chose \\(−\\frac{2}{x + 5}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Getting the sign of \\(2\\) wrong. − \\((x − 2) = −x + 2\\), so the top is +\\(2\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-FRACTION:r6-D",
        "description": "Chose \\(\\frac{2}{2x + 10}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Adding the bottoms as well.",
        "remediation": "The denominators are already the same, so keep \\(x + 5\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Completing the square",
    "question": "Write \\(x^{2} + 9x + 1\\) in the form \\((x + p)^{2} + q\\).",
    "options": [
      {
        "text": "\\((x + 4)^{2} − 15\\)",
        "correct": false,
        "feedback": "Chose \\((x + 4)^{2} − 15\\), rounding half of \\(9\\) to \\(4\\). Half of \\(9\\) is \\(\\frac{9}{2}\\), a fraction, and the bracket must use it exactly. Expanding gives \\(x^{2} + 8x + 1\\), not the original.",
        "misconceptionId": "G9-ROUND:r7-A"
      },
      {
        "text": "\\((x − \\frac{9}{2})^{2} − \\frac{77}{4}\\)",
        "correct": false,
        "feedback": "Chose \\((x − \\frac{9}{2})^{2} − \\frac{77}{4}\\), getting the sign of the number in the bracket wrong. The bracket is \\((x + \\frac{9}{2})\\). Expanding gives \\(x^{2} − 9x + 1\\), not the original.",
        "misconceptionId": "G9-SIGN:r7-B"
      },
      {
        "text": "\\((x + \\frac{9}{2})^{2} − \\frac{77}{4}\\)",
        "correct": true,
        "feedback": "Correct. Half of \\(9\\) is \\(\\frac{9}{2}\\), so write \\((x + \\frac{9}{2})^{2}\\). This equals \\(x^{2} + 9x + \\frac{81}{4}\\), which has an extra \\(\\frac{81}{4}\\). Take it away: \\(x^{2} + 9x + 1 = (x + \\frac{9}{2})^{2} − \\frac{77}{4}\\)."
      },
      {
        "text": "\\((x + \\frac{9}{2})^{2} + 1\\)",
        "correct": false,
        "feedback": "Chose \\((x + \\frac{9}{2})^{2} + 1\\), forgetting to subtract \\(\\frac{81}{4}\\). The square \\((x + \\frac{9}{2})^{2}\\) contains an extra \\(\\frac{81}{4}\\), which must be taken away. Expanding gives \\(x^{2} + 9x + \\frac{85}{4}\\), not the original.",
        "misconceptionId": "G9-INCOMPLETE:r7-D"
      }
    ],
    "backward": "Squaring a bracket (Ch2).",
    "forward": "In a later chapter you use completing the square to solve quadratics that do not factorise.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:r7-A",
        "description": "Chose \\((x + 4)^{2} − 15\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounding half of \\(9\\) to \\(4\\).",
        "remediation": "Half of \\(9\\) is \\(\\frac{9}{2}\\), a fraction, and the bracket must use it exactly. Expanding gives \\(x^{2} + 8x + 1\\), not the original."
      },
      {
        "misconceptionId": "G9-SIGN:r7-B",
        "description": "Chose \\((x − \\frac{9}{2})^{2} − \\frac{77}{4}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign of the number in the bracket wrong.",
        "remediation": "The bracket is \\((x + \\frac{9}{2})\\). Expanding gives \\(x^{2} − 9x + 1\\), not the original."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r7-D",
        "description": "Chose \\((x + \\frac{9}{2})^{2} + 1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to subtract \\(\\frac{81}{4}\\).",
        "remediation": "The square \\((x + \\frac{9}{2})^{2}\\) contains an extra \\(\\frac{81}{4}\\), which must be taken away. Expanding gives \\(x^{2} + 9x + \\frac{85}{4}\\), not the original."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Changing the subject I",
    "question": "The mean of four numbers is \\(m\\). Three of the numbers are \\(x\\), \\(x + 1\\) and \\(x + 2\\), and the fourth is \\(2x\\). Make \\(x\\) the subject.",
    "options": [
      {
        "text": "\\(x = \\frac{4m − 3}{5}\\)",
        "correct": true,
        "feedback": "Correct. The total is \\(4m = x + (x + 1) + (x + 2) + 2x = 5x + 3\\). So \\(5x = 4m − 3\\) and \\(x = \\frac{4m − 3}{5}\\)."
      },
      {
        "text": "\\(x = \\frac{4m − 3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{4m − 3}{4}\\), counting the \\(x\\) terms as four. \\(x + x + x + 2x = 5x\\).",
        "misconceptionId": "G9-COUNT:r8-B"
      },
      {
        "text": "\\(x = \\frac{m − 3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{m − 3}{5}\\), using \\(m\\) as the total. The total of four numbers with mean \\(m\\) is \\(4m\\).",
        "misconceptionId": "G9-OTHER:r8-C"
      },
      {
        "text": "\\(x = \\frac{4m + 3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{4m + 3}{5}\\), adding \\(3\\) instead of taking it away. \\(4m = 5x + 3\\), so \\(5x = 4m − 3\\).",
        "misconceptionId": "G9-OPSWAP:r8-D"
      }
    ],
    "backward": "The mean, from earlier years.",
    "forward": "In a later chapter you form and solve equations from averages like this.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:r8-B",
        "description": "Chose \\(x = \\frac{4m − 3}{4}\\)",
        "rootCause": "Counting Off-By-One — Counting the \\(x\\) terms as four.",
        "remediation": "\\(x + x + x + 2x = 5x\\)."
      },
      {
        "misconceptionId": "G9-OTHER:r8-C",
        "description": "Chose \\(x = \\frac{m − 3}{5}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Using \\(m\\) as the total.",
        "remediation": "The total of four numbers with mean \\(m\\) is \\(4m\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:r8-D",
        "description": "Chose \\(x = \\frac{4m + 3}{5}\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(3\\) instead of taking it away.",
        "remediation": "\\(4m = 5x + 3\\), so \\(5x = 4m − 3\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "question": "Make \\(x\\) the subject of \\(y = \\frac{x + 4}{x − 5}\\).",
    "options": [
      {
        "text": "\\(x = \\frac{−5y − 4}{y − 1}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{−5y − 4}{y − 1}\\), getting the sign wrong when moving the terms across. The \\(x\\) terms go to one side and the others to the other side, with signs changed.",
        "misconceptionId": "G9-SIGN:r9-A"
      },
      {
        "text": "\\(x = \\frac{−5y + 4}{y − 1}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{−5y + 4}{y − 1}\\), getting the sign of the \\(y\\) term wrong. From \\(xy − 5y = x + 4\\), moving \\(−5y\\) across changes its sign.",
        "misconceptionId": "G9-SIGN:r9-B"
      },
      {
        "text": "\\(x = \\frac{5y + 4}{y + 1}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{5y + 4}{y + 1}\\), getting the sign wrong in the bracket. Collecting \\(x\\) terms gives \\(xy − x = x(y − 1)\\), not \\(x(y + 1)\\).",
        "misconceptionId": "G9-SIGN:r9-C"
      },
      {
        "text": "\\(x = \\frac{5y + 4}{y − 1}\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides by \\((x − 5)\\): \\(y(x − 5) = x + 4\\). Multiply out: \\(xy − 5y = x + 4\\). Get the \\(x\\) terms on one side: \\(xy − x = 5y + 4\\). Factorise: \\(x(y − 1) = 5y + 4\\). Divide: \\(x = \\frac{5y + 4}{y − 1}\\)."
      }
    ],
    "backward": "Collecting the subject on one side and factorising (Ch2).",
    "forward": "In a later chapter you find inverse functions that are fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r9-A",
        "description": "Chose \\(x = \\frac{−5y − 4}{y − 1}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong when moving the terms across.",
        "remediation": "The \\(x\\) terms go to one side and the others to the other side, with signs changed."
      },
      {
        "misconceptionId": "G9-SIGN:r9-B",
        "description": "Chose \\(x = \\frac{−5y + 4}{y − 1}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign of the \\(y\\) term wrong.",
        "remediation": "From \\(xy − 5y = x + 4\\), moving \\(−5y\\) across changes its sign."
      },
      {
        "misconceptionId": "G9-SIGN:r9-C",
        "description": "Chose \\(x = \\frac{5y + 4}{y + 1}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong in the bracket.",
        "remediation": "Collecting \\(x\\) terms gives \\(xy − x = x(y − 1)\\), not \\(x(y + 1)\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Changing the subject II",
    "question": "Make \\(x\\) the subject of \\(y = (x − 6)^{2}\\), where \\(x − 6\\) is positive.",
    "options": [
      {
        "text": "\\(x = \\sqrt{y} − 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y} − 6\\), getting the sign wrong. To undo − \\(6\\), do the opposite: add \\(6\\).",
        "misconceptionId": "G9-SIGN:r10-A"
      },
      {
        "text": "\\(x = y − 36\\)",
        "correct": false,
        "feedback": "Chose \\(x = y − 36\\), subtracting instead of taking the square root. A square is undone by a square root.",
        "misconceptionId": "G9-OPSWAP:r10-B"
      },
      {
        "text": "\\(x = \\sqrt{y} + 6\\)",
        "correct": true,
        "feedback": "Correct. Take the square root of both sides, using the positive root where \\(x − 6\\) is positive: \\(\\sqrt{y} = x − 6\\). Then add \\(6\\): \\(x = \\sqrt{y} + 6\\)."
      },
      {
        "text": "\\(x = \\sqrt{y + 6}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{y + 6}\\), taking \\(6\\) away from \\(y\\) before the square root. The \\(6\\) is inside the bracket that is squared, so take the root first.",
        "misconceptionId": "G9-SURD:r10-D"
      }
    ],
    "backward": "Laws of indices and square roots (Ch1).",
    "forward": "In a later chapter you use the idea of undoing a power to find inverse functions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r10-A",
        "description": "Chose \\(x = \\sqrt{y} − 6\\)",
        "rootCause": "Sign Error (Negative Numbers) — Getting the sign wrong.",
        "remediation": "To undo − \\(6\\), do the opposite: add \\(6\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:r10-B",
        "description": "Chose \\(x = y − 36\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting instead of taking the square root.",
        "remediation": "A square is undone by a square root."
      },
      {
        "misconceptionId": "G9-SURD:r10-D",
        "description": "Chose \\(x = \\sqrt{y + 6}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — Taking \\(6\\) away from \\(y\\) before the square root.",
        "remediation": "The \\(6\\) is inside the bracket that is squared, so take the root first."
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
  title: "Algebraic Fractions and Rearranging Formulae — Speed & Strategy",
  subtitle: "Grade 9 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 40-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every algebraic fractions and rearranging formulae cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The diagnostic is timed: you have 40 minutes for its 20 questions: about a minute for each quick question and about two minutes for each two-step question, which leaves time for the six challenge questions, so strategy matters. The re-check questions after it are not timed. Move quickly on the one-step questions. Slow down on traps, which look easy but hide a common pitfall: a fraction you should simplify before you substitute, a minus sign in front of a bracket on top of a fraction, a subtraction done the wrong way round, the value of x mixed up with the smallest value. If a challenge question is eating your time, mark it, move on, and come back. A wrong answer here shows which pitfalls still catch you, so it is useful information.</p><p>You will meet all six topics, mixed together. The clock starts when you continue.</p>",
  timedSeconds: 2400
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
