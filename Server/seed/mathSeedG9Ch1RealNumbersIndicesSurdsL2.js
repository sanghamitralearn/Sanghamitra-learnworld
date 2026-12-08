// Real Numbers, Indices and Surds — Grade 9, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch01-real-numbers-indices-surds-level-2.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch1RealNumbersIndicesSurdsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-1-real-numbers-indices-surds";
const CHAPTER_NAME = "Real Numbers, Indices and Surds";
const LEVEL = 2;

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
    "question": "Which list shows these fractions in order, smallest first: \\(\\frac{1}{3}\\), \\(\\frac{2}{7}\\), \\(\\frac{5}{12}\\)?",
    "options": [
      {
        "text": "\\(\\frac{2}{7}\\), \\(\\frac{1}{3}\\), \\(\\frac{5}{12}\\)",
        "correct": true,
        "feedback": "Correct. Over a common denominator \\(84\\): \\(\\frac{1}{3} = \\frac{28}{84}\\), \\(\\frac{2}{7} = \\frac{24}{84}\\), \\(\\frac{5}{12} = \\frac{35}{84}\\). Smallest first: \\(\\frac{2}{7}\\), \\(\\frac{1}{3}\\), \\(\\frac{5}{12}\\)."
      },
      {
        "text": "\\(\\frac{5}{12}\\), \\(\\frac{1}{3}\\), \\(\\frac{2}{7}\\)",
        "correct": false,
        "feedback": "Put the fractions in order from largest to smallest, giving \\(\\frac{5}{12}\\), \\(\\frac{1}{3}\\), \\(\\frac{2}{7}\\). The question asks for smallest first.",
        "misconceptionId": "G9-WRONGQ:w1-B"
      },
      {
        "text": "\\(\\frac{1}{3}\\), \\(\\frac{2}{7}\\), \\(\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Put the fractions in order of their tops, giving \\(\\frac{1}{3}\\), \\(\\frac{2}{7}\\), \\(\\frac{5}{12}\\). A bigger top does not make a bigger fraction: compare using a common denominator.",
        "misconceptionId": "G9-FRACTION:w1-C"
      },
      {
        "text": "\\(\\frac{5}{12}\\), \\(\\frac{2}{7}\\), \\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Put the fractions in order of their bottoms (biggest bottom first), giving \\(\\frac{5}{12}\\), \\(\\frac{2}{7}\\), \\(\\frac{1}{3}\\). A bigger bottom does not make a bigger fraction: compare using a common denominator.",
        "misconceptionId": "G9-FRACTION:w1-D"
      }
    ],
    "retryHint": "Write every fraction with the same bottom number, or change each to a decimal, then compare.",
    "backward": "Comparing fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter ordering values by size is how solutions of inequalities are compared.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w1-B",
        "description": "Chose \\(\\frac{5}{12}\\), \\(\\frac{1}{3}\\), \\(\\frac{2}{7}\\)",
        "rootCause": "Wrong Value Reported — Put the fractions in order from largest to smallest, giving \\(\\frac{5}{12}\\), \\(\\frac{1}{3}\\), \\(\\frac{2}{7}\\).",
        "remediation": "The question asks for smallest first."
      },
      {
        "misconceptionId": "G9-FRACTION:w1-C",
        "description": "Chose \\(\\frac{1}{3}\\), \\(\\frac{2}{7}\\), \\(\\frac{5}{12}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Put the fractions in order of their tops, giving \\(\\frac{1}{3}\\), \\(\\frac{2}{7}\\), \\(\\frac{5}{12}\\).",
        "remediation": "A bigger top does not make a bigger fraction: compare using a common denominator."
      },
      {
        "misconceptionId": "G9-FRACTION:w1-D",
        "description": "Chose \\(\\frac{5}{12}\\), \\(\\frac{2}{7}\\), \\(\\frac{1}{3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Put the fractions in order of their bottoms (biggest bottom first), giving \\(\\frac{5}{12}\\), \\(\\frac{2}{7}\\), \\(\\frac{1}{3}\\).",
        "remediation": "A bigger bottom does not make a bigger fraction: compare using a common denominator."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "What is the value of \\((\\frac{5}{6})^{−2}\\)?",
    "options": [
      {
        "text": "\\(\\frac{25}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{25}{6}\\), ignoring the minus sign in the power and squaring only the top. A negative power flips the fraction, and the power applies to top and bottom: \\((\\frac{6}{5})^{2} = \\frac{36}{25}\\).",
        "misconceptionId": "G9-INDEX:w2-A"
      },
      {
        "text": "\\(\\frac{36}{25}\\)",
        "correct": true,
        "feedback": "Correct. \\((\\frac{5}{6})^{−2} = (\\frac{6}{5})^{2} = \\frac{36}{25}\\)."
      },
      {
        "text": "\\(\\frac{6}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{5}\\), flipping the fraction but forgetting the power \\(2\\). After flipping, raise the whole fraction to the power \\(2\\).",
        "misconceptionId": "G9-INDEX:w2-C"
      },
      {
        "text": "\\(−\\frac{5}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{5}{3}\\), multiplying \\((\\frac{5}{6})\\) by \\(−2\\). A power is repeated multiplication, not a product with the power.",
        "misconceptionId": "G9-WRONGOP:w2-D"
      }
    ],
    "retryHint": "Flip the fraction to remove the negative sign from the power, then apply the power to the top and the bottom.",
    "backward": "Taking the reciprocal of a fraction, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter negative indices write very small numbers in standard form.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w2-A",
        "description": "Chose \\(\\frac{25}{6}\\)",
        "rootCause": "Exponent Rule Confused — Ignoring the minus sign in the power and squaring only the top.",
        "remediation": "A negative power flips the fraction, and the power applies to top and bottom: \\((\\frac{6}{5})^{2} = \\frac{36}{25}\\)."
      },
      {
        "misconceptionId": "G9-INDEX:w2-C",
        "description": "Chose \\(\\frac{6}{5}\\)",
        "rootCause": "Exponent Rule Confused — Flipping the fraction but forgetting the power \\(2\\).",
        "remediation": "After flipping, raise the whole fraction to the power \\(2\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:w2-D",
        "description": "Chose \\(−\\frac{5}{3}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying \\((\\frac{5}{6})\\) by \\(−2\\).",
        "remediation": "A power is repeated multiplication, not a product with the power."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "Which of these fractions can be written as a decimal that stops?",
    "options": [
      {
        "text": "\\(\\frac{5}{18}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{18}\\). The bottom, \\(18\\), has a factor of \\(3\\) that does not cancel, so the decimal recurs.",
        "misconceptionId": "G9-NUMSET:w3-A"
      },
      {
        "text": "\\(\\frac{7}{30}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{30}\\). The bottom, \\(30\\), is a multiple of \\(10\\), which can mislead. \\(\\frac{7}{30}\\) cannot be simplified, and a factor of \\(3\\) stays in the bottom, so the decimal recurs.",
        "misconceptionId": "G9-FRACTION:w3-B"
      },
      {
        "text": "\\(\\frac{21}{60}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{21}{60}\\) simplifies to \\(\\frac{7}{20}\\). The bottom \\(20\\) is made only of \\(2s\\) and \\(5s\\), so the decimal terminates. The other fractions keep a factor of \\(3\\) in the bottom after simplifying."
      },
      {
        "text": "\\(\\frac{7}{15}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{15}\\). The bottom, \\(15\\), has a factor of \\(3\\) that does not cancel, so the decimal recurs.",
        "misconceptionId": "G9-NUMSET:w3-D"
      }
    ],
    "retryHint": "Simplify each fraction first, then look at the prime factors of the bottom number.",
    "backward": "The decimals that different denominators give, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter you decide whether a fraction in an equation gives a terminating decimal.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:w3-A",
        "description": "Chose \\(\\frac{5}{18}\\)",
        "rootCause": "Number Set Classification Confused — The bottom, \\(18\\), has a factor of \\(3\\) that does not cancel, so the decimal recurs.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-FRACTION:w3-B",
        "description": "Chose \\(\\frac{7}{30}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — The bottom, \\(30\\), is a multiple of \\(10\\), which can mislead.",
        "remediation": "\\(\\frac{7}{30}\\) cannot be simplified, and a factor of \\(3\\) stays in the bottom, so the decimal recurs."
      },
      {
        "misconceptionId": "G9-NUMSET:w3-D",
        "description": "Chose \\(\\frac{7}{15}\\)",
        "rootCause": "Number Set Classification Confused — The bottom, \\(15\\), has a factor of \\(3\\) that does not cancel, so the decimal recurs.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Write \\(2\\sqrt{54}\\) in the form \\(a\\sqrt{b}\\) (\\(a\\), \\(b\\) integers, \\(b\\) as small as possible).",
    "options": [
      {
        "text": "\\(6\\sqrt{6}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{54} = 3\\sqrt{6}\\), so \\(2\\sqrt{54} = 2 × 3\\sqrt{6} = 6\\sqrt{6}\\)."
      },
      {
        "text": "\\(18\\sqrt{6}\\)",
        "correct": false,
        "feedback": "Chose \\(18\\sqrt{6}\\), using \\(9\\) instead of its root \\(3\\). Only the root of the square factor goes outside.",
        "misconceptionId": "G9-WRONGOP:w4-B"
      },
      {
        "text": "\\(3\\sqrt{6}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\sqrt{6}\\), simplifying \\(\\sqrt{54}\\) but then leaving out the \\(2\\) in front. The \\(2\\) still multiplies the result: \\(2 × 3 = 6\\).",
        "misconceptionId": "G9-CANCEL:w4-C"
      },
      {
        "text": "\\(5\\sqrt{6}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\sqrt{6}\\), adding the \\(2\\) and the \\(3\\). The \\(2\\) in front multiplies the root: \\(2 × 3 = 6\\).",
        "misconceptionId": "G9-WRONGOP:w4-D"
      }
    ],
    "retryHint": "Simplify \\(\\sqrt{54}\\) first, then multiply the whole numbers outside.",
    "backward": "Square factors of whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter simplest surd form is the expected form for exact answers.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w4-B",
        "description": "Chose \\(18\\sqrt{6}\\)",
        "rootCause": "Wrong Operation Substituted — Using \\(9\\) instead of its root \\(3\\).",
        "remediation": "Only the root of the square factor goes outside."
      },
      {
        "misconceptionId": "G9-CANCEL:w4-C",
        "description": "Chose \\(3\\sqrt{6}\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Simplifying \\(\\sqrt{54}\\) but then leaving out the \\(2\\) in front.",
        "remediation": "The \\(2\\) still multiplies the result: \\(2 × 3 = 6\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:w4-D",
        "description": "Chose \\(5\\sqrt{6}\\)",
        "rootCause": "Wrong Operation Substituted — Adding the \\(2\\) and the \\(3\\).",
        "remediation": "The \\(2\\) in front multiplies the root: \\(2 × 3 = 6\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "Between which two consecutive whole numbers does \\(\\sqrt{20}\\) lie?",
    "options": [
      {
        "text": "\\(5\\) and \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) and \\(6\\). \\(5^{2} = 25\\) is already bigger than \\(20\\), so \\(\\sqrt{20}\\) is smaller than \\(5\\) and cannot lie above it.",
        "misconceptionId": "G9-COMPARE:w5-A"
      },
      {
        "text": "\\(4\\) and \\(5\\)",
        "correct": true,
        "feedback": "Correct. \\(4^{2} = 16\\) and \\(5^{2} = 25\\), and \\(16 &lt; 20 &lt; 25\\), so \\(4 &lt; \\sqrt{20} &lt; 5\\)."
      },
      {
        "text": "\\(3\\) and \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) and \\(4\\). \\(4^{2} = 16\\) is already smaller than \\(20\\), so \\(\\sqrt{20}\\) is bigger than \\(4\\) and cannot lie below it.",
        "misconceptionId": "G9-COMPARE:w5-C"
      },
      {
        "text": "\\(16\\) and \\(25\\)",
        "correct": false,
        "feedback": "Chose \\(16\\) and \\(25\\), which are the two perfect squares around \\(20\\). The question asks about \\(\\sqrt{20}\\), so give the square roots of those: \\(4\\) and \\(5\\).",
        "misconceptionId": "G9-WRONGQ:w5-D"
      }
    ],
    "retryHint": "Find the perfect squares just below and just above the number under the root.",
    "backward": "Estimating a square root between two whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use the same skill again for finding which consecutive integers a square root lies between.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:w5-A",
        "description": "Chose \\(5\\) and \\(6\\)",
        "rootCause": "Values Not Actually Compared — \\(5^{2} = 25\\) is already bigger than \\(20\\), so \\(\\sqrt{20}\\) is smaller than \\(5\\) and cannot lie above it.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-COMPARE:w5-C",
        "description": "Chose \\(3\\) and \\(4\\)",
        "rootCause": "Values Not Actually Compared — \\(4^{2} = 16\\) is already smaller than \\(20\\), so \\(\\sqrt{20}\\) is bigger than \\(4\\) and cannot lie below it.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-WRONGQ:w5-D",
        "description": "Chose \\(16\\) and \\(25\\)",
        "rootCause": "Wrong Value Reported — They are the two perfect squares around \\(20\\).",
        "remediation": "The question asks about \\(\\sqrt{20}\\), so give the square roots of those: \\(4\\) and \\(5\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "How many of these numbers are integers? \\(−\\frac{27}{9}\\), \\(\\frac{12}{4}\\), \\(\\frac{7}{2}\\), \\(−4\\), \\(9\\), \\(−7\\)",
    "options": [
      {
        "text": "\\(5\\) numbers",
        "correct": true,
        "feedback": "Correct. The integers are \\(−4\\), \\(−7\\), \\(9\\), together with \\(−\\frac{27}{9} = −3\\) and \\(\\frac{12}{4} = 3\\). That makes \\(5\\) numbers."
      },
      {
        "text": "\\(1\\) number",
        "correct": false,
        "feedback": "Chose \\(1\\) number. Counted the numbers that are not integers, \\(1\\), instead of the ones that are. The question asks how many are integers.",
        "misconceptionId": "G9-COUNT:w6-B"
      },
      {
        "text": "\\(3\\) numbers",
        "correct": false,
        "feedback": "Chose \\(3\\) numbers. Counted only the numbers written without a fraction bar, \\(3\\). But a fraction such as \\(−\\frac{27}{9}\\) simplifies to \\(−3\\), which is an integer, so it counts too.",
        "misconceptionId": "G9-FRACTION:w6-C"
      },
      {
        "text": "\\(4\\) numbers",
        "correct": false,
        "feedback": "Chose \\(4\\) numbers, leaving out \\(−\\frac{27}{9}\\). It looks like a fraction, but \\(−27 ÷ 9 = −3\\) is an integer.",
        "misconceptionId": "G9-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "Simplify each fraction first. A number is an integer when it equals a whole number or a negative whole number.",
    "backward": "Integers, decimals and negative numbers, from earlier years.",
    "forward": "In a later chapter you list the integers that satisfy an inequality.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:w6-B",
        "description": "Chose \\(1\\) number",
        "rootCause": "Counting Off-By-One — Counted the numbers that are not integers, \\(1\\), instead of the ones that are.",
        "remediation": "The question asks how many are integers."
      },
      {
        "misconceptionId": "G9-FRACTION:w6-C",
        "description": "Chose \\(3\\) numbers",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Counted only the numbers written without a fraction bar, \\(3\\).",
        "remediation": "But a fraction such as \\(−\\frac{27}{9}\\) simplifies to \\(−3\\), which is an integer, so it counts too."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w6-D",
        "description": "Chose \\(4\\) numbers",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Leaving out \\(−\\frac{27}{9}\\).",
        "remediation": "It looks like a fraction, but \\(−27 ÷ 9 = −3\\) is an integer."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Write \\(8^{3} × 2^{5}\\) as a single power of \\(2\\).",
    "options": [
      {
        "text": "\\(16^{8}\\)",
        "correct": false,
        "feedback": "Chose \\(16^{8}\\), adding the powers and multiplying the bases \\(8 × 2\\). The base stays \\(2\\) once both are written with the same base.",
        "misconceptionId": "G9-INDEX:w7-A"
      },
      {
        "text": "\\(2^{14}\\)",
        "correct": true,
        "feedback": "Correct. \\(8 = 2^{3}\\), so \\(8^{3} = 2^{3×3} = 2^{9}\\). Then \\(2^{9} × 2^{5} = 2^{14}\\)."
      },
      {
        "text": "\\(2^{15}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{15}\\), multiplying the powers \\(3 × 5\\) without changing \\(8\\) to a power of \\(2\\). Write \\(8^{3}\\) as \\(2^{9}\\) first, then add the powers: \\(9 + 5 = 14\\).",
        "misconceptionId": "G9-INDEX:w7-C"
      },
      {
        "text": "\\(2^{8}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{8}\\), adding the powers \\(3 + 5\\) without changing \\(8\\) to a power of \\(2\\). \\(8 = 2^{3}\\), so \\(8^{3} = 2^{9}\\).",
        "misconceptionId": "G9-INDEX:w7-D"
      }
    ],
    "retryHint": "First write \\(8\\) as a power of \\(2\\), then use the laws of indices.",
    "backward": "Writing a number as a power of a smaller base, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter matching bases is the way into exponential equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w7-A",
        "description": "Chose \\(16^{8}\\)",
        "rootCause": "Exponent Rule Confused — Adding the powers and multiplying the bases \\(8 × 2\\).",
        "remediation": "The base stays \\(2\\) once both are written with the same base."
      },
      {
        "misconceptionId": "G9-INDEX:w7-C",
        "description": "Chose \\(2^{15}\\)",
        "rootCause": "Exponent Rule Confused — Multiplying the powers \\(3 × 5\\) without changing \\(8\\) to a power of \\(2\\).",
        "remediation": "Write \\(8^{3}\\) as \\(2^{9}\\) first, then add the powers: \\(9 + 5 = 14\\)."
      },
      {
        "misconceptionId": "G9-INDEX:w7-D",
        "description": "Chose \\(2^{8}\\)",
        "rootCause": "Exponent Rule Confused — Adding the powers \\(3 + 5\\) without changing \\(8\\) to a power of \\(2\\).",
        "remediation": "\\(8 = 2^{3}\\), so \\(8^{3} = 2^{9}\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Simplify \\(\\sqrt{54} + \\sqrt{150}\\).",
    "options": [
      {
        "text": "\\(8\\sqrt{12}\\)",
        "correct": false,
        "feedback": "Chose \\(8\\sqrt{12}\\), combining the numbers in front but also adding the numbers under the roots \\((6 + 6)\\). After simplifying, both roots are \\(\\sqrt{6}\\), and that part stays the same.",
        "misconceptionId": "G9-SURD:w8-A"
      },
      {
        "text": "\\(15\\sqrt{6}\\)",
        "correct": false,
        "feedback": "Chose \\(15\\sqrt{6}\\), multiplying \\(3 × 5\\). After simplifying, the surds are like surds, so only the numbers in front combine: \\(3 + 5 = 8\\).",
        "misconceptionId": "G9-WRONGOP:w8-B"
      },
      {
        "text": "\\(\\sqrt{204}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{204}\\), adding the numbers under the roots. Roots cannot be combined like that: simplify each one first.",
        "misconceptionId": "G9-SURD:w8-C"
      },
      {
        "text": "\\(8\\sqrt{6}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{54} = 3\\sqrt{6}\\) and \\(\\sqrt{150} = 5\\sqrt{6}\\), so \\(\\sqrt{54} + \\sqrt{150} = (3 + 5)\\sqrt{6} = 8\\sqrt{6}\\)."
      }
    ],
    "retryHint": "Simplify each root first. If the surds then match, combine the numbers in front.",
    "backward": "Collecting like terms, from earlier years.",
    "forward": "In a later chapter collecting like surds tidies exact answers from Pythagoras.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:w8-A",
        "description": "Chose \\(8\\sqrt{12}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — Combining the numbers in front but also adding the numbers under the roots \\((6 + 6)\\).",
        "remediation": "After simplifying, both roots are \\(\\sqrt{6}\\), and that part stays the same."
      },
      {
        "misconceptionId": "G9-WRONGOP:w8-B",
        "description": "Chose \\(15\\sqrt{6}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying \\(3 × 5\\).",
        "remediation": "After simplifying, the surds are like surds, so only the numbers in front combine: \\(3 + 5 = 8\\)."
      },
      {
        "misconceptionId": "G9-SURD:w8-C",
        "description": "Chose \\(\\sqrt{204}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — Adding the numbers under the roots.",
        "remediation": "Roots cannot be combined like that: simplify each one first."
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
    "question": "Gita works out \\(5^{4} × 5^{2} ÷ 5^{3}\\) in three steps. Step 1 gives \\(5^{4} × 5^{2} = 5^{6}\\), then step 2 gives \\(5^{6} ÷ 5^{3} = 5^{3}\\), then step 3 gives \\(5^{3} = 125\\). Where does the working first go wrong?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is correct: step 1: multiplying powers of the same base adds the powers, \\(4 + 2 = 6\\); step 2: dividing subtracts the powers, \\(6 − 3 = 3\\); step 3: \\(5^{3}\\) means \\(5\\) multiplied by itself \\(3\\) times, which is \\(125\\)."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct: multiplying powers of the same base adds the powers, \\(4 + 2 = 6\\).",
        "misconceptionId": "G9-STEP:d1-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is correct: \\(5^{3}\\) means \\(5\\) multiplied by itself \\(3\\) times, which is \\(125\\).",
        "misconceptionId": "G9-STEP:d1-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct: dividing subtracts the powers, \\(6 − 3 = 3\\).",
        "misconceptionId": "G9-STEP:d1-D"
      }
    ],
    "backward": "Checking a calculation with powers line by line, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in finding the first wrong line in a worked index calculation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d1-B",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: multiplying powers of the same base adds the powers, \\(4 + 2 = 6\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d1-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: \\(5^{3}\\) means \\(5\\) multiplied by itself \\(3\\) times, which is \\(125\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d1-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: dividing subtracts the powers, \\(6 − 3 = 3\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "A ruler is marked in millimetres. How many of its millimetre marks sit strictly inside the gap from the \\(6\\) cm label to the \\(7\\) cm label?",
    "options": [
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). It counts both centimetre marks in, although the question says strictly between.",
        "misconceptionId": "G9-COUNT:d2-A"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). It takes the ten gaps and removes both end marks, \\(10 − 2\\). The ten gaps are already between the marks: with the two centimetre marks there are \\(11\\) marks in all, and \\(11 − 2 = 9\\) lie strictly between.",
        "misconceptionId": "G9-COUNT:d2-B"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. Between \\(6\\) cm and \\(7\\) cm the millimetre marks sit at \\(61\\) mm to \\(69\\) mm: \\(9\\) marks."
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). It counts the ten gaps between the marks, not the nine marks strictly between.",
        "misconceptionId": "G9-COUNT:d2-D"
      }
    ],
    "backward": "Reading values between marks on a scale, from earlier years.",
    "forward": "Later in this chapter the same skill returns in counting the marks or whole numbers inside an interval.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:d2-A",
        "description": "Chose \\(11\\)",
        "rootCause": "Counting Off-By-One — It counts both centimetre marks in, although the question says strictly between.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-COUNT:d2-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Counting Off-By-One — It takes the ten gaps and removes both end marks, \\(10 − 2\\).",
        "remediation": "The ten gaps are already between the marks: with the two centimetre marks there are \\(11\\) marks in all, and \\(11 − 2 = 9\\) lie strictly between."
      },
      {
        "misconceptionId": "G9-COUNT:d2-D",
        "description": "Chose \\(10\\)",
        "rootCause": "Counting Off-By-One — It counts the ten gaps between the marks, not the nine marks strictly between.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "Write \\(3^{\\frac{5}{2}}\\) in the form \\(p\\sqrt{q}\\) (\\(p\\), \\(q\\) integers, \\(q\\) as small as possible).",
    "options": [
      {
        "text": "\\(5\\sqrt{3}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\sqrt{3}\\), using the top of the fraction \\(5\\) as a number in front. The power \\(\\frac{5}{2}\\) means a square root and a power \\(5\\).",
        "misconceptionId": "G9-FRACTION:d3-A"
      },
      {
        "text": "\\(9\\sqrt{3}\\)",
        "correct": true,
        "feedback": "Correct. \\(3^{\\frac{5}{2}} = (\\sqrt{3})^{5} = 3^{2} × \\sqrt{3} = 9\\sqrt{3}\\)."
      },
      {
        "text": "\\(243\\)",
        "correct": false,
        "feedback": "Chose \\(243\\), using only the top of the fraction as a power and ignoring the square root from the bottom.",
        "misconceptionId": "G9-INDEX:d3-C"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\), multiplying \\(3\\) by \\(5\\). A fractional power is not a multiplication.",
        "misconceptionId": "G9-WRONGOP:d3-D"
      }
    ],
    "backward": "Square roots as the inverse of squaring, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you use powers such as \\(x^{\\frac{1}{2}}\\) in formulas for areas and scaling.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d3-A",
        "description": "Chose \\(5\\sqrt{3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Using the top of the fraction \\(5\\) as a number in front.",
        "remediation": "The power \\(\\frac{5}{2}\\) means a square root and a power \\(5\\)."
      },
      {
        "misconceptionId": "G9-INDEX:d3-C",
        "description": "Chose \\(243\\)",
        "rootCause": "Exponent Rule Confused — Using only the top of the fraction as a power and ignoring the square root from the bottom.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-WRONGOP:d3-D",
        "description": "Chose \\(15\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying \\(3\\) by \\(5\\).",
        "remediation": "A fractional power is not a multiplication."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Write \\(\\frac{10}{\\sqrt{3}}\\) with a whole-number denominator, in simplest form.",
    "options": [
      {
        "text": "\\(\\frac{10\\sqrt{3}}{3}\\)",
        "correct": true,
        "feedback": "Correct. Multiply top and bottom by \\(\\sqrt{3}\\): \\(\\frac{10}{\\sqrt{3}} = \\frac{10\\sqrt{3}}{3}\\)."
      },
      {
        "text": "\\(30\\sqrt{3}\\)",
        "correct": false,
        "feedback": "Chose \\(30\\sqrt{3}\\), multiplying by \\(3\\) where you should divide by \\(3\\). After multiplying top and bottom by \\(\\sqrt{3}\\), the bottom is \\(3\\).",
        "misconceptionId": "G9-WRONGOP:d4-B"
      },
      {
        "text": "\\(\\frac{10}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{3}\\), cancelling the root away. The top is multiplied by \\(\\sqrt{3}\\), so the root stays on the top: \\(10\\sqrt{3} ÷ 3\\).",
        "misconceptionId": "G9-SURD:d4-C"
      },
      {
        "text": "\\(10\\sqrt{3}\\)",
        "correct": false,
        "feedback": "Chose \\(10\\sqrt{3}\\), multiplying the top by \\(\\sqrt{3}\\) but not dividing by the \\(3\\) from \\(\\sqrt{3} × \\sqrt{3}\\). The bottom becomes \\(3\\), so divide by \\(3\\).",
        "misconceptionId": "G9-FRACTION:d4-D"
      }
    ],
    "backward": "A square root times itself, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use the same skill again for rationalising a one-term denominator.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d4-B",
        "description": "Chose \\(30\\sqrt{3}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying by \\(3\\) where you should divide by \\(3\\).",
        "remediation": "After multiplying top and bottom by \\(\\sqrt{3}\\), the bottom is \\(3\\)."
      },
      {
        "misconceptionId": "G9-SURD:d4-C",
        "description": "Chose \\(\\frac{10}{3}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — Cancelling the root away.",
        "remediation": "The top is multiplied by \\(\\sqrt{3}\\), so the root stays on the top: \\(10\\sqrt{3} ÷ 3\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:d4-D",
        "description": "Chose \\(10\\sqrt{3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Multiplying the top by \\(\\sqrt{3}\\) but not dividing by the \\(3\\) from \\(\\sqrt{3} × \\sqrt{3}\\).",
        "remediation": "The bottom becomes \\(3\\), so divide by \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "Write the recurring decimal \\(0.363636\\ldots\\) as a fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{4}{11}\\)",
        "correct": true,
        "feedback": "Correct. Let \\(x = 0.363636\\ldots\\). Then \\(100x = 36.363636\\ldots\\), so \\(100x − x = 36\\), so \\(99x = 36\\) and \\(x = \\frac{36}{99} = \\frac{4}{11}\\)."
      },
      {
        "text": "\\(\\frac{9}{25}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{25}\\), which is the decimal \\(0.36\\) written as a fraction. It treats the decimal as if it stopped, but it keeps going, so the value is not exact.",
        "misconceptionId": "G9-OTHER:d5-B"
      },
      {
        "text": "\\(\\frac{11}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{4}\\), which is the correct fraction upside down. The decimal is less than \\(1\\), so the top must be smaller than the bottom.",
        "misconceptionId": "G9-FRACTION:d5-C"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), which is \\(\\frac{36}{9}\\) simplified: it uses a single \\(9\\) in the bottom although two digits repeat. Two repeating digits need \\(99\\) in the bottom.",
        "misconceptionId": "G9-CANCEL:d5-D"
      }
    ],
    "backward": "Multiplying by \\(10\\) or \\(100\\) and subtracting, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter you give exact fractions instead of rounded decimals.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d5-B",
        "description": "Chose \\(\\frac{9}{25}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It is the decimal \\(0.36\\) written as a fraction.",
        "remediation": "It treats the decimal as if it stopped, but it keeps going, so the value is not exact."
      },
      {
        "misconceptionId": "G9-FRACTION:d5-C",
        "description": "Chose \\(\\frac{11}{4}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It is the correct fraction upside down.",
        "remediation": "The decimal is less than \\(1\\), so the top must be smaller than the bottom."
      },
      {
        "misconceptionId": "G9-CANCEL:d5-D",
        "description": "Chose \\(4\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — It is \\(\\frac{36}{9}\\) simplified: it uses a single \\(9\\) in the bottom although two digits repeat.",
        "remediation": "Two repeating digits need \\(99\\) in the bottom."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "Between which two consecutive whole numbers does \\(5\\sqrt{48}\\) lie?",
    "options": [
      {
        "text": "\\(33\\) and \\(34\\)",
        "correct": false,
        "feedback": "Chose \\(33\\) and \\(34\\). \\(34^{2} = 1156\\) is already smaller than \\(1200 = 5^{2} × 48\\), so the value is above \\(34\\).",
        "misconceptionId": "G9-COMPARE:d6-A"
      },
      {
        "text": "\\(35\\) and \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(35\\) and \\(36\\), which is one interval too high. \\(35^{2} = 1225\\) is already bigger than \\(1200 = 5^{2} × 48\\).",
        "misconceptionId": "G9-COMPARE:d6-B"
      },
      {
        "text": "\\(34\\) and \\(35\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\sqrt{48} = \\sqrt{5^{2} × 48} = \\sqrt{1200}\\), and \\(34^{2} = 1156 &lt; 1200 &lt; 1225 = 35^{2}\\), so it lies between \\(34\\) and \\(35\\)."
      },
      {
        "text": "\\(30\\) and \\(31\\)",
        "correct": false,
        "feedback": "Chose \\(30\\) and \\(31\\), multiplying the whole numbers \\(5 × 6 = 30\\) only. \\(\\sqrt{48}\\) is not \\(6\\): it lies between \\(6\\) and \\(7\\), so \\(5\\sqrt{48}\\) is further along than \\(30\\).",
        "misconceptionId": "G9-NUMSET:d6-D"
      }
    ],
    "backward": "Estimating a square root and then multiplying it, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use the same skill again for finding which consecutive integers a square root lies between.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:d6-A",
        "description": "Chose \\(33\\) and \\(34\\)",
        "rootCause": "Values Not Actually Compared — \\(34^{2} = 1156\\) is already smaller than \\(1200 = 5^{2} × 48\\), so the value is above \\(34\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-COMPARE:d6-B",
        "description": "Chose \\(35\\) and \\(36\\)",
        "rootCause": "Values Not Actually Compared — It is one interval too high.",
        "remediation": "\\(35^{2} = 1225\\) is already bigger than \\(1200 = 5^{2} × 48\\)."
      },
      {
        "misconceptionId": "G9-NUMSET:d6-D",
        "description": "Chose \\(30\\) and \\(31\\)",
        "rootCause": "Number Set Classification Confused — Multiplying the whole numbers \\(5 × 6 = 30\\) only.",
        "remediation": "\\(\\sqrt{48}\\) is not \\(6\\): it lies between \\(6\\) and \\(7\\), so \\(5\\sqrt{48}\\) is further along than \\(30\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "Jaya adds \\(0.444\\ldots\\) and \\(0.111\\ldots\\), writing each as a fraction first, in three steps. Check each line against the one before it. Line \\(1\\) reads \\(0.444\\ldots = \\frac{4}{9}\\). Line \\(2\\) reads \\(0.111\\ldots = \\frac{1}{9}\\). Line \\(3\\) reads \\(\\frac{4}{9} + \\frac{1}{9} = \\frac{5}{18}\\). Which line is the first to go wrong?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Line \\(3\\) is wrong: fractions are combined over a common bottom, not by adding the tops and adding the bottoms; the result is \\(\\frac{5}{9}\\).",
        "misconceptionId": "G9-FRACTION:d7-A"
      },
      {
        "text": "Line \\(2\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\). Line \\(2\\) is correct: one repeating digit gives a \\(9\\) on the bottom: \\(0.111\\ldots = \\frac{1}{9}\\).",
        "misconceptionId": "G9-FRACTION:d7-B"
      },
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Line \\(1\\) is correct: one repeating digit gives a \\(9\\) on the bottom: \\(0.444\\ldots = \\frac{4}{9}\\).",
        "misconceptionId": "G9-FRACTION:d7-C"
      },
      {
        "text": "Line \\(3\\)",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) is where the working goes wrong: fractions are combined over a common bottom, not by adding the tops and adding the bottoms; the result is \\(\\frac{5}{9}\\). Every line before it is correct, so this is the first line that is false."
      }
    ],
    "backward": "Adding fractions that have the same denominator, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you use the same skill again for finding the first wrong line in a worked decimal calculation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d7-A",
        "description": "Chose There is no mistake",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Line \\(3\\) is wrong: fractions are combined over a common bottom, not by adding the tops and adding the bottoms; the result is \\(\\frac{5}{9}\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-FRACTION:d7-B",
        "description": "Chose Line \\(2\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Line \\(2\\) is correct: one repeating digit gives a \\(9\\) on the bottom: \\(0.111\\ldots = \\frac{1}{9}\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-FRACTION:d7-C",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Line \\(1\\) is correct: one repeating digit gives a \\(9\\) on the bottom: \\(0.444\\ldots = \\frac{4}{9}\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Simplify \\((5x^{3})^{3}\\).",
    "options": [
      {
        "text": "\\(15x^{9}\\)",
        "correct": false,
        "feedback": "Chose \\(15x^{9}\\), multiplying \\(5\\) by \\(3\\). Raising \\(5\\) to the power \\(3\\) means \\(5^{3} = 125\\), not \\(5 × 3\\).",
        "misconceptionId": "G9-WRONGOP:d8-A"
      },
      {
        "text": "\\(5x^{9}\\)",
        "correct": false,
        "feedback": "Chose \\(5x^{9}\\), raising only \\(x^{3}\\) to the power \\(3\\) and leaving the coefficient \\(5\\) alone. The power \\(3\\) applies to everything inside the bracket: \\(5^{3} = 125\\).",
        "misconceptionId": "G9-INDEX:d8-B"
      },
      {
        "text": "\\(125x^{6}\\)",
        "correct": false,
        "feedback": "Chose \\(125x^{6}\\), adding the powers \\(3 + 3\\). A power of a power multiplies: \\(3 × 3 = 9\\).",
        "misconceptionId": "G9-INDEX:d8-C"
      },
      {
        "text": "\\(125x^{9}\\)",
        "correct": true,
        "feedback": "Correct. \\((5x^{3})^{3} = 5^{3} × x^{3×3} = 125x^{9}\\)."
      }
    ],
    "backward": "Raising a product to a power, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in applying index laws to algebraic powers.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d8-A",
        "description": "Chose \\(15x^{9}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying \\(5\\) by \\(3\\).",
        "remediation": "Raising \\(5\\) to the power \\(3\\) means \\(5^{3} = 125\\), not \\(5 × 3\\)."
      },
      {
        "misconceptionId": "G9-INDEX:d8-B",
        "description": "Chose \\(5x^{9}\\)",
        "rootCause": "Exponent Rule Confused — Raising only \\(x^{3}\\) to the power \\(3\\) and leaving the coefficient \\(5\\) alone.",
        "remediation": "The power \\(3\\) applies to everything inside the bracket: \\(5^{3} = 125\\)."
      },
      {
        "misconceptionId": "G9-INDEX:d8-C",
        "description": "Chose \\(125x^{6}\\)",
        "rootCause": "Exponent Rule Confused — Adding the powers \\(3 + 3\\).",
        "remediation": "A power of a power multiplies: \\(3 × 3 = 9\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "The recurring decimal \\(0.888\\ldots\\) is multiplied by \\(45\\sqrt{10}\\). Which surd is the result, in simplest form?",
    "options": [
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\), working out \\((\\frac{8}{9}) × 45 = 40\\) and dropping the \\(\\sqrt{10}\\). The root stays in the answer.",
        "misconceptionId": "G9-SURD:d9-A"
      },
      {
        "text": "\\(45\\sqrt{10}\\)",
        "correct": false,
        "feedback": "Chose \\(45\\sqrt{10}\\), rounding \\(0.888\\ldots\\) up to \\(1\\). The recurring decimal \\(0.888\\ldots\\) equals \\(\\frac{8}{9}\\).",
        "misconceptionId": "G9-ROUND:d9-B"
      },
      {
        "text": "\\(40\\sqrt{10}\\)",
        "correct": true,
        "feedback": "Correct. \\(0.888\\ldots = \\frac{8}{9}\\), so \\(0.888\\ldots × 45\\sqrt{10} = (\\frac{8}{9}) × 45\\sqrt{10} = 40\\sqrt{10}\\)."
      },
      {
        "text": "\\(36\\sqrt{10}\\)",
        "correct": false,
        "feedback": "Chose \\(36\\sqrt{10}\\), using \\(0.8\\) as \\(\\frac{8}{10}\\). The recurring decimal \\(0.888\\ldots\\) equals \\(\\frac{8}{9}\\), not \\(\\frac{8}{10}\\).",
        "misconceptionId": "G9-NUMSET:d9-D"
      }
    ],
    "backward": "Recurring decimals as fractions, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter the same skill returns in converting a recurring decimal inside a larger calculation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:d9-A",
        "description": "Chose \\(40\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — Working out \\((\\frac{8}{9}) × 45 = 40\\) and dropping the \\(\\sqrt{10}\\).",
        "remediation": "The root stays in the answer."
      },
      {
        "misconceptionId": "G9-ROUND:d9-B",
        "description": "Chose \\(45\\sqrt{10}\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounding \\(0.888\\ldots\\) up to \\(1\\).",
        "remediation": "The recurring decimal \\(0.888\\ldots\\) equals \\(\\frac{8}{9}\\)."
      },
      {
        "misconceptionId": "G9-NUMSET:d9-D",
        "description": "Chose \\(36\\sqrt{10}\\)",
        "rootCause": "Number Set Classification Confused — Using \\(0.8\\) as \\(\\frac{8}{10}\\).",
        "remediation": "The recurring decimal \\(0.888\\ldots\\) equals \\(\\frac{8}{9}\\), not \\(\\frac{8}{10}\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "The part of the number line from \\(4\\) to \\(5\\) is divided into ten equal parts. Between which two of the new marks does \\(\\sqrt{20}\\) lie?",
    "options": [
      {
        "text": "\\(4.3\\) and \\(4.4\\)",
        "correct": false,
        "feedback": "Chose \\(4.3\\) and \\(4.4\\). \\((4.4)^{2} = 19.36\\) is still below \\(20\\), so \\(\\sqrt{20}\\) has already passed the mark \\(4.4\\).",
        "misconceptionId": "G9-OTHER:d10-A"
      },
      {
        "text": "\\(4.4\\) and \\(4.5\\)",
        "correct": true,
        "feedback": "Correct. \\((4.4)^{2} = 19.36\\) and \\((4.5)^{2} = 20.25\\); \\(20\\) lies between them, so \\(\\sqrt{20}\\) is between \\(4.4\\) and \\(4.5\\)."
      },
      {
        "text": "\\(4.2\\) and \\(4.3\\)",
        "correct": false,
        "feedback": "Chose \\(4.2\\) and \\(4.3\\), writing \\(\\sqrt{20} = 2\\sqrt{5}\\) but using \\(\\sqrt{5} ≈ 2.1\\), which is too small: \\(2.1^{2} = 4.41 &lt; 5\\).",
        "misconceptionId": "G9-OTHER:d10-C"
      },
      {
        "text": "\\(4.5\\) and \\(4.6\\)",
        "correct": false,
        "feedback": "Chose \\(4.5\\) and \\(4.6\\). \\((4.5)^{2} = 20.25\\) is above \\(20\\), so \\(\\sqrt{20}\\) comes before the mark \\(4.5\\).",
        "misconceptionId": "G9-OTHER:d10-D"
      }
    ],
    "backward": "Reading a number line between two marks, from earlier years.",
    "forward": "In a later chapter one-decimal-place estimates of roots check answers from Pythagoras.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d10-A",
        "description": "Chose \\(4.3\\) and \\(4.4\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — \\((4.4)^{2} = 19.36\\) is still below \\(20\\), so \\(\\sqrt{20}\\) has already passed the mark \\(4.4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d10-C",
        "description": "Chose \\(4.2\\) and \\(4.3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Writing \\(\\sqrt{20} = 2\\sqrt{5}\\) but using \\(\\sqrt{5} ≈ 2.1\\), which is too small: \\(2.1^{2} = 4.41 &lt; 5\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d10-D",
        "description": "Chose \\(4.5\\) and \\(4.6\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — \\((4.5)^{2} = 20.25\\) is above \\(20\\), so \\(\\sqrt{20}\\) comes before the mark \\(4.5\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Bilal simplifies \\(\\sqrt{96} + \\sqrt{24}\\) in three steps. Step 1 gives \\(\\sqrt{96} = 16\\sqrt{6}\\), then step 2 gives \\(\\sqrt{24} = 2\\sqrt{6}\\), then step 3 gives \\(16\\sqrt{6} + 2\\sqrt{6} = 18\\sqrt{6}\\). Where does the working first go wrong?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is correct: like surds add the numbers in front, \\(16 + 2 = 18\\).",
        "misconceptionId": "G9-STEP:d11-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: \\(\\sqrt{96} = \\sqrt{16 × 6} = 4\\sqrt{6}\\), because \\(\\sqrt{16} = 4\\), not \\(16\\).",
        "misconceptionId": "G9-STEP:d11-B"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Step 1 is where the working goes wrong: \\(\\sqrt{96} = \\sqrt{16 × 6} = 4\\sqrt{6}\\), because \\(\\sqrt{16} = 4\\), not \\(16\\). Everything after that step follows from the slip, so this is the step to mark as the first mistake."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct: \\(\\sqrt{24} = \\sqrt{4 × 6} = 2\\sqrt{6}\\).",
        "misconceptionId": "G9-STEP:d11-D"
      }
    ],
    "backward": "Collecting like terms, from earlier years.",
    "forward": "In a later chapter exact surd answers are checked line by line in the same way.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d11-A",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: like surds add the numbers in front, \\(16 + 2 = 18\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d11-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: \\(\\sqrt{96} = \\sqrt{16 × 6} = 4\\sqrt{6}\\), because \\(\\sqrt{16} = 4\\), not \\(16\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d11-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: \\(\\sqrt{24} = \\sqrt{4 × 6} = 2\\sqrt{6}\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "Which rational number is exactly halfway between \\(\\frac{1}{4}\\) and \\(\\frac{1}{2}\\)?",
    "options": [
      {
        "text": "\\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\), the smaller of the two fractions. Halfway lies between them, not at one of them.",
        "misconceptionId": "G9-COMPARE:d12-A"
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Added the tops and added the bottoms, giving \\(\\frac{1}{3}\\). That is not the halfway value: add the two fractions properly, then halve.",
        "misconceptionId": "G9-FRACTION:d12-B"
      },
      {
        "text": "\\(\\frac{3}{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(((\\frac{1}{4}) + (\\frac{1}{2})) ÷ 2 = \\frac{3}{4} ÷ 2 = \\frac{3}{8}\\)."
      },
      {
        "text": "\\(\\frac{1}{8}\\)",
        "correct": false,
        "feedback": "Halved the difference, giving \\(\\frac{1}{8}\\). That is half the gap between them, not the number halfway along. Add it to the smaller fraction, or average the pair.",
        "misconceptionId": "G9-WRONGQ:d12-D"
      }
    ],
    "backward": "Adding and halving fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter you find the midpoint of a line segment in coordinate geometry.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:d12-A",
        "description": "Chose \\(\\frac{1}{4}\\)",
        "rootCause": "Values Not Actually Compared — The smaller of the two fractions.",
        "remediation": "Halfway lies between them, not at one of them."
      },
      {
        "misconceptionId": "G9-FRACTION:d12-B",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Added the tops and added the bottoms, giving \\(\\frac{1}{3}\\).",
        "remediation": "That is not the halfway value: add the two fractions properly, then halve."
      },
      {
        "misconceptionId": "G9-WRONGQ:d12-D",
        "description": "Chose \\(\\frac{1}{8}\\)",
        "rootCause": "Wrong Value Reported — Halved the difference, giving \\(\\frac{1}{8}\\).",
        "remediation": "That is half the gap between them, not the number halfway along. Add it to the smaller fraction, or average the pair."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "The number line shows a point \\(P\\). Which of these numbers is marked \\(P\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 648 100\" width=\"648\" height=\"100\" role=\"img\" aria-label=\"A number line from 0 to 8 with a tick and label at each whole number; a point P is marked between 5 and 6, clearly nearer 5 than 6.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A number line from 0 to 8 with a tick and label at each whole number; a point P is marked between 5 and 6, clearly nearer 5 than 6.</title>\n<line x1=\"18\" y1=\"58\" x2=\"630\" y2=\"58\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<polygon points=\"12,58 22,53 22,63\" fill=\"#1f2937\"/>\n<polygon points=\"636,58 626,53 626,63\" fill=\"#1f2937\"/>\n<line class=\"tick\" x1=\"44\" y1=\"50\" x2=\"44\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"44\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">0</text>\n<line class=\"tick\" x1=\"114\" y1=\"50\" x2=\"114\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"114\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">1</text>\n<line class=\"tick\" x1=\"184\" y1=\"50\" x2=\"184\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"184\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">2</text>\n<line class=\"tick\" x1=\"254\" y1=\"50\" x2=\"254\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"254\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">3</text>\n<line class=\"tick\" x1=\"324\" y1=\"50\" x2=\"324\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"324\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">4</text>\n<line class=\"tick\" x1=\"394\" y1=\"50\" x2=\"394\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"394\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">5</text>\n<line class=\"tick\" x1=\"464\" y1=\"50\" x2=\"464\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"464\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">6</text>\n<line class=\"tick\" x1=\"534\" y1=\"50\" x2=\"534\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"534\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">7</text>\n<line class=\"tick\" x1=\"604\" y1=\"50\" x2=\"604\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"604\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">8</text>\n<circle id=\"P\" cx=\"420.96\" cy=\"58\" r=\"6.5\" fill=\"#1d4ed8\"/>\n<text class=\"point-label\" x=\"420.96\" y=\"40\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"bold\" fill=\"#1d4ed8\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\sqrt{29}\\)",
        "correct": true,
        "feedback": "Correct. \\(P\\) is between \\(5\\) and \\(6\\), nearer \\(5\\). \\(5^{2} = 25 &lt; 29 &lt; 36 = 6^{2}\\), and \\(29\\) is less than \\(5.5^{2} = 30.25\\), so \\(\\sqrt{29}\\) is less than \\(5.5\\), the halfway mark, and is nearer \\(5\\). The other roots are in a different interval or nearer \\(6\\)."
      },
      {
        "text": "\\(\\sqrt{40}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{40}\\). \\(40\\) is more than \\(6^{2} = 36\\), so \\(\\sqrt{40}\\) is more than \\(6\\): it lies to the right of the interval where \\(P\\) is.",
        "misconceptionId": "G9-OTHER:d13-B"
      },
      {
        "text": "\\(\\sqrt{35}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{35}\\). It lies between \\(5\\) and \\(6\\), but on the other side of the halfway mark: \\(35\\) is more than \\(5.5^{2} = 30.25\\), so \\(\\sqrt{35}\\) is more than \\(5.5\\), the halfway mark, and is nearer \\(6\\). \\(P\\) is nearer \\(5\\).",
        "misconceptionId": "G9-REARRANGE:d13-C"
      },
      {
        "text": "\\(\\sqrt{48}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{48}\\). \\(48\\) is more than \\(6^{2} = 36\\), so \\(\\sqrt{48}\\) is more than \\(6\\): it lies to the right of the interval where \\(P\\) is.",
        "misconceptionId": "G9-OTHER:d13-D"
      }
    ],
    "backward": "Reading a position on a number line, from earlier years.",
    "forward": "In a later chapter you read values from scales on graph axes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d13-B",
        "description": "Chose \\(\\sqrt{40}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(40\\) is more than \\(6^{2} = 36\\), so \\(\\sqrt{40}\\) is more than \\(6\\): it lies to the right of the interval where \\(P\\) is.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-REARRANGE:d13-C",
        "description": "Chose \\(\\sqrt{35}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It lies between \\(5\\) and \\(6\\), but on the other side of the halfway mark: \\(35\\) is more than \\(5.5^{2} = 30.25\\), so \\(\\sqrt{35}\\) is more than \\(5.5\\), the halfway mark, and is nearer \\(6\\).",
        "remediation": "\\(P\\) is nearer \\(5\\)."
      },
      {
        "misconceptionId": "G9-OTHER:d13-D",
        "description": "Chose \\(\\sqrt{48}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(48\\) is more than \\(6^{2} = 36\\), so \\(\\sqrt{48}\\) is more than \\(6\\): it lies to the right of the interval where \\(P\\) is.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Find \\(x\\) when \\(3^{x} = 27\\).",
    "options": [
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\), subtracting \\(3\\) from \\(27\\). The unknown is the power, not a number you subtract.",
        "misconceptionId": "G9-WRONGOP:d14-A"
      },
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(3^{1} = 3\\), \\(3^{2} = 9\\), \\(3^{3} = 27\\). So \\(3^{x} = 27\\) gives \\(x = 3\\)."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), counting the list \\(1\\), \\(3\\), \\(9\\), \\(27\\), which has \\(4\\) numbers, not \\(3\\) multiplications of \\(3\\).",
        "misconceptionId": "G9-COUNT:d14-C"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\), dividing \\(27\\) by \\(3\\). The unknown is the power: how many times \\(3\\) is multiplied to reach \\(27\\).",
        "misconceptionId": "G9-WRONGOP:d14-D"
      }
    ],
    "backward": "Powers of \\(2\\), \\(3\\) and \\(5\\) as whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter equations with the unknown in the index return with growth models.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d14-A",
        "description": "Chose \\(24\\)",
        "rootCause": "Wrong Operation Substituted — Subtracting \\(3\\) from \\(27\\).",
        "remediation": "The unknown is the power, not a number you subtract."
      },
      {
        "misconceptionId": "G9-COUNT:d14-C",
        "description": "Chose \\(4\\)",
        "rootCause": "Counting Off-By-One — Counting the list \\(1\\), \\(3\\), \\(9\\), \\(27\\), which has \\(4\\) numbers, not \\(3\\) multiplications of \\(3\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-WRONGOP:d14-D",
        "description": "Chose \\(9\\)",
        "rootCause": "Wrong Operation Substituted — Dividing \\(27\\) by \\(3\\).",
        "remediation": "The unknown is the power: how many times \\(3\\) is multiplied to reach \\(27\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "Which of these numbers is irrational?",
    "options": [
      {
        "text": "\\(64^{\\frac{1}{3}}\\)",
        "correct": false,
        "feedback": "Chose \\(64^{\\frac{1}{3}}\\). This equals \\(4\\), which is rational, so it is not the irrational one.",
        "misconceptionId": "G9-NUMSET:d15-A"
      },
      {
        "text": "\\(25^{\\frac{1}{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(25^{\\frac{1}{2}}\\). This equals \\(5\\), which is rational, so it is not the irrational one.",
        "misconceptionId": "G9-NUMSET:d15-B"
      },
      {
        "text": "\\(27^{\\frac{2}{3}}\\)",
        "correct": false,
        "feedback": "Chose \\(27^{\\frac{2}{3}}\\). This equals \\(9\\), which is rational, so it is not the irrational one.",
        "misconceptionId": "G9-NUMSET:d15-C"
      },
      {
        "text": "\\(5^{\\frac{1}{2}}\\)",
        "correct": true,
        "feedback": "Correct. \\(5^{\\frac{1}{2}}\\) is a root of a number that is not a perfect power, and \\(\\sqrt{5}\\) is irrational. The other three work out to whole numbers or fractions."
      }
    ],
    "backward": "Roots and powers that give whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter deciding whether a power is rational returns in proof questions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d15-A",
        "description": "Chose \\(64^{\\frac{1}{3}}\\)",
        "rootCause": "Number Set Classification Confused — This equals \\(4\\), which is rational, so it is not the irrational one.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-NUMSET:d15-B",
        "description": "Chose \\(25^{\\frac{1}{2}}\\)",
        "rootCause": "Number Set Classification Confused — This equals \\(5\\), which is rational, so it is not the irrational one.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-NUMSET:d15-C",
        "description": "Chose \\(27^{\\frac{2}{3}}\\)",
        "rootCause": "Number Set Classification Confused — This equals \\(9\\), which is rational, so it is not the irrational one.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "Work out \\(0.5555\\ldots + 0.1111\\ldots\\) and give the answer as a fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": true,
        "feedback": "Correct. \\(0.5555\\ldots = \\frac{5}{9}\\) and \\(0.1111\\ldots = \\frac{1}{9}\\), so the sum is \\(\\frac{5}{9} + \\frac{1}{9} = \\frac{6}{9} = \\frac{2}{3}\\)."
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\) by adding the tops and adding the bottoms, \\(\\frac{6}{18}\\). For fractions with the same bottom, the bottom stays \\(9\\).",
        "misconceptionId": "G9-FRACTION:d16-B"
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Added the decimals as if they stopped after one digit: \\(0.5 + 0.1 = 0.6\\), which is \\(\\frac{3}{5}\\). Both decimals recur, so they are really \\(\\frac{5}{9}\\) and \\(\\frac{1}{9}\\).",
        "misconceptionId": "G9-OTHER:d16-C"
      },
      {
        "text": "\\(\\frac{4}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{9}\\), subtracting the tops, \\(5 − 1 = 4\\), over \\(9\\). The question asks you to add.",
        "misconceptionId": "G9-FRACTION:d16-D"
      }
    ],
    "backward": "Recurring decimals written as fractions over \\(9\\), from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter converting before adding is how mixed exact forms are combined.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d16-B",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Adding the tops and adding the bottoms, \\(\\frac{6}{18}\\).",
        "remediation": "For fractions with the same bottom, the bottom stays \\(9\\)."
      },
      {
        "misconceptionId": "G9-OTHER:d16-C",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Added the decimals as if they stopped after one digit: \\(0.5 + 0.1 = 0.6\\), which is \\(\\frac{3}{5}\\).",
        "remediation": "Both decimals recur, so they are really \\(\\frac{5}{9}\\) and \\(\\frac{1}{9}\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:d16-D",
        "description": "Chose \\(\\frac{4}{9}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Subtracting the tops, \\(5 − 1 = 4\\), over \\(9\\).",
        "remediation": "The question asks you to add."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Expand and simplify \\((4 + \\sqrt{2})(4 − \\sqrt{2})\\).",
    "options": [
      {
        "text": "\\(16 − \\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(16 − \\sqrt{2}\\), forgetting to square \\(\\sqrt{2}\\). \\((\\sqrt{2})^{2} = 2\\), so the answer is \\(16 − 2\\).",
        "misconceptionId": "G9-INCOMPLETE:d17-A"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\), adding \\(16\\) and \\(2\\). The two middle terms cancel, and the last term is \\(−(\\sqrt{2})^{2} = −2\\), so it is \\(16 − 2\\).",
        "misconceptionId": "G9-WRONGOP:d17-B"
      },
      {
        "text": "\\(14\\)",
        "correct": true,
        "feedback": "Correct. \\((4 + \\sqrt{2})(4 − \\sqrt{2}) = 16 − 4\\sqrt{2} + 4\\sqrt{2} − 2 = 16 − 2 = 14\\)."
      },
      {
        "text": "\\(18 + 8\\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(18 + 8\\sqrt{2}\\), treating the product as a perfect square. The brackets have opposite signs, so the middle terms \\(4\\sqrt{2}\\) and \\(−4\\sqrt{2}\\) cancel.",
        "misconceptionId": "G9-IDENTITY:d17-D"
      }
    ],
    "backward": "Multiplying brackets that differ only in sign, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for expanding brackets that contain surds.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d17-A",
        "description": "Chose \\(16 − \\sqrt{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to square \\(\\sqrt{2}\\).",
        "remediation": "\\((\\sqrt{2})^{2} = 2\\), so the answer is \\(16 − 2\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d17-B",
        "description": "Chose \\(18\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(16\\) and \\(2\\).",
        "remediation": "The two middle terms cancel, and the last term is \\(−(\\sqrt{2})^{2} = −2\\), so it is \\(16 − 2\\)."
      },
      {
        "misconceptionId": "G9-IDENTITY:d17-D",
        "description": "Chose \\(18 + 8\\sqrt{2}\\)",
        "rootCause": "Algebraic Identity Misapplied — Treating the product as a perfect square.",
        "remediation": "The brackets have opposite signs, so the middle terms \\(4\\sqrt{2}\\) and \\(−4\\sqrt{2}\\) cancel."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "Which of these statements about number sets is NOT correct?",
    "options": [
      {
        "text": "Every natural number is a whole number.",
        "correct": false,
        "feedback": "Chose \"Every natural number is a whole number.\" This statement is true: every natural number is also a whole number, because the sets are nested, so it is not the false one.",
        "misconceptionId": "G9-NUMSET:d18-A"
      },
      {
        "text": "Every rational number is a whole number.",
        "correct": true,
        "feedback": "Correct. Counter-example: \\(\\frac{3}{4}\\) is rational but not a whole number, so \"Every rational number is a whole number.\" is false."
      },
      {
        "text": "Every whole number is a rational number.",
        "correct": false,
        "feedback": "Chose \"Every whole number is a rational number.\" This statement is true: every whole number is also a rational number, because the sets are nested, so it is not the false one.",
        "misconceptionId": "G9-NUMSET:d18-C"
      },
      {
        "text": "Every integer is a rational number.",
        "correct": false,
        "feedback": "Chose \"Every integer is a rational number.\" This statement is true: every integer is also a rational number, because the sets are nested, so it is not the false one.",
        "misconceptionId": "G9-NUMSET:d18-D"
      }
    ],
    "backward": "The number sets and how they nest, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in judging statements about the number sets.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d18-A",
        "description": "Chose Every natural number is a whole number.",
        "rootCause": "Number Set Classification Confused — Because the sets are nested, so it is not the false one.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-NUMSET:d18-C",
        "description": "Chose Every whole number is a rational number.",
        "rootCause": "Number Set Classification Confused — Because the sets are nested, so it is not the false one.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-NUMSET:d18-D",
        "description": "Chose Every integer is a rational number.",
        "rootCause": "Number Set Classification Confused — Because the sets are nested, so it is not the false one.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "Which of these facts is NOT correct?",
    "options": [
      {
        "text": "The decimal expansion of an irrational number never ends and never repeats.",
        "correct": false,
        "feedback": "Chose \"The decimal expansion of an irrational number never ends and never repeats.\" This statement is true. That is exactly what separates irrational numbers from rational ones. So it is not the false one.",
        "misconceptionId": "G9-NUMSET:d19-A"
      },
      {
        "text": "The square root of any perfect square is rational.",
        "correct": false,
        "feedback": "Chose \"The square root of any perfect square is rational.\" This statement is true. For example \\(\\sqrt{169} = 13\\), which is a whole number. So it is not the false one.",
        "misconceptionId": "G9-NUMSET:d19-B"
      },
      {
        "text": "Every terminating decimal is a rational number.",
        "correct": false,
        "feedback": "Chose \"Every terminating decimal is a rational number.\" This statement is true. A terminating decimal such as \\(0.375\\) equals \\(\\frac{375}{1000}\\), a fraction of two integers. So it is not the false one.",
        "misconceptionId": "G9-NUMSET:d19-C"
      },
      {
        "text": "\\(\\pi\\) is exactly equal to \\(\\frac{22}{7}\\).",
        "correct": true,
        "feedback": "Correct. Counter-example: \\(\\frac{22}{7} = 3.142857142857\\ldots\\) recurs, while \\(\\pi\\) does not repeat. \\(\\frac{22}{7}\\) is only a rational approximation of \\(\\pi\\)."
      }
    ],
    "backward": "Facts about square roots and decimals, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in judging statements about irrational numbers.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d19-A",
        "description": "Chose The decimal expansion of an irrational number never ends and never repeats.",
        "rootCause": "Number Set Classification Confused — That is exactly what separates irrational numbers from rational ones.",
        "remediation": "So it is not the false one."
      },
      {
        "misconceptionId": "G9-NUMSET:d19-B",
        "description": "Chose The square root of any perfect square is rational.",
        "rootCause": "Number Set Classification Confused — For example \\(\\sqrt{169} = 13\\), which is a whole number.",
        "remediation": "So it is not the false one."
      },
      {
        "misconceptionId": "G9-NUMSET:d19-C",
        "description": "Chose Every terminating decimal is a rational number.",
        "rootCause": "Number Set Classification Confused — A terminating decimal such as \\(0.375\\) equals \\(\\frac{375}{1000}\\), a fraction of two integers.",
        "remediation": "So it is not the false one."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "Which of these operations on two non-zero integers can give a number that is NOT an integer?",
    "options": [
      {
        "text": "Dividing one by the other",
        "correct": true,
        "feedback": "Correct. Dividing can leave the integers: \\(3 ÷ 4 = \\frac{3}{4}\\) is not an integer, although it is rational. Adding, subtracting and multiplying integers always give integers."
      },
      {
        "text": "Subtracting one from the other",
        "correct": false,
        "feedback": "Chose \"Subtracting one from the other\". \\(3 − 5 = −2\\) is negative, but \\(−2\\) is still an integer, so subtracting never leaves the integers.",
        "misconceptionId": "G9-SIGN:d20-B"
      },
      {
        "text": "Adding one to the other",
        "correct": false,
        "feedback": "Chose Adding one to the other. The sum of two integers, such as \\(3 + 5 = 8\\) or \\(−2 + 7 = 5\\), is always an integer.",
        "misconceptionId": "G9-OTHER:d20-C"
      },
      {
        "text": "Multiplying one by the other",
        "correct": false,
        "feedback": "Chose Multiplying one by the other. The product of two integers, such as \\(4 × (−3) = −12\\), is always an integer.",
        "misconceptionId": "G9-OTHER:d20-D"
      }
    ],
    "backward": "Adding, subtracting, multiplying and dividing whole numbers and fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter the same closure question returns when polynomials are divided.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d20-B",
        "description": "Chose Subtracting one from the other",
        "rootCause": "Sign Error (Negative Numbers) — \\(3 − 5 = −2\\) is negative, but \\(−2\\) is still an integer, so subtracting never leaves the integers.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:d20-C",
        "description": "Chose Adding one to the other",
        "rootCause": "Not Yet Grouped (Grade 9) — The sum of two integers, such as \\(3 + 5 = 8\\) or \\(−2 + 7 = 5\\), is always an integer.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d20-D",
        "description": "Chose Multiplying one by the other",
        "rootCause": "Not Yet Grouped (Grade 9) — The product of two integers, such as \\(4 × (−3) = −12\\), is always an integer.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "Each side of a square measures \\(5\\sqrt{7}\\) cm. Find the total distance around the square.",
    "options": [
      {
        "text": "\\(4\\sqrt{7}\\) cm",
        "correct": false,
        "feedback": "Chose \\(4\\sqrt{7}\\) cm, leaving out the \\(5\\) in front of the root. Every side is \\(5\\sqrt{7}\\), so the perimeter is \\(4 × 5\\sqrt{7}\\).",
        "misconceptionId": "G9-SURD:d21-A"
      },
      {
        "text": "\\(175\\) cm",
        "correct": false,
        "feedback": "Chose \\(175\\) cm, working out the area \\((5\\sqrt{7})^{2} = 175\\). The perimeter is four sides laid end to end: \\(4 × 5\\sqrt{7}\\).",
        "misconceptionId": "G9-AREA:d21-B"
      },
      {
        "text": "\\(20\\sqrt{7}\\) cm",
        "correct": true,
        "feedback": "Correct. Perimeter = \\(4 × 5\\sqrt{7} = 20\\sqrt{7}\\) cm."
      },
      {
        "text": "\\(15\\sqrt{7}\\) cm",
        "correct": false,
        "feedback": "Chose \\(15\\sqrt{7}\\) cm, adding only three sides. A square has four equal sides: \\(4 × 5\\sqrt{7}\\).",
        "misconceptionId": "G9-INCOMPLETE:d21-D"
      }
    ],
    "backward": "Perimeter of a square, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for finding the side or the perimeter of a square from its area or its side.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:d21-A",
        "description": "Chose \\(4\\sqrt{7}\\) cm",
        "rootCause": "Surd Rule Misapplied (Square Root) — Leaving out the \\(5\\) in front of the root.",
        "remediation": "Every side is \\(5\\sqrt{7}\\), so the perimeter is \\(4 × 5\\sqrt{7}\\)."
      },
      {
        "misconceptionId": "G9-AREA:d21-B",
        "description": "Chose \\(175\\) cm",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Working out the area \\((5\\sqrt{7})^{2} = 175\\).",
        "remediation": "The perimeter is four sides laid end to end: \\(4 × 5\\sqrt{7}\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d21-D",
        "description": "Chose \\(15\\sqrt{7}\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Adding only three sides.",
        "remediation": "A square has four equal sides: \\(4 × 5\\sqrt{7}\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Expand and simplify \\((1 + \\sqrt{7})^{2}\\).",
    "options": [
      {
        "text": "\\(8 + 2\\sqrt{7}\\)",
        "correct": true,
        "feedback": "Correct. \\((1 + \\sqrt{7})^{2} = 1^{2} + 2 × 1 × \\sqrt{7} + (\\sqrt{7})^{2} = 1 + 2\\sqrt{7} + 7 = 8 + 2\\sqrt{7}\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\), squaring each term and leaving out the middle term. \\((1 + \\sqrt{7})^{2}\\) has the cross term \\(2 × 1 × \\sqrt{7}\\).",
        "misconceptionId": "G9-MIDDLE:d22-B"
      },
      {
        "text": "\\(1 + 3\\sqrt{7}\\)",
        "correct": false,
        "feedback": "Chose \\(1 + 3\\sqrt{7}\\), forgetting to square \\(\\sqrt{7}\\) in the last term. \\((\\sqrt{7})^{2} = 7\\), so the last term is \\(7\\).",
        "misconceptionId": "G9-INCOMPLETE:d22-C"
      },
      {
        "text": "\\(8 + \\sqrt{7}\\)",
        "correct": false,
        "feedback": "Chose \\(8 + \\sqrt{7}\\), with only one copy of the cross term. There are two: \\(1 × \\sqrt{7}\\) twice, giving \\(2\\sqrt{7}\\).",
        "misconceptionId": "G9-MIDDLE:d22-D"
      }
    ],
    "backward": "Expanding a squared bracket, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for expanding brackets that contain surds.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:d22-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squaring each term and leaving out the middle term.",
        "remediation": "\\((1 + \\sqrt{7})^{2}\\) has the cross term \\(2 × 1 × \\sqrt{7}\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d22-C",
        "description": "Chose \\(1 + 3\\sqrt{7}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to square \\(\\sqrt{7}\\) in the last term.",
        "remediation": "\\((\\sqrt{7})^{2} = 7\\), so the last term is \\(7\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:d22-D",
        "description": "Chose \\(8 + \\sqrt{7}\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — With only one copy of the cross term.",
        "remediation": "There are two: \\(1 × \\sqrt{7}\\) twice, giving \\(2\\sqrt{7}\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "The decimal expansion of \\(\\frac{1}{7}\\) is \\(0.142857142857\\ldots\\) The block of digits repeats for ever. What is the 35th digit after the decimal point?",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\), which is digit number \\(4\\) of the block, one place too early. The remainder \\(5\\) from \\(35 ÷ 6\\) gives digit number \\(5\\).",
        "misconceptionId": "G9-FACTORTHM:d23-A"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\), which is digit number \\(6\\) of the block. The remainder \\(5\\) from \\(35 ÷ 6\\) gives the position directly: digit number \\(5\\), not one further on.",
        "misconceptionId": "G9-FACTORTHM:d23-B"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), the first digit of the block. Use the remainder when you divide \\(35\\) by \\(6\\) to find the position.",
        "misconceptionId": "G9-FACTORTHM:d23-C"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. The block \\(142\\,857\\) repeats every \\(6\\) digits. \\(35 ÷ 6\\) leaves remainder \\(5\\), so the 35th digit is digit number \\(5\\) of the block, which is \\(5\\)."
      }
    ],
    "backward": "Dividing a whole number and reading the remainder, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for finding a distant digit of a recurring decimal.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORTHM:d23-A",
        "description": "Chose \\(8\\)",
        "rootCause": "Factor Theorem Not Verified — It is digit number \\(4\\) of the block, one place too early.",
        "remediation": "The remainder \\(5\\) from \\(35 ÷ 6\\) gives digit number \\(5\\)."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d23-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Factor Theorem Not Verified — It is digit number \\(6\\) of the block.",
        "remediation": "The remainder \\(5\\) from \\(35 ÷ 6\\) gives the position directly: digit number \\(5\\), not one further on."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d23-C",
        "description": "Chose \\(1\\)",
        "rootCause": "Factor Theorem Not Verified — The first digit of the block.",
        "remediation": "Use the remainder when you divide \\(35\\) by \\(6\\) to find the position."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Simplify \\(8x^{4} ÷ 2x^{2}\\).",
    "options": [
      {
        "text": "\\(6x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(6x^{2}\\), subtracting the coefficients \\(8 − 2\\). Dividing terms divides the coefficients: \\(8 ÷ 2 = 4\\).",
        "misconceptionId": "G9-DEGREE:d24-A"
      },
      {
        "text": "\\(4x^{6}\\)",
        "correct": false,
        "feedback": "Chose \\(4x^{6}\\), adding the powers. When you divide, you subtract the powers: \\(4 − 2 = 2\\).",
        "misconceptionId": "G9-INDEX:d24-B"
      },
      {
        "text": "\\(4x^{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(8 ÷ 2 = 4\\) and \\(x^{4} ÷ x^{2} = x^{2}\\), so the answer is \\(4x^{2}\\)."
      },
      {
        "text": "\\(16x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(16x^{2}\\), multiplying \\(8 × 2\\). Dividing terms divides the coefficients: \\(8 ÷ 2 = 4\\).",
        "misconceptionId": "G9-WRONGOP:d24-D"
      }
    ],
    "backward": "Dividing the numbers in front and subtracting the powers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in applying index laws to algebraic powers.",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:d24-A",
        "description": "Chose \\(6x^{2}\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Subtracting the coefficients \\(8 − 2\\).",
        "remediation": "Dividing terms divides the coefficients: \\(8 ÷ 2 = 4\\)."
      },
      {
        "misconceptionId": "G9-INDEX:d24-B",
        "description": "Chose \\(4x^{6}\\)",
        "rootCause": "Exponent Rule Confused — Adding the powers.",
        "remediation": "When you divide, you subtract the powers: \\(4 − 2 = 2\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d24-D",
        "description": "Chose \\(16x^{2}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying \\(8 × 2\\).",
        "remediation": "Dividing terms divides the coefficients: \\(8 ÷ 2 = 4\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "Farid adds \\(0.444\\ldots\\) and \\(0.555\\ldots\\), writing each as a fraction first, in three steps. Line \\(1\\) reads \\(0.444\\ldots = \\frac{4}{9}\\). Line \\(2\\) reads \\(0.555\\ldots = \\frac{5}{99}\\). Line \\(3\\) reads \\(\\frac{4}{9} + \\frac{5}{99} = \\frac{49}{99}\\). Which line is the first one that is wrong?",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Line \\(1\\) is correct: one repeating digit gives a \\(9\\) on the bottom: \\(0.444\\ldots = \\frac{4}{9}\\).",
        "misconceptionId": "G9-FRACTION:r1-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Line \\(2\\) is wrong: one repeating digit gives a \\(9\\) on the bottom, so \\(0.555\\ldots = \\frac{5}{9}\\), not \\(\\frac{5}{99}\\).",
        "misconceptionId": "G9-FRACTION:r1-B"
      },
      {
        "text": "Line \\(3\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\). Line \\(3\\) is correct: the fractions are combined over a common bottom, giving \\(\\frac{49}{99}\\).",
        "misconceptionId": "G9-FRACTION:r1-C"
      },
      {
        "text": "Line \\(2\\)",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) is where the working goes wrong: one repeating digit gives a \\(9\\) on the bottom, so \\(0.555\\ldots = \\frac{5}{9}\\), not \\(\\frac{5}{99}\\). The steps after it are carried out correctly from the wrong line, so the mistake is the first false line."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked decimal calculation.",
    "forward": "In a later chapter longer worked solutions are marked line by line in the same way.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:r1-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Line \\(1\\) is correct: one repeating digit gives a \\(9\\) on the bottom: \\(0.444\\ldots = \\frac{4}{9}\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-FRACTION:r1-B",
        "description": "Chose There is no mistake",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Line \\(2\\) is wrong: one repeating digit gives a \\(9\\) on the bottom, so \\(0.555\\ldots = \\frac{5}{9}\\), not \\(\\frac{5}{99}\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-FRACTION:r1-C",
        "description": "Chose Line \\(3\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Line \\(3\\) is correct: the fractions are combined over a common bottom, giving \\(\\frac{49}{99}\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "Between which two consecutive whole numbers does \\(5\\sqrt{102}\\) lie?",
    "options": [
      {
        "text": "\\(49\\) and \\(50\\)",
        "correct": false,
        "feedback": "Chose \\(49\\) and \\(50\\). \\(50^{2} = 2500\\) is already smaller than \\(2550 = 5^{2} × 102\\), so the value is above \\(50\\).",
        "misconceptionId": "G9-COMPARE:r2-A"
      },
      {
        "text": "\\(15\\) and \\(16\\)",
        "correct": false,
        "feedback": "Chose \\(15\\) and \\(16\\), adding \\(5 + 10 = 15\\). The notation \\(5\\sqrt{102}\\) means \\(5 × \\sqrt{102}\\), a product, so the value is much bigger than \\(5 + 10\\).",
        "misconceptionId": "G9-WRONGOP:r2-B"
      },
      {
        "text": "\\(51\\) and \\(52\\)",
        "correct": false,
        "feedback": "Chose \\(51\\) and \\(52\\), which is one interval too high. \\(51^{2} = 2601\\) is already bigger than \\(2550 = 5^{2} × 102\\).",
        "misconceptionId": "G9-COMPARE:r2-C"
      },
      {
        "text": "\\(50\\) and \\(51\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\sqrt{102} = \\sqrt{5^{2} × 102} = \\sqrt{2550}\\), and \\(50^{2} = 2500 &lt; 2550 &lt; 2601 = 51^{2}\\), so it lies between \\(50\\) and \\(51\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which consecutive integers a square root lies between.",
    "forward": "In a later chapter trapping a root between integers is the first step of estimation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:r2-A",
        "description": "Chose \\(49\\) and \\(50\\)",
        "rootCause": "Values Not Actually Compared — \\(50^{2} = 2500\\) is already smaller than \\(2550 = 5^{2} × 102\\), so the value is above \\(50\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-WRONGOP:r2-B",
        "description": "Chose \\(15\\) and \\(16\\)",
        "rootCause": "Wrong Operation Substituted — Adding \\(5 + 10 = 15\\).",
        "remediation": "The notation \\(5\\sqrt{102}\\) means \\(5 × \\sqrt{102}\\), a product, so the value is much bigger than \\(5 + 10\\)."
      },
      {
        "misconceptionId": "G9-COMPARE:r2-C",
        "description": "Chose \\(51\\) and \\(52\\)",
        "rootCause": "Values Not Actually Compared — It is one interval too high.",
        "remediation": "\\(51^{2} = 2601\\) is already bigger than \\(2550 = 5^{2} × 102\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "Exactly one of these statements is false. Which one?",
    "options": [
      {
        "text": "Every whole number is an integer.",
        "correct": false,
        "feedback": "Chose \"Every whole number is an integer.\" This statement is true: every whole number is also an integer, because the sets are nested, so it is not the false one.",
        "misconceptionId": "G9-NUMSET:r3-A"
      },
      {
        "text": "Every integer is a natural number.",
        "correct": true,
        "feedback": "Correct. Counter-example: \\(−2\\) is an integer but not a natural number, so \"Every integer is a natural number.\" is false."
      },
      {
        "text": "Every natural number is an integer.",
        "correct": false,
        "feedback": "Chose \"Every natural number is an integer.\" This statement is true: every natural number is also an integer, because the sets are nested, so it is not the false one.",
        "misconceptionId": "G9-NUMSET:r3-C"
      },
      {
        "text": "Every natural number is a rational number.",
        "correct": false,
        "feedback": "Chose \"Every natural number is a rational number.\" This statement is true: every natural number is also a rational number, because the sets are nested, so it is not the false one.",
        "misconceptionId": "G9-NUMSET:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging statements about the number sets.",
    "forward": "In a later chapter you test whether a statement about numbers holds for every value.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:r3-A",
        "description": "Chose Every whole number is an integer.",
        "rootCause": "Number Set Classification Confused — Because the sets are nested, so it is not the false one.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-NUMSET:r3-C",
        "description": "Chose Every natural number is an integer.",
        "rootCause": "Number Set Classification Confused — Because the sets are nested, so it is not the false one.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-NUMSET:r3-D",
        "description": "Chose Every natural number is a rational number.",
        "rootCause": "Number Set Classification Confused — Because the sets are nested, so it is not the false one.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "A square tile has edges of length \\(2\\sqrt{3}\\) cm. Work out the perimeter of the tile.",
    "options": [
      {
        "text": "\\(4\\sqrt{3}\\) cm",
        "correct": false,
        "feedback": "Chose \\(4\\sqrt{3}\\) cm, leaving out the \\(2\\) in front of the root. Every side is \\(2\\sqrt{3}\\), so the perimeter is \\(4 × 2\\sqrt{3}\\).",
        "misconceptionId": "G9-SURD:r4-A"
      },
      {
        "text": "\\(8\\sqrt{3}\\) cm",
        "correct": true,
        "feedback": "Correct. Perimeter = \\(4 × 2\\sqrt{3} = 8\\sqrt{3}\\) cm."
      },
      {
        "text": "\\(12\\) cm",
        "correct": false,
        "feedback": "Chose \\(12\\) cm, working out the area \\((2\\sqrt{3})^{2} = 12\\). The perimeter is four sides laid end to end: \\(4 × 2\\sqrt{3}\\).",
        "misconceptionId": "G9-AREA:r4-C"
      },
      {
        "text": "\\(6\\sqrt{3}\\) cm",
        "correct": false,
        "feedback": "Chose \\(6\\sqrt{3}\\) cm, adding only three sides. A square has four equal sides: \\(4 × 2\\sqrt{3}\\).",
        "misconceptionId": "G9-INCOMPLETE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the side or the perimeter of a square from its area or its side.",
    "forward": "In a later chapter sides found from areas feed into perimeter and Pythagoras problems.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:r4-A",
        "description": "Chose \\(4\\sqrt{3}\\) cm",
        "rootCause": "Surd Rule Misapplied (Square Root) — Leaving out the \\(2\\) in front of the root.",
        "remediation": "Every side is \\(2\\sqrt{3}\\), so the perimeter is \\(4 × 2\\sqrt{3}\\)."
      },
      {
        "misconceptionId": "G9-AREA:r4-C",
        "description": "Chose \\(12\\) cm",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Working out the area \\((2\\sqrt{3})^{2} = 12\\).",
        "remediation": "The perimeter is four sides laid end to end: \\(4 × 2\\sqrt{3}\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r4-D",
        "description": "Chose \\(6\\sqrt{3}\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Adding only three sides.",
        "remediation": "A square has four equal sides: \\(4 × 2\\sqrt{3}\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Expand and simplify \\((4 + \\sqrt{6})^{2}\\).",
    "options": [
      {
        "text": "\\(22 + 8\\sqrt{6}\\)",
        "correct": true,
        "feedback": "Correct. \\((4 + \\sqrt{6})^{2} = 4^{2} + 2 × 4 × \\sqrt{6} + (\\sqrt{6})^{2} = 16 + 8\\sqrt{6} + 6 = 22 + 8\\sqrt{6}\\)."
      },
      {
        "text": "\\(16 + 9\\sqrt{6}\\)",
        "correct": false,
        "feedback": "Chose \\(16 + 9\\sqrt{6}\\), forgetting to square \\(\\sqrt{6}\\) in the last term. \\((\\sqrt{6})^{2} = 6\\), so the last term is \\(6\\).",
        "misconceptionId": "G9-INCOMPLETE:r5-B"
      },
      {
        "text": "\\(22 + 4\\sqrt{6}\\)",
        "correct": false,
        "feedback": "Chose \\(22 + 4\\sqrt{6}\\), with only one copy of the cross term. There are two: \\(4 × \\sqrt{6}\\) twice, giving \\(8\\sqrt{6}\\).",
        "misconceptionId": "G9-MIDDLE:r5-C"
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\), squaring each term and leaving out the middle term. \\((4 + \\sqrt{6})^{2}\\) has the cross term \\(2 × 4 × \\sqrt{6}\\).",
        "misconceptionId": "G9-MIDDLE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for expanding brackets that contain surds.",
    "forward": "In a later chapter the same expansions appear with exact lengths in geometry.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r5-B",
        "description": "Chose \\(16 + 9\\sqrt{6}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgetting to square \\(\\sqrt{6}\\) in the last term.",
        "remediation": "\\((\\sqrt{6})^{2} = 6\\), so the last term is \\(6\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:r5-C",
        "description": "Chose \\(22 + 4\\sqrt{6}\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — With only one copy of the cross term.",
        "remediation": "There are two: \\(4 × \\sqrt{6}\\) twice, giving \\(8\\sqrt{6}\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:r5-D",
        "description": "Chose \\(22\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — Squaring each term and leaving out the middle term.",
        "remediation": "\\((4 + \\sqrt{6})^{2}\\) has the cross term \\(2 × 4 × \\sqrt{6}\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "In the recurring decimal \\(0.307692307692\\ldots\\) the block repeats without end. Find the digit in position \\(98\\) after the point.",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), the last digit of the block, as if \\(98\\) were a complete number of blocks. \\(98 ÷ 6\\) leaves remainder \\(2\\), so the 98th digit is digit number \\(2\\) of the block.",
        "misconceptionId": "G9-FACTORTHM:r6-A"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), the first digit of the block. Use the remainder when you divide \\(98\\) by \\(6\\) to find the position.",
        "misconceptionId": "G9-FACTORTHM:r6-B"
      },
      {
        "text": "\\(0\\)",
        "correct": true,
        "feedback": "Correct. The block \\(307\\,692\\) repeats every \\(6\\) digits. \\(98 ÷ 6\\) leaves remainder \\(2\\), so the 98th digit is digit number \\(2\\) of the block, which is \\(0\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\), which is digit number \\(3\\) of the block. The remainder \\(2\\) from \\(98 ÷ 6\\) gives the position directly: digit number \\(2\\), not one further on.",
        "misconceptionId": "G9-FACTORTHM:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a distant digit of a recurring decimal.",
    "forward": "In a later chapter you use patterns in repeating blocks to find any digit.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORTHM:r6-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Factor Theorem Not Verified — The last digit of the block, as if \\(98\\) were a complete number of blocks.",
        "remediation": "\\(98 ÷ 6\\) leaves remainder \\(2\\), so the 98th digit is digit number \\(2\\) of the block."
      },
      {
        "misconceptionId": "G9-FACTORTHM:r6-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Factor Theorem Not Verified — The first digit of the block.",
        "remediation": "Use the remainder when you divide \\(98\\) by \\(6\\) to find the position."
      },
      {
        "misconceptionId": "G9-FACTORTHM:r6-D",
        "description": "Chose \\(7\\)",
        "rootCause": "Factor Theorem Not Verified — It is digit number \\(3\\) of the block.",
        "remediation": "The remainder \\(2\\) from \\(98 ÷ 6\\) gives the position directly: digit number \\(2\\), not one further on."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "Simplify \\(12\\sqrt{5} × 0.666\\ldots\\), giving your answer as a surd in simplest form.",
    "options": [
      {
        "text": "\\(72\\sqrt{5}\\)",
        "correct": false,
        "feedback": "Chose \\(72\\sqrt{5}\\), multiplying by \\(6\\) instead of \\(\\frac{6}{9}\\). The decimal \\(0.666\\ldots\\) equals \\(\\frac{6}{9}\\).",
        "misconceptionId": "G9-WRONGOP:r7-A"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\), working out \\((\\frac{6}{9}) × 12 = 8\\) and dropping the \\(\\sqrt{5}\\). The root stays in the answer.",
        "misconceptionId": "G9-SURD:r7-B"
      },
      {
        "text": "\\(\\frac{36\\sqrt{5}}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{36\\sqrt{5}}{5}\\), using \\(0.6\\) as \\(\\frac{6}{10}\\). The recurring decimal \\(0.666\\ldots\\) equals \\(\\frac{6}{9}\\), not \\(\\frac{6}{10}\\).",
        "misconceptionId": "G9-NUMSET:r7-C"
      },
      {
        "text": "\\(8\\sqrt{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(0.666\\ldots = \\frac{6}{9}\\), so \\(0.666\\ldots × 12\\sqrt{5} = (\\frac{6}{9}) × 12\\sqrt{5} = 8\\sqrt{5}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for converting a recurring decimal inside a larger calculation.",
    "forward": "In a later chapter exact fraction forms are carried through longer calculations like this.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r7-A",
        "description": "Chose \\(72\\sqrt{5}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying by \\(6\\) instead of \\(\\frac{6}{9}\\).",
        "remediation": "The decimal \\(0.666\\ldots\\) equals \\(\\frac{6}{9}\\)."
      },
      {
        "misconceptionId": "G9-SURD:r7-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — Working out \\((\\frac{6}{9}) × 12 = 8\\) and dropping the \\(\\sqrt{5}\\).",
        "remediation": "The root stays in the answer."
      },
      {
        "misconceptionId": "G9-NUMSET:r7-C",
        "description": "Chose \\(\\frac{36\\sqrt{5}}{5}\\)",
        "rootCause": "Number Set Classification Confused — Using \\(0.6\\) as \\(\\frac{6}{10}\\).",
        "remediation": "The recurring decimal \\(0.666\\ldots\\) equals \\(\\frac{6}{9}\\), not \\(\\frac{6}{10}\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "Which statement is false?",
    "options": [
      {
        "text": "A non-zero rational number multiplied by an irrational number is irrational.",
        "correct": false,
        "feedback": "Chose \"A non-zero rational number multiplied by an irrational number is irrational.\" This statement is true. If \\(3\\sqrt{2}\\) were rational, dividing by \\(3\\) would make \\(\\sqrt{2}\\) rational, which it is not. So it is not the false one.",
        "misconceptionId": "G9-NUMSET:r8-A"
      },
      {
        "text": "The sum of a rational number and an irrational number is irrational.",
        "correct": false,
        "feedback": "Chose \"The sum of a rational number and an irrational number is irrational.\" This statement is true. If \\(2 + \\sqrt{3}\\) were rational, subtracting \\(2\\) would make \\(\\sqrt{3}\\) rational, which it is not. So it is not the false one.",
        "misconceptionId": "G9-NUMSET:r8-B"
      },
      {
        "text": "A decimal with a repeating block is irrational.",
        "correct": true,
        "feedback": "Correct. Counter-example: \\(0.2727\\ldots\\) repeats a block but equals \\(\\frac{3}{11}\\), which is rational."
      },
      {
        "text": "The decimal expansion of an irrational number never ends and never repeats.",
        "correct": false,
        "feedback": "Chose \"The decimal expansion of an irrational number never ends and never repeats.\" This statement is true. That is exactly what separates irrational numbers from rational ones. So it is not the false one.",
        "misconceptionId": "G9-NUMSET:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging statements about irrational numbers.",
    "forward": "In a later chapter you test claims about numbers with examples and counter-examples.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:r8-A",
        "description": "Chose A non-zero rational number multiplied by an irrational number is irrational.",
        "rootCause": "Number Set Classification Confused — If \\(3\\sqrt{2}\\) were rational, dividing by \\(3\\) would make \\(\\sqrt{2}\\) rational, which it is not.",
        "remediation": "So it is not the false one."
      },
      {
        "misconceptionId": "G9-NUMSET:r8-B",
        "description": "Chose The sum of a rational number and an irrational number is irrational.",
        "rootCause": "Number Set Classification Confused — If \\(2 + \\sqrt{3}\\) were rational, subtracting \\(2\\) would make \\(\\sqrt{3}\\) rational, which it is not.",
        "remediation": "So it is not the false one."
      },
      {
        "misconceptionId": "G9-NUMSET:r8-D",
        "description": "Chose The decimal expansion of an irrational number never ends and never repeats.",
        "rootCause": "Number Set Classification Confused — That is exactly what separates irrational numbers from rational ones.",
        "remediation": "So it is not the false one."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "How many integers lie between \\(−4.5\\) and \\(4.75\\)?",
    "options": [
      {
        "text": "\\(4\\) integers",
        "correct": false,
        "feedback": "Counted only the integers below \\(0\\), giving \\(4\\) integers. Zero and the positive integers up to \\(4\\) count as well.",
        "misconceptionId": "G9-COUNT:r9-A"
      },
      {
        "text": "\\(9\\) integers",
        "correct": true,
        "feedback": "Correct. The integers are \\(−4\\), \\(−3\\), \\(−2\\), \\(−1\\), \\(0\\), \\(1\\), \\(2\\), \\(3\\), \\(4\\), which is \\(9\\) integers."
      },
      {
        "text": "\\(8\\) integers",
        "correct": false,
        "feedback": "Subtracted the end integers, \\(4 − (−4) = 8\\), giving \\(8\\) integers. That counts the gaps, not the integers: there is one more integer than there are gaps.",
        "misconceptionId": "G9-COUNT:r9-C"
      },
      {
        "text": "\\(5\\) integers",
        "correct": false,
        "feedback": "Counted only from \\(0\\) upwards, giving \\(5\\) integers. The negative integers between \\(−4.5\\) and \\(0\\) count as well.",
        "misconceptionId": "G9-COUNT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the marks or whole numbers inside an interval.",
    "forward": "In a later chapter you solve inequalities whose solutions are integers.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:r9-A",
        "description": "Chose \\(4\\) integers",
        "rootCause": "Counting Off-By-One — Counted only the integers below \\(0\\), giving \\(4\\) integers.",
        "remediation": "Zero and the positive integers up to \\(4\\) count as well."
      },
      {
        "misconceptionId": "G9-COUNT:r9-C",
        "description": "Chose \\(8\\) integers",
        "rootCause": "Counting Off-By-One — Subtracted the end integers, \\(4 − (−4) = 8\\), giving \\(8\\) integers.",
        "remediation": "That counts the gaps, not the integers: there is one more integer than there are gaps."
      },
      {
        "misconceptionId": "G9-COUNT:r9-D",
        "description": "Chose \\(5\\) integers",
        "rootCause": "Counting Off-By-One — Counted only from \\(0\\) upwards, giving \\(5\\) integers.",
        "remediation": "The negative integers between \\(−4.5\\) and \\(0\\) count as well."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Jaya works out \\(3^{5} × 3^{2} ÷ 3^{3}\\) in three steps. Step 1 gives \\(3^{5} × 3^{2} = 3^{10}\\), then step 2 gives \\(3^{10} ÷ 3^{3} = 3^{7}\\), then step 3 gives \\(3^{7} = 2187\\). Where does the working first go wrong?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: multiplying powers of the same base adds the powers: \\(5 + 2 = 7\\), not \\(5 × 2 = 10\\).",
        "misconceptionId": "G9-STEP:r10-A"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Step 1 is where the working goes wrong: multiplying powers of the same base adds the powers: \\(5 + 2 = 7\\), not \\(5 × 2 = 10\\). Later lines can look tidy because they build on the wrong line; the mistake is still the first line that is false."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct: dividing subtracts the powers, \\(10 − 3 = 7\\).",
        "misconceptionId": "G9-STEP:r10-C"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is correct: \\(3^{7}\\) means \\(3\\) multiplied by itself \\(7\\) times, which is \\(2187\\).",
        "misconceptionId": "G9-STEP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked index calculation.",
    "forward": "In a later chapter index steps are checked line by line when algebraic working is marked.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r10-A",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: multiplying powers of the same base adds the powers: \\(5 + 2 = 7\\), not \\(5 × 2 = 10\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r10-C",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: dividing subtracts the powers, \\(10 − 3 = 7\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r10-D",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: \\(3^{7}\\) means \\(3\\) multiplied by itself \\(7\\) times, which is \\(2187\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Write \\(\\frac{9}{\\sqrt{3}}\\) with a whole-number denominator, in simplest form.",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), cancelling the root away. The top is multiplied by \\(\\sqrt{3}\\), so the root stays on the top: \\(9\\sqrt{3} ÷ 3\\).",
        "misconceptionId": "G9-SURD:r11-A"
      },
      {
        "text": "\\(9\\sqrt{3}\\)",
        "correct": false,
        "feedback": "Chose \\(9\\sqrt{3}\\), multiplying the top by \\(\\sqrt{3}\\) but not dividing by the \\(3\\) from \\(\\sqrt{3} × \\sqrt{3}\\). The bottom becomes \\(3\\), so divide by \\(3\\).",
        "misconceptionId": "G9-FRACTION:r11-B"
      },
      {
        "text": "\\(27\\sqrt{3}\\)",
        "correct": false,
        "feedback": "Chose \\(27\\sqrt{3}\\), multiplying by \\(3\\) where you should divide by \\(3\\). After multiplying top and bottom by \\(\\sqrt{3}\\), the bottom is \\(3\\).",
        "misconceptionId": "G9-WRONGOP:r11-C"
      },
      {
        "text": "\\(3\\sqrt{3}\\)",
        "correct": true,
        "feedback": "Correct. Multiply top and bottom by \\(\\sqrt{3}\\): \\(\\frac{9}{\\sqrt{3}} = \\frac{9\\sqrt{3}}{3} = 3\\sqrt{3}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for rationalising a one-term denominator.",
    "forward": "In a later chapter (Ch21) you meet exact values such as \\(\\frac{1}{\\sqrt{2}}\\) and rationalise them.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:r11-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — Cancelling the root away.",
        "remediation": "The top is multiplied by \\(\\sqrt{3}\\), so the root stays on the top: \\(9\\sqrt{3} ÷ 3\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:r11-B",
        "description": "Chose \\(9\\sqrt{3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Multiplying the top by \\(\\sqrt{3}\\) but not dividing by the \\(3\\) from \\(\\sqrt{3} × \\sqrt{3}\\).",
        "remediation": "The bottom becomes \\(3\\), so divide by \\(3\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:r11-C",
        "description": "Chose \\(27\\sqrt{3}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying by \\(3\\) where you should divide by \\(3\\).",
        "remediation": "After multiplying top and bottom by \\(\\sqrt{3}\\), the bottom is \\(3\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Simplify \\(6x^{6} ÷ 3x^{3}\\).",
    "options": [
      {
        "text": "\\(2x^{9}\\)",
        "correct": false,
        "feedback": "Chose \\(2x^{9}\\), adding the powers. When you divide, you subtract the powers: \\(6 − 3 = 3\\).",
        "misconceptionId": "G9-INDEX:r12-A"
      },
      {
        "text": "\\(2x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2x^{2}\\), dividing the powers, \\(6 ÷ 3 = 2\\). When you divide, you subtract the powers: \\(6 − 3 = 3\\).",
        "misconceptionId": "G9-INDEX:r12-B"
      },
      {
        "text": "\\(18x^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(18x^{3}\\), multiplying \\(6 × 3\\). Dividing terms divides the coefficients: \\(6 ÷ 3 = 2\\).",
        "misconceptionId": "G9-WRONGOP:r12-C"
      },
      {
        "text": "\\(2x^{3}\\)",
        "correct": true,
        "feedback": "Correct. \\(6 ÷ 3 = 2\\) and \\(x^{6} ÷ x^{3} = x^{3}\\), so the answer is \\(2x^{3}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for applying index laws to algebraic powers.",
    "forward": "In a later chapter the same index laws simplify products inside algebraic fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r12-A",
        "description": "Chose \\(2x^{9}\\)",
        "rootCause": "Exponent Rule Confused — Adding the powers.",
        "remediation": "When you divide, you subtract the powers: \\(6 − 3 = 3\\)."
      },
      {
        "misconceptionId": "G9-INDEX:r12-B",
        "description": "Chose \\(2x^{2}\\)",
        "rootCause": "Exponent Rule Confused — Dividing the powers, \\(6 ÷ 3 = 2\\).",
        "remediation": "When you divide, you subtract the powers: \\(6 − 3 = 3\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:r12-C",
        "description": "Chose \\(18x^{3}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying \\(6 × 3\\).",
        "remediation": "Dividing terms divides the coefficients: \\(6 ÷ 3 = 2\\)."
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
  title: "Real Numbers, Indices and Surds — Advanced Core",
  subtitle: "Grade 9 · Level 2 · Advanced Core",
  description: "Number sets and rational numbers, decimal expansions, irrational numbers and the real line, laws of indices, and surds — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The diagnostic that follows is not timed, but the questions now take two steps: for example, simplify first and then combine, or write both numbers with the same base and then use a law of indices. Write each step on paper before you choose. Some options are a half-finished step, so check what form the question asks for. Some questions show a learner's working and ask for the first step that goes wrong. Every wrong option describes a common route, so reading the feedback after each question is part of the work.</p><p>You will meet all six topics, mixed together.</p>",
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
