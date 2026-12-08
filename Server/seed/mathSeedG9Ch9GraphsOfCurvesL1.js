// Graphs of Curves — Grade 9, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch09-graphs-of-curves-level-1.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch9GraphsOfCurvesL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-9-graphs-of-curves";
const CHAPTER_NAME = "Graphs of Curves";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Quadratic graphs",
  "C2": "Cubic, reciprocal and exponential graphs",
  "C3": "Solving equations graphically",
  "C4": "Sketching curves",
  "C5": "Regions: one inequality",
  "C6": "Regions: several inequalities"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "What is the \\(y\\)-intercept of the graph of \\(y = x^{2} − 6x − 7\\)?",
    "options": [
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\). Adding all the numbers gives \\(y\\) when \\(x = 1\\). The \\(y\\)-axis is \\(x = 0\\).",
        "misconceptionId": "G9-WRONGOP:w1-A"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). The sign is changed. Put \\(x = 0\\): \\(y = −7\\) exactly, with its own sign.",
        "misconceptionId": "G9-SIGN:w1-B"
      },
      {
        "text": "\\(−7\\)",
        "correct": true,
        "feedback": "Correct. On the \\(y\\)-axis \\(x = 0\\), so every \\(x\\)-term is \\(0\\) and \\(y = −7\\)."
      },
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\). That is the number in front of \\(x\\). On the \\(y\\)-axis \\(x = 0\\), so only the constant is left.",
        "misconceptionId": "G9-INCOMPLETE:w1-D"
      }
    ],
    "retryHint": "On the \\(y\\)-axis \\(x = 0\\), so only the constant term is left.",
    "backward": "Reading the output of a function for a given input, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w1-A",
        "description": "Chose \\(−12\\)",
        "rootCause": "Wrong Operation Substituted — Adding all the numbers gives \\(y\\) when \\(x = 1\\).",
        "remediation": "The \\(y\\)-axis is \\(x = 0\\)."
      },
      {
        "misconceptionId": "G9-SIGN:w1-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Sign Error (Negative Numbers) — The sign is changed.",
        "remediation": "Put \\(x = 0\\): \\(y = −7\\) exactly, with its own sign."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w1-D",
        "description": "Chose \\(−6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is the number in front of \\(x\\).",
        "remediation": "On the \\(y\\)-axis \\(x = 0\\), so only the constant is left."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "A road through a dip is modelled by \\(y = (x − 6)(x − 3)\\), where \\(y = 0\\) is the level ground and the road is below it between the roots. At which \\(x\\)-values does the road meet the level ground?",
    "options": [
      {
        "text": "\\(x = 3\\) and \\(x = 18\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\) and \\(x = 18\\). One value is the \\(y\\)-intercept (put \\(x = 0\\)). The roots come from setting each bracket to \\(0\\).",
        "misconceptionId": "G9-INTERCEPT:w2-A"
      },
      {
        "text": "\\(x = −6\\) and \\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = −6\\) and \\(x = 3\\). One root has the wrong sign; set each bracket equal to \\(0\\) and solve.",
        "misconceptionId": "G9-SIGN:w2-B"
      },
      {
        "text": "\\(x = −6\\) and \\(x = −3\\)",
        "correct": false,
        "feedback": "Chose \\(x = −6\\) and \\(x = −3\\). Each bracket is \\(0\\) when \\(x\\) is the number that cancels it: \\(x − 3 = 0\\) gives \\(x = 3\\), not \\(−3\\).",
        "misconceptionId": "G9-CANCEL:w2-C"
      },
      {
        "text": "\\(x = 3\\) and \\(x = 6\\)",
        "correct": true,
        "feedback": "Correct. Each bracket can be \\(0\\): \\(x − 6 = 0\\) gives \\(6\\), and \\(x − 3 = 0\\) gives \\(3\\). So \\(x = 3\\) and \\(x = 6\\)."
      }
    ],
    "retryHint": "Set each bracket equal to \\(0\\) and solve.",
    "backward": "Solving quadratic equations by factorising, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:w2-A",
        "description": "Chose \\(x = 3\\) and \\(x = 18\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — One value is the \\(y\\)-intercept (put \\(x = 0\\)).",
        "remediation": "The roots come from setting each bracket to \\(0\\)."
      },
      {
        "misconceptionId": "G9-SIGN:w2-B",
        "description": "Chose \\(x = −6\\) and \\(x = 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — One root has the wrong sign; set each bracket equal to \\(0\\) and solve.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-CANCEL:w2-C",
        "description": "Chose \\(x = −6\\) and \\(x = −3\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Each bracket is \\(0\\) when \\(x\\) is the number that cancels it: \\(x − 3 = 0\\) gives \\(x = 3\\), not \\(−3\\).",
        "remediation": "Factorise top and bottom fully, then cancel only whole factors that appear on both."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "Which family of graphs does \\(y = \\frac{6}{x}\\) belong to?",
    "options": [
      {
        "text": "quadratic",
        "correct": false,
        "feedback": "Chose quadratic. Not every curve is a quadratic; a quadratic has \\(x^{2}\\) as its highest power.",
        "misconceptionId": "G9-INDEX:w3-A"
      },
      {
        "text": "cubic",
        "correct": false,
        "feedback": "Chose cubic. Dividing by \\(x\\) is not a power of \\(x\\) like \\(x^{3}\\); \\(\\frac{6}{x}\\) is a reciprocal graph.",
        "misconceptionId": "G9-INDEX:w3-B"
      },
      {
        "text": "exponential",
        "correct": false,
        "feedback": "Chose exponential. An exponential graph has \\(x\\) as a power; here \\(x\\) is in the denominator, which makes it reciprocal.",
        "misconceptionId": "G9-INDEX:w3-C"
      },
      {
        "text": "reciprocal",
        "correct": true,
        "feedback": "Correct. \\(x\\) is in the denominator, so \\(y = \\frac{6}{x}\\) is a reciprocal graph."
      }
    ],
    "retryHint": "\\(x^{2}\\) quadratic, \\(x^{3}\\) cubic, \\(\\frac{k}{x}\\) reciprocal, \\(x\\) as a power exponential.",
    "backward": "Squares, cubes and powers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w3-A",
        "description": "Chose quadratic",
        "rootCause": "Exponent Rule Confused — Not every curve is a quadratic; a quadratic has \\(x^{2}\\) as its highest power.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:w3-B",
        "description": "Chose cubic",
        "rootCause": "Exponent Rule Confused — Dividing by \\(x\\) is not a power of \\(x\\) like \\(x^{3}\\); \\(\\frac{6}{x}\\) is a reciprocal graph.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:w3-C",
        "description": "Chose exponential",
        "rootCause": "Exponent Rule Confused — An exponential graph has \\(x\\) as a power; here \\(x\\) is in the denominator, which makes it reciprocal.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "Substitute to decide: which point lies in the region \\(y &lt; 3x − 3\\)?",
    "options": [
      {
        "text": "(\\(0\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(0\\)). At (\\(0\\), \\(0\\)): \\(y = 0\\) and \\(3x − 3 = −3\\), and \\(0 &lt; −3\\) is false. The origin is not always in the region; test each point.",
        "misconceptionId": "G9-SIMULT:w4-A"
      },
      {
        "text": "(\\(1\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(8\\)). It works only if \\(x\\) and \\(y\\) are swapped; the first coordinate is \\(x\\). At (\\(1\\), \\(8\\)): \\(y = 8\\) and \\(3x − 3 = 0\\), and \\(8 &lt; 0\\) is false.",
        "misconceptionId": "G9-SWAP:w4-B"
      },
      {
        "text": "(\\(6\\), \\(−2\\))",
        "correct": true,
        "feedback": "Correct. Substitute (\\(6\\), \\(−2\\)): is \\(−2 &lt; 15\\)? Yes, so (\\(6\\), \\(−2\\)) satisfies the inequality."
      },
      {
        "text": "(\\(0\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(1\\)). At (\\(0\\), \\(1\\)): \\(y = 1\\) and \\(3x − 3 = −3\\), and \\(1 &lt; −3\\) is false. It is on the other side of the line.",
        "misconceptionId": "G9-SIMULT:w4-D"
      }
    ],
    "retryHint": "Substitute the point and check whether the statement is true.",
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:w4-A",
        "description": "Chose (\\(0\\), \\(0\\))",
        "rootCause": "Simultaneous Equations Substitution Error — At (\\(0\\), \\(0\\)): \\(y = 0\\) and \\(3x − 3 = −3\\), and \\(0 &lt; −3\\) is false.",
        "remediation": "The origin is not always in the region; test each point."
      },
      {
        "misconceptionId": "G9-SWAP:w4-B",
        "description": "Chose (\\(1\\), \\(8\\))",
        "rootCause": "Values Swapped (Order Confused) — It works only if \\(x\\) and \\(y\\) are swapped; the first coordinate is \\(x\\).",
        "remediation": "At (\\(1\\), \\(8\\)): \\(y = 8\\) and \\(3x − 3 = 0\\), and \\(8 &lt; 0\\) is false."
      },
      {
        "misconceptionId": "G9-SIMULT:w4-D",
        "description": "Chose (\\(0\\), \\(1\\))",
        "rootCause": "Simultaneous Equations Substitution Error — At (\\(0\\), \\(1\\)): \\(y = 1\\) and \\(3x − 3 = −3\\), and \\(1 &lt; −3\\) is false.",
        "remediation": "It is on the other side of the line."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "A parabola is drawn on the grid. Find the point on it where \\(x = 2\\) and give that point's \\(y\\)-coordinate.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 544\" width=\"320\" height=\"544\" role=\"img\" aria-label=\"A coordinate grid with x from −4 to 5 and y from −5 to 12; the curve of the quadratic is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −4 to 5 and y from −5 to 12; the curve of the quadratic is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"286\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"286\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"286\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"286\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"286\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"298\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,370 295,365 295,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"146\" y1=\"520\" x2=\"146\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"146,16 141,25 151,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"156\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"286\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"141\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"141\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"141\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"141\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"141\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"141\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"141\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"141\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"141\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"141\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"141\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"141\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"141\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"141\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"141\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"141\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"141\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"141\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"62.00,34.00 62.70,39.58 63.40,45.13 64.10,50.64 64.80,56.12 65.50,61.56 66.20,66.97 66.90,72.34 67.60,77.68 68.30,82.98 69.00,88.25 69.70,93.48 70.40,98.68 71.10,103.84 71.80,108.97 72.50,114.06 73.20,119.12 73.90,124.14 74.60,129.13 75.30,134.08 76.00,139.00 76.70,143.88 77.40,148.73 78.10,153.54 78.80,158.32 79.50,163.06 80.20,167.77 80.90,172.44 81.60,177.08 82.30,181.68 83.00,186.25 83.70,190.78 84.40,195.28 85.10,199.74 85.80,204.17 86.50,208.56 87.20,212.92 87.90,217.24 88.60,221.53 89.30,225.78 90.00,230.00 90.70,234.18 91.40,238.33 92.10,242.44 92.80,246.52 93.50,250.56 94.20,254.57 94.90,258.54 95.60,262.48 96.30,266.38 97.00,270.25 97.70,274.08 98.40,277.88 99.10,281.64 99.80,285.37 100.50,289.06 101.20,292.72 101.90,296.34 102.60,299.93 103.30,303.48 104.00,307.00 104.70,310.48 105.40,313.93 106.10,317.34 106.80,320.72 107.50,324.06 108.20,327.37 108.90,330.64 109.60,333.88 110.30,337.08 111.00,340.25 111.70,343.38 112.40,346.48 113.10,349.54 113.80,352.57 114.50,355.56 115.20,358.52 115.90,361.44 116.60,364.33 117.30,367.18 118.00,370.00 118.70,372.78 119.40,375.53 120.10,378.24 120.80,380.92 121.50,383.56 122.20,386.17 122.90,388.74 123.60,391.28 124.30,393.78 125.00,396.25 125.70,398.68 126.40,401.08 127.10,403.44 127.80,405.77 128.50,408.06 129.20,410.32 129.90,412.54 130.60,414.73 131.30,416.88 132.00,419.00 132.70,421.08 133.40,423.13 134.10,425.14 134.80,427.12 135.50,429.06 136.20,430.97 136.90,432.84 137.60,434.68 138.30,436.48 139.00,438.25 139.70,439.98 140.40,441.68 141.10,443.34 141.80,444.97 142.50,446.56 143.20,448.12 143.90,449.64 144.60,451.13 145.30,452.58 146.00,454.00 146.70,455.38 147.40,456.73 148.10,458.04 148.80,459.32 149.50,460.56 150.20,461.77 150.90,462.94 151.60,464.08 152.30,465.18 153.00,466.25 153.70,467.28 154.40,468.28 155.10,469.24 155.80,470.17 156.50,471.06 157.20,471.92 157.90,472.74 158.60,473.53 159.30,474.28 160.00,475.00 160.70,475.68 161.40,476.33 162.10,476.94 162.80,477.52 163.50,478.06 164.20,478.57 164.90,479.04 165.60,479.48 166.30,479.88 167.00,480.25 167.70,480.58 168.40,480.88 169.10,481.14 169.80,481.37 170.50,481.56 171.20,481.72 171.90,481.84 172.60,481.93 173.30,481.98 174.00,482.00 174.70,481.98 175.40,481.93 176.10,481.84 176.80,481.72 177.50,481.56 178.20,481.37 178.90,481.14 179.60,480.88 180.30,480.58 181.00,480.25 181.70,479.88 182.40,479.48 183.10,479.04 183.80,478.57 184.50,478.06 185.20,477.52 185.90,476.94 186.60,476.33 187.30,475.68 188.00,475.00 188.70,474.28 189.40,473.53 190.10,472.74 190.80,471.92 191.50,471.06 192.20,470.17 192.90,469.24 193.60,468.28 194.30,467.28 195.00,466.25 195.70,465.18 196.40,464.08 197.10,462.94 197.80,461.77 198.50,460.56 199.20,459.32 199.90,458.04 200.60,456.73 201.30,455.38 202.00,454.00 202.70,452.58 203.40,451.13 204.10,449.64 204.80,448.12 205.50,446.56 206.20,444.97 206.90,443.34 207.60,441.68 208.30,439.98 209.00,438.25 209.70,436.48 210.40,434.68 211.10,432.84 211.80,430.97 212.50,429.06 213.20,427.12 213.90,425.14 214.60,423.13 215.30,421.08 216.00,419.00 216.70,416.88 217.40,414.73 218.10,412.54 218.80,410.32 219.50,408.06 220.20,405.77 220.90,403.44 221.60,401.08 222.30,398.68 223.00,396.25 223.70,393.78 224.40,391.28 225.10,388.74 225.80,386.17 226.50,383.56 227.20,380.92 227.90,378.24 228.60,375.53 229.30,372.78 230.00,370.00 230.70,367.18 231.40,364.33 232.10,361.44 232.80,358.52 233.50,355.56 234.20,352.57 234.90,349.54 235.60,346.48 236.30,343.38 237.00,340.25 237.70,337.08 238.40,333.88 239.10,330.64 239.80,327.37 240.50,324.06 241.20,320.72 241.90,317.34 242.60,313.93 243.30,310.48 244.00,307.00 244.70,303.48 245.40,299.93 246.10,296.34 246.80,292.72 247.50,289.06 248.20,285.37 248.90,281.64 249.60,277.88 250.30,274.08 251.00,270.25 251.70,266.38 252.40,262.48 253.10,258.54 253.80,254.57 254.50,250.56 255.20,246.52 255.90,242.44 256.60,238.33 257.30,234.18 258.00,230.00 258.70,225.78 259.40,221.53 260.10,217.24 260.80,212.92 261.50,208.56 262.20,204.17 262.90,199.74 263.60,195.28 264.30,190.78 265.00,186.25 265.70,181.68 266.40,177.08 267.10,172.44 267.80,167.77 268.50,163.06 269.20,158.32 269.90,153.54 270.60,148.73 271.30,143.88 272.00,139.00 272.70,134.08 273.40,129.13 274.10,124.14 274.80,119.12 275.50,114.06 276.20,108.97 276.90,103.84 277.60,98.68 278.30,93.48 279.00,88.25 279.70,82.98 280.40,77.68 281.10,72.34 281.80,66.97 282.50,61.56 283.20,56.12 283.90,50.64 284.60,45.13 285.30,39.58 286.00,34.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). That is the given value read back off the other axis. Go up (or down) from the given value to the curve, then across to read the answer.",
        "misconceptionId": "G9-GRAPHREAD:w5-A"
      },
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\). It reads one grid line away from the curve; follow the grid line exactly to the axis.",
        "misconceptionId": "G9-GRAPHREAD:w5-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). The curve is below the \\(x\\)-axis there, so the value is negative.",
        "misconceptionId": "G9-SIGN:w5-C"
      },
      {
        "text": "\\(−3\\)",
        "correct": true,
        "feedback": "Correct. Up (or down) from \\(x = 2\\) to the curve, then across to the axis: the value is \\(−3\\)."
      }
    ],
    "retryHint": "Go up or down from the given value to the curve, then across to the other axis.",
    "backward": "Reading the output of a function for a given input, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHREAD:w5-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — That is the given value read back off the other axis.",
        "remediation": "Go up (or down) from the given value to the curve, then across to read the answer."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w5-B",
        "description": "Chose \\(−2\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads one grid line away from the curve; follow the grid line exactly to the axis.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-SIGN:w5-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Sign Error (Negative Numbers) — The curve is below the \\(x\\)-axis there, so the value is negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "Which description shows \\(x ≥ 3\\) and \\(y ≥ 4\\) on a grid, shading the unwanted side of each line?",
    "options": [
      {
        "text": "Solid \\(x = 3\\), shade left; solid \\(y = 4\\), shade below",
        "correct": true,
        "feedback": "Correct. \\(x ≥ 3\\) and \\(y ≥ 4\\): solid \\(x = 3\\), shade left; solid \\(y = 4\\), shade below."
      },
      {
        "text": "Solid \\(x = 4\\), shade left; solid \\(y = 3\\), shade below",
        "correct": false,
        "feedback": "Chose Solid \\(x = 4\\), shade left; solid \\(y = 3\\), shade below. The numbers are on the wrong lines: \\(x ≥ 3\\) uses the vertical line \\(x = 3\\).",
        "misconceptionId": "G9-INEQUALITY:w6-B"
      },
      {
        "text": "Solid \\(x = 3\\), shade right; solid \\(y = 4\\), shade above",
        "correct": false,
        "feedback": "Chose Solid \\(x = 3\\), shade right; solid \\(y = 4\\), shade above. It shades the wanted sides; the convention is to shade what is NOT wanted, leaving the region clear.",
        "misconceptionId": "G9-REGION:w6-C"
      },
      {
        "text": "Broken \\(x = 3\\), shade left; broken \\(y = 4\\), shade below",
        "correct": false,
        "feedback": "Chose Broken \\(x = 3\\), shade left; broken \\(y = 4\\), shade below. The line styles are swapped: \\(&lt;\\) and \\(&gt;\\) need a broken line, \\(≤\\) and \\(≥\\) a solid one.",
        "misconceptionId": "G9-INEQUALITY:w6-D"
      }
    ],
    "retryHint": "For each line: style from the sign, then shade the side that is not wanted.",
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:w6-B",
        "description": "Chose Solid \\(x = 4\\), shade left; solid \\(y = 3\\), shade below",
        "rootCause": "Inequality Direction Reversed — The numbers are on the wrong lines: \\(x ≥ 3\\) uses the vertical line \\(x = 3\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-REGION:w6-C",
        "description": "Chose Solid \\(x = 3\\), shade right; solid \\(y = 4\\), shade above",
        "rootCause": "Inequality Region Shading Convention Confused — It shades the wanted sides; the convention is to shade what is NOT wanted, leaving the region clear.",
        "remediation": "Use a broken line for < or >, a solid line for ≤ or ≥, and shade the side that is NOT wanted."
      },
      {
        "misconceptionId": "G9-INEQUALITY:w6-D",
        "description": "Chose Broken \\(x = 3\\), shade left; broken \\(y = 4\\), shade below",
        "rootCause": "Inequality Direction Reversed — The line styles are swapped: \\(&lt;\\) and \\(&gt;\\) need a broken line, \\(≤\\) and \\(≥\\) a solid one.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "A ditch profile is \\(y = (x − 4)(x + 3)\\) (decimetres from ground level). What is \\(y\\) at \\(x = 0\\)?",
    "options": [
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\). It uses one bracket only; at \\(x = 0\\) every bracket is multiplied together.",
        "misconceptionId": "G9-INCOMPLETE:w7-A"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). The sign is wrong: multiply the bracket values with their signs.",
        "misconceptionId": "G9-SIGN:w7-B"
      },
      {
        "text": "\\(−1\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\). It adds the numbers in the brackets. At \\(x = 0\\) the brackets are multiplied.",
        "misconceptionId": "G9-WRONGOP:w7-C"
      },
      {
        "text": "\\(−12\\)",
        "correct": true,
        "feedback": "Correct. Put \\(x = 0\\): \\((−4) × 3 = −12\\)."
      }
    ],
    "retryHint": "Put \\(x = 0\\) and multiply the bracket values.",
    "backward": "Calculating with negative numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w7-A",
        "description": "Chose \\(−4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It uses one bracket only; at \\(x = 0\\) every bracket is multiplied together.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIGN:w7-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Sign Error (Negative Numbers) — The sign is wrong: multiply the bracket values with their signs.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-WRONGOP:w7-C",
        "description": "Chose \\(−1\\)",
        "rootCause": "Wrong Operation Substituted — It adds the numbers in the brackets.",
        "remediation": "At \\(x = 0\\) the brackets are multiplied."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "To show \\(x &gt; 6\\) on a grid, the unwanted region is shaded. Which description is right?",
    "options": [
      {
        "text": "Solid line, shade to the right",
        "correct": false,
        "feedback": "Chose Solid line, shade to the right. Both are wrong: the line must be broken (\\(&lt;\\) or \\(&gt;\\)), and the shading goes on the side where the inequality is false.",
        "misconceptionId": "G9-INEQUALITY:w8-A"
      },
      {
        "text": "Solid line, shade to the left",
        "correct": false,
        "feedback": "Chose Solid line, shade to the left. The line style is wrong: \\(&lt;\\) and \\(&gt;\\) use a broken line, because points on the line are not included.",
        "misconceptionId": "G9-REGION:w8-B"
      },
      {
        "text": "Broken line, shade to the right",
        "correct": false,
        "feedback": "Chose Broken line, shade to the right. That shades the wanted side. The convention here is to shade the side that is NOT wanted and leave the region clear.",
        "misconceptionId": "G9-REGION:w8-C"
      },
      {
        "text": "Broken line, shade to the left",
        "correct": true,
        "feedback": "Correct. \\(&gt;\\) does not include the boundary, so the line is broken. The wanted points are to the right, so shade to the left."
      }
    ],
    "retryHint": "Broken line for \\(&lt;\\) and \\(&gt;\\), solid for \\(≤\\) and \\(≥\\); shade the side you do NOT want.",
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:w8-A",
        "description": "Chose Solid line, shade to the right",
        "rootCause": "Inequality Direction Reversed — Both are wrong: the line must be broken (\\(&lt;\\) or \\(&gt;\\)), and the shading goes on the side where the inequality is false.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-REGION:w8-B",
        "description": "Chose Solid line, shade to the left",
        "rootCause": "Inequality Region Shading Convention Confused — The line style is wrong: \\(&lt;\\) and \\(&gt;\\) use a broken line, because points on the line are not included.",
        "remediation": "Use a broken line for < or >, a solid line for ≤ or ≥, and shade the side that is NOT wanted."
      },
      {
        "misconceptionId": "G9-REGION:w8-C",
        "description": "Chose Broken line, shade to the right",
        "rootCause": "Inequality Region Shading Convention Confused — That shades the wanted side.",
        "remediation": "The convention here is to shade the side that is NOT wanted and leave the region clear."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "A tunnel entrance has the profile \\(y = 2 − 2x^{2}\\), with the ground along \\(y = 0\\). Which description fits its graph?",
    "options": [
      {
        "text": "opens downwards, crosses the \\(y\\)-axis above \\(0\\)",
        "correct": true,
        "feedback": "Correct. The \\(x^{2}\\) term is negative, and at \\(x = 0\\) \\(y = 2\\), so the graph opens downwards, crosses the \\(y\\)-axis above \\(0\\)."
      },
      {
        "text": "opens downwards, crosses the \\(y\\)-axis below \\(0\\)",
        "correct": false,
        "feedback": "Chose opens downwards, crosses the \\(y\\)-axis below \\(0\\). The \\(y\\)-intercept is wrong: put \\(x = 0\\), which leaves the constant \\(2\\).",
        "misconceptionId": "G9-INTERCEPT:d1-B"
      },
      {
        "text": "opens upwards, crosses the \\(y\\)-axis below \\(0\\)",
        "correct": false,
        "feedback": "Chose opens upwards, crosses the \\(y\\)-axis below \\(0\\). Both features are wrong: the \\(x^{2}\\) term is negative, and at \\(x = 0\\) the value is \\(2\\).",
        "misconceptionId": "G9-SIGN:d1-C"
      },
      {
        "text": "opens upwards, crosses the \\(y\\)-axis above \\(0\\)",
        "correct": false,
        "feedback": "Chose opens upwards, crosses the \\(y\\)-axis above \\(0\\). The direction is wrong: a negative \\(x^{2}\\) term makes the graph open downwards.",
        "misconceptionId": "G9-SIGN:d1-D"
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:d1-B",
        "description": "Chose opens downwards, crosses the \\(y\\)-axis below \\(0\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — The \\(y\\)-intercept is wrong: put \\(x = 0\\), which leaves the constant \\(2\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-SIGN:d1-C",
        "description": "Chose opens upwards, crosses the \\(y\\)-axis below \\(0\\)",
        "rootCause": "Sign Error (Negative Numbers) — Both features are wrong: the \\(x^{2}\\) term is negative, and at \\(x = 0\\) the value is \\(2\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:d1-D",
        "description": "Chose opens upwards, crosses the \\(y\\)-axis above \\(0\\)",
        "rootCause": "Sign Error (Negative Numbers) — The direction is wrong: a negative \\(x^{2}\\) term makes the graph open downwards.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "The diagram shows the graph of \\(y = f(x)\\) and the line \\(y = 3\\). Use them to solve \\(f(x) = 3\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 460\" width=\"292\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −5 to 3 and y from −2 to 12; the curve y = f(x) is drawn; a straight line labelled y = 3 passes through (0, 3) and (1, 3).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −5 to 3 and y from −2 to 12; the curve y = f(x) is drawn; a straight line labelled y = 3 passes through (0, 3) and (1, 3).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"258\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"258\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"270\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,370 267,365 267,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"174\" y1=\"436\" x2=\"174\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"174,16 169,25 179,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"184\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"169\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"169\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"169\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"169\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"169\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"169\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"169\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"169\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"169\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"169\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"169\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"169\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"169\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"169\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"169\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"45.04,34.00 45.20,35.12 45.90,40.14 46.60,45.13 47.30,50.08 48.00,55.00 48.70,59.88 49.40,64.73 50.10,69.54 50.80,74.32 51.50,79.06 52.20,83.77 52.90,88.44 53.60,93.08 54.30,97.68 55.00,102.25 55.70,106.78 56.40,111.28 57.10,115.74 57.80,120.17 58.50,124.56 59.20,128.92 59.90,133.24 60.60,137.53 61.30,141.78 62.00,146.00 62.70,150.18 63.40,154.33 64.10,158.44 64.80,162.52 65.50,166.56 66.20,170.57 66.90,174.54 67.60,178.48 68.30,182.38 69.00,186.25 69.70,190.08 70.40,193.88 71.10,197.64 71.80,201.37 72.50,205.06 73.20,208.72 73.90,212.34 74.60,215.93 75.30,219.48 76.00,223.00 76.70,226.48 77.40,229.93 78.10,233.34 78.80,236.72 79.50,240.06 80.20,243.37 80.90,246.64 81.60,249.88 82.30,253.08 83.00,256.25 83.70,259.38 84.40,262.48 85.10,265.54 85.80,268.57 86.50,271.56 87.20,274.52 87.90,277.44 88.60,280.33 89.30,283.18 90.00,286.00 90.70,288.78 91.40,291.53 92.10,294.24 92.80,296.92 93.50,299.56 94.20,302.17 94.90,304.74 95.60,307.28 96.30,309.78 97.00,312.25 97.70,314.68 98.40,317.08 99.10,319.44 99.80,321.77 100.50,324.06 101.20,326.32 101.90,328.54 102.60,330.73 103.30,332.88 104.00,335.00 104.70,337.08 105.40,339.13 106.10,341.14 106.80,343.12 107.50,345.06 108.20,346.97 108.90,348.84 109.60,350.68 110.30,352.48 111.00,354.25 111.70,355.98 112.40,357.68 113.10,359.34 113.80,360.97 114.50,362.56 115.20,364.12 115.90,365.64 116.60,367.13 117.30,368.58 118.00,370.00 118.70,371.38 119.40,372.73 120.10,374.04 120.80,375.32 121.50,376.56 122.20,377.77 122.90,378.94 123.60,380.08 124.30,381.18 125.00,382.25 125.70,383.28 126.40,384.28 127.10,385.24 127.80,386.17 128.50,387.06 129.20,387.92 129.90,388.74 130.60,389.53 131.30,390.28 132.00,391.00 132.70,391.68 133.40,392.33 134.10,392.94 134.80,393.52 135.50,394.06 136.20,394.57 136.90,395.04 137.60,395.48 138.30,395.88 139.00,396.25 139.70,396.58 140.40,396.88 141.10,397.14 141.80,397.37 142.50,397.56 143.20,397.72 143.90,397.84 144.60,397.93 145.30,397.98 146.00,398.00 146.70,397.98 147.40,397.93 148.10,397.84 148.80,397.72 149.50,397.56 150.20,397.37 150.90,397.14 151.60,396.88 152.30,396.58 153.00,396.25 153.70,395.88 154.40,395.48 155.10,395.04 155.80,394.57 156.50,394.06 157.20,393.52 157.90,392.94 158.60,392.33 159.30,391.68 160.00,391.00 160.70,390.28 161.40,389.53 162.10,388.74 162.80,387.92 163.50,387.06 164.20,386.17 164.90,385.24 165.60,384.28 166.30,383.28 167.00,382.25 167.70,381.18 168.40,380.08 169.10,378.94 169.80,377.77 170.50,376.56 171.20,375.32 171.90,374.04 172.60,372.73 173.30,371.38 174.00,370.00 174.70,368.58 175.40,367.13 176.10,365.64 176.80,364.12 177.50,362.56 178.20,360.97 178.90,359.34 179.60,357.68 180.30,355.98 181.00,354.25 181.70,352.48 182.40,350.68 183.10,348.84 183.80,346.97 184.50,345.06 185.20,343.12 185.90,341.14 186.60,339.13 187.30,337.08 188.00,335.00 188.70,332.88 189.40,330.73 190.10,328.54 190.80,326.32 191.50,324.06 192.20,321.77 192.90,319.44 193.60,317.08 194.30,314.68 195.00,312.25 195.70,309.78 196.40,307.28 197.10,304.74 197.80,302.17 198.50,299.56 199.20,296.92 199.90,294.24 200.60,291.53 201.30,288.78 202.00,286.00 202.70,283.18 203.40,280.33 204.10,277.44 204.80,274.52 205.50,271.56 206.20,268.57 206.90,265.54 207.60,262.48 208.30,259.38 209.00,256.25 209.70,253.08 210.40,249.88 211.10,246.64 211.80,243.37 212.50,240.06 213.20,236.72 213.90,233.34 214.60,229.93 215.30,226.48 216.00,223.00 216.70,219.48 217.40,215.93 218.10,212.34 218.80,208.72 219.50,205.06 220.20,201.37 220.90,197.64 221.60,193.88 222.30,190.08 223.00,186.25 223.70,182.38 224.40,178.48 225.10,174.54 225.80,170.57 226.50,166.56 227.20,162.52 227.90,158.44 228.60,154.33 229.30,150.18 230.00,146.00 230.70,141.78 231.40,137.53 232.10,133.24 232.80,128.92 233.50,124.56 234.20,120.17 234.90,115.74 235.60,111.28 236.30,106.78 237.00,102.25 237.70,97.68 238.40,93.08 239.10,88.44 239.80,83.77 240.50,79.06 241.20,74.32 241.90,69.54 242.60,64.73 243.30,59.88 244.00,55.00 244.70,50.08 245.40,45.13 246.10,40.14 246.80,35.12 246.96,34.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<text class=\"line-label\" x=\"252\" y=\"300\" text-anchor=\"end\" font-size=\"14\" font-weight=\"bold\" fill=\"#006eb8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">y = 3</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\). Some meeting points are missing: the line \\(y = 3\\) crosses the curve \\(2\\) times.",
        "misconceptionId": "G9-WRONGOP:d2-A"
      },
      {
        "text": "\\(x = −1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −1\\). That is the \\(x\\)-value of the turning point, where the curve is lowest or highest, not where it meets the line \\(y = 3\\).",
        "misconceptionId": "G9-TURNING:d2-B"
      },
      {
        "text": "\\(x = −3\\) and \\(x = 1\\)",
        "correct": true,
        "feedback": "Correct. The solutions are where the line \\(y = 3\\) meets the curve: \\(x = −3\\) and \\(x = 1\\)."
      },
      {
        "text": "\\(x = −2\\) and \\(x = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x = −2\\) and \\(x = 0\\). Those are where the curve meets the \\(x\\)-axis, where \\(y = 0\\); here the curve must meet the line \\(y = 3\\).",
        "misconceptionId": "G9-INTERCEPT:d2-D"
      }
    ],
    "backward": "Function notation \\(f(x)\\), from Chapter 7 (Ch7).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d2-A",
        "description": "Chose \\(x = 1\\)",
        "rootCause": "Wrong Operation Substituted — Some meeting points are missing: the line \\(y = 3\\) crosses the curve \\(2\\) times.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-TURNING:d2-B",
        "description": "Chose \\(x = −1\\)",
        "rootCause": "Turning Point Misidentified on a Graph — That is the \\(x\\)-value of the turning point, where the curve is lowest or highest, not where it meets the line \\(y = 3\\).",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-INTERCEPT:d2-D",
        "description": "Chose \\(x = −2\\) and \\(x = 0\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Those are where the curve meets the \\(x\\)-axis, where \\(y = 0\\); here the curve must meet the line \\(y = 3\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "The grid is cut by a horizontal boundary, and the unwanted part is shaded. Which inequality is true for every point in the clear part?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 348\" width=\"292\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with x from −4 to 4 and y from −5 to 5; a broken straight line passes through (0, 2) and (1, 2); the side of that line away from (0, 1) is shaded.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −4 to 4 and y from −5 to 5; a broken straight line passes through (0, 2) and (1, 2); the side of that line away from (0, 1) is shaded.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shade\" points=\"258,118 258,34 34,34 34,118\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"270\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,174 267,169 267,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"146\" y1=\"324\" x2=\"146\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"146,16 141,25 151,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"156\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"202\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"230\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"258\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"141\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"141\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"141\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"141\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"141\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"141\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"141\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"141\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"141\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"141\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"141\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(y &gt; 2\\)",
        "correct": false,
        "feedback": "Chose \\(y &gt; 2\\). That describes the shaded side. The shaded part is what is NOT wanted.",
        "misconceptionId": "G9-RATIO:d3-A"
      },
      {
        "text": "\\(y &lt; 2\\)",
        "correct": true,
        "feedback": "Correct. The boundary is the broken line \\(y = 2\\), so the sign is strict. The clear region is below it: \\(y &lt; 2\\)."
      },
      {
        "text": "\\(x &lt; 2\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; 2\\). A horizontal line has equation \\(y = 2\\), so the inequality is about \\(y\\).",
        "misconceptionId": "G9-INEQUALITY:d3-C"
      },
      {
        "text": "\\(y ≤ 2\\)",
        "correct": false,
        "feedback": "Chose \\(y ≤ 2\\). The line style decides the sign: a broken line means \\(&lt;\\) or \\(&gt;\\).",
        "misconceptionId": "G9-SIGN:d3-D"
      }
    ],
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d3-A",
        "description": "Chose \\(y &gt; 2\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — That describes the shaded side.",
        "remediation": "The shaded part is what is NOT wanted."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d3-C",
        "description": "Chose \\(x &lt; 2\\)",
        "rootCause": "Inequality Direction Reversed — A horizontal line has equation \\(y = 2\\), so the inequality is about \\(y\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-SIGN:d3-D",
        "description": "Chose \\(y ≤ 2\\)",
        "rootCause": "Sign Error (Negative Numbers) — The line style decides the sign: a broken line means \\(&lt;\\) or \\(&gt;\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "Work out \\(y\\) for the curve \\(y = x^{3} − 4x\\) at \\(x = −4\\).",
    "options": [
      {
        "text": "\\(−48\\)",
        "correct": true,
        "feedback": "Correct. \\((−4)^{3} = −64\\); \\(−4 × (−4) = 16\\). Adding: \\(y = −48\\)."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It works out \\(x^{3}\\) as \\(3 × x\\). Cubing means \\(x × x × x\\): \\((−4)^{3} = −64\\).",
        "misconceptionId": "G9-ARITH:d4-B"
      },
      {
        "text": "\\(80\\)",
        "correct": false,
        "feedback": "Chose \\(80\\). A negative number cubed stays negative: \\((−4)^{3} = −64\\).",
        "misconceptionId": "G9-SIGN:d4-C"
      },
      {
        "text": "\\(−64\\)",
        "correct": false,
        "feedback": "Chose \\(−64\\). One term of the expression is left out; every term must be worked out and added.",
        "misconceptionId": "G9-PARTIAL:d4-D"
      }
    ],
    "backward": "Calculating with negative numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-ARITH:d4-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Computation Error — It works out \\(x^{3}\\) as \\(3 × x\\).",
        "remediation": "Cubing means \\(x × x × x\\): \\((−4)^{3} = −64\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d4-C",
        "description": "Chose \\(80\\)",
        "rootCause": "Sign Error (Negative Numbers) — A negative number cubed stays negative: \\((−4)^{3} = −64\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-PARTIAL:d4-D",
        "description": "Chose \\(−64\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — One term of the expression is left out; every term must be worked out and added.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "An astronaut on the Moon throws a stone upwards from a cliff top; its height is \\(h = 33 + 7t − t^{2}\\) (in metres) after t seconds. Find the height at \\(t = 1\\).",
    "options": [
      {
        "text": "\\(38\\)",
        "correct": false,
        "feedback": "Chose \\(38\\). It works out the square as \\(2 × 1\\); squaring means \\(1 × 1 = 1\\).",
        "misconceptionId": "G9-ARITH:d5-A"
      },
      {
        "text": "\\(41\\)",
        "correct": false,
        "feedback": "Chose \\(41\\). It squares the minus sign too. The minus in front of t² is not squared: \\(−(1)^{2} = −1\\).",
        "misconceptionId": "G9-SIGN:d5-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). The constant \\(33\\) is left out; every term must be added in.",
        "misconceptionId": "G9-PARTIAL:d5-C"
      },
      {
        "text": "\\(39\\)",
        "correct": true,
        "feedback": "Correct. Square first: \\(1^{2} = 1\\). Then \\(−1 + 7 + 33 = 39\\)."
      }
    ],
    "backward": "Calculating with negative numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-ARITH:d5-A",
        "description": "Chose \\(38\\)",
        "rootCause": "Computation Error — It works out the square as \\(2 × 1\\); squaring means \\(1 × 1 = 1\\).",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G9-SIGN:d5-B",
        "description": "Chose \\(41\\)",
        "rootCause": "Sign Error (Negative Numbers) — It squares the minus sign too.",
        "remediation": "The minus in front of t² is not squared: \\(−(1)^{2} = −1\\)."
      },
      {
        "misconceptionId": "G9-PARTIAL:d5-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — The constant \\(33\\) is left out; every term must be added in.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "Which pair of inequalities fits the unshaded vertical strip? Check which edge is solid and which is broken.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 292\" width=\"292\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from −3 to 5 and y from −4 to 4; a solid straight line passes through (−1, 0) and (−1, 1); a broken straight line passes through (3, 0) and (3, 1); the side of each line away from (1, 3) is shaded, leaving that region clear.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −3 to 5 and y from −4 to 4; a solid straight line passes through (−1, 0) and (−1, 1); a broken straight line passes through (3, 0) and (3, 1); the side of each line away from (1, 3) is shaded, leaving that region clear.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shade\" points=\"34,258 90,258 90,34 34,34\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<polygon class=\"shade\" points=\"202,258 258,258 258,34 202,34\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"146\" x2=\"270\" y2=\"146\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,146 267,141 267,151\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"118\" y1=\"268\" x2=\"118\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"118,16 113,25 123,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"166\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"128\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"62\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"90\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"146\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"174\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"202\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"230\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"258\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"113\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"113\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"113\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"113\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"113\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"113\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"113\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"113\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"origin\" x=\"113\" y=\"161\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"90\" y1=\"258\" x2=\"90\" y2=\"34\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"202\" y1=\"258\" x2=\"202\" y2=\"34\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(−1 ≤ y &lt; 3\\)",
        "correct": false,
        "feedback": "Chose \\(−1 ≤ y &lt; 3\\). The lines are vertical, \\(x = −1\\) and \\(x = 3\\), so the inequalities are about \\(x\\).",
        "misconceptionId": "G9-INEQUALITY:d6-A"
      },
      {
        "text": "\\(−1 ≤ x &lt; 3\\)",
        "correct": true,
        "feedback": "Correct. The strip lies between \\(x = −1\\) (solid) and \\(x = 3\\) (broken): \\(−1 ≤ x &lt; 3\\)."
      },
      {
        "text": "\\(−1 &lt; x ≤ 3\\)",
        "correct": false,
        "feedback": "Chose \\(−1 &lt; x ≤ 3\\). The solid and broken lines are mixed up: solid means \\(≤\\), broken means \\(&lt;\\).",
        "misconceptionId": "G9-INEQUALITY:d6-C"
      },
      {
        "text": "\\(x ≥ −1\\)",
        "correct": false,
        "feedback": "Chose \\(x ≥ −1\\). Only one boundary is used; the strip is between two lines, so both are needed.",
        "misconceptionId": "G9-PARTIAL:d6-D"
      }
    ],
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d6-A",
        "description": "Chose \\(−1 ≤ y &lt; 3\\)",
        "rootCause": "Inequality Direction Reversed — The lines are vertical, \\(x = −1\\) and \\(x = 3\\), so the inequalities are about \\(x\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d6-C",
        "description": "Chose \\(−1 &lt; x ≤ 3\\)",
        "rootCause": "Inequality Direction Reversed — The solid and broken lines are mixed up: solid means \\(≤\\), broken means \\(&lt;\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-PARTIAL:d6-D",
        "description": "Chose \\(x ≥ −1\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Only one boundary is used; the strip is between two lines, so both are needed.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "A \\(12\\) km trip on foot at s km per hour takes \\(t = 12\\)/s hours. How long does it take at \\(s = 2\\)?",
    "options": [
      {
        "text": "\\(6\\) hours",
        "correct": true,
        "feedback": "Correct. \\(12 ÷ 2 = 6\\)."
      },
      {
        "text": "\\(14\\) hours",
        "correct": false,
        "feedback": "Chose \\(14\\) hours. It adds the numbers instead of dividing \\(12\\) by \\(2\\).",
        "misconceptionId": "G9-OPSWAP:d7-B"
      },
      {
        "text": "\\(24\\) hours",
        "correct": false,
        "feedback": "Chose \\(24\\) hours. It multiplies \\(12\\) by \\(2\\). The rule divides: \\(12 ÷ 2\\).",
        "misconceptionId": "G9-WRONGOP:d7-C"
      },
      {
        "text": "\\(10\\) hours",
        "correct": false,
        "feedback": "Chose \\(10\\) hours. It takes s away from \\(12\\) instead of dividing.",
        "misconceptionId": "G9-OPSWAP:d7-D"
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d7-B",
        "description": "Chose \\(14\\) hours",
        "rootCause": "Wrong Operation Substituted — It adds the numbers instead of dividing \\(12\\) by \\(2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:d7-C",
        "description": "Chose \\(24\\) hours",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(12\\) by \\(2\\).",
        "remediation": "The rule divides: \\(12 ÷ 2\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:d7-D",
        "description": "Chose \\(10\\) hours",
        "rootCause": "Wrong Operation Substituted — It takes s away from \\(12\\) instead of dividing.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "Which of these points satisfies both \\(x ≥ 4\\) and \\(y &lt; 3\\)?",
    "options": [
      {
        "text": "(\\(5\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. (\\(5\\), \\(2\\)) satisfies every condition: \\(x ≥ 4\\) is true, \\(y &lt; 3\\) is true."
      },
      {
        "text": "(\\(2\\), \\(11\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(11\\)). It works only with \\(x\\) and \\(y\\) swapped; the first coordinate is \\(x\\).",
        "misconceptionId": "G9-SWAP:d8-B"
      },
      {
        "text": "(\\(5\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(3\\)). It lies exactly on a boundary whose inequality is strict (\\(&lt;\\) or \\(&gt;\\)), so it is not included.",
        "misconceptionId": "G9-INEQUALITY:d8-C"
      },
      {
        "text": "(\\(4\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(3\\)). It satisfies one condition but not the other; it must satisfy both.",
        "misconceptionId": "G9-PARTIAL:d8-D"
      }
    ],
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SWAP:d8-B",
        "description": "Chose (\\(2\\), \\(11\\))",
        "rootCause": "Values Swapped (Order Confused) — It works only with \\(x\\) and \\(y\\) swapped; the first coordinate is \\(x\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d8-C",
        "description": "Chose (\\(5\\), \\(3\\))",
        "rootCause": "Inequality Direction Reversed — It lies exactly on a boundary whose inequality is strict (\\(&lt;\\) or \\(&gt;\\)), so it is not included.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-PARTIAL:d8-D",
        "description": "Chose (\\(4\\), \\(3\\))",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It satisfies one condition but not the other; it must satisfy both.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "Write down the two roots of the quadratic graphed in the diagram (its \\(x\\)-intercepts).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 684\" width=\"348\" height=\"684\" role=\"img\" aria-label=\"A coordinate grid with x from −3 to 7 and y from −12 to 10; the curve of the quadratic is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −3 to 7 and y from −12 to 10; the curve of the quadratic is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"650\" x2=\"314\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"622\" x2=\"314\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"594\" x2=\"314\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"566\" x2=\"314\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"314\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"314\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"314\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"314\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"314\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"314\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"326\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,314 323,309 323,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"118\" y1=\"660\" x2=\"118\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"118,16 113,25 123,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"128\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"286\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"314\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"113\" y=\"654\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−12</text>\n<text class=\"yt\" x=\"113\" y=\"626\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−11</text>\n<text class=\"yt\" x=\"113\" y=\"598\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−10</text>\n<text class=\"yt\" x=\"113\" y=\"570\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"113\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"113\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"113\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"113\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"113\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"113\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"113\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"113\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"113\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"113\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"113\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"113\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"113\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"113\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"113\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"113\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"113\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"113\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"113\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"45.69,650.00 45.90,648.06 46.60,641.67 47.30,635.32 48.00,629.00 48.70,622.72 49.40,616.47 50.10,610.26 50.80,604.08 51.50,597.94 52.20,591.83 52.90,585.76 53.60,579.72 54.30,573.72 55.00,567.75 55.70,561.82 56.40,555.92 57.10,550.06 57.80,544.23 58.50,538.44 59.20,532.68 59.90,526.96 60.60,521.27 61.30,515.62 62.00,510.00 62.70,504.42 63.40,498.87 64.10,493.36 64.80,487.88 65.50,482.44 66.20,477.03 66.90,471.66 67.60,466.32 68.30,461.02 69.00,455.75 69.70,450.52 70.40,445.32 71.10,440.16 71.80,435.03 72.50,429.94 73.20,424.88 73.90,419.86 74.60,414.87 75.30,409.92 76.00,405.00 76.70,400.12 77.40,395.27 78.10,390.46 78.80,385.68 79.50,380.94 80.20,376.23 80.90,371.56 81.60,366.92 82.30,362.32 83.00,357.75 83.70,353.22 84.40,348.72 85.10,344.26 85.80,339.83 86.50,335.44 87.20,331.08 87.90,326.76 88.60,322.47 89.30,318.22 90.00,314.00 90.70,309.82 91.40,305.67 92.10,301.56 92.80,297.48 93.50,293.44 94.20,289.43 94.90,285.46 95.60,281.52 96.30,277.62 97.00,273.75 97.70,269.92 98.40,266.12 99.10,262.36 99.80,258.63 100.50,254.94 101.20,251.28 101.90,247.66 102.60,244.07 103.30,240.52 104.00,237.00 104.70,233.52 105.40,230.07 106.10,226.66 106.80,223.28 107.50,219.94 108.20,216.63 108.90,213.36 109.60,210.12 110.30,206.92 111.00,203.75 111.70,200.62 112.40,197.52 113.10,194.46 113.80,191.43 114.50,188.44 115.20,185.48 115.90,182.56 116.60,179.67 117.30,176.82 118.00,174.00 118.70,171.22 119.40,168.47 120.10,165.76 120.80,163.08 121.50,160.44 122.20,157.83 122.90,155.26 123.60,152.72 124.30,150.22 125.00,147.75 125.70,145.32 126.40,142.92 127.10,140.56 127.80,138.23 128.50,135.94 129.20,133.68 129.90,131.46 130.60,129.27 131.30,127.12 132.00,125.00 132.70,122.92 133.40,120.87 134.10,118.86 134.80,116.88 135.50,114.94 136.20,113.03 136.90,111.16 137.60,109.32 138.30,107.52 139.00,105.75 139.70,104.02 140.40,102.32 141.10,100.66 141.80,99.03 142.50,97.44 143.20,95.88 143.90,94.36 144.60,92.87 145.30,91.42 146.00,90.00 146.70,88.62 147.40,87.27 148.10,85.96 148.80,84.68 149.50,83.44 150.20,82.23 150.90,81.06 151.60,79.92 152.30,78.82 153.00,77.75 153.70,76.72 154.40,75.72 155.10,74.76 155.80,73.83 156.50,72.94 157.20,72.08 157.90,71.26 158.60,70.47 159.30,69.72 160.00,69.00 160.70,68.32 161.40,67.67 162.10,67.06 162.80,66.48 163.50,65.94 164.20,65.43 164.90,64.96 165.60,64.52 166.30,64.12 167.00,63.75 167.70,63.42 168.40,63.12 169.10,62.86 169.80,62.63 170.50,62.44 171.20,62.28 171.90,62.16 172.60,62.07 173.30,62.02 174.00,62.00 174.70,62.02 175.40,62.07 176.10,62.16 176.80,62.28 177.50,62.44 178.20,62.63 178.90,62.86 179.60,63.12 180.30,63.42 181.00,63.75 181.70,64.12 182.40,64.52 183.10,64.96 183.80,65.43 184.50,65.94 185.20,66.48 185.90,67.06 186.60,67.67 187.30,68.32 188.00,69.00 188.70,69.72 189.40,70.47 190.10,71.26 190.80,72.08 191.50,72.94 192.20,73.83 192.90,74.76 193.60,75.72 194.30,76.72 195.00,77.75 195.70,78.82 196.40,79.92 197.10,81.06 197.80,82.23 198.50,83.44 199.20,84.68 199.90,85.96 200.60,87.27 201.30,88.62 202.00,90.00 202.70,91.42 203.40,92.87 204.10,94.36 204.80,95.88 205.50,97.44 206.20,99.03 206.90,100.66 207.60,102.32 208.30,104.02 209.00,105.75 209.70,107.52 210.40,109.32 211.10,111.16 211.80,113.03 212.50,114.94 213.20,116.88 213.90,118.86 214.60,120.87 215.30,122.92 216.00,125.00 216.70,127.12 217.40,129.27 218.10,131.46 218.80,133.68 219.50,135.94 220.20,138.23 220.90,140.56 221.60,142.92 222.30,145.32 223.00,147.75 223.70,150.22 224.40,152.72 225.10,155.26 225.80,157.83 226.50,160.44 227.20,163.08 227.90,165.76 228.60,168.47 229.30,171.22 230.00,174.00 230.70,176.82 231.40,179.67 232.10,182.56 232.80,185.48 233.50,188.44 234.20,191.43 234.90,194.46 235.60,197.52 236.30,200.62 237.00,203.75 237.70,206.92 238.40,210.12 239.10,213.36 239.80,216.63 240.50,219.94 241.20,223.28 241.90,226.66 242.60,230.07 243.30,233.52 244.00,237.00 244.70,240.52 245.40,244.07 246.10,247.66 246.80,251.28 247.50,254.94 248.20,258.63 248.90,262.36 249.60,266.12 250.30,269.92 251.00,273.75 251.70,277.62 252.40,281.52 253.10,285.46 253.80,289.43 254.50,293.44 255.20,297.48 255.90,301.56 256.60,305.67 257.30,309.82 258.00,314.00 258.70,318.22 259.40,322.47 260.10,326.76 260.80,331.08 261.50,335.44 262.20,339.83 262.90,344.26 263.60,348.72 264.30,353.22 265.00,357.75 265.70,362.32 266.40,366.92 267.10,371.56 267.80,376.23 268.50,380.94 269.20,385.68 269.90,390.46 270.60,395.27 271.30,400.12 272.00,405.00 272.70,409.92 273.40,414.87 274.10,419.86 274.80,424.88 275.50,429.94 276.20,435.03 276.90,440.16 277.60,445.32 278.30,450.52 279.00,455.75 279.70,461.02 280.40,466.32 281.10,471.66 281.80,477.03 282.50,482.44 283.20,487.88 283.90,493.36 284.60,498.87 285.30,504.42 286.00,510.00 286.70,515.62 287.40,521.27 288.10,526.96 288.80,532.68 289.50,538.44 290.20,544.23 290.90,550.06 291.60,555.92 292.30,561.82 293.00,567.75 293.70,573.72 294.40,579.72 295.10,585.76 295.80,591.83 296.50,597.94 297.20,604.08 297.90,610.26 298.60,616.47 299.30,622.72 300.00,629.00 300.70,635.32 301.40,641.67 302.10,648.06 302.31,650.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 2\\) and \\(x = 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2\\) and \\(x = 5\\). One value is the \\(x\\)-coordinate of the turning point; the curve does not cross the \\(x\\)-axis there.",
        "misconceptionId": "G9-TURNING:d9-A"
      },
      {
        "text": "\\(x = −1\\) and \\(x = 5\\)",
        "correct": true,
        "feedback": "Correct. The roots are where \\(y = 0\\), where the curve crosses the \\(x\\)-axis: \\(x = −1\\) and \\(x = 5\\)."
      },
      {
        "text": "\\(x = −1\\) and \\(x = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −1\\) and \\(x = 1\\). It assumes the curve crosses the \\(x\\)-axis equally far either side of the \\(y\\)-axis; read each crossing from the grid.",
        "misconceptionId": "G9-BOUNDS:d9-C"
      },
      {
        "text": "\\(x = −1\\) and \\(x = 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = −1\\) and \\(x = 6\\). One value is read one grid line away. Count the squares from the origin along the \\(x\\)-axis.",
        "misconceptionId": "G9-COUNT:d9-D"
      }
    ],
    "backward": "Reading the output of a function for a given input, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TURNING:d9-A",
        "description": "Chose \\(x = 2\\) and \\(x = 5\\)",
        "rootCause": "Turning Point Misidentified on a Graph — One value is the \\(x\\)-coordinate of the turning point; the curve does not cross the \\(x\\)-axis there.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-BOUNDS:d9-C",
        "description": "Chose \\(x = −1\\) and \\(x = 1\\)",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It assumes the curve crosses the \\(x\\)-axis equally far either side of the \\(y\\)-axis; read each crossing from the grid.",
        "remediation": "Bounds are half the rounding unit either side; for a maximum or minimum, pick the bound of each value that pushes the answer that way."
      },
      {
        "misconceptionId": "G9-COUNT:d9-D",
        "description": "Chose \\(x = −1\\) and \\(x = 6\\)",
        "rootCause": "Counting Off-By-One — One value is read one grid line away.",
        "remediation": "Count the squares from the origin along the \\(x\\)-axis."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "For the ∩-shaped \\(y = f(x)\\) in the diagram, how many times does the line \\(y = 5\\) meet the curve?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 572\" width=\"292\" height=\"572\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 2 and y from −12 to 6; the curve y = f(x) is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 2 and y from −12 to 6; the curve y = f(x) is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"258\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"258\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"258\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"258\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"258\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"258\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"270\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,202 267,197 267,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"548\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−12</text>\n<text class=\"yt\" x=\"197\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−11</text>\n<text class=\"yt\" x=\"197\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−10</text>\n<text class=\"yt\" x=\"197\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"197\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"197\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"197\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"37.56,538.00 38.20,533.03 38.90,527.66 39.60,522.32 40.30,517.02 41.00,511.75 41.70,506.52 42.40,501.32 43.10,496.16 43.80,491.03 44.50,485.94 45.20,480.88 45.90,475.86 46.60,470.87 47.30,465.92 48.00,461.00 48.70,456.12 49.40,451.27 50.10,446.46 50.80,441.68 51.50,436.94 52.20,432.23 52.90,427.56 53.60,422.92 54.30,418.32 55.00,413.75 55.70,409.22 56.40,404.72 57.10,400.26 57.80,395.83 58.50,391.44 59.20,387.08 59.90,382.76 60.60,378.47 61.30,374.22 62.00,370.00 62.70,365.82 63.40,361.67 64.10,357.56 64.80,353.48 65.50,349.44 66.20,345.43 66.90,341.46 67.60,337.52 68.30,333.62 69.00,329.75 69.70,325.92 70.40,322.12 71.10,318.36 71.80,314.63 72.50,310.94 73.20,307.28 73.90,303.66 74.60,300.07 75.30,296.52 76.00,293.00 76.70,289.52 77.40,286.07 78.10,282.66 78.80,279.28 79.50,275.94 80.20,272.63 80.90,269.36 81.60,266.12 82.30,262.92 83.00,259.75 83.70,256.62 84.40,253.52 85.10,250.46 85.80,247.43 86.50,244.44 87.20,241.48 87.90,238.56 88.60,235.67 89.30,232.82 90.00,230.00 90.70,227.22 91.40,224.47 92.10,221.76 92.80,219.08 93.50,216.44 94.20,213.83 94.90,211.26 95.60,208.72 96.30,206.22 97.00,203.75 97.70,201.32 98.40,198.92 99.10,196.56 99.80,194.23 100.50,191.94 101.20,189.68 101.90,187.46 102.60,185.27 103.30,183.12 104.00,181.00 104.70,178.92 105.40,176.87 106.10,174.86 106.80,172.88 107.50,170.94 108.20,169.03 108.90,167.16 109.60,165.32 110.30,163.52 111.00,161.75 111.70,160.02 112.40,158.32 113.10,156.66 113.80,155.03 114.50,153.44 115.20,151.88 115.90,150.36 116.60,148.87 117.30,147.42 118.00,146.00 118.70,144.62 119.40,143.27 120.10,141.96 120.80,140.68 121.50,139.44 122.20,138.23 122.90,137.06 123.60,135.92 124.30,134.82 125.00,133.75 125.70,132.72 126.40,131.72 127.10,130.76 127.80,129.83 128.50,128.94 129.20,128.08 129.90,127.26 130.60,126.47 131.30,125.72 132.00,125.00 132.70,124.32 133.40,123.67 134.10,123.06 134.80,122.48 135.50,121.94 136.20,121.43 136.90,120.96 137.60,120.52 138.30,120.12 139.00,119.75 139.70,119.42 140.40,119.12 141.10,118.86 141.80,118.63 142.50,118.44 143.20,118.28 143.90,118.16 144.60,118.07 145.30,118.02 146.00,118.00 146.70,118.02 147.40,118.07 148.10,118.16 148.80,118.28 149.50,118.44 150.20,118.63 150.90,118.86 151.60,119.12 152.30,119.42 153.00,119.75 153.70,120.12 154.40,120.52 155.10,120.96 155.80,121.43 156.50,121.94 157.20,122.48 157.90,123.06 158.60,123.67 159.30,124.32 160.00,125.00 160.70,125.72 161.40,126.47 162.10,127.26 162.80,128.08 163.50,128.94 164.20,129.83 164.90,130.76 165.60,131.72 166.30,132.72 167.00,133.75 167.70,134.82 168.40,135.92 169.10,137.06 169.80,138.23 170.50,139.44 171.20,140.68 171.90,141.96 172.60,143.27 173.30,144.62 174.00,146.00 174.70,147.42 175.40,148.87 176.10,150.36 176.80,151.88 177.50,153.44 178.20,155.03 178.90,156.66 179.60,158.32 180.30,160.02 181.00,161.75 181.70,163.52 182.40,165.32 183.10,167.16 183.80,169.03 184.50,170.94 185.20,172.88 185.90,174.86 186.60,176.87 187.30,178.92 188.00,181.00 188.70,183.12 189.40,185.27 190.10,187.46 190.80,189.68 191.50,191.94 192.20,194.23 192.90,196.56 193.60,198.92 194.30,201.32 195.00,203.75 195.70,206.22 196.40,208.72 197.10,211.26 197.80,213.83 198.50,216.44 199.20,219.08 199.90,221.76 200.60,224.47 201.30,227.22 202.00,230.00 202.70,232.82 203.40,235.67 204.10,238.56 204.80,241.48 205.50,244.44 206.20,247.43 206.90,250.46 207.60,253.52 208.30,256.62 209.00,259.75 209.70,262.92 210.40,266.12 211.10,269.36 211.80,272.63 212.50,275.94 213.20,279.28 213.90,282.66 214.60,286.07 215.30,289.52 216.00,293.00 216.70,296.52 217.40,300.07 218.10,303.66 218.80,307.28 219.50,310.94 220.20,314.63 220.90,318.36 221.60,322.12 222.30,325.92 223.00,329.75 223.70,333.62 224.40,337.52 225.10,341.46 225.80,345.43 226.50,349.44 227.20,353.48 227.90,357.56 228.60,361.67 229.30,365.82 230.00,370.00 230.70,374.22 231.40,378.47 232.10,382.76 232.80,387.08 233.50,391.44 234.20,395.83 234.90,400.26 235.60,404.72 236.30,409.22 237.00,413.75 237.70,418.32 238.40,422.92 239.10,427.56 239.80,432.23 240.50,436.94 241.20,441.68 241.90,446.46 242.60,451.27 243.30,456.12 244.00,461.00 244.70,465.92 245.40,470.87 246.10,475.86 246.80,480.88 247.50,485.94 248.20,491.03 248.90,496.16 249.60,501.32 250.30,506.52 251.00,511.75 251.70,517.02 252.40,522.32 253.10,527.66 253.80,533.03 254.44,538.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). That counts where the curve meets the \\(x\\)-axis (where \\(y = 0\\)); count where it meets the horizontal line \\(y = 5\\).",
        "misconceptionId": "G9-INTERCEPT:d10-A"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). One too many: the line \\(y = 5\\) does not meet the curve at all.",
        "misconceptionId": "G9-COUNT:d10-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). A ∪ or ∩ curve meets a horizontal line at most twice.",
        "misconceptionId": "G9-GRAPHSOLVE:d10-C"
      },
      {
        "text": "\\(0\\)",
        "correct": true,
        "feedback": "Correct. The horizontal line \\(y = 5\\) meets the curve \\(0\\) times, so there are \\(0\\) solutions."
      }
    ],
    "backward": "What a solution of an equation is, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:d10-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That counts where the curve meets the \\(x\\)-axis (where \\(y = 0\\)); count where it meets the horizontal line \\(y = 5\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-COUNT:d10-B",
        "description": "Chose \\(1\\)",
        "rootCause": "Counting Off-By-One — One too many: the line \\(y = 5\\) does not meet the curve at all.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-GRAPHSOLVE:d10-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Missing Solution When Reading a Graph — A ∪ or ∩ curve meets a horizontal line at most twice.",
        "remediation": "Follow the line all the way across the grid and list every crossing; give the x-values of the meeting points."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "Only the middle part of \\(y = 5 − x^{3}\\) is drawn in the diagram. How do its ends behave?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 236 320\" width=\"236\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with x from −3 to 3 and y from −1 to 8; the curve y = 5 − x³ is drawn for x from −1 to 1.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −3 to 3 and y from −1 to 8; the curve y = 5 − x³ is drawn for x from −1 to 1.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"202\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"202\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"202\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"202\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"214\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,258 211,253 211,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"118\" y1=\"296\" x2=\"118\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"118,16 113,25 123,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"128\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"113\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"113\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"113\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"113\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"113\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"113\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"113\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"113\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"113\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"113\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"90.00,90.00 90.70,92.05 91.40,93.99 92.10,95.84 92.80,97.59 93.50,99.24 94.20,100.80 94.90,102.28 95.60,103.66 96.30,104.97 97.00,106.19 97.70,107.33 98.40,108.40 99.10,109.39 99.80,110.31 100.50,111.16 101.20,111.95 101.90,112.68 102.60,113.34 103.30,113.95 104.00,114.50 104.70,115.00 105.40,115.45 106.10,115.85 106.80,116.21 107.50,116.52 108.20,116.80 108.90,117.04 109.60,117.24 110.30,117.42 111.00,117.56 111.70,117.68 112.40,117.78 113.10,117.85 113.80,117.91 114.50,117.95 115.20,117.97 115.90,117.99 116.60,118.00 117.30,118.00 118.00,118.00 118.70,118.00 119.40,118.00 120.10,118.01 120.80,118.03 121.50,118.05 122.20,118.09 122.90,118.15 123.60,118.22 124.30,118.32 125.00,118.44 125.70,118.58 126.40,118.76 127.10,118.96 127.80,119.20 128.50,119.48 129.20,119.79 129.90,120.15 130.60,120.55 131.30,121.00 132.00,121.50 132.70,122.05 133.40,122.66 134.10,123.32 134.80,124.05 135.50,124.84 136.20,125.69 136.90,126.61 137.60,127.60 138.30,128.67 139.00,129.81 139.70,131.03 140.40,132.34 141.10,133.72 141.80,135.20 142.50,136.76 143.20,138.41 143.90,140.16 144.60,142.01 145.30,143.95 146.00,146.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "up on the left, down on the right",
        "correct": true,
        "feedback": "Correct. For large \\(x\\) the \\(x^{3}\\) term wins. It is negative, so the graph goes up on the left, down on the right."
      },
      {
        "text": "down on the left, up on the right",
        "correct": false,
        "feedback": "Chose down on the left, up on the right. That is the shape when the \\(x^{3}\\) term is positive; here it is negative.",
        "misconceptionId": "G9-SIGN:d11-B"
      },
      {
        "text": "up at both ends",
        "correct": false,
        "feedback": "Chose up at both ends. Both ends up is a ∪ quadratic. For a cubic, \\(x^{3}\\) is negative for large negative \\(x\\), so the two ends go opposite ways.",
        "misconceptionId": "G9-QUADRATIC:d11-C"
      },
      {
        "text": "down at both ends",
        "correct": false,
        "feedback": "Chose down at both ends. Both ends down is a ∩ quadratic; a cubic's ends go opposite ways.",
        "misconceptionId": "G9-QUADRATIC:d11-D"
      }
    ],
    "backward": "Squares, cubes and powers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d11-B",
        "description": "Chose down on the left, up on the right",
        "rootCause": "Sign Error (Negative Numbers) — That is the shape when the \\(x^{3}\\) term is positive; here it is negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-QUADRATIC:d11-C",
        "description": "Chose up at both ends",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — Both ends up is a ∪ quadratic.",
        "remediation": "For a cubic, \\(x^{3}\\) is negative for large negative \\(x\\), so the two ends go opposite ways."
      },
      {
        "misconceptionId": "G9-QUADRATIC:d11-D",
        "description": "Chose down at both ends",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — Both ends down is a ∩ quadratic; a cubic's ends go opposite ways.",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "Read the gradient and the \\(y\\)-intercept of the sloping line in the diagram, then give the inequality for the side left clear.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 404\" width=\"404\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −6 to 6; a broken straight line passes through (0, 1) and (1, 3); the side of that line away from (0, 2) is shaded.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −6 to 6; a broken straight line passes through (0, 1) and (1, 3); the side of that line away from (0, 2) is shaded.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shade\" points=\"104,370 370,370 370,34 272,34\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"382\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,202 379,197 379,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"380\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"197\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"104\" y1=\"370\" x2=\"272\" y2=\"34\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(y &gt; 2x + 1\\)",
        "correct": true,
        "feedback": "Correct. The line crosses the \\(y\\)-axis at \\(1\\) with gradient \\(2\\), so it is \\(y = 2x + 1\\); it is broken, and the clear side is above: \\(y &gt; 2x + 1\\)."
      },
      {
        "text": "\\(y &gt; 2x − 1\\)",
        "correct": false,
        "feedback": "Chose \\(y &gt; 2x − 1\\). The intercept has the wrong sign: the line crosses the \\(y\\)-axis at \\(1\\).",
        "misconceptionId": "G9-SIGN:d12-B"
      },
      {
        "text": "\\(y &gt; \\frac{x}{2} + 1\\)",
        "correct": false,
        "feedback": "Chose \\(y &gt; \\frac{x}{2} + 1\\). The gradient is misread: count the rise for one step across (rise ÷ run), with a minus if the line falls.",
        "misconceptionId": "G9-SIGN:d12-C"
      },
      {
        "text": "\\(y ≥ 2x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(y ≥ 2x + 1\\). A broken line means \\(&lt;\\) or \\(&gt;\\).",
        "misconceptionId": "G9-INEQUALITY:d12-D"
      }
    ],
    "backward": "The gradient and equation of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d12-B",
        "description": "Chose \\(y &gt; 2x − 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — The intercept has the wrong sign: the line crosses the \\(y\\)-axis at \\(1\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:d12-C",
        "description": "Chose \\(y &gt; \\frac{x}{2} + 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — The gradient is misread: count the rise for one step across (rise ÷ run), with a minus if the line falls.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d12-D",
        "description": "Chose \\(y ≥ 2x + 1\\)",
        "rootCause": "Inequality Direction Reversed — A broken line means \\(&lt;\\) or \\(&gt;\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "Drone A's height follows the curve and drone B's height the straight line in the diagram. Read the times when the two drones are at the same height.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 264 820\" width=\"264\" height=\"820\" role=\"img\" aria-label=\"A drone height graph drawn on a coordinate grid with t from −1 to 6 and y from −2 to 24; the curve of drone A's height is drawn for t from 0 to 6; a straight line labelled drone B passes through (0, 3) and (1, 5).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A drone height graph drawn on a coordinate grid with t from −1 to 6 and y from −2 to 24; the curve of drone A's height is drawn for t from 0 to 6; a straight line labelled drone B passes through (0, 3) and (1, 5).</title>\n<text class=\"caption\" x=\"132.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">drone height graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"786\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"786\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"786\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"786\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"786\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"786\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"786\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"786\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"786\" x2=\"230\" y2=\"786\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"758\" x2=\"230\" y2=\"758\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"730\" x2=\"230\" y2=\"730\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"702\" x2=\"230\" y2=\"702\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"674\" x2=\"230\" y2=\"674\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"646\" x2=\"230\" y2=\"646\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"618\" x2=\"230\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"590\" x2=\"230\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"562\" x2=\"230\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"230\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"230\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"230\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"230\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"230\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"230\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"230\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"230\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"230\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"230\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"230\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"230\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"230\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"230\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"230\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"230\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"230\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"230\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"730\" x2=\"242\" y2=\"730\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"248,730 239,725 239,735\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"796\" x2=\"62\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,40 57,49 67,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"246\" y=\"750\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t</text>\n<text class=\"axis-name\" x=\"72\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"745\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"745\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"745\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"745\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"745\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"745\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"230\" y=\"745\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"790\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"57\" y=\"762\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"706\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"678\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"650\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"622\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"594\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"566\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"538\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"57\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"57\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"57\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"57\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"57\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13</text>\n<text class=\"yt\" x=\"57\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"57\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"57\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"57\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">17</text>\n<text class=\"yt\" x=\"57\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"57\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">19</text>\n<text class=\"yt\" x=\"57\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"57\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">21</text>\n<text class=\"yt\" x=\"57\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"57\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">23</text>\n<text class=\"yt\" x=\"57\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"origin\" x=\"57\" y=\"745\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"62.00,310.00 62.70,313.48 63.40,316.93 64.10,320.34 64.80,323.72 65.50,327.06 66.20,330.37 66.90,333.64 67.60,336.88 68.30,340.08 69.00,343.25 69.70,346.38 70.40,349.48 71.10,352.54 71.80,355.57 72.50,358.56 73.20,361.52 73.90,364.44 74.60,367.33 75.30,370.18 76.00,373.00 76.70,375.78 77.40,378.53 78.10,381.24 78.80,383.92 79.50,386.56 80.20,389.17 80.90,391.74 81.60,394.28 82.30,396.78 83.00,399.25 83.70,401.68 84.40,404.08 85.10,406.44 85.80,408.77 86.50,411.06 87.20,413.32 87.90,415.54 88.60,417.73 89.30,419.88 90.00,422.00 90.70,424.08 91.40,426.13 92.10,428.14 92.80,430.12 93.50,432.06 94.20,433.97 94.90,435.84 95.60,437.68 96.30,439.48 97.00,441.25 97.70,442.98 98.40,444.68 99.10,446.34 99.80,447.97 100.50,449.56 101.20,451.12 101.90,452.64 102.60,454.13 103.30,455.58 104.00,457.00 104.70,458.38 105.40,459.73 106.10,461.04 106.80,462.32 107.50,463.56 108.20,464.77 108.90,465.94 109.60,467.08 110.30,468.18 111.00,469.25 111.70,470.28 112.40,471.28 113.10,472.24 113.80,473.17 114.50,474.06 115.20,474.92 115.90,475.74 116.60,476.53 117.30,477.28 118.00,478.00 118.70,478.68 119.40,479.33 120.10,479.94 120.80,480.52 121.50,481.06 122.20,481.57 122.90,482.04 123.60,482.48 124.30,482.88 125.00,483.25 125.70,483.58 126.40,483.88 127.10,484.14 127.80,484.37 128.50,484.56 129.20,484.72 129.90,484.84 130.60,484.93 131.30,484.98 132.00,485.00 132.70,484.98 133.40,484.93 134.10,484.84 134.80,484.72 135.50,484.56 136.20,484.37 136.90,484.14 137.60,483.88 138.30,483.58 139.00,483.25 139.70,482.88 140.40,482.48 141.10,482.04 141.80,481.57 142.50,481.06 143.20,480.52 143.90,479.94 144.60,479.33 145.30,478.68 146.00,478.00 146.70,477.28 147.40,476.53 148.10,475.74 148.80,474.92 149.50,474.06 150.20,473.17 150.90,472.24 151.60,471.28 152.30,470.28 153.00,469.25 153.70,468.18 154.40,467.08 155.10,465.94 155.80,464.77 156.50,463.56 157.20,462.32 157.90,461.04 158.60,459.73 159.30,458.38 160.00,457.00 160.70,455.58 161.40,454.13 162.10,452.64 162.80,451.12 163.50,449.56 164.20,447.97 164.90,446.34 165.60,444.68 166.30,442.98 167.00,441.25 167.70,439.48 168.40,437.68 169.10,435.84 169.80,433.97 170.50,432.06 171.20,430.12 171.90,428.14 172.60,426.13 173.30,424.08 174.00,422.00 174.70,419.88 175.40,417.73 176.10,415.54 176.80,413.32 177.50,411.06 178.20,408.77 178.90,406.44 179.60,404.08 180.30,401.68 181.00,399.25 181.70,396.78 182.40,394.28 183.10,391.74 183.80,389.17 184.50,386.56 185.20,383.92 185.90,381.24 186.60,378.53 187.30,375.78 188.00,373.00 188.70,370.18 189.40,367.33 190.10,364.44 190.80,361.52 191.50,358.56 192.20,355.57 192.90,352.54 193.60,349.48 194.30,346.38 195.00,343.25 195.70,340.08 196.40,336.88 197.10,333.64 197.80,330.37 198.50,327.06 199.20,323.72 199.90,320.34 200.60,316.93 201.30,313.48 202.00,310.00 202.70,306.48 203.40,302.93 204.10,299.34 204.80,295.72 205.50,292.06 206.20,288.37 206.90,284.64 207.60,280.88 208.30,277.08 209.00,273.25 209.70,269.38 210.40,265.48 211.10,261.54 211.80,257.57 212.50,253.56 213.20,249.52 213.90,245.44 214.60,241.33 215.30,237.18 216.00,233.00 216.70,228.78 217.40,224.53 218.10,220.24 218.80,215.92 219.50,211.56 220.20,207.17 220.90,202.74 221.60,198.28 222.30,193.78 223.00,189.25 223.70,184.68 224.40,180.08 225.10,175.44 225.80,170.77 226.50,166.06 227.20,161.32 227.90,156.54 228.60,151.73 229.30,146.88 230.00,142.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"34\" y1=\"702\" x2=\"230\" y2=\"310\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<text class=\"line-label\" x=\"67.6\" y=\"684.8\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#006eb8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">drone B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(t = 4\\)",
        "correct": false,
        "feedback": "Chose \\(t = 4\\). The line meets the curve twice; give both t-values.",
        "misconceptionId": "G9-GRAPHSOLVE:d13-A"
      },
      {
        "text": "\\(t = 3\\) and \\(t = 4\\)",
        "correct": true,
        "feedback": "Correct. The line meets the curve at two grid points: \\(t = 3\\) and \\(t = 4\\)."
      },
      {
        "text": "\\(t = 9\\) and \\(t = 11\\)",
        "correct": false,
        "feedback": "Chose \\(t = 9\\) and \\(t = 11\\). Those are the heights (\\(y\\)-values) of the meeting points; the question asks for their t-values.",
        "misconceptionId": "G9-WRONGQ:d13-C"
      },
      {
        "text": "\\(t = \\frac{5}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(t = \\frac{5}{2}\\). That is the t-value of the curve's turning point, not where the line crosses the curve.",
        "misconceptionId": "G9-INTERCEPT:d13-D"
      }
    ],
    "backward": "Drawing and reading straight-line graphs, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHSOLVE:d13-A",
        "description": "Chose \\(t = 4\\)",
        "rootCause": "Missing Solution When Reading a Graph — The line meets the curve twice; give both t-values.",
        "remediation": "Follow the line all the way across the grid and list every crossing; give the x-values of the meeting points."
      },
      {
        "misconceptionId": "G9-WRONGQ:d13-C",
        "description": "Chose \\(t = 9\\) and \\(t = 11\\)",
        "rootCause": "Wrong Value Reported — Those are the heights (\\(y\\)-values) of the meeting points; the question asks for their t-values.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-INTERCEPT:d13-D",
        "description": "Chose \\(t = \\frac{5}{2}\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is the t-value of the curve's turning point, not where the line crosses the curve.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "Write down the three \\(x\\)-values where \\(y = (x + 5)(x + 1)(x − 3)\\) meets the \\(x\\)-axis.",
    "options": [
      {
        "text": "\\(x = −1\\), \\(x = 3\\) and \\(x = 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = −1\\), \\(x = 3\\) and \\(x = 5\\). One root has the wrong sign; set each bracket equal to \\(0\\) in turn.",
        "misconceptionId": "G9-SIGN:d14-A"
      },
      {
        "text": "\\(x = −3\\), \\(x = 1\\) and \\(x = 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = −3\\), \\(x = 1\\) and \\(x = 5\\). Each root has the opposite sign of the number in its bracket: \\((x + 1) = 0\\) gives \\(x = −1\\), not \\(1\\).",
        "misconceptionId": "G9-SIGN:d14-B"
      },
      {
        "text": "\\(x = −5\\), \\(x = −1\\) and \\(x = 3\\)",
        "correct": true,
        "feedback": "Correct. Each factor can be \\(0\\), so \\(x = −5\\), \\(x = −1\\) and \\(x = 3\\)."
      },
      {
        "text": "\\(x = −15\\), \\(x = −5\\) and \\(x = −1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −15\\), \\(x = −5\\) and \\(x = −1\\). One value is the \\(y\\)-intercept, \\(−15\\); the roots come from the brackets.",
        "misconceptionId": "G9-INTERCEPT:d14-D"
      }
    ],
    "backward": "Factorising quadratic expressions, from Chapter 2 (Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d14-A",
        "description": "Chose \\(x = −1\\), \\(x = 3\\) and \\(x = 5\\)",
        "rootCause": "Sign Error (Negative Numbers) — One root has the wrong sign; set each bracket equal to \\(0\\) in turn.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:d14-B",
        "description": "Chose \\(x = −3\\), \\(x = 1\\) and \\(x = 5\\)",
        "rootCause": "Sign Error (Negative Numbers) — Each root has the opposite sign of the number in its bracket: \\((x + 1) = 0\\) gives \\(x = −1\\), not \\(1\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INTERCEPT:d14-D",
        "description": "Chose \\(x = −15\\), \\(x = −5\\) and \\(x = −1\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — One value is the \\(y\\)-intercept, \\(−15\\); the roots come from the brackets.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "Which of these points satisfies all of \\(y ≥ x\\), \\(y &lt; 7\\), \\(x ≥ −1\\)?",
    "options": [
      {
        "text": "(\\(6\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(8\\)). It fails \\(y &lt; 7\\); a point must satisfy every inequality.",
        "misconceptionId": "G9-INEQUALITY:d15-A"
      },
      {
        "text": "(\\(3\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. (\\(3\\), \\(4\\)) makes every inequality true: \\(y ≥ x\\), \\(y &lt; 7\\), \\(x ≥ −1\\)."
      },
      {
        "text": "(\\(6\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(4\\)). It works only with \\(x\\) and \\(y\\) swapped; the first coordinate is \\(x\\). As written it fails \\(y ≥ x\\).",
        "misconceptionId": "G9-SWAP:d15-C"
      },
      {
        "text": "(\\(−1\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(7\\)). It lies exactly on a boundary whose inequality is strict (\\(&lt;\\) or \\(&gt;\\)), so it is not included.",
        "misconceptionId": "G9-INEQUALITY:d15-D"
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d15-A",
        "description": "Chose (\\(6\\), \\(8\\))",
        "rootCause": "Inequality Direction Reversed — It fails \\(y &lt; 7\\); a point must satisfy every inequality.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-SWAP:d15-C",
        "description": "Chose (\\(6\\), \\(4\\))",
        "rootCause": "Values Swapped (Order Confused) — It works only with \\(x\\) and \\(y\\) swapped; the first coordinate is \\(x\\).",
        "remediation": "As written it fails \\(y ≥ x\\)."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d15-D",
        "description": "Chose (\\(−1\\), \\(7\\))",
        "rootCause": "Inequality Direction Reversed — It lies exactly on a boundary whose inequality is strict (\\(&lt;\\) or \\(&gt;\\)), so it is not included.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "Write down the turning point of the quadratic drawn in the diagram.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 460\" width=\"292\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −3 to 5 and y from −2 to 12; the curve of the quadratic is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −3 to 5 and y from −2 to 12; the curve of the quadratic is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"258\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"258\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"270\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,370 267,365 267,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"118\" y1=\"436\" x2=\"118\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"118,16 113,25 123,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"128\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"113\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"113\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"113\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"113\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"113\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"113\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"113\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"113\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"113\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"113\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"113\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"113\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"113\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"113\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"113\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"45.04,34.00 45.20,35.12 45.90,40.14 46.60,45.13 47.30,50.08 48.00,55.00 48.70,59.88 49.40,64.73 50.10,69.54 50.80,74.32 51.50,79.06 52.20,83.77 52.90,88.44 53.60,93.08 54.30,97.68 55.00,102.25 55.70,106.78 56.40,111.28 57.10,115.74 57.80,120.17 58.50,124.56 59.20,128.92 59.90,133.24 60.60,137.53 61.30,141.78 62.00,146.00 62.70,150.18 63.40,154.33 64.10,158.44 64.80,162.52 65.50,166.56 66.20,170.57 66.90,174.54 67.60,178.48 68.30,182.38 69.00,186.25 69.70,190.08 70.40,193.88 71.10,197.64 71.80,201.37 72.50,205.06 73.20,208.72 73.90,212.34 74.60,215.93 75.30,219.48 76.00,223.00 76.70,226.48 77.40,229.93 78.10,233.34 78.80,236.72 79.50,240.06 80.20,243.37 80.90,246.64 81.60,249.88 82.30,253.08 83.00,256.25 83.70,259.38 84.40,262.48 85.10,265.54 85.80,268.57 86.50,271.56 87.20,274.52 87.90,277.44 88.60,280.33 89.30,283.18 90.00,286.00 90.70,288.78 91.40,291.53 92.10,294.24 92.80,296.92 93.50,299.56 94.20,302.17 94.90,304.74 95.60,307.28 96.30,309.78 97.00,312.25 97.70,314.68 98.40,317.08 99.10,319.44 99.80,321.77 100.50,324.06 101.20,326.32 101.90,328.54 102.60,330.73 103.30,332.88 104.00,335.00 104.70,337.08 105.40,339.13 106.10,341.14 106.80,343.12 107.50,345.06 108.20,346.97 108.90,348.84 109.60,350.68 110.30,352.48 111.00,354.25 111.70,355.98 112.40,357.68 113.10,359.34 113.80,360.97 114.50,362.56 115.20,364.12 115.90,365.64 116.60,367.13 117.30,368.58 118.00,370.00 118.70,371.38 119.40,372.73 120.10,374.04 120.80,375.32 121.50,376.56 122.20,377.77 122.90,378.94 123.60,380.08 124.30,381.18 125.00,382.25 125.70,383.28 126.40,384.28 127.10,385.24 127.80,386.17 128.50,387.06 129.20,387.92 129.90,388.74 130.60,389.53 131.30,390.28 132.00,391.00 132.70,391.68 133.40,392.33 134.10,392.94 134.80,393.52 135.50,394.06 136.20,394.57 136.90,395.04 137.60,395.48 138.30,395.88 139.00,396.25 139.70,396.58 140.40,396.88 141.10,397.14 141.80,397.37 142.50,397.56 143.20,397.72 143.90,397.84 144.60,397.93 145.30,397.98 146.00,398.00 146.70,397.98 147.40,397.93 148.10,397.84 148.80,397.72 149.50,397.56 150.20,397.37 150.90,397.14 151.60,396.88 152.30,396.58 153.00,396.25 153.70,395.88 154.40,395.48 155.10,395.04 155.80,394.57 156.50,394.06 157.20,393.52 157.90,392.94 158.60,392.33 159.30,391.68 160.00,391.00 160.70,390.28 161.40,389.53 162.10,388.74 162.80,387.92 163.50,387.06 164.20,386.17 164.90,385.24 165.60,384.28 166.30,383.28 167.00,382.25 167.70,381.18 168.40,380.08 169.10,378.94 169.80,377.77 170.50,376.56 171.20,375.32 171.90,374.04 172.60,372.73 173.30,371.38 174.00,370.00 174.70,368.58 175.40,367.13 176.10,365.64 176.80,364.12 177.50,362.56 178.20,360.97 178.90,359.34 179.60,357.68 180.30,355.98 181.00,354.25 181.70,352.48 182.40,350.68 183.10,348.84 183.80,346.97 184.50,345.06 185.20,343.12 185.90,341.14 186.60,339.13 187.30,337.08 188.00,335.00 188.70,332.88 189.40,330.73 190.10,328.54 190.80,326.32 191.50,324.06 192.20,321.77 192.90,319.44 193.60,317.08 194.30,314.68 195.00,312.25 195.70,309.78 196.40,307.28 197.10,304.74 197.80,302.17 198.50,299.56 199.20,296.92 199.90,294.24 200.60,291.53 201.30,288.78 202.00,286.00 202.70,283.18 203.40,280.33 204.10,277.44 204.80,274.52 205.50,271.56 206.20,268.57 206.90,265.54 207.60,262.48 208.30,259.38 209.00,256.25 209.70,253.08 210.40,249.88 211.10,246.64 211.80,243.37 212.50,240.06 213.20,236.72 213.90,233.34 214.60,229.93 215.30,226.48 216.00,223.00 216.70,219.48 217.40,215.93 218.10,212.34 218.80,208.72 219.50,205.06 220.20,201.37 220.90,197.64 221.60,193.88 222.30,190.08 223.00,186.25 223.70,182.38 224.40,178.48 225.10,174.54 225.80,170.57 226.50,166.56 227.20,162.52 227.90,158.44 228.60,154.33 229.30,150.18 230.00,146.00 230.70,141.78 231.40,137.53 232.10,133.24 232.80,128.92 233.50,124.56 234.20,120.17 234.90,115.74 235.60,111.28 236.30,106.78 237.00,102.25 237.70,97.68 238.40,93.08 239.10,88.44 239.80,83.77 240.50,79.06 241.20,74.32 241.90,69.54 242.60,64.73 243.30,59.88 244.00,55.00 244.70,50.08 245.40,45.13 246.10,40.14 246.80,35.12 246.96,34.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−1\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(−1\\)). The \\(x\\)-coordinate has the wrong sign: the turning point is right of the \\(y\\)-axis.",
        "misconceptionId": "G9-SIGN:d16-A"
      },
      {
        "text": "(\\(−1\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(1\\)). The coordinates are the wrong way round: across \\((x)\\) first, then up or down \\((y)\\).",
        "misconceptionId": "G9-ROUND:d16-B"
      },
      {
        "text": "(\\(1\\), \\(−1\\))",
        "correct": true,
        "feedback": "Correct. The curve turns at (\\(1\\), \\(−1\\)): \\(1\\) right of the \\(y\\)-axis and at height \\(−1\\)."
      },
      {
        "text": "(\\(2\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(0\\)). That is a root, where the curve crosses the \\(x\\)-axis. The turning point is the lowest or highest point.",
        "misconceptionId": "G9-INTERCEPT:d16-D"
      }
    ],
    "backward": "Reading the output of a function for a given input, from Stage 9 (S9-Ch9).",
    "forward": "In a later chapter the gradient of a curve is found, and at a turning point it is zero.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d16-A",
        "description": "Chose (\\(−1\\), \\(−1\\))",
        "rootCause": "Sign Error (Negative Numbers) — The \\(x\\)-coordinate has the wrong sign: the turning point is right of the \\(y\\)-axis.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-ROUND:d16-B",
        "description": "Chose (\\(−1\\), \\(1\\))",
        "rootCause": "Rounding or Significant Figures Error — The coordinates are the wrong way round: across \\((x)\\) first, then up or down \\((y)\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-INTERCEPT:d16-D",
        "description": "Chose (\\(2\\), \\(0\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is a root, where the curve crosses the \\(x\\)-axis.",
        "remediation": "The turning point is the lowest or highest point."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "\\(x\\) vans and \\(y\\) cars must fit in a car park that holds no more than \\(40\\) vehicles. Write this as an inequality.",
    "options": [
      {
        "text": "\\(x + y ≤ 40\\)",
        "correct": true,
        "feedback": "Correct. Translate each phrase: \\(x + y ≤ 40\\)."
      },
      {
        "text": "\\(x + y ≥ 40\\)",
        "correct": false,
        "feedback": "Chose \\(x + y ≥ 40\\). The inequality points the wrong way: check which side must be the bigger one.",
        "misconceptionId": "G9-INEQUALITY:d17-B"
      },
      {
        "text": "\\(x + y = 40\\)",
        "correct": false,
        "feedback": "Chose \\(x + y = 40\\). An equation allows only the exact value; the words allow a range of values.",
        "misconceptionId": "G9-INCOMPLETE:d17-C"
      },
      {
        "text": "\\(x + y &lt; 40\\)",
        "correct": false,
        "feedback": "Chose \\(x + y &lt; 40\\). The sign is wrong: \"at most\" and \"at least\" include the limit (\\(≤\\), \\(≥\\)); \"more than\" and \"less than\" do not (\\(&gt;\\), \\(&lt;\\)).",
        "misconceptionId": "G9-INEQUALITY:d17-D"
      }
    ],
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d17-B",
        "description": "Chose \\(x + y ≥ 40\\)",
        "rootCause": "Inequality Direction Reversed — The inequality points the wrong way: check which side must be the bigger one.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d17-C",
        "description": "Chose \\(x + y = 40\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — An equation allows only the exact value; the words allow a range of values.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d17-D",
        "description": "Chose \\(x + y &lt; 40\\)",
        "rootCause": "Inequality Direction Reversed — The sign is wrong: \"at most\" and \"at least\" include the limit (\\(≤\\), \\(≥\\)); \"more than\" and \"less than\" do not (\\(&gt;\\), \\(&lt;\\)).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "A bacteria count (in thousands) grows as N = \\(5 × 2^{t}\\), t in hours. What is N after \\(3\\) hours?",
    "options": [
      {
        "text": "\\(40\\)",
        "correct": true,
        "feedback": "Correct. \\(2^{3} = 8\\), and \\(5 × 8 = 40\\)."
      },
      {
        "text": "\\(125\\)",
        "correct": false,
        "feedback": "Chose \\(125\\). It raises \\(5\\) to the power. The power belongs to the base \\(2\\).",
        "misconceptionId": "G9-INDEX:d18-B"
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). It adds the base and the power instead of using the power.",
        "misconceptionId": "G9-INDEX:d18-C"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). It multiplies the base by the power. \\(2^{3}\\) means the base multiplied by itself, not \\(2 × 3\\).",
        "misconceptionId": "G9-INDEX:d18-D"
      }
    ],
    "backward": "Squares, cubes and powers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d18-B",
        "description": "Chose \\(125\\)",
        "rootCause": "Exponent Rule Confused — It raises \\(5\\) to the power.",
        "remediation": "The power belongs to the base \\(2\\)."
      },
      {
        "misconceptionId": "G9-INDEX:d18-C",
        "description": "Chose \\(25\\)",
        "rootCause": "Exponent Rule Confused — It adds the base and the power instead of using the power.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:d18-D",
        "description": "Chose \\(30\\)",
        "rootCause": "Exponent Rule Confused — It multiplies the base by the power.",
        "remediation": "\\(2^{3}\\) means the base multiplied by itself, not \\(2 × 3\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "A printer's average cost per book is C = \\((n − 5)^{2} + 48\\) (in rupees) when \\(n\\) hundred books are printed. What are the coordinates of the lowest point of this curve?",
    "options": [
      {
        "text": "(\\(−5\\), \\(48\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(48\\)). The \\(n\\)-coordinate has the wrong sign. The bracket is \\(0\\) when \\(n = 5\\), so that is where the curve turns.",
        "misconceptionId": "G9-SIGN:d19-A"
      },
      {
        "text": "(\\(5\\), \\(−48\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(−48\\)). The C-coordinate is the number added outside the bracket, with its own sign: \\(48\\).",
        "misconceptionId": "G9-SIGN:d19-B"
      },
      {
        "text": "(\\(5\\), \\(48\\))",
        "correct": true,
        "feedback": "Correct. The square is never negative and is \\(0\\) when \\(n = 5\\), so the lowest point is (\\(5\\), \\(48\\))."
      },
      {
        "text": "(\\(48\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(48\\), \\(5\\)). The coordinates are swapped: the bracket gives \\(n\\), the number outside gives C.",
        "misconceptionId": "G9-SWAP:d19-D"
      }
    ],
    "backward": "Completing the square, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d19-A",
        "description": "Chose (\\(−5\\), \\(48\\))",
        "rootCause": "Sign Error (Negative Numbers) — The \\(n\\)-coordinate has the wrong sign.",
        "remediation": "The bracket is \\(0\\) when \\(n = 5\\), so that is where the curve turns."
      },
      {
        "misconceptionId": "G9-SIGN:d19-B",
        "description": "Chose (\\(5\\), \\(−48\\))",
        "rootCause": "Sign Error (Negative Numbers) — The C-coordinate is the number added outside the bracket, with its own sign: \\(48\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SWAP:d19-D",
        "description": "Chose (\\(48\\), \\(5\\))",
        "rootCause": "Values Swapped (Order Confused) — The coordinates are swapped: the bracket gives \\(n\\), the number outside gives C.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "A graph crosses the \\(y\\)-axis at \\(3\\) and levels off towards \\(y = 2\\) on the left, rising more and more steeply to the right. Which equation is it?",
    "options": [
      {
        "text": "\\(y = −2^{x} + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2^{x} + 2\\). That graph is the other way up; check the sign in front.",
        "misconceptionId": "G9-SIGN:d20-A"
      },
      {
        "text": "\\(y = 2^{x} + 2\\)",
        "correct": true,
        "feedback": "Correct. Write the graph as \\(y = a × 2^{x} + b\\). At \\(x = 0\\), \\(2^{0} = 1\\), so \\(a + b = 3\\); the level \\(y = 2\\) gives \\(b = 2\\). So \\(y = 2^{x} + 2\\)."
      },
      {
        "text": "\\(y = 2^{x} − 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2^{x} − 2\\). The shift has the wrong sign: the curve approaches \\(y = 2\\), so the equation ends + \\(2\\).",
        "misconceptionId": "G9-SIGN:d20-C"
      },
      {
        "text": "\\(y = \\frac{1}{x} + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{1}{x} + 2\\). That is a reciprocal rule, with two pieces; the graph described is one exponential curve.",
        "misconceptionId": "G9-INDEX:d20-D"
      }
    ],
    "backward": "Reading the output of a function for a given input, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d20-A",
        "description": "Chose \\(y = −2^{x} + 2\\)",
        "rootCause": "Sign Error (Negative Numbers) — That graph is the other way up; check the sign in front.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:d20-C",
        "description": "Chose \\(y = 2^{x} − 2\\)",
        "rootCause": "Sign Error (Negative Numbers) — The shift has the wrong sign: the curve approaches \\(y = 2\\), so the equation ends + \\(2\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INDEX:d20-D",
        "description": "Chose \\(y = \\frac{1}{x} + 2\\)",
        "rootCause": "Exponent Rule Confused — That is a reciprocal rule, with two pieces; the graph described is one exponential curve.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "A table of values for \\(y = x^{2} − 2x − 4\\) gives \\(x = −1\\): \\(−1\\); \\(x = 0\\): \\(−4\\); \\(x = 1\\): \\(−5\\); \\(x = 2\\): \\(−4\\); \\(x = 3\\): \\(−1\\); \\(x = 4\\): \\(4\\); \\(x = 5\\): \\(11\\). Between which two whole numbers does a root of \\(x^{2} − 2x − 4 = 0\\) lie?",
    "options": [
      {
        "text": "between \\(−1\\) and \\(0\\)",
        "correct": false,
        "feedback": "Chose between \\(−1\\) and \\(0\\). Between those two whole numbers \\(y\\) keeps the same sign, so no root is crossed there; a root lies where the sign of \\(y\\) changes.",
        "misconceptionId": "G9-NUMSET:d21-A"
      },
      {
        "text": "between \\(0\\) and \\(1\\)",
        "correct": false,
        "feedback": "Chose between \\(0\\) and \\(1\\). It assumes the root comes straight after \\(x = 0\\) without checking; work out \\(y\\) at each whole number and find where the sign changes.",
        "misconceptionId": "G9-NUMSET:d21-B"
      },
      {
        "text": "between \\(3\\) and \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(y\\) is \\(−1\\) at \\(x = 3\\) and \\(4\\) at \\(x = 4\\): it changes sign, so a root lies between \\(3\\) and \\(4\\)."
      },
      {
        "text": "between \\(4\\) and \\(5\\)",
        "correct": false,
        "feedback": "Chose between \\(4\\) and \\(5\\). \\(y\\) does not change sign there, so the curve does not cross the \\(x\\)-axis between those numbers.",
        "misconceptionId": "G9-SIGN:d21-D"
      }
    ],
    "backward": "Calculating with negative numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d21-A",
        "description": "Chose between \\(−1\\) and \\(0\\)",
        "rootCause": "Number Set Classification Confused — Between those two whole numbers \\(y\\) keeps the same sign, so no root is crossed there; a root lies where the sign of \\(y\\) changes.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-NUMSET:d21-B",
        "description": "Chose between \\(0\\) and \\(1\\)",
        "rootCause": "Number Set Classification Confused — It assumes the root comes straight after \\(x = 0\\) without checking; work out \\(y\\) at each whole number and find where the sign changes.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-SIGN:d21-D",
        "description": "Chose between \\(4\\) and \\(5\\)",
        "rootCause": "Sign Error (Negative Numbers) — \\(y\\) does not change sign there, so the curve does not cross the \\(x\\)-axis between those numbers.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "Find \\(k\\) if the graph of \\(y = \\frac{k}{x}\\) goes through the point (\\(3\\), \\(4\\)).",
    "options": [
      {
        "text": "\\(\\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{3}\\). It divides \\(y\\) by \\(x\\). From \\(y = \\frac{k}{x}\\), \\(k = x × y\\).",
        "misconceptionId": "G9-WRONGOP:d22-A"
      },
      {
        "text": "\\(12\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides of \\(y = \\frac{k}{x}\\) by \\(x\\): \\(k = x × y = 3 × 4 = 12\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). It adds the two numbers; multiply them instead, because \\(k = x × y\\).",
        "misconceptionId": "G9-WRONGOP:d22-C"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). That is just the \\(y\\)-value; \\(k\\) is \\(x × y\\).",
        "misconceptionId": "G9-OTHER:d22-D"
      }
    ],
    "backward": "Direct and inverse proportion, from Chapter 5 (Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d22-A",
        "description": "Chose \\(\\frac{4}{3}\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(y\\) by \\(x\\).",
        "remediation": "From \\(y = \\frac{k}{x}\\), \\(k = x × y\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d22-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Wrong Operation Substituted — It adds the two numbers; multiply them instead, because \\(k = x × y\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d22-D",
        "description": "Chose \\(4\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is just the \\(y\\)-value; \\(k\\) is \\(x × y\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "Two edges of a region lie on \\(y = 3x − 3\\) and \\(y = 6\\). At which point do these edges meet?",
    "options": [
      {
        "text": "(\\(6\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(3\\)). The coordinates are swapped: \\(x\\) first, then \\(y\\).",
        "misconceptionId": "G9-SWAP:d23-A"
      },
      {
        "text": "(\\(0\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(6\\)). That is where the line \\(y = 6\\) meets an axis; the corner is on both lines.",
        "misconceptionId": "G9-SIMULT:d23-B"
      },
      {
        "text": "(\\(0\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−3\\)). That is where the sloping line meets an axis, not where the two lines meet.",
        "misconceptionId": "G9-INTERCEPT:d23-C"
      },
      {
        "text": "(\\(3\\), \\(6\\))",
        "correct": true,
        "feedback": "Correct. Put \\(y = 6\\) into \\(y = 3x − 3\\) and solve for the other coordinate: the lines meet at (\\(3\\), \\(6\\))."
      }
    ],
    "backward": "Solving simultaneous linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SWAP:d23-A",
        "description": "Chose (\\(6\\), \\(3\\))",
        "rootCause": "Values Swapped (Order Confused) — The coordinates are swapped: \\(x\\) first, then \\(y\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-SIMULT:d23-B",
        "description": "Chose (\\(0\\), \\(6\\))",
        "rootCause": "Simultaneous Equations Substitution Error — That is where the line \\(y = 6\\) meets an axis; the corner is on both lines.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-INTERCEPT:d23-C",
        "description": "Chose (\\(0\\), \\(−3\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is where the sloping line meets an axis, not where the two lines meet.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "The field map shows a straight edge between posts A and B, with the unwanted region shaded. Find the equation of the edge.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 376 400\" width=\"376\" height=\"400\" role=\"img\" aria-label=\"A farm field map drawn on a coordinate grid with x from −1 to 10 and y from −1 to 10; point A at (4, 6); point B at (6, 8); a solid straight line passes through (4, 6) and (6, 8); the side of that line away from (5, 6) is shaded.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A farm field map drawn on a coordinate grid with x from −1 to 10 and y from −1 to 10; point A at (4, 6); point B at (6, 8); a solid straight line passes through (4, 6) and (6, 8); the side of that line away from (5, 6) is shaded.</title>\n<text class=\"caption\" x=\"188.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">farm field map</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"58\" x2=\"314\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"58\" x2=\"342\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"342\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"342\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"342\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"342\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"342\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"342\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"342\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"342\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"342\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"342\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"342\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"342\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shade\" points=\"286,58 34,58 34,310\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"338\" x2=\"354\" y2=\"338\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,338 351,333 351,343\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"376\" x2=\"62\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,40 57,49 67,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"358\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"72\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"230\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"258\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"286\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"314\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"342\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"57\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"57\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"57\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"57\" y=\"353\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"310\" x2=\"286\" y2=\"58\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"174\" cy=\"170\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"162\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"230\" cy=\"114\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"106\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y ≤ x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y ≤ x + 2\\). The question asks for the equation of the edge itself, the line, not the region.",
        "misconceptionId": "G9-WRONGQ:d24-A"
      },
      {
        "text": "\\(y = −x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = −x + 2\\). The gradient has the wrong sign: the line rises from left to right.",
        "misconceptionId": "G9-SIGN:d24-B"
      },
      {
        "text": "\\(y = 2x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x + 1\\). The gradient and the intercept are swapped: the number in front of \\(x\\) is the gradient.",
        "misconceptionId": "G9-SWAP:d24-C"
      },
      {
        "text": "\\(y = x + 2\\)",
        "correct": true,
        "feedback": "Correct. Gradient = \\((8 − 6) ÷ (6 − 4) = 1\\); the line crosses the \\(y\\)-axis at \\(2\\), so \\(y = x + 2\\)."
      }
    ],
    "backward": "The gradient and equation of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d24-A",
        "description": "Chose \\(y ≤ x + 2\\)",
        "rootCause": "Wrong Value Reported — The question asks for the equation of the edge itself, the line, not the region.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-SIGN:d24-B",
        "description": "Chose \\(y = −x + 2\\)",
        "rootCause": "Sign Error (Negative Numbers) — The gradient has the wrong sign: the line rises from left to right.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SWAP:d24-C",
        "description": "Chose \\(y = 2x + 1\\)",
        "rootCause": "Values Swapped (Order Confused) — The gradient and the intercept are swapped: the number in front of \\(x\\) is the gradient.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "The graph of the volume formula \\(V = x(x + 4)(x − 3)\\) is drawn for all \\(x\\), not only real box sizes. Find the three values of \\(x\\) that make \\(V = 0\\).",
    "options": [
      {
        "text": "\\(x = 0\\), \\(x = 3\\) and \\(x = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 0\\), \\(x = 3\\) and \\(x = 4\\). One root has the wrong sign; set each bracket equal to \\(0\\) in turn.",
        "misconceptionId": "G9-SIGN:r1-A"
      },
      {
        "text": "\\(x = −3\\), \\(x = 0\\) and \\(x = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = −3\\), \\(x = 0\\) and \\(x = 4\\). Each root has the opposite sign of the number in its bracket: \\((x + 4) = 0\\) gives \\(x = −4\\), not \\(4\\).",
        "misconceptionId": "G9-SIGN:r1-B"
      },
      {
        "text": "\\(x = −4\\), \\(x = 0\\) and \\(x = 3\\)",
        "correct": true,
        "feedback": "Correct. Each factor can be \\(0\\), so \\(x = −4\\), \\(x = 0\\) and \\(x = 3\\)."
      },
      {
        "text": "\\(x = −4\\) and \\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = −4\\) and \\(x = 3\\). The factor \\(x\\) gives a root too: \\(x = 0\\).",
        "misconceptionId": "G9-INTERCEPT:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading the roots of a cubic from factorised form.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r1-A",
        "description": "Chose \\(x = 0\\), \\(x = 3\\) and \\(x = 4\\)",
        "rootCause": "Sign Error (Negative Numbers) — One root has the wrong sign; set each bracket equal to \\(0\\) in turn.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:r1-B",
        "description": "Chose \\(x = −3\\), \\(x = 0\\) and \\(x = 4\\)",
        "rootCause": "Sign Error (Negative Numbers) — Each root has the opposite sign of the number in its bracket: \\((x + 4) = 0\\) gives \\(x = −4\\), not \\(4\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INTERCEPT:r1-D",
        "description": "Chose \\(x = −4\\) and \\(x = 3\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — The factor \\(x\\) gives a root too: \\(x = 0\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "Find the value of \\(y = 3 × 2^{x}\\) when \\(x = 3\\).",
    "options": [
      {
        "text": "\\(216\\)",
        "correct": false,
        "feedback": "Chose \\(216\\). It multiplies \\(3\\) by the base and then takes the power. Only the base is raised to the power; multiply by \\(3\\) last.",
        "misconceptionId": "G9-INDEX:r2-A"
      },
      {
        "text": "\\(24\\)",
        "correct": true,
        "feedback": "Correct. \\(2^{3} = 8\\), and \\(3 × 8 = 24\\)."
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). It raises \\(3\\) to the power. The power belongs to the base \\(2\\).",
        "misconceptionId": "G9-INDEX:r2-C"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). It adds the base and the power instead of using the power.",
        "misconceptionId": "G9-INDEX:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working out a value of an exponential rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r2-A",
        "description": "Chose \\(216\\)",
        "rootCause": "Exponent Rule Confused — It multiplies \\(3\\) by the base and then takes the power.",
        "remediation": "Only the base is raised to the power; multiply by \\(3\\) last."
      },
      {
        "misconceptionId": "G9-INDEX:r2-C",
        "description": "Chose \\(27\\)",
        "rootCause": "Exponent Rule Confused — It raises \\(3\\) to the power.",
        "remediation": "The power belongs to the base \\(2\\)."
      },
      {
        "misconceptionId": "G9-INDEX:r2-D",
        "description": "Chose \\(15\\)",
        "rootCause": "Exponent Rule Confused — It adds the base and the power instead of using the power.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "The straight line \\(y = x + 1\\) cuts the drawn parabola twice. Give the \\(x\\)-coordinate of each crossing.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 656\" width=\"348\" height=\"656\" role=\"img\" aria-label=\"A coordinate grid with x from −5 to 5 and y from −9 to 12; the curve of the quadratic is drawn; a straight line labelled y = x + 1 passes through (0, 1) and (1, 2).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −5 to 5 and y from −9 to 12; the curve of the quadratic is drawn; a straight line labelled y = x + 1 passes through (0, 1) and (1, 2).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"622\" x2=\"314\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"594\" x2=\"314\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"566\" x2=\"314\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"314\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"314\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"314\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"314\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"314\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"314\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"326\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,370 323,365 323,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"174\" y1=\"632\" x2=\"174\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"174,16 169,25 179,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"184\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"286\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"314\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"169\" y=\"626\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"169\" y=\"598\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"169\" y=\"570\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"169\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"169\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"169\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"169\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"169\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"169\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"169\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"169\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"169\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"169\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"169\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"169\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"169\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"169\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"169\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"169\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"169\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"169\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"169\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,34.00 34.70,40.28 35.40,46.53 36.10,52.74 36.80,58.92 37.50,65.06 38.20,71.17 38.90,77.24 39.60,83.28 40.30,89.28 41.00,95.25 41.70,101.18 42.40,107.08 43.10,112.94 43.80,118.77 44.50,124.56 45.20,130.32 45.90,136.04 46.60,141.73 47.30,147.38 48.00,153.00 48.70,158.58 49.40,164.13 50.10,169.64 50.80,175.12 51.50,180.56 52.20,185.97 52.90,191.34 53.60,196.68 54.30,201.98 55.00,207.25 55.70,212.48 56.40,217.68 57.10,222.84 57.80,227.97 58.50,233.06 59.20,238.12 59.90,243.14 60.60,248.13 61.30,253.08 62.00,258.00 62.70,262.88 63.40,267.73 64.10,272.54 64.80,277.32 65.50,282.06 66.20,286.77 66.90,291.44 67.60,296.08 68.30,300.68 69.00,305.25 69.70,309.78 70.40,314.28 71.10,318.74 71.80,323.17 72.50,327.56 73.20,331.92 73.90,336.24 74.60,340.53 75.30,344.78 76.00,349.00 76.70,353.18 77.40,357.33 78.10,361.44 78.80,365.52 79.50,369.56 80.20,373.57 80.90,377.54 81.60,381.48 82.30,385.38 83.00,389.25 83.70,393.08 84.40,396.88 85.10,400.64 85.80,404.37 86.50,408.06 87.20,411.72 87.90,415.34 88.60,418.93 89.30,422.48 90.00,426.00 90.70,429.48 91.40,432.93 92.10,436.34 92.80,439.72 93.50,443.06 94.20,446.37 94.90,449.64 95.60,452.88 96.30,456.08 97.00,459.25 97.70,462.38 98.40,465.48 99.10,468.54 99.80,471.57 100.50,474.56 101.20,477.52 101.90,480.44 102.60,483.33 103.30,486.18 104.00,489.00 104.70,491.78 105.40,494.53 106.10,497.24 106.80,499.92 107.50,502.56 108.20,505.17 108.90,507.74 109.60,510.28 110.30,512.78 111.00,515.25 111.70,517.68 112.40,520.08 113.10,522.44 113.80,524.77 114.50,527.06 115.20,529.32 115.90,531.54 116.60,533.73 117.30,535.88 118.00,538.00 118.70,540.08 119.40,542.13 120.10,544.14 120.80,546.12 121.50,548.06 122.20,549.97 122.90,551.84 123.60,553.68 124.30,555.48 125.00,557.25 125.70,558.98 126.40,560.68 127.10,562.34 127.80,563.97 128.50,565.56 129.20,567.12 129.90,568.64 130.60,570.13 131.30,571.58 132.00,573.00 132.70,574.38 133.40,575.73 134.10,577.04 134.80,578.32 135.50,579.56 136.20,580.77 136.90,581.94 137.60,583.08 138.30,584.18 139.00,585.25 139.70,586.28 140.40,587.28 141.10,588.24 141.80,589.17 142.50,590.06 143.20,590.92 143.90,591.74 144.60,592.53 145.30,593.28 146.00,594.00 146.70,594.68 147.40,595.33 148.10,595.94 148.80,596.52 149.50,597.06 150.20,597.57 150.90,598.04 151.60,598.48 152.30,598.88 153.00,599.25 153.70,599.58 154.40,599.88 155.10,600.14 155.80,600.37 156.50,600.56 157.20,600.72 157.90,600.84 158.60,600.93 159.30,600.98 160.00,601.00 160.70,600.98 161.40,600.93 162.10,600.84 162.80,600.72 163.50,600.56 164.20,600.37 164.90,600.14 165.60,599.88 166.30,599.58 167.00,599.25 167.70,598.88 168.40,598.48 169.10,598.04 169.80,597.57 170.50,597.06 171.20,596.52 171.90,595.94 172.60,595.33 173.30,594.68 174.00,594.00 174.70,593.28 175.40,592.53 176.10,591.74 176.80,590.92 177.50,590.06 178.20,589.17 178.90,588.24 179.60,587.28 180.30,586.28 181.00,585.25 181.70,584.18 182.40,583.08 183.10,581.94 183.80,580.77 184.50,579.56 185.20,578.32 185.90,577.04 186.60,575.73 187.30,574.38 188.00,573.00 188.70,571.58 189.40,570.13 190.10,568.64 190.80,567.12 191.50,565.56 192.20,563.97 192.90,562.34 193.60,560.68 194.30,558.98 195.00,557.25 195.70,555.48 196.40,553.68 197.10,551.84 197.80,549.97 198.50,548.06 199.20,546.12 199.90,544.14 200.60,542.13 201.30,540.08 202.00,538.00 202.70,535.88 203.40,533.73 204.10,531.54 204.80,529.32 205.50,527.06 206.20,524.77 206.90,522.44 207.60,520.08 208.30,517.68 209.00,515.25 209.70,512.78 210.40,510.28 211.10,507.74 211.80,505.17 212.50,502.56 213.20,499.92 213.90,497.24 214.60,494.53 215.30,491.78 216.00,489.00 216.70,486.18 217.40,483.33 218.10,480.44 218.80,477.52 219.50,474.56 220.20,471.57 220.90,468.54 221.60,465.48 222.30,462.38 223.00,459.25 223.70,456.08 224.40,452.88 225.10,449.64 225.80,446.37 226.50,443.06 227.20,439.72 227.90,436.34 228.60,432.93 229.30,429.48 230.00,426.00 230.70,422.48 231.40,418.93 232.10,415.34 232.80,411.72 233.50,408.06 234.20,404.37 234.90,400.64 235.60,396.88 236.30,393.08 237.00,389.25 237.70,385.38 238.40,381.48 239.10,377.54 239.80,373.57 240.50,369.56 241.20,365.52 241.90,361.44 242.60,357.33 243.30,353.18 244.00,349.00 244.70,344.78 245.40,340.53 246.10,336.24 246.80,331.92 247.50,327.56 248.20,323.17 248.90,318.74 249.60,314.28 250.30,309.78 251.00,305.25 251.70,300.68 252.40,296.08 253.10,291.44 253.80,286.77 254.50,282.06 255.20,277.32 255.90,272.54 256.60,267.73 257.30,262.88 258.00,258.00 258.70,253.08 259.40,248.13 260.10,243.14 260.80,238.12 261.50,233.06 262.20,227.97 262.90,222.84 263.60,217.68 264.30,212.48 265.00,207.25 265.70,201.98 266.40,196.68 267.10,191.34 267.80,185.97 268.50,180.56 269.20,175.12 269.90,169.64 270.60,164.13 271.30,158.58 272.00,153.00 272.70,147.38 273.40,141.73 274.10,136.04 274.80,130.32 275.50,124.56 276.20,118.77 276.90,112.94 277.60,107.08 278.30,101.18 279.00,95.25 279.70,89.28 280.40,83.28 281.10,77.24 281.80,71.17 282.50,65.06 283.20,58.92 283.90,52.74 284.60,46.53 285.30,40.28 286.00,34.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"34\" y1=\"482\" x2=\"314\" y2=\"202\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<text class=\"line-label\" x=\"258\" y=\"232\" text-anchor=\"end\" font-size=\"14\" font-weight=\"bold\" fill=\"#006eb8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">y = x + 1</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = −1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −1\\). That is where the line crosses the \\(x\\)-axis, not where it meets the curve.",
        "misconceptionId": "G9-INTERCEPT:r3-A"
      },
      {
        "text": "\\(x = −3\\) and \\(x = 3\\)",
        "correct": true,
        "feedback": "Correct. The line meets the curve at two grid points: \\(x = −3\\) and \\(x = 3\\)."
      },
      {
        "text": "\\(x = −2\\) and \\(x = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = −2\\) and \\(x = 4\\). Those are the heights (\\(y\\)-values) of the meeting points; the question asks for their \\(x\\)-values.",
        "misconceptionId": "G9-WRONGQ:r3-C"
      },
      {
        "text": "\\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\). The line meets the curve twice; give both \\(x\\)-values.",
        "misconceptionId": "G9-GRAPHSOLVE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading where a line meets a curve.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:r3-A",
        "description": "Chose \\(x = −1\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is where the line crosses the \\(x\\)-axis, not where it meets the curve.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-WRONGQ:r3-C",
        "description": "Chose \\(x = −2\\) and \\(x = 4\\)",
        "rootCause": "Wrong Value Reported — Those are the heights (\\(y\\)-values) of the meeting points; the question asks for their \\(x\\)-values.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-GRAPHSOLVE:r3-D",
        "description": "Chose \\(x = 3\\)",
        "rootCause": "Missing Solution When Reading a Graph — The line meets the curve twice; give both \\(x\\)-values.",
        "remediation": "Follow the line all the way across the grid and list every crossing; give the x-values of the meeting points."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "Which point makes every one of \\(x ≥ 1\\), \\(y &gt; 0\\), \\(x + y ≤ 6\\) true?",
    "options": [
      {
        "text": "(\\(2\\), \\(1\\))",
        "correct": true,
        "feedback": "Correct. (\\(2\\), \\(1\\)) makes every inequality true: \\(x ≥ 1\\), \\(y &gt; 0\\), \\(x + y ≤ 6\\)."
      },
      {
        "text": "(\\(0\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(0\\)). It is just outside a corner of the region: it fails \\(x ≥ 1\\) and \\(y &gt; 0\\).",
        "misconceptionId": "G9-INEQUALITY:r4-B"
      },
      {
        "text": "(\\(8\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(8\\)). It fails \\(x + y ≤ 6\\); a point must satisfy every inequality.",
        "misconceptionId": "G9-INEQUALITY:r4-C"
      },
      {
        "text": "(\\(1\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(0\\)). It lies exactly on a boundary whose inequality is strict (\\(&lt;\\) or \\(&gt;\\)), so it is not included.",
        "misconceptionId": "G9-INEQUALITY:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a point against several inequalities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:r4-B",
        "description": "Chose (\\(0\\), \\(0\\))",
        "rootCause": "Inequality Direction Reversed — It is just outside a corner of the region: it fails \\(x ≥ 1\\) and \\(y &gt; 0\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:r4-C",
        "description": "Chose (\\(8\\), \\(8\\))",
        "rootCause": "Inequality Direction Reversed — It fails \\(x + y ≤ 6\\); a point must satisfy every inequality.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:r4-D",
        "description": "Chose (\\(1\\), \\(0\\))",
        "rootCause": "Inequality Direction Reversed — It lies exactly on a boundary whose inequality is strict (\\(&lt;\\) or \\(&gt;\\)), so it is not included.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "Count the rise and the run from A to B along the edge of the shaded region, then find where the edge meets the \\(y\\)-axis. What is the equation of the edge?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 460\" width=\"404\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −7 to 7; point A at (2, 2); point B at (3, 4); a solid straight line passes through (2, 2) and (3, 4); the side of that line away from (3, 3) is shaded.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −7 to 7; point A at (2, 2); point B at (3, 4); a solid straight line passes through (2, 2) and (3, 4); the side of that line away from (3, 3) is shaded.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"370\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shade\" points=\"34,426 132,426 328,34 34,34\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"382\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,230 379,225 379,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"436\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"197\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"197\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"132\" y1=\"426\" x2=\"328\" y2=\"34\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"258\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"251\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"286\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"293\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = \\frac{x}{2} − 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{x}{2} − 2\\). It uses across ÷ up; the gradient is up ÷ across.",
        "misconceptionId": "G9-SIMULT:r5-A"
      },
      {
        "text": "\\(y = −2x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x + 2\\). The gradient and the intercept are swapped: the number in front of \\(x\\) is the gradient.",
        "misconceptionId": "G9-SWAP:r5-B"
      },
      {
        "text": "\\(y ≤ 2x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(y ≤ 2x − 2\\). The question asks for the equation of the edge itself, the line, not the region.",
        "misconceptionId": "G9-WRONGQ:r5-C"
      },
      {
        "text": "\\(y = 2x − 2\\)",
        "correct": true,
        "feedback": "Correct. Gradient = \\((4 − 2) ÷ (3 − 2) = 2\\); the line crosses the \\(y\\)-axis at \\(−2\\), so \\(y = 2x − 2\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the equation of the edge of a region.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r5-A",
        "description": "Chose \\(y = \\frac{x}{2} − 2\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It uses across ÷ up; the gradient is up ÷ across.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SWAP:r5-B",
        "description": "Chose \\(y = −2x + 2\\)",
        "rootCause": "Values Swapped (Order Confused) — The gradient and the intercept are swapped: the number in front of \\(x\\) is the gradient.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-WRONGQ:r5-C",
        "description": "Chose \\(y ≤ 2x − 2\\)",
        "rootCause": "Wrong Value Reported — The question asks for the equation of the edge itself, the line, not the region.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "What are the coordinates of the turning point of the graph of \\(y = (x − 4)^{2} − 6\\)?",
    "options": [
      {
        "text": "(\\(−6\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(4\\)). The coordinates are swapped: the bracket gives \\(x\\), the number outside gives \\(y\\).",
        "misconceptionId": "G9-SWAP:r6-A"
      },
      {
        "text": "(\\(4\\), \\(−6\\))",
        "correct": true,
        "feedback": "Correct. The square is never negative and is \\(0\\) when \\(x = 4\\), so the lowest point is (\\(4\\), \\(−6\\))."
      },
      {
        "text": "(\\(−4\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(6\\)). Only the \\(x\\)-coordinate changes sign from the bracket; the \\(y\\)-coordinate keeps its sign.",
        "misconceptionId": "G9-PARTIAL:r6-C"
      },
      {
        "text": "(\\(−4\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(−6\\)). The \\(x\\)-coordinate has the wrong sign. The bracket is \\(0\\) when \\(x = 4\\), so that is where the curve turns.",
        "misconceptionId": "G9-SIGN:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading the turning point from completed-square form.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SWAP:r6-A",
        "description": "Chose (\\(−6\\), \\(4\\))",
        "rootCause": "Values Swapped (Order Confused) — The coordinates are swapped: the bracket gives \\(x\\), the number outside gives \\(y\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-PARTIAL:r6-C",
        "description": "Chose (\\(−4\\), \\(6\\))",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Only the \\(x\\)-coordinate changes sign from the bracket; the \\(y\\)-coordinate keeps its sign.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-SIGN:r6-D",
        "description": "Chose (\\(−4\\), \\(−6\\))",
        "rootCause": "Sign Error (Negative Numbers) — The \\(x\\)-coordinate has the wrong sign.",
        "remediation": "The bracket is \\(0\\) when \\(x = 4\\), so that is where the curve turns."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "Which equation has a graph that meets the \\(y\\)-axis at \\(4\\), approaches \\(y = 1\\) as \\(x\\) decreases and grows faster and faster as \\(x\\) increases?",
    "options": [
      {
        "text": "\\(y = −3 × 2^{x} + 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = −3 × 2^{x} + 1\\). That graph is the other way up; check the sign in front.",
        "misconceptionId": "G9-SIGN:r7-A"
      },
      {
        "text": "\\(y = 3 × 2^{x} + 1\\)",
        "correct": true,
        "feedback": "Correct. Write the graph as \\(y = a × 2^{x} + b\\). At \\(x = 0\\), \\(2^{0} = 1\\), so \\(a + b = 4\\); the level \\(y = 1\\) gives \\(b = 1\\). So \\(y = 3 × 2^{x} + 1\\)."
      },
      {
        "text": "\\(y = 3 × 2^{x} − 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3 × 2^{x} − 1\\). The shift has the wrong sign: the curve approaches \\(y = 1\\), so the equation ends + \\(1\\).",
        "misconceptionId": "G9-SIGN:r7-C"
      },
      {
        "text": "\\(y = 4 × 2^{x} + 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4 × 2^{x} + 1\\). Right level, but put \\(x = 0\\): it gives \\(5\\), not \\(4\\).",
        "misconceptionId": "G9-SIMULT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for matching a graph to its equation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r7-A",
        "description": "Chose \\(y = −3 × 2^{x} + 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — That graph is the other way up; check the sign in front.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:r7-C",
        "description": "Chose \\(y = 3 × 2^{x} − 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — The shift has the wrong sign: the curve approaches \\(y = 1\\), so the equation ends + \\(1\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIMULT:r7-D",
        "description": "Chose \\(y = 4 × 2^{x} + 1\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Right level, but put \\(x = 0\\): it gives \\(5\\), not \\(4\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "A fete stall sells \\(x\\) badges at ₹\\(20\\) each and \\(y\\) bookmarks at ₹\\(5\\) each. It must take at least ₹\\(100\\). Which inequality shows this?",
    "options": [
      {
        "text": "\\(20x + 5y = 100\\)",
        "correct": false,
        "feedback": "Chose \\(20x + 5y = 100\\). An equation allows only the exact value; the words allow a range of values.",
        "misconceptionId": "G9-INCOMPLETE:r8-A"
      },
      {
        "text": "\\(20x + 5y ≤ 100\\)",
        "correct": false,
        "feedback": "Chose \\(20x + 5y ≤ 100\\). The inequality points the wrong way: check which side must be the bigger one.",
        "misconceptionId": "G9-INEQUALITY:r8-B"
      },
      {
        "text": "\\(20x + 5y ≥ 100\\)",
        "correct": true,
        "feedback": "Correct. Translate each phrase: \\(20x + 5y ≥ 100\\)."
      },
      {
        "text": "\\(5x + 20y ≥ 100\\)",
        "correct": false,
        "feedback": "Chose \\(5x + 20y ≥ 100\\). The numbers are attached to the wrong letters; match each number to its own quantity.",
        "misconceptionId": "G9-INEQUALITY:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing an inequality from words.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r8-A",
        "description": "Chose \\(20x + 5y = 100\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — An equation allows only the exact value; the words allow a range of values.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-INEQUALITY:r8-B",
        "description": "Chose \\(20x + 5y ≤ 100\\)",
        "rootCause": "Inequality Direction Reversed — The inequality points the wrong way: check which side must be the bigger one.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:r8-D",
        "description": "Chose \\(5x + 20y ≥ 100\\)",
        "rootCause": "Inequality Direction Reversed — The numbers are attached to the wrong letters; match each number to its own quantity.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "Rectangles of a fixed area have length l = \\(k\\)/w. When the width w is \\(6\\) cm the length is \\(3\\) cm. Find \\(k\\).",
    "options": [
      {
        "text": "\\(18\\)",
        "correct": true,
        "feedback": "Correct. Multiply both sides of l = \\(k\\)/w by w: \\(k = w\\) × l = \\(6 × 3 = 18\\)."
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). That is just the l-value; \\(k\\) is w × l.",
        "misconceptionId": "G9-OTHER:r9-B"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). It divides w by l. From l = \\(k\\)/w, \\(k = w\\) × l.",
        "misconceptionId": "G9-WRONGOP:r9-C"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). It adds the two numbers; multiply them instead, because \\(k = w\\) × l.",
        "misconceptionId": "G9-WRONGOP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding \\(k\\) in \\(y = \\frac{k}{x}\\) from a point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r9-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is just the l-value; \\(k\\) is w × l.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:r9-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Wrong Operation Substituted — It divides w by l.",
        "remediation": "From l = \\(k\\)/w, \\(k = w\\) × l."
      },
      {
        "misconceptionId": "G9-WRONGOP:r9-D",
        "description": "Chose \\(9\\)",
        "rootCause": "Wrong Operation Substituted — It adds the two numbers; multiply them instead, because \\(k = w\\) × l.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "Find the corner of the region where the lines \\(x = 3\\) and \\(x + y = 6\\) meet.",
    "options": [
      {
        "text": "(\\(3\\), \\(9\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(9\\)). A sign slips when substituting; substitute one equation into the other carefully, keeping each sign, and solve again.",
        "misconceptionId": "G9-SIGN:r10-A"
      },
      {
        "text": "(\\(6\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(0\\)). That is where the sloping line meets an axis, not where the two lines meet.",
        "misconceptionId": "G9-INTERCEPT:r10-B"
      },
      {
        "text": "(\\(3\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(0\\)). That is where the line \\(x = 3\\) meets an axis; the corner is on both lines.",
        "misconceptionId": "G9-INTERCEPT:r10-C"
      },
      {
        "text": "(\\(3\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. Put \\(x = 3\\) into \\(x + y = 6\\) and solve for the other coordinate: the lines meet at (\\(3\\), \\(3\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a corner of a region.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r10-A",
        "description": "Chose (\\(3\\), \\(9\\))",
        "rootCause": "Sign Error (Negative Numbers) — A sign slips when substituting; substitute one equation into the other carefully, keeping each sign, and solve again.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INTERCEPT:r10-B",
        "description": "Chose (\\(6\\), \\(0\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is where the sloping line meets an axis, not where the two lines meet.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-INTERCEPT:r10-C",
        "description": "Chose (\\(3\\), \\(0\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is where the line \\(x = 3\\) meets an axis; the corner is on both lines.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "A ball's height h m against time t s is drawn with the line \\(h = 15\\). Read the two times when the ball is at \\(15\\) m.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 624\" width=\"348\" height=\"624\" role=\"img\" aria-label=\"A ball path drawn on a coordinate grid with t from −1 to 9 and h from −1 to 18; the curve of the ball path is drawn for t from 0 to 8; a straight line labelled h = 15 passes through (0, 15) and (1, 15).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A ball path drawn on a coordinate grid with t from −1 to 9 and h from −1 to 18; the curve of the ball path is drawn for t from 0 to 8; a straight line labelled h = 15 passes through (0, 15) and (1, 15).</title>\n<text class=\"caption\" x=\"174.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">ball path</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"58\" x2=\"314\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"590\" x2=\"314\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"562\" x2=\"314\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"314\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"314\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"314\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"314\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"314\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"314\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"314\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"314\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"314\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"314\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"314\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"314\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"314\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"314\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"314\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"314\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"314\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"314\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"562\" x2=\"326\" y2=\"562\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,562 323,557 323,567\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"600\" x2=\"62\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,40 57,49 67,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"582\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t</text>\n<text class=\"axis-name\" x=\"72\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">h</text>\n<text class=\"xt\" x=\"34\" y=\"577\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"577\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"577\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"577\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"577\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"577\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"230\" y=\"577\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"258\" y=\"577\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"286\" y=\"577\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"314\" y=\"577\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"57\" y=\"594\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"538\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"57\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"57\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"57\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"57\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"57\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13</text>\n<text class=\"yt\" x=\"57\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"57\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"57\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"57\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">17</text>\n<text class=\"yt\" x=\"57\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"origin\" x=\"57\" y=\"577\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"62.00,562.00 62.70,556.42 63.40,550.87 64.10,545.36 64.80,539.88 65.50,534.44 66.20,529.03 66.90,523.66 67.60,518.32 68.30,513.02 69.00,507.75 69.70,502.52 70.40,497.32 71.10,492.16 71.80,487.03 72.50,481.94 73.20,476.88 73.90,471.86 74.60,466.87 75.30,461.92 76.00,457.00 76.70,452.12 77.40,447.27 78.10,442.46 78.80,437.68 79.50,432.94 80.20,428.23 80.90,423.56 81.60,418.92 82.30,414.32 83.00,409.75 83.70,405.22 84.40,400.72 85.10,396.26 85.80,391.83 86.50,387.44 87.20,383.08 87.90,378.76 88.60,374.47 89.30,370.22 90.00,366.00 90.70,361.82 91.40,357.67 92.10,353.56 92.80,349.48 93.50,345.44 94.20,341.43 94.90,337.46 95.60,333.52 96.30,329.62 97.00,325.75 97.70,321.92 98.40,318.12 99.10,314.36 99.80,310.63 100.50,306.94 101.20,303.28 101.90,299.66 102.60,296.07 103.30,292.52 104.00,289.00 104.70,285.52 105.40,282.07 106.10,278.66 106.80,275.28 107.50,271.94 108.20,268.63 108.90,265.36 109.60,262.12 110.30,258.92 111.00,255.75 111.70,252.62 112.40,249.52 113.10,246.46 113.80,243.43 114.50,240.44 115.20,237.48 115.90,234.56 116.60,231.67 117.30,228.82 118.00,226.00 118.70,223.22 119.40,220.47 120.10,217.76 120.80,215.08 121.50,212.44 122.20,209.83 122.90,207.26 123.60,204.72 124.30,202.22 125.00,199.75 125.70,197.32 126.40,194.92 127.10,192.56 127.80,190.23 128.50,187.94 129.20,185.68 129.90,183.46 130.60,181.27 131.30,179.12 132.00,177.00 132.70,174.92 133.40,172.87 134.10,170.86 134.80,168.88 135.50,166.94 136.20,165.03 136.90,163.16 137.60,161.32 138.30,159.52 139.00,157.75 139.70,156.02 140.40,154.32 141.10,152.66 141.80,151.03 142.50,149.44 143.20,147.88 143.90,146.36 144.60,144.87 145.30,143.42 146.00,142.00 146.70,140.62 147.40,139.27 148.10,137.96 148.80,136.68 149.50,135.44 150.20,134.23 150.90,133.06 151.60,131.92 152.30,130.82 153.00,129.75 153.70,128.72 154.40,127.72 155.10,126.76 155.80,125.83 156.50,124.94 157.20,124.08 157.90,123.26 158.60,122.47 159.30,121.72 160.00,121.00 160.70,120.32 161.40,119.67 162.10,119.06 162.80,118.48 163.50,117.94 164.20,117.43 164.90,116.96 165.60,116.52 166.30,116.12 167.00,115.75 167.70,115.42 168.40,115.12 169.10,114.86 169.80,114.63 170.50,114.44 171.20,114.28 171.90,114.16 172.60,114.07 173.30,114.02 174.00,114.00 174.70,114.02 175.40,114.07 176.10,114.16 176.80,114.28 177.50,114.44 178.20,114.63 178.90,114.86 179.60,115.12 180.30,115.42 181.00,115.75 181.70,116.12 182.40,116.52 183.10,116.96 183.80,117.43 184.50,117.94 185.20,118.48 185.90,119.06 186.60,119.67 187.30,120.32 188.00,121.00 188.70,121.72 189.40,122.47 190.10,123.26 190.80,124.08 191.50,124.94 192.20,125.83 192.90,126.76 193.60,127.72 194.30,128.72 195.00,129.75 195.70,130.82 196.40,131.92 197.10,133.06 197.80,134.23 198.50,135.44 199.20,136.68 199.90,137.96 200.60,139.27 201.30,140.62 202.00,142.00 202.70,143.42 203.40,144.87 204.10,146.36 204.80,147.88 205.50,149.44 206.20,151.03 206.90,152.66 207.60,154.32 208.30,156.02 209.00,157.75 209.70,159.52 210.40,161.32 211.10,163.16 211.80,165.03 212.50,166.94 213.20,168.88 213.90,170.86 214.60,172.87 215.30,174.92 216.00,177.00 216.70,179.12 217.40,181.27 218.10,183.46 218.80,185.68 219.50,187.94 220.20,190.23 220.90,192.56 221.60,194.92 222.30,197.32 223.00,199.75 223.70,202.22 224.40,204.72 225.10,207.26 225.80,209.83 226.50,212.44 227.20,215.08 227.90,217.76 228.60,220.47 229.30,223.22 230.00,226.00 230.70,228.82 231.40,231.67 232.10,234.56 232.80,237.48 233.50,240.44 234.20,243.43 234.90,246.46 235.60,249.52 236.30,252.62 237.00,255.75 237.70,258.92 238.40,262.12 239.10,265.36 239.80,268.63 240.50,271.94 241.20,275.28 241.90,278.66 242.60,282.07 243.30,285.52 244.00,289.00 244.70,292.52 245.40,296.07 246.10,299.66 246.80,303.28 247.50,306.94 248.20,310.63 248.90,314.36 249.60,318.12 250.30,321.92 251.00,325.75 251.70,329.62 252.40,333.52 253.10,337.46 253.80,341.43 254.50,345.44 255.20,349.48 255.90,353.56 256.60,357.67 257.30,361.82 258.00,366.00 258.70,370.22 259.40,374.47 260.10,378.76 260.80,383.08 261.50,387.44 262.20,391.83 262.90,396.26 263.60,400.72 264.30,405.22 265.00,409.75 265.70,414.32 266.40,418.92 267.10,423.56 267.80,428.23 268.50,432.94 269.20,437.68 269.90,442.46 270.60,447.27 271.30,452.12 272.00,457.00 272.70,461.92 273.40,466.87 274.10,471.86 274.80,476.88 275.50,481.94 276.20,487.03 276.90,492.16 277.60,497.32 278.30,502.52 279.00,507.75 279.70,513.02 280.40,518.32 281.10,523.66 281.80,529.03 282.50,534.44 283.20,539.88 283.90,545.36 284.60,550.87 285.30,556.42 286.00,562.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"34\" y1=\"142\" x2=\"314\" y2=\"142\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<text class=\"line-label\" x=\"308\" y=\"136\" text-anchor=\"end\" font-size=\"14\" font-weight=\"bold\" fill=\"#006eb8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">h = 15</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(t = 0\\) and \\(t = 8\\)",
        "correct": false,
        "feedback": "Chose \\(t = 0\\) and \\(t = 8\\). Those are where the curve meets the t-axis, where \\(h = 0\\); here the curve must meet the line \\(h = 15\\).",
        "misconceptionId": "G9-INTERCEPT:r11-A"
      },
      {
        "text": "\\(t = 15\\)",
        "correct": false,
        "feedback": "Chose \\(t = 15\\). It reads \\(15\\) on the t-axis. The \\(15\\) is a height: go across at \\(h = 15\\) to the curve, then down.",
        "misconceptionId": "G9-GRAPHREAD:r11-B"
      },
      {
        "text": "\\(t = 3\\) and \\(t = 5\\)",
        "correct": true,
        "feedback": "Correct. The solutions are where the line \\(h = 15\\) meets the curve: \\(t = 3\\) and \\(t = 5\\)."
      },
      {
        "text": "\\(t = 4\\)",
        "correct": false,
        "feedback": "Chose \\(t = 4\\). That is the t-value of the turning point, where the curve is lowest or highest, not where it meets the line \\(h = 15\\).",
        "misconceptionId": "G9-TURNING:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for solving \\(f(x) = k\\) with a drawn curve and line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:r11-A",
        "description": "Chose \\(t = 0\\) and \\(t = 8\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Those are where the curve meets the t-axis, where \\(h = 0\\); here the curve must meet the line \\(h = 15\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:r11-B",
        "description": "Chose \\(t = 15\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads \\(15\\) on the t-axis.",
        "remediation": "The \\(15\\) is a height: go across at \\(h = 15\\) to the curve, then down."
      },
      {
        "misconceptionId": "G9-TURNING:r11-D",
        "description": "Chose \\(t = 4\\)",
        "rootCause": "Turning Point Misidentified on a Graph — That is the t-value of the turning point, where the curve is lowest or highest, not where it meets the line \\(h = 15\\).",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "The diagram shows a hanging cable drawn on a grid. What are the coordinates of its lowest point?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 456\" width=\"292\" height=\"456\" role=\"img\" aria-label=\"A hanging cable drawn on a coordinate grid with x from −6 to 2 and y from −1 to 12; the curve of the quadratic is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A hanging cable drawn on a coordinate grid with x from −6 to 2 and y from −1 to 12; the curve of the quadratic is drawn.</title>\n<text class=\"caption\" x=\"146.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">hanging cable</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"258\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"258\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"258\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"258\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"258\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"258\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"258\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"258\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"258\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"258\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"258\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"258\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"258\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"258\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"394\" x2=\"270\" y2=\"394\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,394 267,389 267,399\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"432\" x2=\"202\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,40 197,49 207,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"414\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"197\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"197\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"197\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"197\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"197\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"197\" y=\"409\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"53.13,58.00 53.60,61.08 54.30,65.68 55.00,70.25 55.70,74.78 56.40,79.28 57.10,83.74 57.80,88.17 58.50,92.56 59.20,96.92 59.90,101.24 60.60,105.53 61.30,109.78 62.00,114.00 62.70,118.18 63.40,122.33 64.10,126.44 64.80,130.52 65.50,134.56 66.20,138.57 66.90,142.54 67.60,146.48 68.30,150.38 69.00,154.25 69.70,158.08 70.40,161.88 71.10,165.64 71.80,169.37 72.50,173.06 73.20,176.72 73.90,180.34 74.60,183.93 75.30,187.48 76.00,191.00 76.70,194.48 77.40,197.93 78.10,201.34 78.80,204.72 79.50,208.06 80.20,211.37 80.90,214.64 81.60,217.88 82.30,221.08 83.00,224.25 83.70,227.38 84.40,230.48 85.10,233.54 85.80,236.57 86.50,239.56 87.20,242.52 87.90,245.44 88.60,248.33 89.30,251.18 90.00,254.00 90.70,256.78 91.40,259.53 92.10,262.24 92.80,264.92 93.50,267.56 94.20,270.17 94.90,272.74 95.60,275.28 96.30,277.78 97.00,280.25 97.70,282.68 98.40,285.08 99.10,287.44 99.80,289.77 100.50,292.06 101.20,294.32 101.90,296.54 102.60,298.73 103.30,300.88 104.00,303.00 104.70,305.08 105.40,307.13 106.10,309.14 106.80,311.12 107.50,313.06 108.20,314.97 108.90,316.84 109.60,318.68 110.30,320.48 111.00,322.25 111.70,323.98 112.40,325.68 113.10,327.34 113.80,328.97 114.50,330.56 115.20,332.12 115.90,333.64 116.60,335.13 117.30,336.58 118.00,338.00 118.70,339.38 119.40,340.73 120.10,342.04 120.80,343.32 121.50,344.56 122.20,345.77 122.90,346.94 123.60,348.08 124.30,349.18 125.00,350.25 125.70,351.28 126.40,352.28 127.10,353.24 127.80,354.17 128.50,355.06 129.20,355.92 129.90,356.74 130.60,357.53 131.30,358.28 132.00,359.00 132.70,359.68 133.40,360.33 134.10,360.94 134.80,361.52 135.50,362.06 136.20,362.57 136.90,363.04 137.60,363.48 138.30,363.88 139.00,364.25 139.70,364.58 140.40,364.88 141.10,365.14 141.80,365.37 142.50,365.56 143.20,365.72 143.90,365.84 144.60,365.93 145.30,365.98 146.00,366.00 146.70,365.98 147.40,365.93 148.10,365.84 148.80,365.72 149.50,365.56 150.20,365.37 150.90,365.14 151.60,364.88 152.30,364.58 153.00,364.25 153.70,363.88 154.40,363.48 155.10,363.04 155.80,362.57 156.50,362.06 157.20,361.52 157.90,360.94 158.60,360.33 159.30,359.68 160.00,359.00 160.70,358.28 161.40,357.53 162.10,356.74 162.80,355.92 163.50,355.06 164.20,354.17 164.90,353.24 165.60,352.28 166.30,351.28 167.00,350.25 167.70,349.18 168.40,348.08 169.10,346.94 169.80,345.77 170.50,344.56 171.20,343.32 171.90,342.04 172.60,340.73 173.30,339.38 174.00,338.00 174.70,336.58 175.40,335.13 176.10,333.64 176.80,332.12 177.50,330.56 178.20,328.97 178.90,327.34 179.60,325.68 180.30,323.98 181.00,322.25 181.70,320.48 182.40,318.68 183.10,316.84 183.80,314.97 184.50,313.06 185.20,311.12 185.90,309.14 186.60,307.13 187.30,305.08 188.00,303.00 188.70,300.88 189.40,298.73 190.10,296.54 190.80,294.32 191.50,292.06 192.20,289.77 192.90,287.44 193.60,285.08 194.30,282.68 195.00,280.25 195.70,277.78 196.40,275.28 197.10,272.74 197.80,270.17 198.50,267.56 199.20,264.92 199.90,262.24 200.60,259.53 201.30,256.78 202.00,254.00 202.70,251.18 203.40,248.33 204.10,245.44 204.80,242.52 205.50,239.56 206.20,236.57 206.90,233.54 207.60,230.48 208.30,227.38 209.00,224.25 209.70,221.08 210.40,217.88 211.10,214.64 211.80,211.37 212.50,208.06 213.20,204.72 213.90,201.34 214.60,197.93 215.30,194.48 216.00,191.00 216.70,187.48 217.40,183.93 218.10,180.34 218.80,176.72 219.50,173.06 220.20,169.37 220.90,165.64 221.60,161.88 222.30,158.08 223.00,154.25 223.70,150.38 224.40,146.48 225.10,142.54 225.80,138.57 226.50,134.56 227.20,130.52 227.90,126.44 228.60,122.33 229.30,118.18 230.00,114.00 230.70,109.78 231.40,105.53 232.10,101.24 232.80,96.92 233.50,92.56 234.20,88.17 234.90,83.74 235.60,79.28 236.30,74.78 237.00,70.25 237.70,65.68 238.40,61.08 238.87,58.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "(\\(0\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(5\\)). That is where the curve crosses the \\(y\\)-axis. The turning point is where the curve changes direction.",
        "misconceptionId": "G9-INTERCEPT:r12-A"
      },
      {
        "text": "(\\(2\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(1\\)). The \\(x\\)-coordinate has the wrong sign: the turning point is left of the \\(y\\)-axis.",
        "misconceptionId": "G9-SIGN:r12-B"
      },
      {
        "text": "(\\(−2\\), \\(1\\))",
        "correct": true,
        "feedback": "Correct. The curve turns at (\\(−2\\), \\(1\\)): \\(2\\) left of the \\(y\\)-axis and at height \\(1\\)."
      },
      {
        "text": "(\\(1\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(−2\\)). The coordinates are the wrong way round: across \\((x)\\) first, then up or down \\((y)\\).",
        "misconceptionId": "G9-ROUND:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading the turning point of a drawn quadratic.",
    "forward": "In a later chapter the gradient of a curve is found, and at a turning point it is zero.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:r12-A",
        "description": "Chose (\\(0\\), \\(5\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is where the curve crosses the \\(y\\)-axis.",
        "remediation": "The turning point is where the curve changes direction."
      },
      {
        "misconceptionId": "G9-SIGN:r12-B",
        "description": "Chose (\\(2\\), \\(1\\))",
        "rootCause": "Sign Error (Negative Numbers) — The \\(x\\)-coordinate has the wrong sign: the turning point is left of the \\(y\\)-axis.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-ROUND:r12-D",
        "description": "Chose (\\(1\\), \\(−2\\))",
        "rootCause": "Rounding or Significant Figures Error — The coordinates are the wrong way round: across \\((x)\\) first, then up or down \\((y)\\).",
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
  title: "Graphs of Curves — Core Fluency",
  subtitle: "Grade 9 · Level 1 · Core Fluency",
  description: "Quadratic, cubic, reciprocal and exponential graphs, solving equations graphically, sketching curves, and regions defined by inequalities — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: quadratic graphs; cubic, reciprocal and exponential graphs; solving equations with graphs; sketching curves; regions given by one inequality; and regions given by several inequalities. No calculator is needed. Some questions show a coordinate grid: one square is one unit on both axes. In region questions the UNWANTED side of each line is shaded, so the region you want is left clear; a solid line means the line itself is included (≤ or ≥), a broken line means it is not (&lt; or &gt;). Write the working on paper before you choose.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
