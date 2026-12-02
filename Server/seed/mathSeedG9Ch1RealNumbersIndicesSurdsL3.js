// Real Numbers, Indices and Surds — Grade 9, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch01-real-numbers-indices-surds-level-3.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch1RealNumbersIndicesSurdsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-1-real-numbers-indices-surds";
const CHAPTER_NAME = "Real Numbers, Indices and Surds";
const LEVEL = 3;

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
    "question": "Which of these numbers can be written in the form \\(\\frac{p}{q}\\), where \\(p\\) and \\(q\\) are integers and \\(q ≠ 0\\)?",
    "options": [
      {
        "text": "\\(\\sqrt{19}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{19}\\). \\(19\\) lies between \\(4^{2} = 16\\) and \\(5^{2} = 25\\), so it is not a perfect square and \\(\\sqrt{19}\\) is irrational: it cannot be written as \\(\\frac{p}{q}\\).",
        "misconceptionId": "G9-IDENTITY:w1-A"
      },
      {
        "text": "\\(\\sqrt{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{3}\\). \\(3\\) lies between \\(1^{2} = 1\\) and \\(2^{2} = 4\\), so it is not a perfect square and \\(\\sqrt{3}\\) is irrational: it cannot be written as \\(\\frac{p}{q}\\).",
        "misconceptionId": "G9-IDENTITY:w1-B"
      },
      {
        "text": "\\(\\sqrt{30}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{30}\\). \\(30\\) lies between \\(5^{2} = 25\\) and \\(6^{2} = 36\\), so it is not a perfect square and \\(\\sqrt{30}\\) is irrational: it cannot be written as \\(\\frac{p}{q}\\).",
        "misconceptionId": "G9-IDENTITY:w1-C"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\) can be written as a fraction with integer top and bottom, so it is rational."
      }
    ],
    "retryHint": "Ask of each number: does it equal a fraction of two whole numbers? A root of a perfect square does.",
    "backward": "Writing a number as a fraction of two integers, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter you work with fractions that contain letters.",
    "misconceptions": [
      {
        "misconceptionId": "G9-IDENTITY:w1-A",
        "description": "Chose \\(\\sqrt{19}\\)",
        "rootCause": "Algebraic Identity Misapplied — \\(19\\) lies between \\(4^{2} = 16\\) and \\(5^{2} = 25\\), so it is not a perfect square and \\(\\sqrt{19}\\) is irrational: it cannot be written as \\(\\frac{p}{q}\\).",
        "remediation": "Match the expression to the identity first: a² − b² = (a − b)(a + b) has exactly two square terms."
      },
      {
        "misconceptionId": "G9-IDENTITY:w1-B",
        "description": "Chose \\(\\sqrt{3}\\)",
        "rootCause": "Algebraic Identity Misapplied — \\(3\\) lies between \\(1^{2} = 1\\) and \\(2^{2} = 4\\), so it is not a perfect square and \\(\\sqrt{3}\\) is irrational: it cannot be written as \\(\\frac{p}{q}\\).",
        "remediation": "Match the expression to the identity first: a² − b² = (a − b)(a + b) has exactly two square terms."
      },
      {
        "misconceptionId": "G9-IDENTITY:w1-C",
        "description": "Chose \\(\\sqrt{30}\\)",
        "rootCause": "Algebraic Identity Misapplied — \\(30\\) lies between \\(5^{2} = 25\\) and \\(6^{2} = 36\\), so it is not a perfect square and \\(\\sqrt{30}\\) is irrational: it cannot be written as \\(\\frac{p}{q}\\).",
        "remediation": "Match the expression to the identity first: a² − b² = (a − b)(a + b) has exactly two square terms."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "What is the value of \\(144^{\\frac{1}{2}}\\)?",
    "options": [
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\), taking the negative square root. A power of \\(\\frac{1}{2}\\) means the positive square root.",
        "misconceptionId": "G9-SIGN:w2-A"
      },
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. \\(144^{\\frac{1}{2}}\\) is the square root of \\(144\\), and \\(12^{2} = 144\\), so it equals \\(12\\)."
      },
      {
        "text": "\\(20\\,736\\)",
        "correct": false,
        "feedback": "Chose \\(20\\,736\\), reading the power \\(\\frac{1}{2}\\) as \\(2\\). A power of \\(\\frac{1}{2}\\) means \"the square root\", not \"to the power \\(2\\)\".",
        "misconceptionId": "G9-INDEX:w2-C"
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\), halving \\(144\\). A power of \\(\\frac{1}{2}\\) is a square root, not half of the number.",
        "misconceptionId": "G9-WRONGOP:w2-D"
      }
    ],
    "retryHint": "A power of \\(\\frac{1}{2}\\) means the square root. Which number multiplies by itself \\(2\\) times to give \\(144\\)?",
    "backward": "Square roots and cube roots, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter fractional indices rewrite roots inside equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w2-A",
        "description": "Chose \\(−12\\)",
        "rootCause": "Sign Error (Negative Numbers) — Taking the negative square root.",
        "remediation": "A power of \\(\\frac{1}{2}\\) means the positive square root."
      },
      {
        "misconceptionId": "G9-INDEX:w2-C",
        "description": "Chose \\(20\\,736\\)",
        "rootCause": "Exponent Rule Confused — Reading the power \\(\\frac{1}{2}\\) as \\(2\\).",
        "remediation": "A power of \\(\\frac{1}{2}\\) means \"the square root\", not \"to the power \\(2\\)\"."
      },
      {
        "misconceptionId": "G9-WRONGOP:w2-D",
        "description": "Chose \\(72\\)",
        "rootCause": "Wrong Operation Substituted — Halving \\(144\\).",
        "remediation": "A power of \\(\\frac{1}{2}\\) is a square root, not half of the number."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "Write \\(\\frac{14}{15}\\) as a decimal.",
    "options": [
      {
        "text": "\\(0.93\\)",
        "correct": false,
        "feedback": "Chose \\(0.93\\), stopping after the digits shown as if the decimal ended. \\(\\frac{14}{15}\\) never ends: the digit \\(3\\) keeps repeating, so the decimal is not terminating.",
        "misconceptionId": "G9-INCOMPLETE:w3-A"
      },
      {
        "text": "\\(0.9333\\ldots\\)",
        "correct": true,
        "feedback": "Correct. \\(14 ÷ 15 = 0.9333\\ldots\\): the digit \\(3\\) repeats for ever."
      },
      {
        "text": "\\(0.999\\ldots\\)",
        "correct": false,
        "feedback": "Chose \\(0.999\\ldots\\), repeating only the first digit. The repeating part of \\(\\frac{14}{15}\\) is \\(3\\), which starts after \\(9\\).",
        "misconceptionId": "G9-PARTIAL:w3-C"
      },
      {
        "text": "\\(0.939393\\ldots\\)",
        "correct": false,
        "feedback": "Chose \\(0.939393\\ldots\\), repeating all the digits \\(93\\) together. Only \\(3\\) repeats; the \\(9\\) comes first and does not repeat.",
        "misconceptionId": "G9-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Divide \\(14\\) by \\(15\\) and keep going until the same remainder comes round again.",
    "backward": "Dividing the top number by the bottom when digits repeat, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter switching between fraction and decimal form speeds up percentage work.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w3-A",
        "description": "Chose \\(0.93\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopping after the digits shown as if the decimal ended.",
        "remediation": "\\(\\frac{14}{15}\\) never ends: the digit \\(3\\) keeps repeating, so the decimal is not terminating."
      },
      {
        "misconceptionId": "G9-PARTIAL:w3-C",
        "description": "Chose \\(0.999\\ldots\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Repeating only the first digit.",
        "remediation": "The repeating part of \\(\\frac{14}{15}\\) is \\(3\\), which starts after \\(9\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w3-D",
        "description": "Chose \\(0.939393\\ldots\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Repeating all the digits \\(93\\) together.",
        "remediation": "Only \\(3\\) repeats; the \\(9\\) comes first and does not repeat."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Write \\(\\frac{12}{\\sqrt{2}}\\) with a whole-number denominator, in simplest form.",
    "options": [
      {
        "text": "\\(6\\sqrt{2}\\)",
        "correct": true,
        "feedback": "Correct. Multiply top and bottom by \\(\\sqrt{2}\\): \\(\\frac{12}{\\sqrt{2}} = \\frac{12\\sqrt{2}}{2} = 6\\sqrt{2}\\)."
      },
      {
        "text": "\\(24\\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(24\\sqrt{2}\\), multiplying by \\(2\\) where you should divide by \\(2\\). After multiplying top and bottom by \\(\\sqrt{2}\\), the bottom is \\(2\\).",
        "misconceptionId": "G9-WRONGOP:w4-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), cancelling the root away. The top is multiplied by \\(\\sqrt{2}\\), so the root stays on the top: \\(12\\sqrt{2} ÷ 2\\).",
        "misconceptionId": "G9-SURD:w4-C"
      },
      {
        "text": "\\(12\\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(12\\sqrt{2}\\), multiplying the top by \\(\\sqrt{2}\\) but not dividing by the \\(2\\) from \\(\\sqrt{2} × \\sqrt{2}\\). The bottom becomes \\(2\\), so divide by \\(2\\).",
        "misconceptionId": "G9-FRACTION:w4-D"
      }
    ],
    "retryHint": "Multiply the top and the bottom by \\(\\sqrt{2}\\). What is \\(\\sqrt{2} × \\sqrt{2}\\)?",
    "backward": "A square root times itself, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Ch21) you meet exact values such as \\(\\frac{1}{\\sqrt{2}}\\) and rationalise them.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w4-B",
        "description": "Chose \\(24\\sqrt{2}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplying by \\(2\\) where you should divide by \\(2\\).",
        "remediation": "After multiplying top and bottom by \\(\\sqrt{2}\\), the bottom is \\(2\\)."
      },
      {
        "misconceptionId": "G9-SURD:w4-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — Cancelling the root away.",
        "remediation": "The top is multiplied by \\(\\sqrt{2}\\), so the root stays on the top: \\(12\\sqrt{2} ÷ 2\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:w4-D",
        "description": "Chose \\(12\\sqrt{2}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Multiplying the top by \\(\\sqrt{2}\\) but not dividing by the \\(2\\) from \\(\\sqrt{2} × \\sqrt{2}\\).",
        "remediation": "The bottom becomes \\(2\\), so divide by \\(2\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "Point \\(P\\) is marked on the number line. Which of these numbers is at \\(P\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 718 100\" width=\"718\" height=\"100\" role=\"img\" aria-label=\"A number line labelled at the whole numbers from 0 to 9; between 6 and 7 a point P is drawn, visibly closer to 6.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A number line labelled at the whole numbers from 0 to 9; between 6 and 7 a point P is drawn, visibly closer to 6.</title>\n<line x1=\"18\" y1=\"58\" x2=\"700\" y2=\"58\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<polygon points=\"12,58 22,53 22,63\" fill=\"#1f2937\"/>\n<polygon points=\"706,58 696,53 696,63\" fill=\"#1f2937\"/>\n<line class=\"tick\" x1=\"44\" y1=\"50\" x2=\"44\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"44\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">0</text>\n<line class=\"tick\" x1=\"114\" y1=\"50\" x2=\"114\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"114\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">1</text>\n<line class=\"tick\" x1=\"184\" y1=\"50\" x2=\"184\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"184\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">2</text>\n<line class=\"tick\" x1=\"254\" y1=\"50\" x2=\"254\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"254\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">3</text>\n<line class=\"tick\" x1=\"324\" y1=\"50\" x2=\"324\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"324\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">4</text>\n<line class=\"tick\" x1=\"394\" y1=\"50\" x2=\"394\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"394\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">5</text>\n<line class=\"tick\" x1=\"464\" y1=\"50\" x2=\"464\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"464\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">6</text>\n<line class=\"tick\" x1=\"534\" y1=\"50\" x2=\"534\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"534\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">7</text>\n<line class=\"tick\" x1=\"604\" y1=\"50\" x2=\"604\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"604\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">8</text>\n<line class=\"tick\" x1=\"674\" y1=\"50\" x2=\"674\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" x=\"674\" y=\"88\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1f2937\">9</text>\n<circle id=\"P\" cx=\"486.72\" cy=\"58\" r=\"6.5\" fill=\"#1d4ed8\"/>\n<text class=\"point-label\" x=\"486.72\" y=\"40\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"bold\" fill=\"#1d4ed8\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\sqrt{57}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{57}\\). \\(57\\) is more than \\(7^{2} = 49\\), so \\(\\sqrt{57}\\) is more than \\(7\\): it lies to the right of the interval where \\(P\\) is.",
        "misconceptionId": "G9-OTHER:w5-A"
      },
      {
        "text": "\\(\\sqrt{55}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{55}\\). \\(55\\) is more than \\(7^{2} = 49\\), so \\(\\sqrt{55}\\) is more than \\(7\\): it lies to the right of the interval where \\(P\\) is.",
        "misconceptionId": "G9-OTHER:w5-B"
      },
      {
        "text": "\\(\\sqrt{40}\\)",
        "correct": true,
        "feedback": "Correct. \\(P\\) is between \\(6\\) and \\(7\\), nearer \\(6\\). \\(6^{2} = 36 &lt; 40 &lt; 49 = 7^{2}\\), and \\(40\\) is less than \\(6.5^{2} = 42.25\\), so \\(\\sqrt{40}\\) is less than \\(6.5\\), the halfway mark, and is nearer \\(6\\). The other roots are in a different interval or nearer \\(7\\)."
      },
      {
        "text": "\\(\\sqrt{47}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{47}\\). It lies between \\(6\\) and \\(7\\), but on the other side of the halfway mark: \\(47\\) is more than \\(6.5^{2} = 42.25\\), so \\(\\sqrt{47}\\) is more than \\(6.5\\), the halfway mark, and is nearer \\(7\\). \\(P\\) is nearer \\(6\\).",
        "misconceptionId": "G9-REARRANGE:w5-D"
      }
    ],
    "retryHint": "Square the halfway mark and each number: which root lies between \\(6\\) and \\(7\\), on the same side of the middle as \\(P\\)?",
    "backward": "Reading a position on a number line, from earlier years.",
    "forward": "In a later chapter you read values from scales on graph axes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w5-A",
        "description": "Chose \\(\\sqrt{57}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(57\\) is more than \\(7^{2} = 49\\), so \\(\\sqrt{57}\\) is more than \\(7\\): it lies to the right of the interval where \\(P\\) is.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:w5-B",
        "description": "Chose \\(\\sqrt{55}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(55\\) is more than \\(7^{2} = 49\\), so \\(\\sqrt{55}\\) is more than \\(7\\): it lies to the right of the interval where \\(P\\) is.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-REARRANGE:w5-D",
        "description": "Chose \\(\\sqrt{47}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It lies between \\(6\\) and \\(7\\), but on the other side of the halfway mark: \\(47\\) is more than \\(6.5^{2} = 42.25\\), so \\(\\sqrt{47}\\) is more than \\(6.5\\), the halfway mark, and is nearer \\(7\\).",
        "remediation": "\\(P\\) is nearer \\(6\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "Write \\((\\sqrt{6})^{5}\\) in the form \\(a\\sqrt{b}\\) (\\(a\\), \\(b\\) integers, \\(b\\) as small as possible).",
    "options": [
      {
        "text": "\\(7776\\)",
        "correct": false,
        "feedback": "Chose \\(7776\\), working out \\(6^{5}\\) and dropping the root. \\((\\sqrt{6})^{5}\\) still contains a root when the power is odd.",
        "misconceptionId": "G9-INDEX:w6-A"
      },
      {
        "text": "\\(36\\sqrt{6}\\)",
        "correct": true,
        "feedback": "Correct. \\((\\sqrt{6})^{2} = 6\\), so \\((\\sqrt{6})^{5} = (\\sqrt{6})^{4} × \\sqrt{6} = 6^{2} × \\sqrt{6} = 36\\sqrt{6}\\)."
      },
      {
        "text": "\\(216\\sqrt{6}\\)",
        "correct": false,
        "feedback": "Chose \\(216\\sqrt{6}\\), one pair of roots too many. \\((\\sqrt{6})^{4} = 36\\), so the answer is \\(36\\sqrt{6}\\).",
        "misconceptionId": "G9-SIMULT:w6-C"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\), stopping at \\((\\sqrt{6})^{4} = 36\\). There is still one more \\(\\sqrt{6}\\) to multiply in.",
        "misconceptionId": "G9-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "Split \\((\\sqrt{6})^{5}\\) into pairs of \\(\\sqrt{6}\\). Each pair equals \\(6\\).",
    "backward": "Pairs of a root multiplying to a whole number, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you simplify powers of roots in the quadratic formula.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w6-A",
        "description": "Chose \\(7776\\)",
        "rootCause": "Exponent Rule Confused — Working out \\(6^{5}\\) and dropping the root.",
        "remediation": "\\((\\sqrt{6})^{5}\\) still contains a root when the power is odd."
      },
      {
        "misconceptionId": "G9-SIMULT:w6-C",
        "description": "Chose \\(216\\sqrt{6}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — One pair of roots too many.",
        "remediation": "\\((\\sqrt{6})^{4} = 36\\), so the answer is \\(36\\sqrt{6}\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w6-D",
        "description": "Chose \\(36\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopping at \\((\\sqrt{6})^{4} = 36\\).",
        "remediation": "There is still one more \\(\\sqrt{6}\\) to multiply in."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "How many of these numbers are integers? \\(0.5\\), \\(\\frac{16}{8}\\), \\(−\\frac{5}{3}\\), \\(5\\), \\(9\\), \\(−7\\)",
    "options": [
      {
        "text": "\\(6\\) numbers",
        "correct": false,
        "feedback": "Chose \\(6\\) numbers. Counted two of the numbers that are not integers as well, giving \\(6\\). Each of them lies between two integers.",
        "misconceptionId": "G9-COUNT:w7-A"
      },
      {
        "text": "\\(3\\) numbers",
        "correct": false,
        "feedback": "Chose \\(3\\) numbers, leaving out \\(\\frac{16}{8}\\). It looks like a fraction, but \\(16 ÷ 8 = 2\\) is an integer.",
        "misconceptionId": "G9-INCOMPLETE:w7-B"
      },
      {
        "text": "\\(4\\) numbers",
        "correct": true,
        "feedback": "Correct. The integers are \\(5\\), \\(9\\), \\(−7\\), together with \\(\\frac{16}{8} = 2\\). That makes \\(4\\) numbers."
      },
      {
        "text": "\\(2\\) numbers",
        "correct": false,
        "feedback": "Chose \\(2\\) numbers. Counted the numbers that are not integers, \\(2\\), instead of the ones that are. The question asks how many are integers.",
        "misconceptionId": "G9-COUNT:w7-D"
      }
    ],
    "retryHint": "Simplify each fraction first. A number is an integer when it equals a whole number or a negative whole number.",
    "backward": "Integers, decimals and negative numbers, from earlier years.",
    "forward": "In a later chapter you list the integers that satisfy an inequality.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:w7-A",
        "description": "Chose \\(6\\) numbers",
        "rootCause": "Counting Off-By-One — Counted two of the numbers that are not integers as well, giving \\(6\\).",
        "remediation": "Each of them lies between two integers."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w7-B",
        "description": "Chose \\(3\\) numbers",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Leaving out \\(\\frac{16}{8}\\).",
        "remediation": "It looks like a fraction, but \\(16 ÷ 8 = 2\\) is an integer."
      },
      {
        "misconceptionId": "G9-COUNT:w7-D",
        "description": "Chose \\(2\\) numbers",
        "rootCause": "Counting Off-By-One — Counted the numbers that are not integers, \\(2\\), instead of the ones that are.",
        "remediation": "The question asks how many are integers."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "If \\(x^{\\frac{2}{3}} = 16\\) and \\(x &gt; 0\\), what is \\(x\\)?",
    "options": [
      {
        "text": "\\(x = 64\\)",
        "correct": true,
        "feedback": "Correct. Raise both sides to the power \\(\\frac{3}{2}\\): \\(x = 16^{\\frac{3}{2}}\\). The square root of \\(16\\) is \\(4\\), and \\(4^{3} = 64\\)."
      },
      {
        "text": "\\(x = 24\\)",
        "correct": false,
        "feedback": "Chose \\(x = 24\\). It multiplies \\(16\\) by \\(\\frac{3}{2}\\), treating the index as a multiplier.",
        "misconceptionId": "G9-INDEX:w8-B"
      },
      {
        "text": "\\(x = 4096\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4096\\). It raises \\(16\\) to the power \\(3\\) but forgets the square root.",
        "misconceptionId": "G9-INDEX:w8-C"
      },
      {
        "text": "\\(x = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\). It takes the square root of \\(16\\) but stops there; that is \\(x^{\\frac{1}{3}}\\), not \\(x\\).",
        "misconceptionId": "G9-SURD:w8-D"
      }
    ],
    "retryHint": "Raise both sides to the reciprocal of the index: \\(x^{\\frac{p}{q}} = v\\) gives \\(x = v^{\\frac{q}{p}}\\).",
    "backward": "Powers and roots of whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in solving an equation with a fractional index.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w8-B",
        "description": "Chose \\(x = 24\\)",
        "rootCause": "Exponent Rule Confused — It multiplies \\(16\\) by \\(\\frac{3}{2}\\), treating the index as a multiplier.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:w8-C",
        "description": "Chose \\(x = 4096\\)",
        "rootCause": "Exponent Rule Confused — It raises \\(16\\) to the power \\(3\\) but forgets the square root.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-SURD:w8-D",
        "description": "Chose \\(x = 4\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It takes the square root of \\(16\\) but stops there; that is \\(x^{\\frac{1}{3}}\\), not \\(x\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "Here is a worked attempt at \\(0.444\\ldots − 0.333\\ldots\\), with each decimal written as a fraction on the way. Check each line against the one before it. Step 1: \\(0.444\\ldots = \\frac{4}{10}\\); Step 2: \\(0.333\\ldots = \\frac{3}{9}\\); Step 3: \\(\\frac{4}{10} − \\frac{3}{9} = \\frac{1}{15}\\). Which is the first step that goes wrong?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is correct: the fractions are combined over a common bottom, giving \\(\\frac{1}{15}\\).",
        "misconceptionId": "G9-STEP:d1-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: one repeating digit gives a \\(9\\) on the bottom, so \\(0.444\\ldots = \\frac{4}{9}\\), not \\(\\frac{4}{10}\\).",
        "misconceptionId": "G9-STEP:d1-B"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Step 1 is where the working goes wrong: one repeating digit gives a \\(9\\) on the bottom, so \\(0.444\\ldots = \\frac{4}{9}\\), not \\(\\frac{4}{10}\\). Later lines can look tidy because they build on the wrong line; the mistake is still the first line that is false."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct: one repeating digit gives a \\(9\\) on the bottom: \\(0.333\\ldots = \\frac{3}{9}\\).",
        "misconceptionId": "G9-STEP:d1-D"
      }
    ],
    "backward": "Writing recurring decimals as fractions and subtracting fractions, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter the same skill returns in finding the first wrong line in a worked decimal calculation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d1-A",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: the fractions are combined over a common bottom, giving \\(\\frac{1}{15}\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d1-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: one repeating digit gives a \\(9\\) on the bottom, so \\(0.444\\ldots = \\frac{4}{9}\\), not \\(\\frac{4}{10}\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d1-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: one repeating digit gives a \\(9\\) on the bottom: \\(0.333\\ldots = \\frac{3}{9}\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "A square garden has an area of \\(88\\) square metres. Fencing is sold only in whole metres. What is the least length of fencing that will go all the way round it?",
    "options": [
      {
        "text": "\\(38\\) \\(m\\)",
        "correct": true,
        "feedback": "Correct. The side is \\(\\sqrt{88}\\) \\(m\\), so the perimeter is \\(4\\sqrt{88} = \\sqrt{16 × 88} = \\sqrt{1408}\\) \\(m\\). \\(37^{2} = 1369\\) and \\(38^{2} = 1444\\), so \\(\\sqrt{1408}\\) is between \\(37\\) and \\(38\\). The least whole length that is enough is \\(38\\) \\(m\\)."
      },
      {
        "text": "\\(40\\) \\(m\\)",
        "correct": false,
        "feedback": "Chose \\(40\\) \\(m\\). It rounds the side \\(\\sqrt{88}\\) up to \\(10\\) \\(m\\) first, then multiplies by \\(4\\). Round only the perimeter, \\(4\\sqrt{88}\\).",
        "misconceptionId": "G9-ROUND:d2-B"
      },
      {
        "text": "\\(37\\) \\(m\\)",
        "correct": false,
        "feedback": "Chose \\(37\\) \\(m\\). It rounds the perimeter \\(4\\sqrt{88} = \\sqrt{1408}\\) down to \\(37\\) \\(m\\). \\(37^{2} = 1369 &lt; 1408\\), so \\(37\\) \\(m\\) is not enough.",
        "misconceptionId": "G9-ROUND:d2-C"
      },
      {
        "text": "\\(36\\) \\(m\\)",
        "correct": false,
        "feedback": "Chose \\(36\\) \\(m\\). It rounds the side \\(\\sqrt{88}\\) down to \\(9\\) \\(m\\). That length would be too short.",
        "misconceptionId": "G9-ROUND:d2-D"
      }
    ],
    "backward": "Estimating a square root between two whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in deciding which whole numbers a perimeter in surd form lies between.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d2-B",
        "description": "Chose \\(40\\) \\(m\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds the side \\(\\sqrt{88}\\) up to \\(10\\) \\(m\\) first, then multiplies by \\(4\\).",
        "remediation": "Round only the perimeter, \\(4\\sqrt{88}\\)."
      },
      {
        "misconceptionId": "G9-ROUND:d2-C",
        "description": "Chose \\(37\\) \\(m\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds the perimeter \\(4\\sqrt{88} = \\sqrt{1408}\\) down to \\(37\\) \\(m\\).",
        "remediation": "\\(37^{2} = 1369 &lt; 1408\\), so \\(37\\) \\(m\\) is not enough."
      },
      {
        "misconceptionId": "G9-ROUND:d2-D",
        "description": "Chose \\(36\\) \\(m\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds the side \\(\\sqrt{88}\\) down to \\(9\\) \\(m\\).",
        "remediation": "That length would be too short."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "One square tile has area \\(216\\) cm² and another has area \\(96\\) cm². The side of the first is how many times the side of the second?",
    "options": [
      {
        "text": "\\(2\\sqrt{6}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\sqrt{6}\\). It finds how much longer the first side is: \\(6\\sqrt{6} − 4\\sqrt{6}\\). The question asks how many times as long.",
        "misconceptionId": "G9-WRONGQ:d3-A"
      },
      {
        "text": "\\(\\frac{3}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{216} = 6\\sqrt{6}\\) and \\(\\sqrt{96} = 4\\sqrt{6}\\). Dividing, the \\(\\sqrt{6}\\) cancels: \\(6\\sqrt{6} ÷ 4\\sqrt{6} = \\frac{3}{2}\\), a rational number even though both sides are irrational."
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). It divides the smaller side by the larger one. The question asks how many times longer the larger side is, so divide the larger side by the smaller.",
        "misconceptionId": "G9-COMPARE:d3-C"
      },
      {
        "text": "\\(\\frac{9}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{4}\\). It divides the areas, \\(\\frac{216}{96}\\). Area grows with the square of the side, so take square roots first.",
        "misconceptionId": "G9-WRONGOP:d3-D"
      }
    ],
    "backward": "Simplifying a root by taking out a square factor, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in comparing the sides of two squares from their areas.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d3-A",
        "description": "Chose \\(2\\sqrt{6}\\)",
        "rootCause": "Wrong Value Reported — It finds how much longer the first side is: \\(6\\sqrt{6} − 4\\sqrt{6}\\).",
        "remediation": "The question asks how many times as long."
      },
      {
        "misconceptionId": "G9-COMPARE:d3-C",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Values Not Actually Compared — It divides the smaller side by the larger one.",
        "remediation": "The question asks how many times longer the larger side is, so divide the larger side by the smaller."
      },
      {
        "misconceptionId": "G9-WRONGOP:d3-D",
        "description": "Chose \\(\\frac{9}{4}\\)",
        "rootCause": "Wrong Operation Substituted — It divides the areas, \\(\\frac{216}{96}\\).",
        "remediation": "Area grows with the square of the side, so take square roots first."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Here is a worked attempt at \\((2^{2})^{4} ÷ 2^{2}\\). Check each line against the one before it. Step 1: \\((2^{2})^{4} = 2^{6}\\); Step 2: \\(2^{6} ÷ 2^{2} = 2^{4}\\); Step 3: \\(2^{4} = 16\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is correct: \\(2^{4}\\) means \\(2\\) multiplied by itself \\(4\\) times, which is \\(16\\).",
        "misconceptionId": "G9-STEP:d4-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: a power of a power multiplies the powers: \\(2 × 4 = 8\\), not \\(2 + 4 = 6\\).",
        "misconceptionId": "G9-STEP:d4-B"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Step 1 is where the working goes wrong: a power of a power multiplies the powers: \\(2 × 4 = 8\\), not \\(2 + 4 = 6\\). The steps after it are carried out correctly on the wrong line, so the mistake is the first false line."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct: dividing subtracts the powers, \\(6 − 2 = 4\\).",
        "misconceptionId": "G9-STEP:d4-D"
      }
    ],
    "backward": "A power of a power, checked line by line, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use the same skill again for finding the first wrong line in a worked index calculation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d4-A",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: \\(2^{4}\\) means \\(2\\) multiplied by itself \\(4\\) times, which is \\(16\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d4-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: a power of a power multiplies the powers: \\(2 × 4 = 8\\), not \\(2 + 4 = 6\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d4-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: dividing subtracts the powers, \\(6 − 2 = 4\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "A tank is filled to \\(0.222\\ldots\\) of its capacity. After \\(16\\) litres are poured in, it is filled to \\(0.666\\ldots\\) of its capacity. What is the capacity of the tank?",
    "options": [
      {
        "text": "\\(40\\) litres",
        "correct": false,
        "feedback": "Chose \\(40\\) litres. It uses \\(0.666\\ldots − 0.222\\ldots = 0.4\\), as if the decimals stopped. \\(0.444\\ldots\\) is \\(\\frac{4}{9}\\), not \\(\\frac{4}{10}\\).",
        "misconceptionId": "G9-OTHER:d5-A"
      },
      {
        "text": "\\(36\\) litres",
        "correct": true,
        "feedback": "Correct. \\(0.222\\ldots = \\frac{2}{9}\\) and \\(0.666\\ldots = \\frac{6}{9}\\), so the \\(16\\) litres fill \\(\\frac{6}{9} − \\frac{2}{9} = \\frac{4}{9}\\) of the tank. Capacity = \\(16 ÷ \\frac{4}{9} = 16 × \\frac{9}{4} = 36\\) litres."
      },
      {
        "text": "\\(\\frac{64}{9}\\) litres",
        "correct": false,
        "feedback": "Chose \\(\\frac{64}{9}\\) litres. It multiplies \\(16\\) by \\(\\frac{4}{9}\\). The \\(16\\) litres are \\(\\frac{4}{9}\\) of the capacity, so divide by \\(\\frac{4}{9}\\).",
        "misconceptionId": "G9-WRONGOP:d5-C"
      },
      {
        "text": "\\(24\\) litres",
        "correct": false,
        "feedback": "Chose \\(24\\) litres. It treats the \\(16\\) litres as \\(0.666\\ldots\\) of the capacity, as if the tank started empty.",
        "misconceptionId": "G9-OTHER:d5-D"
      }
    ],
    "backward": "Writing a recurring decimal as a fraction, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you use the same skill again for turning recurring decimals into fractions to find a whole amount.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d5-A",
        "description": "Chose \\(40\\) litres",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses \\(0.666\\ldots − 0.222\\ldots = 0.4\\), as if the decimals stopped.",
        "remediation": "\\(0.444\\ldots\\) is \\(\\frac{4}{9}\\), not \\(\\frac{4}{10}\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d5-C",
        "description": "Chose \\(\\frac{64}{9}\\) litres",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(16\\) by \\(\\frac{4}{9}\\).",
        "remediation": "The \\(16\\) litres are \\(\\frac{4}{9}\\) of the capacity, so divide by \\(\\frac{4}{9}\\)."
      },
      {
        "misconceptionId": "G9-OTHER:d5-D",
        "description": "Chose \\(24\\) litres",
        "rootCause": "Not Yet Grouped (Grade 9) — It treats the \\(16\\) litres as \\(0.666\\ldots\\) of the capacity, as if the tank started empty.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "A square has area \\(5^{5}\\) cm². Write the length of its side in the form \\(p\\sqrt{q}\\), where \\(p\\) and \\(q\\) are whole numbers and \\(q\\) is as small as possible.",
    "options": [
      {
        "text": "\\(\\frac{3125}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3125}{2}\\). It halves the area instead of taking its square root. The side is \\(\\sqrt{5^{5}} = 5^{\\frac{5}{2}}\\).",
        "misconceptionId": "G9-SURD:d6-A"
      },
      {
        "text": "\\(2.5\\sqrt{5}\\)",
        "correct": false,
        "feedback": "Chose \\(2.5\\sqrt{5}\\). It writes the index \\(\\frac{5}{2} = 2.5\\) in front of \\(\\sqrt{5}\\). \\(5^{\\frac{5}{2}} = 5^{2} × 5^{\\frac{1}{2}} = 25\\sqrt{5}\\).",
        "misconceptionId": "G9-INDEX:d6-B"
      },
      {
        "text": "\\(25\\sqrt{5}\\)",
        "correct": true,
        "feedback": "Correct. The side is \\(\\sqrt{5^{5}} = 5^{\\frac{5}{2}} = 5^{2} × 5^{\\frac{1}{2}} = 25\\sqrt{5}\\) cm."
      },
      {
        "text": "\\(125\\)",
        "correct": false,
        "feedback": "Chose \\(125\\). It takes \\(2\\) away from the index to undo the square. A square root halves the index: \\(5 ÷ 2\\).",
        "misconceptionId": "G9-INDEX:d6-D"
      }
    ],
    "backward": "Powers and square roots of whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use the same skill again for writing the side of a square with a power for its area as a surd.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:d6-A",
        "description": "Chose \\(\\frac{3125}{2}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It halves the area instead of taking its square root.",
        "remediation": "The side is \\(\\sqrt{5^{5}} = 5^{\\frac{5}{2}}\\)."
      },
      {
        "misconceptionId": "G9-INDEX:d6-B",
        "description": "Chose \\(2.5\\sqrt{5}\\)",
        "rootCause": "Exponent Rule Confused — It writes the index \\(\\frac{5}{2} = 2.5\\) in front of \\(\\sqrt{5}\\).",
        "remediation": "\\(5^{\\frac{5}{2}} = 5^{2} × 5^{\\frac{1}{2}} = 25\\sqrt{5}\\)."
      },
      {
        "misconceptionId": "G9-INDEX:d6-D",
        "description": "Chose \\(125\\)",
        "rootCause": "Exponent Rule Confused — It takes \\(2\\) away from the index to undo the square.",
        "remediation": "A square root halves the index: \\(5 ÷ 2\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Solve \\(25^{x + 2} = 125^{x}\\).",
    "options": [
      {
        "text": "\\(x = 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = 6\\). It multiplies the \\(2\\) by \\(3\\), the index of the other side: \\(2x + 6 = 3x\\).",
        "misconceptionId": "G9-INDEX:d7-A"
      },
      {
        "text": "\\(x = −6\\)",
        "correct": false,
        "feedback": "Chose \\(x = −6\\). It puts the indices on the wrong sides: \\(3(x + 2) = 2x\\).",
        "misconceptionId": "G9-INDEX:d7-B"
      },
      {
        "text": "\\(x = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2\\). It writes \\(25\\) as \\(5^{2}\\) but multiplies only the \\(x\\) by \\(2\\): \\(2x + 2 = 3x\\).",
        "misconceptionId": "G9-PARTIAL:d7-C"
      },
      {
        "text": "\\(x = 4\\)",
        "correct": true,
        "feedback": "Correct. Write both sides as powers of \\(5\\): \\(25 = 5^{2}\\) and \\(125 = 5^{3}\\). So \\(5^{2(x + 2)} = 5^{3x}\\), which gives \\(2x + 4 = 3x\\) and \\(x = 4\\)."
      }
    ],
    "backward": "Writing a number as a power of a smaller number, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter equations like this one describe growth that repeats by the same factor.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d7-A",
        "description": "Chose \\(x = 6\\)",
        "rootCause": "Exponent Rule Confused — It multiplies the \\(2\\) by \\(3\\), the index of the other side: \\(2x + 6 = 3x\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:d7-B",
        "description": "Chose \\(x = −6\\)",
        "rootCause": "Exponent Rule Confused — It puts the indices on the wrong sides: \\(3(x + 2) = 2x\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-PARTIAL:d7-C",
        "description": "Chose \\(x = 2\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It writes \\(25\\) as \\(5^{2}\\) but multiplies only the \\(x\\) by \\(2\\): \\(2x + 2 = 3x\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "Work out \\(0.111\\ldots × 8^{\\frac{2}{3}}\\).",
    "options": [
      {
        "text": "\\(\\frac{4}{9}\\)",
        "correct": true,
        "feedback": "Correct. \\(0.111\\ldots = \\frac{1}{9}\\) and \\(8^{\\frac{2}{3}} = 2^{2} = 4\\), so \\(0.111\\ldots × 8^{\\frac{2}{3}} = (\\frac{1}{9}) × 4 = \\frac{4}{9}\\)."
      },
      {
        "text": "\\(\\frac{2}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{9}\\), taking only the cube root, \\(2\\), and leaving out the power \\(2\\). \\(2^{2} = 4\\).",
        "misconceptionId": "G9-INDEX:d8-B"
      },
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\), using \\(0.111\\ldots\\) as \\(\\frac{1}{10}\\). The recurring decimal \\(0.111\\ldots\\) equals \\(\\frac{1}{9}\\).",
        "misconceptionId": "G9-NUMSET:d8-C"
      },
      {
        "text": "\\(\\frac{8}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{9}\\), leaving out the index \\(\\frac{2}{3}\\) and using \\(8\\) itself. \\(8^{\\frac{2}{3}}\\) means the cube root of \\(8\\), squared: \\(2^{2} = 4\\).",
        "misconceptionId": "G9-INDEX:d8-D"
      }
    ],
    "backward": "Recurring decimals as fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter exact fraction forms are carried through longer calculations like this.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d8-B",
        "description": "Chose \\(\\frac{2}{9}\\)",
        "rootCause": "Exponent Rule Confused — Taking only the cube root, \\(2\\), and leaving out the power \\(2\\).",
        "remediation": "\\(2^{2} = 4\\)."
      },
      {
        "misconceptionId": "G9-NUMSET:d8-C",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Number Set Classification Confused — Using \\(0.111\\ldots\\) as \\(\\frac{1}{10}\\).",
        "remediation": "The recurring decimal \\(0.111\\ldots\\) equals \\(\\frac{1}{9}\\)."
      },
      {
        "misconceptionId": "G9-INDEX:d8-D",
        "description": "Chose \\(\\frac{8}{9}\\)",
        "rootCause": "Exponent Rule Confused — Leaving out the index \\(\\frac{2}{3}\\) and using \\(8\\) itself.",
        "remediation": "\\(8^{\\frac{2}{3}}\\) means the cube root of \\(8\\), squared: \\(2^{2} = 4\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "Which fraction lies strictly between \\(0.464646\\ldots\\) and \\(0.5\\)?",
    "options": [
      {
        "text": "\\(\\frac{7}{15}\\)",
        "correct": true,
        "feedback": "Correct. \\(0.464646\\ldots = \\frac{46}{99}\\). In decimals \\(\\frac{7}{15} = 0.4667\\ldots\\), which is between \\(0.4646\\ldots\\) and \\(0.5\\)."
      },
      {
        "text": "\\(\\frac{23}{50}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{23}{50}\\). It reads \\(0.464646\\ldots\\) as \\(0.46\\), so \\(\\frac{23}{50}\\) looks inside the range; but \\(0.46\\) is smaller than \\(0.464646\\ldots\\).",
        "misconceptionId": "G9-COMPARE:d9-B"
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). It is equal to \\(0.5\\), the other end point.",
        "misconceptionId": "G9-WRONGQ:d9-C"
      },
      {
        "text": "\\(\\frac{46}{99}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{46}{99}\\). It is equal to \\(0.464646\\ldots\\), so it is an end point, not strictly between.",
        "misconceptionId": "G9-COUNT:d9-D"
      }
    ],
    "backward": "Comparing fractions and decimals, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter the same comparison decides which of two exact answers to an equation is larger.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:d9-B",
        "description": "Chose \\(\\frac{23}{50}\\)",
        "rootCause": "Values Not Actually Compared — It reads \\(0.464646\\ldots\\) as \\(0.46\\), so \\(\\frac{23}{50}\\) looks inside the range; but \\(0.46\\) is smaller than \\(0.464646\\ldots\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-WRONGQ:d9-C",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Wrong Value Reported — It is equal to \\(0.5\\), the other end point.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-COUNT:d9-D",
        "description": "Chose \\(\\frac{46}{99}\\)",
        "rootCause": "Counting Off-By-One — It is equal to \\(0.464646\\ldots\\), so it is an end point, not strictly between.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Write \\(\\frac{57}{5 − \\sqrt{6}}\\) in the form \\(a + b\\sqrt{6}\\).",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). It multiplies the bottom by \\((5 + \\sqrt{6})\\) but not the top.",
        "misconceptionId": "G9-PARTIAL:d10-A"
      },
      {
        "text": "\\(15 − 3\\sqrt{6}\\)",
        "correct": false,
        "feedback": "Chose \\(15 − 3\\sqrt{6}\\). It keeps the minus sign from the denominator: \\(57(5 − \\sqrt{6}) ÷ 19\\).",
        "misconceptionId": "G9-FRACTION:d10-B"
      },
      {
        "text": "\\(285 + 57\\sqrt{6}\\)",
        "correct": false,
        "feedback": "Chose \\(285 + 57\\sqrt{6}\\). It multiplies the top by \\((5 + \\sqrt{6})\\) but leaves the bottom as \\(1\\).",
        "misconceptionId": "G9-FRACTION:d10-C"
      },
      {
        "text": "\\(15 + 3\\sqrt{6}\\)",
        "correct": true,
        "feedback": "Correct. Multiply top and bottom by \\((5 + \\sqrt{6})\\): the bottom becomes \\(5^{2} − 6 = 19\\), so \\(\\frac{57(5 + \\sqrt{6})}{19} = 15 + 3\\sqrt{6}\\)."
      }
    ],
    "backward": "Equivalent fractions made by multiplying top and bottom by the same number, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter the same conjugate step simplifies exact answers from the quadratic formula.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d10-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It multiplies the bottom by \\((5 + \\sqrt{6})\\) but not the top.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-FRACTION:d10-B",
        "description": "Chose \\(15 − 3\\sqrt{6}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It keeps the minus sign from the denominator: \\(57(5 − \\sqrt{6}) ÷ 19\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-FRACTION:d10-C",
        "description": "Chose \\(285 + 57\\sqrt{6}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It multiplies the top by \\((5 + \\sqrt{6})\\) but leaves the bottom as \\(1\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "For which value of \\(n\\) is \\(\\frac{7}{40 × n}\\) a terminating decimal?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). It gives \\(\\frac{7}{40 × 3} = \\frac{7}{120}\\), whose denominator still has the factor \\(3\\), so the decimal recurs.",
        "misconceptionId": "G9-NUMSET:d11-A"
      },
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. A fraction in lowest terms terminates when its denominator has no prime factors except \\(2\\) and \\(5\\). \\(40 = 2 × 2 × 2 × 5\\), so the \\(40\\) is fine. \\(n = 7\\) is a factor of \\(7\\), so it cancels, giving \\(\\frac{7}{40 × 7} = \\frac{1}{40}\\), which terminates. Each of the other choices leaves a factor such as \\(3\\) in the denominator."
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). It gives \\(\\frac{7}{40 × 21} = \\frac{1}{120}\\), whose denominator still has the factor \\(3\\), so the decimal recurs.",
        "misconceptionId": "G9-NUMSET:d11-C"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). It gives \\(\\frac{7}{40 × 12} = \\frac{7}{480}\\), whose denominator still has the factor \\(3\\), so the decimal recurs.",
        "misconceptionId": "G9-NUMSET:d11-D"
      }
    ],
    "backward": "Prime factors of a whole number, from earlier years.",
    "forward": "In a later chapter you decide before dividing whether a measurement can be written exactly as a decimal.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d11-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Number Set Classification Confused — It gives \\(\\frac{7}{40 × 3} = \\frac{7}{120}\\), whose denominator still has the factor \\(3\\), so the decimal recurs.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-NUMSET:d11-C",
        "description": "Chose \\(21\\)",
        "rootCause": "Number Set Classification Confused — It gives \\(\\frac{7}{40 × 21} = \\frac{1}{120}\\), whose denominator still has the factor \\(3\\), so the decimal recurs.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-NUMSET:d11-D",
        "description": "Chose \\(12\\)",
        "rootCause": "Number Set Classification Confused — It gives \\(\\frac{7}{40 × 12} = \\frac{7}{480}\\), whose denominator still has the factor \\(3\\), so the decimal recurs.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "How many whole numbers \\(n\\) make \\(\\sqrt{n}\\) lie strictly between \\(3\\) and \\(6\\)?",
    "options": [
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). It includes \\(n = 9\\) and \\(n = 36\\), but then \\(\\sqrt{n}\\) equals \\(3\\) or \\(6\\) exactly.",
        "misconceptionId": "G9-OTHER:d12-A"
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). It includes one end, but both ends are excluded.",
        "misconceptionId": "G9-OTHER:d12-B"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). It counts the whole numbers between \\(3\\) and \\(6\\), not the values of \\(n\\).",
        "misconceptionId": "G9-WRONGQ:d12-C"
      },
      {
        "text": "\\(26\\)",
        "correct": true,
        "feedback": "Correct. \\(3 &lt; \\sqrt{n} &lt; 6\\) means \\(9 &lt; n &lt; 36\\), so \\(n\\) runs from \\(10\\) to \\(35\\): \\(35 − 10 + 1 = 26\\) numbers."
      }
    ],
    "backward": "Squares and square roots, from earlier years.",
    "forward": "In a later chapter the same squaring bounds a side length found by Pythagoras.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d12-A",
        "description": "Chose \\(28\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It includes \\(n = 9\\) and \\(n = 36\\), but then \\(\\sqrt{n}\\) equals \\(3\\) or \\(6\\) exactly.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d12-B",
        "description": "Chose \\(27\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It includes one end, but both ends are excluded.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGQ:d12-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Wrong Value Reported — It counts the whole numbers between \\(3\\) and \\(6\\), not the values of \\(n\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "Write \\(0.2111\\ldots + \\frac{1}{4}\\) as a single fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{83}{180}\\)",
        "correct": true,
        "feedback": "Correct. Let \\(x = 0.2111\\ldots\\). Then \\(10x = 2.111\\ldots\\) and \\(100x = 21.111\\ldots\\), so \\(90x = 21 − 2 = 19\\) and \\(x = \\frac{19}{90}\\). So the sum is \\(\\frac{19}{90} + \\frac{1}{4} = \\frac{83}{180}\\)."
      },
      {
        "text": "\\(\\frac{23}{50}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{23}{50}\\). It cuts \\(0.2111\\ldots\\) off at \\(0.21\\), using \\(\\frac{21}{100}\\), so the value is not exact.",
        "misconceptionId": "G9-OTHER:d13-B"
      },
      {
        "text": "\\(\\frac{13}{36}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{13}{36}\\). It uses \\(\\frac{1}{9}\\), the value of \\(0.111\\ldots\\), and leaves out the first digit \\(2\\). The decimal is \\(0.2 + 0.0111\\ldots\\), which is \\(\\frac{2}{10} + \\frac{1}{90} = \\frac{19}{90}\\).",
        "misconceptionId": "G9-INCOMPLETE:d13-C"
      },
      {
        "text": "\\(\\frac{61}{132}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{61}{132}\\). It treats \\(0.2111\\ldots\\) as if the block \\(21\\) repeats, using \\(\\frac{21}{99}\\).",
        "misconceptionId": "G9-OTHER:d13-D"
      }
    ],
    "backward": "Writing a recurring decimal as a fraction, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter exact fractions like these are kept through algebraic fraction work.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d13-B",
        "description": "Chose \\(\\frac{23}{50}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It cuts \\(0.2111\\ldots\\) off at \\(0.21\\), using \\(\\frac{21}{100}\\), so the value is not exact.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d13-C",
        "description": "Chose \\(\\frac{13}{36}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It uses \\(\\frac{1}{9}\\), the value of \\(0.111\\ldots\\), and leaves out the first digit \\(2\\).",
        "remediation": "The decimal is \\(0.2 + 0.0111\\ldots\\), which is \\(\\frac{2}{10} + \\frac{1}{90} = \\frac{19}{90}\\)."
      },
      {
        "misconceptionId": "G9-OTHER:d13-D",
        "description": "Chose \\(\\frac{61}{132}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It treats \\(0.2111\\ldots\\) as if the block \\(21\\) repeats, using \\(\\frac{21}{99}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Write \\(4^{\\frac{1}{3}}\\), \\(2^{\\frac{1}{2}}\\), \\(3^{\\frac{1}{2}}\\) in order of size, smallest first.",
    "options": [
      {
        "text": "\\(2^{\\frac{1}{2}}\\), \\(3^{\\frac{1}{2}}\\), \\(4^{\\frac{1}{3}}\\)",
        "correct": false,
        "feedback": "Chose \\(2^{\\frac{1}{2}}\\), \\(3^{\\frac{1}{2}}\\), \\(4^{\\frac{1}{3}}\\). It orders by the number under the root alone; a cube root of a bigger number can still be smaller.",
        "misconceptionId": "G9-SURD:d14-A"
      },
      {
        "text": "\\(4^{\\frac{1}{3}}\\), \\(2^{\\frac{1}{2}}\\), \\(3^{\\frac{1}{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(4^{\\frac{1}{3}}\\), \\(2^{\\frac{1}{2}}\\), \\(3^{\\frac{1}{2}}\\). It orders by the root alone, putting the cube roots first.",
        "misconceptionId": "G9-SURD:d14-B"
      },
      {
        "text": "\\(2^{\\frac{1}{2}}\\), \\(4^{\\frac{1}{3}}\\), \\(3^{\\frac{1}{2}}\\)",
        "correct": true,
        "feedback": "Correct. Raise each to the power \\(6\\), which clears both square and cube roots: \\((4^{\\frac{1}{3}})^{6} = 16\\), \\((2^{\\frac{1}{2}})^{6} = 8\\), \\((3^{\\frac{1}{2}})^{6} = 27\\). So the order is \\(2^{\\frac{1}{2}}\\), \\(4^{\\frac{1}{3}}\\), \\(3^{\\frac{1}{2}}\\)."
      },
      {
        "text": "\\(3^{\\frac{1}{2}}\\), \\(4^{\\frac{1}{3}}\\), \\(2^{\\frac{1}{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(3^{\\frac{1}{2}}\\), \\(4^{\\frac{1}{3}}\\), \\(2^{\\frac{1}{2}}\\). It has the order right but writes it largest first.",
        "misconceptionId": "G9-OTHER:d14-D"
      }
    ],
    "backward": "Powers and roots of whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter comparing powers with different indices helps decide which growth is faster.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:d14-A",
        "description": "Chose \\(2^{\\frac{1}{2}}\\), \\(3^{\\frac{1}{2}}\\), \\(4^{\\frac{1}{3}}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It orders by the number under the root alone; a cube root of a bigger number can still be smaller.",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-SURD:d14-B",
        "description": "Chose \\(4^{\\frac{1}{3}}\\), \\(2^{\\frac{1}{2}}\\), \\(3^{\\frac{1}{2}}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It orders by the root alone, putting the cube roots first.",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-OTHER:d14-D",
        "description": "Chose \\(3^{\\frac{1}{2}}\\), \\(4^{\\frac{1}{3}}\\), \\(2^{\\frac{1}{2}}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It has the order right but writes it largest first.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "A square has area \\((22 + 8\\sqrt{6})\\) cm². Its side is \\((p + \\sqrt{q})\\) cm, where \\(p\\) and \\(q\\) are whole numbers. Find \\(p + q\\).",
    "options": [
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). It takes \\(22\\), the whole-number part, as \\(p\\); that part is \\(p^{2} + q\\).",
        "misconceptionId": "G9-RATIO:d15-A"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). It takes \\(8\\), the number in front of \\(\\sqrt{6}\\), as \\(p\\); but that number is \\(2p\\).",
        "misconceptionId": "G9-OTHER:d15-B"
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. Area = side², so \\((p + \\sqrt{q})^{2} = 22 + 8\\sqrt{6}\\). \\((p + \\sqrt{q})^{2} = p^{2} + q + 2p\\sqrt{q}\\). Matching the surd part: \\(q = 6\\) and \\(2p = 8\\), so \\(p = 4\\). Check: \\(4^{2} + 6 = 22\\). So \\(p + q = 10\\)."
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). It finds \\(p = 4\\) and \\(q = 6\\) but multiplies them.",
        "misconceptionId": "G9-WRONGOP:d15-D"
      }
    ],
    "backward": "Expanding a squared bracket, from earlier years.",
    "forward": "In a later chapter comparing coefficients like this is how identities are checked.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d15-A",
        "description": "Chose \\(28\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It takes \\(22\\), the whole-number part, as \\(p\\); that part is \\(p^{2} + q\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-OTHER:d15-B",
        "description": "Chose \\(14\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It takes \\(8\\), the number in front of \\(\\sqrt{6}\\), as \\(p\\); but that number is \\(2p\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:d15-D",
        "description": "Chose \\(24\\)",
        "rootCause": "Wrong Operation Substituted — It finds \\(p = 4\\) and \\(q = 6\\) but multiplies them.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "The fraction \\(\\frac{a}{33}\\) is equal to \\(0.939393\\ldots\\). What is the whole number a?",
    "options": [
      {
        "text": "\\(31\\)",
        "correct": true,
        "feedback": "Correct. A block of \\(2\\) repeating digits gives \\(0.939393\\ldots = \\frac{93}{99}\\). Then \\(a = \\frac{93}{99} × 33 = 93 ÷ 3 = 31\\). Check: \\(\\frac{31}{33} = 0.939393\\ldots\\)."
      },
      {
        "text": "\\(93\\)",
        "correct": false,
        "feedback": "Chose \\(93\\). It takes the repeating block \\(93\\) itself as the top number.",
        "misconceptionId": "G9-FRACTION:d16-B"
      },
      {
        "text": "\\(279\\)",
        "correct": false,
        "feedback": "Chose \\(279\\). It scales the block by \\(99 ÷ 33\\) instead of \\(33 ÷ 99\\).",
        "misconceptionId": "G9-WRONGOP:d16-C"
      },
      {
        "text": "\\(341\\)",
        "correct": false,
        "feedback": "Chose \\(341\\). It uses \\(9\\) as the denominator, one \\(9\\) short for a \\(2\\)-digit block.",
        "misconceptionId": "G9-FRACTION:d16-D"
      }
    ],
    "backward": "The repeating block of a recurring decimal, from Stage 9 (S9-Ch8).",
    "forward": "Later in this chapter you use the same skill again for finding the numerator of a fraction from its recurring decimal.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d16-B",
        "description": "Chose \\(93\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It takes the repeating block \\(93\\) itself as the top number.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-WRONGOP:d16-C",
        "description": "Chose \\(279\\)",
        "rootCause": "Wrong Operation Substituted — It scales the block by \\(99 ÷ 33\\) instead of \\(33 ÷ 99\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-FRACTION:d16-D",
        "description": "Chose \\(341\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It uses \\(9\\) as the denominator, one \\(9\\) short for a \\(2\\)-digit block.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Solve \\(x^{\\frac{2}{5}} = 4\\), where \\(x\\) is positive.",
    "options": [
      {
        "text": "\\(x = 10\\)",
        "correct": false,
        "feedback": "Chose \\(x = 10\\). It multiplies \\(4\\) by \\(\\frac{5}{2}\\), treating the index as a multiplier.",
        "misconceptionId": "G9-INDEX:d17-A"
      },
      {
        "text": "\\(x = 32\\)",
        "correct": true,
        "feedback": "Correct. Raise both sides to the power \\(\\frac{5}{2}\\): \\(x = 4^{\\frac{5}{2}}\\). The square root of \\(4\\) is \\(2\\), and \\(2^{5} = 32\\)."
      },
      {
        "text": "\\(x = 16\\)",
        "correct": false,
        "feedback": "Chose \\(x = 16\\). It squares \\(4\\) whatever the index.",
        "misconceptionId": "G9-INDEX:d17-C"
      },
      {
        "text": "\\(x = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2\\). It takes the square root of \\(4\\) but stops there; that is \\(x^{\\frac{1}{5}}\\), not \\(x\\).",
        "misconceptionId": "G9-SURD:d17-D"
      }
    ],
    "backward": "Powers and roots of whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter fractional powers return in formulas for growth and scaling.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d17-A",
        "description": "Chose \\(x = 10\\)",
        "rootCause": "Exponent Rule Confused — It multiplies \\(4\\) by \\(\\frac{5}{2}\\), treating the index as a multiplier.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:d17-C",
        "description": "Chose \\(x = 16\\)",
        "rootCause": "Exponent Rule Confused — It squares \\(4\\) whatever the index.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-SURD:d17-D",
        "description": "Chose \\(x = 2\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It takes the square root of \\(4\\) but stops there; that is \\(x^{\\frac{1}{5}}\\), not \\(x\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "A square has area \\(198k\\) cm², where \\(k\\) is a positive whole number, and each side is a whole number of centimetres. What is the smallest possible value of \\(k\\)?",
    "options": [
      {
        "text": "\\(66\\)",
        "correct": false,
        "feedback": "Chose \\(66\\). It finds the side, \\(\\sqrt{198 × 22} = 66\\) cm, and gives that instead of \\(k\\).",
        "misconceptionId": "G9-WRONGOP:d18-A"
      },
      {
        "text": "\\(198\\)",
        "correct": false,
        "feedback": "Chose \\(198\\). It multiplies by \\(198\\) itself, so \\(198 × 198\\) is a square; it works, but a smaller \\(k\\) also works.",
        "misconceptionId": "G9-COMPARE:d18-B"
      },
      {
        "text": "\\(22\\)",
        "correct": true,
        "feedback": "Correct. The side is the square root of the area, so \\(\\sqrt{198k}\\) must be a whole number. \\(198 = 9 × 22\\). The \\(9\\) is already a square, so only the \\(22\\) needs a partner: \\(k = 22\\), and \\(\\sqrt{198 × 22} = \\sqrt{4356} = 66\\)."
      },
      {
        "text": "\\(88\\)",
        "correct": false,
        "feedback": "Chose \\(88\\). It gives \\(198 × 88 = 17\\,424\\), which is a square, but the extra \\(4\\) is not needed.",
        "misconceptionId": "G9-OTHER:d18-D"
      }
    ],
    "backward": "Square numbers and prime factors, from earlier years.",
    "forward": "Later in this chapter the same skill returns in finding the smallest factor that makes a root whole.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d18-A",
        "description": "Chose \\(66\\)",
        "rootCause": "Wrong Operation Substituted — It finds the side, \\(\\sqrt{198 × 22} = 66\\) cm, and gives that instead of \\(k\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-COMPARE:d18-B",
        "description": "Chose \\(198\\)",
        "rootCause": "Values Not Actually Compared — It multiplies by \\(198\\) itself, so \\(198 × 198\\) is a square; it works, but a smaller \\(k\\) also works.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-OTHER:d18-D",
        "description": "Chose \\(88\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It gives \\(198 × 88 = 17\\,424\\), which is a square, but the extra \\(4\\) is not needed.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "If \\(2^{a} = 3\\), find the value of \\(4^{a} + 8^{a}\\).",
    "options": [
      {
        "text": "\\(243\\)",
        "correct": false,
        "feedback": "Chose \\(243\\). It multiplies the two powers instead of adding them: \\(3^{2} × 3^{3}\\).",
        "misconceptionId": "G9-OPSWAP:d19-A"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). It treats \\(4^{a}\\) as \\(2 × 2^{a}\\) and \\(8^{a}\\) as \\(3 × 2^{a}\\), multiplying instead of raising to a power.",
        "misconceptionId": "G9-OPSWAP:d19-B"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). It writes \\(8\\) as \\(2^{2}\\) as well, so both terms become \\(3^{2}\\).",
        "misconceptionId": "G9-OTHER:d19-C"
      },
      {
        "text": "\\(36\\)",
        "correct": true,
        "feedback": "Correct. \\(4 = 2^{2}\\), so \\(4^{a}\\) is \\((2^{a})^{2}\\), which is \\(3^{2} = 9\\). In the same way \\(8^{a}\\) is \\(3^{3} = 27\\). Total: \\(9 + 27 = 36\\)."
      }
    ],
    "backward": "The index law for a power of a power, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the same skill returns in evaluating powers from a given value of another power.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d19-A",
        "description": "Chose \\(243\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies the two powers instead of adding them: \\(3^{2} × 3^{3}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OPSWAP:d19-B",
        "description": "Chose \\(15\\)",
        "rootCause": "Wrong Operation Substituted — It treats \\(4^{a}\\) as \\(2 × 2^{a}\\) and \\(8^{a}\\) as \\(3 × 2^{a}\\), multiplying instead of raising to a power.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d19-C",
        "description": "Chose \\(18\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It writes \\(8\\) as \\(2^{2}\\) as well, so both terms become \\(3^{2}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "\\(x = 3 + \\sqrt{5}\\) and \\(y = 3 − \\sqrt{5}\\). Which of these is irrational?",
    "options": [
      {
        "text": "\\(x + y\\)",
        "correct": false,
        "feedback": "Chose \\(x + y\\). It is rational: the \\(\\sqrt{5}\\) terms cancel, so \\(x + y = 6\\).",
        "misconceptionId": "G9-NUMSET:d20-A"
      },
      {
        "text": "\\(xy\\)",
        "correct": false,
        "feedback": "Chose \\(xy\\). It is rational: \\(xy = 3^{2} − 5 = 4\\), a difference of two squares.",
        "misconceptionId": "G9-IDENTITY:d20-B"
      },
      {
        "text": "\\(x^{2} + y^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + y^{2}\\). It is rational: the \\(\\sqrt{5}\\) terms cancel when the squares are added, giving \\(28\\).",
        "misconceptionId": "G9-NUMSET:d20-C"
      },
      {
        "text": "\\(x − y\\)",
        "correct": true,
        "feedback": "Correct. \\(x − y = (3 + \\sqrt{5}) − (3 − \\sqrt{5}) = 2\\sqrt{5}\\), which is irrational. The other three come out as whole numbers."
      }
    ],
    "backward": "Multiplying brackets that differ only in sign, from earlier years.",
    "forward": "In a later chapter pairs like \\(p + \\sqrt{n}\\) and \\(p − \\sqrt{n}\\) appear as the two roots of one quadratic equation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d20-A",
        "description": "Chose \\(x + y\\)",
        "rootCause": "Number Set Classification Confused — It is rational: the \\(\\sqrt{5}\\) terms cancel, so \\(x + y = 6\\).",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-IDENTITY:d20-B",
        "description": "Chose \\(xy\\)",
        "rootCause": "Algebraic Identity Misapplied — It is rational: \\(xy = 3^{2} − 5 = 4\\), a difference of two squares.",
        "remediation": "Match the expression to the identity first: a² − b² = (a − b)(a + b) has exactly two square terms."
      },
      {
        "misconceptionId": "G9-NUMSET:d20-C",
        "description": "Chose \\(x^{2} + y^{2}\\)",
        "rootCause": "Number Set Classification Confused — It is rational: the \\(\\sqrt{5}\\) terms cancel when the squares are added, giving \\(28\\).",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Simplify \\(\\sqrt{45} + \\sqrt{180} − \\sqrt{20}\\), giving a single surd.",
    "options": [
      {
        "text": "\\(7\\sqrt{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{45} = 3\\sqrt{5}\\), \\(\\sqrt{180} = 6\\sqrt{5}\\) and \\(\\sqrt{20} = 2\\sqrt{5}\\). Collect the like surds: \\((3 + 6 − 2)\\sqrt{5} = 7\\sqrt{5}\\)."
      },
      {
        "text": "\\(11\\sqrt{5}\\)",
        "correct": false,
        "feedback": "Chose \\(11\\sqrt{5}\\). It simplifies each surd but loses the minus sign: \\(3 + 6 + 2\\).",
        "misconceptionId": "G9-SURD:d21-B"
      },
      {
        "text": "\\(41\\sqrt{5}\\)",
        "correct": false,
        "feedback": "Chose \\(41\\sqrt{5}\\). It uses the square factors \\(9\\), \\(36\\) and \\(4\\) instead of their roots.",
        "misconceptionId": "G9-WRONGOP:d21-C"
      },
      {
        "text": "\\(\\sqrt{205}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{205}\\). It adds and subtracts under one root: \\(\\sqrt{45 + 180 − 20} = \\sqrt{205}\\).",
        "misconceptionId": "G9-WRONGOP:d21-D"
      }
    ],
    "backward": "Square factors of whole numbers, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use the same skill again for simplifying three surds and collecting them.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:d21-B",
        "description": "Chose \\(11\\sqrt{5}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It simplifies each surd but loses the minus sign: \\(3 + 6 + 2\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-WRONGOP:d21-C",
        "description": "Chose \\(41\\sqrt{5}\\)",
        "rootCause": "Wrong Operation Substituted — It uses the square factors \\(9\\), \\(36\\) and \\(4\\) instead of their roots.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:d21-D",
        "description": "Chose \\(\\sqrt{205}\\)",
        "rootCause": "Wrong Operation Substituted — It adds and subtracts under one root: \\(\\sqrt{45 + 180 − 20} = \\sqrt{205}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "Solve \\((\\sqrt{3})^{x} = 27\\).",
    "options": [
      {
        "text": "\\(x = 243\\)",
        "correct": false,
        "feedback": "Chose \\(x = 243\\). It reads \\((\\sqrt{3})^{x}\\) as \\(\\sqrt{3x}\\), so \\(3x = 27^{2}\\) and \\(x = 243\\).",
        "misconceptionId": "G9-OTHER:d22-A"
      },
      {
        "text": "\\(x = \\frac{3}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{3}{2}\\). It divides by \\(2\\) instead of multiplying.",
        "misconceptionId": "G9-OPSWAP:d22-B"
      },
      {
        "text": "\\(x = 6\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{3} = 3^{\\frac{1}{2}}\\), so \\((\\sqrt{3})^{x} = 3^{\\frac{x}{2}}\\). Also \\(27 = 3^{3}\\). So \\(\\frac{x}{2} = 3\\) and \\(x = 6\\)."
      },
      {
        "text": "\\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\). It treats \\(\\sqrt{3}\\) as \\(3\\), forgetting that \\(\\sqrt{3} = 3^{\\frac{1}{2}}\\).",
        "misconceptionId": "G9-SURD:d22-D"
      }
    ],
    "backward": "Square roots and cube roots as inverse operations, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you use the same skill again for solving an equation with a root raised to an unknown power.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d22-A",
        "description": "Chose \\(x = 243\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It reads \\((\\sqrt{3})^{x}\\) as \\(\\sqrt{3x}\\), so \\(3x = 27^{2}\\) and \\(x = 243\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OPSWAP:d22-B",
        "description": "Chose \\(x = \\frac{3}{2}\\)",
        "rootCause": "Wrong Operation Substituted — It divides by \\(2\\) instead of multiplying.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SURD:d22-D",
        "description": "Chose \\(x = 3\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It treats \\(\\sqrt{3}\\) as \\(3\\), forgetting that \\(\\sqrt{3} = 3^{\\frac{1}{2}}\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "Write \\(0.333\\ldots × 0.414141\\ldots\\) as a fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{41}{330}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{41}{330}\\). It converts \\(0.414141\\ldots\\) correctly but uses \\(\\frac{3}{10}\\) for \\(0.333\\ldots\\).",
        "misconceptionId": "G9-UNITS:d23-A"
      },
      {
        "text": "\\(\\frac{41}{297}\\)",
        "correct": true,
        "feedback": "Correct. \\(0.333\\ldots = \\frac{3}{9} = \\frac{1}{3}\\) and \\(0.414141\\ldots = \\frac{41}{99}\\). So the product is \\(\\frac{1}{3} × \\frac{41}{99} = \\frac{41}{297}\\)."
      },
      {
        "text": "\\(\\frac{41}{300}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{41}{300}\\). It converts \\(0.333\\ldots\\) correctly but uses \\(\\frac{41}{100}\\) for \\(0.414141\\ldots\\).",
        "misconceptionId": "G9-UNITS:d23-C"
      },
      {
        "text": "\\(\\frac{123}{1000}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{123}{1000}\\). It multiplies the cut-off decimals \\(0.3 × 0.41\\), so the answer is not exact.",
        "misconceptionId": "G9-WRONGOP:d23-D"
      }
    ],
    "backward": "Multiplying fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter products of exact values are simplified before any rounding.",
    "misconceptions": [
      {
        "misconceptionId": "G9-UNITS:d23-A",
        "description": "Chose \\(\\frac{41}{330}\\)",
        "rootCause": "Unit Conversion Error — It converts \\(0.414141\\ldots\\) correctly but uses \\(\\frac{3}{10}\\) for \\(0.333\\ldots\\).",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      },
      {
        "misconceptionId": "G9-UNITS:d23-C",
        "description": "Chose \\(\\frac{41}{300}\\)",
        "rootCause": "Unit Conversion Error — It converts \\(0.333\\ldots\\) correctly but uses \\(\\frac{41}{100}\\) for \\(0.414141\\ldots\\).",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      },
      {
        "misconceptionId": "G9-WRONGOP:d23-D",
        "description": "Chose \\(\\frac{123}{1000}\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies the cut-off decimals \\(0.3 × 0.41\\), so the answer is not exact.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "Find the number exactly halfway between \\(0.383838\\ldots\\) and \\(\\frac{3}{5}\\). Give it as a fraction.",
    "options": [
      {
        "text": "\\(\\frac{41}{104}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{41}{104}\\). It puts the two tops together and the two bottoms together, giving the fraction \\(\\frac{41}{104}\\); it lies between \\(\\frac{38}{99}\\) and \\(\\frac{3}{5}\\) but is not halfway.",
        "misconceptionId": "G9-FRACTION:d24-A"
      },
      {
        "text": "\\(\\frac{49}{100}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{49}{100}\\). It cuts \\(0.383838\\ldots\\) to \\(0.38\\) before finding the midpoint.",
        "misconceptionId": "G9-INCOMPLETE:d24-B"
      },
      {
        "text": "\\(\\frac{487}{990}\\)",
        "correct": true,
        "feedback": "Correct. \\(0.383838\\ldots = \\frac{38}{99}\\). Halfway is \\((\\frac{38}{99} + \\frac{3}{5}) ÷ 2 = \\frac{487}{495} ÷ 2 = \\frac{487}{990}\\)."
      },
      {
        "text": "\\(\\frac{107}{990}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{107}{990}\\). It gives half the gap, \\((\\frac{3}{5} − \\frac{38}{99}) ÷ 2\\), without starting from the smaller number.",
        "misconceptionId": "G9-COMPARE:d24-D"
      }
    ],
    "backward": "The number halfway between two numbers, from earlier years.",
    "forward": "Later in this chapter the same skill returns in finding the midpoint of a recurring decimal and a fraction.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d24-A",
        "description": "Chose \\(\\frac{41}{104}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It puts the two tops together and the two bottoms together, giving the fraction \\(\\frac{41}{104}\\); it lies between \\(\\frac{38}{99}\\) and \\(\\frac{3}{5}\\) but is not halfway.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d24-B",
        "description": "Chose \\(\\frac{49}{100}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It cuts \\(0.383838\\ldots\\) to \\(0.38\\) before finding the midpoint.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-COMPARE:d24-D",
        "description": "Chose \\(\\frac{107}{990}\\)",
        "rootCause": "Values Not Actually Compared — It gives half the gap, \\((\\frac{3}{5} − \\frac{38}{99}) ÷ 2\\), without starting from the smaller number.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Number systems and rational numbers",
    "question": "What fraction lies exactly midway between \\(\\frac{1}{2}\\) and \\(0.191919\\ldots\\)?",
    "options": [
      {
        "text": "\\(\\frac{61}{396}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{61}{396}\\). It gives half the gap, \\((\\frac{1}{2} − \\frac{19}{99}) ÷ 2\\), without starting from the smaller number.",
        "misconceptionId": "G9-COMPARE:r1-A"
      },
      {
        "text": "\\(\\frac{20}{101}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{20}{101}\\). It puts the two tops together and the two bottoms together, giving the fraction \\(\\frac{20}{101}\\); it lies between \\(\\frac{19}{99}\\) and \\(\\frac{1}{2}\\) but is not halfway.",
        "misconceptionId": "G9-FRACTION:r1-B"
      },
      {
        "text": "\\(\\frac{69}{200}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{69}{200}\\). It cuts \\(0.191919\\ldots\\) to \\(0.19\\) before finding the midpoint.",
        "misconceptionId": "G9-INCOMPLETE:r1-C"
      },
      {
        "text": "\\(\\frac{137}{396}\\)",
        "correct": true,
        "feedback": "Correct. \\(0.191919\\ldots = \\frac{19}{99}\\). Halfway is \\((\\frac{19}{99} + \\frac{1}{2}) ÷ 2 = \\frac{137}{198} ÷ 2 = \\frac{137}{396}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the midpoint of a recurring decimal and a fraction.",
    "forward": "In a later chapter the same halfway point is the average of two roots of a quadratic equation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:r1-A",
        "description": "Chose \\(\\frac{61}{396}\\)",
        "rootCause": "Values Not Actually Compared — It gives half the gap, \\((\\frac{1}{2} − \\frac{19}{99}) ÷ 2\\), without starting from the smaller number.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-FRACTION:r1-B",
        "description": "Chose \\(\\frac{20}{101}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It puts the two tops together and the two bottoms together, giving the fraction \\(\\frac{20}{101}\\); it lies between \\(\\frac{19}{99}\\) and \\(\\frac{1}{2}\\) but is not halfway.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r1-C",
        "description": "Chose \\(\\frac{69}{200}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It cuts \\(0.191919\\ldots\\) to \\(0.19\\) before finding the midpoint.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "The fraction \\(\\frac{a}{11}\\) is equal to \\(0.454545\\ldots\\). What is the whole number a?",
    "options": [
      {
        "text": "\\(405\\)",
        "correct": false,
        "feedback": "Chose \\(405\\). It scales the block by \\(99 ÷ 11\\) instead of \\(11 ÷ 99\\).",
        "misconceptionId": "G9-WRONGOP:r2-A"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. A block of \\(2\\) repeating digits gives \\(0.454545\\ldots = \\frac{45}{99}\\). Then \\(a = \\frac{45}{99} × 11 = 45 ÷ 9 = 5\\). Check: \\(\\frac{5}{11} = 0.454545\\ldots\\)."
      },
      {
        "text": "\\(55\\)",
        "correct": false,
        "feedback": "Chose \\(55\\). It uses \\(9\\) as the denominator, one \\(9\\) short for a \\(2\\)-digit block.",
        "misconceptionId": "G9-FRACTION:r2-C"
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). It takes the repeating block \\(45\\) itself as the top number.",
        "misconceptionId": "G9-FRACTION:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the numerator of a fraction from its recurring decimal.",
    "forward": "In a later chapter the same reverse step finds an unknown numerator in an algebraic fraction.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r2-A",
        "description": "Chose \\(405\\)",
        "rootCause": "Wrong Operation Substituted — It scales the block by \\(99 ÷ 11\\) instead of \\(11 ÷ 99\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-FRACTION:r2-C",
        "description": "Chose \\(55\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It uses \\(9\\) as the denominator, one \\(9\\) short for a \\(2\\)-digit block.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-FRACTION:r2-D",
        "description": "Chose \\(45\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It takes the repeating block \\(45\\) itself as the top number.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Bilal works out \\(3^{2} × 3^{5} ÷ 3^{2}\\) in three steps. Check each line against the one before it. Step 1 gives \\(3^{2} × 3^{5} = 3^{7}\\), then step 2 gives \\(3^{7} ÷ 3^{2} = 3^{5}\\), then step 3 gives \\(3^{5} = 243\\). In which step does the working first go wrong?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct: multiplying powers of the same base adds the powers, \\(2 + 5 = 7\\).",
        "misconceptionId": "G9-STEP:r3-A"
      },
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is correct: step 1: multiplying powers of the same base adds the powers, \\(2 + 5 = 7\\); step 2: dividing subtracts the powers, \\(7 − 2 = 5\\); step 3: \\(3^{5}\\) means \\(3\\) multiplied by itself \\(5\\) times, which is \\(243\\)."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is correct: \\(3^{5}\\) means \\(3\\) multiplied by itself \\(5\\) times, which is \\(243\\).",
        "misconceptionId": "G9-STEP:r3-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct: dividing subtracts the powers, \\(7 − 2 = 5\\).",
        "misconceptionId": "G9-STEP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked index calculation.",
    "forward": "In a later chapter index steps are checked line by line when algebraic working is marked.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r3-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: multiplying powers of the same base adds the powers, \\(2 + 5 = 7\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r3-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: \\(3^{5}\\) means \\(3\\) multiplied by itself \\(5\\) times, which is \\(243\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r3-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: dividing subtracts the powers, \\(7 − 2 = 5\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Write \\(\\sqrt{72} + \\sqrt{32} − \\sqrt{8}\\) in the form \\(k\\sqrt{2}\\).",
    "options": [
      {
        "text": "\\(4\\sqrt{6}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\sqrt{6}\\). It adds and subtracts under one root: \\(\\sqrt{72 + 32 − 8} = \\sqrt{96}\\).",
        "misconceptionId": "G9-WRONGOP:r4-A"
      },
      {
        "text": "\\(48\\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(48\\sqrt{2}\\). It uses the square factors \\(36\\), \\(16\\) and \\(4\\) instead of their roots.",
        "misconceptionId": "G9-WRONGOP:r4-B"
      },
      {
        "text": "\\(12\\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(12\\sqrt{2}\\). It simplifies each surd but loses the minus sign: \\(6 + 4 + 2\\).",
        "misconceptionId": "G9-SURD:r4-C"
      },
      {
        "text": "\\(8\\sqrt{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{72} = 6\\sqrt{2}\\), \\(\\sqrt{32} = 4\\sqrt{2}\\) and \\(\\sqrt{8} = 2\\sqrt{2}\\). Collect the like surds: \\((6 + 4 − 2)\\sqrt{2} = 8\\sqrt{2}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for simplifying three surds and collecting them.",
    "forward": "In a later chapter exact side lengths are collected like this before an answer is given.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r4-A",
        "description": "Chose \\(4\\sqrt{6}\\)",
        "rootCause": "Wrong Operation Substituted — It adds and subtracts under one root: \\(\\sqrt{72 + 32 − 8} = \\sqrt{96}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:r4-B",
        "description": "Chose \\(48\\sqrt{2}\\)",
        "rootCause": "Wrong Operation Substituted — It uses the square factors \\(36\\), \\(16\\) and \\(4\\) instead of their roots.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SURD:r4-C",
        "description": "Chose \\(12\\sqrt{2}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It simplifies each surd but loses the minus sign: \\(6 + 4 + 2\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Laws of exponents",
    "question": "Given that \\(3^{a} = 6\\), work out \\(9^{a} + 27^{a}\\).",
    "options": [
      {
        "text": "\\(252\\)",
        "correct": true,
        "feedback": "Correct. \\(9 = 3^{2}\\), so \\(9^{a}\\) is \\((3^{a})^{2}\\), which is \\(6^{2} = 36\\). In the same way \\(27^{a}\\) is \\(6^{3} = 216\\). Total: \\(36 + 216 = 252\\)."
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). It treats \\(9^{a}\\) as \\(2 × 3^{a}\\) and \\(27^{a}\\) as \\(3 × 3^{a}\\), multiplying instead of raising to a power.",
        "misconceptionId": "G9-OPSWAP:r5-B"
      },
      {
        "text": "\\(7776\\)",
        "correct": false,
        "feedback": "Chose \\(7776\\). It multiplies the two powers instead of adding them: \\(6^{2} × 6^{3}\\).",
        "misconceptionId": "G9-OPSWAP:r5-C"
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). It writes \\(27\\) as \\(3^{2}\\) as well, so both terms become \\(6^{2}\\).",
        "misconceptionId": "G9-OTHER:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for evaluating powers from a given value of another power.",
    "forward": "In a later chapter an exponential expression is rewritten using a value you already know.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:r5-B",
        "description": "Chose \\(30\\)",
        "rootCause": "Wrong Operation Substituted — It treats \\(9^{a}\\) as \\(2 × 3^{a}\\) and \\(27^{a}\\) as \\(3 × 3^{a}\\), multiplying instead of raising to a power.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OPSWAP:r5-C",
        "description": "Chose \\(7776\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies the two powers instead of adding them: \\(6^{2} × 6^{3}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:r5-D",
        "description": "Chose \\(72\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It writes \\(27\\) as \\(3^{2}\\) as well, so both terms become \\(6^{2}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "What is the smallest positive whole number \\(k\\) for which \\(\\sqrt{27k}\\) is a whole number?",
    "options": [
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). It multiplies by \\(27\\) itself, so \\(27 × 27\\) is a square; it works, but a smaller \\(k\\) also works.",
        "misconceptionId": "G9-COMPARE:r6-A"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). It gives \\(27 × 12 = 324\\), which is a square, but the extra \\(4\\) is not needed.",
        "misconceptionId": "G9-OTHER:r6-B"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). It uses the square factor \\(9\\) instead of the part left over, \\(3\\).",
        "misconceptionId": "G9-RATIO:r6-C"
      },
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(27 = 9 × 3\\). The \\(9\\) is already a square, so only the \\(3\\) needs a partner: \\(k = 3\\), and \\(\\sqrt{27 × 3} = \\sqrt{81} = 9\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the smallest factor that makes a root whole.",
    "forward": "In a later chapter the same factor pairing simplifies exact lengths in right-angled triangles.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:r6-A",
        "description": "Chose \\(27\\)",
        "rootCause": "Values Not Actually Compared — It multiplies by \\(27\\) itself, so \\(27 × 27\\) is a square; it works, but a smaller \\(k\\) also works.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-OTHER:r6-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It gives \\(27 × 12 = 324\\), which is a square, but the extra \\(4\\) is not needed.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-RATIO:r6-C",
        "description": "Chose \\(9\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It uses the square factor \\(9\\) instead of the part left over, \\(3\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "Find \\(x\\) if \\((\\sqrt[3]{3})^{x} = 27\\).",
    "options": [
      {
        "text": "\\(x = 6561\\)",
        "correct": false,
        "feedback": "Chose \\(x = 6561\\). It reads \\((\\sqrt[3]{3})^{x}\\) as \\(\\sqrt[3]{3x}\\), so \\(3x = 27^{3}\\).",
        "misconceptionId": "G9-SURD:r7-A"
      },
      {
        "text": "\\(x = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\). It divides by \\(3\\) instead of multiplying.",
        "misconceptionId": "G9-OPSWAP:r7-B"
      },
      {
        "text": "\\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\). It treats \\(\\sqrt[3]{3}\\) as \\(3\\), forgetting that \\(\\sqrt[3]{3} = 3^{\\frac{1}{3}}\\).",
        "misconceptionId": "G9-SURD:r7-C"
      },
      {
        "text": "\\(x = 9\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt[3]{3} = 3^{\\frac{1}{3}}\\), so \\((\\sqrt[3]{3})^{x} = 3^{\\frac{x}{3}}\\). Also \\(27 = 3^{3}\\). So \\(\\frac{x}{3} = 3\\) and \\(x = 9\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving an equation with a root raised to an unknown power.",
    "forward": "In a later chapter equations with an unknown index return in exponential growth.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:r7-A",
        "description": "Chose \\(x = 6561\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It reads \\((\\sqrt[3]{3})^{x}\\) as \\(\\sqrt[3]{3x}\\), so \\(3x = 27^{3}\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-OPSWAP:r7-B",
        "description": "Chose \\(x = 1\\)",
        "rootCause": "Wrong Operation Substituted — It divides by \\(3\\) instead of multiplying.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SURD:r7-C",
        "description": "Chose \\(x = 3\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It treats \\(\\sqrt[3]{3}\\) as \\(3\\), forgetting that \\(\\sqrt[3]{3} = 3^{\\frac{1}{3}}\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "Here is a worked attempt at \\(0.222\\ldots − 0.111\\ldots\\), with each decimal written as a fraction on the way. Step 1: \\(0.222\\ldots = \\frac{2}{9}\\); Step 2: \\(0.111\\ldots = \\frac{1}{9}\\); Step 3: \\(\\frac{2}{9} − \\frac{1}{9} = \\frac{1}{18}\\). Which is the first step that goes wrong?",
    "options": [
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. Step 3 is where the working goes wrong: fractions are combined over a common bottom, not by subtracting the tops and adding the bottoms; the result is \\(\\frac{1}{9}\\). Nothing earlier goes wrong; the first false line is the last one."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct: one repeating digit gives a \\(9\\) on the bottom: \\(0.222\\ldots = \\frac{2}{9}\\).",
        "misconceptionId": "G9-STEP:r8-B"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: fractions are combined over a common bottom, not by subtracting the tops and adding the bottoms; the result is \\(\\frac{1}{9}\\).",
        "misconceptionId": "G9-STEP:r8-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct: one repeating digit gives a \\(9\\) on the bottom: \\(0.111\\ldots = \\frac{1}{9}\\).",
        "misconceptionId": "G9-STEP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked decimal calculation.",
    "forward": "In a later chapter longer worked solutions are marked line by line in the same way.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r8-B",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: one repeating digit gives a \\(9\\) on the bottom: \\(0.222\\ldots = \\frac{2}{9}\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r8-C",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: fractions are combined over a common bottom, not by subtracting the tops and adding the bottoms; the result is \\(\\frac{1}{9}\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r8-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: one repeating digit gives a \\(9\\) on the bottom: \\(0.111\\ldots = \\frac{1}{9}\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Mixed real-number problems",
    "question": "The area of a square mat is \\(2^{9}\\) cm². Find the length of one side in the form \\(p\\sqrt{q}\\) (\\(p\\) and \\(q\\) whole numbers, \\(q\\) as small as possible).",
    "options": [
      {
        "text": "\\(16\\sqrt{2}\\)",
        "correct": true,
        "feedback": "Correct. The side is \\(\\sqrt{2^{9}} = 2^{\\frac{9}{2}} = 2^{4} × 2^{\\frac{1}{2}} = 16\\sqrt{2}\\) cm."
      },
      {
        "text": "\\(4.5\\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(4.5\\sqrt{2}\\). It writes the index \\(\\frac{9}{2} = 4.5\\) in front of \\(\\sqrt{2}\\). \\(2^{\\frac{9}{2}} = 2^{4} × 2^{\\frac{1}{2}} = 16\\sqrt{2}\\).",
        "misconceptionId": "G9-INDEX:r9-B"
      },
      {
        "text": "\\(256\\)",
        "correct": false,
        "feedback": "Chose \\(256\\). It halves the area instead of taking its square root. The side is \\(\\sqrt{2^{9}} = 2^{\\frac{9}{2}}\\).",
        "misconceptionId": "G9-SURD:r9-C"
      },
      {
        "text": "\\(128\\)",
        "correct": false,
        "feedback": "Chose \\(128\\). It takes \\(2\\) away from the index to undo the square. A square root halves the index: \\(9 ÷ 2\\).",
        "misconceptionId": "G9-INDEX:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing the side of a square with a power for its area as a surd.",
    "forward": "In a later chapter you rearrange formulas that mix fractional indices and surds.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r9-B",
        "description": "Chose \\(4.5\\sqrt{2}\\)",
        "rootCause": "Exponent Rule Confused — It writes the index \\(\\frac{9}{2} = 4.5\\) in front of \\(\\sqrt{2}\\).",
        "remediation": "\\(2^{\\frac{9}{2}} = 2^{4} × 2^{\\frac{1}{2}} = 16\\sqrt{2}\\)."
      },
      {
        "misconceptionId": "G9-SURD:r9-C",
        "description": "Chose \\(256\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It halves the area instead of taking its square root.",
        "remediation": "The side is \\(\\sqrt{2^{9}} = 2^{\\frac{9}{2}}\\)."
      },
      {
        "misconceptionId": "G9-INDEX:r9-D",
        "description": "Chose \\(128\\)",
        "rootCause": "Exponent Rule Confused — It takes \\(2\\) away from the index to undo the square.",
        "remediation": "A square root halves the index: \\(9 ÷ 2\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Irrational numbers and the real line",
    "question": "A square courtyard has an area of \\(19\\) square metres. A border is to be laid along all four sides, and the border strip is bought in whole metres. What is the shortest length that is enough?",
    "options": [
      {
        "text": "\\(17\\) \\(m\\)",
        "correct": false,
        "feedback": "Chose \\(17\\) \\(m\\). It rounds the perimeter \\(4\\sqrt{19} = \\sqrt{304}\\) down to \\(17\\) \\(m\\). \\(17^{2} = 289 &lt; 304\\), so \\(17\\) \\(m\\) is not enough.",
        "misconceptionId": "G9-ROUND:r10-A"
      },
      {
        "text": "\\(20\\) \\(m\\)",
        "correct": false,
        "feedback": "Chose \\(20\\) \\(m\\). It rounds the side \\(\\sqrt{19}\\) up to \\(5\\) \\(m\\) first, then multiplies by \\(4\\). Round only the perimeter, \\(4\\sqrt{19}\\).",
        "misconceptionId": "G9-ROUND:r10-B"
      },
      {
        "text": "\\(18\\) \\(m\\)",
        "correct": true,
        "feedback": "Correct. The side is \\(\\sqrt{19}\\) \\(m\\), so the perimeter is \\(4\\sqrt{19} = \\sqrt{16 × 19} = \\sqrt{304}\\) \\(m\\). \\(17^{2} = 289\\) and \\(18^{2} = 324\\), so \\(\\sqrt{304}\\) is between \\(17\\) and \\(18\\). The least whole length that is enough is \\(18\\) \\(m\\)."
      },
      {
        "text": "\\(16\\) \\(m\\)",
        "correct": false,
        "feedback": "Chose \\(16\\) \\(m\\). It rounds the side \\(\\sqrt{19}\\) down to \\(4\\) \\(m\\). That length would be too short.",
        "misconceptionId": "G9-ROUND:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding which whole numbers a perimeter in surd form lies between.",
    "forward": "In a later chapter you find exact lengths with Pythagoras and then decide how much material to buy.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:r10-A",
        "description": "Chose \\(17\\) \\(m\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds the perimeter \\(4\\sqrt{19} = \\sqrt{304}\\) down to \\(17\\) \\(m\\).",
        "remediation": "\\(17^{2} = 289 &lt; 304\\), so \\(17\\) \\(m\\) is not enough."
      },
      {
        "misconceptionId": "G9-ROUND:r10-B",
        "description": "Chose \\(20\\) \\(m\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds the side \\(\\sqrt{19}\\) up to \\(5\\) \\(m\\) first, then multiplies by \\(4\\).",
        "remediation": "Round only the perimeter, \\(4\\sqrt{19}\\)."
      },
      {
        "misconceptionId": "G9-ROUND:r10-D",
        "description": "Chose \\(16\\) \\(m\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds the side \\(\\sqrt{19}\\) down to \\(4\\) \\(m\\).",
        "remediation": "That length would be too short."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Surds",
    "question": "Two square coasters have areas \\(125\\) cm² and \\(45\\) cm². How many times longer is a side of the larger coaster than a side of the smaller one?",
    "options": [
      {
        "text": "\\(2\\sqrt{5}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\sqrt{5}\\). It finds how much longer the first side is: \\(5\\sqrt{5} − 3\\sqrt{5}\\). The question asks how many times as long.",
        "misconceptionId": "G9-WRONGQ:r11-A"
      },
      {
        "text": "\\(\\frac{5}{3}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\sqrt{125} = 5\\sqrt{5}\\) and \\(\\sqrt{45} = 3\\sqrt{5}\\). Dividing, the \\(\\sqrt{5}\\) cancels: \\(5\\sqrt{5} ÷ 3\\sqrt{5} = \\frac{5}{3}\\), a rational number even though both sides are irrational."
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\). It divides the smaller side by the larger one. The question asks how many times longer the larger side is, so divide the larger side by the smaller.",
        "misconceptionId": "G9-COMPARE:r11-C"
      },
      {
        "text": "\\(\\frac{25}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{25}{9}\\). It divides the areas, \\(\\frac{125}{45}\\). Area grows with the square of the side, so take square roots first.",
        "misconceptionId": "G9-WRONGOP:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing the sides of two squares from their areas.",
    "forward": "In a later chapter you compare exact lengths of similar right-angled triangles in the same way.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r11-A",
        "description": "Chose \\(2\\sqrt{5}\\)",
        "rootCause": "Wrong Value Reported — It finds how much longer the first side is: \\(5\\sqrt{5} − 3\\sqrt{5}\\).",
        "remediation": "The question asks how many times as long."
      },
      {
        "misconceptionId": "G9-COMPARE:r11-C",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Values Not Actually Compared — It divides the smaller side by the larger one.",
        "remediation": "The question asks how many times longer the larger side is, so divide the larger side by the smaller."
      },
      {
        "misconceptionId": "G9-WRONGOP:r11-D",
        "description": "Chose \\(\\frac{25}{9}\\)",
        "rootCause": "Wrong Operation Substituted — It divides the areas, \\(\\frac{125}{45}\\).",
        "remediation": "Area grows with the square of the side, so take square roots first."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C2",
    "clusterName": "Decimal expansions",
    "question": "A rain barrel holds water up to \\(0.222\\ldots\\) of its capacity. A storm adds \\(6\\) litres, and the barrel is then \\(0.333\\ldots\\) full. How many litres does the full barrel hold?",
    "options": [
      {
        "text": "\\(18\\) litres",
        "correct": false,
        "feedback": "Chose \\(18\\) litres. It treats the \\(6\\) litres as \\(0.333\\ldots\\) of the capacity, as if the barrel started empty.",
        "misconceptionId": "G9-OTHER:r12-A"
      },
      {
        "text": "\\(60\\) litres",
        "correct": false,
        "feedback": "Chose \\(60\\) litres. It uses \\(0.333\\ldots − 0.222\\ldots = 0.1\\), as if the decimals stopped. \\(0.111\\ldots\\) is \\(\\frac{1}{9}\\), not \\(\\frac{1}{10}\\).",
        "misconceptionId": "G9-OTHER:r12-B"
      },
      {
        "text": "\\(\\frac{2}{3}\\) litres",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\) litres. It multiplies \\(6\\) by \\(\\frac{1}{9}\\). The \\(6\\) litres are \\(\\frac{1}{9}\\) of the capacity, so divide by \\(\\frac{1}{9}\\).",
        "misconceptionId": "G9-WRONGOP:r12-C"
      },
      {
        "text": "\\(54\\) litres",
        "correct": true,
        "feedback": "Correct. \\(0.222\\ldots = \\frac{2}{9}\\) and \\(0.333\\ldots = \\frac{3}{9}\\), so the \\(6\\) litres fill \\(\\frac{3}{9} − \\frac{2}{9} = \\frac{1}{9}\\) of the barrel. Capacity = \\(6 ÷ \\frac{1}{9} = 6 × \\frac{9}{1} = 54\\) litres."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for turning recurring decimals into fractions to find a whole amount.",
    "forward": "In a later chapter you set up and solve equations from situations like this one.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r12-A",
        "description": "Chose \\(18\\) litres",
        "rootCause": "Not Yet Grouped (Grade 9) — It treats the \\(6\\) litres as \\(0.333\\ldots\\) of the capacity, as if the barrel started empty.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:r12-B",
        "description": "Chose \\(60\\) litres",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses \\(0.333\\ldots − 0.222\\ldots = 0.1\\), as if the decimals stopped.",
        "remediation": "\\(0.111\\ldots\\) is \\(\\frac{1}{9}\\), not \\(\\frac{1}{10}\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:r12-C",
        "description": "Chose \\(\\frac{2}{3}\\) litres",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(6\\) by \\(\\frac{1}{9}\\).",
        "remediation": "The \\(6\\) litres are \\(\\frac{1}{9}\\) of the capacity, so divide by \\(\\frac{1}{9}\\)."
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
  title: "Real Numbers, Indices and Surds — Synthesis",
  subtitle: "Grade 9 · Level 3 · Synthesis",
  description: "Number sets and rational numbers, decimal expansions, irrational numbers and the real line, laws of indices, and surds — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> In this diagnostic most questions join two ideas: a recurring decimal becomes a fraction and is then used, a power is rewritten before an equation can be solved, or a method is run backwards from a known answer. Before you calculate, decide what the question is really asking and the order of your steps. There is no calculator and no time limit: the thinking is the point. A few questions show a learner's working: look for the first line that is not equal to the line before it.</p><p>You will meet all six topics, mixed together.</p>",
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
