// Straight Lines — Grade 9, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch08-straight-lines-level-2.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch8StraightLinesL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-8-straight-lines";
const CHAPTER_NAME = "Straight Lines";
const LEVEL = 2;

const CLUSTER_NAMES = {
  "C1": "Coordinates and plotting",
  "C2": "Graphs of linear equations",
  "C3": "Gradient",
  "C4": "The equation of a straight line",
  "C5": "Parallel and perpendicular lines",
  "C6": "Length, midpoint and perpendicular bisector"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "A city map puts the town hall at the origin; the \\(y\\)-axis is the north–south line through it. Which of these places lies on that line?",
    "options": [
      {
        "text": "(\\(0\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. Every point on the \\(y\\)-axis has \\(x\\)-coordinate \\(0\\). Only (\\(0\\), \\(3\\)) has \\(x = 0\\)."
      },
      {
        "text": "(\\(9\\), \\(9\\))",
        "correct": false,
        "feedback": "Chose (\\(9\\), \\(9\\)). Equal coordinates put a point on the diagonal line \\(y = x\\), not on an axis.",
        "misconceptionId": "G9-SIMULT:w1-B"
      },
      {
        "text": "(\\(1\\), \\(9\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(9\\)). Its \\(x\\)-coordinate is \\(1\\), which is close to the \\(y\\)-axis but not on it; on the \\(y\\)-axis \\(x\\) is exactly \\(0\\).",
        "misconceptionId": "G9-OTHER:w1-C"
      },
      {
        "text": "(\\(3\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(0\\)). Its \\(y\\)-coordinate is \\(0\\), so it is on the \\(x\\)-axis. A point on the \\(y\\)-axis has \\(x\\)-coordinate \\(0\\).",
        "misconceptionId": "G9-OTHER:w1-D"
      }
    ],
    "retryHint": "A point on the \\(y\\)-axis has \\(x\\)-coordinate \\(0\\); a point on the \\(x\\)-axis has \\(y\\)-coordinate \\(0\\).",
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:w1-B",
        "description": "Chose (\\(9\\), \\(9\\))",
        "rootCause": "Simultaneous Equations Substitution Error — Equal coordinates put a point on the diagonal line \\(y = x\\), not on an axis.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-OTHER:w1-C",
        "description": "Chose (\\(1\\), \\(9\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — Its \\(x\\)-coordinate is \\(1\\), which is close to the \\(y\\)-axis but not on it; on the \\(y\\)-axis \\(x\\) is exactly \\(0\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:w1-D",
        "description": "Chose (\\(3\\), \\(0\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — Its \\(y\\)-coordinate is \\(0\\), so it is on the \\(x\\)-axis.",
        "remediation": "A point on the \\(y\\)-axis has \\(x\\)-coordinate \\(0\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "What is the \\(y\\)-intercept of the line \\(2y = −12x + 20\\)?",
    "options": [
      {
        "text": "\\(−10\\)",
        "correct": false,
        "feedback": "Chose \\(−10\\). A minus sign is put on a constant that does not have one: +\\(20\\) divided by \\(2\\) is +\\(10\\), so the \\(y\\)-intercept is \\(10\\).",
        "misconceptionId": "G9-SIGN:w2-A"
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. Divide every term by \\(2\\): \\(y = −6x + 10\\), so the \\(y\\)-intercept is \\(10\\)."
      },
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\). That is the gradient, the number multiplying \\(x\\).",
        "misconceptionId": "G9-GRADIENT:w2-C"
      },
      {
        "text": "\\(\\frac{5}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{3}\\). That is where the line crosses the \\(x\\)-axis, found by setting \\(y = 0\\).",
        "misconceptionId": "G9-INTERCEPT:w2-D"
      }
    ],
    "retryHint": "Make \\(y\\) the subject first, dividing every term, then read the constant.",
    "backward": "Linear functions written as \\(y\\) = mx + c, from Chapter 7 (Ch7).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w2-A",
        "description": "Chose \\(−10\\)",
        "rootCause": "Sign Error (Negative Numbers) — A minus sign is put on a constant that does not have one: +\\(20\\) divided by \\(2\\) is +\\(10\\), so the \\(y\\)-intercept is \\(10\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-GRADIENT:w2-C",
        "description": "Chose \\(−6\\)",
        "rootCause": "Gradient of a Graph Misread — That is the gradient, the number multiplying \\(x\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-INTERCEPT:w2-D",
        "description": "Chose \\(\\frac{5}{3}\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is where the line crosses the \\(x\\)-axis, found by setting \\(y = 0\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "The charge C rupees for a delivery of \\(d\\) km is C = \\(12d + 50\\). In a table of charges, the entry for \\(13\\) km is missing. What is it?",
    "options": [
      {
        "text": "₹\\(156\\)",
        "correct": false,
        "feedback": "Chose ₹\\(156\\). It works out \\(12 × 13\\) but leaves out the fixed charge of ₹\\(50\\).",
        "misconceptionId": "G9-INCOMPLETE:w3-A"
      },
      {
        "text": "₹\\(662\\)",
        "correct": false,
        "feedback": "Chose ₹\\(662\\). It swaps the rate and the fixed charge: ₹\\(50\\) per km plus ₹\\(12\\).",
        "misconceptionId": "G9-RATE:w3-B"
      },
      {
        "text": "₹\\(206\\)",
        "correct": true,
        "feedback": "Correct. C = \\(12 × 13 + 50 = 156 + 50 =\\) ₹\\(206\\)."
      },
      {
        "text": "₹\\(75\\)",
        "correct": false,
        "feedback": "Chose ₹\\(75\\). It adds \\(12\\) and \\(13\\) instead of multiplying them.",
        "misconceptionId": "G9-OPSWAP:w3-D"
      }
    ],
    "retryHint": "Put the distance \\(d\\) into the formula, keeping its sign, and work out the charge C.",
    "backward": "Drawing a straight-line graph from a table of values, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w3-A",
        "description": "Chose ₹\\(156\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(12 × 13\\) but leaves out the fixed charge of ₹\\(50\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-RATE:w3-B",
        "description": "Chose ₹\\(662\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — It swaps the rate and the fixed charge: ₹\\(50\\) per km plus ₹\\(12\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-OPSWAP:w3-D",
        "description": "Chose ₹\\(75\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(12\\) and \\(13\\) instead of multiplying them.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "What gradient is perpendicular to a gradient of \\(\\frac{3}{4}\\)?",
    "options": [
      {
        "text": "\\(−\\frac{4}{3}\\)",
        "correct": true,
        "feedback": "Correct. Turn it upside down and change the sign: \\(−\\frac{4}{3}\\). Check: \\(\\frac{3}{4} × (−\\frac{4}{3}) = −1\\)."
      },
      {
        "text": "\\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\). That is the same gradient, which gives a parallel line.",
        "misconceptionId": "G9-GRADIENT:w4-B"
      },
      {
        "text": "\\(\\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{3}\\). It turns the gradient upside down but keeps its sign; the product would be \\(1\\), not \\(−1\\).",
        "misconceptionId": "G9-FRACTION:w4-C"
      },
      {
        "text": "\\(−\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{3}{4}\\). It changes the sign but does not turn the gradient upside down.",
        "misconceptionId": "G9-FRACTION:w4-D"
      }
    ],
    "retryHint": "Flip the gradient upside down and change its sign.",
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "In a later chapter the angle a line makes with the \\(x\\)-axis is found from its gradient.",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRADIENT:w4-B",
        "description": "Chose \\(\\frac{3}{4}\\)",
        "rootCause": "Gradient of a Graph Misread — That is the same gradient, which gives a parallel line.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-FRACTION:w4-C",
        "description": "Chose \\(\\frac{4}{3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It turns the gradient upside down but keeps its sign; the product would be \\(1\\), not \\(−1\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-FRACTION:w4-D",
        "description": "Chose \\(−\\frac{3}{4}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It changes the sign but does not turn the gradient upside down.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "A table lists four straight lines: gradient \\(\\frac{1}{3}\\), \\(y\\)-intercept \\(−8\\); gradient \\(\\frac{1}{2}\\), \\(y\\)-intercept \\(6\\); gradient \\(2\\), \\(y\\)-intercept \\(−1\\); gradient \\(−5\\), \\(y\\)-intercept \\(−3\\). Which line is the steepest?",
    "options": [
      {
        "text": "the line with gradient \\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose the line with gradient \\(\\frac{1}{3}\\). It compares the sizes correctly but takes the smallest: the sizes are \\(5\\), \\(2\\), \\(\\frac{1}{2}\\) and \\(\\frac{1}{3}\\), and \\(\\frac{1}{3}\\) is the most gradual of the four; the steepest is the one with the largest size, \\(5\\), so it is the line with gradient \\(−5\\).",
        "misconceptionId": "G9-COMPARE:w5-A"
      },
      {
        "text": "the line with gradient \\(−5\\)",
        "correct": true,
        "feedback": "Correct. Steepness is the size of the gradient, whatever its sign. The sizes are \\(5\\), \\(2\\), \\(\\frac{1}{2}\\), \\(\\frac{1}{3}\\); the largest is \\(5\\), so the steepest line has gradient \\(−5\\)."
      },
      {
        "text": "the line with gradient \\(2\\)",
        "correct": false,
        "feedback": "Chose the line with gradient \\(2\\). It is the steepest rising line, but a falling line with gradient \\(−5\\) is steeper: compare sizes, not signs.",
        "misconceptionId": "G9-WRONGQ:w5-C"
      },
      {
        "text": "the line with gradient \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose the line with gradient \\(\\frac{1}{2}\\). It has the largest number added on; the \\(y\\)-intercept says where a line crosses the \\(y\\)-axis, not how steep it is.",
        "misconceptionId": "G9-GRADIENT:w5-D"
      }
    ],
    "retryHint": "Steepness is the size of the gradient: compare the numbers in front of \\(x\\), ignoring their signs.",
    "backward": "Linear functions written as \\(y\\) = mx + c, from Chapter 7 (Ch7).",
    "forward": "In a later chapter the angle a line makes with the \\(x\\)-axis is found from its gradient.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:w5-A",
        "description": "Chose the line with gradient \\(\\frac{1}{3}\\)",
        "rootCause": "Values Not Actually Compared — It compares the sizes correctly but takes the smallest: the sizes are \\(5\\), \\(2\\), \\(\\frac{1}{2}\\) and \\(\\frac{1}{3}\\), and \\(\\frac{1}{3}\\) is the most gradual of the four; the steepest is the one with the largest size, \\(5\\), so it is the line with gradient \\(−5\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-WRONGQ:w5-C",
        "description": "Chose the line with gradient \\(2\\)",
        "rootCause": "Wrong Value Reported — It is the steepest rising line, but a falling line with gradient \\(−5\\) is steeper: compare sizes, not signs.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-GRADIENT:w5-D",
        "description": "Chose the line with gradient \\(\\frac{1}{2}\\)",
        "rootCause": "Gradient of a Graph Misread — It has the largest number added on; the \\(y\\)-intercept says where a line crosses the \\(y\\)-axis, not how steep it is.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "The diagram shows the segment AB on a grid. What are the coordinates of its midpoint?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 460\" width=\"460\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 7 and y from −7 to 7; point A at (−4, −2); point B at (−2, 2); segment AB is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 7 and y from −7 to 7; point A at (−4, −2); point B at (−2, 2); segment AB is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"426\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"426\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"426\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"426\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"426\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"426\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"426\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"426\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"426\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"426\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"426\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"438\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,230 435,225 435,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"436\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"118\" y1=\"286\" x2=\"174\" y2=\"174\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"118\" cy=\"286\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"278\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"174\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"192\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−3\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. From the grid, A is (\\(−4\\), \\(−2\\)) and B is (\\(−2\\), \\(2\\)). The midpoint is (\\((−4 + (−2)) ÷ 2\\), \\((−2 + 2) ÷ 2\\)) = (\\(−3\\), \\(0\\))."
      },
      {
        "text": "(\\(1\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(2\\)). It halves the differences of the coordinates; the midpoint halves their sums.",
        "misconceptionId": "G9-OTHER:w6-B"
      },
      {
        "text": "(\\(4\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(7\\)). It counts grid lines from the corner of the picture instead of from the axes.",
        "misconceptionId": "G9-WRONGOP:w6-C"
      },
      {
        "text": "(\\(0\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−3\\)). The coordinates are the right numbers in the wrong order.",
        "misconceptionId": "G9-OTHER:w6-D"
      }
    ],
    "retryHint": "Read both ends from the grid, then average the \\(x\\)-coordinates and the \\(y\\)-coordinates.",
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w6-B",
        "description": "Chose (\\(1\\), \\(2\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — It halves the differences of the coordinates; the midpoint halves their sums.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:w6-C",
        "description": "Chose (\\(4\\), \\(7\\))",
        "rootCause": "Wrong Operation Substituted — It counts grid lines from the corner of the picture instead of from the axes.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:w6-D",
        "description": "Chose (\\(0\\), \\(−3\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — The coordinates are the right numbers in the wrong order.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "Find the equation of the line through (\\(0\\), \\(0\\)) and (\\(−1\\), \\(5\\)).",
    "options": [
      {
        "text": "\\(y = 5x\\)",
        "correct": false,
        "feedback": "Chose \\(y = 5x\\). The point has a negative \\(x\\)-coordinate and a positive \\(y\\)-coordinate, so the gradient is negative.",
        "misconceptionId": "G9-SIGN:w7-A"
      },
      {
        "text": "\\(y = −5x\\)",
        "correct": true,
        "feedback": "Correct. A line through the origin is \\(y\\) = mx, with \\(m = 5 ÷ (−1) = −5\\): \\(y = −5x\\)."
      },
      {
        "text": "\\(y = −5x + 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = −5x + 5\\). It adds the point's \\(y\\)-coordinate as a constant; a line through the origin has no constant term.",
        "misconceptionId": "G9-DEGREE:w7-C"
      },
      {
        "text": "\\(y = −\\frac{x}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{5}\\). Its gradient is \\(x ÷ y\\); the gradient is \\(y ÷ x\\).",
        "misconceptionId": "G9-SIMULT:w7-D"
      }
    ],
    "retryHint": "A line through the origin is \\(y\\) = mx; m is \\(y ÷ x\\) for the given point.",
    "backward": "Linear functions written as \\(y\\) = mx + c, from Chapter 7 (Ch7).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w7-A",
        "description": "Chose \\(y = 5x\\)",
        "rootCause": "Sign Error (Negative Numbers) — The point has a negative \\(x\\)-coordinate and a positive \\(y\\)-coordinate, so the gradient is negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-DEGREE:w7-C",
        "description": "Chose \\(y = −5x + 5\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It adds the point's \\(y\\)-coordinate as a constant; a line through the origin has no constant term.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-SIMULT:w7-D",
        "description": "Chose \\(y = −\\frac{x}{5}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Its gradient is \\(x ÷ y\\); the gradient is \\(y ÷ x\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "Two lines are perpendicular. Which could be their gradients?",
    "options": [
      {
        "text": "gradients \\(−\\frac{3}{4}\\) and \\(−\\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose gradients \\(−\\frac{3}{4}\\) and \\(−\\frac{4}{3}\\). One is the other turned upside down, but with the same sign. Their product is \\(1\\), not \\(−1\\).",
        "misconceptionId": "G9-FRACTION:w8-A"
      },
      {
        "text": "gradients \\(−\\frac{3}{4}\\) and \\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose gradients \\(−\\frac{3}{4}\\) and \\(\\frac{3}{4}\\). One is the negative of the other, but not also turned upside down. Their product is \\(−\\frac{9}{16}\\), not \\(−1\\).",
        "misconceptionId": "G9-FRACTION:w8-B"
      },
      {
        "text": "gradients \\(−\\frac{3}{4}\\) and \\(−\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose gradients \\(−\\frac{3}{4}\\) and \\(−\\frac{3}{4}\\). Equal gradients give parallel lines. Their product is \\(\\frac{9}{16}\\), not \\(−1\\).",
        "misconceptionId": "G9-GRADIENT:w8-C"
      },
      {
        "text": "gradients \\(−\\frac{3}{4}\\) and \\(\\frac{4}{3}\\)",
        "correct": true,
        "feedback": "Correct. Perpendicular gradients multiply to \\(−1\\): \\(−\\frac{3}{4} × \\frac{4}{3} = −1\\)."
      }
    ],
    "retryHint": "Multiply each pair: perpendicular gradients give \\(−1\\).",
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:w8-A",
        "description": "Chose gradients \\(−\\frac{3}{4}\\) and \\(−\\frac{4}{3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — One is the other turned upside down, but with the same sign.",
        "remediation": "Their product is \\(1\\), not \\(−1\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:w8-B",
        "description": "Chose gradients \\(−\\frac{3}{4}\\) and \\(\\frac{3}{4}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — One is the negative of the other, but not also turned upside down.",
        "remediation": "Their product is \\(−\\frac{9}{16}\\), not \\(−1\\)."
      },
      {
        "misconceptionId": "G9-GRADIENT:w8-C",
        "description": "Chose gradients \\(−\\frac{3}{4}\\) and \\(−\\frac{3}{4}\\)",
        "rootCause": "Gradient of a Graph Misread — Equal gradients give parallel lines.",
        "remediation": "Their product is \\(\\frac{9}{16}\\), not \\(−1\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "A bike-hire charge follows a straight-line rule: \\(2\\) hours cost ₹\\(280\\), \\(4\\) hours cost ₹\\(360\\) and \\(6\\) hours cost ₹\\(440\\). Write C, the charge in rupees, in terms of h, the number of hours.",
    "options": [
      {
        "text": "C = \\(40h + 200\\)",
        "correct": true,
        "feedback": "Correct. Gradient = charge step ÷ hour step = \\(80 ÷ 2 = 40\\). Then \\(280 = 40 × 2 + c\\) gives \\(c = 200\\): C = \\(40h + 200\\)."
      },
      {
        "text": "C = \\(140h\\)",
        "correct": false,
        "feedback": "Chose C = \\(140h\\). It treats the charge as proportional to the hours, ₹\\(280 ÷ 2\\) per hour; but there is a fixed charge, so the line does not pass through the origin.",
        "misconceptionId": "G9-PROPORTION:d1-B"
      },
      {
        "text": "C = \\(200h + 40\\)",
        "correct": false,
        "feedback": "Chose C = \\(200h + 40\\). It swaps the gradient and the constant.",
        "misconceptionId": "G9-SWAP:d1-C"
      },
      {
        "text": "C = \\(40h + 280\\)",
        "correct": false,
        "feedback": "Chose C = \\(40h + 280\\). It uses the first charge as the constant; the constant is the charge for \\(h = 0\\) hours, and the list does not start at \\(0\\).",
        "misconceptionId": "G9-TIME:d1-D"
      }
    ],
    "backward": "Drawing a straight-line graph from a table of values, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PROPORTION:d1-B",
        "description": "Chose C = \\(140h\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It treats the charge as proportional to the hours, ₹\\(280 ÷ 2\\) per hour; but there is a fixed charge, so the line does not pass through the origin.",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      },
      {
        "misconceptionId": "G9-SWAP:d1-C",
        "description": "Chose C = \\(200h + 40\\)",
        "rootCause": "Values Swapped (Order Confused) — It swaps the gradient and the constant.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-TIME:d1-D",
        "description": "Chose C = \\(40h + 280\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It uses the first charge as the constant; the constant is the charge for \\(h = 0\\) hours, and the list does not start at \\(0\\).",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "The rectangle with corners (\\(−2\\), \\(3\\)), (\\(k\\), \\(3\\)), (\\(k\\), \\(7\\)), (\\(−2\\), \\(7\\)) \\((k &gt; −2)\\) has an area of \\(28\\) square units. What is the value of \\(k\\)?",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). It divides the area by the top \\(y\\)-coordinate, \\(7\\), instead of the height, \\(4\\).",
        "misconceptionId": "G9-UNITS:d2-A"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). That is the width of the rectangle. The left side is at \\(x = −2\\), so \\(k\\) is the width added to \\(−2\\).",
        "misconceptionId": "G9-AREA:d2-B"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. The height is \\(7 − 3 = 4\\), so the width is \\(28 ÷ 4 = 7\\). \\(k = −2 + 7 = 5\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). It treats \\(28\\) as the perimeter instead of the area: \\(28 ÷ 2 = 14\\), then \\(14 − 4 = 10\\) for the width, so \\(k = −2 + 10 = 8\\); \\(28\\) is an area, so the width is \\(28 ÷ 4 = 7\\) and \\(k = −2 + 7 = 5\\).",
        "misconceptionId": "G9-WRONGOP:d2-D"
      }
    ],
    "backward": "The area of rectangles and triangles, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-UNITS:d2-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Unit Conversion Error — It divides the area by the top \\(y\\)-coordinate, \\(7\\), instead of the height, \\(4\\).",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      },
      {
        "misconceptionId": "G9-AREA:d2-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — That is the width of the rectangle.",
        "remediation": "The left side is at \\(x = −2\\), so \\(k\\) is the width added to \\(−2\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d2-D",
        "description": "Chose \\(8\\)",
        "rootCause": "Wrong Operation Substituted — It treats \\(28\\) as the perimeter instead of the area: \\(28 ÷ 2 = 14\\), then \\(14 − 4 = 10\\) for the width, so \\(k = −2 + 10 = 8\\); \\(28\\) is an area, so the width is \\(28 ÷ 4 = 7\\) and \\(k = −2 + 7 = 5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "On a harbour chart, a ferry sails straight from (\\(−2\\), \\(6\\)) and is halfway across at the buoy (\\(−6\\), \\(4\\)). Find its landing point.",
    "options": [
      {
        "text": "(\\(−4\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(−2\\)). That is the step from the known end to the midpoint, not a point; add it to the midpoint.",
        "misconceptionId": "G9-OTHER:d3-A"
      },
      {
        "text": "(\\(−10\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. The step from the known end to the midpoint is (\\(−4\\), \\(−2\\)); the same step again from the midpoint gives (\\(−10\\), \\(2\\)). (Or: other end = twice the midpoint minus the known end.)"
      },
      {
        "text": "(\\(2\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(8\\)). It goes the wrong way, doubling the known end and taking the midpoint away.",
        "misconceptionId": "G9-OTHER:d3-C"
      },
      {
        "text": "(\\(−14\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(−14\\), \\(2\\)). A negative coordinate loses its sign when the midpoint is doubled and the known end taken away.",
        "misconceptionId": "G9-SIGN:d3-D"
      }
    ],
    "backward": "The midpoint of a line segment, from earlier years.",
    "forward": "In a later chapter the step from one point to another is written as a column vector.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d3-A",
        "description": "Chose (\\(−4\\), \\(−2\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the step from the known end to the midpoint, not a point; add it to the midpoint.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d3-C",
        "description": "Chose (\\(2\\), \\(8\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — It goes the wrong way, doubling the known end and taking the midpoint away.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIGN:d3-D",
        "description": "Chose (\\(−14\\), \\(2\\))",
        "rootCause": "Sign Error (Negative Numbers) — A negative coordinate loses its sign when the midpoint is doubled and the known end taken away.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A line is parallel to \\(6x + y = 10\\) and passes through (\\(−4\\), \\(3\\)). What is its equation?",
    "options": [
      {
        "text": "\\(y = −6x − 21\\)",
        "correct": true,
        "feedback": "Correct. \\(6x + y = 10\\) has gradient \\(−6 ÷ 1 = −6\\). Through (\\(−4\\), \\(3\\)): \\(3 = 24 + c\\), so \\(c = −21\\): \\(y = −6x − 21\\)."
      },
      {
        "text": "\\(y = −6x + 10\\)",
        "correct": false,
        "feedback": "Chose \\(y = −6x + 10\\). It keeps the old line's intercept, so it is the same line, which does not pass through (\\(−4\\), \\(3\\)).",
        "misconceptionId": "G9-SIMULT:d4-B"
      },
      {
        "text": "\\(y = 6x + 27\\)",
        "correct": false,
        "feedback": "Chose \\(y = 6x + 27\\). It uses the coefficient of \\(x\\) as the gradient; rearrange to \\(y\\) = mx + c first.",
        "misconceptionId": "G9-SIMULT:d4-C"
      },
      {
        "text": "\\(y = \\frac{x}{6} + \\frac{11}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{x}{6} + \\frac{11}{3}\\). It uses the perpendicular gradient; a parallel line keeps the same gradient.",
        "misconceptionId": "G9-SIMULT:d4-D"
      }
    ],
    "backward": "Substituting values into an equation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d4-B",
        "description": "Chose \\(y = −6x + 10\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It keeps the old line's intercept, so it is the same line, which does not pass through (\\(−4\\), \\(3\\)).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d4-C",
        "description": "Chose \\(y = 6x + 27\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It uses the coefficient of \\(x\\) as the gradient; rearrange to \\(y\\) = mx + c first.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d4-D",
        "description": "Chose \\(y = \\frac{x}{6} + \\frac{11}{3}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It uses the perpendicular gradient; a parallel line keeps the same gradient.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "Where does the line \\(y = 4x + 28\\) cross the \\(x\\)-axis?",
    "options": [
      {
        "text": "(\\(−7\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. On the \\(x\\)-axis \\(y = 0\\): \\(4x + 28 = 0\\), so \\(4x = −28\\) and \\(x = −7\\). The point is (\\(−7\\), \\(0\\))."
      },
      {
        "text": "(\\(\\frac{1}{7}\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(\\frac{1}{7}\\), \\(0\\)). It divides the gradient by the constant, upside down; \\(x\\) = −\\(c ÷ m\\).",
        "misconceptionId": "G9-FRACTION:d5-B"
      },
      {
        "text": "(\\(−28\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−28\\), \\(0\\)). It stops at \\(4x = −28\\) and forgets to divide by \\(4\\).",
        "misconceptionId": "G9-INCOMPLETE:d5-C"
      },
      {
        "text": "(\\(7\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(0\\)). When \\(28\\) is moved across the equals sign its sign must change.",
        "misconceptionId": "G9-SIGN:d5-D"
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d5-B",
        "description": "Chose (\\(\\frac{1}{7}\\), \\(0\\))",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It divides the gradient by the constant, upside down; \\(x\\) = −\\(c ÷ m\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d5-C",
        "description": "Chose (\\(−28\\), \\(0\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It stops at \\(4x = −28\\) and forgets to divide by \\(4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIGN:d5-D",
        "description": "Chose (\\(7\\), \\(0\\))",
        "rootCause": "Sign Error (Negative Numbers) — When \\(28\\) is moved across the equals sign its sign must change.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "Find the gradient of the line through (\\(2\\), \\(3\\)) and (\\(−3\\), \\(−4\\)).",
    "options": [
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\). That is the change in \\(x\\) only; the gradient is the change in \\(y\\) divided by it.",
        "misconceptionId": "G9-INCOMPLETE:d6-A"
      },
      {
        "text": "\\(\\frac{5}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{7}\\). It divides the change in \\(x\\) by the change in \\(y\\); the gradient is change in \\(y\\) ÷ change in \\(x\\).",
        "misconceptionId": "G9-WRONGOP:d6-B"
      },
      {
        "text": "\\(\\frac{7}{5}\\)",
        "correct": true,
        "feedback": "Correct. Gradient = change in \\(y\\) ÷ change in \\(x = (−4 − 3) ÷ (−3 − 2) = −7 ÷ (−5) = \\frac{7}{5}\\)."
      },
      {
        "text": "\\(\\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{3}\\). It divides one point's \\(y\\)-coordinate by its \\(x\\)-coordinate; that would only work for a line through the origin.",
        "misconceptionId": "G9-INCOMPLETE:d6-D"
      }
    ],
    "backward": "Calculating with negative numbers, from earlier years.",
    "forward": "In a later chapter the gradient of a straight-line graph is read as a rate of change, such as a speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d6-A",
        "description": "Chose \\(−5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is the change in \\(x\\) only; the gradient is the change in \\(y\\) divided by it.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:d6-B",
        "description": "Chose \\(\\frac{5}{7}\\)",
        "rootCause": "Wrong Operation Substituted — It divides the change in \\(x\\) by the change in \\(y\\); the gradient is change in \\(y\\) ÷ change in \\(x\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d6-D",
        "description": "Chose \\(\\frac{4}{3}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides one point's \\(y\\)-coordinate by its \\(x\\)-coordinate; that would only work for a line through the origin.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "The point (\\(k\\), \\(5\\)) lies on the line \\(5x + 5y = 55\\). Find \\(k\\).",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). When the number term is moved across the equals sign its sign is not changed.",
        "misconceptionId": "G9-SIGN:d7-A"
      },
      {
        "text": "\\(−14\\)",
        "correct": false,
        "feedback": "Chose \\(−14\\). It undoes the multiplication by \\(5\\) before the addition of \\(25\\); undo the addition first, then the multiplication.",
        "misconceptionId": "G9-REARRANGE:d7-B"
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). It takes the number multiplying \\(k\\) away instead of dividing by it.",
        "misconceptionId": "G9-OPSWAP:d7-C"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. Substitute the point into \\(5x + 5y = 55\\): this gives \\(5k + 25 = 55\\), so \\(5k = 30\\) and \\(k = 6\\)."
      }
    ],
    "backward": "Solving a linear equation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d7-A",
        "description": "Chose \\(16\\)",
        "rootCause": "Sign Error (Negative Numbers) — When the number term is moved across the equals sign its sign is not changed.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-REARRANGE:d7-B",
        "description": "Chose \\(−14\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes the multiplication by \\(5\\) before the addition of \\(25\\); undo the addition first, then the multiplication.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-OPSWAP:d7-C",
        "description": "Chose \\(25\\)",
        "rootCause": "Wrong Operation Substituted — It takes the number multiplying \\(k\\) away instead of dividing by it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "Write \\(x − 5y = −10\\) in the form \\(y\\) = mx + c.",
    "options": [
      {
        "text": "\\(y = 2x + \\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x + \\frac{1}{5}\\). It swaps the gradient and the constant.",
        "misconceptionId": "G9-SWAP:d8-A"
      },
      {
        "text": "\\(y = −\\frac{x}{5} + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{5} + 2\\). The \\(x\\)-term keeps its sign when it moves across the equals sign; it should change.",
        "misconceptionId": "G9-SIGN:d8-B"
      },
      {
        "text": "\\(y = −x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = −x + 2\\). It divides the constant by \\((−5)\\) but leaves the \\(x\\)-term undivided: \\(−5y = −10 − x\\) gives \\(y = 2 − x\\); every term must be divided by \\((−5)\\), giving \\(y = \\frac{x}{5} + 2\\).",
        "misconceptionId": "G9-SIMULT:d8-C"
      },
      {
        "text": "\\(y = \\frac{x}{5} + 2\\)",
        "correct": true,
        "feedback": "Correct. \\(−5y = −10 − x\\), then divide every term by \\((−5)\\): \\(y = \\frac{x}{5} + 2\\)."
      }
    ],
    "backward": "Rearranging a formula to change its subject, from Chapter 3 (Ch3).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SWAP:d8-A",
        "description": "Chose \\(y = 2x + \\frac{1}{5}\\)",
        "rootCause": "Values Swapped (Order Confused) — It swaps the gradient and the constant.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-SIGN:d8-B",
        "description": "Chose \\(y = −\\frac{x}{5} + 2\\)",
        "rootCause": "Sign Error (Negative Numbers) — The \\(x\\)-term keeps its sign when it moves across the equals sign; it should change.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIMULT:d8-C",
        "description": "Chose \\(y = −x + 2\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It divides the constant by \\((−5)\\) but leaves the \\(x\\)-term undivided: \\(−5y = −10 − x\\) gives \\(y = 2 − x\\); every term must be divided by \\((−5)\\), giving \\(y = \\frac{x}{5} + 2\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "Find the distance between (\\(−10\\), \\(2\\)) and (\\(5\\), \\(−6\\)).",
    "options": [
      {
        "text": "\\(\\frac{289}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{289}{2}\\). It halves the sum of the squares instead of taking the square root.",
        "misconceptionId": "G9-SURD:d9-A"
      },
      {
        "text": "\\(\\sqrt{89}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{89}\\). One difference is worked out with a sign dropped, so it is too small.",
        "misconceptionId": "G9-SIGN:d9-B"
      },
      {
        "text": "\\(17\\)",
        "correct": true,
        "feedback": "Correct. Differences: \\(15\\) across and \\(8\\) up or down. Length² = \\(15^{2} + 8^{2} = 289\\), so the length is \\(17\\)."
      },
      {
        "text": "\\(289\\)",
        "correct": false,
        "feedback": "Chose \\(289\\). That is the length squared; take the square root to get the length.",
        "misconceptionId": "G9-SURD:d9-D"
      }
    ],
    "backward": "Pythagoras' theorem, from Stage 9 (S9-Ch5).",
    "forward": "In a later chapter Pythagoras' theorem is used to find lengths inside three-dimensional shapes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:d9-A",
        "description": "Chose \\(\\frac{289}{2}\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It halves the sum of the squares instead of taking the square root.",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-SIGN:d9-B",
        "description": "Chose \\(\\sqrt{89}\\)",
        "rootCause": "Sign Error (Negative Numbers) — One difference is worked out with a sign dropped, so it is too small.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SURD:d9-D",
        "description": "Chose \\(289\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — That is the length squared; take the square root to get the length.",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "These points come from a table for a straight line: \\(x = −5\\) gives \\(y = 16\\), \\(x = −2\\) gives \\(y = 4\\), \\(x = 1\\) gives \\(y = −8\\). Find its gradient.",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). That is the first \\(y\\)-value in the table, not a rate of change.",
        "misconceptionId": "G9-RATE:d10-A"
      },
      {
        "text": "\\(−4\\)",
        "correct": true,
        "feedback": "Correct. Between neighbouring columns \\(x\\) changes by \\(3\\) and \\(y\\) by \\(−12\\), so the gradient is \\(−12 ÷ 3 = −4\\)."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). The sign is wrong: \\(y\\) falls as \\(x\\) rises.",
        "misconceptionId": "G9-SIGN:d10-C"
      },
      {
        "text": "\\(−\\frac{16}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{16}{5}\\). It divides the first \\(y\\)-value by its \\(x\\)-value; that only works if the line passes through the origin.",
        "misconceptionId": "G9-INCOMPLETE:d10-D"
      }
    ],
    "backward": "Drawing a straight-line graph from a table of values, from Stage 9 (S9-Ch10).",
    "forward": "In a later chapter the gradient of a straight-line graph is read as a rate of change, such as a speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d10-A",
        "description": "Chose \\(16\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the first \\(y\\)-value in the table, not a rate of change.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-SIGN:d10-C",
        "description": "Chose \\(4\\)",
        "rootCause": "Sign Error (Negative Numbers) — The sign is wrong: \\(y\\) falls as \\(x\\) rises.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d10-D",
        "description": "Chose \\(−\\frac{16}{5}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides the first \\(y\\)-value by its \\(x\\)-value; that only works if the line passes through the origin.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "Which line, written as ax + by = c, is parallel to \\(y = −2x − 5\\)?",
    "options": [
      {
        "text": "\\(x + 2y = 14\\)",
        "correct": false,
        "feedback": "Chose \\(x + 2y = 14\\). Rearranged, its gradient is \\(−\\frac{1}{2}\\), not \\(−2\\).",
        "misconceptionId": "G9-GRADIENT:d11-A"
      },
      {
        "text": "\\(2x − y = −6\\)",
        "correct": false,
        "feedback": "Chose \\(2x − y = −6\\). It matches a coefficient instead of the gradient; rearranged, its gradient is \\(2\\).",
        "misconceptionId": "G9-DEGREE:d11-B"
      },
      {
        "text": "\\(2x + y = −1\\)",
        "correct": true,
        "feedback": "Correct. Written as \\(y\\) = mx + c, the line has gradient \\(−2\\). Only \\(y = −2x − 1\\) has the same gradient."
      },
      {
        "text": "\\(x + y = −5\\)",
        "correct": false,
        "feedback": "Chose \\(x + y = −5\\). It has the same constant, but a different gradient.",
        "misconceptionId": "G9-GRADIENT:d11-D"
      }
    ],
    "backward": "Rearranging a formula to change its subject, from Chapter 3 (Ch3).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRADIENT:d11-A",
        "description": "Chose \\(x + 2y = 14\\)",
        "rootCause": "Gradient of a Graph Misread — Rearranged, its gradient is \\(−\\frac{1}{2}\\), not \\(−2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-DEGREE:d11-B",
        "description": "Chose \\(2x − y = −6\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It matches a coefficient instead of the gradient; rearranged, its gradient is \\(2\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-GRADIENT:d11-D",
        "description": "Chose \\(x + y = −5\\)",
        "rootCause": "Gradient of a Graph Misread — It has the same constant, but a different gradient.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "On a factory floor plan in metres, a rectangular work zone has corners (\\(−5\\), \\(−4\\)), (\\(1\\), \\(−4\\)), (\\(1\\), \\(3\\)), (\\(−5\\), \\(3\\)). How long is the safety tape that goes once round its edge?",
    "options": [
      {
        "text": "\\(22\\) m",
        "correct": false,
        "feedback": "Chose \\(22\\) m. The width is worked out as \\(1 − 5\\), dropping the minus sign; from \\(−5\\) to \\(1\\) is \\(6\\) units.",
        "misconceptionId": "G9-SIGN:d12-A"
      },
      {
        "text": "\\(42\\) m",
        "correct": false,
        "feedback": "Chose \\(42\\) m. Width × height gives the area, not the distance round the edge.",
        "misconceptionId": "G9-ROUND:d12-B"
      },
      {
        "text": "\\(26\\) m",
        "correct": true,
        "feedback": "Correct. Width = \\(1 − (−5) = 6\\), height = \\(3 − (−4) = 7\\), so the perimeter is \\(2 × (6 + 7) = 26\\)."
      },
      {
        "text": "\\(19\\) m",
        "correct": false,
        "feedback": "Chose \\(19\\) m. It adds only three of the four sides, missing one height.",
        "misconceptionId": "G9-INCOMPLETE:d12-D"
      }
    ],
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d12-A",
        "description": "Chose \\(22\\) m",
        "rootCause": "Sign Error (Negative Numbers) — The width is worked out as \\(1 − 5\\), dropping the minus sign; from \\(−5\\) to \\(1\\) is \\(6\\) units.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-ROUND:d12-B",
        "description": "Chose \\(42\\) m",
        "rootCause": "Rounding or Significant Figures Error — Width × height gives the area, not the distance round the edge.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d12-D",
        "description": "Chose \\(19\\) m",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It adds only three of the four sides, missing one height.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "On a side-view grid in metres, a drone climbs in a straight line with a gradient of \\(\\frac{3}{4}\\) from (\\(2\\), \\(3\\)) to (\\(14\\), \\(k\\)). Find \\(k\\).",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. Change in \\(x = 14 − 2 = 12\\), so change in \\(y = \\frac{3}{4} × 12 = 9\\) and \\(k = 3 + 9 = 12\\)."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). That is the change in \\(y\\); it still has to be added to the known \\(y\\)-coordinate, \\(3\\).",
        "misconceptionId": "G9-OTHER:d13-B"
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). It uses the gradient upside down: the change in \\(y\\) is gradient × change in \\(x\\).",
        "misconceptionId": "G9-FRACTION:d13-C"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). It adds the change to the wrong coordinate of the known point.",
        "misconceptionId": "G9-WRONGOP:d13-D"
      }
    ],
    "backward": "Solving a linear equation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d13-B",
        "description": "Chose \\(9\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the change in \\(y\\); it still has to be added to the known \\(y\\)-coordinate, \\(3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-FRACTION:d13-C",
        "description": "Chose \\(19\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It uses the gradient upside down: the change in \\(y\\) is gradient × change in \\(x\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-WRONGOP:d13-D",
        "description": "Chose \\(11\\)",
        "rootCause": "Wrong Operation Substituted — It adds the change to the wrong coordinate of the known point.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "On a surveyor's plan a straight railway embankment follows \\(5x + 6y = 6\\). What is its gradient?",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). That is the \\(y\\)-intercept, the constant divided by the coefficient of \\(y\\).",
        "misconceptionId": "G9-DEGREE:d14-A"
      },
      {
        "text": "\\(−\\frac{5}{6}\\)",
        "correct": true,
        "feedback": "Correct. \\(6y = −5x + 6\\); dividing every term by \\(6\\) gives \\(y = \\frac{−5x}{6} + 1\\), so the gradient is \\(−\\frac{5}{6}\\)."
      },
      {
        "text": "\\(\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\). It keeps the sign of the \\(x\\)-term when moving it across the equals sign; the sign must change.",
        "misconceptionId": "G9-SIGN:d14-C"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). It takes the coefficient of \\(x\\) as the gradient without rearranging.",
        "misconceptionId": "G9-DEGREE:d14-D"
      }
    ],
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:d14-A",
        "description": "Chose \\(1\\)",
        "rootCause": "Coefficient, Term or Degree Misread — That is the \\(y\\)-intercept, the constant divided by the coefficient of \\(y\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-SIGN:d14-C",
        "description": "Chose \\(\\frac{5}{6}\\)",
        "rootCause": "Sign Error (Negative Numbers) — It keeps the sign of the \\(x\\)-term when moving it across the equals sign; the sign must change.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-DEGREE:d14-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It takes the coefficient of \\(x\\) as the gradient without rearranging.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "Four segments are given: segment P joins (\\(−2\\), \\(5\\)) and (\\(3\\), \\(6\\)); segment Q joins (\\(−1\\), \\(1\\)) and (\\(3\\), \\(1\\)); segment R joins (\\(0\\), \\(−1\\)) and (\\(5\\), \\(3\\)); segment S joins (\\(−6\\), \\(−3\\)) and (\\(0\\), \\(−3\\)). Which is the longest?",
    "options": [
      {
        "text": "Segment Q",
        "correct": false,
        "feedback": "Chose Segment Q. It picks out the smallest squared length instead of the largest: P \\(26\\), Q \\(16\\), R \\(41\\), S \\(36\\), and \\(16\\) is the least, which makes Q the shortest of the four; the longest has the largest squared length, R at \\(41\\).",
        "misconceptionId": "G9-COMPARE:d15-A"
      },
      {
        "text": "Segment S",
        "correct": false,
        "feedback": "Chose Segment S. It compares only the \\(x\\)-differences; both directions count: P \\(26\\), Q \\(16\\), R \\(41\\), S \\(36\\).",
        "misconceptionId": "G9-PARTIAL:d15-B"
      },
      {
        "text": "Segment P",
        "correct": false,
        "feedback": "Chose Segment P. It has the biggest coordinates, but length depends on the differences: P \\(26\\), Q \\(16\\), R \\(41\\), S \\(36\\).",
        "misconceptionId": "G9-OTHER:d15-C"
      },
      {
        "text": "Segment R",
        "correct": true,
        "feedback": "Correct. Compare the squared lengths, the change in \\(x\\) squared plus the change in \\(y\\) squared: P \\(26\\), Q \\(16\\), R \\(41\\), S \\(36\\). The largest is R."
      }
    ],
    "backward": "Pythagoras' theorem, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:d15-A",
        "description": "Chose Segment Q",
        "rootCause": "Values Not Actually Compared — It picks out the smallest squared length instead of the largest: P \\(26\\), Q \\(16\\), R \\(41\\), S \\(36\\), and \\(16\\) is the least, which makes Q the shortest of the four; the longest has the largest squared length, R at \\(41\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-PARTIAL:d15-B",
        "description": "Chose Segment S",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It compares only the \\(x\\)-differences; both directions count: P \\(26\\), Q \\(16\\), R \\(41\\), S \\(36\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-OTHER:d15-C",
        "description": "Chose Segment P",
        "rootCause": "Not Yet Grouped (Grade 9) — It has the biggest coordinates, but length depends on the differences: P \\(26\\), Q \\(16\\), R \\(41\\), S \\(36\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "A table of values is being made for \\(3x − 6y = −12\\). The first column is the point where the line meets the \\(y\\)-axis. Which point is it?",
    "options": [
      {
        "text": "(\\(0\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. On the \\(y\\)-axis \\(x = 0\\), so \\(−6y = −12\\) and \\(y = 2\\). The point is (\\(0\\), \\(2\\))."
      },
      {
        "text": "(\\(0\\), \\(−\\frac{1}{2}\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−\\frac{1}{2}\\)). It divides the two coefficients; the intercept comes from the constant divided by one coefficient.",
        "misconceptionId": "G9-DEGREE:d16-B"
      },
      {
        "text": "(\\(0\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−4\\)). Its number, \\(−4\\), is where the line meets the \\(x\\)-axis; for the \\(y\\)-axis set \\(x = 0\\) and solve for \\(y\\).",
        "misconceptionId": "G9-INTERCEPT:d16-C"
      },
      {
        "text": "(\\(0\\), \\(−12\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−12\\)). It takes \\(−12\\) itself as the intercept; with the other variable set to \\(0\\), \\(−12\\) still has to be divided by its coefficient.",
        "misconceptionId": "G9-DEGREE:d16-D"
      }
    ],
    "backward": "Solving a linear equation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:d16-B",
        "description": "Chose (\\(0\\), \\(−\\frac{1}{2}\\))",
        "rootCause": "Coefficient, Term or Degree Misread — It divides the two coefficients; the intercept comes from the constant divided by one coefficient.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-INTERCEPT:d16-C",
        "description": "Chose (\\(0\\), \\(−4\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Its number, \\(−4\\), is where the line meets the \\(x\\)-axis; for the \\(y\\)-axis set \\(x = 0\\) and solve for \\(y\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-DEGREE:d16-D",
        "description": "Chose (\\(0\\), \\(−12\\))",
        "rootCause": "Coefficient, Term or Degree Misread — It takes \\(−12\\) itself as the intercept; with the other variable set to \\(0\\), \\(−12\\) still has to be divided by its coefficient.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "On a factory floor plan, pairs of straight walls are given by their equations. Which pair of walls meets at right angles?",
    "options": [
      {
        "text": "\\(y = \\frac{3x}{5} + 2\\) and \\(3x − 5y = −15\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{3x}{5} + 2\\) and \\(3x − 5y = −15\\). Rearranged, the gradients are \\(\\frac{3}{5}\\) and \\(\\frac{3}{5}\\). They are equal, so the lines are parallel. Their product is \\(\\frac{9}{25}\\), not \\(−1\\).",
        "misconceptionId": "G9-SIMULT:d17-A"
      },
      {
        "text": "\\(y = \\frac{x}{2} + 1\\) and \\(2x − y = 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{x}{2} + 1\\) and \\(2x − y = 2\\). Rearranged, the gradients are \\(\\frac{1}{2}\\) and \\(2\\). One is the other turned upside down, with the same sign. Their product is \\(1\\), not \\(−1\\).",
        "misconceptionId": "G9-SIMULT:d17-B"
      },
      {
        "text": "\\(y = −4x + 4\\) and \\(x − 4y = −8\\)",
        "correct": true,
        "feedback": "Correct. Rewrite the second line of each pair as \\(y\\) = mx + c. In the right pair the gradients are \\(\\frac{1}{4}\\) and \\(−4\\), and \\(\\frac{1}{4} × (−4) = −1\\)."
      },
      {
        "text": "\\(y = −5x + 3\\) and \\(5x − y = 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = −5x + 3\\) and \\(5x − y = 1\\). Rearranged, the gradients are \\(−5\\) and \\(5\\). One is the negative of the other but not turned upside down. Their product is \\(−25\\), not \\(−1\\).",
        "misconceptionId": "G9-SIMULT:d17-D"
      }
    ],
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d17-A",
        "description": "Chose \\(y = \\frac{3x}{5} + 2\\) and \\(3x − 5y = −15\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Rearranged, the gradients are \\(\\frac{3}{5}\\) and \\(\\frac{3}{5}\\).",
        "remediation": "They are equal, so the lines are parallel. Their product is \\(\\frac{9}{25}\\), not \\(−1\\)."
      },
      {
        "misconceptionId": "G9-SIMULT:d17-B",
        "description": "Chose \\(y = \\frac{x}{2} + 1\\) and \\(2x − y = 2\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Rearranged, the gradients are \\(\\frac{1}{2}\\) and \\(2\\).",
        "remediation": "One is the other turned upside down, with the same sign. Their product is \\(1\\), not \\(−1\\)."
      },
      {
        "misconceptionId": "G9-SIMULT:d17-D",
        "description": "Chose \\(y = −5x + 3\\) and \\(5x − y = 1\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Rearranged, the gradients are \\(−5\\) and \\(5\\).",
        "remediation": "One is the negative of the other but not turned upside down. Their product is \\(−25\\), not \\(−1\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "A triangular flower bed on a garden plan (in metres) has corners (\\(−3\\), \\(−5\\)), (\\(5\\), \\(−5\\)) and (\\(−3\\), \\(−3\\)). What is its area?",
    "options": [
      {
        "text": "\\(5\\) m²",
        "correct": false,
        "feedback": "Chose \\(5\\) m². It uses a coordinate of a vertex as a side length; a side length is the difference of two coordinates.",
        "misconceptionId": "G9-OTHER:d18-A"
      },
      {
        "text": "\\(8\\) m²",
        "correct": true,
        "feedback": "Correct. The two short sides lie on grid lines: base \\(8\\) and height \\(2\\). Area = ½ × \\(8 × 2 = 8\\)."
      },
      {
        "text": "\\(2\\) m²",
        "correct": false,
        "feedback": "Chose \\(2\\) m². One side is worked out with a sign dropped, so it comes out the wrong length.",
        "misconceptionId": "G9-SIGN:d18-C"
      },
      {
        "text": "\\(\\frac{27}{2}\\) m²",
        "correct": false,
        "feedback": "Chose \\(\\frac{27}{2}\\) m². It counts grid points along each side (one more than the number of units).",
        "misconceptionId": "G9-OTHER:d18-D"
      }
    ],
    "backward": "The area of rectangles and triangles, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d18-A",
        "description": "Chose \\(5\\) m²",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses a coordinate of a vertex as a side length; a side length is the difference of two coordinates.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIGN:d18-C",
        "description": "Chose \\(2\\) m²",
        "rootCause": "Sign Error (Negative Numbers) — One side is worked out with a sign dropped, so it comes out the wrong length.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:d18-D",
        "description": "Chose \\(\\frac{27}{2}\\) m²",
        "rootCause": "Not Yet Grouped (Grade 9) — It counts grid points along each side (one more than the number of units).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "A skate-park ramp rises \\(100\\) cm over a horizontal distance of \\(1.2\\) m. What is its gradient?",
    "options": [
      {
        "text": "\\(\\frac{5}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{11}\\). It divides the rise by the rise plus the run; the run is the horizontal distance alone.",
        "misconceptionId": "G9-WRONGOP:d19-A"
      },
      {
        "text": "\\(\\frac{6}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{5}\\). It divides the horizontal distance by the height change; the gradient is rise ÷ run.",
        "misconceptionId": "G9-WRONGOP:d19-B"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). That is just the rise in metres; it has to be divided by the run.",
        "misconceptionId": "G9-GRADIENT:d19-C"
      },
      {
        "text": "\\(\\frac{5}{6}\\)",
        "correct": true,
        "feedback": "Correct. Use the same unit: \\(100\\) cm = \\(1\\) m. Gradient = rise ÷ run = \\(1 ÷ \\frac{6}{5} = \\frac{5}{6}\\)."
      }
    ],
    "backward": "Converting between metric units, from earlier years.",
    "forward": "In a later chapter the angle a line makes with the \\(x\\)-axis is found from its gradient.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d19-A",
        "description": "Chose \\(\\frac{5}{11}\\)",
        "rootCause": "Wrong Operation Substituted — It divides the rise by the rise plus the run; the run is the horizontal distance alone.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:d19-B",
        "description": "Chose \\(\\frac{6}{5}\\)",
        "rootCause": "Wrong Operation Substituted — It divides the horizontal distance by the height change; the gradient is rise ÷ run.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-GRADIENT:d19-C",
        "description": "Chose \\(1\\)",
        "rootCause": "Gradient of a Graph Misread — That is just the rise in metres; it has to be divided by the run.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "Write the condition on \\(k\\) that puts (\\(k + 1\\), \\(3 − k\\)) strictly inside the first quadrant.",
    "options": [
      {
        "text": "\\(−1 &lt; k &lt; 3\\)",
        "correct": true,
        "feedback": "Correct. In the first quadrant the \\(x\\)-coordinate is positive and the \\(y\\)-coordinate is positive: \\(k + 1 &gt; 0\\) and \\(3 − k &gt; 0\\). Both hold for \\(−1 &lt; k &lt; 3\\)."
      },
      {
        "text": "\\(−1 ≤ k ≤ 3\\)",
        "correct": false,
        "feedback": "Chose \\(−1 ≤ k ≤ 3\\). At the end values one coordinate is \\(0\\), so the point is on an axis, not in the quadrant.",
        "misconceptionId": "G9-INEQUALITY:d20-B"
      },
      {
        "text": "\\(k &gt; 3\\)",
        "correct": false,
        "feedback": "Chose \\(k &gt; 3\\). The inequality from the \\(y\\)-coordinate points the wrong way.",
        "misconceptionId": "G9-INEQUALITY:d20-C"
      },
      {
        "text": "\\(1 &lt; k &lt; 3\\)",
        "correct": false,
        "feedback": "Chose \\(1 &lt; k &lt; 3\\). When the constant is moved across the inequality its sign is not changed.",
        "misconceptionId": "G9-INEQUALITY:d20-D"
      }
    ],
    "backward": "Solving a linear inequality, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter conditions such as \\(x &gt; 0\\) and \\(y &gt; 0\\) describe regions bounded by lines.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d20-B",
        "description": "Chose \\(−1 ≤ k ≤ 3\\)",
        "rootCause": "Inequality Direction Reversed — At the end values one coordinate is \\(0\\), so the point is on an axis, not in the quadrant.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d20-C",
        "description": "Chose \\(k &gt; 3\\)",
        "rootCause": "Inequality Direction Reversed — The inequality from the \\(y\\)-coordinate points the wrong way.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d20-D",
        "description": "Chose \\(1 &lt; k &lt; 3\\)",
        "rootCause": "Inequality Direction Reversed — When the constant is moved across the inequality its sign is not changed.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "The distance from (\\(2\\), \\(−3\\)) to (\\(6\\), \\(k\\)) is \\(5\\), and \\(k &gt; −3\\). What is the value of \\(k\\)?",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). It uses the known difference again for the unknown one.",
        "misconceptionId": "G9-OTHER:d21-A"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). That is the difference between the coordinates; add it to the known coordinate to get \\(k\\).",
        "misconceptionId": "G9-OTHER:d21-B"
      },
      {
        "text": "\\(0\\)",
        "correct": true,
        "feedback": "Correct. Let \\(d\\) be the missing change in \\(y\\). \\(5^{2} = 4^{2} + d^{2}\\), so \\(d^{2} = 25 − 16 = 9\\) and \\(d = 3\\). With the condition, \\(k = −3 + 3 = 0\\)."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). It adds the whole length to the known coordinate; the length is along the slant, not straight up.",
        "misconceptionId": "G9-WRONGOP:d21-D"
      }
    ],
    "backward": "Pythagoras' theorem, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d21-A",
        "description": "Chose \\(1\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses the known difference again for the unknown one.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d21-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the difference between the coordinates; add it to the known coordinate to get \\(k\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:d21-D",
        "description": "Chose \\(2\\)",
        "rootCause": "Wrong Operation Substituted — It adds the whole length to the known coordinate; the length is along the slant, not straight up.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "On a factory floor plan a straight wall follows \\(y = \\frac{x}{2} + 1\\). A corridor runs at right angles to the wall through the door at (\\(−6\\), \\(−2\\)). What is the equation of the corridor's centre line?",
    "options": [
      {
        "text": "\\(y = −2x − 14\\)",
        "correct": true,
        "feedback": "Correct. The given line has gradient \\(\\frac{1}{2}\\), so the perpendicular gradient is \\(−2\\). Through (\\(−6\\), \\(−2\\)): \\(−2 = 12 + c\\), so \\(c = −14\\): \\(y = −2x − 14\\)."
      },
      {
        "text": "\\(y = −\\frac{x}{2} − 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{2} − 5\\). Its gradient is \\(−\\frac{1}{2}\\): the sign is changed but the gradient is not turned upside down.",
        "misconceptionId": "G9-FRACTION:d22-B"
      },
      {
        "text": "\\(y = −2x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x − 2\\). The gradient is right, but c is taken as the point's \\(y\\)-coordinate.",
        "misconceptionId": "G9-SIMULT:d22-C"
      },
      {
        "text": "\\(y = 2x + 10\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x + 10\\). Its gradient is \\(2\\): turned upside down but with the same sign.",
        "misconceptionId": "G9-FRACTION:d22-D"
      }
    ],
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d22-B",
        "description": "Chose \\(y = −\\frac{x}{2} − 5\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Its gradient is \\(−\\frac{1}{2}\\): the sign is changed but the gradient is not turned upside down.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-SIMULT:d22-C",
        "description": "Chose \\(y = −2x − 2\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The gradient is right, but c is taken as the point's \\(y\\)-coordinate.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-FRACTION:d22-D",
        "description": "Chose \\(y = 2x + 10\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Its gradient is \\(2\\): turned upside down but with the same sign.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "Which equation matches the straight line drawn on the grid in the diagram?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 460\" width=\"460\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 7 and y from −7 to 7; a straight line passes through (0, −1) and (1, 1).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 7 and y from −7 to 7; a straight line passes through (0, −1) and (1, 1).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"426\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"426\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"426\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"426\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"426\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"426\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"426\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"426\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"426\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"426\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"426\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"438\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,230 435,225 435,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"436\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"146\" y1=\"426\" x2=\"342\" y2=\"34\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = −2x − 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x − 1\\). Its gradient has the wrong sign: the line rises from left to right.",
        "misconceptionId": "G9-SIGN:d23-A"
      },
      {
        "text": "\\(y = 2x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x + 1\\). Its constant has the wrong sign: the line crosses the \\(y\\)-axis at \\(−1\\).",
        "misconceptionId": "G9-SIGN:d23-B"
      },
      {
        "text": "\\(y = 2x + \\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x + \\frac{1}{2}\\). Its constant is where the line crosses the \\(x\\)-axis; c is where it crosses the \\(y\\)-axis.",
        "misconceptionId": "G9-SIMULT:d23-C"
      },
      {
        "text": "\\(y = 2x − 1\\)",
        "correct": true,
        "feedback": "Correct. The line crosses the \\(y\\)-axis at \\(−1\\), so \\(c = −1\\). Moving \\(1\\) across it goes \\(2\\) up, so \\(m = 2\\): \\(y = 2x − 1\\)."
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d23-A",
        "description": "Chose \\(y = −2x − 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — Its gradient has the wrong sign: the line rises from left to right.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:d23-B",
        "description": "Chose \\(y = 2x + 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — Its constant has the wrong sign: the line crosses the \\(y\\)-axis at \\(−1\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIMULT:d23-C",
        "description": "Chose \\(y = 2x + \\frac{1}{2}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Its constant is where the line crosses the \\(x\\)-axis; c is where it crosses the \\(y\\)-axis.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "A zip line is a straight cable from (\\(1\\), \\(12\\)) to (\\(7\\), \\(10\\)) on a side-view plan. Find its equation.",
    "options": [
      {
        "text": "\\(y = −\\frac{x}{3} + 12\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{3} + 12\\). The gradient is right, but it takes the first point's \\(y\\)-coordinate as c; c is the \\(y\\)-value where \\(x = 0\\).",
        "misconceptionId": "G9-SIMULT:d24-A"
      },
      {
        "text": "\\(y = \\frac{x}{3} + \\frac{35}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{x}{3} + \\frac{35}{3}\\). The gradient has the wrong sign; subtract in the same order on the top and the bottom.",
        "misconceptionId": "G9-FRACTION:d24-B"
      },
      {
        "text": "\\(y = −\\frac{x}{3} + \\frac{37}{3}\\)",
        "correct": true,
        "feedback": "Correct. Gradient = \\((10 − 12) ÷ (7 − 1) = −\\frac{1}{3}\\). Put (\\(1\\), \\(12\\)) into \\(y = −\\frac{x}{3} + c\\): \\(c = 12 − (−\\frac{1}{3}) = \\frac{37}{3}\\). The line is \\(y = −\\frac{x}{3} + \\frac{37}{3}\\)."
      },
      {
        "text": "\\(y = −\\frac{x}{3} + \\frac{35}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{3} + \\frac{35}{3}\\). The gradient is right, but it adds \\((−\\frac{1}{3})\\) to \\(12\\) instead of taking it away: \\(c = y\\) − mx.",
        "misconceptionId": "G9-OPSWAP:d24-D"
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d24-A",
        "description": "Chose \\(y = −\\frac{x}{3} + 12\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The gradient is right, but it takes the first point's \\(y\\)-coordinate as c; c is the \\(y\\)-value where \\(x = 0\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-FRACTION:d24-B",
        "description": "Chose \\(y = \\frac{x}{3} + \\frac{35}{3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — The gradient has the wrong sign; subtract in the same order on the top and the bottom.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-OPSWAP:d24-D",
        "description": "Chose \\(y = −\\frac{x}{3} + \\frac{35}{3}\\)",
        "rootCause": "Wrong Operation Substituted — The gradient is right, but it adds \\((−\\frac{1}{3})\\) to \\(12\\) instead of taking it away: \\(c = y\\) − mx.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "The diagram shows a straight line. Which is its equation?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 460\" width=\"460\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 7 and y from −7 to 7; a straight line passes through (0, −5) and (−1, −2).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 7 and y from −7 to 7; a straight line passes through (0, −5) and (−1, −2).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"426\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"426\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"426\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"426\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"426\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"426\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"426\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"426\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"426\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"426\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"426\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"438\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,230 435,225 435,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"436\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"118\" y1=\"34\" x2=\"248.67\" y2=\"426\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = −5x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = −5x − 3\\). It swaps the gradient and the \\(y\\)-intercept.",
        "misconceptionId": "G9-SWAP:r1-A"
      },
      {
        "text": "\\(y = −\\frac{x}{3} − 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{3} − 5\\). Its gradient is across ÷ up; the gradient is up ÷ across.",
        "misconceptionId": "G9-SIMULT:r1-B"
      },
      {
        "text": "\\(y = 3x − 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x − 5\\). Its gradient has the wrong sign: the line falls from left to right.",
        "misconceptionId": "G9-SIGN:r1-C"
      },
      {
        "text": "\\(y = −3x − 5\\)",
        "correct": true,
        "feedback": "Correct. The line crosses the \\(y\\)-axis at \\(−5\\), so \\(c = −5\\). Moving \\(1\\) across it goes \\(3\\) down, so \\(m = −3\\): \\(y = −3x − 5\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for matching a drawn line to its equation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SWAP:r1-A",
        "description": "Chose \\(y = −5x − 3\\)",
        "rootCause": "Values Swapped (Order Confused) — It swaps the gradient and the \\(y\\)-intercept.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-SIMULT:r1-B",
        "description": "Chose \\(y = −\\frac{x}{3} − 5\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Its gradient is across ÷ up; the gradient is up ÷ across.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIGN:r1-C",
        "description": "Chose \\(y = 3x − 5\\)",
        "rootCause": "Sign Error (Negative Numbers) — Its gradient has the wrong sign: the line falls from left to right.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "A line with gradient \\(3\\) passes through (\\(−4\\), \\(8\\)) and (\\(2\\), \\(k\\)). What is the value of \\(k\\)?",
    "options": [
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). That is the change in \\(y\\); it still has to be added to the known \\(y\\)-coordinate, \\(8\\).",
        "misconceptionId": "G9-OTHER:r2-A"
      },
      {
        "text": "\\(−10\\)",
        "correct": false,
        "feedback": "Chose \\(−10\\). It goes the wrong way from the known point: the line rises, so \\(y\\) goes up.",
        "misconceptionId": "G9-OTHER:r2-B"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). It multiplies the gradient by the new \\(x\\)-coordinate instead of the change between the two points.",
        "misconceptionId": "G9-WRONGOP:r2-C"
      },
      {
        "text": "\\(26\\)",
        "correct": true,
        "feedback": "Correct. Change in \\(x = 2 − (−4) = 6\\), so change in \\(y = 3 × 6 = 18\\) and \\(k = 8 + 18 = 26\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing coordinate from the gradient.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r2-A",
        "description": "Chose \\(18\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the change in \\(y\\); it still has to be added to the known \\(y\\)-coordinate, \\(8\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:r2-B",
        "description": "Chose \\(−10\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It goes the wrong way from the known point: the line rises, so \\(y\\) goes up.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:r2-C",
        "description": "Chose \\(14\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies the gradient by the new \\(x\\)-coordinate instead of the change between the two points.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "The point (\\(a − 4\\), \\(3a + 6\\)) lies in the second quadrant, not on an axis. Which values of a are possible?",
    "options": [
      {
        "text": "\\(a &lt; 4\\)",
        "correct": false,
        "feedback": "Chose \\(a &lt; 4\\). It uses only the \\(x\\)-coordinate. The \\(y\\)-coordinate must have the right sign as well, which gives a second inequality.",
        "misconceptionId": "G9-PARTIAL:r3-A"
      },
      {
        "text": "\\(−2 &lt; a &lt; 4\\)",
        "correct": true,
        "feedback": "Correct. In the second quadrant the \\(x\\)-coordinate is negative and the \\(y\\)-coordinate is positive: \\(a − 4 &lt; 0\\) and \\(3a + 6 &gt; 0\\). Both hold for \\(−2 &lt; a &lt; 4\\)."
      },
      {
        "text": "\\(a &gt; 4\\)",
        "correct": false,
        "feedback": "Chose \\(a &gt; 4\\). It uses the wrong sign for the \\(x\\)-coordinate, as if the point were in the neighbouring quadrant.",
        "misconceptionId": "G9-SIGN:r3-C"
      },
      {
        "text": "no values of a",
        "correct": false,
        "feedback": "Chose no values of a. When the constant is moved across the inequality its sign is not changed.",
        "misconceptionId": "G9-INEQUALITY:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the values that keep a point in a given quadrant.",
    "forward": "In a later chapter conditions such as \\(x &gt; 0\\) and \\(y &gt; 0\\) describe regions bounded by lines.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:r3-A",
        "description": "Chose \\(a &lt; 4\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It uses only the \\(x\\)-coordinate.",
        "remediation": "The \\(y\\)-coordinate must have the right sign as well, which gives a second inequality."
      },
      {
        "misconceptionId": "G9-SIGN:r3-C",
        "description": "Chose \\(a &gt; 4\\)",
        "rootCause": "Sign Error (Negative Numbers) — It uses the wrong sign for the \\(x\\)-coordinate, as if the point were in the neighbouring quadrant.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INEQUALITY:r3-D",
        "description": "Chose no values of a",
        "rootCause": "Inequality Direction Reversed — When the constant is moved across the inequality its sign is not changed.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "From a hand at (\\(0\\), \\(0\\)), a straight kite string \\(17\\) m long reaches the kite at (\\(15\\), \\(k\\)), where \\(k &gt; 0\\). How high is the kite, \\(k\\)?",
    "options": [
      {
        "text": "\\(\\sqrt{514}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{514}\\). It adds the squares instead of subtracting: the missing difference squared is the length squared minus the known difference squared.",
        "misconceptionId": "G9-OPSWAP:r4-A"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. Let \\(d\\) be the missing change in \\(y\\). \\(17^{2} = 15^{2} + d^{2}\\), so \\(d^{2} = 289 − 225 = 64\\) and \\(d = 8\\). With the condition, \\(k = 0 + 8 = 8\\)."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). It treats the length as the sum of the differences; Pythagoras uses the squares.",
        "misconceptionId": "G9-OTHER:r4-C"
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). It stops one step short, at the square of the height: \\(17^{2} − 15^{2} = 289 − 225 = 64\\), which is \\(k^{2}\\), not \\(k\\); take the square root, so \\(k = 8\\).",
        "misconceptionId": "G9-SURD:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a coordinate from a known length.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:r4-A",
        "description": "Chose \\(\\sqrt{514}\\)",
        "rootCause": "Wrong Operation Substituted — It adds the squares instead of subtracting: the missing difference squared is the length squared minus the known difference squared.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:r4-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It treats the length as the sum of the differences; Pythagoras uses the squares.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SURD:r4-D",
        "description": "Chose \\(64\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It stops one step short, at the square of the height: \\(17^{2} − 15^{2} = 289 − 225 = 64\\), which is \\(k^{2}\\), not \\(k\\); take the square root, so \\(k = 8\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A line passes through (\\(6\\), \\(0\\)) and is perpendicular to \\(y = 4x + 4\\). What is its equation?",
    "options": [
      {
        "text": "\\(y = −\\frac{x}{4} + \\frac{3}{2}\\)",
        "correct": true,
        "feedback": "Correct. The given line has gradient \\(4\\), so the perpendicular gradient is \\(−\\frac{1}{4}\\). Through (\\(6\\), \\(0\\)): \\(0 = −\\frac{3}{2} + c\\), so \\(c = \\frac{3}{2}\\): \\(y = −\\frac{x}{4} + \\frac{3}{2}\\)."
      },
      {
        "text": "\\(y = −4x + 24\\)",
        "correct": false,
        "feedback": "Chose \\(y = −4x + 24\\). Its gradient is \\(−4\\): the sign is changed but the gradient is not turned upside down.",
        "misconceptionId": "G9-FRACTION:r5-B"
      },
      {
        "text": "\\(y = −\\frac{x}{4} + 4\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{4} + 4\\). The gradient is right, but it keeps the old line's intercept, so it misses the point.",
        "misconceptionId": "G9-SIMULT:r5-C"
      },
      {
        "text": "\\(y = 4x − 24\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4x − 24\\). It keeps the same gradient, which gives the parallel line through the point.",
        "misconceptionId": "G9-SIMULT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a perpendicular line through a point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:r5-B",
        "description": "Chose \\(y = −4x + 24\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Its gradient is \\(−4\\): the sign is changed but the gradient is not turned upside down.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-SIMULT:r5-C",
        "description": "Chose \\(y = −\\frac{x}{4} + 4\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The gradient is right, but it keeps the old line's intercept, so it misses the point.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:r5-D",
        "description": "Chose \\(y = 4x − 24\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It keeps the same gradient, which gives the parallel line through the point.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "Where does the line \\(−2x − 6y = 12\\) cross the \\(y\\)-axis?",
    "options": [
      {
        "text": "(\\(0\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(2\\)). The sign is wrong: a negative coefficient changes the sign of the intercept.",
        "misconceptionId": "G9-SIGN:r6-A"
      },
      {
        "text": "(\\(0\\), \\(−\\frac{3}{2}\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−\\frac{3}{2}\\)). It divides \\(12\\) by the sum of the coefficients; set the other variable to \\(0\\) and divide by just one coefficient.",
        "misconceptionId": "G9-DEGREE:r6-B"
      },
      {
        "text": "(\\(0\\), \\(−2\\))",
        "correct": true,
        "feedback": "Correct. On the \\(y\\)-axis \\(x = 0\\), so \\(−6y = 12\\) and \\(y = −2\\). The point is (\\(0\\), \\(−2\\))."
      },
      {
        "text": "(\\(0\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−6\\)). Its number, \\(−6\\), is where the line meets the \\(x\\)-axis; for the \\(y\\)-axis set \\(x = 0\\) and solve for \\(y\\).",
        "misconceptionId": "G9-INTERCEPT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding where ax + by = c crosses an axis.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r6-A",
        "description": "Chose (\\(0\\), \\(2\\))",
        "rootCause": "Sign Error (Negative Numbers) — The sign is wrong: a negative coefficient changes the sign of the intercept.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-DEGREE:r6-B",
        "description": "Chose (\\(0\\), \\(−\\frac{3}{2}\\))",
        "rootCause": "Coefficient, Term or Degree Misread — It divides \\(12\\) by the sum of the coefficients; set the other variable to \\(0\\) and divide by just one coefficient.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-INTERCEPT:r6-D",
        "description": "Chose (\\(0\\), \\(−6\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Its number, \\(−6\\), is where the line meets the \\(x\\)-axis; for the \\(y\\)-axis set \\(x = 0\\) and solve for \\(y\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "Two radio masts stand at (\\(−7\\), \\(−4\\)) and (\\(5\\), \\(5\\)) on a regional map grid in km. How far apart are they in a straight line?",
    "options": [
      {
        "text": "\\(21\\) km",
        "correct": false,
        "feedback": "Chose \\(21\\) km. It adds the two differences; the straight-line distance uses Pythagoras.",
        "misconceptionId": "G9-WRONGOP:r7-A"
      },
      {
        "text": "\\(12\\) km",
        "correct": false,
        "feedback": "Chose \\(12\\) km. That is only the larger difference; the straight-line distance combines both differences with Pythagoras.",
        "misconceptionId": "G9-COMPARE:r7-B"
      },
      {
        "text": "\\(\\frac{225}{2}\\) km",
        "correct": false,
        "feedback": "Chose \\(\\frac{225}{2}\\) km. It halves the sum of the squares instead of taking the square root.",
        "misconceptionId": "G9-SURD:r7-C"
      },
      {
        "text": "\\(15\\) km",
        "correct": true,
        "feedback": "Correct. Differences: \\(12\\) across and \\(9\\) up or down. Length² = \\(12^{2} + 9^{2} = 225\\), so the length is \\(15\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the length of a segment from its endpoints.",
    "forward": "In a later chapter Pythagoras' theorem is used to find lengths inside three-dimensional shapes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r7-A",
        "description": "Chose \\(21\\) km",
        "rootCause": "Wrong Operation Substituted — It adds the two differences; the straight-line distance uses Pythagoras.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-COMPARE:r7-B",
        "description": "Chose \\(12\\) km",
        "rootCause": "Values Not Actually Compared — That is only the larger difference; the straight-line distance combines both differences with Pythagoras.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-SURD:r7-C",
        "description": "Chose \\(\\frac{225}{2}\\) km",
        "rootCause": "Surd Rule Misapplied (Square Root) — It halves the sum of the squares instead of taking the square root.",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "A steep black ski run drops \\(360\\) m over a horizontal distance of \\(0.6\\) km. Taking \\(x\\) as horizontal distance and \\(y\\) as height, what is its gradient?",
    "options": [
      {
        "text": "\\(−\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{3}{8}\\). It divides the rise by the rise plus the run; the run is the horizontal distance alone.",
        "misconceptionId": "G9-WRONGOP:r8-A"
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\). The height goes down as \\(x\\) increases, so the gradient is negative.",
        "misconceptionId": "G9-SIGN:r8-B"
      },
      {
        "text": "\\(−\\frac{3}{5}\\)",
        "correct": true,
        "feedback": "Correct. Use the same unit: \\(0.6\\) km = \\(600\\) m. The height falls, so the gradient is negative: \\(−360 ÷ 600 = −\\frac{3}{5}\\)."
      },
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\). The unit change is wrong: \\(1000\\) m make \\(1\\) km, not \\(100\\).",
        "misconceptionId": "G9-OTHER:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a gradient in a real setting with a unit change.",
    "forward": "In a later chapter the gradient of a straight-line graph is read as a rate of change, such as a speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r8-A",
        "description": "Chose \\(−\\frac{3}{8}\\)",
        "rootCause": "Wrong Operation Substituted — It divides the rise by the rise plus the run; the run is the horizontal distance alone.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIGN:r8-B",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Sign Error (Negative Numbers) — The height goes down as \\(x\\) increases, so the gradient is negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:r8-D",
        "description": "Chose \\(−6\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The unit change is wrong: \\(1000\\) m make \\(1\\) km, not \\(100\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "A triangle has vertices (\\(−5\\), \\(−4\\)), (\\(−3\\), \\(−4\\)) and (\\(−5\\), \\(0\\)). What is its area?",
    "options": [
      {
        "text": "\\(16\\) square units",
        "correct": false,
        "feedback": "Chose \\(16\\) square units. One side is worked out with a sign dropped, so it comes out the wrong length.",
        "misconceptionId": "G9-SIGN:r9-A"
      },
      {
        "text": "\\(4\\) square units",
        "correct": true,
        "feedback": "Correct. The two short sides lie on grid lines: base \\(2\\) and height \\(4\\). Area = ½ × \\(2 × 4 = 4\\)."
      },
      {
        "text": "\\(8\\) square units",
        "correct": false,
        "feedback": "Chose \\(8\\) square units. Base × height gives the rectangle around the triangle; the triangle is half of it.",
        "misconceptionId": "G9-QUADRATIC:r9-C"
      },
      {
        "text": "\\(6\\) square units",
        "correct": false,
        "feedback": "Chose \\(6\\) square units. It adds the two short sides instead of multiplying them and halving.",
        "misconceptionId": "G9-OPSWAP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the area of a right-angled triangle from its vertices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r9-A",
        "description": "Chose \\(16\\) square units",
        "rootCause": "Sign Error (Negative Numbers) — One side is worked out with a sign dropped, so it comes out the wrong length.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-QUADRATIC:r9-C",
        "description": "Chose \\(8\\) square units",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — Base × height gives the rectangle around the triangle; the triangle is half of it.",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      },
      {
        "misconceptionId": "G9-OPSWAP:r9-D",
        "description": "Chose \\(6\\) square units",
        "rootCause": "Wrong Operation Substituted — It adds the two short sides instead of multiplying them and halving.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "What is the equation of the straight line through (\\(−5\\), \\(−6\\)) and (\\(−2\\), \\(−15\\))?",
    "options": [
      {
        "text": "\\(y = −3x − 6\\)",
        "correct": false,
        "feedback": "Chose \\(y = −3x − 6\\). The gradient is right, but it takes the first point's \\(y\\)-coordinate as c; c is the \\(y\\)-value where \\(x = 0\\).",
        "misconceptionId": "G9-SIMULT:r10-A"
      },
      {
        "text": "\\(y = −3x − 21\\)",
        "correct": true,
        "feedback": "Correct. Gradient = \\((−15 − (−6)) ÷ (−2 − (−5)) = −3\\). Put (\\(−5\\), \\(−6\\)) into \\(y = −3x + c\\): \\(c = −6 − 15 = −21\\). The line is \\(y = −3x − 21\\)."
      },
      {
        "text": "\\(y = −9x − 51\\)",
        "correct": false,
        "feedback": "Chose \\(y = −9x − 51\\). It uses the change in \\(y\\) as the gradient without dividing by the change in \\(x\\).",
        "misconceptionId": "G9-INCOMPLETE:r10-C"
      },
      {
        "text": "\\(y = −\\frac{x}{3} − \\frac{23}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{3} − \\frac{23}{3}\\). Its gradient is the change in \\(x\\) divided by the change in \\(y\\), upside down.",
        "misconceptionId": "G9-FRACTION:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the equation of the line through two points.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r10-A",
        "description": "Chose \\(y = −3x − 6\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The gradient is right, but it takes the first point's \\(y\\)-coordinate as c; c is the \\(y\\)-value where \\(x = 0\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r10-C",
        "description": "Chose \\(y = −9x − 51\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It uses the change in \\(y\\) as the gradient without dividing by the change in \\(x\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-FRACTION:r10-D",
        "description": "Chose \\(y = −\\frac{x}{3} − \\frac{23}{3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Its gradient is the change in \\(x\\) divided by the change in \\(y\\), upside down.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "On a garden plan a straight fence follows \\(x + 2y = 4\\). A new hedge is to be planted parallel to the fence, through a tree at (\\(2\\), \\(5\\)). What is the equation of the hedge line?",
    "options": [
      {
        "text": "\\(y = −\\frac{x}{2} + 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{2} + 5\\). It uses the point's \\(y\\)-coordinate as c.",
        "misconceptionId": "G9-SIMULT:r11-A"
      },
      {
        "text": "\\(y = 2x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x + 1\\). It uses the perpendicular gradient; a parallel line keeps the same gradient.",
        "misconceptionId": "G9-SIMULT:r11-B"
      },
      {
        "text": "\\(y = −\\frac{x}{2} + 4\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{2} + 4\\). The \\(x\\)-term is added instead of taken away when c is found.",
        "misconceptionId": "G9-WRONGOP:r11-C"
      },
      {
        "text": "\\(y = −\\frac{x}{2} + 6\\)",
        "correct": true,
        "feedback": "Correct. \\(x + 2y = 4\\) has gradient \\(−1 ÷ 2 = −\\frac{1}{2}\\). Through (\\(2\\), \\(5\\)): \\(5 = −1 + c\\), so \\(c = 6\\): \\(y = −\\frac{x}{2} + 6\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a parallel line through a point from ax + by = c.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r11-A",
        "description": "Chose \\(y = −\\frac{x}{2} + 5\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It uses the point's \\(y\\)-coordinate as c.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:r11-B",
        "description": "Chose \\(y = 2x + 1\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It uses the perpendicular gradient; a parallel line keeps the same gradient.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-WRONGOP:r11-C",
        "description": "Chose \\(y = −\\frac{x}{2} + 4\\)",
        "rootCause": "Wrong Operation Substituted — The \\(x\\)-term is added instead of taken away when c is found.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "Find the gradient of \\(3x + 2y = 1\\).",
    "options": [
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\). It moves the \\(x\\)-term but forgets to divide by the coefficient of \\(y\\).",
        "misconceptionId": "G9-DEGREE:r12-A"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). It takes the coefficient of \\(x\\) as the gradient without rearranging.",
        "misconceptionId": "G9-DEGREE:r12-B"
      },
      {
        "text": "\\(−\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{2}{3}\\). The fraction is upside down: the gradient is minus the coefficient of \\(x\\) divided by the coefficient of \\(y\\).",
        "misconceptionId": "G9-FRACTION:r12-C"
      },
      {
        "text": "\\(−\\frac{3}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(2y = −3x + 1\\); dividing every term by \\(2\\) gives \\(y = \\frac{−3x}{2} + \\frac{1}{2}\\), so the gradient is \\(−\\frac{3}{2}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the gradient of ax + by = c.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:r12-A",
        "description": "Chose \\(−3\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It moves the \\(x\\)-term but forgets to divide by the coefficient of \\(y\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-DEGREE:r12-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It takes the coefficient of \\(x\\) as the gradient without rearranging.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-FRACTION:r12-C",
        "description": "Chose \\(−\\frac{2}{3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — The fraction is upside down: the gradient is minus the coefficient of \\(x\\) divided by the coefficient of \\(y\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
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
  title: "Straight Lines — Advanced Core",
  subtitle: "Grade 9 · Level 2 · Advanced Core",
  description: "Coordinates, graphs of linear equations, gradient, the equation of a straight line, parallel and perpendicular lines, and length, midpoint and perpendicular bisector — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The diagnostic that follows is not timed, but most questions now take two steps: for example, rearrange an equation and then read its gradient, or find a gradient and then use it to find a point. Write each step on paper before you choose. Most wrong options come from a common slip, so reading the feedback after each question is part of the work.</p><p>You will meet all six topics, mixed together.</p>",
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
