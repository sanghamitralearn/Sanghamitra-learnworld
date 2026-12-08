// Straight Lines — Grade 9, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch08-straight-lines-level-4.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch8StraightLinesL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-8-straight-lines";
const CHAPTER_NAME = "Straight Lines";
const LEVEL = 4;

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
    "tier": "S",
    "question": "Which quadrant contains the point that is \\(6\\) units left of the \\(y\\)-axis and \\(8\\) units above the \\(x\\)-axis?",
    "options": [
      {
        "text": "Quadrant \\(1\\)",
        "correct": false,
        "feedback": "Chose Quadrant \\(1\\). It decides from the \\(y\\)-coordinate alone. Quadrant \\(1\\) is right of the \\(y\\)-axis and above the \\(x\\)-axis; this point is left of the \\(y\\)-axis and above the \\(x\\)-axis.",
        "misconceptionId": "G9-OTHER:w1-A"
      },
      {
        "text": "Quadrant \\(3\\)",
        "correct": false,
        "feedback": "Chose Quadrant \\(3\\). It decides from the \\(x\\)-coordinate alone. Quadrant \\(3\\) is left of the \\(y\\)-axis and below the \\(x\\)-axis; this point is left of the \\(y\\)-axis and above the \\(x\\)-axis.",
        "misconceptionId": "G9-OTHER:w1-B"
      },
      {
        "text": "Quadrant \\(2\\)",
        "correct": true,
        "feedback": "Correct. \\(x = −6\\) is negative, so the point is left of the \\(y\\)-axis; \\(y = 8\\) is positive, so it is above the \\(x\\)-axis. Counting anticlockwise from the top right, that is Quadrant \\(2\\)."
      },
      {
        "text": "Quadrant \\(4\\)",
        "correct": false,
        "feedback": "Chose Quadrant \\(4\\). That is where (\\(8\\), \\(−6\\)) lies: the first coordinate is the \\(x\\)-coordinate, which says left or right, and the second says up or down.",
        "misconceptionId": "G9-OTHER:w1-D"
      }
    ],
    "retryHint": "Look at the sign of each coordinate: \\(x\\) says left or right, \\(y\\) says up or down. Quadrants are numbered anticlockwise from the top right.",
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w1-A",
        "description": "Chose Quadrant \\(1\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It decides from the \\(y\\)-coordinate alone.",
        "remediation": "Quadrant \\(1\\) is right of the \\(y\\)-axis and above the \\(x\\)-axis; this point is left of the \\(y\\)-axis and above the \\(x\\)-axis."
      },
      {
        "misconceptionId": "G9-OTHER:w1-B",
        "description": "Chose Quadrant \\(3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It decides from the \\(x\\)-coordinate alone.",
        "remediation": "Quadrant \\(3\\) is left of the \\(y\\)-axis and below the \\(x\\)-axis; this point is left of the \\(y\\)-axis and above the \\(x\\)-axis."
      },
      {
        "misconceptionId": "G9-OTHER:w1-D",
        "description": "Chose Quadrant \\(4\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is where (\\(8\\), \\(−6\\)) lies: the first coordinate is the \\(x\\)-coordinate, which says left or right, and the second says up or down.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "tier": "S",
    "question": "Find the gradient of \\(y = \\frac{(x − 2)}{4}\\).",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Before dividing, \\(x\\) has coefficient \\(1\\), but the whole bracket is divided by \\(4\\), so \\(x\\) is too.",
        "misconceptionId": "G9-REARRANGE:w2-A"
      },
      {
        "text": "\\(\\frac{1}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{(x − 2)}{4} = \\frac{x}{4} − \\frac{1}{2}\\), so the number multiplying \\(x\\) is \\(\\frac{1}{4}\\)."
      },
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\). That is the number inside the bracket, which is divided by \\(4\\) too; the gradient is the number multiplying \\(x\\).",
        "misconceptionId": "G9-GRADIENT:w2-C"
      },
      {
        "text": "\\(−\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{1}{4}\\). It reads the bracket backwards, as \\(\\frac{(2 − x)}{4} = −\\frac{x}{4} + \\frac{1}{2}\\), which puts the minus sign on the \\(x\\)-term; the bracket is \\(x − 2\\), so \\(\\frac{(x − 2)}{4} = \\frac{x}{4} − \\frac{1}{2}\\) and the gradient is \\(\\frac{1}{4}\\).",
        "misconceptionId": "G9-SIGN:w2-D"
      }
    ],
    "retryHint": "Write the equation as \\(y\\) = mx + c; m is the number multiplying \\(x\\).",
    "backward": "Linear functions written as \\(y\\) = mx + c, from Chapter 7 (Ch7).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:w2-A",
        "description": "Chose \\(1\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Before dividing, \\(x\\) has coefficient \\(1\\), but the whole bracket is divided by \\(4\\), so \\(x\\) is too.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-GRADIENT:w2-C",
        "description": "Chose \\(−2\\)",
        "rootCause": "Gradient of a Graph Misread — That is the number inside the bracket, which is divided by \\(4\\) too; the gradient is the number multiplying \\(x\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-SIGN:w2-D",
        "description": "Chose \\(−\\frac{1}{4}\\)",
        "rootCause": "Sign Error (Negative Numbers) — It reads the bracket backwards, as \\(\\frac{(2 − x)}{4} = −\\frac{x}{4} + \\frac{1}{2}\\), which puts the minus sign on the \\(x\\)-term; the bracket is \\(x − 2\\), so \\(\\frac{(x − 2)}{4} = \\frac{x}{4} − \\frac{1}{2}\\) and the gradient is \\(\\frac{1}{4}\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "tier": "S",
    "question": "The line \\(2x + 3y = 42\\) passes through a point with \\(x = −15\\). What is its \\(y\\)-coordinate?",
    "options": [
      {
        "text": "\\(24\\)",
        "correct": true,
        "feedback": "Correct. \\(2 × (−15) + 3y = 42\\), so \\(3y = 42 + 30 = 72\\) and \\(y = 24\\)."
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). It divides by \\(2\\), the coefficient of \\(x\\), instead of by \\(3\\), the coefficient of \\(y\\).",
        "misconceptionId": "G9-DEGREE:w3-B"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It adds the \\(x\\)-term to the constant instead of taking it away when \\(y\\) is made the subject.",
        "misconceptionId": "G9-OPSWAP:w3-C"
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). That is the value of \\(3y\\); it still has to be divided by \\(3\\).",
        "misconceptionId": "G9-OTHER:w3-D"
      }
    ],
    "retryHint": "Put the \\(x\\)-value into the equation, keeping its sign, and work out \\(y\\).",
    "backward": "Drawing a straight-line graph from a table of values, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:w3-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It divides by \\(2\\), the coefficient of \\(x\\), instead of by \\(3\\), the coefficient of \\(y\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-OPSWAP:w3-C",
        "description": "Chose \\(4\\)",
        "rootCause": "Wrong Operation Substituted — It adds the \\(x\\)-term to the constant instead of taking it away when \\(y\\) is made the subject.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:w3-D",
        "description": "Chose \\(72\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the value of \\(3y\\); it still has to be divided by \\(3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "tier": "S",
    "question": "A line is at right angles to \\(y = \\frac{3x}{5} + 9\\). Give its gradient.",
    "options": [
      {
        "text": "\\(−9\\)",
        "correct": false,
        "feedback": "Chose \\(−9\\). It takes the constant term, \\(9\\), with its sign changed, as the gradient; the gradient comes from the number multiplying \\(x\\).",
        "misconceptionId": "G9-SIGN:w4-A"
      },
      {
        "text": "\\(\\frac{5}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{3}\\). It turns the gradient upside down but keeps its sign; the product would be \\(1\\), not \\(−1\\).",
        "misconceptionId": "G9-FRACTION:w4-B"
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\). That is the same gradient, which gives a parallel line.",
        "misconceptionId": "G9-GRADIENT:w4-C"
      },
      {
        "text": "\\(−\\frac{5}{3}\\)",
        "correct": true,
        "feedback": "Correct. The line has gradient \\(\\frac{3}{5}\\). Turn it upside down and change the sign: \\(−\\frac{5}{3}\\). Check: \\(\\frac{3}{5} × (−\\frac{5}{3}) = −1\\)."
      }
    ],
    "retryHint": "Flip the gradient upside down and change its sign.",
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "In a later chapter the angle a line makes with the \\(x\\)-axis is found from its gradient.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w4-A",
        "description": "Chose \\(−9\\)",
        "rootCause": "Sign Error (Negative Numbers) — It takes the constant term, \\(9\\), with its sign changed, as the gradient; the gradient comes from the number multiplying \\(x\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-FRACTION:w4-B",
        "description": "Chose \\(\\frac{5}{3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It turns the gradient upside down but keeps its sign; the product would be \\(1\\), not \\(−1\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-GRADIENT:w4-C",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Gradient of a Graph Misread — That is the same gradient, which gives a parallel line.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Gradient",
    "tier": "C",
    "question": "In this table \\(x\\) decreases from column to column: \\(x = −4\\) gives \\(y = 13\\), \\(x = −8\\) gives \\(y = 25\\), \\(x = −12\\) gives \\(y = 37\\). The points lie on a straight line. What is its gradient?",
    "options": [
      {
        "text": "\\(−\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{1}{3}\\). It divides the change in \\(x\\) by the change in \\(y\\); the gradient is change in \\(y\\) ÷ change in \\(x\\).",
        "misconceptionId": "G9-WRONGOP:w5-A"
      },
      {
        "text": "\\(−3\\)",
        "correct": true,
        "feedback": "Correct. Between neighbouring columns \\(x\\) changes by \\(−4\\) and \\(y\\) by \\(12\\), so the gradient is \\(12 ÷ (−4) = −3\\)."
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). That is the first \\(y\\)-value in the table, not a rate of change.",
        "misconceptionId": "G9-RATE:w5-C"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). That is the change in \\(y\\) between columns; \\(x\\) changes by \\(−4\\), not \\(1\\), so divide by \\(−4\\).",
        "misconceptionId": "G9-OTHER:w5-D"
      }
    ],
    "retryHint": "Divide the change in \\(y\\) by the change in \\(x\\) between two columns.",
    "backward": "Drawing a straight-line graph from a table of values, from Stage 9 (S9-Ch10).",
    "forward": "In a later chapter the gradient of a straight-line graph is read as a rate of change, such as a speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w5-A",
        "description": "Chose \\(−\\frac{1}{3}\\)",
        "rootCause": "Wrong Operation Substituted — It divides the change in \\(x\\) by the change in \\(y\\); the gradient is change in \\(y\\) ÷ change in \\(x\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-RATE:w5-C",
        "description": "Chose \\(13\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the first \\(y\\)-value in the table, not a rate of change.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-OTHER:w5-D",
        "description": "Chose \\(12\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the change in \\(y\\) between columns; \\(x\\) changes by \\(−4\\), not \\(1\\), so divide by \\(−4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "tier": "S",
    "question": "A circular pond is shown only by its diameter AB, drawn on the grid in the diagram. Give the coordinates of the pond's centre.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 460\" width=\"460\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 7 and y from −7 to 7; point A at (5, 4); point B at (3, 2); segment AB is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 7 and y from −7 to 7; point A at (5, 4); point B at (3, 2); segment AB is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"426\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"426\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"426\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"426\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"426\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"426\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"426\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"426\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"426\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"426\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"426\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"438\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,230 435,225 435,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"436\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"370\" y1=\"118\" x2=\"314\" y2=\"174\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"370\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"363\" y=\"110\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"314\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"192\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−1\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(−1\\)). It halves the differences of the coordinates; the midpoint halves their sums.",
        "misconceptionId": "G9-OTHER:w6-A"
      },
      {
        "text": "(\\(4\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. From the grid, A is (\\(5\\), \\(4\\)) and B is (\\(3\\), \\(2\\)). The midpoint is (\\((5 + 3) ÷ 2\\), \\((4 + 2) ÷ 2\\)) = (\\(4\\), \\(3\\))."
      },
      {
        "text": "(\\(11\\), \\(10\\))",
        "correct": false,
        "feedback": "Chose (\\(11\\), \\(10\\)). It counts grid lines from the corner of the picture instead of from the axes.",
        "misconceptionId": "G9-WRONGOP:w6-C"
      },
      {
        "text": "(\\(3\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(4\\)). The coordinates are the right numbers in the wrong order.",
        "misconceptionId": "G9-OTHER:w6-D"
      }
    ],
    "retryHint": "Read both ends from the grid, then average the \\(x\\)-coordinates and the \\(y\\)-coordinates.",
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w6-A",
        "description": "Chose (\\(−1\\), \\(−1\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — It halves the differences of the coordinates; the midpoint halves their sums.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:w6-C",
        "description": "Chose (\\(11\\), \\(10\\))",
        "rootCause": "Wrong Operation Substituted — It counts grid lines from the corner of the picture instead of from the axes.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:w6-D",
        "description": "Chose (\\(3\\), \\(4\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — The coordinates are the right numbers in the wrong order.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "tier": "C",
    "question": "(\\(−6\\), \\(−5\\)) and (\\(1\\), \\(3\\)) are opposite corners of a rectangle with sides along grid lines. Find its perimeter.",
    "options": [
      {
        "text": "\\(56\\) units",
        "correct": false,
        "feedback": "Chose \\(56\\) units. Width × height gives the area, not the distance round the edge.",
        "misconceptionId": "G9-ROUND:w7-A"
      },
      {
        "text": "\\(26\\) units",
        "correct": false,
        "feedback": "Chose \\(26\\) units. The width is worked out as \\(1 − 6\\), dropping the minus sign; from \\(−6\\) to \\(1\\) is \\(7\\) units.",
        "misconceptionId": "G9-SIGN:w7-B"
      },
      {
        "text": "\\(22\\) units",
        "correct": false,
        "feedback": "Chose \\(22\\) units. It adds only three of the four sides, missing one height.",
        "misconceptionId": "G9-INCOMPLETE:w7-C"
      },
      {
        "text": "\\(30\\) units",
        "correct": true,
        "feedback": "Correct. Width = \\(1 − (−6) = 7\\), height = \\(3 − (−5) = 8\\), so the perimeter is \\(2 × (7 + 8) = 30\\)."
      }
    ],
    "retryHint": "Find the width and the height by subtracting coordinates, then add two of each.",
    "backward": "Calculating with negative numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:w7-A",
        "description": "Chose \\(56\\) units",
        "rootCause": "Rounding or Significant Figures Error — Width × height gives the area, not the distance round the edge.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-SIGN:w7-B",
        "description": "Chose \\(26\\) units",
        "rootCause": "Sign Error (Negative Numbers) — The width is worked out as \\(1 − 6\\), dropping the minus sign; from \\(−6\\) to \\(1\\) is \\(7\\) units.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w7-C",
        "description": "Chose \\(22\\) units",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It adds only three of the four sides, missing one height.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "tier": "C",
    "question": "In the diagram a line slopes down across the grid. Using where it cuts the \\(y\\)-axis and how steeply it falls, write its equation.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 460\" width=\"460\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 7 and y from −7 to 7; a straight line passes through (0, −2) and (4, −5).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 7 and y from −7 to 7; a straight line passes through (0, −2) and (4, −5).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"426\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"426\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"426\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"426\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"426\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"426\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"426\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"426\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"426\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"426\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"426\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"438\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,230 435,225 435,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"436\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"139\" x2=\"416.67\" y2=\"426\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = \\frac{3x}{4} − 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{3x}{4} − 2\\). The gradient has the wrong sign: the line falls from left to right.",
        "misconceptionId": "G9-SIGN:w8-A"
      },
      {
        "text": "\\(y = \\frac{−3x}{4} − \\frac{8}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{−3x}{4} − \\frac{8}{3}\\). Its constant is where the line crosses the \\(x\\)-axis; c is where it crosses the \\(y\\)-axis.",
        "misconceptionId": "G9-SIMULT:w8-B"
      },
      {
        "text": "\\(y = −2x − \\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x − \\frac{3}{4}\\). It swaps the gradient and the intercept.",
        "misconceptionId": "G9-SWAP:w8-C"
      },
      {
        "text": "\\(y = \\frac{−3x}{4} − 2\\)",
        "correct": true,
        "feedback": "Correct. The line crosses the \\(y\\)-axis at \\(−2\\). For every \\(4\\) across it goes \\(3\\) down, so \\(m = −\\frac{3}{4}\\): \\(y = \\frac{−3x}{4} − 2\\)."
      }
    ],
    "retryHint": "Read c where the line crosses the \\(y\\)-axis, then the gradient from two grid points.",
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w8-A",
        "description": "Chose \\(y = \\frac{3x}{4} − 2\\)",
        "rootCause": "Sign Error (Negative Numbers) — The gradient has the wrong sign: the line falls from left to right.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIMULT:w8-B",
        "description": "Chose \\(y = \\frac{−3x}{4} − \\frac{8}{3}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Its constant is where the line crosses the \\(x\\)-axis; c is where it crosses the \\(y\\)-axis.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SWAP:w8-C",
        "description": "Chose \\(y = −2x − \\frac{3}{4}\\)",
        "rootCause": "Values Swapped (Order Confused) — It swaps the gradient and the intercept.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "tier": "S",
    "question": "A rectangle has one side from A (\\(−2\\), \\(6\\)) to B (\\(5\\), \\(6\\)). How long is this side?",
    "options": [
      {
        "text": "\\(5\\) units",
        "correct": false,
        "feedback": "Chose \\(5\\) units. That is only the distance from the axis to one of the points.",
        "misconceptionId": "G9-INCOMPLETE:d1-A"
      },
      {
        "text": "\\(3\\) units",
        "correct": false,
        "feedback": "Chose \\(3\\) units. It works out the difference of \\(2\\) and \\(5\\), ignoring the minus sign on \\(−2\\); the points are on opposite sides of the axis, so the distances to it add.",
        "misconceptionId": "G9-SIGN:d1-B"
      },
      {
        "text": "\\(7\\) units",
        "correct": true,
        "feedback": "Correct. The changing coordinates are \\(−2\\) and \\(5\\), so the distance is \\(5 − (−2) = 7\\)."
      },
      {
        "text": "\\(6\\) units",
        "correct": false,
        "feedback": "Chose \\(6\\) units. That is the size of the coordinate the two points share; the distance comes from the coordinates that differ.",
        "misconceptionId": "G9-RATIO:d1-D"
      }
    ],
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d1-A",
        "description": "Chose \\(5\\) units",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is only the distance from the axis to one of the points.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIGN:d1-B",
        "description": "Chose \\(3\\) units",
        "rootCause": "Sign Error (Negative Numbers) — It works out the difference of \\(2\\) and \\(5\\), ignoring the minus sign on \\(−2\\); the points are on opposite sides of the axis, so the distances to it add.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-RATIO:d1-D",
        "description": "Chose \\(6\\) units",
        "rootCause": "Ratio Parts or Order Mixed Up — That is the size of the coordinate the two points share; the distance comes from the coordinates that differ.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "tier": "C",
    "question": "The diagram shows a straight line L and a point P. Line N passes through P and never meets L, however far both are drawn. What is the equation of N?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 460\" width=\"460\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 7 and y from −7 to 7; point P at (4, 3); a straight line passes through (0, −3) and (1, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 7 and y from −7 to 7; point P at (4, 3); a straight line passes through (0, −3) and (1, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"426\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"426\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"426\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"426\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"426\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"426\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"426\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"426\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"426\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"426\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"426\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"438\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,230 435,225 435,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"436\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"192.67\" y1=\"426\" x2=\"323.33\" y2=\"34\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"342\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"335\" y=\"138\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = 3x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x + 3\\). It uses P's \\(y\\)-coordinate as c; c is the \\(y\\)-value where the line crosses the \\(y\\)-axis.",
        "misconceptionId": "G9-SIMULT:d2-A"
      },
      {
        "text": "\\(y = −\\frac{x}{3} + \\frac{13}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{3} + \\frac{13}{3}\\). It uses the perpendicular gradient; a parallel line has the same gradient.",
        "misconceptionId": "G9-SIMULT:d2-B"
      },
      {
        "text": "\\(y = 3x − 9\\)",
        "correct": true,
        "feedback": "Correct. The drawn line has gradient \\(3\\), so the new line is \\(y = 3x + c\\). P is (\\(4\\), \\(3\\)): \\(3 = 12 + c\\), so \\(c = −9\\): \\(y = 3x − 9\\)."
      },
      {
        "text": "\\(y = \\frac{x}{3} + \\frac{5}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{x}{3} + \\frac{5}{3}\\). The gradient is read as across ÷ up; it is up ÷ across.",
        "misconceptionId": "G9-SIMULT:d2-D"
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d2-A",
        "description": "Chose \\(y = 3x + 3\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It uses P's \\(y\\)-coordinate as c; c is the \\(y\\)-value where the line crosses the \\(y\\)-axis.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d2-B",
        "description": "Chose \\(y = −\\frac{x}{3} + \\frac{13}{3}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It uses the perpendicular gradient; a parallel line has the same gradient.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d2-D",
        "description": "Chose \\(y = \\frac{x}{3} + \\frac{5}{3}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The gradient is read as across ÷ up; it is up ÷ across.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Gradient",
    "tier": "C",
    "question": "What is the gradient of the line \\(6x − 2y = 9\\)?",
    "options": [
      {
        "text": "\\(−\\frac{9}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{9}{2}\\). That is the \\(y\\)-intercept, the constant divided by the coefficient of \\(y\\).",
        "misconceptionId": "G9-DEGREE:d3-A"
      },
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(−2y = −6x + 9\\); dividing every term by \\((−2)\\) gives \\(y = 3x − \\frac{9}{2}\\), so the gradient is \\(3\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). It takes the coefficient of \\(x\\) as the gradient without rearranging.",
        "misconceptionId": "G9-DEGREE:d3-C"
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\). It keeps the sign of the \\(x\\)-term when moving it across the equals sign; the sign must change.",
        "misconceptionId": "G9-SIGN:d3-D"
      }
    ],
    "backward": "Rearranging a formula to change its subject, from Chapter 3 (Ch3).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:d3-A",
        "description": "Chose \\(−\\frac{9}{2}\\)",
        "rootCause": "Coefficient, Term or Degree Misread — That is the \\(y\\)-intercept, the constant divided by the coefficient of \\(y\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-DEGREE:d3-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It takes the coefficient of \\(x\\) as the gradient without rearranging.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-SIGN:d3-D",
        "description": "Chose \\(−3\\)",
        "rootCause": "Sign Error (Negative Numbers) — It keeps the sign of the \\(x\\)-term when moving it across the equals sign; the sign must change.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "tier": "H",
    "question": "Which of these points lies on the perpendicular bisector of AB, where A is (\\(0\\), \\(0\\)) and B is (\\(6\\), \\(−6\\))?",
    "options": [
      {
        "text": "(\\(4\\), \\(−2\\))",
        "correct": true,
        "feedback": "Correct. The midpoint of AB is (\\(3\\), \\(−3\\)). The squared distance from A to (\\(4\\), \\(−2\\)) is \\(20\\), and from B it is also \\(20\\): equal, so the point is on the perpendicular bisector."
      },
      {
        "text": "(\\(1\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(1\\)). It is on the line through A at right angles to AB, not through the midpoint: its squared distances are \\(2\\) from A and \\(74\\) from B, not equal.",
        "misconceptionId": "G9-OTHER:d4-B"
      },
      {
        "text": "(\\(7\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(−5\\)). It is on the line through B at right angles to AB, not through the midpoint: its squared distances are \\(74\\) from A and \\(2\\) from B, not equal.",
        "misconceptionId": "G9-OTHER:d4-C"
      },
      {
        "text": "(\\(−2\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(4\\)). It has the right coordinates written the wrong way round: its squared distances are \\(20\\) from A and \\(164\\) from B, not equal.",
        "misconceptionId": "G9-ROUND:d4-D"
      }
    ],
    "backward": "Pythagoras' theorem, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d4-B",
        "description": "Chose (\\(1\\), \\(1\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — It is on the line through A at right angles to AB, not through the midpoint: its squared distances are \\(2\\) from A and \\(74\\) from B, not equal.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d4-C",
        "description": "Chose (\\(7\\), \\(−5\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — It is on the line through B at right angles to AB, not through the midpoint: its squared distances are \\(74\\) from A and \\(2\\) from B, not equal.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-ROUND:d4-D",
        "description": "Chose (\\(−2\\), \\(4\\))",
        "rootCause": "Rounding or Significant Figures Error — It has the right coordinates written the wrong way round: its squared distances are \\(20\\) from A and \\(164\\) from B, not equal.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "tier": "S",
    "question": "Every point of a straight line obeys one rule, and (\\(6\\), \\(3\\)) and (\\(−6\\), \\(3\\)) are on it. Which rule is it?",
    "options": [
      {
        "text": "\\(y = 3x\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x\\). It turns the shared coordinate \\(3\\) into a gradient, giving a sloping line through the origin; the shared coordinate gives a horizontal line.",
        "misconceptionId": "G9-SIMULT:d5-A"
      },
      {
        "text": "\\(y = 3\\)",
        "correct": true,
        "feedback": "Correct. Both points have \\(y\\)-coordinate \\(3\\), so the line is horizontal: every point on it has \\(y = 3\\)."
      },
      {
        "text": "\\(y = −x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = −x + 3\\). It writes the shared coordinate as a sum, \\(x + y = 3\\), which slopes downwards; the shared coordinate alone gives the line: \\(y = 3\\).",
        "misconceptionId": "G9-SIMULT:d5-C"
      },
      {
        "text": "\\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\). Both points have the same \\(y\\)-coordinate, so the line is horizontal: \\(y = 3\\), not \\(x = 3\\).",
        "misconceptionId": "G9-OTHER:d5-D"
      }
    ],
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "In a later chapter conditions such as \\(x &gt; 0\\) and \\(y &gt; 0\\) describe regions bounded by lines.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d5-A",
        "description": "Chose \\(y = 3x\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It turns the shared coordinate \\(3\\) into a gradient, giving a sloping line through the origin; the shared coordinate gives a horizontal line.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d5-C",
        "description": "Chose \\(y = −x + 3\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It writes the shared coordinate as a sum, \\(x + y = 3\\), which slopes downwards; the shared coordinate alone gives the line: \\(y = 3\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-OTHER:d5-D",
        "description": "Chose \\(x = 3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Both points have the same \\(y\\)-coordinate, so the line is horizontal: \\(y = 3\\), not \\(x = 3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Gradient",
    "tier": "T",
    "question": "Going from (\\(k\\), \\(6\\)) to (\\(5\\), \\(3\\)) along a straight line, the gradient is \\(−\\frac{1}{2}\\). What must \\(k\\) be?",
    "options": [
      {
        "text": "\\(−1\\)",
        "correct": true,
        "feedback": "Correct. Change in \\(y = 3 − 6 = −3\\). Gradient \\(−\\frac{1}{2}\\) means change in \\(x = −3 ÷ (−\\frac{1}{2}) = 6\\), so \\(k = 5 − 6 = −1\\)."
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). It goes the wrong way from the known point: subtract.",
        "misconceptionId": "G9-OTHER:d6-B"
      },
      {
        "text": "\\(\\frac{7}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{2}\\). It uses the gradient upside down: the change in \\(y\\) is gradient × change in \\(x\\).",
        "misconceptionId": "G9-FRACTION:d6-C"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That is the change in \\(x\\) between the points; take it away from \\(5\\) to get \\(k\\).",
        "misconceptionId": "G9-OTHER:d6-D"
      }
    ],
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d6-B",
        "description": "Chose \\(11\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It goes the wrong way from the known point: subtract.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-FRACTION:d6-C",
        "description": "Chose \\(\\frac{7}{2}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It uses the gradient upside down: the change in \\(y\\) is gradient × change in \\(x\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-OTHER:d6-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the change in \\(x\\) between the points; take it away from \\(5\\) to get \\(k\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "tier": "C",
    "question": "Rearrange \\(6x − 5y = 9\\) to make \\(y\\) the subject.",
    "options": [
      {
        "text": "\\(y = −6x + 9\\)",
        "correct": false,
        "feedback": "Chose \\(y = −6x + 9\\). It moves the \\(x\\)-term but does not divide by \\((−5)\\), the coefficient of \\(y\\).",
        "misconceptionId": "G9-DEGREE:d7-A"
      },
      {
        "text": "\\(y = \\frac{6x}{5} − \\frac{9}{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(−5y = 9 − 6x\\), then divide every term by \\((−5)\\): \\(y = \\frac{6x}{5} − \\frac{9}{5}\\)."
      },
      {
        "text": "\\(y = \\frac{−9x}{5} + \\frac{6}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{−9x}{5} + \\frac{6}{5}\\). It swaps the gradient and the constant.",
        "misconceptionId": "G9-SWAP:d7-C"
      },
      {
        "text": "\\(y = \\frac{−6x}{5} − \\frac{9}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{−6x}{5} − \\frac{9}{5}\\). The \\(x\\)-term keeps its sign when it moves across the equals sign; it should change.",
        "misconceptionId": "G9-SIGN:d7-D"
      }
    ],
    "backward": "Rearranging a formula to change its subject, from Chapter 3 (Ch3).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:d7-A",
        "description": "Chose \\(y = −6x + 9\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It moves the \\(x\\)-term but does not divide by \\((−5)\\), the coefficient of \\(y\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-SWAP:d7-C",
        "description": "Chose \\(y = \\frac{−9x}{5} + \\frac{6}{5}\\)",
        "rootCause": "Values Swapped (Order Confused) — It swaps the gradient and the constant.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-SIGN:d7-D",
        "description": "Chose \\(y = \\frac{−6x}{5} − \\frac{9}{5}\\)",
        "rootCause": "Sign Error (Negative Numbers) — The \\(x\\)-term keeps its sign when it moves across the equals sign; it should change.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "tier": "S",
    "question": "Line L meets the \\(y\\)-axis at (\\(0\\), \\(7\\)) and has gradient \\(−\\frac{3}{5}\\). Which line below meets L at right angles?",
    "options": [
      {
        "text": "\\(y = \\frac{3x}{5} − 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{3x}{5} − 3\\). It changes the sign of the gradient but does not turn it upside down; \\(−\\frac{3}{5} × \\frac{3}{5}\\) is not \\(−1\\).",
        "misconceptionId": "G9-FRACTION:d8-A"
      },
      {
        "text": "\\(y = \\frac{−3x}{5} − 7\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{−3x}{5} − 7\\). Changing the sign of the constant moves the line but keeps the same gradient, so it is parallel, not perpendicular.",
        "misconceptionId": "G9-SIGN:d8-B"
      },
      {
        "text": "\\(y = \\frac{5x}{3} − 2\\)",
        "correct": true,
        "feedback": "Correct. Perpendicular gradients multiply to \\(−1\\): \\(−\\frac{3}{5} × \\frac{5}{3} = −1\\), so the line with gradient \\(\\frac{5}{3}\\) is perpendicular."
      },
      {
        "text": "\\(y = \\frac{−5x}{3} + 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{−5x}{3} + 1\\). It turns the gradient upside down but keeps its sign; \\(−\\frac{3}{5} × (−\\frac{5}{3}) = 1\\), not \\(−1\\).",
        "misconceptionId": "G9-FRACTION:d8-D"
      }
    ],
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d8-A",
        "description": "Chose \\(y = \\frac{3x}{5} − 3\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It changes the sign of the gradient but does not turn it upside down; \\(−\\frac{3}{5} × \\frac{3}{5}\\) is not \\(−1\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-SIGN:d8-B",
        "description": "Chose \\(y = \\frac{−3x}{5} − 7\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changing the sign of the constant moves the line but keeps the same gradient, so it is parallel, not perpendicular.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-FRACTION:d8-D",
        "description": "Chose \\(y = \\frac{−5x}{3} + 1\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It turns the gradient upside down but keeps its sign; \\(−\\frac{3}{5} × (−\\frac{5}{3}) = 1\\), not \\(−1\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "tier": "C",
    "question": "In a CAD drawing (units in cm), a triangular sail has vertices (\\(−1\\), \\(1\\)), (\\(5\\), \\(1\\)) and (\\(−1\\), \\(6\\)). What is the area of the sail?",
    "options": [
      {
        "text": "\\(21\\) cm²",
        "correct": false,
        "feedback": "Chose \\(21\\) cm². It counts grid points along each side (one more than the number of units).",
        "misconceptionId": "G9-OTHER:d9-A"
      },
      {
        "text": "\\(30\\) cm²",
        "correct": false,
        "feedback": "Chose \\(30\\) cm². Base × height gives the rectangle around the triangle; the triangle is half of it.",
        "misconceptionId": "G9-QUADRATIC:d9-B"
      },
      {
        "text": "\\(15\\) cm²",
        "correct": true,
        "feedback": "Correct. The two short sides lie on grid lines: base \\(6\\) and height \\(5\\). Area = ½ × \\(6 × 5 = 15\\)."
      },
      {
        "text": "\\(11\\) cm²",
        "correct": false,
        "feedback": "Chose \\(11\\) cm². It adds the two short sides instead of multiplying them and halving.",
        "misconceptionId": "G9-OPSWAP:d9-D"
      }
    ],
    "backward": "The area of rectangles and triangles, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d9-A",
        "description": "Chose \\(21\\) cm²",
        "rootCause": "Not Yet Grouped (Grade 9) — It counts grid points along each side (one more than the number of units).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-QUADRATIC:d9-B",
        "description": "Chose \\(30\\) cm²",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — Base × height gives the rectangle around the triangle; the triangle is half of it.",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      },
      {
        "misconceptionId": "G9-OPSWAP:d9-D",
        "description": "Chose \\(11\\) cm²",
        "rootCause": "Wrong Operation Substituted — It adds the two short sides instead of multiplying them and halving.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "tier": "C",
    "question": "Work out \\(k\\), given that the line \\(5x − y = 13\\) goes through (\\(k\\), \\(k + 3\\)).",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. Substitute the point into \\(5x − y = 13\\): this gives \\(4k − 3 = 13\\), so \\(4k = 16\\) and \\(k = 4\\)."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). It takes the number multiplying \\(k\\) away instead of dividing by it.",
        "misconceptionId": "G9-OPSWAP:d10-B"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). That is the other coordinate of the point, worked out from \\(k\\); the question asks for \\(k\\).",
        "misconceptionId": "G9-WRONGQ:d10-C"
      },
      {
        "text": "\\(\\frac{25}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{25}{4}\\). It undoes the multiplication by \\(4\\) before the subtraction of \\(3\\); undo the subtraction first, then the multiplication.",
        "misconceptionId": "G9-REARRANGE:d10-D"
      }
    ],
    "backward": "Substituting values into an equation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d10-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Wrong Operation Substituted — It takes the number multiplying \\(k\\) away instead of dividing by it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGQ:d10-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Wrong Value Reported — That is the other coordinate of the point, worked out from \\(k\\); the question asks for \\(k\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-REARRANGE:d10-D",
        "description": "Chose \\(\\frac{25}{4}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It undoes the multiplication by \\(4\\) before the subtraction of \\(3\\); undo the subtraction first, then the multiplication.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Gradient",
    "tier": "H",
    "question": "The point C (\\(k\\), \\(−7\\)) lies on the straight line through A (\\(0\\), \\(−4\\)) and B (\\(3\\), \\(−5\\)). What is \\(k\\)?",
    "options": [
      {
        "text": "\\(k = 21\\)",
        "correct": false,
        "feedback": "Chose \\(k = 21\\). It takes the line as \\(y = −\\frac{x}{3}\\), through the origin: \\(k = −7 ÷ (−\\frac{1}{3}) = 21\\); the line through A and B does not pass through the origin.",
        "misconceptionId": "G9-SIMULT:d11-A"
      },
      {
        "text": "\\(k = 1\\)",
        "correct": false,
        "feedback": "Chose \\(k = 1\\). It multiplies the \\(y\\)-change by the gradient instead of dividing by it: \\(−3 × (−\\frac{1}{3}) = 1\\), so \\(k = 0 + 1 = 1\\). The \\(x\\)-change is the \\(y\\)-change ÷ the gradient.",
        "misconceptionId": "G9-OPSWAP:d11-B"
      },
      {
        "text": "\\(k = −3\\)",
        "correct": false,
        "feedback": "Chose \\(k = −3\\). It moves across by the \\(y\\)-change itself: \\(0 − 3 = −3\\); that is right only when the gradient is \\(1\\).",
        "misconceptionId": "G9-INCOMPLETE:d11-C"
      },
      {
        "text": "\\(k = 9\\)",
        "correct": true,
        "feedback": "Correct. The gradient of AB is \\(−1 ÷ 3 = −\\frac{1}{3}\\). From A to C the \\(y\\)-change is \\(−3\\), so the \\(x\\)-change is \\(−3 ÷ −\\frac{1}{3} = 9\\). \\(k = 0 + 9 = 9\\)."
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d11-A",
        "description": "Chose \\(k = 21\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It takes the line as \\(y = −\\frac{x}{3}\\), through the origin: \\(k = −7 ÷ (−\\frac{1}{3}) = 21\\); the line through A and B does not pass through the origin.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-OPSWAP:d11-B",
        "description": "Chose \\(k = 1\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies the \\(y\\)-change by the gradient instead of dividing by it: \\(−3 × (−\\frac{1}{3}) = 1\\), so \\(k = 0 + 1 = 1\\).",
        "remediation": "The \\(x\\)-change is the \\(y\\)-change ÷ the gradient."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d11-C",
        "description": "Chose \\(k = −3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It moves across by the \\(y\\)-change itself: \\(0 − 3 = −3\\); that is right only when the gradient is \\(1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "tier": "C",
    "question": "A segment AB has its midpoint at M (\\(1\\), \\(3\\)). One end, B, is at (\\(−4\\), \\(−6\\)). Where is the other end, A?",
    "options": [
      {
        "text": "(\\(−2\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(0\\)). A negative coordinate loses its sign when the midpoint is doubled and the known end taken away.",
        "misconceptionId": "G9-SIGN:d12-A"
      },
      {
        "text": "(\\(6\\), \\(12\\))",
        "correct": true,
        "feedback": "Correct. The step from the known end to the midpoint is (\\(5\\), \\(9\\)); the same step again from the midpoint gives (\\(6\\), \\(12\\)). (Or: other end = twice the midpoint minus the known end.)"
      },
      {
        "text": "(\\(\\frac{7}{2}\\), \\(\\frac{15}{2}\\))",
        "correct": false,
        "feedback": "Chose (\\(\\frac{7}{2}\\), \\(\\frac{15}{2}\\)). It goes only half a step past the midpoint; the other end is a whole step beyond the midpoint.",
        "misconceptionId": "G9-INCOMPLETE:d12-C"
      },
      {
        "text": "(\\(5\\), \\(9\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(9\\)). That is the step from the known end to the midpoint, not a point; add it to the midpoint.",
        "misconceptionId": "G9-OTHER:d12-D"
      }
    ],
    "backward": "The midpoint of a line segment, from earlier years.",
    "forward": "In a later chapter the step from one point to another is written as a column vector.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d12-A",
        "description": "Chose (\\(−2\\), \\(0\\))",
        "rootCause": "Sign Error (Negative Numbers) — A negative coordinate loses its sign when the midpoint is doubled and the known end taken away.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d12-C",
        "description": "Chose (\\(\\frac{7}{2}\\), \\(\\frac{15}{2}\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It goes only half a step past the midpoint; the other end is a whole step beyond the midpoint.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:d12-D",
        "description": "Chose (\\(5\\), \\(9\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the step from the known end to the midpoint, not a point; add it to the midpoint.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "tier": "T",
    "question": "A line has gradient \\(−2\\) and passes through (\\(−2\\), \\(2\\)). Where does it cross the \\(x\\)-axis?",
    "options": [
      {
        "text": "(\\(0\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−1\\)). It finds \\(x = −1\\) but writes the point as (\\(0\\), \\(−1\\)); on the \\(x\\)-axis the point is (\\(−1\\), \\(0\\)).",
        "misconceptionId": "G9-OTHER:d13-A"
      },
      {
        "text": "(\\(−1\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. On the \\(x\\)-axis \\(y = 0\\), so \\(y\\) must change by \\(−2\\). With gradient \\(−2\\), \\(x\\) changes by \\(−2 ÷ −2 = 1\\). \\(x = −2 + 1 = −1\\), so the point is (\\(−1\\), \\(0\\))."
      },
      {
        "text": "(\\(2\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(0\\)). It multiplies the \\(y\\)-change by the gradient instead of dividing by it: \\(−2 × (−2) = 4\\), so \\(x = −2 + 4 = 2\\). For \\(y\\) to change by \\(−2\\) with gradient \\(−2\\), \\(x\\) changes by \\(−2 ÷ (−2) = 1\\).",
        "misconceptionId": "G9-OPSWAP:d13-C"
      },
      {
        "text": "(\\(−2\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(0\\)). It drops straight down from (\\(−2\\), \\(2\\)) to the \\(x\\)-axis, keeping \\(x = −2\\); the line slopes, so \\(x\\) changes as \\(y\\) falls to \\(0\\).",
        "misconceptionId": "G9-OTHER:d13-D"
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d13-A",
        "description": "Chose (\\(0\\), \\(−1\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — It finds \\(x = −1\\) but writes the point as (\\(0\\), \\(−1\\)); on the \\(x\\)-axis the point is (\\(−1\\), \\(0\\)).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OPSWAP:d13-C",
        "description": "Chose (\\(2\\), \\(0\\))",
        "rootCause": "Wrong Operation Substituted — It multiplies the \\(y\\)-change by the gradient instead of dividing by it: \\(−2 × (−2) = 4\\), so \\(x = −2 + 4 = 2\\).",
        "remediation": "For \\(y\\) to change by \\(−2\\) with gradient \\(−2\\), \\(x\\) changes by \\(−2 ÷ (−2) = 1\\)."
      },
      {
        "misconceptionId": "G9-OTHER:d13-D",
        "description": "Chose (\\(−2\\), \\(0\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — It drops straight down from (\\(−2\\), \\(2\\)) to the \\(x\\)-axis, keeping \\(x = −2\\); the line slopes, so \\(x\\) changes as \\(y\\) falls to \\(0\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C3",
    "clusterName": "Gradient",
    "tier": "C",
    "question": "A ramp into a building rises \\(40\\) cm and covers \\(4.8\\) m horizontally. Write its gradient as a fraction.",
    "options": [
      {
        "text": "\\(\\frac{1}{12}\\)",
        "correct": true,
        "feedback": "Correct. Use the same unit: \\(40\\) cm = \\(\\frac{2}{5}\\) m. Gradient = rise ÷ run = \\(\\frac{2}{5} ÷ \\frac{24}{5} = \\frac{1}{12}\\)."
      },
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\). That is just the rise in metres; it has to be divided by the run.",
        "misconceptionId": "G9-GRADIENT:d14-B"
      },
      {
        "text": "\\(\\frac{1}{13}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{13}\\). It divides the rise by the rise plus the run; the run is the horizontal distance alone.",
        "misconceptionId": "G9-WRONGOP:d14-C"
      },
      {
        "text": "\\(\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\). The unit change is wrong: \\(100\\) cm make \\(1\\) m, not \\(10\\).",
        "misconceptionId": "G9-OTHER:d14-D"
      }
    ],
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRADIENT:d14-B",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Gradient of a Graph Misread — That is just the rise in metres; it has to be divided by the run.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-WRONGOP:d14-C",
        "description": "Chose \\(\\frac{1}{13}\\)",
        "rootCause": "Wrong Operation Substituted — It divides the rise by the rise plus the run; the run is the horizontal distance alone.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d14-D",
        "description": "Chose \\(\\frac{5}{6}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The unit change is wrong: \\(100\\) cm make \\(1\\) m, not \\(10\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "tier": "C",
    "question": "A is (\\(−3\\), \\(2\\)) and B is (\\(5\\), \\(10\\)). The midpoint of AB is M, and the midpoint of AM is N. Find N.",
    "options": [
      {
        "text": "(\\(2\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(2\\)). It works out a quarter of the change from A to B, (\\(8 ÷ 4\\), \\(8 ÷ 4\\)), but does not add it to A.",
        "misconceptionId": "G9-INCOMPLETE:d15-A"
      },
      {
        "text": "(\\(\\frac{1}{2}\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(\\frac{1}{2}\\), \\(3\\)). It halves the coordinates of M, (\\(1\\), \\(6\\)); that is halfway to the origin, not to A.",
        "misconceptionId": "G9-OTHER:d15-B"
      },
      {
        "text": "(\\(−1\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. M = (\\(1\\), \\(6\\)) (half of each sum). N is the midpoint of (\\(−3\\), \\(2\\)) and (\\(1\\), \\(6\\)): (\\(−1\\), \\(4\\))."
      },
      {
        "text": "(\\(4\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−1\\)). It finds N but writes its coordinates the wrong way round; it is (\\(−1\\), \\(4\\)).",
        "misconceptionId": "G9-ROUND:d15-D"
      }
    ],
    "backward": "Calculating with negative numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d15-A",
        "description": "Chose (\\(2\\), \\(2\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out a quarter of the change from A to B, (\\(8 ÷ 4\\), \\(8 ÷ 4\\)), but does not add it to A.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:d15-B",
        "description": "Chose (\\(\\frac{1}{2}\\), \\(3\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — It halves the coordinates of M, (\\(1\\), \\(6\\)); that is halfway to the origin, not to A.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-ROUND:d15-D",
        "description": "Chose (\\(4\\), \\(−1\\))",
        "rootCause": "Rounding or Significant Figures Error — It finds N but writes its coordinates the wrong way round; it is (\\(−1\\), \\(4\\)).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "tier": "T",
    "question": "A line is perpendicular to \\(4x − 3y = 12\\). What is its gradient?",
    "options": [
      {
        "text": "\\(\\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{3}\\). That is the gradient of the line itself, \\(\\frac{4}{3}\\); a perpendicular line has gradient \\(−1 ÷ \\frac{4}{3}\\).",
        "misconceptionId": "G9-GRADIENT:d16-A"
      },
      {
        "text": "\\(−\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{1}{4}\\). It takes \\(4\\), the number in front of \\(x\\), as the gradient and turns it over; first rearrange: the gradient is \\(\\frac{4}{3}\\).",
        "misconceptionId": "G9-GRADIENT:d16-B"
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). It takes \\(−3\\), the number in front of \\(y\\), as the gradient and gives \\(−1 ÷ −3\\); rearrange first: the gradient is \\(\\frac{4}{3}\\).",
        "misconceptionId": "G9-GRADIENT:d16-C"
      },
      {
        "text": "\\(−\\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. Rearranged, \\(4x − 3y = 12\\) has gradient \\(\\frac{4}{3}\\). A perpendicular gradient is \\(−1 ÷ (\\frac{4}{3}) = −\\frac{3}{4}\\)."
      }
    ],
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRADIENT:d16-A",
        "description": "Chose \\(\\frac{4}{3}\\)",
        "rootCause": "Gradient of a Graph Misread — That is the gradient of the line itself, \\(\\frac{4}{3}\\); a perpendicular line has gradient \\(−1 ÷ \\frac{4}{3}\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-GRADIENT:d16-B",
        "description": "Chose \\(−\\frac{1}{4}\\)",
        "rootCause": "Gradient of a Graph Misread — It takes \\(4\\), the number in front of \\(x\\), as the gradient and turns it over; first rearrange: the gradient is \\(\\frac{4}{3}\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-GRADIENT:d16-C",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Gradient of a Graph Misread — It takes \\(−3\\), the number in front of \\(y\\), as the gradient and gives \\(−1 ÷ −3\\); rearrange first: the gradient is \\(\\frac{4}{3}\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "tier": "H",
    "question": "Find the area of the triangle with vertices (\\(0\\), \\(−4\\)), (\\(−5\\), \\(4\\)) and (\\(2\\), \\(−3\\)). (No side lies along a grid line.)",
    "options": [
      {
        "text": "\\(56\\) square units",
        "correct": false,
        "feedback": "Chose \\(56\\) square units. That is the surrounding rectangle, \\(7 × 8 = 56\\); the three corner triangles outside the shape must come off.",
        "misconceptionId": "G9-AREA:d17-A"
      },
      {
        "text": "\\(\\frac{21}{2}\\) square units",
        "correct": true,
        "feedback": "Correct. The surrounding rectangle is \\(7\\) by \\(8\\), area \\(56\\). The three right-angled corner triangles have areas \\(20 + \\frac{49}{2} + 1 = \\frac{91}{2}\\). Area = \\(56 − \\frac{91}{2} = \\frac{21}{2}\\)."
      },
      {
        "text": "\\(\\frac{23}{2}\\) square units",
        "correct": false,
        "feedback": "Chose \\(\\frac{23}{2}\\) square units. It takes off only two corner triangles: \\(56 − 20 − \\frac{49}{2} = \\frac{23}{2}\\); the third, \\(1\\), must come off too.",
        "misconceptionId": "G9-INCOMPLETE:d17-C"
      },
      {
        "text": "\\(\\frac{63}{2}\\) square units",
        "correct": false,
        "feedback": "Chose \\(\\frac{63}{2}\\) square units. It takes off only the largest corner triangle: \\(56 − \\frac{49}{2} = \\frac{63}{2}\\); all three corner triangles must come off.",
        "misconceptionId": "G9-INCOMPLETE:d17-D"
      }
    ],
    "backward": "Calculating with negative numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:d17-A",
        "description": "Chose \\(56\\) square units",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — That is the surrounding rectangle, \\(7 × 8 = 56\\); the three corner triangles outside the shape must come off.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d17-C",
        "description": "Chose \\(\\frac{23}{2}\\) square units",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It takes off only two corner triangles: \\(56 − 20 − \\frac{49}{2} = \\frac{23}{2}\\); the third, \\(1\\), must come off too.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d17-D",
        "description": "Chose \\(\\frac{63}{2}\\) square units",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It takes off only the largest corner triangle: \\(56 − \\frac{49}{2} = \\frac{63}{2}\\); all three corner triangles must come off.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "tier": "H",
    "question": "Which point on the \\(x\\)-axis is equally far from A (\\(6\\), \\(6\\)) and from B (\\(1\\), \\(1\\))?",
    "options": [
      {
        "text": "(\\(7\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. Let the point be (\\(x\\), \\(0\\)). \\((x − 6)^{2} + 6^{2} = (x − 1)^{2} + 1^{2}\\). Expanding, the \\(x^{2}\\) terms cancel: \\(−12x + 72 = −2x + 2\\), so \\(x = 7\\). The point is (\\(7\\), \\(0\\))."
      },
      {
        "text": "(\\(−7\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(0\\)). It drops a minus sign when it divides to find \\(x\\); keep the sign of the number it divides by.",
        "misconceptionId": "G9-SIGN:d18-B"
      },
      {
        "text": "(\\(\\frac{7}{2}\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(\\frac{7}{2}\\), \\(0\\)). It drops the midpoint straight down onto the \\(x\\)-axis; that point is not equally far from both unless AB is horizontal.",
        "misconceptionId": "G9-OTHER:d18-C"
      },
      {
        "text": "(\\(0\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(7\\)). That point really is equally far from A and B — \\(37\\) from each — but it is on the \\(y\\)-axis, and the question asks for a point on the \\(x\\)-axis.",
        "misconceptionId": "G9-WRONGQ:d18-D"
      }
    ],
    "backward": "Pythagoras' theorem, from Stage 9 (S9-Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d18-B",
        "description": "Chose (\\(−7\\), \\(0\\))",
        "rootCause": "Sign Error (Negative Numbers) — It drops a minus sign when it divides to find \\(x\\); keep the sign of the number it divides by.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:d18-C",
        "description": "Chose (\\(\\frac{7}{2}\\), \\(0\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — It drops the midpoint straight down onto the \\(x\\)-axis; that point is not equally far from both unless AB is horizontal.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGQ:d18-D",
        "description": "Chose (\\(0\\), \\(7\\))",
        "rootCause": "Wrong Value Reported — That point really is equally far from A and B — \\(37\\) from each — but it is on the \\(y\\)-axis, and the question asks for a point on the \\(x\\)-axis.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "tier": "H",
    "question": "How many points with whole-number coordinates, \\(x ≥ 0\\) and \\(y ≥ 0\\), lie on the line \\(10x + 4y = 80\\)?",
    "options": [
      {
        "text": "\\(9\\) points",
        "correct": false,
        "feedback": "Chose \\(9\\) points. It counts every whole \\(x\\) from \\(0\\) to \\(8\\), \\(9\\) values, but most of them give a \\(y\\) that is not a whole number.",
        "misconceptionId": "G9-NUMSET:d19-A"
      },
      {
        "text": "\\(3\\) points",
        "correct": false,
        "feedback": "Chose \\(3\\) points. It leaves out the solutions with \\(x = 0\\) or \\(y = 0\\); those count too, since \\(x ≥ 0\\) and \\(y ≥ 0\\).",
        "misconceptionId": "G9-INEQUALITY:d19-B"
      },
      {
        "text": "\\(21\\) points",
        "correct": false,
        "feedback": "Chose \\(21\\) points. It counts every whole \\(y\\) from \\(0\\) to \\(20\\), \\(21\\) values, but most of them give an \\(x\\) that is not a whole number.",
        "misconceptionId": "G9-NUMSET:d19-C"
      },
      {
        "text": "\\(5\\) points",
        "correct": true,
        "feedback": "Correct. Try each whole \\(x\\) from \\(0\\) and keep those giving a whole \\(y ≥ 0\\): (\\(0\\), \\(20\\)), (\\(2\\), \\(15\\)), (\\(4\\), \\(10\\)), (\\(6\\), \\(5\\)), (\\(8\\), \\(0\\)). That is \\(5\\)."
      }
    ],
    "backward": "Substituting values into an equation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d19-A",
        "description": "Chose \\(9\\) points",
        "rootCause": "Number Set Classification Confused — It counts every whole \\(x\\) from \\(0\\) to \\(8\\), \\(9\\) values, but most of them give a \\(y\\) that is not a whole number.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d19-B",
        "description": "Chose \\(3\\) points",
        "rootCause": "Inequality Direction Reversed — It leaves out the solutions with \\(x = 0\\) or \\(y = 0\\); those count too, since \\(x ≥ 0\\) and \\(y ≥ 0\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-NUMSET:d19-C",
        "description": "Chose \\(21\\) points",
        "rootCause": "Number Set Classification Confused — It counts every whole \\(y\\) from \\(0\\) to \\(20\\), \\(21\\) values, but most of them give an \\(x\\) that is not a whole number.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "tier": "H",
    "question": "A line through P (\\(9\\), \\(3\\)) meets the line \\(y = 3x − 4\\) at right angles. Find the point where they meet.",
    "options": [
      {
        "text": "(\\(0\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−4\\)). That is where \\(y = 3x − 4\\) crosses the \\(y\\)-axis, not where the two lines meet.",
        "misconceptionId": "G9-SIMULT:d20-A"
      },
      {
        "text": "(\\(\\frac{3}{2}\\), \\(\\frac{1}{2}\\))",
        "correct": false,
        "feedback": "Chose (\\(\\frac{3}{2}\\), \\(\\frac{1}{2}\\)). It uses gradient \\(\\frac{1}{3}\\) for the line through P; at right angles to gradient \\(3\\) the gradient is \\(−\\frac{1}{3}\\).",
        "misconceptionId": "G9-GRADIENT:d20-B"
      },
      {
        "text": "(\\(0\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(6\\)). That is where the line through P at right angles crosses the \\(y\\)-axis; it must be solved with the given line.",
        "misconceptionId": "G9-INTERCEPT:d20-C"
      },
      {
        "text": "(\\(3\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. The gradient at right angles to \\(3\\) is \\(−\\frac{1}{3}\\), so the line through P is \\(y = −\\frac{x}{3} + 6\\). Setting \\(3x − 4\\) equal to it gives \\(x = 3\\), \\(y = 5\\): the point (\\(3\\), \\(5\\))."
      }
    ],
    "backward": "Solving simultaneous linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d20-A",
        "description": "Chose (\\(0\\), \\(−4\\))",
        "rootCause": "Simultaneous Equations Substitution Error — That is where \\(y = 3x − 4\\) crosses the \\(y\\)-axis, not where the two lines meet.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-GRADIENT:d20-B",
        "description": "Chose (\\(\\frac{3}{2}\\), \\(\\frac{1}{2}\\))",
        "rootCause": "Gradient of a Graph Misread — It uses gradient \\(\\frac{1}{3}\\) for the line through P; at right angles to gradient \\(3\\) the gradient is \\(−\\frac{1}{3}\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-INTERCEPT:d20-C",
        "description": "Chose (\\(0\\), \\(6\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is where the line through P at right angles crosses the \\(y\\)-axis; it must be solved with the given line.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "A ladder on a playground plan meets a slide, \\(3x − 2y = 11\\), at right angles. Find the gradient of the ladder.",
    "options": [
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). It turns \\(\\frac{3}{2}\\) over but keeps the sign; perpendicular gradients multiply to \\(−1\\), so the sign changes too.",
        "misconceptionId": "G9-SIGN:r1-A"
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). It takes \\(−2\\), the number in front of \\(y\\), as the gradient and gives \\(−1 ÷ −2\\); rearrange first: the gradient is \\(\\frac{3}{2}\\).",
        "misconceptionId": "G9-GRADIENT:r1-B"
      },
      {
        "text": "\\(−\\frac{2}{3}\\)",
        "correct": true,
        "feedback": "Correct. Rearranged, \\(3x − 2y = 11\\) has gradient \\(\\frac{3}{2}\\). A perpendicular gradient is \\(−1 ÷ (\\frac{3}{2}) = −\\frac{2}{3}\\)."
      },
      {
        "text": "\\(−\\frac{11}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{11}{2}\\). That is \\(11 ÷ −2\\), the \\(y\\)-intercept of the line, not a gradient; the gradient is \\(\\frac{3}{2}\\), so the perpendicular one is \\(−1 ÷ (\\frac{3}{2})\\).",
        "misconceptionId": "G9-GRADIENT:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the gradient of a line perpendicular to ax + by = c.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r1-A",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Sign Error (Negative Numbers) — It turns \\(\\frac{3}{2}\\) over but keeps the sign; perpendicular gradients multiply to \\(−1\\), so the sign changes too.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-GRADIENT:r1-B",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Gradient of a Graph Misread — It takes \\(−2\\), the number in front of \\(y\\), as the gradient and gives \\(−1 ÷ −2\\); rearrange first: the gradient is \\(\\frac{3}{2}\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-GRADIENT:r1-D",
        "description": "Chose \\(−\\frac{11}{2}\\)",
        "rootCause": "Gradient of a Graph Misread — That is \\(11 ÷ −2\\), the \\(y\\)-intercept of the line, not a gradient; the gradient is \\(\\frac{3}{2}\\), so the perpendicular one is \\(−1 ÷ (\\frac{3}{2})\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "On a site plan a straight water pipe runs along \\(y = 2x + 2\\). A tap at (\\(4\\), \\(5\\)) is joined to the pipe by the shortest possible straight branch, which meets the pipe at right angles. Where does the branch meet the pipe?",
    "options": [
      {
        "text": "(\\(2\\), \\(6\\))",
        "correct": true,
        "feedback": "Correct. The gradient at right angles to \\(2\\) is \\(−\\frac{1}{2}\\), so the path from the tap is \\(y = −\\frac{x}{2} + 7\\). Setting \\(2x + 2\\) equal to it gives \\(x = 2\\), \\(y = 6\\): the point (\\(2\\), \\(6\\))."
      },
      {
        "text": "(\\(4\\), \\(10\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(10\\)). It goes straight up or down from the tap to the line, keeping \\(x = 4\\); that path is not at right angles to the line.",
        "misconceptionId": "G9-OTHER:r2-B"
      },
      {
        "text": "(\\(0\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(7\\)). That is where the path from the tap at right angles crosses the \\(y\\)-axis; it must be solved with the given line.",
        "misconceptionId": "G9-INTERCEPT:r2-C"
      },
      {
        "text": "(\\(\\frac{3}{2}\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(\\frac{3}{2}\\), \\(5\\)). It goes straight across from the tap to the line, keeping \\(y = 5\\); that path is not at right angles to the line.",
        "misconceptionId": "G9-OTHER:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding where a perpendicular from a point meets a line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r2-B",
        "description": "Chose (\\(4\\), \\(10\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — It goes straight up or down from the tap to the line, keeping \\(x = 4\\); that path is not at right angles to the line.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INTERCEPT:r2-C",
        "description": "Chose (\\(0\\), \\(7\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is where the path from the tap at right angles crosses the \\(y\\)-axis; it must be solved with the given line.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-OTHER:r2-D",
        "description": "Chose (\\(\\frac{3}{2}\\), \\(5\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — It goes straight across from the tap to the line, keeping \\(y = 5\\); that path is not at right angles to the line.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "At a ticket counter, a child ticket costs ₹\\(20\\) and an adult ticket ₹\\(30\\). A group spends exactly ₹\\(240\\) (it may buy no tickets of one kind). How many different mixes of child and adult tickets are possible?",
    "options": [
      {
        "text": "\\(5\\) mixes",
        "correct": true,
        "feedback": "Correct. Try each whole number of child tickets from \\(0\\) and keep those leaving a whole number of adult tickets: \\(0\\) child and \\(8\\) adult, \\(3\\) and \\(6\\), \\(6\\) and \\(4\\), \\(9\\) and \\(2\\), \\(12\\) and \\(0\\). That is \\(5\\)."
      },
      {
        "text": "\\(9\\) mixes",
        "correct": false,
        "feedback": "Chose \\(9\\) mixes. It counts every whole number of adult tickets from \\(0\\) to \\(8\\), \\(9\\) values, but most of them leave an amount that will not buy a whole number of child tickets.",
        "misconceptionId": "G9-NUMSET:r3-B"
      },
      {
        "text": "\\(2\\) mixes",
        "correct": false,
        "feedback": "Chose \\(2\\) mixes. It counts only the two mixes that buy one kind of ticket alone; there are more between them, one every time the child tickets go up by \\(3\\).",
        "misconceptionId": "G9-INCOMPLETE:r3-C"
      },
      {
        "text": "\\(6\\) mixes",
        "correct": false,
        "feedback": "Chose \\(6\\) mixes. It steps one mix too far: \\(15\\) child tickets would need \\(−2\\) adult tickets, which is not possible.",
        "misconceptionId": "G9-OTHER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the whole-number points on a line ax + by = c.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:r3-B",
        "description": "Chose \\(9\\) mixes",
        "rootCause": "Number Set Classification Confused — It counts every whole number of adult tickets from \\(0\\) to \\(8\\), \\(9\\) values, but most of them leave an amount that will not buy a whole number of child tickets.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r3-C",
        "description": "Chose \\(2\\) mixes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It counts only the two mixes that buy one kind of ticket alone; there are more between them, one every time the child tickets go up by \\(3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:r3-D",
        "description": "Chose \\(6\\) mixes",
        "rootCause": "Not Yet Grouped (Grade 9) — It steps one mix too far: \\(15\\) child tickets would need \\(−2\\) adult tickets, which is not possible.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "A triangular sail is drawn on a grid in metres with corners (\\(−4\\), \\(−4\\)), (\\(3\\), \\(2\\)) and (\\(−5\\), \\(4\\)). No side runs along a grid line. How many square metres of cloth does it need?",
    "options": [
      {
        "text": "\\(33\\) m²",
        "correct": false,
        "feedback": "Chose \\(33\\) m². That is the area outside the shape, \\(21 + 8 + 4 = 33\\); the triangle is what is left of the rectangle.",
        "misconceptionId": "G9-AREA:r4-A"
      },
      {
        "text": "\\(32\\) m²",
        "correct": false,
        "feedback": "Chose \\(32\\) m². It takes the triangle as half the rectangle, \\(64 ÷ 2 = 32\\); that holds only when a side of the triangle is a side of the rectangle.",
        "misconceptionId": "G9-INCOMPLETE:r4-B"
      },
      {
        "text": "\\(31\\) m²",
        "correct": true,
        "feedback": "Correct. The surrounding rectangle is \\(8\\) by \\(8\\), area \\(64\\). The three right-angled corner triangles have areas \\(21 + 8 + 4 = 33\\). Area = \\(64 − 33 = 31\\)."
      },
      {
        "text": "\\(64\\) m²",
        "correct": false,
        "feedback": "Chose \\(64\\) m². That is the surrounding rectangle, \\(8 × 8 = 64\\); the three corner triangles outside the shape must come off.",
        "misconceptionId": "G9-AREA:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the area of a triangle from its vertices with a surrounding rectangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:r4-A",
        "description": "Chose \\(33\\) m²",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — That is the area outside the shape, \\(21 + 8 + 4 = 33\\); the triangle is what is left of the rectangle.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r4-B",
        "description": "Chose \\(32\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It takes the triangle as half the rectangle, \\(64 ÷ 2 = 32\\); that holds only when a side of the triangle is a side of the rectangle.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-AREA:r4-D",
        "description": "Chose \\(64\\) m²",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — That is the surrounding rectangle, \\(8 × 8 = 64\\); the three corner triangles outside the shape must come off.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "Along a straight village path from the gate A (\\(−1\\), \\(5\\)) to the well B (\\(−9\\), \\(−7\\)), a lamp stands halfway, and a bench halfway between the gate and the lamp. Where is the bench?",
    "options": [
      {
        "text": "(\\(2\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(−3\\)). It finds the bench but writes its coordinates the wrong way round; it is (\\(−3\\), \\(2\\)).",
        "misconceptionId": "G9-ROUND:r5-A"
      },
      {
        "text": "(\\(−3\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. The lamp = (\\(−5\\), \\(−1\\)) (half of each sum). The bench is the midpoint of (\\(−1\\), \\(5\\)) and (\\(−5\\), \\(−1\\)): (\\(−3\\), \\(2\\))."
      },
      {
        "text": "(\\(−7\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(−4\\)). It takes the midpoint of the lamp and B; the bench is between A and the lamp.",
        "misconceptionId": "G9-TURNING:r5-C"
      },
      {
        "text": "(\\(−5\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(−1\\)). That is the lamp, the midpoint of AB; the bench is halfway again, between A and the lamp.",
        "misconceptionId": "G9-TURNING:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a midpoint of a midpoint.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:r5-A",
        "description": "Chose (\\(2\\), \\(−3\\))",
        "rootCause": "Rounding or Significant Figures Error — It finds the bench but writes its coordinates the wrong way round; it is (\\(−3\\), \\(2\\)).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-TURNING:r5-C",
        "description": "Chose (\\(−7\\), \\(−4\\))",
        "rootCause": "Turning Point Misidentified on a Graph — It takes the midpoint of the lamp and B; the bench is between A and the lamp.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-TURNING:r5-D",
        "description": "Chose (\\(−5\\), \\(−1\\))",
        "rootCause": "Turning Point Misidentified on a Graph — That is the lamp, the midpoint of AB; the bench is halfway again, between A and the lamp.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "On a map, a straight canal has gradient \\(−2\\) and passes through a lock at (\\(3\\), \\(4\\)). A river runs along the \\(x\\)-axis. At which point does the canal meet the river?",
    "options": [
      {
        "text": "(\\(5\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. On the \\(x\\)-axis \\(y = 0\\), so \\(y\\) must change by \\(−4\\). With gradient \\(−2\\), \\(x\\) changes by \\(−4 ÷ −2 = 2\\). \\(x = 3 + 2 = 5\\), so the point is (\\(5\\), \\(0\\))."
      },
      {
        "text": "(\\(0\\), \\(10\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(10\\)). That is where the line crosses the \\(y\\)-axis, \\(c = 10\\); the \\(x\\)-axis is where \\(y = 0\\).",
        "misconceptionId": "G9-INTERCEPT:r6-B"
      },
      {
        "text": "(\\(−5\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(0\\)). It solves \\(0 = −2x + 10\\) as \\(x = 10 ÷ −2 = −5\\), losing the minus sign: \\(x\\) = −\\(c ÷ m\\).",
        "misconceptionId": "G9-SIGN:r6-C"
      },
      {
        "text": "(\\(0\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(5\\)). It works out \\(x = 5\\) correctly but writes the pair the wrong way round; on the river \\(y = 0\\), so the point is (\\(5\\), \\(0\\)).",
        "misconceptionId": "G9-ROUND:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding where a line through a point crosses the \\(x\\)-axis.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:r6-B",
        "description": "Chose (\\(0\\), \\(10\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is where the line crosses the \\(y\\)-axis, \\(c = 10\\); the \\(x\\)-axis is where \\(y = 0\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-SIGN:r6-C",
        "description": "Chose (\\(−5\\), \\(0\\))",
        "rootCause": "Sign Error (Negative Numbers) — It solves \\(0 = −2x + 10\\) as \\(x = 10 ÷ −2 = −5\\), losing the minus sign: \\(x\\) = −\\(c ÷ m\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-ROUND:r6-D",
        "description": "Chose (\\(0\\), \\(5\\))",
        "rootCause": "Rounding or Significant Figures Error — It works out \\(x = 5\\) correctly but writes the pair the wrong way round; on the river \\(y = 0\\), so the point is (\\(5\\), \\(0\\)).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "Two villages, A (\\(−3\\), \\(3\\)) and B (\\(−5\\), \\(5\\)), are on a map, and a straight river runs along the \\(x\\)-axis. A water pump on the river must be equally far from both villages. Where should it go?",
    "options": [
      {
        "text": "(\\(8\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(0\\)). It drops a minus sign when it divides to find \\(x\\); keep the sign of the number it divides by.",
        "misconceptionId": "G9-SIGN:r7-A"
      },
      {
        "text": "(\\(−4\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(4\\)). That is the midpoint of AB; it is equally far from A and B but not on the \\(x\\)-axis.",
        "misconceptionId": "G9-TURNING:r7-B"
      },
      {
        "text": "(\\(−4\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(0\\)). When a bracket is squared out, the square of its number term is left out, so the two sides no longer balance: \\(6x + 9 = 10x + 25\\) gives \\(x = −4\\). It is also where the midpoint of AB drops onto the river, which is not equally far from both unless AB is horizontal.",
        "misconceptionId": "G9-INCOMPLETE:r7-C"
      },
      {
        "text": "(\\(−8\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. Let the point be (\\(x\\), \\(0\\)). \\((x − (−3))^{2} + 3^{2} = (x − (−5))^{2} + 5^{2}\\). Expanding, the \\(x^{2}\\) terms cancel: \\(6x + 18 = 10x + 50\\), so \\(x = −8\\). The point is (\\(−8\\), \\(0\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the point on an axis equally far from two points.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r7-A",
        "description": "Chose (\\(8\\), \\(0\\))",
        "rootCause": "Sign Error (Negative Numbers) — It drops a minus sign when it divides to find \\(x\\); keep the sign of the number it divides by.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-TURNING:r7-B",
        "description": "Chose (\\(−4\\), \\(4\\))",
        "rootCause": "Turning Point Misidentified on a Graph — That is the midpoint of AB; it is equally far from A and B but not on the \\(x\\)-axis.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r7-C",
        "description": "Chose (\\(−4\\), \\(0\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — When a bracket is squared out, the square of its number term is left out, so the two sides no longer balance: \\(6x + 9 = 10x + 25\\) gives \\(x = −4\\).",
        "remediation": "It is also where the midpoint of AB drops onto the river, which is not equally far from both unless AB is horizontal."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "Three fence posts on a land plan are in one straight line: A (\\(4\\), \\(4\\)), B (\\(5\\), \\(6\\)) and C (\\(k\\), \\(8\\)). What is \\(k\\)?",
    "options": [
      {
        "text": "\\(k = 6\\)",
        "correct": true,
        "feedback": "Correct. The gradient of AB is \\(2 ÷ 1 = 2\\). From A to C the \\(y\\)-change is \\(4\\), so the \\(x\\)-change is \\(4 ÷ 2 = 2\\). \\(k = 4 + 2 = 6\\)."
      },
      {
        "text": "\\(k = 8\\)",
        "correct": false,
        "feedback": "Chose \\(k = 8\\). It moves across by the \\(y\\)-change itself: \\(4 + 4 = 8\\); that is right only when the gradient is \\(1\\).",
        "misconceptionId": "G9-INCOMPLETE:r8-B"
      },
      {
        "text": "\\(k = 7\\)",
        "correct": false,
        "feedback": "Chose \\(k = 7\\). It measures the \\(y\\)-change from A but steps across from B: \\(5 + 2\\) (that is, \\(4 ÷ 2\\)) = \\(7\\). Use the same point for both.",
        "misconceptionId": "G9-OTHER:r8-C"
      },
      {
        "text": "\\(k = 2\\)",
        "correct": false,
        "feedback": "Chose \\(k = 2\\). It steps the wrong way along \\(x\\): \\(4 − 2\\) (that is, \\(4 ÷ 2\\) taken off) = \\(2\\).",
        "misconceptionId": "G9-OTHER:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing coordinate of a point on the line through two points.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r8-B",
        "description": "Chose \\(k = 8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It moves across by the \\(y\\)-change itself: \\(4 + 4 = 8\\); that is right only when the gradient is \\(1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:r8-C",
        "description": "Chose \\(k = 7\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It measures the \\(y\\)-change from A but steps across from B: \\(5 + 2\\) (that is, \\(4 ÷ 2\\)) = \\(7\\).",
        "remediation": "Use the same point for both."
      },
      {
        "misconceptionId": "G9-OTHER:r8-D",
        "description": "Chose \\(k = 2\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It steps the wrong way along \\(x\\): \\(4 − 2\\) (that is, \\(4 ÷ 2\\) taken off) = \\(2\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "Which of these sites on a district map is equally far from the mobile towers A (\\(0\\), \\(1\\)) and B (\\(6\\), \\(−5\\))?",
    "options": [
      {
        "text": "(\\(−2\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(−1\\)). It is on the line through A at right angles to AB, not through the midpoint: its squared distances are \\(8\\) from A and \\(80\\) from B, not equal.",
        "misconceptionId": "G9-OTHER:r9-A"
      },
      {
        "text": "(\\(4\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−3\\)). It lies on the line AB itself, next to the midpoint: its squared distances are \\(32\\) from A and \\(8\\) from B, not equal.",
        "misconceptionId": "G9-OTHER:r9-B"
      },
      {
        "text": "(\\(1\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(−5\\)). It halves the difference of the coordinates instead of their sum for the midpoint: (\\((6 − 0) ÷ 2\\), \\((−5 − 1) ÷ 2\\)) = (\\(3\\), \\(−3\\)) instead of (\\(3\\), \\(−2\\)), and the same step of \\(2\\) left and \\(2\\) down lands on (\\(1\\), \\(−5\\)); its squared distances are \\(37\\) from A and \\(25\\) from B, not equal.",
        "misconceptionId": "G9-WRONGOP:r9-C"
      },
      {
        "text": "(\\(1\\), \\(−4\\))",
        "correct": true,
        "feedback": "Correct. The midpoint of AB is (\\(3\\), \\(−2\\)). (\\(1\\), \\(−4\\)) is \\(26\\) (squared) from A and \\(26\\) from B: equal, so it is on the perpendicular bisector."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing whether a point lies on the perpendicular bisector of a segment.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r9-A",
        "description": "Chose (\\(−2\\), \\(−1\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — It is on the line through A at right angles to AB, not through the midpoint: its squared distances are \\(8\\) from A and \\(80\\) from B, not equal.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:r9-B",
        "description": "Chose (\\(4\\), \\(−3\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — It lies on the line AB itself, next to the midpoint: its squared distances are \\(32\\) from A and \\(8\\) from B, not equal.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:r9-C",
        "description": "Chose (\\(1\\), \\(−5\\))",
        "rootCause": "Wrong Operation Substituted — It halves the difference of the coordinates instead of their sum for the midpoint: (\\((6 − 0) ÷ 2\\), \\((−5 − 1) ÷ 2\\)) = (\\(3\\), \\(−3\\)) instead of (\\(3\\), \\(−2\\)), and the same step of \\(2\\) left and \\(2\\) down lands on (\\(1\\), \\(−5\\)); its squared distances are \\(37\\) from A and \\(25\\) from B, not equal.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "\\(k\\) is the \\(x\\)-coordinate of a point (\\(k\\), \\(−3\\)) on a straight line that also passes through (\\(3\\), \\(5\\)) and has gradient \\(\\frac{2}{3}\\). Find \\(k\\).",
    "options": [
      {
        "text": "\\(−\\frac{9}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{9}{2}\\). It takes away \\(\\frac{15}{2}\\), the known point's \\(y\\)-coordinate \\(5\\) divided by the gradient, from \\(3\\); divide the change in \\(y\\) instead.",
        "misconceptionId": "G9-WRONGOP:r10-A"
      },
      {
        "text": "\\(−\\frac{7}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{7}{3}\\). It uses the gradient upside down: the change in \\(y\\) is gradient × change in \\(x\\).",
        "misconceptionId": "G9-FRACTION:r10-B"
      },
      {
        "text": "\\(−9\\)",
        "correct": true,
        "feedback": "Correct. Change in \\(y = 5 − (−3) = 8\\). Gradient \\(\\frac{2}{3}\\) means change in \\(x = 8 ÷ \\frac{2}{3} = 12\\), so \\(k = 3 − 12 = −9\\)."
      },
      {
        "text": "\\(−7\\)",
        "correct": false,
        "feedback": "Chose \\(−7\\). It adds the change to the wrong coordinate of the known point.",
        "misconceptionId": "G9-WRONGOP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing coordinate from the gradient.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r10-A",
        "description": "Chose \\(−\\frac{9}{2}\\)",
        "rootCause": "Wrong Operation Substituted — It takes away \\(\\frac{15}{2}\\), the known point's \\(y\\)-coordinate \\(5\\) divided by the gradient, from \\(3\\); divide the change in \\(y\\) instead.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-FRACTION:r10-B",
        "description": "Chose \\(−\\frac{7}{3}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It uses the gradient upside down: the change in \\(y\\) is gradient × change in \\(x\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-WRONGOP:r10-D",
        "description": "Chose \\(−7\\)",
        "rootCause": "Wrong Operation Substituted — It adds the change to the wrong coordinate of the known point.",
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
  title: "Straight Lines — Speed & Strategy",
  subtitle: "Grade 9 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 25-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every straight lines cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 25 minutes for them. Some are quick one-step questions that should take well under a minute; others are longer problems that can take two or three minutes, so plan your time. Three of the timed questions are traps: they look routine but hide a common pitfall, so read each one carefully before you answer. The last four diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1500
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
