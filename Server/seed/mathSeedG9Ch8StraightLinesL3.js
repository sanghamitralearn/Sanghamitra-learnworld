// Straight Lines — Grade 9, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch08-straight-lines-level-3.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch8StraightLinesL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-8-straight-lines";
const CHAPTER_NAME = "Straight Lines";
const LEVEL = 3;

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
    "question": "On a game board with the origin at the centre, a knight is at (\\(−3\\), \\(6\\)) and a castle at (\\(7\\), \\(6\\)). How far apart are they, in squares?",
    "options": [
      {
        "text": "\\(4\\) squares",
        "correct": false,
        "feedback": "Chose \\(4\\) squares. It takes \\(3\\) from \\(7\\), ignoring the minus sign; the points are on opposite sides of the axis, so the distances to it add.",
        "misconceptionId": "G9-SIGN:w1-A"
      },
      {
        "text": "\\(11\\) squares",
        "correct": false,
        "feedback": "Chose \\(11\\) squares. It counts the grid points from one end to the other, including both ends; the distance is the number of steps, one fewer.",
        "misconceptionId": "G9-COUNT:w1-B"
      },
      {
        "text": "\\(6\\) squares",
        "correct": false,
        "feedback": "Chose \\(6\\) squares. That is the coordinate the two points share; the distance comes from the coordinates that differ.",
        "misconceptionId": "G9-RATIO:w1-C"
      },
      {
        "text": "\\(10\\) squares",
        "correct": true,
        "feedback": "Correct. The changing coordinates are \\(−3\\) and \\(7\\), so the distance is \\(7 − (−3) = 10\\)."
      }
    ],
    "retryHint": "Only one coordinate changes. Subtract the smaller value from the larger, keeping the signs.",
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w1-A",
        "description": "Chose \\(4\\) squares",
        "rootCause": "Sign Error (Negative Numbers) — It takes \\(3\\) from \\(7\\), ignoring the minus sign; the points are on opposite sides of the axis, so the distances to it add.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-COUNT:w1-B",
        "description": "Chose \\(11\\) squares",
        "rootCause": "Counting Off-By-One — It counts the grid points from one end to the other, including both ends; the distance is the number of steps, one fewer.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-RATIO:w1-C",
        "description": "Chose \\(6\\) squares",
        "rootCause": "Ratio Parts or Order Mixed Up — That is the coordinate the two points share; the distance comes from the coordinates that differ.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "From the grid in the diagram, find the equation of the rising line.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 460\" width=\"460\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 7 and y from −7 to 7; a straight line passes through (0, −3) and (1, 1).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 7 and y from −7 to 7; a straight line passes through (0, −3) and (1, 1).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"426\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"426\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"426\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"426\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"426\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"426\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"426\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"426\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"426\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"426\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"426\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"438\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,230 435,225 435,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"436\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"202\" y1=\"426\" x2=\"300\" y2=\"34\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = 4x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4x + 3\\). The constant has the wrong sign: the line crosses the \\(y\\)-axis at \\(−3\\).",
        "misconceptionId": "G9-SIGN:w2-A"
      },
      {
        "text": "\\(y = 4x − 3\\)",
        "correct": true,
        "feedback": "Correct. The line crosses the \\(y\\)-axis at \\(−3\\). For every \\(1\\) across it goes \\(4\\) up, so \\(m = 4\\): \\(y = 4x − 3\\)."
      },
      {
        "text": "\\(y = \\frac{x}{4} − 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{x}{4} − 3\\). The gradient is read as across ÷ up; it is up ÷ across.",
        "misconceptionId": "G9-SIMULT:w2-C"
      },
      {
        "text": "\\(y = −4x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = −4x − 3\\). The gradient has the wrong sign: the line rises from left to right.",
        "misconceptionId": "G9-SIGN:w2-D"
      }
    ],
    "retryHint": "Read c where the line crosses the \\(y\\)-axis, then the gradient from two grid points.",
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w2-A",
        "description": "Chose \\(y = 4x + 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — The constant has the wrong sign: the line crosses the \\(y\\)-axis at \\(−3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIMULT:w2-C",
        "description": "Chose \\(y = \\frac{x}{4} − 3\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The gradient is read as across ÷ up; it is up ÷ across.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIGN:w2-D",
        "description": "Chose \\(y = −4x − 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — The gradient has the wrong sign: the line rises from left to right.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "At which point does \\(−4x − 5y = 20\\) meet the \\(y\\)-axis?",
    "options": [
      {
        "text": "(\\(0\\), \\(−\\frac{20}{9}\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−\\frac{20}{9}\\)). It divides \\(20\\) by the sum of the coefficients; set the other variable to \\(0\\) and divide by just one coefficient.",
        "misconceptionId": "G9-DEGREE:w3-A"
      },
      {
        "text": "(\\(0\\), \\(−4\\))",
        "correct": true,
        "feedback": "Correct. On the \\(y\\)-axis \\(x = 0\\), so \\(−5y = 20\\) and \\(y = −4\\). The point is (\\(0\\), \\(−4\\))."
      },
      {
        "text": "(\\(0\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(4\\)). The sign is wrong: a negative coefficient changes the sign of the intercept.",
        "misconceptionId": "G9-SIGN:w3-C"
      },
      {
        "text": "(\\(0\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−5\\)). Its number, \\(−5\\), is where the line meets the \\(x\\)-axis; for the \\(y\\)-axis set \\(x = 0\\) and solve for \\(y\\).",
        "misconceptionId": "G9-INTERCEPT:w3-D"
      }
    ],
    "retryHint": "Set the other variable to \\(0\\), then divide by the coefficient that is left.",
    "backward": "Solving a linear equation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:w3-A",
        "description": "Chose (\\(0\\), \\(−\\frac{20}{9}\\))",
        "rootCause": "Coefficient, Term or Degree Misread — It divides \\(20\\) by the sum of the coefficients; set the other variable to \\(0\\) and divide by just one coefficient.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-SIGN:w3-C",
        "description": "Chose (\\(0\\), \\(4\\))",
        "rootCause": "Sign Error (Negative Numbers) — The sign is wrong: a negative coefficient changes the sign of the intercept.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INTERCEPT:w3-D",
        "description": "Chose (\\(0\\), \\(−5\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Its number, \\(−5\\), is where the line meets the \\(x\\)-axis; for the \\(y\\)-axis set \\(x = 0\\) and solve for \\(y\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "What is the gradient of a line perpendicular to \\(y = −3x + 1\\)?",
    "options": [
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": true,
        "feedback": "Correct. The line has gradient \\(−3\\). Turn it upside down and change the sign: \\(\\frac{1}{3}\\). Check: \\(−3 × \\frac{1}{3} = −1\\)."
      },
      {
        "text": "\\(−\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{1}{3}\\). It turns the gradient upside down but keeps its sign; the product would be \\(1\\), not \\(−1\\).",
        "misconceptionId": "G9-FRACTION:w4-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). It changes the sign but does not turn the gradient upside down.",
        "misconceptionId": "G9-FRACTION:w4-C"
      },
      {
        "text": "\\(−1\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\). That is the product the rule asks for, not the gradient: perpendicular gradients multiply to \\(−1\\), so \\(−3 × m = −1\\); divide to finish, \\(m = −1 ÷ (−3) = \\frac{1}{3}\\).",
        "misconceptionId": "G9-WRONGQ:w4-D"
      }
    ],
    "retryHint": "Flip the gradient upside down and change its sign.",
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "In a later chapter the angle a line makes with the \\(x\\)-axis is found from its gradient.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:w4-B",
        "description": "Chose \\(−\\frac{1}{3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It turns the gradient upside down but keeps its sign; the product would be \\(1\\), not \\(−1\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-FRACTION:w4-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It changes the sign but does not turn the gradient upside down.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-WRONGQ:w4-D",
        "description": "Chose \\(−1\\)",
        "rootCause": "Wrong Value Reported — That is the product the rule asks for, not the gradient: perpendicular gradients multiply to \\(−1\\), so \\(−3 × m = −1\\); divide to finish, \\(m = −1 ÷ (−3) = \\frac{1}{3}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "To get from point A to point B you move \\(4\\) units to the right and \\(5\\) units up. What is the gradient of the line AB?",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). It takes the across step away from the up step instead of dividing.",
        "misconceptionId": "G9-OPSWAP:w5-A"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). That is the change in \\(x\\) only; the gradient is the change in \\(y\\) divided by it.",
        "misconceptionId": "G9-INCOMPLETE:w5-B"
      },
      {
        "text": "\\(\\frac{5}{4}\\)",
        "correct": true,
        "feedback": "Correct. Gradient = up ÷ across = \\(5 ÷ 4 = \\frac{5}{4}\\)."
      },
      {
        "text": "\\(\\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{5}\\). It divides the change in \\(x\\) by the change in \\(y\\); the gradient is change in \\(y\\) ÷ change in \\(x\\).",
        "misconceptionId": "G9-WRONGOP:w5-D"
      }
    ],
    "retryHint": "Gradient = change in \\(y\\) ÷ change in \\(x\\), subtracting in the same order on top and bottom.",
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "In a later chapter the gradient of a straight-line graph is read as a rate of change, such as a speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:w5-A",
        "description": "Chose \\(1\\)",
        "rootCause": "Wrong Operation Substituted — It takes the across step away from the up step instead of dividing.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w5-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is the change in \\(x\\) only; the gradient is the change in \\(y\\) divided by it.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:w5-D",
        "description": "Chose \\(\\frac{4}{5}\\)",
        "rootCause": "Wrong Operation Substituted — It divides the change in \\(x\\) by the change in \\(y\\); the gradient is change in \\(y\\) ÷ change in \\(x\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "The midpoint of AB is (\\(5\\), \\(5\\)). If A is (\\(0\\), \\(−1\\)), where is B?",
    "options": [
      {
        "text": "(\\(\\frac{5}{2}\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(\\frac{5}{2}\\), \\(2\\)). That is the midpoint of the known end and the midpoint, a point between them; the other end lies beyond the midpoint.",
        "misconceptionId": "G9-TURNING:w6-A"
      },
      {
        "text": "(\\(10\\), \\(11\\))",
        "correct": true,
        "feedback": "Correct. The step from the known end to the midpoint is (\\(5\\), \\(6\\)); the same step again from the midpoint gives (\\(10\\), \\(11\\)). (Or: other end = twice the midpoint minus the known end.)"
      },
      {
        "text": "(\\(10\\), \\(9\\))",
        "correct": false,
        "feedback": "Chose (\\(10\\), \\(9\\)). A negative coordinate loses its sign when the midpoint is doubled and the known end taken away.",
        "misconceptionId": "G9-SIGN:w6-C"
      },
      {
        "text": "(\\(\\frac{15}{2}\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(\\frac{15}{2}\\), \\(8\\)). It goes only half a step past the midpoint; the other end is a whole step beyond the midpoint.",
        "misconceptionId": "G9-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "The step from A to M is the same as the step from M to B.",
    "backward": "Calculating with negative numbers, from earlier years.",
    "forward": "In a later chapter the step from one point to another is written as a column vector.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TURNING:w6-A",
        "description": "Chose (\\(\\frac{5}{2}\\), \\(2\\))",
        "rootCause": "Turning Point Misidentified on a Graph — That is the midpoint of the known end and the midpoint, a point between them; the other end lies beyond the midpoint.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-SIGN:w6-C",
        "description": "Chose (\\(10\\), \\(9\\))",
        "rootCause": "Sign Error (Negative Numbers) — A negative coordinate loses its sign when the midpoint is doubled and the known end taken away.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w6-D",
        "description": "Chose (\\(\\frac{15}{2}\\), \\(8\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It goes only half a step past the midpoint; the other end is a whole step beyond the midpoint.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "A rectangular stage on a plan has corners (\\(1\\), \\(3\\)), (\\(k\\), \\(3\\)), (\\(k\\), \\(6\\)) and (\\(1\\), \\(6\\)), in metres, with \\(k &gt; 1\\). Its area is \\(24\\) m². Find \\(k\\).",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). It divides the area by the top \\(y\\)-coordinate, \\(6\\), instead of the height, \\(3\\).",
        "misconceptionId": "G9-UNITS:w7-A"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That is the width of the rectangle. The left side is at \\(x = 1\\), so \\(k\\) is the width added to \\(1\\).",
        "misconceptionId": "G9-AREA:w7-B"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. The height is \\(6 − 3 = 3\\), so the width is \\(24 ÷ 3 = 8\\). \\(k = 1 + 8 = 9\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). It takes \\(1\\) away from the width instead of adding it.",
        "misconceptionId": "G9-OPSWAP:w7-D"
      }
    ],
    "retryHint": "Find the height from the \\(y\\)-coordinates, divide the area by it for the width, then add the width to the left \\(x\\)-coordinate.",
    "backward": "Solving a linear equation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-UNITS:w7-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Unit Conversion Error — It divides the area by the top \\(y\\)-coordinate, \\(6\\), instead of the height, \\(3\\).",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      },
      {
        "misconceptionId": "G9-AREA:w7-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — That is the width of the rectangle.",
        "remediation": "The left side is at \\(x = 1\\), so \\(k\\) is the width added to \\(1\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:w7-D",
        "description": "Chose \\(7\\)",
        "rootCause": "Wrong Operation Substituted — It takes \\(1\\) away from the width instead of adding it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "Find the equation of the line with gradient \\(4\\) through (\\(−5\\), \\(−2\\)).",
    "options": [
      {
        "text": "\\(y = 4x + 18\\)",
        "correct": true,
        "feedback": "Correct. Put (\\(−5\\), \\(−2\\)) into \\(y = 4x + c\\): \\(−2 = −20 + c\\), so \\(c = 18\\) and the line is \\(y = 4x + 18\\)."
      },
      {
        "text": "\\(y = 4x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4x − 2\\). It uses the point's \\(y\\)-coordinate as c; c is the value of \\(y\\) where \\(x = 0\\).",
        "misconceptionId": "G9-SIMULT:w8-B"
      },
      {
        "text": "\\(y = 4x − 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4x − 5\\). It uses the point's \\(x\\)-coordinate as c.",
        "misconceptionId": "G9-SIMULT:w8-C"
      },
      {
        "text": "\\(y = 4x − 22\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4x − 22\\). When \\(−20\\) is moved across the equals sign its sign is not changed.",
        "misconceptionId": "G9-SIGN:w8-D"
      }
    ],
    "retryHint": "Put the point into \\(y\\) = mx + c and solve for c.",
    "backward": "Substituting values into an equation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:w8-B",
        "description": "Chose \\(y = 4x − 2\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It uses the point's \\(y\\)-coordinate as c; c is the value of \\(y\\) where \\(x = 0\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:w8-C",
        "description": "Chose \\(y = 4x − 5\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It uses the point's \\(x\\)-coordinate as c.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIGN:w8-D",
        "description": "Chose \\(y = 4x − 22\\)",
        "rootCause": "Sign Error (Negative Numbers) — When \\(−20\\) is moved across the equals sign its sign is not changed.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "On a grid plan of a field in metres, the axes run along two edges. A path along \\(3x + 2y = 18\\) cuts off a triangular corner. Find its area.",
    "options": [
      {
        "text": "\\(\\frac{81}{2}\\) m²",
        "correct": false,
        "feedback": "Chose \\(\\frac{81}{2}\\) m². It uses the \\(y\\)-intercept for both sides of the triangle.",
        "misconceptionId": "G9-REARRANGE:d1-A"
      },
      {
        "text": "\\(162\\) m²",
        "correct": false,
        "feedback": "Chose \\(162\\) m². It uses \\(18\\) for both intercepts; each one is \\(18\\) divided by a coefficient.",
        "misconceptionId": "G9-DEGREE:d1-B"
      },
      {
        "text": "\\(27\\) m²",
        "correct": true,
        "feedback": "Correct. \\(x\\)-intercept: \\(18 ÷ 3 = 6\\); \\(y\\)-intercept: \\(18 ÷ 2 = 9\\). The triangle has sides \\(6\\) and \\(9\\) along the axes, so its area is ½ × \\(6 × 9 = 27\\)."
      },
      {
        "text": "\\(54\\) m²",
        "correct": false,
        "feedback": "Chose \\(54\\) m². It multiplies the two intercepts but forgets the half.",
        "misconceptionId": "G9-INCOMPLETE:d1-D"
      }
    ],
    "backward": "The area of rectangles and triangles, from earlier years.",
    "forward": "In a later chapter conditions such as \\(x &gt; 0\\) and \\(y &gt; 0\\) describe regions bounded by lines.",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:d1-A",
        "description": "Chose \\(\\frac{81}{2}\\) m²",
        "rootCause": "Inverse Operations Applied in Wrong Order — It uses the \\(y\\)-intercept for both sides of the triangle.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-DEGREE:d1-B",
        "description": "Chose \\(162\\) m²",
        "rootCause": "Coefficient, Term or Degree Misread — It uses \\(18\\) for both intercepts; each one is \\(18\\) divided by a coefficient.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d1-D",
        "description": "Chose \\(54\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It multiplies the two intercepts but forgets the half.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "A is (\\(2\\), \\(2\\)) and B is (\\(3\\), \\(0\\)). Which of these points lies on the straight line through A and B?",
    "options": [
      {
        "text": "(\\(5\\), \\(−4\\))",
        "correct": true,
        "feedback": "Correct. The gradient of AB is \\(−2 ÷ 1 = −2\\). From B to (\\(5\\), \\(−4\\)) the change in \\(y\\) is \\(−4\\) and the change in \\(x\\) is \\(2\\): the same gradient, so it is on the line."
      },
      {
        "text": "(\\(7\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(−2\\)). It steps from B with the gradient upside down: from B the gradient to it is \\(−2 ÷ 4 = −\\frac{1}{2}\\), not \\(−2\\).",
        "misconceptionId": "G9-FRACTION:d2-B"
      },
      {
        "text": "(\\(5\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(4\\)). It steps from B with the \\(y\\)-step the wrong way: from B the gradient to it is \\(4 ÷ 2 = 2\\), not \\(−2\\).",
        "misconceptionId": "G9-GRADIENT:d2-C"
      },
      {
        "text": "(\\(5\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(0\\)). It moves across but not up or down: from B the gradient to it is \\(0 ÷ 2 = 0\\), not \\(−2\\).",
        "misconceptionId": "G9-GRADIENT:d2-D"
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d2-B",
        "description": "Chose (\\(7\\), \\(−2\\))",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It steps from B with the gradient upside down: from B the gradient to it is \\(−2 ÷ 4 = −\\frac{1}{2}\\), not \\(−2\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-GRADIENT:d2-C",
        "description": "Chose (\\(5\\), \\(4\\))",
        "rootCause": "Gradient of a Graph Misread — It steps from B with the \\(y\\)-step the wrong way: from B the gradient to it is \\(4 ÷ 2 = 2\\), not \\(−2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-GRADIENT:d2-D",
        "description": "Chose (\\(5\\), \\(0\\))",
        "rootCause": "Gradient of a Graph Misread — It moves across but not up or down: from B the gradient to it is \\(0 ÷ 2 = 0\\), not \\(−2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "Find \\(k\\) if \\(kx + 2y = 8\\) is perpendicular to \\(y = −5x + 4\\).",
    "options": [
      {
        "text": "\\(\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{5}\\). It treats \\(k\\) itself as the gradient; first write the gradient of the line in terms of \\(k\\).",
        "misconceptionId": "G9-GRADIENT:d3-A"
      },
      {
        "text": "\\(−\\frac{2}{5}\\)",
        "correct": true,
        "feedback": "Correct. The line \\(kx + 2y = 8\\) has gradient \\(−\\frac{k}{2}\\). The other line has gradient \\(−5\\), so the gradient must be \\(\\frac{1}{5}\\). Solving gives \\(k = −\\frac{2}{5}\\)."
      },
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\). It makes the gradient \\(−\\frac{1}{5}\\), turned upside down but with the same sign.",
        "misconceptionId": "G9-FRACTION:d3-C"
      },
      {
        "text": "\\(−\\frac{1}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{1}{10}\\). It reads the gradient of \\(kx + 2y = 8\\) as \\(−2k\\) instead of \\(−\\frac{k}{2}\\), multiplying by the \\(2\\) that should divide: \\(−2k = \\frac{1}{5}\\) gives \\(k = −\\frac{1}{10}\\); rearranged, \\(y = 4 − \\frac{kx}{2}\\), so the gradient is \\(−\\frac{k}{2}\\) and \\(−\\frac{k}{2} = \\frac{1}{5}\\) gives \\(k = −\\frac{2}{5}\\).",
        "misconceptionId": "G9-SIMULT:d3-D"
      }
    ],
    "backward": "Rearranging a formula to change its subject, from Chapter 3 (Ch3).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRADIENT:d3-A",
        "description": "Chose \\(\\frac{1}{5}\\)",
        "rootCause": "Gradient of a Graph Misread — It treats \\(k\\) itself as the gradient; first write the gradient of the line in terms of \\(k\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-FRACTION:d3-C",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It makes the gradient \\(−\\frac{1}{5}\\), turned upside down but with the same sign.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-SIMULT:d3-D",
        "description": "Chose \\(−\\frac{1}{10}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It reads the gradient of \\(kx + 2y = 8\\) as \\(−2k\\) instead of \\(−\\frac{k}{2}\\), multiplying by the \\(2\\) that should divide: \\(−2k = \\frac{1}{5}\\) gives \\(k = −\\frac{1}{10}\\); rearranged, \\(y = 4 − \\frac{kx}{2}\\), so the gradient is \\(−\\frac{k}{2}\\) and \\(−\\frac{k}{2} = \\frac{1}{5}\\) gives \\(k = −\\frac{2}{5}\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "A van's delivery charge is ₹\\(112\\) for \\(4\\) km and ₹\\(148\\) for \\(6\\) km, on a straight-line rule. Find the charge for \\(12\\) km.",
    "options": [
      {
        "text": "₹\\(216\\)",
        "correct": false,
        "feedback": "Chose ₹\\(216\\). It uses the rate alone and leaves out the fixed part.",
        "misconceptionId": "G9-RATE:d4-A"
      },
      {
        "text": "₹\\(400\\)",
        "correct": false,
        "feedback": "Chose ₹\\(400\\). It takes the whole change in value as the rate per unit, without dividing by the change in input.",
        "misconceptionId": "G9-RATE:d4-B"
      },
      {
        "text": "₹\\(256\\)",
        "correct": true,
        "feedback": "Correct. Rate = \\((148 − 112) ÷ (6 − 4) = 18\\) per km; fixed part = \\(112 − 72 = 40\\). For \\(12\\): \\(18 × 12 + 40 = 256\\)."
      },
      {
        "text": "₹\\(336\\)",
        "correct": false,
        "feedback": "Chose ₹\\(336\\). It scales the first data point in proportion, as if there were no fixed part; the rule has one.",
        "misconceptionId": "G9-PROPORTION:d4-D"
      }
    ],
    "backward": "Solving a linear equation, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter the gradient of a straight-line graph is read as a rate of change, such as a speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d4-A",
        "description": "Chose ₹\\(216\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — It uses the rate alone and leaves out the fixed part.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d4-B",
        "description": "Chose ₹\\(400\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — It takes the whole change in value as the rate per unit, without dividing by the change in input.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-PROPORTION:d4-D",
        "description": "Chose ₹\\(336\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It scales the first data point in proportion, as if there were no fixed part; the rule has one.",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "ABCD is a parallelogram with its vertices in order. A is (\\(−3\\), \\(−6\\)), B is (\\(0\\), \\(−3\\)) and C is (\\(−3\\), \\(1\\)). Find D.",
    "options": [
      {
        "text": "(\\(0\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(4\\)). That completes a parallelogram in the order A, B, D, C, with A opposite the new corner; in ABCD, A is opposite C.",
        "misconceptionId": "G9-WRONGOP:d5-A"
      },
      {
        "text": "(\\(−6\\), \\(−2\\))",
        "correct": true,
        "feedback": "Correct. In ABCD the step from B to C equals the step from A to D. B to C is (\\(−3\\) across, \\(4\\) up), so D = (\\(−3\\), \\(−6\\)) moved the same way = (\\(−6\\), \\(−2\\))."
      },
      {
        "text": "(\\(0\\), \\(−10\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−10\\)). That completes a parallelogram in the order A, C, B, D, with A and B opposite each other; in ABCD, A is opposite C.",
        "misconceptionId": "G9-WRONGOP:d5-C"
      },
      {
        "text": "(\\(−6\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(−5\\)). It adds A and C but does not take B away.",
        "misconceptionId": "G9-INCOMPLETE:d5-D"
      }
    ],
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "In a later chapter the step from one point to another is written as a column vector.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d5-A",
        "description": "Chose (\\(0\\), \\(4\\))",
        "rootCause": "Wrong Operation Substituted — That completes a parallelogram in the order A, B, D, C, with A opposite the new corner; in ABCD, A is opposite C.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:d5-C",
        "description": "Chose (\\(0\\), \\(−10\\))",
        "rootCause": "Wrong Operation Substituted — That completes a parallelogram in the order A, C, B, D, with A and B opposite each other; in ABCD, A is opposite C.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d5-D",
        "description": "Chose (\\(−6\\), \\(−5\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It adds A and C but does not take B away.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "On a town grid, fire stations stand at A (\\(−4\\), \\(4\\)) and B (\\(−8\\), \\(2\\)). Every point on a certain straight line is equally far from both. What is its equation?",
    "options": [
      {
        "text": "\\(y = −2x − 4\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x − 4\\). The gradient is right, but it goes through A instead of the midpoint of AB.",
        "misconceptionId": "G9-WRONGOP:d6-A"
      },
      {
        "text": "\\(y = −2x − 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x − 5\\). The midpoint is found by halving the differences; halve the sums.",
        "misconceptionId": "G9-SIMULT:d6-B"
      },
      {
        "text": "\\(y = −2x − 9\\)",
        "correct": true,
        "feedback": "Correct. Midpoint (\\(−6\\), \\(3\\)); gradient of AB \\(\\frac{1}{2}\\), so the perpendicular gradient is \\(−2\\). Through the midpoint: \\(c = 3 − 12 = −9\\), giving \\(y = −2x − 9\\)."
      },
      {
        "text": "\\(y = −\\frac{x}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{2}\\). Its gradient is \\(−\\frac{1}{2}\\): the sign is changed but not turned upside down.",
        "misconceptionId": "G9-FRACTION:d6-D"
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "In a later chapter the perpendicular bisector of a chord is shown to pass through the centre of the circle.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d6-A",
        "description": "Chose \\(y = −2x − 4\\)",
        "rootCause": "Wrong Operation Substituted — The gradient is right, but it goes through A instead of the midpoint of AB.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIMULT:d6-B",
        "description": "Chose \\(y = −2x − 5\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The midpoint is found by halving the differences; halve the sums.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-FRACTION:d6-D",
        "description": "Chose \\(y = −\\frac{x}{2}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Its gradient is \\(−\\frac{1}{2}\\): the sign is changed but not turned upside down.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "Find the point where \\(y = −3x + 15\\) and \\(−4x + y = −6\\) intersect.",
    "options": [
      {
        "text": "(\\(−21\\), \\(78\\))",
        "correct": false,
        "feedback": "Chose (\\(−21\\), \\(78\\)). When the \\(x\\)-terms are collected, one changes sign the wrong way.",
        "misconceptionId": "G9-SIGN:d7-A"
      },
      {
        "text": "(\\(3\\), \\(18\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(18\\)). \\(x\\) is right, but \\(y\\) is worked out from the second line with the constant's sign wrong.",
        "misconceptionId": "G9-SIGN:d7-B"
      },
      {
        "text": "(\\(3\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(0\\)). It gives the \\(x\\)-value as a point on the \\(x\\)-axis; the lines meet at \\(y = 6\\).",
        "misconceptionId": "G9-OTHER:d7-C"
      },
      {
        "text": "(\\(3\\), \\(6\\))",
        "correct": true,
        "feedback": "Correct. Where they meet both equations hold: \\(−3x + 15 = 4x − 6\\), so \\(−7x = −21\\) and \\(x = 3\\); then \\(y = 6\\). The point is (\\(3\\), \\(6\\))."
      }
    ],
    "backward": "Solving simultaneous linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d7-A",
        "description": "Chose (\\(−21\\), \\(78\\))",
        "rootCause": "Sign Error (Negative Numbers) — When the \\(x\\)-terms are collected, one changes sign the wrong way.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:d7-B",
        "description": "Chose (\\(3\\), \\(18\\))",
        "rootCause": "Sign Error (Negative Numbers) — \\(x\\) is right, but \\(y\\) is worked out from the second line with the constant's sign wrong.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:d7-C",
        "description": "Chose (\\(3\\), \\(0\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — It gives the \\(x\\)-value as a point on the \\(x\\)-axis; the lines meet at \\(y = 6\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "Which two sides of triangle ABC are the same length, where A (\\(1\\), \\(5\\)), B (\\(1\\), \\(0\\)), C (\\(6\\), \\(5\\))?",
    "options": [
      {
        "text": "AB = AC",
        "correct": true,
        "feedback": "Correct. Compare the squared lengths: AB² = \\(25\\), AC² = \\(25\\), BC² = \\(50\\). So AB = AC."
      },
      {
        "text": "AC = BC",
        "correct": false,
        "feedback": "Chose \"AC = BC\". Those sides have the same \\(x\\)-difference, but both differences count: AB² = \\(25\\), AC² = \\(25\\), BC² = \\(50\\).",
        "misconceptionId": "G9-OTHER:d8-B"
      },
      {
        "text": "No two sides are equal",
        "correct": false,
        "feedback": "Chose “No two sides are equal”. It subtracts the squares instead of adding them: \\(0^{2} − 5^{2} = −25\\) for AB, \\(5^{2} − 0^{2} = 25\\) for AC and \\(5^{2} − 5^{2} = 0\\) for BC, three different numbers; add the squares, AB² = \\(25\\), AC² = \\(25\\), BC² = \\(50\\), so AB = AC.",
        "misconceptionId": "G9-OPSWAP:d8-C"
      },
      {
        "text": "AB = BC",
        "correct": false,
        "feedback": "Chose \"AB = BC\". Those sides have the same \\(y\\)-difference, but both differences count: AB² = \\(25\\), AC² = \\(25\\), BC² = \\(50\\).",
        "misconceptionId": "G9-OTHER:d8-D"
      }
    ],
    "backward": "Pythagoras' theorem, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d8-B",
        "description": "Chose AC = BC",
        "rootCause": "Not Yet Grouped (Grade 9) — Those sides have the same \\(x\\)-difference, but both differences count: AB² = \\(25\\), AC² = \\(25\\), BC² = \\(50\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OPSWAP:d8-C",
        "description": "Chose No two sides are equal",
        "rootCause": "Wrong Operation Substituted — It subtracts the squares instead of adding them: \\(0^{2} − 5^{2} = −25\\) for AB, \\(5^{2} − 0^{2} = 25\\) for AC and \\(5^{2} − 5^{2} = 0\\) for BC, three different numbers; add the squares, AB² = \\(25\\), AC² = \\(25\\), BC² = \\(50\\), so AB = AC.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d8-D",
        "description": "Chose AB = BC",
        "rootCause": "Not Yet Grouped (Grade 9) — Those sides have the same \\(y\\)-difference, but both differences count: AB² = \\(25\\), AC² = \\(25\\), BC² = \\(50\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "A dig grid in metres has its baseline along the \\(x\\)-axis. A triangular trench has corners (\\(−5\\), \\(0\\)), (\\(2\\), \\(0\\)) and (\\(−2\\), \\(−6\\)). How many square metres does it cover?",
    "options": [
      {
        "text": "\\(21\\) m²",
        "correct": true,
        "feedback": "Correct. The base lies on the \\(x\\)-axis: its length is \\(2 − (−5) = 7\\). The height is the distance of the third vertex from that line, \\(6\\). Area = ½ × \\(7 × 6 = 21\\)."
      },
      {
        "text": "\\(7\\) m²",
        "correct": false,
        "feedback": "Chose \\(7\\) m². It uses the wrong coordinate of the third vertex as the height; the height is its distance from the \\(x\\)-axis.",
        "misconceptionId": "G9-OTHER:d9-B"
      },
      {
        "text": "\\(6\\) m²",
        "correct": false,
        "feedback": "Chose \\(6\\) m². It uses the distance from \\(0\\) to one end of the base instead of the whole base.",
        "misconceptionId": "G9-WRONGOP:d9-C"
      },
      {
        "text": "\\(13\\) m²",
        "correct": false,
        "feedback": "Chose \\(13\\) m². It adds the base and the height instead of using ½ × base × height.",
        "misconceptionId": "G9-WRONGOP:d9-D"
      }
    ],
    "backward": "The area of rectangles and triangles, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d9-B",
        "description": "Chose \\(7\\) m²",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses the wrong coordinate of the third vertex as the height; the height is its distance from the \\(x\\)-axis.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:d9-C",
        "description": "Chose \\(6\\) m²",
        "rootCause": "Wrong Operation Substituted — It uses the distance from \\(0\\) to one end of the base instead of the whole base.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:d9-D",
        "description": "Chose \\(13\\) m²",
        "rootCause": "Wrong Operation Substituted — It adds the base and the height instead of using ½ × base × height.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "What value of \\(k\\) makes \\(3x + ky = 5\\) parallel to \\(y = −3x − 6\\)?",
    "options": [
      {
        "text": "\\(−1\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\). A minus sign is lost when the line is rearranged, so \\(k\\) has the wrong sign.",
        "misconceptionId": "G9-SIGN:d10-A"
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\). It treats \\(k\\) itself as the gradient; first write the gradient of the line in terms of \\(k\\).",
        "misconceptionId": "G9-GRADIENT:d10-B"
      },
      {
        "text": "\\(−9\\)",
        "correct": false,
        "feedback": "Chose \\(−9\\). That value makes the lines perpendicular, not parallel.",
        "misconceptionId": "G9-OTHER:d10-C"
      },
      {
        "text": "\\(1\\)",
        "correct": true,
        "feedback": "Correct. The line \\(3x + ky = 5\\) has gradient \\(−\\frac{3}{k}\\). The other line has gradient \\(−3\\), so the gradient must also be \\(−3\\). Solving gives \\(k = 1\\)."
      }
    ],
    "backward": "Rearranging a formula to change its subject, from Chapter 3 (Ch3).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d10-A",
        "description": "Chose \\(−1\\)",
        "rootCause": "Sign Error (Negative Numbers) — A minus sign is lost when the line is rearranged, so \\(k\\) has the wrong sign.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-GRADIENT:d10-B",
        "description": "Chose \\(−3\\)",
        "rootCause": "Gradient of a Graph Misread — It treats \\(k\\) itself as the gradient; first write the gradient of the line in terms of \\(k\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-OTHER:d10-C",
        "description": "Chose \\(−9\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That value makes the lines perpendicular, not parallel.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "A school sends \\(330\\) students on a trip in cars that carry \\(5\\) students and minibuses that carry \\(15\\). Every vehicle is full. If \\(9\\) cars are used, how many minibuses are needed?",
    "options": [
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). It adds the known part to the total instead of taking it away.",
        "misconceptionId": "G9-OPSWAP:d11-A"
      },
      {
        "text": "\\(19\\)",
        "correct": true,
        "feedback": "Correct. Let \\(n\\) be the number asked for. \\(5 × 9 + 15n = 330\\), so \\(15n = 330 − 45 = 285\\) and \\(n = 19\\)."
      },
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). It gives the \\(9\\) to the wrong size: the \\(9\\) are the ones of size \\(5\\).",
        "misconceptionId": "G9-OTHER:d11-C"
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). It divides the whole total by \\(15\\), forgetting the part already covered by the first kind, \\(9 × 5 = 45\\).",
        "misconceptionId": "G9-RATIO:d11-D"
      }
    ],
    "backward": "Substituting values into an equation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d11-A",
        "description": "Chose \\(25\\)",
        "rootCause": "Wrong Operation Substituted — It adds the known part to the total instead of taking it away.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d11-C",
        "description": "Chose \\(39\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It gives the \\(9\\) to the wrong size: the \\(9\\) are the ones of size \\(5\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-RATIO:d11-D",
        "description": "Chose \\(22\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It divides the whole total by \\(15\\), forgetting the part already covered by the first kind, \\(9 × 5 = 45\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "Quadrilateral ABCD has vertices A (\\(7\\), \\(8\\)), B (\\(−2\\), \\(2\\)), C (\\(1\\), \\(0\\)), D (\\(4\\), \\(2\\)). Which pair of its sides is parallel?",
    "options": [
      {
        "text": "AB and BC",
        "correct": false,
        "feedback": "Chose AB and BC. Gradients that are equal in size but opposite in sign slope in different directions. Their gradients are \\(\\frac{2}{3}\\) and \\(−\\frac{2}{3}\\), which are not equal, so they are not parallel.",
        "misconceptionId": "G9-SIGN:d12-A"
      },
      {
        "text": "BC and CD",
        "correct": false,
        "feedback": "Chose BC and CD. These two sides are the same length, but equal length does not make sides parallel. Their gradients are \\(−\\frac{2}{3}\\) and \\(\\frac{2}{3}\\), which are not equal, so they are not parallel.",
        "misconceptionId": "G9-GRADIENT:d12-B"
      },
      {
        "text": "BC and DA",
        "correct": false,
        "feedback": "Chose BC and DA. These sides have the same change in \\(x\\), but parallel needs the same gradient. Their gradients are \\(−\\frac{2}{3}\\) and \\(2\\), which are not equal, so they are not parallel.",
        "misconceptionId": "G9-GRADIENT:d12-C"
      },
      {
        "text": "AB and CD",
        "correct": true,
        "feedback": "Correct. Gradients: AB \\(\\frac{2}{3}\\), BC \\(−\\frac{2}{3}\\), CD \\(\\frac{2}{3}\\), DA \\(2\\). AB and CD have the same gradient, so they are parallel."
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d12-A",
        "description": "Chose AB and BC",
        "rootCause": "Sign Error (Negative Numbers) — Gradients that are equal in size but opposite in sign slope in different directions.",
        "remediation": "Their gradients are \\(\\frac{2}{3}\\) and \\(−\\frac{2}{3}\\), which are not equal, so they are not parallel."
      },
      {
        "misconceptionId": "G9-GRADIENT:d12-B",
        "description": "Chose BC and CD",
        "rootCause": "Gradient of a Graph Misread — These two sides are the same length, but equal length does not make sides parallel.",
        "remediation": "Their gradients are \\(−\\frac{2}{3}\\) and \\(\\frac{2}{3}\\), which are not equal, so they are not parallel."
      },
      {
        "misconceptionId": "G9-GRADIENT:d12-C",
        "description": "Chose BC and DA",
        "rootCause": "Gradient of a Graph Misread — These sides have the same change in \\(x\\), but parallel needs the same gradient.",
        "remediation": "Their gradients are \\(−\\frac{2}{3}\\) and \\(2\\), which are not equal, so they are not parallel."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "For which values of a does the point (\\(a − 7\\), \\(2a − 2\\)) lie in the second quadrant?",
    "options": [
      {
        "text": "\\(1 &lt; a &lt; 7\\)",
        "correct": true,
        "feedback": "Correct. In the second quadrant the \\(x\\)-coordinate is negative and the \\(y\\)-coordinate is positive: \\(a − 7 &lt; 0\\) and \\(2a − 2 &gt; 0\\). Both hold for \\(1 &lt; a &lt; 7\\)."
      },
      {
        "text": "no values of a",
        "correct": false,
        "feedback": "Chose no values of a. When the constant is moved across the inequality its sign is not changed.",
        "misconceptionId": "G9-INEQUALITY:d13-B"
      },
      {
        "text": "\\(a &gt; 7\\)",
        "correct": false,
        "feedback": "Chose \\(a &gt; 7\\). It uses the wrong sign for the \\(x\\)-coordinate, as if the point were in the neighbouring quadrant.",
        "misconceptionId": "G9-SIGN:d13-C"
      },
      {
        "text": "\\(a &lt; 7\\)",
        "correct": false,
        "feedback": "Chose \\(a &lt; 7\\). It uses only the \\(x\\)-coordinate. The \\(y\\)-coordinate must have the right sign as well, which gives a second inequality.",
        "misconceptionId": "G9-PARTIAL:d13-D"
      }
    ],
    "backward": "Solving a linear inequality, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter conditions such as \\(x &gt; 0\\) and \\(y &gt; 0\\) describe regions bounded by lines.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d13-B",
        "description": "Chose no values of a",
        "rootCause": "Inequality Direction Reversed — When the constant is moved across the inequality its sign is not changed.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-SIGN:d13-C",
        "description": "Chose \\(a &gt; 7\\)",
        "rootCause": "Sign Error (Negative Numbers) — It uses the wrong sign for the \\(x\\)-coordinate, as if the point were in the neighbouring quadrant.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-PARTIAL:d13-D",
        "description": "Chose \\(a &lt; 7\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It uses only the \\(x\\)-coordinate.",
        "remediation": "The \\(y\\)-coordinate must have the right sign as well, which gives a second inequality."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "A campsite path joins A (\\(−5\\), \\(−2\\)) and B (\\(−5\\), \\(0\\)). How far is the campfire at C (\\(−14\\), \\(−13\\)) from the middle of the path?",
    "options": [
      {
        "text": "\\(5\\sqrt{10}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\sqrt{10}\\). That is the distance to B, not to the midpoint of AB.",
        "misconceptionId": "G9-TURNING:d14-A"
      },
      {
        "text": "\\(14\\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(14\\sqrt{2}\\). The midpoint is found by halving the differences of A and B; halve their sums.",
        "misconceptionId": "G9-OTHER:d14-B"
      },
      {
        "text": "\\(15\\)",
        "correct": true,
        "feedback": "Correct. The midpoint of AB is (\\(−5\\), \\(−1\\)). From (\\(−14\\), \\(−13\\)): differences \\(−9\\) and \\(−12\\), so distance² = \\(225\\) and the distance is \\(15\\)."
      },
      {
        "text": "\\(\\sqrt{202}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{202}\\). That is the distance to A, not to the midpoint of AB.",
        "misconceptionId": "G9-TURNING:d14-D"
      }
    ],
    "backward": "Pythagoras' theorem, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TURNING:d14-A",
        "description": "Chose \\(5\\sqrt{10}\\)",
        "rootCause": "Turning Point Misidentified on a Graph — That is the distance to B, not to the midpoint of AB.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-OTHER:d14-B",
        "description": "Chose \\(14\\sqrt{2}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The midpoint is found by halving the differences of A and B; halve their sums.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-TURNING:d14-D",
        "description": "Chose \\(\\sqrt{202}\\)",
        "rootCause": "Turning Point Misidentified on a Graph — That is the distance to A, not to the midpoint of AB.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "Triangle ABC has vertices A (\\(0\\), \\(−4\\)), B (\\(5\\), \\(6\\)), C (\\(−3\\), \\(2\\)). At which vertex is the right angle?",
    "options": [
      {
        "text": "There is no right angle",
        "correct": false,
        "feedback": "Chose \"There is no right angle\". Test all three vertices: at C the gradients multiply to \\(−1\\).",
        "misconceptionId": "G9-GRADIENT:d15-A"
      },
      {
        "text": "At B",
        "correct": false,
        "feedback": "Chose \"At B\". B is an end of the longest side, AB; the right angle is opposite the longest side, at the vertex that is not on it.",
        "misconceptionId": "G9-WRONGOP:d15-B"
      },
      {
        "text": "At C",
        "correct": true,
        "feedback": "Correct. At C the sides go to B and A, with gradients \\(\\frac{1}{2}\\) and \\(−2\\). Their product is \\(−1\\), so the angle at C is a right angle."
      },
      {
        "text": "At A",
        "correct": false,
        "feedback": "Chose \"At A\". The two sides there have gradients \\(−2\\) and \\(2\\): negatives of each other, but their product is not \\(−1\\).",
        "misconceptionId": "G9-SIGN:d15-D"
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "In a later chapter the angle a line makes with the \\(x\\)-axis is found from its gradient.",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRADIENT:d15-A",
        "description": "Chose There is no right angle",
        "rootCause": "Gradient of a Graph Misread — Test all three vertices: at C the gradients multiply to \\(−1\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-WRONGOP:d15-B",
        "description": "Chose At B",
        "rootCause": "Wrong Operation Substituted — B is an end of the longest side, AB; the right angle is opposite the longest side, at the vertex that is not on it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIGN:d15-D",
        "description": "Chose At A",
        "rootCause": "Sign Error (Negative Numbers) — The two sides there have gradients \\(−2\\) and \\(2\\): negatives of each other, but their product is not \\(−1\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "Which of these points lies on the line \\(3x + 2y = 12\\)?",
    "options": [
      {
        "text": "(\\(2\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. Substitute (\\(2\\), \\(3\\)): \\(3 × 2 + 2 × 3 = 12\\), which equals \\(12\\), so it lies on the line."
      },
      {
        "text": "(\\(2\\), \\(−9\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(−9\\)). It fits the line with the constant's sign changed: \\(3 × 2 + 2 × (−9) = −12\\), not \\(12\\).",
        "misconceptionId": "G9-SIGN:d16-B"
      },
      {
        "text": "(\\(2\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(4\\)). It is one unit off the line: \\(3 × 2 + 2 × 4 = 14\\), not \\(12\\).",
        "misconceptionId": "G9-OTHER:d16-C"
      },
      {
        "text": "(\\(3\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(2\\)). Its coordinates are the right numbers in the wrong order: \\(3 × 3 + 2 × 2 = 13\\), not \\(12\\).",
        "misconceptionId": "G9-OTHER:d16-D"
      }
    ],
    "backward": "Substituting values into an equation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d16-B",
        "description": "Chose (\\(2\\), \\(−9\\))",
        "rootCause": "Sign Error (Negative Numbers) — It fits the line with the constant's sign changed: \\(3 × 2 + 2 × (−9) = −12\\), not \\(12\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:d16-C",
        "description": "Chose (\\(2\\), \\(4\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — It is one unit off the line: \\(3 × 2 + 2 × 4 = 14\\), not \\(12\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d16-D",
        "description": "Chose (\\(3\\), \\(2\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — Its coordinates are the right numbers in the wrong order: \\(3 × 3 + 2 × 2 = 13\\), not \\(12\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "A is (\\(0\\), \\(−2\\)), B is (\\(−2\\), \\(2\\)) and C is (\\(4\\), \\(0\\)). What is the equation of the line joining A to the midpoint of BC?",
    "options": [
      {
        "text": "\\(y = 2x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x − 2\\). It adds the coordinates of the two ends but does not halve them.",
        "misconceptionId": "G9-INCOMPLETE:d17-A"
      },
      {
        "text": "\\(y = 3x − 2\\)",
        "correct": true,
        "feedback": "Correct. The midpoint of BC is (\\(1\\), \\(1\\)). The gradient from A (\\(0\\), \\(−2\\)) to it is \\(3\\), so the line is \\(y = 3x − 2\\)."
      },
      {
        "text": "\\(y = \\frac{x}{3} − 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{x}{3} − 2\\). The midpoint is found by halving the differences of the coordinates; it is found by halving their sums.",
        "misconceptionId": "G9-SIMULT:d17-C"
      },
      {
        "text": "\\(y = −\\frac{x}{3} + \\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{3} + \\frac{4}{3}\\). That is the line along the side BC itself.",
        "misconceptionId": "G9-SIMULT:d17-D"
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d17-A",
        "description": "Chose \\(y = 2x − 2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It adds the coordinates of the two ends but does not halve them.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIMULT:d17-C",
        "description": "Chose \\(y = \\frac{x}{3} − 2\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The midpoint is found by halving the differences of the coordinates; it is found by halving their sums.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d17-D",
        "description": "Chose \\(y = −\\frac{x}{3} + \\frac{4}{3}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — That is the line along the side BC itself.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "Deepa finds the gradient of the line through A (\\(−1\\), \\(−5\\)) and B (\\(0\\), \\(5\\)). Step 1: change in \\(y\\) from A to \\(B = 5 − (−5) = 10\\); Step 2: change in \\(x\\) from A to \\(B = 0 − (−1) = 1\\); Step 3: gradient = change in \\(x\\) ÷ change in \\(y = 1 ÷ 10 = \\frac{1}{10}\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is right: it takes B's \\(y\\)-coordinate minus A's, the change from A to B. The first mistake is in Step 3: the gradient is change in \\(y\\) ÷ change in \\(x\\), but this divides the change in \\(x\\) by the change in \\(y\\).",
        "misconceptionId": "G9-SIGN:d18-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 3 uses the wrong method: the gradient is change in \\(y\\) ÷ change in \\(x\\), but this divides the change in \\(x\\) by the change in \\(y\\).",
        "misconceptionId": "G9-INCOMPLETE:d18-B"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: the gradient is change in \\(y\\) ÷ change in \\(x\\), but this divides the change in \\(x\\) by the change in \\(y\\)."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is right: it takes B's \\(x\\)-coordinate minus A's, the same order as Step 1. The first mistake is in Step 3: the gradient is change in \\(y\\) ÷ change in \\(x\\), but this divides the change in \\(x\\) by the change in \\(y\\).",
        "misconceptionId": "G9-SIGN:d18-D"
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d18-A",
        "description": "Chose Step 1",
        "rootCause": "Sign Error (Negative Numbers) — Step 1 is right: it takes B's \\(y\\)-coordinate minus A's, the change from A to B.",
        "remediation": "The first mistake is in Step 3: the gradient is change in \\(y\\) ÷ change in \\(x\\), but this divides the change in \\(x\\) by the change in \\(y\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d18-B",
        "description": "Chose There is no mistake",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 3 uses the wrong method: the gradient is change in \\(y\\) ÷ change in \\(x\\), but this divides the change in \\(x\\) by the change in \\(y\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIGN:d18-D",
        "description": "Chose Step 2",
        "rootCause": "Sign Error (Negative Numbers) — Step 2 is right: it takes B's \\(x\\)-coordinate minus A's, the same order as Step 1.",
        "remediation": "The first mistake is in Step 3: the gradient is change in \\(y\\) ÷ change in \\(x\\), but this divides the change in \\(x\\) by the change in \\(y\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "Chetan finds the equation of the line through A (\\(3\\), \\(6\\)) and B (\\(5\\), \\(2\\)). Step 1: gradient = \\((2 − 6) ÷ (5 − 3) = −2\\); Step 2: put A into \\(y = −2x + c\\): \\(3 = −2 × 6 + c\\); Step 3: \\(c = 3 − (−12) = 15\\), so the line is \\(y = −2x + 15\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 2 uses the wrong method: A has \\(x = 3\\) and \\(y = 6\\), but they are substituted the wrong way round.",
        "misconceptionId": "G9-ROUND:d19-A"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is right: it subtracts in the same order on top and bottom (B minus A). The first mistake is in Step 2: A has \\(x = 3\\) and \\(y = 6\\), but they are substituted the wrong way round.",
        "misconceptionId": "G9-FRACTION:d19-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is where the wrong answer first shows, but it does the right thing with the value it is given; that value is already wrong, because in Step 2 A has \\(x = 3\\) and \\(y = 6\\), but they are substituted the wrong way round.",
        "misconceptionId": "G9-ROUND:d19-C"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 2: A has \\(x = 3\\) and \\(y = 6\\), but they are substituted the wrong way round."
      }
    ],
    "backward": "Substituting values into an equation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d19-A",
        "description": "Chose There is no mistake",
        "rootCause": "Rounding or Significant Figures Error — Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 2 uses the wrong method: A has \\(x = 3\\) and \\(y = 6\\), but they are substituted the wrong way round.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-FRACTION:d19-B",
        "description": "Chose Step 1",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Step 1 is right: it subtracts in the same order on top and bottom (B minus A).",
        "remediation": "The first mistake is in Step 2: A has \\(x = 3\\) and \\(y = 6\\), but they are substituted the wrong way round."
      },
      {
        "misconceptionId": "G9-ROUND:d19-C",
        "description": "Chose Step 3",
        "rootCause": "Rounding or Significant Figures Error — Step 3 is where the wrong answer first shows, but it does the right thing with the value it is given; that value is already wrong, because in Step 2 A has \\(x = 3\\) and \\(y = 6\\), but they are substituted the wrong way round.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "From the edge of a roof to its ridge the roof rises \\(120\\) cm while covering \\(1.6\\) m horizontally. Find its gradient.",
    "options": [
      {
        "text": "\\(\\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{3}\\). It divides the horizontal distance by the height change; the gradient is rise ÷ run.",
        "misconceptionId": "G9-WRONGOP:d20-A"
      },
      {
        "text": "\\(\\frac{6}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{5}\\). That is just the rise in metres; it has to be divided by the run.",
        "misconceptionId": "G9-GRADIENT:d20-B"
      },
      {
        "text": "\\(\\frac{3}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{7}\\). It divides the rise by the rise plus the run; the run is the horizontal distance alone.",
        "misconceptionId": "G9-WRONGOP:d20-C"
      },
      {
        "text": "\\(\\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. Use the same unit: \\(120\\) cm = \\(\\frac{6}{5}\\) m. Gradient = rise ÷ run = \\(\\frac{6}{5} ÷ \\frac{8}{5} = \\frac{3}{4}\\)."
      }
    ],
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "In a later chapter the angle a line makes with the \\(x\\)-axis is found from its gradient.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d20-A",
        "description": "Chose \\(\\frac{4}{3}\\)",
        "rootCause": "Wrong Operation Substituted — It divides the horizontal distance by the height change; the gradient is rise ÷ run.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-GRADIENT:d20-B",
        "description": "Chose \\(\\frac{6}{5}\\)",
        "rootCause": "Gradient of a Graph Misread — That is just the rise in metres; it has to be divided by the run.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-WRONGOP:d20-C",
        "description": "Chose \\(\\frac{3}{7}\\)",
        "rootCause": "Wrong Operation Substituted — It divides the rise by the rise plus the run; the run is the horizontal distance alone.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "Here is how Kiran tests whether \\(y = −2x − 3\\) and \\(3x + y = 2\\) are perpendicular. Step 1: the gradient of \\(y = −2x − 3\\) is \\(−2\\); Step 2: the gradient of \\(3x + y = 2\\) is \\(−3\\); Step 3: \\(−2 × (−3) = 6\\), so the lines are not perpendicular, because perpendicular gradients multiply to \\(1\\). Which step contains the first error?",
    "options": [
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: perpendicular gradients multiply to \\(−1\\), not \\(1\\). Kiran’s answer happens to be right — \\(6\\) is not \\(−1\\) either — but the test he used is wrong."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is right: it reads the number multiplying \\(x\\). The first mistake is in Step 3: perpendicular gradients multiply to \\(−1\\), not \\(1\\).",
        "misconceptionId": "G9-STEP:d21-B"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 3 uses the wrong method: perpendicular gradients multiply to \\(−1\\), not \\(1\\).",
        "misconceptionId": "G9-INCOMPLETE:d21-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is right: it rearranges \\(3x + y = 2\\) to find its gradient. The first mistake is in Step 3: perpendicular gradients multiply to \\(−1\\), not \\(1\\).",
        "misconceptionId": "G9-STEP:d21-D"
      }
    ],
    "backward": "Rearranging a formula to change its subject, from Chapter 3 (Ch3).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d21-B",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is right: it reads the number multiplying \\(x\\).",
        "remediation": "The first mistake is in Step 3: perpendicular gradients multiply to \\(−1\\), not \\(1\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d21-C",
        "description": "Chose There is no mistake",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 3 uses the wrong method: perpendicular gradients multiply to \\(−1\\), not \\(1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-STEP:d21-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is right: it rearranges \\(3x + y = 2\\) to find its gradient.",
        "remediation": "The first mistake is in Step 3: perpendicular gradients multiply to \\(−1\\), not \\(1\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "What is the distance between (\\(−5\\), \\(−4\\)) and (\\(1\\), \\(−10\\)), in simplest surd form?",
    "options": [
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). That is the length squared; take its square root and then simplify the surd.",
        "misconceptionId": "G9-SURD:d22-A"
      },
      {
        "text": "\\(36\\sqrt{2}\\)",
        "correct": false,
        "feedback": "Chose \\(36\\sqrt{2}\\). It takes out the square factor \\(36\\) without square-rooting it: \\(\\sqrt{36} = 6\\), so \\(\\sqrt{72} = 6\\sqrt{2}\\).",
        "misconceptionId": "G9-INCOMPLETE:d22-B"
      },
      {
        "text": "\\(6\\sqrt{2}\\)",
        "correct": true,
        "feedback": "Correct. Length² = \\(6^{2} + 6^{2} = 72\\). \\(72 = 36 × 2\\), so \\(\\sqrt{72} = \\sqrt{36} × \\sqrt{2} = 6\\sqrt{2}\\)."
      },
      {
        "text": "\\(6\\sqrt{6}\\)",
        "correct": false,
        "feedback": "Chose \\(6\\sqrt{6}\\). It writes \\(\\sqrt{6^{2} + 6^{2}}\\) as \\(6\\sqrt{6}\\), as if part of the root could be taken out of a sum.",
        "misconceptionId": "G9-RATIO:d22-D"
      }
    ],
    "backward": "Simplifying surds, from Chapter 1 (Ch1).",
    "forward": "In a later chapter Pythagoras' theorem is used to find lengths inside three-dimensional shapes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:d22-A",
        "description": "Chose \\(72\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — That is the length squared; take its square root and then simplify the surd.",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d22-B",
        "description": "Chose \\(36\\sqrt{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It takes out the square factor \\(36\\) without square-rooting it: \\(\\sqrt{36} = 6\\), so \\(\\sqrt{72} = 6\\sqrt{2}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-RATIO:d22-D",
        "description": "Chose \\(6\\sqrt{6}\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It writes \\(\\sqrt{6^{2} + 6^{2}}\\) as \\(6\\sqrt{6}\\), as if part of the root could be taken out of a sum.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "A bridge designer draws a straight cable on a grid, shown in the diagram. Which is the equation of its line?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 484\" width=\"460\" height=\"484\" role=\"img\" aria-label=\"A bridge design drawn on a coordinate grid with x from −7 to 7 and y from −7 to 7; a straight line passes through (0, −1) and (1, −4).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A bridge design drawn on a coordinate grid with x from −7 to 7 and y from −7 to 7; a straight line passes through (0, −1) and (1, −4).</title>\n<text class=\"caption\" x=\"230.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">bridge design</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"58\" x2=\"314\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"58\" x2=\"342\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"58\" x2=\"370\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"58\" x2=\"398\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"58\" x2=\"426\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"426\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"426\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"426\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"426\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"426\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"426\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"426\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"426\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"426\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"426\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"426\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"426\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"426\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"426\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"426\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"254\" x2=\"438\" y2=\"254\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,254 435,249 435,259\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"460\" x2=\"230\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,40 225,49 235,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"274\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"269\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"155.33\" y1=\"58\" x2=\"286\" y2=\"450\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = 3x − 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x − 1\\). Its gradient has the wrong sign: the line falls from left to right.",
        "misconceptionId": "G9-SIGN:d23-A"
      },
      {
        "text": "\\(y = −3x − 1\\)",
        "correct": true,
        "feedback": "Correct. The line crosses the \\(y\\)-axis at \\(−1\\), so \\(c = −1\\). Moving \\(1\\) across it goes \\(3\\) down, so \\(m = −3\\): \\(y = −3x − 1\\)."
      },
      {
        "text": "\\(y = −x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = −x − 3\\). It swaps the gradient and the \\(y\\)-intercept.",
        "misconceptionId": "G9-SWAP:d23-C"
      },
      {
        "text": "\\(y = −3x − \\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(y = −3x − \\frac{1}{3}\\). Its constant is where the line crosses the \\(x\\)-axis; c is where it crosses the \\(y\\)-axis.",
        "misconceptionId": "G9-SIMULT:d23-D"
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d23-A",
        "description": "Chose \\(y = 3x − 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — Its gradient has the wrong sign: the line falls from left to right.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SWAP:d23-C",
        "description": "Chose \\(y = −x − 3\\)",
        "rootCause": "Values Swapped (Order Confused) — It swaps the gradient and the \\(y\\)-intercept.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-SIMULT:d23-D",
        "description": "Chose \\(y = −3x − \\frac{1}{3}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Its constant is where the line crosses the \\(x\\)-axis; c is where it crosses the \\(y\\)-axis.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "A square has its sides on grid lines. Three of its corners are (\\(−6\\), \\(−5\\)), (\\(−3\\), \\(−5\\)) and (\\(−6\\), \\(−2\\)). Where is the fourth corner?",
    "options": [
      {
        "text": "(\\(3\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−2\\)). It writes the length of the side as the \\(x\\)-coordinate: the side from (\\(−6\\), \\(−5\\)) to (\\(−3\\), \\(−5\\)) is \\(−3 − (−6) = 3\\) units long, so \\(3\\) is recorded instead of the position it reaches; the corner lines up vertically with (\\(−3\\), \\(−5\\)), so \\(x = −3\\), giving (\\(−3\\), \\(−2\\)).",
        "misconceptionId": "G9-WRONGOP:d24-A"
      },
      {
        "text": "(\\(−2\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(−3\\)). The right numbers are in the wrong order: the missing corner has the \\(x\\)-coordinate \\(−3\\) and the \\(y\\)-coordinate \\(−2\\).",
        "misconceptionId": "G9-OTHER:d24-B"
      },
      {
        "text": "(\\(−3\\), \\(−2\\))",
        "correct": true,
        "feedback": "Correct. The fourth corner lines up vertically with (\\(−3\\), \\(−5\\)), so its \\(x\\)-coordinate is \\(−3\\), and horizontally with (\\(−6\\), \\(−2\\)), so its \\(y\\)-coordinate is \\(−2\\): (\\(−3\\), \\(−2\\))."
      },
      {
        "text": "(\\(−9\\), \\(−7\\))",
        "correct": false,
        "feedback": "Chose (\\(−9\\), \\(−7\\)). It adds the two neighbouring corners coordinate by coordinate: \\(−3 + (−6) = −9\\) and \\(−5 + (−2) = −7\\); the missing corner takes one whole coordinate from each neighbour, \\(x = −3\\) and \\(y = −2\\), giving (\\(−3\\), \\(−2\\)).",
        "misconceptionId": "G9-WRONGOP:d24-D"
      }
    ],
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d24-A",
        "description": "Chose (\\(3\\), \\(−2\\))",
        "rootCause": "Wrong Operation Substituted — It writes the length of the side as the \\(x\\)-coordinate: the side from (\\(−6\\), \\(−5\\)) to (\\(−3\\), \\(−5\\)) is \\(−3 − (−6) = 3\\) units long, so \\(3\\) is recorded instead of the position it reaches; the corner lines up vertically with (\\(−3\\), \\(−5\\)), so \\(x = −3\\), giving (\\(−3\\), \\(−2\\)).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d24-B",
        "description": "Chose (\\(−2\\), \\(−3\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — The right numbers are in the wrong order: the missing corner has the \\(x\\)-coordinate \\(−3\\) and the \\(y\\)-coordinate \\(−2\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:d24-D",
        "description": "Chose (\\(−9\\), \\(−7\\))",
        "rootCause": "Wrong Operation Substituted — It adds the two neighbouring corners coordinate by coordinate: \\(−3 + (−6) = −9\\) and \\(−5 + (−2) = −7\\); the missing corner takes one whole coordinate from each neighbour, \\(x = −3\\) and \\(y = −2\\), giving (\\(−3\\), \\(−2\\)).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "The point (\\(k + 7\\), \\(−5 − k\\)) is somewhere inside the first quadrant. Which inequality gives every possible value of \\(k\\)?",
    "options": [
      {
        "text": "\\(k &gt; −5\\)",
        "correct": false,
        "feedback": "Chose \\(k &gt; −5\\). The inequality from the \\(y\\)-coordinate points the wrong way.",
        "misconceptionId": "G9-INEQUALITY:r1-A"
      },
      {
        "text": "no values of \\(k\\)",
        "correct": false,
        "feedback": "Chose no values of \\(k\\). When the constant is moved across the inequality its sign is not changed.",
        "misconceptionId": "G9-INEQUALITY:r1-B"
      },
      {
        "text": "\\(−7 ≤ k ≤ −5\\)",
        "correct": false,
        "feedback": "Chose \\(−7 ≤ k ≤ −5\\). At the end values one coordinate is \\(0\\), so the point is on an axis, not in the quadrant.",
        "misconceptionId": "G9-INEQUALITY:r1-C"
      },
      {
        "text": "\\(−7 &lt; k &lt; −5\\)",
        "correct": true,
        "feedback": "Correct. In the first quadrant the \\(x\\)-coordinate is positive and the \\(y\\)-coordinate is positive: \\(k + 7 &gt; 0\\) and \\(−5 − k &gt; 0\\). Both hold for \\(−7 &lt; k &lt; −5\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the values that keep a point in a given quadrant.",
    "forward": "In a later chapter conditions such as \\(x &gt; 0\\) and \\(y &gt; 0\\) describe regions bounded by lines.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:r1-A",
        "description": "Chose \\(k &gt; −5\\)",
        "rootCause": "Inequality Direction Reversed — The inequality from the \\(y\\)-coordinate points the wrong way.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:r1-B",
        "description": "Chose no values of \\(k\\)",
        "rootCause": "Inequality Direction Reversed — When the constant is moved across the inequality its sign is not changed.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:r1-C",
        "description": "Chose \\(−7 ≤ k ≤ −5\\)",
        "rootCause": "Inequality Direction Reversed — At the end values one coordinate is \\(0\\), so the point is on an axis, not in the quadrant.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "What is the area of the triangle formed by the line \\(6x + 2y = 24\\) and the two axes?",
    "options": [
      {
        "text": "\\(8\\) square units",
        "correct": false,
        "feedback": "Chose \\(8\\) square units. It uses the \\(x\\)-intercept for both sides of the triangle.",
        "misconceptionId": "G9-REARRANGE:r2-A"
      },
      {
        "text": "\\(24\\) square units",
        "correct": true,
        "feedback": "Correct. \\(x\\)-intercept: \\(24 ÷ 6 = 4\\); \\(y\\)-intercept: \\(24 ÷ 2 = 12\\). The triangle has sides \\(4\\) and \\(12\\) along the axes, so its area is ½ × \\(4 × 12 = 24\\)."
      },
      {
        "text": "\\(288\\) square units",
        "correct": false,
        "feedback": "Chose \\(288\\) square units. It uses \\(24\\) for both intercepts; each one is \\(24\\) divided by a coefficient.",
        "misconceptionId": "G9-DEGREE:r2-C"
      },
      {
        "text": "\\(16\\) square units",
        "correct": false,
        "feedback": "Chose \\(16\\) square units. It adds the two intercepts; the area is ½ × base × height.",
        "misconceptionId": "G9-WRONGOP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the area of the triangle a line makes with the axes.",
    "forward": "In a later chapter conditions such as \\(x &gt; 0\\) and \\(y &gt; 0\\) describe regions bounded by lines.",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:r2-A",
        "description": "Chose \\(8\\) square units",
        "rootCause": "Inverse Operations Applied in Wrong Order — It uses the \\(x\\)-intercept for both sides of the triangle.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-DEGREE:r2-C",
        "description": "Chose \\(288\\) square units",
        "rootCause": "Coefficient, Term or Degree Misread — It uses \\(24\\) for both intercepts; each one is \\(24\\) divided by a coefficient.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-WRONGOP:r2-D",
        "description": "Chose \\(16\\) square units",
        "rootCause": "Wrong Operation Substituted — It adds the two intercepts; the area is ½ × base × height.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "Priya rearranges \\(2x + 3y = 9\\) to find the gradient and \\(y\\)-intercept. Step 1: \\(3y = 9 − 2x\\); Step 2: \\(y = 3 − \\frac{2x}{3}\\); Step 3: so the gradient is \\(−\\frac{2}{3}\\) and the \\(y\\)-intercept is \\(3\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is right: it divides every term by \\(3\\). Every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G9-PARTIAL:r3-A"
      },
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is right: Step 1 takes \\(2x\\) away from both sides; Step 2 divides every term by \\(3\\); Step 3 reads the gradient from the \\(x\\)-term and the intercept from the constant. There is no mistake."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is right: it reads the gradient from the \\(x\\)-term and the intercept from the constant. Every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G9-STEP:r3-C"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is right: it takes \\(2x\\) away from both sides. Every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G9-REARRANGE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a learner's equation of a line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:r3-A",
        "description": "Chose Step 2",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Step 2 is right: it divides every term by \\(3\\).",
        "remediation": "Every step follows from the one before, so there is no mistake."
      },
      {
        "misconceptionId": "G9-STEP:r3-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is right: it reads the gradient from the \\(x\\)-term and the intercept from the constant.",
        "remediation": "Every step follows from the one before, so there is no mistake."
      },
      {
        "misconceptionId": "G9-REARRANGE:r3-D",
        "description": "Chose Step 1",
        "rootCause": "Inverse Operations Applied in Wrong Order — Step 1 is right: it takes \\(2x\\) away from both sides.",
        "remediation": "Every step follows from the one before, so there is no mistake."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "Here is how Asha finds the line through (\\(−5\\), \\(−1\\)) perpendicular to \\(x + 4y = 16\\). Step 1: the gradient of \\(x + 4y = 16\\) is \\(−\\frac{1}{4}\\); Step 2: so the perpendicular gradient is \\(4\\); Step 3: \\(−1 = −20 + c\\) gives \\(c = 19\\), so the line is \\(y = 4x + 19\\). Which step contains the first error?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is right: it turns the gradient upside down and changes its sign. Every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G9-FRACTION:r4-A"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is right: it substitutes the point to find c. Every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G9-STEP:r4-B"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is right: it rearranges to \\(y\\) = mx + c, giving \\(−\\frac{1}{4}\\). Every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G9-SIMULT:r4-C"
      },
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is right: Step 1 rearranges to \\(y\\) = mx + c, giving \\(−\\frac{1}{4}\\); Step 2 turns the gradient upside down and changes its sign; Step 3 substitutes the point to find c. There is no mistake."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a learner's perpendicular working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:r4-A",
        "description": "Chose Step 2",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Step 2 is right: it turns the gradient upside down and changes its sign.",
        "remediation": "Every step follows from the one before, so there is no mistake."
      },
      {
        "misconceptionId": "G9-STEP:r4-B",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is right: it substitutes the point to find c.",
        "remediation": "Every step follows from the one before, so there is no mistake."
      },
      {
        "misconceptionId": "G9-SIMULT:r4-C",
        "description": "Chose Step 1",
        "rootCause": "Simultaneous Equations Substitution Error — Step 1 is right: it rearranges to \\(y\\) = mx + c, giving \\(−\\frac{1}{4}\\).",
        "remediation": "Every step follows from the one before, so there is no mistake."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "A zoo plan shows an entrance A (\\(1\\), \\(−5\\)) and a wall BC from (\\(3\\), \\(−6\\)) to (\\(1\\), \\(8\\)). Find the equation of the straight path from A to the midpoint of BC.",
    "options": [
      {
        "text": "\\(y = 6x − 11\\)",
        "correct": true,
        "feedback": "Correct. The midpoint of BC is (\\(2\\), \\(1\\)). The gradient from A (\\(1\\), \\(−5\\)) to it is \\(6\\), so the line is \\(y = 6x − 11\\)."
      },
      {
        "text": "\\(y = \\frac{x}{6} − \\frac{31}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{x}{6} − \\frac{31}{6}\\). The gradient is upside down: change in \\(x\\) ÷ change in \\(y\\).",
        "misconceptionId": "G9-FRACTION:r5-B"
      },
      {
        "text": "\\(y = 6x − 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = 6x − 5\\). The gradient is right, but c is taken as the \\(y\\)-coordinate of A; c is the value of \\(y\\) where \\(x = 0\\).",
        "misconceptionId": "G9-SIMULT:r5-C"
      },
      {
        "text": "\\(y = −\\frac{x}{2} − \\frac{9}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{2} − \\frac{9}{2}\\). That line goes to B, the end of the side, not to the middle of it.",
        "misconceptionId": "G9-SIMULT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the equation of a line through a vertex and a midpoint.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:r5-B",
        "description": "Chose \\(y = \\frac{x}{6} − \\frac{31}{6}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — The gradient is upside down: change in \\(x\\) ÷ change in \\(y\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-SIMULT:r5-C",
        "description": "Chose \\(y = 6x − 5\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The gradient is right, but c is taken as the \\(y\\)-coordinate of A; c is the value of \\(y\\) where \\(x = 0\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:r5-D",
        "description": "Chose \\(y = −\\frac{x}{2} − \\frac{9}{2}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — That line goes to B, the end of the side, not to the middle of it.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "The corners of an orchard on a map grid, in order, are P (\\(1\\), \\(0\\)), Q (\\(3\\), \\(1\\)), R (\\(4\\), \\(4\\)), S (\\(0\\), \\(2\\)). Which pair of its edges is parallel?",
    "options": [
      {
        "text": "PQ and QR",
        "correct": false,
        "feedback": "Chose PQ and QR. These sides meet at a corner, so they cannot be parallel. Their gradients are \\(\\frac{1}{2}\\) and \\(3\\), which are not equal, so they are not parallel.",
        "misconceptionId": "G9-GRADIENT:r6-A"
      },
      {
        "text": "QR and SP",
        "correct": false,
        "feedback": "Chose QR and SP. These sides have the same change in \\(x\\), but parallel needs the same gradient. Their gradients are \\(3\\) and \\(−2\\), which are not equal, so they are not parallel.",
        "misconceptionId": "G9-GRADIENT:r6-B"
      },
      {
        "text": "PQ and SP",
        "correct": false,
        "feedback": "Chose PQ and SP. These two sides are the same length, but equal length does not make sides parallel. Their gradients are \\(\\frac{1}{2}\\) and \\(−2\\), which are not equal, so they are not parallel.",
        "misconceptionId": "G9-GRADIENT:r6-C"
      },
      {
        "text": "PQ and RS",
        "correct": true,
        "feedback": "Correct. Gradients: PQ \\(\\frac{1}{2}\\), QR \\(3\\), RS \\(\\frac{1}{2}\\), SP \\(−2\\). PQ and RS have the same gradient, so they are parallel."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for using gradients to find parallel sides of a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRADIENT:r6-A",
        "description": "Chose PQ and QR",
        "rootCause": "Gradient of a Graph Misread — These sides meet at a corner, so they cannot be parallel.",
        "remediation": "Their gradients are \\(\\frac{1}{2}\\) and \\(3\\), which are not equal, so they are not parallel."
      },
      {
        "misconceptionId": "G9-GRADIENT:r6-B",
        "description": "Chose QR and SP",
        "rootCause": "Gradient of a Graph Misread — These sides have the same change in \\(x\\), but parallel needs the same gradient.",
        "remediation": "Their gradients are \\(3\\) and \\(−2\\), which are not equal, so they are not parallel."
      },
      {
        "misconceptionId": "G9-GRADIENT:r6-C",
        "description": "Chose PQ and SP",
        "rootCause": "Gradient of a Graph Misread — These two sides are the same length, but equal length does not make sides parallel.",
        "remediation": "Their gradients are \\(\\frac{1}{2}\\) and \\(−2\\), which are not equal, so they are not parallel."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "A is (\\(−1\\), \\(−1\\)) and B is (\\(1\\), \\(5\\)). What is the equation of the perpendicular bisector of AB?",
    "options": [
      {
        "text": "\\(y = −\\frac{x}{3} − 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{3} − 2\\). The gradient \\(−\\frac{1}{3}\\) is right, but the midpoint goes in with the wrong sign: writing \\(y + 2 = −\\frac{1}{3(x − 0)}\\) gives \\(y = −\\frac{x}{3} − 2\\); the point-slope form subtracts the point’s coordinates, \\(y − 2 = −\\frac{1}{3(x − 0)}\\), so \\(y = −\\frac{x}{3} + 2\\).",
        "misconceptionId": "G9-SIMULT:r7-A"
      },
      {
        "text": "\\(y = −3x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = −3x + 2\\). Its gradient is \\(−3\\): the sign is changed but not turned upside down.",
        "misconceptionId": "G9-FRACTION:r7-B"
      },
      {
        "text": "\\(y = 3x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x + 2\\). It uses the gradient of AB itself, so it runs along AB instead of across it.",
        "misconceptionId": "G9-WRONGOP:r7-C"
      },
      {
        "text": "\\(y = −\\frac{x}{3} + 2\\)",
        "correct": true,
        "feedback": "Correct. Midpoint (\\(0\\), \\(2\\)); gradient of AB \\(3\\), so the perpendicular gradient is \\(−\\frac{1}{3}\\). Through the midpoint: \\(c = 2 − 0 = 2\\), giving \\(y = −\\frac{x}{3} + 2\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the perpendicular bisector of a segment.",
    "forward": "In a later chapter the perpendicular bisector of a chord is shown to pass through the centre of the circle.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r7-A",
        "description": "Chose \\(y = −\\frac{x}{3} − 2\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The gradient \\(−\\frac{1}{3}\\) is right, but the midpoint goes in with the wrong sign: writing \\(y + 2 = −\\frac{1}{3(x − 0)}\\) gives \\(y = −\\frac{x}{3} − 2\\); the point-slope form subtracts the point’s coordinates, \\(y − 2 = −\\frac{1}{3(x − 0)}\\), so \\(y = −\\frac{x}{3} + 2\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-FRACTION:r7-B",
        "description": "Chose \\(y = −3x + 2\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — Its gradient is \\(−3\\): the sign is changed but not turned upside down.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-WRONGOP:r7-C",
        "description": "Chose \\(y = 3x + 2\\)",
        "rootCause": "Wrong Operation Substituted — It uses the gradient of AB itself, so it runs along AB instead of across it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "\\(180\\) chairs are arranged in rows of \\(4\\) and rows of \\(6\\). If \\(12\\) rows have \\(4\\) chairs, how many rows have \\(6\\)?",
    "options": [
      {
        "text": "\\(22\\)",
        "correct": true,
        "feedback": "Correct. Let \\(n\\) be the number asked for. \\(4 × 12 + 6n = 180\\), so \\(6n = 180 − 48 = 132\\) and \\(n = 22\\)."
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). It divides the total by \\(4 + 6\\), as if there were equal numbers of each.",
        "misconceptionId": "G9-WRONGOP:r8-B"
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). It divides by \\(6\\) after taking away \\(12\\), the number of the first kind, instead of the amount they cover, \\(12 × 4 = 48\\).",
        "misconceptionId": "G9-WRONGOP:r8-C"
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). It gives the \\(12\\) to the wrong size: the \\(12\\) are the ones of size \\(4\\).",
        "misconceptionId": "G9-OTHER:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for using a two-variable equation from a situation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r8-B",
        "description": "Chose \\(18\\)",
        "rootCause": "Wrong Operation Substituted — It divides the total by \\(4 + 6\\), as if there were equal numbers of each.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:r8-C",
        "description": "Chose \\(28\\)",
        "rootCause": "Wrong Operation Substituted — It divides by \\(6\\) after taking away \\(12\\), the number of the first kind, instead of the amount they cover, \\(12 × 4 = 48\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:r8-D",
        "description": "Chose \\(27\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It gives the \\(12\\) to the wrong size: the \\(12\\) are the ones of size \\(4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "A circle has diameter AB, where A is (\\(2\\), \\(0\\)) and B is (\\(−6\\), \\(−6\\)). Find the distance from C (\\(3\\), \\(9\\)) to its centre.",
    "options": [
      {
        "text": "\\(13\\)",
        "correct": true,
        "feedback": "Correct. The midpoint of AB is (\\(−2\\), \\(−3\\)). From (\\(3\\), \\(9\\)): differences \\(5\\) and \\(12\\), so distance² = \\(169\\) and the distance is \\(13\\)."
      },
      {
        "text": "\\(\\sqrt{82}\\)",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{82}\\). That is the distance to A, not to the midpoint of AB.",
        "misconceptionId": "G9-TURNING:r9-B"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). That is half the length of AB; the question asks for the distance from C to the midpoint.",
        "misconceptionId": "G9-WRONGQ:r9-C"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). It adds the differences; the straight-line distance uses Pythagoras.",
        "misconceptionId": "G9-WRONGOP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the distance from a point to a midpoint.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TURNING:r9-B",
        "description": "Chose \\(\\sqrt{82}\\)",
        "rootCause": "Turning Point Misidentified on a Graph — That is the distance to A, not to the midpoint of AB.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-WRONGQ:r9-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Wrong Value Reported — That is half the length of AB; the question asks for the distance from C to the midpoint.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGOP:r9-D",
        "description": "Chose \\(17\\)",
        "rootCause": "Wrong Operation Substituted — It adds the differences; the straight-line distance uses Pythagoras.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "Here is how Gita reads the gradient of the line drawn through P and Q on the grid in the diagram. Step 1: from P to Q the line goes \\(2\\) squares to the right; Step 2: and \\(4\\) squares up, so the change in \\(y\\) is \\(4\\); Step 3: gradient = \\(4 ÷ 2 = 2\\). Which step is the first one that is wrong, if any?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 460\" width=\"460\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 7 and y from −7 to 7; point P at (−5, 4); point Q at (−3, 0); a straight line passes through (−5, 4) and (−3, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 7 and y from −7 to 7; point P at (−5, 4); point Q at (−3, 0); a straight line passes through (−5, 4) and (−3, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"426\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"426\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"426\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"426\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"426\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"426\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"426\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"426\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"426\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"426\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"426\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"438\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,230 435,225 435,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"436\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"48\" y1=\"34\" x2=\"244\" y2=\"426\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"90\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"97\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"146\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"248\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n</svg></div>",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 2 uses the wrong method: the line goes down from P to Q, so the change in \\(y\\) is negative.",
        "misconceptionId": "G9-SIGN:r10-A"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is where the wrong answer first shows, but it does the right thing with the value it is given; that value is already wrong, because in Step 2 the line goes down from P to Q, so the change in \\(y\\) is negative.",
        "misconceptionId": "G9-SIGN:r10-B"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 2: the line goes down from P to Q, so the change in \\(y\\) is negative."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is right: it counts the squares across from P to Q correctly. The first mistake is in Step 2: the line goes down from P to Q, so the change in \\(y\\) is negative.",
        "misconceptionId": "G9-COUNT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a learner's gradient working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r10-A",
        "description": "Chose There is no mistake",
        "rootCause": "Sign Error (Negative Numbers) — Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 2 uses the wrong method: the line goes down from P to Q, so the change in \\(y\\) is negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:r10-B",
        "description": "Chose Step 3",
        "rootCause": "Sign Error (Negative Numbers) — Step 3 is where the wrong answer first shows, but it does the right thing with the value it is given; that value is already wrong, because in Step 2 the line goes down from P to Q, so the change in \\(y\\) is negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-COUNT:r10-D",
        "description": "Chose Step 1",
        "rootCause": "Counting Off-By-One — Step 1 is right: it counts the squares across from P to Q correctly.",
        "remediation": "The first mistake is in Step 2: the line goes down from P to Q, so the change in \\(y\\) is negative."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "The corners of a triangular plot on a farm survey are P (\\(4\\), \\(−6\\)), Q (\\(−4\\), \\(−2\\)), R (\\(−1\\), \\(4\\)). Which corner is a right angle?",
    "options": [
      {
        "text": "At P",
        "correct": false,
        "feedback": "Chose \"At P\". That vertex is at one end of the longest side; the right angle is opposite the longest side.",
        "misconceptionId": "G9-WRONGOP:r11-A"
      },
      {
        "text": "At Q",
        "correct": true,
        "feedback": "Correct. At Q the sides go to P and R, with gradients \\(−\\frac{1}{2}\\) and \\(2\\). Their product is \\(−1\\), so the angle at Q is a right angle."
      },
      {
        "text": "There is no right angle",
        "correct": false,
        "feedback": "Chose \"There is no right angle\". Test all three vertices: at Q the gradients multiply to \\(−1\\).",
        "misconceptionId": "G9-GRADIENT:r11-C"
      },
      {
        "text": "At R",
        "correct": false,
        "feedback": "Chose \"At R\". The two sides there have gradients \\(2\\) and \\(−2\\): negatives of each other, but their product is not \\(−1\\).",
        "misconceptionId": "G9-SIGN:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for using gradients to find a right angle in a triangle.",
    "forward": "In a later chapter the angle a line makes with the \\(x\\)-axis is found from its gradient.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r11-A",
        "description": "Chose At P",
        "rootCause": "Wrong Operation Substituted — That vertex is at one end of the longest side; the right angle is opposite the longest side.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-GRADIENT:r11-C",
        "description": "Chose There is no right angle",
        "rootCause": "Gradient of a Graph Misread — Test all three vertices: at Q the gradients multiply to \\(−1\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-SIGN:r11-D",
        "description": "Chose At R",
        "rootCause": "Sign Error (Negative Numbers) — The two sides there have gradients \\(2\\) and \\(−2\\): negatives of each other, but their product is not \\(−1\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "Find the area of the triangle with vertices (\\(−4\\), \\(0\\)), (\\(5\\), \\(0\\)) and (\\(−3\\), \\(5\\)).",
    "options": [
      {
        "text": "\\(\\frac{5}{2}\\) square units",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{2}\\) square units. It adds the two base coordinates; the ends are on opposite sides of \\(0\\), so the base is \\(5 − (−4) = 9\\).",
        "misconceptionId": "G9-WRONGOP:r12-A"
      },
      {
        "text": "\\(45\\) square units",
        "correct": false,
        "feedback": "Chose \\(45\\) square units. Base × height without the half gives the rectangle around the triangle.",
        "misconceptionId": "G9-INCOMPLETE:r12-B"
      },
      {
        "text": "\\(14\\) square units",
        "correct": false,
        "feedback": "Chose \\(14\\) square units. It adds the base and the height instead of using ½ × base × height.",
        "misconceptionId": "G9-WRONGOP:r12-C"
      },
      {
        "text": "\\(\\frac{45}{2}\\) square units",
        "correct": true,
        "feedback": "Correct. The base lies on the \\(x\\)-axis: its length is \\(5 − (−4) = 9\\). The height is the distance of the third vertex from that line, \\(5\\). Area = ½ × \\(9 × 5 = \\frac{45}{2}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the area of a triangle with one side on a grid line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r12-A",
        "description": "Chose \\(\\frac{5}{2}\\) square units",
        "rootCause": "Wrong Operation Substituted — It adds the two base coordinates; the ends are on opposite sides of \\(0\\), so the base is \\(5 − (−4) = 9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r12-B",
        "description": "Chose \\(45\\) square units",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Base × height without the half gives the rectangle around the triangle.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:r12-C",
        "description": "Chose \\(14\\) square units",
        "rootCause": "Wrong Operation Substituted — It adds the base and the height instead of using ½ × base × height.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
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
  title: "Straight Lines — Synthesis",
  subtitle: "Grade 9 · Level 3 · Synthesis",
  description: "Coordinates, graphs of linear equations, gradient, the equation of a straight line, parallel and perpendicular lines, and length, midpoint and perpendicular bisector — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> In this diagnostic most questions join two ideas: you find a gradient and then use it, find a midpoint and then a length, or turn a description into an equation and solve it. Before you calculate, decide what the question is really asking, then plan the order of your steps. There is no calculator and no time limit: the thinking is the point.</p><p>A few questions show a learner's working: find the first step that is wrong. A wrong step may use the wrong method even when its arithmetic is right. You will meet all six topics, mixed together.</p>",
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
