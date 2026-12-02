// Real Numbers, Indices and Surds — Grade 9, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch01-real-numbers-indices-surds-level-4.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch1RealNumbersIndicesSurdsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-1-real-numbers-indices-surds";
const CHAPTER_NAME = "Real Numbers, Indices and Surds";
const LEVEL = 4;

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
    "tier": "C",
    "question": "Which list shows these fractions in order, smallest first: \\(\\frac{1}{5}\\), \\(\\frac{7}{10}\\), \\(\\frac{1}{8}\\)?",
    "options": [
      {
        "text": "\\(\\frac{1}{5}\\), \\(\\frac{1}{8}\\), \\(\\frac{7}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{5}\\), \\(\\frac{1}{8}\\), \\(\\frac{7}{10}\\), ordering the fractions by their bottom numbers \\(5\\), \\(8\\), \\(10\\). A bigger bottom does not make a bigger fraction: compare using a common denominator.",
        "misconceptionId": "G9-FRACTION:w1-A"
      },
      {
        "text": "\\(\\frac{7}{10}\\), \\(\\frac{1}{8}\\), \\(\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Put the fractions in order of their bottoms (biggest bottom first), giving \\(\\frac{7}{10}\\), \\(\\frac{1}{8}\\), \\(\\frac{1}{5}\\). A bigger bottom does not make a bigger fraction: compare using a common denominator.",
        "misconceptionId": "G9-FRACTION:w1-B"
      },
      {
        "text": "\\(\\frac{1}{8}\\), \\(\\frac{1}{5}\\), \\(\\frac{7}{10}\\)",
        "correct": true,
        "feedback": "Correct. Over a common denominator \\(40\\): \\(\\frac{1}{5} = \\frac{8}{40}\\), \\(\\frac{7}{10} = \\frac{28}{40}\\), \\(\\frac{1}{8} = \\frac{5}{40}\\). Smallest first: \\(\\frac{1}{8}\\), \\(\\frac{1}{5}\\), \\(\\frac{7}{10}\\)."
      },
      {
        "text": "\\(\\frac{7}{10}\\), \\(\\frac{1}{5}\\), \\(\\frac{1}{8}\\)",
        "correct": false,
        "feedback": "Put the fractions in order from largest to smallest, giving \\(\\frac{7}{10}\\), \\(\\frac{1}{5}\\), \\(\\frac{1}{8}\\). The question asks for smallest first.",
        "misconceptionId": "G9-WRONGQ:w1-D"
      }
    ],
    "retryHint": "Write every fraction with the same bottom number, or change each to a decimal, then compare.",
    "backward": "Comparing fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter ordering values by size is how solutions of inequalities are compared.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:w1-A",
        "description": "Chose \\(\\frac{1}{5}\\), \\(\\frac{1}{8}\\), \\(\\frac{7}{10}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Ordering the fractions by their bottom numbers \\(5\\), \\(8\\), \\(10\\).",
        "remediation": "A bigger bottom does not make a bigger fraction: compare using a common denominator."
      },
      {
        "misconceptionId": "G9-FRACTION:w1-B",
        "description": "Chose \\(\\frac{7}{10}\\), \\(\\frac{1}{8}\\), \\(\\frac{1}{5}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Put the fractions in order of their bottoms (biggest bottom first), giving \\(\\frac{7}{10}\\), \\(\\frac{1}{8}\\), \\(\\frac{1}{5}\\).",
        "remediation": "A bigger bottom does not make a bigger fraction: compare using a common denominator."
      },
      {
        "misconceptionId": "G9-WRONGQ:w1-D",
        "description": "Chose \\(\\frac{7}{10}\\), \\(\\frac{1}{5}\\), \\(\\frac{1}{8}\\)",
        "rootCause": "Wrong Value Reported — Put the fractions in order from largest to smallest, giving \\(\\frac{7}{10}\\), \\(\\frac{1}{5}\\), \\(\\frac{1}{8}\\).",
        "remediation": "The question asks for smallest first."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "tier": "C",
    "question": "What is the value of \\(10^{−2}\\)?",
    "options": [
      {
        "text": "\\(\\frac{1}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{20}\\), taking \\(\\frac{1}{10 × 2}\\). The negative power gives \\(1\\) over \\(10^{2} = 100\\), not over \\(10 × 2\\).",
        "misconceptionId": "G9-INDEX:w2-A"
      },
      {
        "text": "\\(\\frac{1}{100}\\)",
        "correct": true,
        "feedback": "Correct. \\(10^{−2} = \\frac{1}{10^{2}} = \\frac{1}{100}\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\), reading \\(10^{−2}\\) as \\(10 − 2\\). The small raised number is a power, not something to subtract.",
        "misconceptionId": "G9-INDEX:w2-C"
      },
      {
        "text": "\\(−\\frac{1}{100}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{1}{100}\\), taking the reciprocal but keeping a minus sign. The negative sign in the power only means \"reciprocal\"; the answer stays positive.",
        "misconceptionId": "G9-FRACTION:w2-D"
      }
    ],
    "retryHint": "A negative power means take the reciprocal. What is the reciprocal of \\(a^{n}\\)?",
    "backward": "Negative powers as reciprocals, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter negative indices write very small numbers in standard form.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w2-A",
        "description": "Chose \\(\\frac{1}{20}\\)",
        "rootCause": "Exponent Rule Confused — Taking \\(\\frac{1}{10 × 2}\\).",
        "remediation": "The negative power gives \\(1\\) over \\(10^{2} = 100\\), not over \\(10 × 2\\)."
      },
      {
        "misconceptionId": "G9-INDEX:w2-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Exponent Rule Confused — Reading \\(10^{−2}\\) as \\(10 − 2\\).",
        "remediation": "The small raised number is a power, not something to subtract."
      },
      {
        "misconceptionId": "G9-FRACTION:w2-D",
        "description": "Chose \\(−\\frac{1}{100}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Taking the reciprocal but keeping a minus sign.",
        "remediation": "The negative sign in the power only means \"reciprocal\"; the answer stays positive."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "tier": "H",
    "question": "Giving the answer as a fraction in its simplest form, find the difference \\(0.4444\\ldots − 0.2222\\ldots\\).",
    "options": [
      {
        "text": "\\(\\frac{2}{9}\\)",
        "correct": true,
        "feedback": "Correct. \\(0.4444\\ldots = \\frac{4}{9}\\) and \\(0.2222\\ldots = \\frac{2}{9}\\), so the difference is \\(\\frac{4}{9} − \\frac{2}{9} = \\frac{2}{9}\\)."
      },
      {
        "text": "\\(\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Subtracted the decimals as if they stopped after one digit: \\(0.4 − 0.2 = 0.2\\), which is \\(\\frac{1}{5}\\). Both decimals recur, so they are really \\(\\frac{4}{9}\\) and \\(\\frac{2}{9}\\).",
        "misconceptionId": "G9-OTHER:w3-B"
      },
      {
        "text": "\\(\\frac{2}{99}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{99}\\), using \\(99\\) in the bottom. A single repeating digit gives a bottom of \\(9\\), not \\(99\\).",
        "misconceptionId": "G9-FRACTION:w3-C"
      },
      {
        "text": "\\(\\frac{1}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{9}\\) by subtracting the tops and adding the bottoms, \\(\\frac{2}{18}\\). For fractions with the same bottom, the bottom stays \\(9\\).",
        "misconceptionId": "G9-FRACTION:w3-D"
      }
    ],
    "retryHint": "Change each recurring decimal to a fraction first, then add or subtract the fractions.",
    "backward": "Recurring decimals written as fractions over \\(9\\), from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter converting before adding is how mixed exact forms are combined.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w3-B",
        "description": "Chose \\(\\frac{1}{5}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Subtracted the decimals as if they stopped after one digit: \\(0.4 − 0.2 = 0.2\\), which is \\(\\frac{1}{5}\\).",
        "remediation": "Both decimals recur, so they are really \\(\\frac{4}{9}\\) and \\(\\frac{2}{9}\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:w3-C",
        "description": "Chose \\(\\frac{2}{99}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Using \\(99\\) in the bottom.",
        "remediation": "A single repeating digit gives a bottom of \\(9\\), not \\(99\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:w3-D",
        "description": "Chose \\(\\frac{1}{9}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Subtracting the tops and adding the bottoms, \\(\\frac{2}{18}\\).",
        "remediation": "For fractions with the same bottom, the bottom stays \\(9\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Surds",
    "tier": "C",
    "question": "Simplify \\(\\sqrt{3} × \\sqrt{7}\\).",
    "options": [
      {
        "text": "\\(\\sqrt{3} + \\sqrt{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{3} + \\sqrt{7}\\), adding the two roots. The sign is multiply, and the product of two roots is one root: \\(\\sqrt{3 × 7}\\).",
        "misconceptionId": "G9-WRONGOP:w4-A"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\), multiplying \\(3 × 7\\) and forgetting the root. The product of the roots is the root of the product: \\(\\sqrt{21}\\).",
        "misconceptionId": "G9-INCOMPLETE:w4-B"
      },
      {
        "text": "\\(\\sqrt{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{10}\\), adding the numbers under the roots. When you multiply roots you multiply the numbers: \\(3 × 7 = 21\\).",
        "misconceptionId": "G9-SURD:w4-C"
      },
      {
        "text": "\\(\\sqrt{21}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{3} × \\sqrt{7} = \\sqrt{3 × 7} = \\sqrt{21}\\)."
      }
    ],
    "retryHint": "The product of two roots is the root of the product. Then simplify.",
    "backward": "Square numbers and their square roots, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter multiplying surds produces exact areas and lengths.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w4-A",
        "description": "Chose \\(\\sqrt{3} + \\sqrt{7}\\)",
        "rootCause": "Wrong Operation Substituted — Adding the two roots.",
        "remediation": "The sign is multiply, and the product of two roots is one root: \\(\\sqrt{3 × 7}\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w4-B",
        "description": "Chose \\(21\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplying \\(3 × 7\\) and forgetting the root.",
        "remediation": "The product of the roots is the root of the product: \\(\\sqrt{21}\\)."
      },
      {
        "misconceptionId": "G9-SURD:w4-C",
        "description": "Chose \\(\\sqrt{10}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — Adding the numbers under the roots.",
        "remediation": "When you multiply roots you multiply the numbers: \\(3 × 7 = 21\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "tier": "C",
    "question": "Exactly one of these decimals is irrational. Which one?",
    "options": [
      {
        "text": "\\(0.083333\\ldots\\) (the \\(3\\) repeats)",
        "correct": false,
        "feedback": "Chose \\(0.083333\\ldots\\) (the \\(3\\) repeats). This is rational: the digit \\(3\\) repeats for ever, so the decimal recurs and is equal to \\(\\frac{1}{12}\\).",
        "misconceptionId": "G9-NUMSET:w5-A"
      },
      {
        "text": "\\(0.2020020002\\ldots\\) (the \\(0s\\) between the \\(2s\\) keep growing)",
        "correct": true,
        "feedback": "Correct. In \\(0.2020020002\\ldots\\), the number of \\(0s\\) between the \\(2s\\) grows every time, so no block of digits ever repeats. A decimal that never ends and never repeats is irrational."
      },
      {
        "text": "\\(0.142857142857\\ldots\\) (the block \\(142\\,857\\) repeats)",
        "correct": false,
        "feedback": "Chose \\(0.142857142857\\ldots\\) (the block \\(142\\,857\\) repeats). This is rational: the block \\(142\\,857\\) repeats for ever, so it is a recurring decimal, equal to \\(\\frac{1}{7}\\).",
        "misconceptionId": "G9-NUMSET:w5-C"
      },
      {
        "text": "\\(0.4545\\ldots\\) (the block \\(45\\) repeats)",
        "correct": false,
        "feedback": "Chose \\(0.4545\\ldots\\) (the block \\(45\\) repeats). This is rational: the block \\(45\\) repeats for ever, so the decimal recurs and is equal to \\(\\frac{5}{11}\\).",
        "misconceptionId": "G9-NUMSET:w5-D"
      }
    ],
    "retryHint": "A decimal that stops or repeats a block can be written as a fraction. Which decimal never does either?",
    "backward": "Terminating and recurring decimals, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter you decide whether a decimal answer is exact or rounded.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:w5-A",
        "description": "Chose \\(0.083333\\ldots\\) (the \\(3\\) repeats)",
        "rootCause": "Number Set Classification Confused — This is rational: the digit \\(3\\) repeats for ever, so the decimal recurs and is equal to \\(\\frac{1}{12}\\).",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-NUMSET:w5-C",
        "description": "Chose \\(0.142857142857\\ldots\\) (the block \\(142\\,857\\) repeats)",
        "rootCause": "Number Set Classification Confused — This is rational: the block \\(142\\,857\\) repeats for ever, so it is a recurring decimal, equal to \\(\\frac{1}{7}\\).",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-NUMSET:w5-D",
        "description": "Chose \\(0.4545\\ldots\\) (the block \\(45\\) repeats)",
        "rootCause": "Number Set Classification Confused — This is rational: the block \\(45\\) repeats for ever, so the decimal recurs and is equal to \\(\\frac{5}{11}\\).",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "tier": "C",
    "question": "\\(2\\sqrt{7}\\) lies between which two consecutive whole numbers?",
    "options": [
      {
        "text": "\\(25\\) and \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(25\\) and \\(36\\), which are the squares around \\(28\\). The question asks about the root, so give \\(5\\) and \\(6\\).",
        "misconceptionId": "G9-WRONGQ:w6-A"
      },
      {
        "text": "\\(5\\) and \\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\sqrt{7} = \\sqrt{4 × 7} = \\sqrt{28}\\), and \\(25 &lt; 28 &lt; 36\\), so it lies between \\(5\\) and \\(6\\)."
      },
      {
        "text": "\\(6\\) and \\(7\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(7\\), one interval too high. \\(6^{2} = 36\\) is bigger than \\(28\\).",
        "misconceptionId": "G9-COMPARE:w6-C"
      },
      {
        "text": "\\(4\\) and \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) and \\(5\\), multiplying \\(2\\) by the whole number below \\(\\sqrt{7}\\). \\(\\sqrt{7}\\) is more than \\(2\\), so \\(2\\sqrt{7}\\) is further along than that.",
        "misconceptionId": "G9-NUMSET:w6-D"
      }
    ],
    "retryHint": "Write \\(2\\sqrt{7}\\) as one root, \\(\\sqrt{2^{2} × 7}\\), then find the squares either side.",
    "backward": "Estimating a square root, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you estimate lengths with surds in right-angled triangles.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w6-A",
        "description": "Chose \\(25\\) and \\(36\\)",
        "rootCause": "Wrong Value Reported — They are the squares around \\(28\\).",
        "remediation": "The question asks about the root, so give \\(5\\) and \\(6\\)."
      },
      {
        "misconceptionId": "G9-COMPARE:w6-C",
        "description": "Chose \\(6\\) and \\(7\\)",
        "rootCause": "Values Not Actually Compared — One interval too high.",
        "remediation": "\\(6^{2} = 36\\) is bigger than \\(28\\)."
      },
      {
        "misconceptionId": "G9-NUMSET:w6-D",
        "description": "Chose \\(4\\) and \\(5\\)",
        "rootCause": "Number Set Classification Confused — Multiplying \\(2\\) by the whole number below \\(\\sqrt{7}\\).",
        "remediation": "\\(\\sqrt{7}\\) is more than \\(2\\), so \\(2\\sqrt{7}\\) is further along than that."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "tier": "S",
    "question": "Write \\(\\frac{20}{32}\\) in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{5}{32}\\)",
        "correct": false,
        "feedback": "Divided only the top by \\(4\\), giving \\(\\frac{5}{32}\\). A fraction stays equal only if the top and the bottom are divided by the same number.",
        "misconceptionId": "G9-PARTIAL:w7-A"
      },
      {
        "text": "\\(\\frac{20}{8}\\)",
        "correct": false,
        "feedback": "Divided only the bottom by \\(4\\), giving \\(\\frac{20}{8}\\). A fraction stays equal only if the top and the bottom are divided by the same number.",
        "misconceptionId": "G9-PARTIAL:w7-B"
      },
      {
        "text": "\\(\\frac{8}{5}\\)",
        "correct": false,
        "feedback": "Turned the fraction upside down, giving \\(\\frac{8}{5}\\). Simplifying keeps the value, so the top stays on top.",
        "misconceptionId": "G9-FRACTION:w7-C"
      },
      {
        "text": "\\(\\frac{5}{8}\\)",
        "correct": true,
        "feedback": "Correct. The top and bottom share the factor \\(4\\): \\(20÷4 = 5\\) and \\(32÷4 = 8\\), so the fraction is \\(\\frac{5}{8}\\)."
      }
    ],
    "retryHint": "Find the biggest number that divides both the top and the bottom, then divide both by it.",
    "backward": "Equivalent fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter fractions in simplest form keep probabilities and ratios tidy.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:w7-A",
        "description": "Chose \\(\\frac{5}{32}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Divided only the top by \\(4\\), giving \\(\\frac{5}{32}\\).",
        "remediation": "A fraction stays equal only if the top and the bottom are divided by the same number."
      },
      {
        "misconceptionId": "G9-PARTIAL:w7-B",
        "description": "Chose \\(\\frac{20}{8}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Divided only the bottom by \\(4\\), giving \\(\\frac{20}{8}\\).",
        "remediation": "A fraction stays equal only if the top and the bottom are divided by the same number."
      },
      {
        "misconceptionId": "G9-FRACTION:w7-C",
        "description": "Chose \\(\\frac{8}{5}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Turned the fraction upside down, giving \\(\\frac{8}{5}\\).",
        "remediation": "Simplifying keeps the value, so the top stays on top."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "tier": "C",
    "question": "Write \\(16^{5} ÷ 2^{15}\\) as a single power of \\(2\\).",
    "options": [
      {
        "text": "\\(2^{10}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{10}\\), subtracting the powers \\(15 − 5 = 10\\) without changing \\(16\\) to a power of \\(2\\). \\(16 = 2^{4}\\), so \\(16^{5} = 2^{20}\\).",
        "misconceptionId": "G9-INDEX:w8-A"
      },
      {
        "text": "\\(2^{20}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{20}\\), writing \\(16^{5}\\) as a power of \\(2\\) and then leaving out the division by \\(2^{15}\\). Divide by subtracting \\(15\\).",
        "misconceptionId": "G9-INDEX:w8-B"
      },
      {
        "text": "\\(2^{35}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{35}\\), adding the powers. When you divide, you subtract: \\(20 − 15 = 5\\).",
        "misconceptionId": "G9-INDEX:w8-C"
      },
      {
        "text": "\\(2^{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(16^{5} = 2^{4×5} = 2^{20}\\). Then \\(2^{20} ÷ 2^{15} = 2^{5}\\)."
      }
    ],
    "retryHint": "Write \\(16\\) as \\(2^{4}\\) first, then subtract the powers.",
    "backward": "Writing a number as a power of a smaller base, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter matching bases is the way into exponential equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w8-A",
        "description": "Chose \\(2^{10}\\)",
        "rootCause": "Exponent Rule Confused — Subtracting the powers \\(15 − 5 = 10\\) without changing \\(16\\) to a power of \\(2\\).",
        "remediation": "\\(16 = 2^{4}\\), so \\(16^{5} = 2^{20}\\)."
      },
      {
        "misconceptionId": "G9-INDEX:w8-B",
        "description": "Chose \\(2^{20}\\)",
        "rootCause": "Exponent Rule Confused — Writing \\(16^{5}\\) as a power of \\(2\\) and then leaving out the division by \\(2^{15}\\).",
        "remediation": "Divide by subtracting \\(15\\)."
      },
      {
        "misconceptionId": "G9-INDEX:w8-C",
        "description": "Chose \\(2^{35}\\)",
        "rootCause": "Exponent Rule Confused — Adding the powers.",
        "remediation": "When you divide, you subtract: \\(20 − 15 = 5\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "tier": "S",
    "question": "Write \\((10^{2})^{3}\\) as a single power of \\(10\\).",
    "options": [
      {
        "text": "\\(10^{5}\\)",
        "correct": false,
        "feedback": "Chose \\(10^{5}\\), adding the powers: \\(2 + 3 = 5\\). Adding is for multiplying two powers; for a power of a power you multiply the powers.",
        "misconceptionId": "G9-INDEX:d1-A"
      },
      {
        "text": "\\(10^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(10^{3}\\), keeping only the outer power \\(3\\). The inner power \\(2\\) is multiplied by the outer power \\(3\\), giving \\(2 × 3 = 6\\).",
        "misconceptionId": "G9-INDEX:d1-B"
      },
      {
        "text": "\\(10^{6}\\)",
        "correct": true,
        "feedback": "Correct. \\((10^{2})^{3} = 10^{2×3} = 10^{6}\\)."
      },
      {
        "text": "\\(10^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(10^{2}\\), leaving the outer power \\(3\\) out. The outer power \\(3\\) multiplies the inner power \\(2\\), giving \\(2 × 3 = 6\\).",
        "misconceptionId": "G9-INDEX:d1-D"
      }
    ],
    "backward": "A power of a power, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter the power-of-a-power law simplifies repeated growth factors.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d1-A",
        "description": "Chose \\(10^{5}\\)",
        "rootCause": "Exponent Rule Confused — Adding the powers: \\(2 + 3 = 5\\).",
        "remediation": "Adding is for multiplying two powers; for a power of a power you multiply the powers."
      },
      {
        "misconceptionId": "G9-INDEX:d1-B",
        "description": "Chose \\(10^{3}\\)",
        "rootCause": "Exponent Rule Confused — Keeping only the outer power \\(3\\).",
        "remediation": "The inner power \\(2\\) is multiplied by the outer power \\(3\\), giving \\(2 × 3 = 6\\)."
      },
      {
        "misconceptionId": "G9-INDEX:d1-D",
        "description": "Chose \\(10^{2}\\)",
        "rootCause": "Exponent Rule Confused — Leaving the outer power \\(3\\) out.",
        "remediation": "The outer power \\(3\\) multiplies the inner power \\(2\\), giving \\(2 × 3 = 6\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "tier": "T",
    "question": "Find the value of \\(\\sqrt{81 + 144}\\).",
    "options": [
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). It takes \\(\\sqrt{81} + \\sqrt{144} = 9 + 12\\); a root of a sum cannot be split term by term. Add first: \\(81 + 144 = 225\\).",
        "misconceptionId": "G9-SURD:d2-A"
      },
      {
        "text": "\\(108\\)",
        "correct": false,
        "feedback": "Chose \\(108\\). It turns the sum under the root into a product: \\(\\sqrt{81 × 144}\\) would be \\(108\\), but the sign is +.",
        "misconceptionId": "G9-SURD:d2-B"
      },
      {
        "text": "\\(15\\)",
        "correct": true,
        "feedback": "Correct. \\(81 + 144 = 225\\), and \\(\\sqrt{225} = 15\\)."
      },
      {
        "text": "\\(153\\)",
        "correct": false,
        "feedback": "Chose \\(153\\). It takes the root of \\(81\\) but leaves \\(144\\) alone; the addition must come first, under one root.",
        "misconceptionId": "G9-SURD:d2-D"
      }
    ],
    "backward": "Squaring and square roots as inverse operations, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in evaluating the root of a sum of squares.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:d2-A",
        "description": "Chose \\(21\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It takes \\(\\sqrt{81} + \\sqrt{144} = 9 + 12\\); a root of a sum cannot be split term by term.",
        "remediation": "Add first: \\(81 + 144 = 225\\)."
      },
      {
        "misconceptionId": "G9-SURD:d2-B",
        "description": "Chose \\(108\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It turns the sum under the root into a product: \\(\\sqrt{81 × 144}\\) would be \\(108\\), but the sign is +.",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-SURD:d2-D",
        "description": "Chose \\(153\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It takes the root of \\(81\\) but leaves \\(144\\) alone; the addition must come first, under one root.",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "tier": "C",
    "question": "Which of these numbers is irrational?",
    "options": [
      {
        "text": "\\((\\frac{1}{4})^{\\frac{1}{2}}\\)",
        "correct": false,
        "feedback": "Chose \\((\\frac{1}{4})^{\\frac{1}{2}}\\). This equals \\(\\frac{1}{2}\\), which is rational, so it is not the irrational one.",
        "misconceptionId": "G9-NUMSET:d3-A"
      },
      {
        "text": "\\(3^{\\frac{3}{2}}\\)",
        "correct": true,
        "feedback": "Correct. \\(3^{\\frac{3}{2}}\\) is a root of a number that is not a perfect power, and \\(3\\sqrt{3}\\) is irrational. The other three work out to whole numbers or fractions."
      },
      {
        "text": "\\(16^{\\frac{1}{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(16^{\\frac{1}{2}}\\). This equals \\(4\\), which is rational, so it is not the irrational one.",
        "misconceptionId": "G9-NUMSET:d3-C"
      },
      {
        "text": "\\(4^{\\frac{3}{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(4^{\\frac{3}{2}}\\). This equals \\(8\\), which is rational, so it is not the irrational one.",
        "misconceptionId": "G9-NUMSET:d3-D"
      }
    ],
    "backward": "Roots and powers that give whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter deciding whether a power is rational returns in proof questions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d3-A",
        "description": "Chose \\((\\frac{1}{4})^{\\frac{1}{2}}\\)",
        "rootCause": "Number Set Classification Confused — This equals \\(\\frac{1}{2}\\), which is rational, so it is not the irrational one.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-NUMSET:d3-C",
        "description": "Chose \\(16^{\\frac{1}{2}}\\)",
        "rootCause": "Number Set Classification Confused — This equals \\(4\\), which is rational, so it is not the irrational one.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-NUMSET:d3-D",
        "description": "Chose \\(4^{\\frac{3}{2}}\\)",
        "rootCause": "Number Set Classification Confused — This equals \\(8\\), which is rational, so it is not the irrational one.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "tier": "H",
    "question": "Imran spends \\(\\frac{1}{4}\\) of some money on a school bag and then \\(\\frac{2}{5}\\) of what is left on shoes. ₹\\(720\\) is left. How much money was there at the start?",
    "options": [
      {
        "text": "₹\\(1600\\)",
        "correct": true,
        "feedback": "Correct. After the first step \\(\\frac{3}{4}\\) of the amount is left; after the second, \\(\\frac{3}{5}\\) of that, which is \\(\\frac{3}{4} × \\frac{3}{5} = \\frac{9}{20}\\) of the start. So \\(\\frac{9}{20}\\) of the start is \\(720\\) and the start is \\(720 ÷ \\frac{9}{20} = 1600\\)."
      },
      {
        "text": "₹\\(1200\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1200\\). It undoes only the second step and forgets the \\(\\frac{1}{4}\\).",
        "misconceptionId": "G9-REVERSE:d4-B"
      },
      {
        "text": "₹\\(960\\)",
        "correct": false,
        "feedback": "Chose ₹\\(960\\). It undoes only the first step and forgets the \\(\\frac{2}{5}\\).",
        "misconceptionId": "G9-REVERSE:d4-C"
      },
      {
        "text": "₹\\(880\\)",
        "correct": false,
        "feedback": "Chose ₹\\(880\\). It finds the amount spent instead of the starting amount.",
        "misconceptionId": "G9-WRONGOP:d4-D"
      }
    ],
    "backward": "Fractions of an amount, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for working backwards through two fractions of a remaining amount.",
    "misconceptions": [
      {
        "misconceptionId": "G9-REVERSE:d4-B",
        "description": "Chose ₹\\(1200\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — It undoes only the second step and forgets the \\(\\frac{1}{4}\\).",
        "remediation": "To find the original, divide by the multiplier; do not take the percentage of the new amount."
      },
      {
        "misconceptionId": "G9-REVERSE:d4-C",
        "description": "Chose ₹\\(960\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — It undoes only the first step and forgets the \\(\\frac{2}{5}\\).",
        "remediation": "To find the original, divide by the multiplier; do not take the percentage of the new amount."
      },
      {
        "misconceptionId": "G9-WRONGOP:d4-D",
        "description": "Chose ₹\\(880\\)",
        "rootCause": "Wrong Operation Substituted — It finds the amount spent instead of the starting amount.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "tier": "S",
    "question": "When \\(\\frac{87}{200}\\) is written as a decimal, how many digits follow the decimal point?",
    "options": [
      {
        "text": "\\(5\\) decimal places",
        "correct": false,
        "feedback": "Added the two powers, \\(3 + 2 = 5\\), giving \\(5\\) decimal places. The decimal needs as many places as the LARGER of the two powers, not the total.",
        "misconceptionId": "G9-ROUND:d5-A"
      },
      {
        "text": "\\(3\\) decimal places",
        "correct": true,
        "feedback": "Correct. \\(200 = 2^{3} × 5^{2}\\). Scaling to a power of \\(10\\) needs \\(10^{3}\\), so the decimal has \\(3\\) decimal places: \\(\\frac{87}{200} = 0.435\\)."
      },
      {
        "text": "\\(4\\) decimal places",
        "correct": false,
        "feedback": "Counted the digits of \\(10^{3} = 1000\\), which is \\(4\\), giving \\(4\\) decimal places. The number of places is the number of zeros, \\(3\\).",
        "misconceptionId": "G9-ROUND:d5-C"
      },
      {
        "text": "\\(2\\) decimal places",
        "correct": false,
        "feedback": "Used the smaller power, giving \\(2\\) decimal places. You need enough places for the larger power, because the bottom must be scaled up to a power of \\(10\\).",
        "misconceptionId": "G9-ROUND:d5-D"
      }
    ],
    "backward": "Prime factors \\(2\\) and \\(5\\) in a denominator, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter predicting decimal places helps when rounding money and measurements.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d5-A",
        "description": "Chose \\(5\\) decimal places",
        "rootCause": "Rounding or Significant Figures Error — Added the two powers, \\(3 + 2 = 5\\), giving \\(5\\) decimal places.",
        "remediation": "The decimal needs as many places as the LARGER of the two powers, not the total."
      },
      {
        "misconceptionId": "G9-ROUND:d5-C",
        "description": "Chose \\(4\\) decimal places",
        "rootCause": "Rounding or Significant Figures Error — Counted the digits of \\(10^{3} = 1000\\), which is \\(4\\), giving \\(4\\) decimal places.",
        "remediation": "The number of places is the number of zeros, \\(3\\)."
      },
      {
        "misconceptionId": "G9-ROUND:d5-D",
        "description": "Chose \\(2\\) decimal places",
        "rootCause": "Rounding or Significant Figures Error — Used the smaller power, giving \\(2\\) decimal places.",
        "remediation": "You need enough places for the larger power, because the bottom must be scaled up to a power of \\(10\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Surds",
    "tier": "H",
    "question": "Solve \\(x\\sqrt{6} = \\sqrt{24} + \\sqrt{150}\\).",
    "options": [
      {
        "text": "\\(x = 7\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{24} = \\sqrt{4 × 6} = 2\\sqrt{6}\\) and \\(\\sqrt{150} = 5\\sqrt{6}\\). So the right side is \\(2\\sqrt{6} + 5\\sqrt{6} = 7\\sqrt{6}\\), and \\(x\\sqrt{6} = 7\\sqrt{6}\\) gives \\(x = 7\\)."
      },
      {
        "text": "\\(x = \\sqrt{29}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\sqrt{29}\\). It adds under one root, \\(\\sqrt{24 + 150} = \\sqrt{174}\\), before dividing by \\(\\sqrt{6}\\); roots of a sum cannot be split or joined like that.",
        "misconceptionId": "G9-REARRANGE:d6-B"
      },
      {
        "text": "\\(x = 29\\)",
        "correct": false,
        "feedback": "Chose \\(x = 29\\). It drops the roots and divides \\((24 + 150)\\) by \\(6\\).",
        "misconceptionId": "G9-WRONGOP:d6-C"
      },
      {
        "text": "\\(x = 10\\)",
        "correct": false,
        "feedback": "Chose \\(x = 10\\). It multiplies the numbers in front, \\(2 × 5\\), instead of adding the like surds.",
        "misconceptionId": "G9-OPSWAP:d6-D"
      }
    ],
    "backward": "Simplifying a root by taking out a square factor, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter exact solutions of quadratic equations are simplified by collecting like surds.",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:d6-B",
        "description": "Chose \\(x = \\sqrt{29}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It adds under one root, \\(\\sqrt{24 + 150} = \\sqrt{174}\\), before dividing by \\(\\sqrt{6}\\); roots of a sum cannot be split or joined like that.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-WRONGOP:d6-C",
        "description": "Chose \\(x = 29\\)",
        "rootCause": "Wrong Operation Substituted — It drops the roots and divides \\((24 + 150)\\) by \\(6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OPSWAP:d6-D",
        "description": "Chose \\(x = 10\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies the numbers in front, \\(2 × 5\\), instead of adding the like surds.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "tier": "C",
    "question": "How many integers lie between \\(−3.5\\) and \\(2.5\\)?",
    "options": [
      {
        "text": "\\(5\\) integers",
        "correct": false,
        "feedback": "Subtracted the end integers, \\(2 − (−3) = 5\\), giving \\(5\\) integers. That counts the gaps, not the integers: there is one more integer than there are gaps.",
        "misconceptionId": "G9-COUNT:d7-A"
      },
      {
        "text": "\\(6\\) integers",
        "correct": true,
        "feedback": "Correct. The integers are \\(−3\\), \\(−2\\), \\(−1\\), \\(0\\), \\(1\\), \\(2\\), which is \\(6\\) integers."
      },
      {
        "text": "\\(3\\) integers",
        "correct": false,
        "feedback": "Counted only from \\(0\\) upwards, giving \\(3\\) integers. The negative integers between \\(−3.5\\) and \\(0\\) count as well.",
        "misconceptionId": "G9-COUNT:d7-C"
      },
      {
        "text": "\\(8\\) integers",
        "correct": false,
        "feedback": "Counted \\(−4\\) and \\(3\\) as well, rounding both ends outward, giving \\(8\\) integers. Those two lie outside the pair \\(−3.5\\) and \\(2.5\\).",
        "misconceptionId": "G9-ROUND:d7-D"
      }
    ],
    "backward": "Negative numbers and decimals on a number line, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for counting the marks or whole numbers inside an interval.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:d7-A",
        "description": "Chose \\(5\\) integers",
        "rootCause": "Counting Off-By-One — Subtracted the end integers, \\(2 − (−3) = 5\\), giving \\(5\\) integers.",
        "remediation": "That counts the gaps, not the integers: there is one more integer than there are gaps."
      },
      {
        "misconceptionId": "G9-COUNT:d7-C",
        "description": "Chose \\(3\\) integers",
        "rootCause": "Counting Off-By-One — Counted only from \\(0\\) upwards, giving \\(3\\) integers.",
        "remediation": "The negative integers between \\(−3.5\\) and \\(0\\) count as well."
      },
      {
        "misconceptionId": "G9-ROUND:d7-D",
        "description": "Chose \\(8\\) integers",
        "rootCause": "Rounding or Significant Figures Error — Counted \\(−4\\) and \\(3\\) as well, rounding both ends outward, giving \\(8\\) integers.",
        "remediation": "Those two lie outside the pair \\(−3.5\\) and \\(2.5\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "tier": "H",
    "question": "Solve \\(0.8888\\ldots × x = \\frac{2}{3}\\). Give \\(x\\) as a fraction or a whole number.",
    "options": [
      {
        "text": "\\(\\frac{16}{27}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{16}{27}\\). It works out \\(\\frac{2}{3} × \\frac{8}{9}\\) where \\(\\frac{2}{3} ÷ \\frac{8}{9}\\) is needed.",
        "misconceptionId": "G9-ARITH:d8-A"
      },
      {
        "text": "\\(\\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{3}\\). It divides the other way round: \\(\\frac{8}{9} ÷ \\frac{2}{3}\\).",
        "misconceptionId": "G9-ROUND:d8-B"
      },
      {
        "text": "\\(\\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(0.8888\\ldots = \\frac{8}{9}\\). So \\(\\frac{8}{9} × x = \\frac{2}{3}\\) and \\(x = \\frac{2}{3} ÷ \\frac{8}{9} = \\frac{2}{3} × \\frac{9}{8} = \\frac{3}{4}\\)."
      },
      {
        "text": "\\(\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\). It uses \\(\\frac{4}{5}\\) for \\(0.8888\\ldots\\), cutting the decimal off after \\(1\\) place.",
        "misconceptionId": "G9-OTHER:d8-D"
      }
    ],
    "backward": "Writing a recurring decimal as a fraction, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter equations with fraction coefficients are cleared by multiplying through, as here.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ARITH:d8-A",
        "description": "Chose \\(\\frac{16}{27}\\)",
        "rootCause": "Computation Error — It works out \\(\\frac{2}{3} × \\frac{8}{9}\\) where \\(\\frac{2}{3} ÷ \\frac{8}{9}\\) is needed.",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G9-ROUND:d8-B",
        "description": "Chose \\(\\frac{4}{3}\\)",
        "rootCause": "Rounding or Significant Figures Error — It divides the other way round: \\(\\frac{8}{9} ÷ \\frac{2}{3}\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-OTHER:d8-D",
        "description": "Chose \\(\\frac{5}{6}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses \\(\\frac{4}{5}\\) for \\(0.8888\\ldots\\), cutting the decimal off after \\(1\\) place.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "tier": "C",
    "question": "Work out \\((0.2)^{−2}\\).",
    "options": [
      {
        "text": "\\(−25\\)",
        "correct": false,
        "feedback": "Chose \\(−25\\). A negative index turns the number over; it does not make the answer negative.",
        "misconceptionId": "G9-INDEX:d9-A"
      },
      {
        "text": "\\(\\frac{1}{25}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{25}\\). It ignores the minus in the index: \\((0.2)^{2} = \\frac{1}{25}\\). The minus turns the number over first.",
        "misconceptionId": "G9-INDEX:d9-B"
      },
      {
        "text": "\\(25\\)",
        "correct": true,
        "feedback": "Correct. \\(0.2 = \\frac{1}{5}\\), so \\((0.2)^{−2} = 5^{2} = 25\\)."
      },
      {
        "text": "\\(−10\\)",
        "correct": false,
        "feedback": "Chose \\(−10\\). It multiplies the bottom of the fraction, \\(5\\), by the index, \\(2\\), and makes it negative, instead of using the index as a power.",
        "misconceptionId": "G9-INDEX:d9-D"
      }
    ],
    "backward": "Writing a decimal as a fraction, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter decimal bases written as fractions keep standard-form powers exact.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d9-A",
        "description": "Chose \\(−25\\)",
        "rootCause": "Exponent Rule Confused — A negative index turns the number over; it does not make the answer negative.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:d9-B",
        "description": "Chose \\(\\frac{1}{25}\\)",
        "rootCause": "Exponent Rule Confused — It ignores the minus in the index: \\((0.2)^{2} = \\frac{1}{25}\\).",
        "remediation": "The minus turns the number over first."
      },
      {
        "misconceptionId": "G9-INDEX:d9-D",
        "description": "Chose \\(−10\\)",
        "rootCause": "Exponent Rule Confused — It multiplies the bottom of the fraction, \\(5\\), by the index, \\(2\\), and makes it negative, instead of using the index as a power.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "tier": "T",
    "question": "Find the value of \\(3^{−2}\\).",
    "options": [
      {
        "text": "\\(\\frac{1}{9}\\)",
        "correct": true,
        "feedback": "Correct. \\(3^{−2} = \\frac{1}{3^{2}} = \\frac{1}{9}\\)."
      },
      {
        "text": "\\(−9\\)",
        "correct": false,
        "feedback": "Chose \\(−9\\). The minus in the index does not make the answer negative; it turns the number over: \\(\\frac{1}{3^{2}}\\).",
        "misconceptionId": "G9-INDEX:d10-B"
      },
      {
        "text": "\\(−\\frac{1}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{1}{9}\\). The number is turned over, but the minus has already been used doing that; no minus is left.",
        "misconceptionId": "G9-SIGN:d10-C"
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). It turns the number over but uses the base once; the index \\(2\\) squares it: \\(\\frac{1}{3^{2}}\\).",
        "misconceptionId": "G9-INDEX:d10-D"
      }
    ],
    "backward": "Negative indices as reciprocals, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in evaluating a negative power without the sign slip.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d10-B",
        "description": "Chose \\(−9\\)",
        "rootCause": "Exponent Rule Confused — The minus in the index does not make the answer negative; it turns the number over: \\(\\frac{1}{3^{2}}\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-SIGN:d10-C",
        "description": "Chose \\(−\\frac{1}{9}\\)",
        "rootCause": "Sign Error (Negative Numbers) — The number is turned over, but the minus has already been used doing that; no minus is left.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INDEX:d10-D",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Exponent Rule Confused — It turns the number over but uses the base once; the index \\(2\\) squares it: \\(\\frac{1}{3^{2}}\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "tier": "H",
    "question": "Write \\(\\sqrt{3^{8} × 5^{6}}\\) as a product of powers of \\(3\\) and \\(5\\).",
    "options": [
      {
        "text": "\\(3^{8} × 5^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(3^{8} × 5^{3}\\). It halves only the second index; the root applies to every factor.",
        "misconceptionId": "G9-INDEX:d11-A"
      },
      {
        "text": "\\(3^{6} × 5^{4}\\)",
        "correct": false,
        "feedback": "Chose \\(3^{6} × 5^{4}\\). It takes \\(2\\) away from each index instead of halving it.",
        "misconceptionId": "G9-OPSWAP:d11-B"
      },
      {
        "text": "\\(3^{4} × 5^{6}\\)",
        "correct": false,
        "feedback": "Chose \\(3^{4} × 5^{6}\\). It halves only the first index; the root applies to every factor.",
        "misconceptionId": "G9-INDEX:d11-C"
      },
      {
        "text": "\\(3^{4} × 5^{3}\\)",
        "correct": true,
        "feedback": "Correct. A square root is the power \\(\\frac{1}{2}\\), so each index is halved: \\(\\sqrt{3^{8} × 5^{6}} = (3^{8})^{\\frac{1}{2}} × (5^{6})^{\\frac{1}{2}} = 3^{4} × 5^{3}\\). Check: \\((3^{4} × 5^{3})^{2} = 3^{8} × 5^{6}\\)."
      }
    ],
    "backward": "The index law for a power of a power, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in taking the square root of a product of powers by halving each index.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d11-A",
        "description": "Chose \\(3^{8} × 5^{3}\\)",
        "rootCause": "Exponent Rule Confused — It halves only the second index; the root applies to every factor.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-OPSWAP:d11-B",
        "description": "Chose \\(3^{6} × 5^{4}\\)",
        "rootCause": "Wrong Operation Substituted — It takes \\(2\\) away from each index instead of halving it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INDEX:d11-C",
        "description": "Chose \\(3^{4} × 5^{6}\\)",
        "rootCause": "Exponent Rule Confused — It halves only the first index; the root applies to every factor.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "tier": "H",
    "question": "Without a calculator, find \\(\\sqrt{40} + \\sqrt{22}\\) to the nearest whole number.",
    "options": [
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). It puts both numbers under one root as a product, \\(\\sqrt{40 × 22} ≈ 30\\), instead of adding the two roots.",
        "misconceptionId": "G9-OPSWAP:d12-A"
      },
      {
        "text": "\\(11\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{40}\\) is between \\(6\\) and \\(7\\), about \\(6.3\\); \\(\\sqrt{22}\\) is between \\(4\\) and \\(5\\), about \\(4.7\\). The total is about \\(11.0\\), so the nearest whole number is \\(11\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). It adds under one root, \\(\\sqrt{62} ≈ 8\\); a root of a sum is not the sum of the roots.",
        "misconceptionId": "G9-SURD:d12-C"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). It rounds each root down to a whole number, \\(6 + 4\\), and loses the parts after the point.",
        "misconceptionId": "G9-NUMSET:d12-D"
      }
    ],
    "backward": "Estimating a square root between two whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in estimating a sum of two square roots.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d12-A",
        "description": "Chose \\(30\\)",
        "rootCause": "Wrong Operation Substituted — It puts both numbers under one root as a product, \\(\\sqrt{40 × 22} ≈ 30\\), instead of adding the two roots.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SURD:d12-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It adds under one root, \\(\\sqrt{62} ≈ 8\\); a root of a sum is not the sum of the roots.",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-NUMSET:d12-D",
        "description": "Chose \\(10\\)",
        "rootCause": "Number Set Classification Confused — It rounds each root down to a whole number, \\(6 + 4\\), and loses the parts after the point.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C5",
    "clusterName": "Surds",
    "tier": "T",
    "question": "Expand and simplify \\((6 + \\sqrt{3})^{2}\\).",
    "options": [
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). It squares the \\(3\\) as well, but \\((\\sqrt{3})^{2}\\) is \\(3\\), and the middle term is missing too.",
        "misconceptionId": "G9-MIDDLE:d13-A"
      },
      {
        "text": "\\(39 + 12\\sqrt{3}\\)",
        "correct": true,
        "feedback": "Correct. \\((6 + \\sqrt{3})^{2} = 6^{2} + 2 × 6 × \\sqrt{3} + (\\sqrt{3})^{2} = 36 + 12\\sqrt{3} + 3 = 39 + 12\\sqrt{3}\\)."
      },
      {
        "text": "\\(36 + 12\\sqrt{3}\\)",
        "correct": false,
        "feedback": "Chose \\(36 + 12\\sqrt{3}\\). The middle term is right, but \\((\\sqrt{3})^{2} = 3\\) still has to be added.",
        "misconceptionId": "G9-MIDDLE:d13-C"
      },
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). It squares each term and stops; the middle term \\(2 × 6 × \\sqrt{3}\\) is missing.",
        "misconceptionId": "G9-MIDDLE:d13-D"
      }
    ],
    "backward": "Expanding a squared bracket, from earlier years.",
    "forward": "Later in this chapter the same skill returns in expanding a squared bracket with the middle term.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:d13-A",
        "description": "Chose \\(45\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — It squares the \\(3\\) as well, but \\((\\sqrt{3})^{2}\\) is \\(3\\), and the middle term is missing too.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-MIDDLE:d13-C",
        "description": "Chose \\(36 + 12\\sqrt{3}\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — The middle term is right, but \\((\\sqrt{3})^{2} = 3\\) still has to be added.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-MIDDLE:d13-D",
        "description": "Chose \\(39\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — It squares each term and stops; the middle term \\(2 × 6 × \\sqrt{3}\\) is missing.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "tier": "T",
    "question": "Write \\(2^{6} × 2^{9}\\) as a single power of \\(2\\).",
    "options": [
      {
        "text": "\\(2^{15}\\)",
        "correct": true,
        "feedback": "Correct. Same base, so add the indices: \\(2^{6} × 2^{9} = 2^{15}\\)."
      },
      {
        "text": "\\(4^{54}\\)",
        "correct": false,
        "feedback": "Chose \\(4^{54}\\). It multiplies both the bases and the indices; the law adds the indices and keeps the base.",
        "misconceptionId": "G9-INDEX:d14-B"
      },
      {
        "text": "\\(4^{15}\\)",
        "correct": false,
        "feedback": "Chose \\(4^{15}\\). The indices are added correctly, but the base stays \\(2\\); the bases are not multiplied.",
        "misconceptionId": "G9-INDEX:d14-C"
      },
      {
        "text": "\\(2^{54}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{54}\\). It multiplies the indices, but a product of powers of the same base adds them: \\(6 + 9 = 15\\).",
        "misconceptionId": "G9-INDEX:d14-D"
      }
    ],
    "backward": "The index law for a product of powers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use the same skill again for adding indices when powers are multiplied.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d14-B",
        "description": "Chose \\(4^{54}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies both the bases and the indices; the law adds the indices and keeps the base.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:d14-C",
        "description": "Chose \\(4^{15}\\)",
        "rootCause": "Exponent Rule Confused — The indices are added correctly, but the base stays \\(2\\); the bases are not multiplied.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:d14-D",
        "description": "Chose \\(2^{54}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies the indices, but a product of powers of the same base adds them: \\(6 + 9 = 15\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "tier": "S",
    "question": "Which of these is NOT a rational number?",
    "options": [
      {
        "text": "\\(−\\frac{9}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{9}{9}\\). This equals \\(−1\\), a fraction of two integers with a bottom that is not \\(0\\), so it is rational.",
        "misconceptionId": "G9-NUMSET:d15-A"
      },
      {
        "text": "\\(\\frac{9}{1}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{1}\\). This is the whole number \\(9\\) written as a fraction, so it is rational.",
        "misconceptionId": "G9-NUMSET:d15-B"
      },
      {
        "text": "\\(\\frac{9}{0}\\)",
        "correct": true,
        "feedback": "Correct. The bottom of \\(\\frac{9}{0}\\) is \\(0\\), and dividing by \\(0\\) is not defined, so \\(\\frac{9}{0}\\) is not a number at all. In \\(\\frac{p}{q}\\) the bottom \\(q\\) must not be \\(0\\)."
      },
      {
        "text": "\\(\\frac{0}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{0}{9}\\). This is zero divided by \\(9\\), which equals \\(0\\), and \\(0 = \\frac{0}{1}\\) is rational. Only a bottom of \\(0\\) is not allowed.",
        "misconceptionId": "G9-NUMSET:d15-D"
      }
    ],
    "backward": "Why you cannot divide by zero, from earlier years.",
    "forward": "In a later chapter the same zero-denominator check guards algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d15-A",
        "description": "Chose \\(−\\frac{9}{9}\\)",
        "rootCause": "Number Set Classification Confused — This equals \\(−1\\), a fraction of two integers with a bottom that is not \\(0\\), so it is rational.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-NUMSET:d15-B",
        "description": "Chose \\(\\frac{9}{1}\\)",
        "rootCause": "Number Set Classification Confused — This is the whole number \\(9\\) written as a fraction, so it is rational.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-NUMSET:d15-D",
        "description": "Chose \\(\\frac{0}{9}\\)",
        "rootCause": "Number Set Classification Confused — This is zero divided by \\(9\\), which equals \\(0\\), and \\(0 = \\frac{0}{1}\\) is rational.",
        "remediation": "Only a bottom of \\(0\\) is not allowed."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "tier": "C",
    "question": "The fraction \\(\\frac{1}{13}\\) has the repeating expansion \\(0.076923076923\\ldots\\) Which digit sits in the 60th decimal place?",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), the second-last digit of the block, one place too early. A multiple of \\(6\\) ends exactly at the end of a block, so the digit is the last one.",
        "misconceptionId": "G9-OTHER:d16-A"
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\), the first digit of the block. When the remainder is \\(0\\) the 60th digit is the LAST digit of a complete block, not the first.",
        "misconceptionId": "G9-FACTORTHM:d16-B"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\), the second digit of the block. The remainder \\(0\\) means the end of a block, which is the last digit, not the second.",
        "misconceptionId": "G9-FACTORTHM:d16-C"
      },
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. The block \\(076\\,923\\) has \\(6\\) digits and \\(60\\) is a multiple of \\(6\\), so the 60th digit is the last digit of a complete block, which is \\(3\\)."
      }
    ],
    "backward": "Dividing a whole number and reading the remainder, from earlier years.",
    "forward": "In a later chapter you use patterns in repeating blocks to find any digit.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d16-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The second-last digit of the block, one place too early.",
        "remediation": "A multiple of \\(6\\) ends exactly at the end of a block, so the digit is the last one."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d16-B",
        "description": "Chose \\(0\\)",
        "rootCause": "Factor Theorem Not Verified — The first digit of the block.",
        "remediation": "When the remainder is \\(0\\) the 60th digit is the LAST digit of a complete block, not the first."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d16-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Factor Theorem Not Verified — The second digit of the block.",
        "remediation": "The remainder \\(0\\) means the end of a block, which is the last digit, not the second."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Surds",
    "tier": "H",
    "question": "Write \\(\\sqrt{98}\\) : \\(\\sqrt{72}\\) as a ratio of whole numbers in its simplest form.",
    "options": [
      {
        "text": "\\(49\\) : \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(49\\) : \\(36\\). It simplifies \\(98\\) : \\(72\\) without the roots, getting \\(49\\) : \\(36\\); the roots are still there.",
        "misconceptionId": "G9-CANCEL:d17-A"
      },
      {
        "text": "\\(7\\) : \\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{98} = 7\\sqrt{2}\\) and \\(\\sqrt{72} = 6\\sqrt{2}\\). The common \\(\\sqrt{2}\\) cancels, leaving \\(7\\) : \\(6\\)."
      },
      {
        "text": "\\(7\\) : \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(7\\) : \\(3\\). It writes \\(\\sqrt{72}\\) as \\(3\\sqrt{8}\\), taking out \\(9\\) instead of the largest square factor \\(36\\), and then treats \\(\\sqrt{8}\\) as if it were \\(\\sqrt{2}\\).",
        "misconceptionId": "G9-SURD:d17-C"
      },
      {
        "text": "\\(7\\) : \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(7\\) : \\(36\\). It simplifies \\(\\sqrt{98}\\) to \\(7\\sqrt{2}\\), then gets rid of the \\(\\sqrt{2}\\) in \\(\\sqrt{72}\\) by halving \\(72\\) to \\(36\\) and dropping the root. \\(\\sqrt{72} = 6\\sqrt{2}\\), so the ratio is \\(7\\sqrt{2}\\) : \\(6\\sqrt{2} = 7\\) : \\(6\\).",
        "misconceptionId": "G9-CANCEL:d17-D"
      }
    ],
    "backward": "Simplifying ratios, from earlier years.",
    "forward": "In a later chapter ratios of exact lengths are simplified the same way in similar triangles.",
    "misconceptions": [
      {
        "misconceptionId": "G9-CANCEL:d17-A",
        "description": "Chose \\(49\\) : \\(36\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — It simplifies \\(98\\) : \\(72\\) without the roots, getting \\(49\\) : \\(36\\); the roots are still there.",
        "remediation": "Factorise top and bottom fully, then cancel only whole factors that appear on both."
      },
      {
        "misconceptionId": "G9-SURD:d17-C",
        "description": "Chose \\(7\\) : \\(3\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It writes \\(\\sqrt{72}\\) as \\(3\\sqrt{8}\\), taking out \\(9\\) instead of the largest square factor \\(36\\), and then treats \\(\\sqrt{8}\\) as if it were \\(\\sqrt{2}\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-CANCEL:d17-D",
        "description": "Chose \\(7\\) : \\(36\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — It simplifies \\(\\sqrt{98}\\) to \\(7\\sqrt{2}\\), then gets rid of the \\(\\sqrt{2}\\) in \\(\\sqrt{72}\\) by halving \\(72\\) to \\(36\\) and dropping the root.",
        "remediation": "\\(\\sqrt{72} = 6\\sqrt{2}\\), so the ratio is \\(7\\sqrt{2}\\) : \\(6\\sqrt{2} = 7\\) : \\(6\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "tier": "H",
    "question": "A square photo has area \\(72\\) cm². Each side is enlarged by a factor of \\(\\sqrt{2}\\). What is the new area?",
    "options": [
      {
        "text": "\\(144\\) cm²",
        "correct": true,
        "feedback": "Correct. The side is \\(\\sqrt{72} = 6\\sqrt{2}\\) cm; the new side is \\(\\sqrt{72} × \\sqrt{2} = \\sqrt{144}\\) cm. Area = \\((\\sqrt{144})^{2} = 144\\) cm². Quicker: each length grows by \\(\\sqrt{2}\\), so the area grows by \\((\\sqrt{2})^{2} = 2\\)."
      },
      {
        "text": "\\(74\\) cm²",
        "correct": false,
        "feedback": "Chose \\(74\\) cm². It adds \\(2\\) to the area instead of multiplying by \\(2\\).",
        "misconceptionId": "G9-OPSWAP:d18-B"
      },
      {
        "text": "\\(288\\) cm²",
        "correct": false,
        "feedback": "Chose \\(288\\) cm². It multiplies the area by \\(2^{2} = 4\\), squaring the factor twice.",
        "misconceptionId": "G9-UNITS:d18-C"
      },
      {
        "text": "\\(72\\sqrt{2}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(72\\sqrt{2}\\) cm². It multiplies the area by \\(\\sqrt{2}\\); each side grows by \\(\\sqrt{2}\\), so the area grows by \\((\\sqrt{2})^{2} = 2\\).",
        "misconceptionId": "G9-UNITS:d18-D"
      }
    ],
    "backward": "The area of a square from its side, from earlier years.",
    "forward": "Later in this chapter the same skill returns in finding a new area when every length is multiplied by a root.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d18-B",
        "description": "Chose \\(74\\) cm²",
        "rootCause": "Wrong Operation Substituted — It adds \\(2\\) to the area instead of multiplying by \\(2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-UNITS:d18-C",
        "description": "Chose \\(288\\) cm²",
        "rootCause": "Unit Conversion Error — It multiplies the area by \\(2^{2} = 4\\), squaring the factor twice.",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      },
      {
        "misconceptionId": "G9-UNITS:d18-D",
        "description": "Chose \\(72\\sqrt{2}\\) cm²",
        "rootCause": "Unit Conversion Error — It multiplies the area by \\(\\sqrt{2}\\); each side grows by \\(\\sqrt{2}\\), so the area grows by \\((\\sqrt{2})^{2} = 2\\).",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "tier": "H",
    "question": "What is the smallest whole number \\(n\\) for which \\(n × 0.090909\\ldots\\) is greater than \\(8\\)?",
    "options": [
      {
        "text": "\\(87\\)",
        "correct": false,
        "feedback": "Chose \\(87\\). It turns the inequality round and finds the largest \\(n\\) for which the product is less than \\(8\\).",
        "misconceptionId": "G9-ROUND:d19-A"
      },
      {
        "text": "\\(80\\)",
        "correct": false,
        "feedback": "Chose \\(80\\). It rounds \\(0.090909\\ldots\\) to \\(0.1\\) before dividing.",
        "misconceptionId": "G9-ROUND:d19-B"
      },
      {
        "text": "\\(88\\)",
        "correct": false,
        "feedback": "Chose \\(88\\). It finds where \\(n × 0.090909\\ldots\\) equals \\(8\\); at \\(n = 88\\) the product is exactly \\(8\\), not greater.",
        "misconceptionId": "G9-OTHER:d19-C"
      },
      {
        "text": "\\(89\\)",
        "correct": true,
        "feedback": "Correct. \\(0.090909\\ldots = \\frac{1}{11}\\), so the condition is \\(\\frac{n}{11} &gt; 8\\), that is \\(n &gt; 88\\). The smallest whole number is \\(89\\); at \\(n = 88\\) the product is exactly \\(8\\)."
      }
    ],
    "backward": "Writing a recurring decimal as a fraction, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter the same skill returns in finding the least whole number for an inequality with a recurring decimal.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d19-A",
        "description": "Chose \\(87\\)",
        "rootCause": "Rounding or Significant Figures Error — It turns the inequality round and finds the largest \\(n\\) for which the product is less than \\(8\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-ROUND:d19-B",
        "description": "Chose \\(80\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds \\(0.090909\\ldots\\) to \\(0.1\\) before dividing.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-OTHER:d19-C",
        "description": "Chose \\(88\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It finds where \\(n × 0.090909\\ldots\\) equals \\(8\\); at \\(n = 88\\) the product is exactly \\(8\\), not greater.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "tier": "H",
    "question": "Which is larger, \\(2^{100}\\) or \\(3^{60}\\)?",
    "options": [
      {
        "text": "They are equal",
        "correct": false,
        "feedback": "Chose \"They are equal\". It thinks the two must be equal, but \\((2^{5})^{20} = 32^{20}\\) and \\((3^{3})^{20} = 27^{20}\\) have different bases.",
        "misconceptionId": "G9-INDEX:d20-A"
      },
      {
        "text": "\\(3^{60}\\)",
        "correct": false,
        "feedback": "Chose \\(3^{60}\\). It goes by the larger base, \\(3\\); a bigger base does not win when the index is smaller.",
        "misconceptionId": "G9-INDEX:d20-B"
      },
      {
        "text": "You cannot tell without a calculator",
        "correct": false,
        "feedback": "Chose You cannot tell without a calculator. It misses that both can be written with the same index \\(20\\): \\(32^{20}\\) and \\(27^{20}\\).",
        "misconceptionId": "G9-INDEX:d20-C"
      },
      {
        "text": "\\(2^{100}\\)",
        "correct": true,
        "feedback": "Correct. Write both with the index \\(20\\): \\(2^{100} = (2^{5})^{20} = 32^{20}\\) and \\(3^{60} = (3^{3})^{20} = 27^{20}\\). Since \\(32 &gt; 27\\), \\(2^{100}\\) is larger."
      }
    ],
    "backward": "The index law for a power of a power, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter numbers in standard form are compared by matching their powers of \\(10\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d20-A",
        "description": "Chose They are equal",
        "rootCause": "Exponent Rule Confused — It thinks the two must be equal, but \\((2^{5})^{20} = 32^{20}\\) and \\((3^{3})^{20} = 27^{20}\\) have different bases.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:d20-B",
        "description": "Chose \\(3^{60}\\)",
        "rootCause": "Exponent Rule Confused — It goes by the larger base, \\(3\\); a bigger base does not win when the index is smaller.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:d20-C",
        "description": "Chose You cannot tell without a calculator",
        "rootCause": "Exponent Rule Confused — It misses that both can be written with the same index \\(20\\): \\(32^{20}\\) and \\(27^{20}\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "Work out \\(\\sqrt{25 + 144}\\) without a calculator.",
    "options": [
      {
        "text": "\\(149\\)",
        "correct": false,
        "feedback": "Chose \\(149\\). It takes the root of \\(25\\) but leaves \\(144\\) alone; the addition must come first, under one root.",
        "misconceptionId": "G9-SURD:r1-A"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). It takes \\(\\sqrt{25} + \\sqrt{144} = 5 + 12\\); a root of a sum cannot be split term by term. Add first: \\(25 + 144 = 169\\).",
        "misconceptionId": "G9-SURD:r1-B"
      },
      {
        "text": "\\(13\\)",
        "correct": true,
        "feedback": "Correct. \\(25 + 144 = 169\\), and \\(\\sqrt{169} = 13\\)."
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). It turns the sum under the root into a product: \\(\\sqrt{25 × 144}\\) would be \\(60\\), but the sign is +.",
        "misconceptionId": "G9-SURD:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for evaluating the root of a sum of squares.",
    "forward": "In a later chapter the root of a sum of two squares appears as a hypotenuse that cannot be split term by term.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:r1-A",
        "description": "Chose \\(149\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It takes the root of \\(25\\) but leaves \\(144\\) alone; the addition must come first, under one root.",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-SURD:r1-B",
        "description": "Chose \\(17\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It takes \\(\\sqrt{25} + \\sqrt{144} = 5 + 12\\); a root of a sum cannot be split term by term.",
        "remediation": "Add first: \\(25 + 144 = 169\\)."
      },
      {
        "misconceptionId": "G9-SURD:r1-D",
        "description": "Chose \\(60\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It turns the sum under the root into a product: \\(\\sqrt{25 × 144}\\) would be \\(60\\), but the sign is +.",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Simplify \\(2^{7} × 2^{3}\\), writing the answer as one power of \\(2\\).",
    "options": [
      {
        "text": "\\(2^{10}\\)",
        "correct": true,
        "feedback": "Correct. Same base, so add the indices: \\(2^{7} × 2^{3} = 2^{10}\\)."
      },
      {
        "text": "\\(4^{21}\\)",
        "correct": false,
        "feedback": "Chose \\(4^{21}\\). It multiplies both the bases and the indices; the law adds the indices and keeps the base.",
        "misconceptionId": "G9-INDEX:r2-B"
      },
      {
        "text": "\\(4^{10}\\)",
        "correct": false,
        "feedback": "Chose \\(4^{10}\\). The indices are added correctly, but the base stays \\(2\\); the bases are not multiplied.",
        "misconceptionId": "G9-INDEX:r2-C"
      },
      {
        "text": "\\(2^{21}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{21}\\). It multiplies the indices, but a product of powers of the same base adds them: \\(7 + 3 = 10\\).",
        "misconceptionId": "G9-INDEX:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding indices when powers are multiplied.",
    "forward": "In a later chapter the product law is the first step in simplifying exponential expressions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r2-B",
        "description": "Chose \\(4^{21}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies both the bases and the indices; the law adds the indices and keeps the base.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:r2-C",
        "description": "Chose \\(4^{10}\\)",
        "rootCause": "Exponent Rule Confused — The indices are added correctly, but the base stays \\(2\\); the bases are not multiplied.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:r2-D",
        "description": "Chose \\(2^{21}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies the indices, but a product of powers of the same base adds them: \\(7 + 3 = 10\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "A farmer sells \\(\\frac{1}{4}\\) of a harvest on Monday and \\(\\frac{2}{5}\\) of the remainder on Tuesday. \\(540\\) kg are left. How many kilograms were there at first?",
    "options": [
      {
        "text": "\\(1200\\) kg",
        "correct": true,
        "feedback": "Correct. After the first step \\(\\frac{3}{4}\\) of the amount is left; after the second, \\(\\frac{3}{5}\\) of that, which is \\(\\frac{3}{4} × \\frac{3}{5} = \\frac{9}{20}\\) of the start. So \\(\\frac{9}{20}\\) of the start is \\(540\\) and the start is \\(540 ÷ \\frac{9}{20} = 1200\\)."
      },
      {
        "text": "\\(720\\) kg",
        "correct": false,
        "feedback": "Chose \\(720\\) kg. It undoes only the first step and forgets the \\(\\frac{2}{5}\\).",
        "misconceptionId": "G9-REVERSE:r3-B"
      },
      {
        "text": "\\(900\\) kg",
        "correct": false,
        "feedback": "Chose \\(900\\) kg. It undoes only the second step and forgets the \\(\\frac{1}{4}\\).",
        "misconceptionId": "G9-REVERSE:r3-C"
      },
      {
        "text": "\\(660\\) kg",
        "correct": false,
        "feedback": "Chose \\(660\\) kg. It finds the amount spent instead of the starting amount.",
        "misconceptionId": "G9-WRONGOP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working backwards through two fractions of a remaining amount.",
    "forward": "In a later chapter the same chain of fractions of what is left gives repeated percentage decrease.",
    "misconceptions": [
      {
        "misconceptionId": "G9-REVERSE:r3-B",
        "description": "Chose \\(720\\) kg",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — It undoes only the first step and forgets the \\(\\frac{2}{5}\\).",
        "remediation": "To find the original, divide by the multiplier; do not take the percentage of the new amount."
      },
      {
        "misconceptionId": "G9-REVERSE:r3-C",
        "description": "Chose \\(900\\) kg",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — It undoes only the second step and forgets the \\(\\frac{1}{4}\\).",
        "remediation": "To find the original, divide by the multiplier; do not take the percentage of the new amount."
      },
      {
        "misconceptionId": "G9-WRONGOP:r3-D",
        "description": "Chose \\(660\\) kg",
        "rootCause": "Wrong Operation Substituted — It finds the amount spent instead of the starting amount.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "Simplify \\(\\sqrt{3^{12} × 7^{4}}\\), leaving the answer as powers of \\(3\\) and \\(7\\).",
    "options": [
      {
        "text": "\\(3^{6} × 7^{4}\\)",
        "correct": false,
        "feedback": "Chose \\(3^{6} × 7^{4}\\). It halves only the first index; the root applies to every factor.",
        "misconceptionId": "G9-INDEX:r4-A"
      },
      {
        "text": "\\(3^{10} × 7^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(3^{10} × 7^{2}\\). It takes \\(2\\) away from each index instead of halving it.",
        "misconceptionId": "G9-OPSWAP:r4-B"
      },
      {
        "text": "\\(3^{6} × 7^{2}\\)",
        "correct": true,
        "feedback": "Correct. A square root is the power \\(\\frac{1}{2}\\), so each index is halved: \\(\\sqrt{3^{12} × 7^{4}} = (3^{12})^{\\frac{1}{2}} × (7^{4})^{\\frac{1}{2}} = 3^{6} × 7^{2}\\). Check: \\((3^{6} × 7^{2})^{2} = 3^{12} × 7^{4}\\)."
      },
      {
        "text": "\\(21^{8}\\)",
        "correct": false,
        "feedback": "Chose \\(21^{8}\\). It multiplies the bases and adds the halved indices; different bases cannot be combined like that.",
        "misconceptionId": "G9-INDEX:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking the square root of a product of powers by halving each index.",
    "forward": "In a later chapter the same halving of indices simplifies the square root of an algebraic term such as \\(x^{4}\\) \\(y^{6}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r4-A",
        "description": "Chose \\(3^{6} × 7^{4}\\)",
        "rootCause": "Exponent Rule Confused — It halves only the first index; the root applies to every factor.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-OPSWAP:r4-B",
        "description": "Chose \\(3^{10} × 7^{2}\\)",
        "rootCause": "Wrong Operation Substituted — It takes \\(2\\) away from each index instead of halving it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INDEX:r4-D",
        "description": "Chose \\(21^{8}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies the bases and adds the halved indices; different bases cannot be combined like that.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Which number is equal to \\(5\\) to the power \\(−2\\)?",
    "options": [
      {
        "text": "\\(−25\\)",
        "correct": false,
        "feedback": "Chose \\(−25\\). The minus in the index does not make the answer negative; it turns the number over: \\(\\frac{1}{5^{2}}\\).",
        "misconceptionId": "G9-INDEX:r5-A"
      },
      {
        "text": "\\(\\frac{1}{25}\\)",
        "correct": true,
        "feedback": "Correct. \\(5^{−2} = \\frac{1}{5^{2}} = \\frac{1}{25}\\)."
      },
      {
        "text": "\\(−\\frac{1}{25}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{1}{25}\\). The number is turned over, but the minus has already been used doing that; no minus is left.",
        "misconceptionId": "G9-SIGN:r5-C"
      },
      {
        "text": "\\(\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{5}\\). It turns the number over but uses the base once; the index \\(2\\) squares it: \\(\\frac{1}{5^{2}}\\).",
        "misconceptionId": "G9-INDEX:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for evaluating a negative power without the sign slip.",
    "forward": "In a later chapter negative indices write very small quantities in standard form.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r5-A",
        "description": "Chose \\(−25\\)",
        "rootCause": "Exponent Rule Confused — The minus in the index does not make the answer negative; it turns the number over: \\(\\frac{1}{5^{2}}\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-SIGN:r5-C",
        "description": "Chose \\(−\\frac{1}{25}\\)",
        "rootCause": "Sign Error (Negative Numbers) — The number is turned over, but the minus has already been used doing that; no minus is left.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INDEX:r5-D",
        "description": "Chose \\(\\frac{1}{5}\\)",
        "rootCause": "Exponent Rule Confused — It turns the number over but uses the base once; the index \\(2\\) squares it: \\(\\frac{1}{5^{2}}\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "Every side of a square tile of area \\(98\\) cm² is multiplied by \\(\\sqrt{2}\\). Find the area of the larger tile.",
    "options": [
      {
        "text": "\\(196\\) cm²",
        "correct": true,
        "feedback": "Correct. The side is \\(\\sqrt{98} = 7\\sqrt{2}\\) cm; the new side is \\(\\sqrt{98} × \\sqrt{2} = \\sqrt{196}\\) cm. Area = \\((\\sqrt{196})^{2} = 196\\) cm². Quicker: each length grows by \\(\\sqrt{2}\\), so the area grows by \\((\\sqrt{2})^{2} = 2\\)."
      },
      {
        "text": "\\(100\\) cm²",
        "correct": false,
        "feedback": "Chose \\(100\\) cm². It adds \\(2\\) to the area instead of multiplying by \\(2\\).",
        "misconceptionId": "G9-OPSWAP:r6-B"
      },
      {
        "text": "\\(98\\sqrt{2}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(98\\sqrt{2}\\) cm². It multiplies the area by \\(\\sqrt{2}\\); each side grows by \\(\\sqrt{2}\\), so the area grows by \\((\\sqrt{2})^{2} = 2\\).",
        "misconceptionId": "G9-UNITS:r6-C"
      },
      {
        "text": "\\(392\\) cm²",
        "correct": false,
        "feedback": "Chose \\(392\\) cm². It multiplies the area by \\(2^{2} = 4\\), squaring the factor twice.",
        "misconceptionId": "G9-UNITS:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a new area when every length is multiplied by a root.",
    "forward": "In a later chapter area scale factors are the square of length scale factors in similar shapes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:r6-B",
        "description": "Chose \\(100\\) cm²",
        "rootCause": "Wrong Operation Substituted — It adds \\(2\\) to the area instead of multiplying by \\(2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-UNITS:r6-C",
        "description": "Chose \\(98\\sqrt{2}\\) cm²",
        "rootCause": "Unit Conversion Error — It multiplies the area by \\(\\sqrt{2}\\); each side grows by \\(\\sqrt{2}\\), so the area grows by \\((\\sqrt{2})^{2} = 2\\).",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      },
      {
        "misconceptionId": "G9-UNITS:r6-D",
        "description": "Chose \\(392\\) cm²",
        "rootCause": "Unit Conversion Error — It multiplies the area by \\(2^{2} = 4\\), squaring the factor twice.",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Multiply out \\((3 + \\sqrt{3})(3 + \\sqrt{3})\\) and simplify.",
    "options": [
      {
        "text": "\\(9 + 6\\sqrt{3}\\)",
        "correct": false,
        "feedback": "Chose \\(9 + 6\\sqrt{3}\\). The middle term is right, but \\((\\sqrt{3})^{2} = 3\\) still has to be added.",
        "misconceptionId": "G9-MIDDLE:r7-A"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). It squares the \\(3\\) as well, but \\((\\sqrt{3})^{2}\\) is \\(3\\), and the middle term is missing too.",
        "misconceptionId": "G9-MIDDLE:r7-B"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). It squares each term and stops; the middle term \\(2 × 3 × \\sqrt{3}\\) is missing.",
        "misconceptionId": "G9-MIDDLE:r7-C"
      },
      {
        "text": "\\(12 + 6\\sqrt{3}\\)",
        "correct": true,
        "feedback": "Correct. \\((3 + \\sqrt{3})^{2} = 3^{2} + 2 × 3 × \\sqrt{3} + (\\sqrt{3})^{2} = 9 + 6\\sqrt{3} + 3 = 12 + 6\\sqrt{3}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for expanding a squared bracket with the middle term.",
    "forward": "In a later chapter the middle term of \\((a + b)^{2}\\) carries the cross products in identities.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:r7-A",
        "description": "Chose \\(9 + 6\\sqrt{3}\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — The middle term is right, but \\((\\sqrt{3})^{2} = 3\\) still has to be added.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-MIDDLE:r7-B",
        "description": "Chose \\(18\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — It squares the \\(3\\) as well, but \\((\\sqrt{3})^{2}\\) is \\(3\\), and the middle term is missing too.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-MIDDLE:r7-C",
        "description": "Chose \\(12\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — It squares each term and stops; the middle term \\(2 × 3 × \\sqrt{3}\\) is missing.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "Estimate \\(\\sqrt{93} + \\sqrt{74}\\), giving the nearest whole number.",
    "options": [
      {
        "text": "\\(18\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{93}\\) is between \\(9\\) and \\(10\\), about \\(9.6\\); \\(\\sqrt{74}\\) is between \\(8\\) and \\(9\\), about \\(8.6\\). The total is about \\(18.2\\), so the nearest whole number is \\(18\\)."
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). It rounds each root up to the next whole number, \\(10 + 9\\).",
        "misconceptionId": "G9-NUMSET:r8-B"
      },
      {
        "text": "\\(83\\)",
        "correct": false,
        "feedback": "Chose \\(83\\). It puts both numbers under one root as a product, \\(\\sqrt{93 × 74} ≈ 83\\), instead of adding the two roots.",
        "misconceptionId": "G9-OPSWAP:r8-C"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). It rounds each root down to a whole number, \\(9 + 8\\), and loses the parts after the point.",
        "misconceptionId": "G9-NUMSET:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for estimating a sum of two square roots.",
    "forward": "In a later chapter estimating roots checks the size of answers from Pythagoras.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:r8-B",
        "description": "Chose \\(19\\)",
        "rootCause": "Number Set Classification Confused — It rounds each root up to the next whole number, \\(10 + 9\\).",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-OPSWAP:r8-C",
        "description": "Chose \\(83\\)",
        "rootCause": "Wrong Operation Substituted — It puts both numbers under one root as a product, \\(\\sqrt{93 × 74} ≈ 83\\), instead of adding the two roots.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-NUMSET:r8-D",
        "description": "Chose \\(17\\)",
        "rootCause": "Number Set Classification Confused — It rounds each root down to a whole number, \\(9 + 8\\), and loses the parts after the point.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "A tape measure shows whole centimetres at \\(4\\) cm and \\(5\\) cm, with a mark at every millimetre. How many millimetre marks lie strictly between the two centimetre marks?",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). It takes the ten gaps and removes both end marks, \\(10 − 2\\). The ten gaps are already between the marks: with the two centimetre marks there are \\(11\\) marks in all, and \\(11 − 2 = 9\\) lie strictly between.",
        "misconceptionId": "G9-COUNT:r9-A"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). It counts the ten gaps between the marks, not the nine marks strictly between.",
        "misconceptionId": "G9-COUNT:r9-B"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). It counts both centimetre marks in, although the question says strictly between.",
        "misconceptionId": "G9-COUNT:r9-C"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. Between \\(4\\) cm and \\(5\\) cm the millimetre marks sit at \\(41\\) mm to \\(49\\) mm: \\(9\\) marks."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the marks or whole numbers inside an interval.",
    "forward": "In a later chapter scale readings become coordinates read off an axis.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:r9-A",
        "description": "Chose \\(8\\)",
        "rootCause": "Counting Off-By-One — It takes the ten gaps and removes both end marks, \\(10 − 2\\).",
        "remediation": "The ten gaps are already between the marks: with the two centimetre marks there are \\(11\\) marks in all, and \\(11 − 2 = 9\\) lie strictly between."
      },
      {
        "misconceptionId": "G9-COUNT:r9-B",
        "description": "Chose \\(10\\)",
        "rootCause": "Counting Off-By-One — It counts the ten gaps between the marks, not the nine marks strictly between.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-COUNT:r9-C",
        "description": "Chose \\(11\\)",
        "rootCause": "Counting Off-By-One — It counts both centimetre marks in, although the question says strictly between.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "Find the least whole number \\(n\\) such that \\(0.090909\\ldots × n &gt; 2\\).",
    "options": [
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). It finds where \\(n × 0.090909\\ldots\\) equals \\(2\\); at \\(n = 22\\) the product is exactly \\(2\\), not greater.",
        "misconceptionId": "G9-OTHER:r10-A"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). It turns the inequality round and finds the largest \\(n\\) for which the product is less than \\(2\\).",
        "misconceptionId": "G9-ROUND:r10-B"
      },
      {
        "text": "\\(23\\)",
        "correct": true,
        "feedback": "Correct. \\(0.090909\\ldots = \\frac{1}{11}\\), so the condition is \\(\\frac{n}{11} &gt; 2\\), that is \\(n &gt; 22\\). The smallest whole number is \\(23\\); at \\(n = 22\\) the product is exactly \\(2\\)."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). It rounds \\(0.090909\\ldots\\) to \\(0.1\\) before dividing.",
        "misconceptionId": "G9-ROUND:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the least whole number for an inequality with a recurring decimal.",
    "forward": "In a later chapter the least whole number that passes a bound is found the same way for inequalities.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r10-A",
        "description": "Chose \\(22\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It finds where \\(n × 0.090909\\ldots\\) equals \\(2\\); at \\(n = 22\\) the product is exactly \\(2\\), not greater.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-ROUND:r10-B",
        "description": "Chose \\(21\\)",
        "rootCause": "Rounding or Significant Figures Error — It turns the inequality round and finds the largest \\(n\\) for which the product is less than \\(2\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-ROUND:r10-D",
        "description": "Chose \\(20\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds \\(0.090909\\ldots\\) to \\(0.1\\) before dividing.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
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
  title: "Real Numbers, Indices and Surds — Speed & Strategy",
  subtitle: "Grade 9 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every real numbers, indices and surds cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick one-step questions that should take well under a minute; others are longer problems that can take three or four minutes, so plan your time. Four of the quick-looking questions are traps: they hide a common pitfall, so read each one carefully before you answer. The last four diagnostic questions and the re-check are not timed. If a question is eating your time, mark it, move on, and come back. A wrong answer here shows which pitfalls still catch you, so it is useful information.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1800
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
