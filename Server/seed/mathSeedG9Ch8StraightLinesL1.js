// Straight Lines — Grade 9, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch08-straight-lines-level-1.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch8StraightLinesL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-8-straight-lines";
const CHAPTER_NAME = "Straight Lines";
const LEVEL = 1;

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
    "question": "A point has abscissa \\(4\\) and ordinate \\(−2\\). In which quadrant does it lie?",
    "options": [
      {
        "text": "Quadrant \\(1\\)",
        "correct": false,
        "feedback": "Chose Quadrant \\(1\\). It decides from the \\(x\\)-coordinate alone. Quadrant \\(1\\) is right of the \\(y\\)-axis and above the \\(x\\)-axis; this point is right of the \\(y\\)-axis and below the \\(x\\)-axis.",
        "misconceptionId": "G9-OTHER:w1-A"
      },
      {
        "text": "Quadrant \\(2\\)",
        "correct": false,
        "feedback": "Chose Quadrant \\(2\\). That is where (\\(−2\\), \\(4\\)) lies: the first coordinate is the \\(x\\)-coordinate, which says left or right, and the second says up or down.",
        "misconceptionId": "G9-OTHER:w1-B"
      },
      {
        "text": "Quadrant \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(x = 4\\) is positive, so the point is right of the \\(y\\)-axis; \\(y = −2\\) is negative, so it is below the \\(x\\)-axis. Counting anticlockwise from the top right, that is Quadrant \\(4\\)."
      },
      {
        "text": "Quadrant \\(3\\)",
        "correct": false,
        "feedback": "Chose Quadrant \\(3\\). It decides from the \\(y\\)-coordinate alone. Quadrant \\(3\\) is left of the \\(y\\)-axis and below the \\(x\\)-axis; this point is right of the \\(y\\)-axis and below the \\(x\\)-axis.",
        "misconceptionId": "G9-OTHER:w1-D"
      }
    ],
    "retryHint": "The abscissa is the \\(x\\)-coordinate and the ordinate is the \\(y\\)-coordinate. Look at the sign of each: \\(x\\) says left or right, \\(y\\) says up or down. Quadrants are numbered anticlockwise from the top right.",
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w1-A",
        "description": "Chose Quadrant \\(1\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It decides from the \\(x\\)-coordinate alone.",
        "remediation": "Quadrant \\(1\\) is right of the \\(y\\)-axis and above the \\(x\\)-axis; this point is right of the \\(y\\)-axis and below the \\(x\\)-axis."
      },
      {
        "misconceptionId": "G9-OTHER:w1-B",
        "description": "Chose Quadrant \\(2\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is where (\\(−2\\), \\(4\\)) lies: the first coordinate is the \\(x\\)-coordinate, which says left or right, and the second says up or down.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:w1-D",
        "description": "Chose Quadrant \\(3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It decides from the \\(y\\)-coordinate alone.",
        "remediation": "Quadrant \\(3\\) is left of the \\(y\\)-axis and below the \\(x\\)-axis; this point is right of the \\(y\\)-axis and below the \\(x\\)-axis."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "The cost C rupees of printing \\(n\\) posters is given by C = \\(30 + 11n\\). What is the gradient of the graph of C against \\(n\\)?",
    "options": [
      {
        "text": "\\(−11\\)",
        "correct": false,
        "feedback": "Chose \\(−11\\). It gives the gradient a minus sign, but the \\(n\\)-term is added, so the gradient is positive.",
        "misconceptionId": "G9-SIGN:w2-A"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). That is the first number in the equation, but it is the constant; the gradient is the number multiplying \\(n\\).",
        "misconceptionId": "G9-GRADIENT:w2-B"
      },
      {
        "text": "\\(41\\)",
        "correct": false,
        "feedback": "Chose \\(41\\). That is the cost of one poster, not the rate: \\(30 + 11 × 1 = 41\\) rupees when \\(n = 1\\); the gradient is the extra cost for each further poster, the number multiplying \\(n\\), which is \\(11\\).",
        "misconceptionId": "G9-RATE:w2-C"
      },
      {
        "text": "\\(11\\)",
        "correct": true,
        "feedback": "Correct. The number multiplying \\(n\\) is \\(11\\), so the gradient is \\(11\\)."
      }
    ],
    "retryHint": "Write the equation as \\(y\\) = mx + c; m is the number multiplying \\(x\\).",
    "backward": "Linear functions written as \\(y\\) = mx + c, from Chapter 7 (Ch7).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w2-A",
        "description": "Chose \\(−11\\)",
        "rootCause": "Sign Error (Negative Numbers) — It gives the gradient a minus sign, but the \\(n\\)-term is added, so the gradient is positive.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-GRADIENT:w2-B",
        "description": "Chose \\(30\\)",
        "rootCause": "Gradient of a Graph Misread — That is the first number in the equation, but it is the constant; the gradient is the number multiplying \\(n\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-RATE:w2-C",
        "description": "Chose \\(41\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the cost of one poster, not the rate: \\(30 + 11 × 1 = 41\\) rupees when \\(n = 1\\); the gradient is the extra cost for each further poster, the number multiplying \\(n\\), which is \\(11\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "The line drawn on the grid passes through A (\\(−2\\), \\(−2\\)) and B (\\(−2\\), \\(5\\)). Which equation describes it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 460\" width=\"460\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 7 and y from −7 to 7; point A at (−2, −2); point B at (−2, 5); a straight line passes through (−2, −2) and (−2, 5).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 7 and y from −7 to 7; point A at (−2, −2); point B at (−2, 5); a straight line passes through (−2, −2) and (−2, 5).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"426\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"426\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"426\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"426\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"426\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"426\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"426\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"426\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"426\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"426\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"426\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"438\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,230 435,225 435,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"436\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"174\" y1=\"426\" x2=\"174\" y2=\"34\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"174\" cy=\"286\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"278\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"174\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = −x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = −x − 2\\). It writes the shared coordinate as a sum, \\(x + y = −2\\), which slopes downwards; the shared coordinate alone gives the line: \\(x = −2\\).",
        "misconceptionId": "G9-SIMULT:w3-A"
      },
      {
        "text": "\\(y = −2x\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x\\). It turns the shared coordinate \\(−2\\) into a gradient, giving a sloping line through the origin; the shared coordinate gives a vertical line.",
        "misconceptionId": "G9-SIMULT:w3-B"
      },
      {
        "text": "\\(y = −2\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2\\). Both points have the same \\(x\\)-coordinate, so the line is vertical: \\(x = −2\\), not \\(y = −2\\).",
        "misconceptionId": "G9-OTHER:w3-C"
      },
      {
        "text": "\\(x = −2\\)",
        "correct": true,
        "feedback": "Correct. Both points have \\(x\\)-coordinate \\(−2\\), so the line is vertical: every point on it has \\(x = −2\\)."
      }
    ],
    "retryHint": "Points with the same \\(x\\)-coordinate lie on a vertical line \\(x = k\\); the same \\(y\\)-coordinate, a horizontal line \\(y = k\\).",
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "In a later chapter conditions such as \\(x &gt; 0\\) and \\(y &gt; 0\\) describe regions bounded by lines.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:w3-A",
        "description": "Chose \\(y = −x − 2\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It writes the shared coordinate as a sum, \\(x + y = −2\\), which slopes downwards; the shared coordinate alone gives the line: \\(x = −2\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:w3-B",
        "description": "Chose \\(y = −2x\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It turns the shared coordinate \\(−2\\) into a gradient, giving a sloping line through the origin; the shared coordinate gives a vertical line.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-OTHER:w3-C",
        "description": "Chose \\(y = −2\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Both points have the same \\(x\\)-coordinate, so the line is vertical: \\(x = −2\\), not \\(y = −2\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "Which of these lines is parallel to \\(y = 3x + 2\\)?",
    "options": [
      {
        "text": "\\(y = 4x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4x + 2\\). It has the same \\(y\\)-intercept, so it crosses the same point on the \\(y\\)-axis, but its gradient is different, so the lines are not parallel.",
        "misconceptionId": "G9-SIMULT:w4-A"
      },
      {
        "text": "\\(y = \\frac{x}{3} − 6\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{x}{3} − 6\\). Its gradient is \\(1 ÷ 3\\), not \\(3\\); parallel lines have exactly the same gradient.",
        "misconceptionId": "G9-SIMULT:w4-B"
      },
      {
        "text": "\\(y = 3x + 1\\)",
        "correct": true,
        "feedback": "Correct. Parallel lines have the same gradient. \\(y = 3x + 2\\) has gradient \\(3\\), and so does \\(y = 3x + 1\\)."
      },
      {
        "text": "\\(y = −\\frac{x}{3} − 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{3} − 3\\). Its gradient is \\(−1 ÷ 3\\): that line is perpendicular, not parallel.",
        "misconceptionId": "G9-SIMULT:w4-D"
      }
    ],
    "retryHint": "Parallel lines have the same gradient; the constant can be anything.",
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:w4-A",
        "description": "Chose \\(y = 4x + 2\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It has the same \\(y\\)-intercept, so it crosses the same point on the \\(y\\)-axis, but its gradient is different, so the lines are not parallel.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:w4-B",
        "description": "Chose \\(y = \\frac{x}{3} − 6\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Its gradient is \\(1 ÷ 3\\), not \\(3\\); parallel lines have exactly the same gradient.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:w4-D",
        "description": "Chose \\(y = −\\frac{x}{3} − 3\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Its gradient is \\(−1 ÷ 3\\): that line is perpendicular, not parallel.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "One of these lines has gradient \\(0\\). Which one?",
    "options": [
      {
        "text": "\\(y = 4x\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4x\\). It passes through the origin, where \\(y = 0\\), but it rises \\(4\\) for every \\(1\\) across, so its gradient is \\(4\\).",
        "misconceptionId": "G9-SIMULT:w5-A"
      },
      {
        "text": "\\(y = −4x\\)",
        "correct": false,
        "feedback": "Chose \\(y = −4x\\). Its gradient is \\(−4\\), a perfectly good number; it falls \\(4\\) for every \\(1\\) across.",
        "misconceptionId": "G9-SIMULT:w5-B"
      },
      {
        "text": "\\(x = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\). It is vertical: the change in \\(x\\) is \\(0\\), so the gradient is not defined, not \\(0\\).",
        "misconceptionId": "G9-GRADIENT:w5-C"
      },
      {
        "text": "\\(y = 4\\)",
        "correct": true,
        "feedback": "Correct. \\(y = 4\\) is horizontal: \\(y\\) does not change as \\(x\\) changes, so the change in \\(y\\) is always \\(0\\) and the gradient is \\(0\\)."
      }
    ],
    "retryHint": "A horizontal line has gradient \\(0\\); a vertical line has no defined gradient.",
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:w5-A",
        "description": "Chose \\(y = 4x\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It passes through the origin, where \\(y = 0\\), but it rises \\(4\\) for every \\(1\\) across, so its gradient is \\(4\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:w5-B",
        "description": "Chose \\(y = −4x\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Its gradient is \\(−4\\), a perfectly good number; it falls \\(4\\) for every \\(1\\) across.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-GRADIENT:w5-C",
        "description": "Chose \\(x = 4\\)",
        "rootCause": "Gradient of a Graph Misread — It is vertical: the change in \\(x\\) is \\(0\\), so the gradient is not defined, not \\(0\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "Find the midpoint of (\\(0\\), \\(−6\\)) and (\\(−6\\), \\(−4\\)).",
    "options": [
      {
        "text": "(\\(−3\\), \\(−5\\))",
        "correct": true,
        "feedback": "Correct. \\(x = (0 + (−6)) ÷ 2 = −3\\), \\(y = (−6 + (−4)) ÷ 2 = −5\\): (\\(−3\\), \\(−5\\))."
      },
      {
        "text": "(\\(3\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(5\\)). A negative coordinate is added as if it were positive.",
        "misconceptionId": "G9-SIGN:w6-B"
      },
      {
        "text": "(\\(−3\\), \\(−10\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−10\\)). Only the \\(x\\)-coordinates are halved; the \\(y\\)-coordinates must be halved too.",
        "misconceptionId": "G9-PARTIAL:w6-C"
      },
      {
        "text": "(\\(−3\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(1\\)). It halves the differences of the coordinates; the midpoint halves their sums.",
        "misconceptionId": "G9-OTHER:w6-D"
      }
    ],
    "retryHint": "Add the \\(x\\)-coordinates and halve; add the \\(y\\)-coordinates and halve.",
    "backward": "The midpoint of a line segment, from earlier years.",
    "forward": "In a later chapter the step from one point to another is written as a column vector.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w6-B",
        "description": "Chose (\\(3\\), \\(5\\))",
        "rootCause": "Sign Error (Negative Numbers) — A negative coordinate is added as if it were positive.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-PARTIAL:w6-C",
        "description": "Chose (\\(−3\\), \\(−10\\))",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Only the \\(x\\)-coordinates are halved; the \\(y\\)-coordinates must be halved too.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-OTHER:w6-D",
        "description": "Chose (\\(−3\\), \\(1\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — It halves the differences of the coordinates; the midpoint halves their sums.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "Where does the line \\(2y = −12x − 14\\) cross the \\(y\\)-axis? Give the \\(y\\)-value.",
    "options": [
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\). That is the gradient, the number multiplying \\(x\\).",
        "misconceptionId": "G9-GRADIENT:w7-A"
      },
      {
        "text": "\\(−\\frac{7}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{7}{6}\\). That is where the line crosses the \\(x\\)-axis, found by setting \\(y = 0\\).",
        "misconceptionId": "G9-INTERCEPT:w7-B"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). The minus sign in front of the \\(14\\) is dropped; after dividing by \\(2\\) the constant is \\(−7\\), not \\(7\\).",
        "misconceptionId": "G9-SIGN:w7-C"
      },
      {
        "text": "\\(−7\\)",
        "correct": true,
        "feedback": "Correct. Divide every term by \\(2\\): \\(y = −6x − 7\\), so the \\(y\\)-intercept is \\(−7\\)."
      }
    ],
    "retryHint": "Make \\(y\\) the subject first, dividing every term, then read the constant.",
    "backward": "Rearranging a formula to change its subject, from Chapter 3 (Ch3).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRADIENT:w7-A",
        "description": "Chose \\(−6\\)",
        "rootCause": "Gradient of a Graph Misread — That is the gradient, the number multiplying \\(x\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-INTERCEPT:w7-B",
        "description": "Chose \\(−\\frac{7}{6}\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is where the line crosses the \\(x\\)-axis, found by setting \\(y = 0\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-SIGN:w7-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Sign Error (Negative Numbers) — The minus sign in front of the \\(14\\) is dropped; after dividing by \\(2\\) the constant is \\(−7\\), not \\(7\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "Find the equation of the line through (\\(7\\), \\(5\\)) that is perpendicular to the \\(y\\)-axis.",
    "options": [
      {
        "text": "\\(y = 7\\)",
        "correct": false,
        "feedback": "Chose \\(y = 7\\). It uses the wrong coordinate of the point.",
        "misconceptionId": "G9-OTHER:w8-A"
      },
      {
        "text": "\\(x = 7\\)",
        "correct": false,
        "feedback": "Chose \\(x = 7\\). That line is vertical; the line asked for is horizontal.",
        "misconceptionId": "G9-OTHER:w8-B"
      },
      {
        "text": "\\(y = 5x\\)",
        "correct": false,
        "feedback": "Chose \\(y = 5x\\). That line slopes through the origin; a line perpendicular to the \\(y\\)-axis is horizontal.",
        "misconceptionId": "G9-SIMULT:w8-C"
      },
      {
        "text": "\\(y = 5\\)",
        "correct": true,
        "feedback": "Correct. Perpendicular to the \\(y\\)-axis means horizontal: every point has the same \\(y\\)-coordinate, \\(5\\), so \\(y = 5\\)."
      }
    ],
    "retryHint": "Perpendicular to the \\(y\\)-axis is horizontal \\((y = k)\\); parallel to it is vertical \\((x = k)\\).",
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w8-A",
        "description": "Chose \\(y = 7\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses the wrong coordinate of the point.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:w8-B",
        "description": "Chose \\(x = 7\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That line is vertical; the line asked for is horizontal.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIMULT:w8-C",
        "description": "Chose \\(y = 5x\\)",
        "rootCause": "Simultaneous Equations Substitution Error — That line slopes through the origin; a line perpendicular to the \\(y\\)-axis is horizontal.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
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
    "question": "Write the equation of the line with gradient \\(−\\frac{3}{2}\\) that crosses the \\(y\\)-axis at \\(−8\\).",
    "options": [
      {
        "text": "\\(y = \\frac{−3x}{2} − 8\\)",
        "correct": true,
        "feedback": "Correct. \\(y\\) = mx + c with \\(m = −\\frac{3}{2}\\) and \\(c = −8\\): \\(y = \\frac{−3x}{2} − 8\\)."
      },
      {
        "text": "\\(y = \\frac{−3x}{2} − 12\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{−3x}{2} − 12\\). It treats \\(−8\\) as where the line crosses the \\(x\\)-axis.",
        "misconceptionId": "G9-SIMULT:d1-B"
      },
      {
        "text": "\\(y = −8x − \\frac{3}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(y = −8x − \\frac{3}{2}\\). It swaps the gradient and the intercept: the gradient multiplies \\(x\\).",
        "misconceptionId": "G9-SWAP:d1-C"
      },
      {
        "text": "\\(y = \\frac{−3x}{2} + 8\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{−3x}{2} + 8\\). The line crosses the \\(y\\)-axis at \\(−8\\), so the constant is \\(−8\\).",
        "misconceptionId": "G9-SIMULT:d1-D"
      }
    ],
    "backward": "Linear functions written as \\(y\\) = mx + c, from Chapter 7 (Ch7).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d1-B",
        "description": "Chose \\(y = \\frac{−3x}{2} − 12\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It treats \\(−8\\) as where the line crosses the \\(x\\)-axis.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SWAP:d1-C",
        "description": "Chose \\(y = −8x − \\frac{3}{2}\\)",
        "rootCause": "Values Swapped (Order Confused) — It swaps the gradient and the intercept: the gradient multiplies \\(x\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-SIMULT:d1-D",
        "description": "Chose \\(y = \\frac{−3x}{2} + 8\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The line crosses the \\(y\\)-axis at \\(−8\\), so the constant is \\(−8\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "Point B is \\(4\\) units to the right and \\(10\\) units up from point A. Find the gradient of AB.",
    "options": [
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\). It divides the change in \\(x\\) by the change in \\(y\\); the gradient is change in \\(y\\) ÷ change in \\(x\\).",
        "misconceptionId": "G9-WRONGOP:d2-A"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). That is the change in \\(y\\) only; it still has to be divided by the change in \\(x\\).",
        "misconceptionId": "G9-INCOMPLETE:d2-B"
      },
      {
        "text": "\\(\\frac{5}{2}\\)",
        "correct": true,
        "feedback": "Correct. Gradient = up ÷ across = \\(10 ÷ 4 = \\frac{5}{2}\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). It takes the across step away from the up step instead of dividing.",
        "misconceptionId": "G9-OPSWAP:d2-D"
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "In a later chapter the gradient of a straight-line graph is read as a rate of change, such as a speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d2-A",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Wrong Operation Substituted — It divides the change in \\(x\\) by the change in \\(y\\); the gradient is change in \\(y\\) ÷ change in \\(x\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d2-B",
        "description": "Chose \\(10\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is the change in \\(y\\) only; it still has to be divided by the change in \\(x\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OPSWAP:d2-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Operation Substituted — It takes the across step away from the up step instead of dividing.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "Which line is perpendicular to \\(y = 4x + 4\\)?",
    "options": [
      {
        "text": "\\(y = 4x − 6\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4x − 6\\). It has the same gradient, so it is parallel.",
        "misconceptionId": "G9-SIMULT:d3-A"
      },
      {
        "text": "\\(y = −\\frac{x}{4} − 3\\)",
        "correct": true,
        "feedback": "Correct. Perpendicular gradients multiply to \\(−1\\): \\(4 × (−\\frac{1}{4}) = −1\\), so the line with gradient \\(−\\frac{1}{4}\\) is perpendicular."
      },
      {
        "text": "\\(y = −4x − 4\\)",
        "correct": false,
        "feedback": "Chose \\(y = −4x − 4\\). It changes the sign of the gradient but does not turn it upside down; \\(4 × (−4)\\) is not \\(−1\\).",
        "misconceptionId": "G9-FRACTION:d3-C"
      },
      {
        "text": "\\(y = \\frac{x}{4} − 7\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{x}{4} − 7\\). It turns the gradient upside down but keeps its sign; \\(4 × \\frac{1}{4} = 1\\), not \\(−1\\).",
        "misconceptionId": "G9-FRACTION:d3-D"
      }
    ],
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d3-A",
        "description": "Chose \\(y = 4x − 6\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It has the same gradient, so it is parallel.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-FRACTION:d3-C",
        "description": "Chose \\(y = −4x − 4\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It changes the sign of the gradient but does not turn it upside down; \\(4 × (−4)\\) is not \\(−1\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-FRACTION:d3-D",
        "description": "Chose \\(y = \\frac{x}{4} − 7\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It turns the gradient upside down but keeps its sign; \\(4 × \\frac{1}{4} = 1\\), not \\(−1\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "In a table of values for the line \\(y = 3x − 5\\), find the missing \\(y\\)-value for \\(x = −4\\).",
    "options": [
      {
        "text": "\\(−17\\)",
        "correct": true,
        "feedback": "Correct. \\(y = 3 × (−4) − 5 = −12 − 5 = −17\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). It works out \\(3 × (−4)\\) as positive; a positive times a negative is negative.",
        "misconceptionId": "G9-SIGN:d4-B"
      },
      {
        "text": "\\(−7\\)",
        "correct": false,
        "feedback": "Chose \\(−7\\). It uses + \\(5\\) instead of − \\(5\\) for the constant.",
        "misconceptionId": "G9-WRONGOP:d4-C"
      },
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\). It adds \\(3\\) and \\(−4\\) instead of multiplying them.",
        "misconceptionId": "G9-OPSWAP:d4-D"
      }
    ],
    "backward": "Substituting values into an equation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d4-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Sign Error (Negative Numbers) — It works out \\(3 × (−4)\\) as positive; a positive times a negative is negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-WRONGOP:d4-C",
        "description": "Chose \\(−7\\)",
        "rootCause": "Wrong Operation Substituted — It uses + \\(5\\) instead of − \\(5\\) for the constant.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OPSWAP:d4-D",
        "description": "Chose \\(−6\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(3\\) and \\(−4\\) instead of multiplying them.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "The diagram shows a point P on a coordinate grid. What are the coordinates of P?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 460\" width=\"460\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 7 and y from −7 to 7; point P is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 7 and y from −7 to 7; point P is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"426\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"426\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"426\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"426\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"426\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"426\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"426\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"426\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"426\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"426\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"426\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"438\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,230 435,225 435,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"436\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"314\" cy=\"398\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"390\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(10\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(10\\), \\(1\\)). It counts grid lines from the corner of the picture, not from the origin where the axes cross.",
        "misconceptionId": "G9-GRAPHREAD:d5-A"
      },
      {
        "text": "(\\(3\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(6\\)). P is below the \\(x\\)-axis, so its \\(y\\)-coordinate is negative.",
        "misconceptionId": "G9-SIGN:d5-B"
      },
      {
        "text": "(\\(−6\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(3\\)). The numbers are in the wrong order: the \\(x\\)-coordinate (across) comes first, then the \\(y\\)-coordinate (up or down).",
        "misconceptionId": "G9-OTHER:d5-C"
      },
      {
        "text": "(\\(3\\), \\(−6\\))",
        "correct": true,
        "feedback": "Correct. From the origin, P is \\(3\\) squares right and \\(6\\) squares down, so P is (\\(3\\), \\(−6\\))."
      }
    ],
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "In a later chapter points are moved on the grid by reflections, rotations and translations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHREAD:d5-A",
        "description": "Chose (\\(10\\), \\(1\\))",
        "rootCause": "Graph Read at the Wrong Grid Line — It counts grid lines from the corner of the picture, not from the origin where the axes cross.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-SIGN:d5-B",
        "description": "Chose (\\(3\\), \\(6\\))",
        "rootCause": "Sign Error (Negative Numbers) — P is below the \\(x\\)-axis, so its \\(y\\)-coordinate is negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:d5-C",
        "description": "Chose (\\(−6\\), \\(3\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — The numbers are in the wrong order: the \\(x\\)-coordinate (across) comes first, then the \\(y\\)-coordinate (up or down).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "On the garden plan in the diagram, a straight fence runs from A to B. Where does the middle post go?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 484\" width=\"460\" height=\"484\" role=\"img\" aria-label=\"A garden plan drawn on a coordinate grid with x from −7 to 7 and y from −7 to 7; point A at (1, 4); point B at (3, 6); segment AB is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A garden plan drawn on a coordinate grid with x from −7 to 7 and y from −7 to 7; point A at (1, 4); point B at (3, 6); segment AB is drawn.</title>\n<text class=\"caption\" x=\"230.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">garden plan</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"58\" x2=\"314\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"58\" x2=\"342\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"58\" x2=\"370\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"58\" x2=\"398\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"58\" x2=\"426\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"426\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"426\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"426\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"426\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"426\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"426\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"426\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"426\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"426\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"426\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"426\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"426\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"426\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"426\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"426\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"254\" x2=\"438\" y2=\"254\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,254 435,249 435,259\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"460\" x2=\"230\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,40 225,49 235,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"274\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"269\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"258\" y1=\"142\" x2=\"314\" y2=\"86\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"258\" cy=\"142\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"251\" y=\"134\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"314\" cy=\"86\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"104\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(1\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(1\\)). It halves the differences of the coordinates; the midpoint halves their sums.",
        "misconceptionId": "G9-OTHER:d6-A"
      },
      {
        "text": "(\\(2\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. From the grid, A is (\\(1\\), \\(4\\)) and B is (\\(3\\), \\(6\\)). The midpoint is (\\((1 + 3) ÷ 2\\), \\((4 + 6) ÷ 2\\)) = (\\(2\\), \\(5\\))."
      },
      {
        "text": "(\\(9\\), \\(12\\))",
        "correct": false,
        "feedback": "Chose (\\(9\\), \\(12\\)). It counts grid lines from the corner of the picture instead of from the axes.",
        "misconceptionId": "G9-WRONGOP:d6-C"
      },
      {
        "text": "(\\(5\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(2\\)). The coordinates are the right numbers in the wrong order.",
        "misconceptionId": "G9-OTHER:d6-D"
      }
    ],
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d6-A",
        "description": "Chose (\\(1\\), \\(1\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — It halves the differences of the coordinates; the midpoint halves their sums.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:d6-C",
        "description": "Chose (\\(9\\), \\(12\\))",
        "rootCause": "Wrong Operation Substituted — It counts grid lines from the corner of the picture instead of from the axes.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d6-D",
        "description": "Chose (\\(5\\), \\(2\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — The coordinates are the right numbers in the wrong order.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "Which of these points lies on the line \\(y = 4x − 4\\)?",
    "options": [
      {
        "text": "(\\(1\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. Substitute \\(x = 1\\): \\(y = 0\\), which matches, so (\\(1\\), \\(0\\)) lies on the line."
      },
      {
        "text": "(\\(−1\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(0\\)). It fits only if a negative coordinate is read as positive: when \\(x = −1\\), \\(y = −8\\), not \\(0\\).",
        "misconceptionId": "G9-SIGN:d7-B"
      },
      {
        "text": "(\\(0\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(1\\)). Its coordinates are the right numbers in the wrong order: when \\(x = 0\\), \\(y = −4\\), not \\(1\\).",
        "misconceptionId": "G9-OTHER:d7-C"
      },
      {
        "text": "(\\(1\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(8\\)). It fits the line with the constant's sign changed: when \\(x = 1\\), \\(y = 0\\), not \\(8\\).",
        "misconceptionId": "G9-SIGN:d7-D"
      }
    ],
    "backward": "Substituting values into an equation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d7-B",
        "description": "Chose (\\(−1\\), \\(0\\))",
        "rootCause": "Sign Error (Negative Numbers) — It fits only if a negative coordinate is read as positive: when \\(x = −1\\), \\(y = −8\\), not \\(0\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:d7-C",
        "description": "Chose (\\(0\\), \\(1\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — Its coordinates are the right numbers in the wrong order: when \\(x = 0\\), \\(y = −4\\), not \\(1\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIGN:d7-D",
        "description": "Chose (\\(1\\), \\(8\\))",
        "rootCause": "Sign Error (Negative Numbers) — It fits the line with the constant's sign changed: when \\(x = 1\\), \\(y = 0\\), not \\(8\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "(\\(−5\\), \\(5\\)) is the midpoint of (\\(−6\\), \\(k\\)) and (\\(−4\\), \\(3\\)). What is the value of \\(k\\)?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. \\((k + 3) ÷ 2 = 5\\), so \\(k + 3 = 10\\) and \\(k = 10 − 3 = 7\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). It adds the midpoint coordinate and the known coordinate.",
        "misconceptionId": "G9-WRONGOP:d8-B"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). That is the midpoint's coordinate; \\(k\\) is the coordinate of an endpoint.",
        "misconceptionId": "G9-OTHER:d8-C"
      },
      {
        "text": "\\(−7\\)",
        "correct": false,
        "feedback": "Chose \\(−7\\). It subtracts the wrong way round: \\(k = 2\\) × midpoint − known value.",
        "misconceptionId": "G9-ROUND:d8-D"
      }
    ],
    "backward": "The midpoint of a line segment, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d8-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Wrong Operation Substituted — It adds the midpoint coordinate and the known coordinate.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d8-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the midpoint's coordinate; \\(k\\) is the coordinate of an endpoint.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-ROUND:d8-D",
        "description": "Chose \\(−7\\)",
        "rootCause": "Rounding or Significant Figures Error — It subtracts the wrong way round: \\(k = 2\\) × midpoint − known value.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "What is the distance between the points (\\(−4\\), \\(−9\\)) and (\\(−4\\), \\(1\\))?",
    "options": [
      {
        "text": "\\(4\\) units",
        "correct": false,
        "feedback": "Chose \\(4\\) units. That is the size of the coordinate the two points share, \\(−4\\); the distance comes from the coordinates that differ.",
        "misconceptionId": "G9-RATIO:d9-A"
      },
      {
        "text": "\\(10\\) units",
        "correct": true,
        "feedback": "Correct. The changing coordinates are \\(−9\\) and \\(1\\), so the distance is \\(1 − (−9) = 10\\)."
      },
      {
        "text": "\\(1\\) unit",
        "correct": false,
        "feedback": "Chose \\(1\\) unit. That is only the distance from the axis to one of the points.",
        "misconceptionId": "G9-INCOMPLETE:d9-C"
      },
      {
        "text": "\\(8\\) units",
        "correct": false,
        "feedback": "Chose \\(8\\) units. It works out \\(9 − 1\\), ignoring the minus sign on \\(−9\\); the points are on opposite sides of the axis, so the distances to it add.",
        "misconceptionId": "G9-SIGN:d9-D"
      }
    ],
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d9-A",
        "description": "Chose \\(4\\) units",
        "rootCause": "Ratio Parts or Order Mixed Up — That is the size of the coordinate the two points share, \\(−4\\); the distance comes from the coordinates that differ.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d9-C",
        "description": "Chose \\(1\\) unit",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is only the distance from the axis to one of the points.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIGN:d9-D",
        "description": "Chose \\(8\\) units",
        "rootCause": "Sign Error (Negative Numbers) — It works out \\(9 − 1\\), ignoring the minus sign on \\(−9\\); the points are on opposite sides of the axis, so the distances to it add.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "Two grid points, P and Q, are marked on the line in the diagram. Use them to work out the gradient of the line.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 460\" width=\"460\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 7 and y from −7 to 7; point P at (1, 5); point Q at (7, 3); a straight line passes through (1, 5) and (7, 3).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 7 and y from −7 to 7; point P at (1, 5); point Q at (7, 3); a straight line passes through (1, 5) and (7, 3).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"426\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"426\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"426\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"426\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"426\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"426\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"426\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"426\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"426\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"426\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"426\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"438\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,230 435,225 435,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"436\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"90\" y1=\"34\" x2=\"426\" y2=\"146\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"258\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"251\" y=\"82\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"426\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"433\" y=\"164\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\). It counts the squares in one direction only; the gradient needs both, up ÷ across.",
        "misconceptionId": "G9-COUNT:d10-A"
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\). It divides the squares across by the squares up or down; the gradient is up ÷ across.",
        "misconceptionId": "G9-WRONGOP:d10-B"
      },
      {
        "text": "\\(−\\frac{3}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{3}{7}\\). It counts grid points instead of squares, one too many in each direction.",
        "misconceptionId": "G9-COUNT:d10-C"
      },
      {
        "text": "\\(−\\frac{1}{3}\\)",
        "correct": true,
        "feedback": "Correct. From P to Q the line goes \\(6\\) across and \\(2\\) down, so the gradient is \\(−2 ÷ 6 = −\\frac{1}{3}\\)."
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "In a later chapter the gradient of a straight-line graph is read as a rate of change, such as a speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:d10-A",
        "description": "Chose \\(−2\\)",
        "rootCause": "Counting Off-By-One — It counts the squares in one direction only; the gradient needs both, up ÷ across.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-WRONGOP:d10-B",
        "description": "Chose \\(−3\\)",
        "rootCause": "Wrong Operation Substituted — It divides the squares across by the squares up or down; the gradient is up ÷ across.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-COUNT:d10-C",
        "description": "Chose \\(−\\frac{3}{7}\\)",
        "rootCause": "Counting Off-By-One — It counts grid points instead of squares, one too many in each direction.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "Find the equation of the line through (\\(0\\), \\(0\\)) and (\\(3\\), \\(15\\)).",
    "options": [
      {
        "text": "\\(y = 5x\\)",
        "correct": true,
        "feedback": "Correct. A line through the origin is \\(y\\) = mx, with \\(m = 15 ÷ 3 = 5\\): \\(y = 5x\\)."
      },
      {
        "text": "\\(y = x + 12\\)",
        "correct": false,
        "feedback": "Chose \\(y = x + 12\\). It finds what to add to \\(x\\), not what to multiply by; that line does not pass through the origin.",
        "misconceptionId": "G9-SIMULT:d11-B"
      },
      {
        "text": "\\(y = 5x + 15\\)",
        "correct": false,
        "feedback": "Chose \\(y = 5x + 15\\). It adds the point's \\(y\\)-coordinate as a constant; a line through the origin has no constant term.",
        "misconceptionId": "G9-DEGREE:d11-C"
      },
      {
        "text": "\\(y = \\frac{x}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{x}{5}\\). Its gradient is \\(x ÷ y\\); the gradient is \\(y ÷ x\\).",
        "misconceptionId": "G9-SIMULT:d11-D"
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d11-B",
        "description": "Chose \\(y = x + 12\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It finds what to add to \\(x\\), not what to multiply by; that line does not pass through the origin.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-DEGREE:d11-C",
        "description": "Chose \\(y = 5x + 15\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It adds the point's \\(y\\)-coordinate as a constant; a line through the origin has no constant term.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-SIMULT:d11-D",
        "description": "Chose \\(y = \\frac{x}{5}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Its gradient is \\(x ÷ y\\); the gradient is \\(y ÷ x\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "On a site map a straight pipeline has gradient \\(2\\). An access road crosses it at right angles. What is the gradient of the road?",
    "options": [
      {
        "text": "\\(−\\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. Turn the pipeline’s gradient upside down and change the sign: \\(−\\frac{1}{2}\\). Check: \\(2 × (−\\frac{1}{2}) = −1\\)."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). That is the same gradient, which gives a parallel line.",
        "misconceptionId": "G9-GRADIENT:d12-B"
      },
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\). It changes the sign but does not turn the gradient upside down.",
        "misconceptionId": "G9-FRACTION:d12-C"
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). It turns the gradient upside down but keeps its sign; the product would be \\(1\\), not \\(−1\\).",
        "misconceptionId": "G9-FRACTION:d12-D"
      }
    ],
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "In a later chapter the angle a line makes with the \\(x\\)-axis is found from its gradient.",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRADIENT:d12-B",
        "description": "Chose \\(2\\)",
        "rootCause": "Gradient of a Graph Misread — That is the same gradient, which gives a parallel line.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-FRACTION:d12-C",
        "description": "Chose \\(−2\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It changes the sign but does not turn the gradient upside down.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-FRACTION:d12-D",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It turns the gradient upside down but keeps its sign; the product would be \\(1\\), not \\(−1\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "Four lines are listed by gradient and \\(y\\)-intercept: gradient \\(\\frac{1}{2}\\), \\(y\\)-intercept \\(7\\); gradient \\(\\frac{1}{3}\\), \\(y\\)-intercept \\(−7\\); gradient \\(−4\\), \\(y\\)-intercept \\(−3\\); gradient \\(2\\), \\(y\\)-intercept \\(6\\). Which of them is steepest?",
    "options": [
      {
        "text": "the line with gradient \\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose the line with gradient \\(\\frac{1}{3}\\). It compares the sizes correctly but takes the smallest: the sizes are \\(4\\), \\(2\\), \\(\\frac{1}{2}\\) and \\(\\frac{1}{3}\\), and \\(\\frac{1}{3}\\) is the most gradual of the four; the steepest is the one with the largest size, \\(4\\), so it is the line with gradient \\(−4\\).",
        "misconceptionId": "G9-COMPARE:d13-A"
      },
      {
        "text": "the line with gradient \\(−4\\)",
        "correct": true,
        "feedback": "Correct. Steepness is the size of the gradient, whatever its sign. The sizes are \\(4\\), \\(2\\), \\(\\frac{1}{2}\\), \\(\\frac{1}{3}\\); the largest is \\(4\\), so the steepest line has gradient \\(−4\\)."
      },
      {
        "text": "the line with gradient \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose the line with gradient \\(\\frac{1}{2}\\). It has the largest number added on; the \\(y\\)-intercept says where a line crosses the \\(y\\)-axis, not how steep it is.",
        "misconceptionId": "G9-GRADIENT:d13-C"
      },
      {
        "text": "the line with gradient \\(2\\)",
        "correct": false,
        "feedback": "Chose the line with gradient \\(2\\). It is the steepest rising line, but a falling line with gradient \\(−4\\) is steeper: compare sizes, not signs.",
        "misconceptionId": "G9-WRONGQ:d13-D"
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "In a later chapter the angle a line makes with the \\(x\\)-axis is found from its gradient.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:d13-A",
        "description": "Chose the line with gradient \\(\\frac{1}{3}\\)",
        "rootCause": "Values Not Actually Compared — It compares the sizes correctly but takes the smallest: the sizes are \\(4\\), \\(2\\), \\(\\frac{1}{2}\\) and \\(\\frac{1}{3}\\), and \\(\\frac{1}{3}\\) is the most gradual of the four; the steepest is the one with the largest size, \\(4\\), so it is the line with gradient \\(−4\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-GRADIENT:d13-C",
        "description": "Chose the line with gradient \\(\\frac{1}{2}\\)",
        "rootCause": "Gradient of a Graph Misread — It has the largest number added on; the \\(y\\)-intercept says where a line crosses the \\(y\\)-axis, not how steep it is.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-WRONGQ:d13-D",
        "description": "Chose the line with gradient \\(2\\)",
        "rootCause": "Wrong Value Reported — It is the steepest rising line, but a falling line with gradient \\(−4\\) is steeper: compare sizes, not signs.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "On a park plan, a straight cycle path has gradient \\(3\\) and passes a bench at (\\(4\\), \\(2\\)). What is the equation of the path?",
    "options": [
      {
        "text": "\\(y = 3x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x − 2\\). It substitutes the point the wrong way round, with \\(2\\) for \\(x\\) and \\(4\\) for \\(y\\).",
        "misconceptionId": "G9-ROUND:d14-A"
      },
      {
        "text": "\\(y = 3x + 14\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x + 14\\). When \\(12\\) is moved across the equals sign its sign is not changed.",
        "misconceptionId": "G9-SIGN:d14-B"
      },
      {
        "text": "\\(y = 3x − 10\\)",
        "correct": true,
        "feedback": "Correct. Put (\\(4\\), \\(2\\)) into \\(y = 3x + c\\): \\(2 = 12 + c\\), so \\(c = −10\\) and the line is \\(y = 3x − 10\\)."
      },
      {
        "text": "\\(y = 3x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x + 4\\). It uses the point's \\(x\\)-coordinate as c.",
        "misconceptionId": "G9-SIMULT:d14-D"
      }
    ],
    "backward": "Solving a linear equation, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d14-A",
        "description": "Chose \\(y = 3x − 2\\)",
        "rootCause": "Rounding or Significant Figures Error — It substitutes the point the wrong way round, with \\(2\\) for \\(x\\) and \\(4\\) for \\(y\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-SIGN:d14-B",
        "description": "Chose \\(y = 3x + 14\\)",
        "rootCause": "Sign Error (Negative Numbers) — When \\(12\\) is moved across the equals sign its sign is not changed.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIMULT:d14-D",
        "description": "Chose \\(y = 3x + 4\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It uses the point's \\(x\\)-coordinate as c.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "A rectangle has corners (\\(6\\), \\(−3\\)), (\\(8\\), \\(−3\\)), (\\(8\\), \\(5\\)), (\\(6\\), \\(5\\)). Where is its centre?",
    "options": [
      {
        "text": "(\\(6\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(1\\)). That is the midpoint of the left side, not the centre.",
        "misconceptionId": "G9-TURNING:d15-A"
      },
      {
        "text": "(\\(7\\), \\(1\\))",
        "correct": true,
        "feedback": "Correct. The centre is the midpoint of a diagonal, from (\\(6\\), \\(−3\\)) to (\\(8\\), \\(5\\)): (\\(7\\), \\(1\\))."
      },
      {
        "text": "(\\(14\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(14\\), \\(2\\)). It adds opposite corners but does not halve.",
        "misconceptionId": "G9-INCOMPLETE:d15-C"
      },
      {
        "text": "(\\(7\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(−3\\)). That is the midpoint of the bottom side, not the centre.",
        "misconceptionId": "G9-FRACTION:d15-D"
      }
    ],
    "backward": "The midpoint of a line segment, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TURNING:d15-A",
        "description": "Chose (\\(6\\), \\(1\\))",
        "rootCause": "Turning Point Misidentified on a Graph — That is the midpoint of the left side, not the centre.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d15-C",
        "description": "Chose (\\(14\\), \\(2\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It adds opposite corners but does not halve.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-FRACTION:d15-D",
        "description": "Chose (\\(7\\), \\(−3\\))",
        "rootCause": "Fraction Rule Misapplied (Denominators) — That is the midpoint of the bottom side, not the centre.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "On a grid plan of a rectangular football pitch, with its sides along grid lines, three corner flags stand at (\\(−6\\), \\(−5\\)), (\\(7\\), \\(−5\\)) and (\\(−6\\), \\(5\\)). Where is the fourth?",
    "options": [
      {
        "text": "(\\(13\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(13\\), \\(5\\)). It records the width of the pitch where the \\(x\\)-coordinate goes: the pitch measures \\(7 − (−6) = 13\\) across, so \\(13\\) is written instead of the position the corner reaches; the corner lines up vertically with (\\(7\\), \\(−5\\)), giving \\(x = 7\\) and the point (\\(7\\), \\(5\\)).",
        "misconceptionId": "G9-WRONGOP:d16-A"
      },
      {
        "text": "(\\(1\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(0\\)). It adds two corners coordinate by coordinate. The missing corner shares its \\(x\\)-coordinate with one neighbour and its \\(y\\)-coordinate with the other.",
        "misconceptionId": "G9-WRONGOP:d16-B"
      },
      {
        "text": "(\\(7\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. The fourth corner lines up vertically with (\\(7\\), \\(−5\\)), so its \\(x\\)-coordinate is \\(7\\), and horizontally with (\\(−6\\), \\(5\\)), so its \\(y\\)-coordinate is \\(5\\): (\\(7\\), \\(5\\))."
      },
      {
        "text": "(\\(7\\), \\(10\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(10\\)). It records the height of the pitch where the \\(y\\)-coordinate goes: the pitch measures \\(5 − (−5) = 10\\) up, so \\(10\\) is written instead of the position the corner reaches; the corner lines up horizontally with (\\(−6\\), \\(5\\)), giving \\(y = 5\\) and the point (\\(7\\), \\(5\\)).",
        "misconceptionId": "G9-WRONGOP:d16-D"
      }
    ],
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d16-A",
        "description": "Chose (\\(13\\), \\(5\\))",
        "rootCause": "Wrong Operation Substituted — It records the width of the pitch where the \\(x\\)-coordinate goes: the pitch measures \\(7 − (−6) = 13\\) across, so \\(13\\) is written instead of the position the corner reaches; the corner lines up vertically with (\\(7\\), \\(−5\\)), giving \\(x = 7\\) and the point (\\(7\\), \\(5\\)).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:d16-B",
        "description": "Chose (\\(1\\), \\(0\\))",
        "rootCause": "Wrong Operation Substituted — It adds two corners coordinate by coordinate.",
        "remediation": "The missing corner shares its \\(x\\)-coordinate with one neighbour and its \\(y\\)-coordinate with the other."
      },
      {
        "misconceptionId": "G9-WRONGOP:d16-D",
        "description": "Chose (\\(7\\), \\(10\\))",
        "rootCause": "Wrong Operation Substituted — It records the height of the pitch where the \\(y\\)-coordinate goes: the pitch measures \\(5 − (−5) = 10\\) up, so \\(10\\) is written instead of the position the corner reaches; the corner lines up horizontally with (\\(−6\\), \\(5\\)), giving \\(y = 5\\) and the point (\\(7\\), \\(5\\)).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "At a skate park, rails are laid in pairs. Which pair, given by gradients, is at right angles?",
    "options": [
      {
        "text": "gradients \\(−2\\) and \\(\\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. Perpendicular gradients multiply to \\(−1\\): \\(−2 × \\frac{1}{2} = −1\\)."
      },
      {
        "text": "gradients \\(−2\\) and \\(2\\)",
        "correct": false,
        "feedback": "Chose gradients \\(−2\\) and \\(2\\). One is the negative of the other, but not also turned upside down. Their product is \\(−4\\), not \\(−1\\).",
        "misconceptionId": "G9-FRACTION:d17-B"
      },
      {
        "text": "gradients \\(−2\\) and \\(−2\\)",
        "correct": false,
        "feedback": "Chose gradients \\(−2\\) and \\(−2\\). Equal gradients give parallel lines. Their product is \\(4\\), not \\(−1\\).",
        "misconceptionId": "G9-GRADIENT:d17-C"
      },
      {
        "text": "gradients \\(−\\frac{1}{2}\\) and \\(−2\\)",
        "correct": false,
        "feedback": "Chose gradients \\(−\\frac{1}{2}\\) and \\(−2\\). Both are negative. Their product is \\(1\\), not \\(−1\\).",
        "misconceptionId": "G9-SIGN:d17-D"
      }
    ],
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d17-B",
        "description": "Chose gradients \\(−2\\) and \\(2\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — One is the negative of the other, but not also turned upside down.",
        "remediation": "Their product is \\(−4\\), not \\(−1\\)."
      },
      {
        "misconceptionId": "G9-GRADIENT:d17-C",
        "description": "Chose gradients \\(−2\\) and \\(−2\\)",
        "rootCause": "Gradient of a Graph Misread — Equal gradients give parallel lines.",
        "remediation": "Their product is \\(4\\), not \\(−1\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d17-D",
        "description": "Chose gradients \\(−\\frac{1}{2}\\) and \\(−2\\)",
        "rootCause": "Sign Error (Negative Numbers) — Both are negative.",
        "remediation": "Their product is \\(1\\), not \\(−1\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "How many pairs of numbers (\\(x\\), \\(y\\)) satisfy \\(4x + 5y = 4\\)?",
    "options": [
      {
        "text": "There are infinitely many",
        "correct": true,
        "feedback": "Correct. Whatever value \\(x\\) takes, the equation gives a matching value of \\(y\\), so every point on the line \\(4x + 5y = 4\\) is a solution: there are infinitely many."
      },
      {
        "text": "There are none until a second equation is given",
        "correct": false,
        "feedback": "Chose \"There are none until a second equation is given\". A second equation picks out one solution, but this equation alone already has many.",
        "misconceptionId": "G9-SIMULT:d18-B"
      },
      {
        "text": "There is exactly one",
        "correct": false,
        "feedback": "Chose \"There is exactly one\". One equation in two unknowns does not fix both; every point on the line is a solution.",
        "misconceptionId": "G9-OTHER:d18-C"
      },
      {
        "text": "There are exactly two",
        "correct": false,
        "feedback": "Chose \"There are exactly two\". Two points are enough to draw the line, but every point on it is a solution.",
        "misconceptionId": "G9-OTHER:d18-D"
      }
    ],
    "backward": "Drawing a straight-line graph from a table of values, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d18-B",
        "description": "Chose There are none until a second equation is given",
        "rootCause": "Simultaneous Equations Substitution Error — A second equation picks out one solution, but this equation alone already has many.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-OTHER:d18-C",
        "description": "Chose There is exactly one",
        "rootCause": "Not Yet Grouped (Grade 9) — One equation in two unknowns does not fix both; every point on the line is a solution.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d18-D",
        "description": "Chose There are exactly two",
        "rootCause": "Not Yet Grouped (Grade 9) — Two points are enough to draw the line, but every point on it is a solution.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "Start at the origin, move \\(1\\) unit left, then \\(2\\) units up. What are the coordinates of the point you reach?",
    "options": [
      {
        "text": "(\\(1\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(−2\\)). Both signs are the wrong way round: right and up are positive.",
        "misconceptionId": "G9-ROUND:d19-A"
      },
      {
        "text": "(\\(1\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(2\\)). A move left gives a negative \\(x\\)-coordinate.",
        "misconceptionId": "G9-SIGN:d19-B"
      },
      {
        "text": "(\\(−1\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. The across move gives \\(x = −1\\) and the up-down move gives \\(y = 2\\), so the point is (\\(−1\\), \\(2\\))."
      },
      {
        "text": "(\\(2\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(−1\\)). The coordinates are in the wrong order: the across move gives \\(x\\), which comes first.",
        "misconceptionId": "G9-OTHER:d19-D"
      }
    ],
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "In a later chapter the step from one point to another is written as a column vector.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d19-A",
        "description": "Chose (\\(1\\), \\(−2\\))",
        "rootCause": "Rounding or Significant Figures Error — Both signs are the wrong way round: right and up are positive.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-SIGN:d19-B",
        "description": "Chose (\\(1\\), \\(2\\))",
        "rootCause": "Sign Error (Negative Numbers) — A move left gives a negative \\(x\\)-coordinate.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:d19-D",
        "description": "Chose (\\(2\\), \\(−1\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — The coordinates are in the wrong order: the across move gives \\(x\\), which comes first.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "A line falling from left to right is drawn in the diagram. Give its equation in the form \\(y\\) = mx + c.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 460\" width=\"460\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 7 and y from −7 to 7; a straight line passes through (0, −5) and (3, −7).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 7 and y from −7 to 7; a straight line passes through (0, −5) and (3, −7).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"426\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"426\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"426\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"426\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"426\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"426\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"426\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"426\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"426\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"426\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"426\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"438\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,230 435,225 435,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"436\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"239.33\" x2=\"314\" y2=\"426\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = \\frac{−3x}{2} − 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{−3x}{2} − 5\\). The gradient is read as across ÷ up; it is up ÷ across.",
        "misconceptionId": "G9-SIMULT:d20-A"
      },
      {
        "text": "\\(y = \\frac{−2x}{3} − 5\\)",
        "correct": true,
        "feedback": "Correct. The line crosses the \\(y\\)-axis at \\(−5\\). For every \\(3\\) across it goes \\(2\\) down, so \\(m = −\\frac{2}{3}\\): \\(y = \\frac{−2x}{3} − 5\\)."
      },
      {
        "text": "\\(y = \\frac{2x}{3} − 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{2x}{3} − 5\\). The gradient has the wrong sign: the line falls from left to right.",
        "misconceptionId": "G9-SIGN:d20-C"
      },
      {
        "text": "\\(y = \\frac{−2x}{3} − \\frac{15}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{−2x}{3} − \\frac{15}{2}\\). Its constant is where the line crosses the \\(x\\)-axis; c is where it crosses the \\(y\\)-axis.",
        "misconceptionId": "G9-SIMULT:d20-D"
      }
    ],
    "backward": "Plotting and reading coordinates in all four quadrants, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d20-A",
        "description": "Chose \\(y = \\frac{−3x}{2} − 5\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The gradient is read as across ÷ up; it is up ÷ across.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIGN:d20-C",
        "description": "Chose \\(y = \\frac{2x}{3} − 5\\)",
        "rootCause": "Sign Error (Negative Numbers) — The gradient has the wrong sign: the line falls from left to right.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIMULT:d20-D",
        "description": "Chose \\(y = \\frac{−2x}{3} − \\frac{15}{2}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Its constant is where the line crosses the \\(x\\)-axis; c is where it crosses the \\(y\\)-axis.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "A straight-line graph is plotted from this table: \\(x = 1\\) gives \\(y = 8\\), \\(x = 4\\) gives \\(y = 2\\), \\(x = 7\\) gives \\(y = −4\\). Work out its gradient.",
    "options": [
      {
        "text": "\\(−\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{1}{2}\\). It divides the change in \\(x\\) by the change in \\(y\\); the gradient is change in \\(y\\) ÷ change in \\(x\\).",
        "misconceptionId": "G9-WRONGOP:d21-A"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). It divides the first \\(y\\)-value by its \\(x\\)-value; that only works if the line passes through the origin.",
        "misconceptionId": "G9-INCOMPLETE:d21-B"
      },
      {
        "text": "\\(−2\\)",
        "correct": true,
        "feedback": "Correct. Between neighbouring columns \\(x\\) changes by \\(3\\) and \\(y\\) by \\(−6\\), so the gradient is \\(−6 ÷ 3 = −2\\)."
      },
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\). That is the change in \\(y\\) between columns; \\(x\\) changes by \\(3\\), not \\(1\\), so divide by \\(3\\).",
        "misconceptionId": "G9-OTHER:d21-D"
      }
    ],
    "backward": "Drawing a straight-line graph from a table of values, from Stage 9 (S9-Ch10).",
    "forward": "In a later chapter the gradient of a straight-line graph is read as a rate of change, such as a speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d21-A",
        "description": "Chose \\(−\\frac{1}{2}\\)",
        "rootCause": "Wrong Operation Substituted — It divides the change in \\(x\\) by the change in \\(y\\); the gradient is change in \\(y\\) ÷ change in \\(x\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d21-B",
        "description": "Chose \\(8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides the first \\(y\\)-value by its \\(x\\)-value; that only works if the line passes through the origin.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:d21-D",
        "description": "Chose \\(−6\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the change in \\(y\\) between columns; \\(x\\) changes by \\(3\\), not \\(1\\), so divide by \\(3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "At which point does \\(y = 2x + 8\\) meet the \\(x\\)-axis?",
    "options": [
      {
        "text": "(\\(\\frac{1}{4}\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(\\frac{1}{4}\\), \\(0\\)). It divides the gradient by the constant, upside down; \\(x\\) = −\\(c ÷ m\\).",
        "misconceptionId": "G9-FRACTION:d22-A"
      },
      {
        "text": "(\\(−4\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. On the \\(x\\)-axis \\(y = 0\\): \\(2x + 8 = 0\\), so \\(2x = −8\\) and \\(x = −4\\). The point is (\\(−4\\), \\(0\\))."
      },
      {
        "text": "(\\(4\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(0\\)). When \\(8\\) is moved across the equals sign its sign must change.",
        "misconceptionId": "G9-SIGN:d22-C"
      },
      {
        "text": "(\\(0\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(8\\)). That is where the line crosses the \\(y\\)-axis \\((x = 0)\\); on the \\(x\\)-axis \\(y = 0\\).",
        "misconceptionId": "G9-INTERCEPT:d22-D"
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d22-A",
        "description": "Chose (\\(\\frac{1}{4}\\), \\(0\\))",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It divides the gradient by the constant, upside down; \\(x\\) = −\\(c ÷ m\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-SIGN:d22-C",
        "description": "Chose (\\(4\\), \\(0\\))",
        "rootCause": "Sign Error (Negative Numbers) — When \\(8\\) is moved across the equals sign its sign must change.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INTERCEPT:d22-D",
        "description": "Chose (\\(0\\), \\(8\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is where the line crosses the \\(y\\)-axis \\((x = 0)\\); on the \\(x\\)-axis \\(y = 0\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "A video-game level is drawn on the grid in the diagram. A straight tunnel runs from A to B; the dashed triangle shows the steps across and up. Find the length of the tunnel.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 484\" width=\"460\" height=\"484\" role=\"img\" aria-label=\"A video-game level drawn on a coordinate grid with x from −7 to 7 and y from −7 to 7; point A at (−2, −2); point B at (1, 2); segment AB is drawn; a dashed right-angled triangle shows the horizontal and vertical steps from A to B.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A video-game level drawn on a coordinate grid with x from −7 to 7 and y from −7 to 7; point A at (−2, −2); point B at (1, 2); segment AB is drawn; a dashed right-angled triangle shows the horizontal and vertical steps from A to B.</title>\n<text class=\"caption\" x=\"230.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">video-game level</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"58\" x2=\"314\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"58\" x2=\"342\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"58\" x2=\"370\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"58\" x2=\"398\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"58\" x2=\"426\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"426\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"426\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"426\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"426\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"426\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"426\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"426\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"426\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"426\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"426\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"426\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"426\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"426\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"426\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"426\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"254\" x2=\"438\" y2=\"254\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,254 435,249 435,259\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"460\" x2=\"230\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,40 225,49 235,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"274\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"269\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"triangle\" points=\"174,310 258,310 258,198\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<line class=\"segment\" x1=\"174\" y1=\"310\" x2=\"258\" y2=\"198\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"174\" cy=\"310\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"302\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"258\" cy=\"198\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"190\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\sqrt{7}\\) units",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{7}\\) units. It subtracts the squares, \\(16 − 9\\); Pythagoras adds them for the slanted side.",
        "misconceptionId": "G9-WRONGOP:d23-A"
      },
      {
        "text": "\\(25\\) units",
        "correct": false,
        "feedback": "Chose \\(25\\) units. That is AB²; take the square root.",
        "misconceptionId": "G9-SURD:d23-B"
      },
      {
        "text": "\\(4\\) units",
        "correct": false,
        "feedback": "Chose \\(4\\) units. That is only the longer of the two short sides; the slanted side is longer than either.",
        "misconceptionId": "G9-INCOMPLETE:d23-C"
      },
      {
        "text": "\\(5\\) units",
        "correct": true,
        "feedback": "Correct. The triangle has sides \\(3\\) and \\(4\\). AB² = \\(3^{2} + 4^{2} = 9 + 16 = 25\\), so AB = \\(5\\)."
      }
    ],
    "backward": "Pythagoras' theorem, from Stage 9 (S9-Ch5).",
    "forward": "In a later chapter Pythagoras' theorem is used to find lengths inside three-dimensional shapes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d23-A",
        "description": "Chose \\(\\sqrt{7}\\) units",
        "rootCause": "Wrong Operation Substituted — It subtracts the squares, \\(16 − 9\\); Pythagoras adds them for the slanted side.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SURD:d23-B",
        "description": "Chose \\(25\\) units",
        "rootCause": "Surd Rule Misapplied (Square Root) — That is AB²; take the square root.",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d23-C",
        "description": "Chose \\(4\\) units",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is only the longer of the two short sides; the slanted side is longer than either.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "The diagram shows a straight runway on an airport-plan grid and a marked point P. A taxiway is to run parallel to the runway through P. What is the equation of the taxiway?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 484\" width=\"460\" height=\"484\" role=\"img\" aria-label=\"An airport plan drawn on a coordinate grid with x from −7 to 7 and y from −7 to 7; point P at (4, 1); a straight line labelled runway passes through (0, −4) and (1, −2).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An airport plan drawn on a coordinate grid with x from −7 to 7 and y from −7 to 7; point P at (4, 1); a straight line labelled runway passes through (0, −4) and (1, −2).</title>\n<text class=\"caption\" x=\"230.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">airport plan</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"58\" x2=\"314\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"58\" x2=\"342\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"58\" x2=\"370\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"58\" x2=\"398\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"58\" x2=\"426\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"426\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"426\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"426\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"426\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"426\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"426\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"426\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"426\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"426\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"426\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"426\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"426\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"426\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"426\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"426\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"254\" x2=\"438\" y2=\"254\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,254 435,249 435,259\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"460\" x2=\"230\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,40 225,49 235,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"274\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"269\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"188\" y1=\"450\" x2=\"384\" y2=\"58\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<text class=\"line-label\" x=\"390\" y=\"72\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">runway</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"342\" cy=\"226\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"335\" y=\"218\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = \\frac{x}{2} − 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{x}{2} − 1\\). The gradient is read as across ÷ up; it is up ÷ across.",
        "misconceptionId": "G9-SIMULT:d24-A"
      },
      {
        "text": "\\(y = 2x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x + 1\\). It uses P's \\(y\\)-coordinate as c; c is the \\(y\\)-value where the line crosses the \\(y\\)-axis.",
        "misconceptionId": "G9-SIMULT:d24-B"
      },
      {
        "text": "\\(y = 2x − 4\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x − 4\\). It copies the drawn line's intercept, so it is the same line again; the new line must pass through P.",
        "misconceptionId": "G9-SIMULT:d24-C"
      },
      {
        "text": "\\(y = 2x − 7\\)",
        "correct": true,
        "feedback": "Correct. The drawn line has gradient \\(2\\), so the new line is \\(y = 2x + c\\). P is (\\(4\\), \\(1\\)): \\(1 = 8 + c\\), so \\(c = −7\\): \\(y = 2x − 7\\)."
      }
    ],
    "backward": "The gradient and \\(y\\)-intercept of a straight-line graph, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d24-A",
        "description": "Chose \\(y = \\frac{x}{2} − 1\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The gradient is read as across ÷ up; it is up ÷ across.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d24-B",
        "description": "Chose \\(y = 2x + 1\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It uses P's \\(y\\)-coordinate as c; c is the \\(y\\)-value where the line crosses the \\(y\\)-axis.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d24-C",
        "description": "Chose \\(y = 2x − 4\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It copies the drawn line's intercept, so it is the same line again; the new line must pass through P.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "Find the equation of the straight ski run drawn on the resort map in the diagram.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 484\" width=\"460\" height=\"484\" role=\"img\" aria-label=\"A ski resort map drawn on a coordinate grid with x from −7 to 7 and y from −7 to 7; a straight line passes through (0, −5) and (1, −3).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A ski resort map drawn on a coordinate grid with x from −7 to 7 and y from −7 to 7; a straight line passes through (0, −5) and (1, −3).</title>\n<text class=\"caption\" x=\"230.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">ski resort map</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"58\" x2=\"314\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"58\" x2=\"342\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"58\" x2=\"370\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"58\" x2=\"398\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"58\" x2=\"426\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"426\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"426\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"426\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"426\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"426\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"426\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"426\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"426\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"426\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"426\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"426\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"426\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"426\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"426\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"426\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"254\" x2=\"438\" y2=\"254\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,254 435,249 435,259\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"460\" x2=\"230\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,40 225,49 235,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"274\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"269\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"269\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"202\" y1=\"450\" x2=\"398\" y2=\"58\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = 2x + 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x + 5\\). The constant has the wrong sign: the line crosses the \\(y\\)-axis at \\(−5\\).",
        "misconceptionId": "G9-SIGN:r1-A"
      },
      {
        "text": "\\(y = 2x + \\frac{5}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x + \\frac{5}{2}\\). Its constant is where the line crosses the \\(x\\)-axis; c is where it crosses the \\(y\\)-axis.",
        "misconceptionId": "G9-SIMULT:r1-B"
      },
      {
        "text": "\\(y = 2x − 5\\)",
        "correct": true,
        "feedback": "Correct. The line crosses the \\(y\\)-axis at \\(−5\\). For every \\(1\\) across it goes \\(2\\) up, so \\(m = 2\\): \\(y = 2x − 5\\)."
      },
      {
        "text": "\\(y = −5x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = −5x + 2\\). It swaps the gradient and the intercept.",
        "misconceptionId": "G9-SWAP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the equation of a drawn line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r1-A",
        "description": "Chose \\(y = 2x + 5\\)",
        "rootCause": "Sign Error (Negative Numbers) — The constant has the wrong sign: the line crosses the \\(y\\)-axis at \\(−5\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIMULT:r1-B",
        "description": "Chose \\(y = 2x + \\frac{5}{2}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Its constant is where the line crosses the \\(x\\)-axis; c is where it crosses the \\(y\\)-axis.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SWAP:r1-D",
        "description": "Chose \\(y = −5x + 2\\)",
        "rootCause": "Values Swapped (Order Confused) — It swaps the gradient and the intercept.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "Which point is on the line \\(3x + 2y = 12\\)?",
    "options": [
      {
        "text": "(\\(−4\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(0\\)). It fits only if a negative coordinate is read as positive: \\(3 × (−4) + 2 × 0 = −12\\), not \\(12\\).",
        "misconceptionId": "G9-SIGN:r2-A"
      },
      {
        "text": "(\\(4\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. Substitute (\\(4\\), \\(0\\)): \\(3 × 4 + 2 × 0 = 12\\), which equals \\(12\\), so it lies on the line."
      },
      {
        "text": "(\\(4\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(1\\)). It is one unit off the line: \\(3 × 4 + 2 × 1 = 14\\), not \\(12\\).",
        "misconceptionId": "G9-OTHER:r2-C"
      },
      {
        "text": "(\\(4\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−6\\)). It fits a line with the same gradient through the origin, not this line: \\(3 × 4 + 2 × (−6) = 0\\), not \\(12\\).",
        "misconceptionId": "G9-GRADIENT:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing which point lies on a line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r2-A",
        "description": "Chose (\\(−4\\), \\(0\\))",
        "rootCause": "Sign Error (Negative Numbers) — It fits only if a negative coordinate is read as positive: \\(3 × (−4) + 2 × 0 = −12\\), not \\(12\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:r2-C",
        "description": "Chose (\\(4\\), \\(1\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — It is one unit off the line: \\(3 × 4 + 2 × 1 = 14\\), not \\(12\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-GRADIENT:r2-D",
        "description": "Chose (\\(4\\), \\(−6\\))",
        "rootCause": "Gradient of a Graph Misread — It fits a line with the same gradient through the origin, not this line: \\(3 × 4 + 2 × (−6) = 0\\), not \\(12\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "A table of values for a straight line shows: \\(x = −5\\) gives \\(y = 17\\), \\(x = −3\\) gives \\(y = 21\\), \\(x = −1\\) gives \\(y = 25\\). What is the gradient of the line?",
    "options": [
      {
        "text": "\\(−\\frac{17}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{17}{5}\\). It divides the first \\(y\\)-value by its \\(x\\)-value; that only works if the line passes through the origin.",
        "misconceptionId": "G9-INCOMPLETE:r3-A"
      },
      {
        "text": "\\(2\\)",
        "correct": true,
        "feedback": "Correct. Between neighbouring columns \\(x\\) changes by \\(2\\) and \\(y\\) by \\(4\\), so the gradient is \\(4 ÷ 2 = 2\\)."
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). That is the first \\(y\\)-value in the table, not a rate of change.",
        "misconceptionId": "G9-RATE:r3-C"
      },
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\). The sign is wrong: \\(y\\) and \\(x\\) change in the same direction.",
        "misconceptionId": "G9-SIGN:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the gradient from a table of values.",
    "forward": "In a later chapter the gradient of a straight-line graph is read as a rate of change, such as a speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r3-A",
        "description": "Chose \\(−\\frac{17}{5}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides the first \\(y\\)-value by its \\(x\\)-value; that only works if the line passes through the origin.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-RATE:r3-C",
        "description": "Chose \\(17\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the first \\(y\\)-value in the table, not a rate of change.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-SIGN:r3-D",
        "description": "Chose \\(−2\\)",
        "rootCause": "Sign Error (Negative Numbers) — The sign is wrong: \\(y\\) and \\(x\\) change in the same direction.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "A rectangular cricket pitch on a ground plan has corners (\\(−2\\), \\(6\\)), (\\(2\\), \\(6\\)), (\\(2\\), \\(8\\)), (\\(−2\\), \\(8\\)). Where is the centre of the pitch?",
    "options": [
      {
        "text": "(\\(0\\), \\(7\\))",
        "correct": true,
        "feedback": "Correct. The centre is the midpoint of a diagonal, from (\\(−2\\), \\(6\\)) to (\\(2\\), \\(8\\)): (\\(0\\), \\(7\\))."
      },
      {
        "text": "(\\(0\\), \\(\\frac{7}{2}\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(\\frac{7}{2}\\)). It averages over all four corners but adds only two of them: \\((−2 + 2) ÷ 4 = 0\\) and \\((6 + 8) ÷ 4 = \\frac{7}{2}\\); either add two opposite corners and halve, or add all four and divide by \\(4\\), giving (\\(0\\), \\(7\\)).",
        "misconceptionId": "G9-INCOMPLETE:r4-B"
      },
      {
        "text": "(\\(0\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(6\\)). That is the midpoint of the bottom side, not the centre.",
        "misconceptionId": "G9-FRACTION:r4-C"
      },
      {
        "text": "(\\(2\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(1\\)). It halves the differences of opposite corners; that gives half the width and height, not the centre.",
        "misconceptionId": "G9-WRONGOP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the centre of a rectangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r4-B",
        "description": "Chose (\\(0\\), \\(\\frac{7}{2}\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It averages over all four corners but adds only two of them: \\((−2 + 2) ÷ 4 = 0\\) and \\((6 + 8) ÷ 4 = \\frac{7}{2}\\); either add two opposite corners and halve, or add all four and divide by \\(4\\), giving (\\(0\\), \\(7\\)).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-FRACTION:r4-C",
        "description": "Chose (\\(0\\), \\(6\\))",
        "rootCause": "Fraction Rule Misapplied (Denominators) — That is the midpoint of the bottom side, not the centre.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-WRONGOP:r4-D",
        "description": "Chose (\\(2\\), \\(1\\))",
        "rootCause": "Wrong Operation Substituted — It halves the differences of opposite corners; that gives half the width and height, not the centre.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "Find the equation of the line that passes through P and is parallel to the line drawn on the grid in the diagram.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 460\" width=\"460\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 7 and y from −7 to 7; point P at (3, 2); a straight line passes through (0, 1) and (3, −1).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 7 and y from −7 to 7; point P at (3, 2); a straight line passes through (0, 1) and (3, −1).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"426\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"426\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"426\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"426\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"426\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"426\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"426\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"426\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"426\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"426\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"426\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"438\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,230 435,225 435,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"436\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"71.33\" x2=\"426\" y2=\"332.67\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"314\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"307\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = \\frac{2x}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{2x}{3}\\). The drawn line falls from left to right, so its gradient is negative.",
        "misconceptionId": "G9-SIGN:r5-A"
      },
      {
        "text": "\\(y = \\frac{3x}{2} − \\frac{5}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{3x}{2} − \\frac{5}{2}\\). It uses the perpendicular gradient; a parallel line has the same gradient.",
        "misconceptionId": "G9-SIMULT:r5-B"
      },
      {
        "text": "\\(y = \\frac{−2x}{3} + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{−2x}{3} + 2\\). It uses P's \\(y\\)-coordinate as c; c is the \\(y\\)-value where the line crosses the \\(y\\)-axis.",
        "misconceptionId": "G9-SIMULT:r5-C"
      },
      {
        "text": "\\(y = \\frac{−2x}{3} + 4\\)",
        "correct": true,
        "feedback": "Correct. The drawn line has gradient \\(−\\frac{2}{3}\\), so the new line is \\(y = \\frac{−2x}{3} + c\\). P is (\\(3\\), \\(2\\)): \\(2 = −2 + c\\), so \\(c = 4\\): \\(y = \\frac{−2x}{3} + 4\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a parallel line through a marked point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r5-A",
        "description": "Chose \\(y = \\frac{2x}{3}\\)",
        "rootCause": "Sign Error (Negative Numbers) — The drawn line falls from left to right, so its gradient is negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIMULT:r5-B",
        "description": "Chose \\(y = \\frac{3x}{2} − \\frac{5}{2}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It uses the perpendicular gradient; a parallel line has the same gradient.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:r5-C",
        "description": "Chose \\(y = \\frac{−2x}{3} + 2\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It uses P's \\(y\\)-coordinate as c; c is the \\(y\\)-value where the line crosses the \\(y\\)-axis.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "(\\(−4\\), \\(−6\\)), (\\(5\\), \\(−6\\)) and (\\(−4\\), \\(1\\)) are three corners of a rectangle whose sides lie along grid lines. What are the coordinates of the fourth corner?",
    "options": [
      {
        "text": "(\\(1\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(5\\)). The right numbers are in the wrong order: the missing corner has the \\(x\\)-coordinate \\(5\\) and the \\(y\\)-coordinate \\(1\\).",
        "misconceptionId": "G9-OTHER:r6-A"
      },
      {
        "text": "(\\(5\\), \\(1\\))",
        "correct": true,
        "feedback": "Correct. The fourth corner lines up vertically with (\\(5\\), \\(−6\\)), so its \\(x\\)-coordinate is \\(5\\), and horizontally with (\\(−4\\), \\(1\\)), so its \\(y\\)-coordinate is \\(1\\): (\\(5\\), \\(1\\))."
      },
      {
        "text": "(\\(9\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(9\\), \\(7\\)). Those are the side lengths of the rectangle, not the coordinates of a corner.",
        "misconceptionId": "G9-AREA:r6-C"
      },
      {
        "text": "(\\(1\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(−5\\)). It adds the two neighbouring corners coordinate by coordinate: \\(5 + (−4) = 1\\) and \\(−6 + 1 = −5\\); the missing corner takes one whole coordinate from each neighbour, \\(x = 5\\) and \\(y = 1\\), giving (\\(5\\), \\(1\\)).",
        "misconceptionId": "G9-WRONGOP:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the fourth corner of a rectangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r6-A",
        "description": "Chose (\\(1\\), \\(5\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — The right numbers are in the wrong order: the missing corner has the \\(x\\)-coordinate \\(5\\) and the \\(y\\)-coordinate \\(1\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-AREA:r6-C",
        "description": "Chose (\\(9\\), \\(7\\))",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Those are the side lengths of the rectangle, not the coordinates of a corner.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      },
      {
        "misconceptionId": "G9-WRONGOP:r6-D",
        "description": "Chose (\\(1\\), \\(−5\\))",
        "rootCause": "Wrong Operation Substituted — It adds the two neighbouring corners coordinate by coordinate: \\(5 + (−4) = 1\\) and \\(−6 + 1 = −5\\); the missing corner takes one whole coordinate from each neighbour, \\(x = 5\\) and \\(y = 1\\), giving (\\(5\\), \\(1\\)).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "The equation of a straight line",
    "question": "Find the equation of the line with gradient \\(−\\frac{1}{2}\\) through (\\(−2\\), \\(5\\)).",
    "options": [
      {
        "text": "\\(y = −\\frac{x}{2} + \\frac{11}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{2} + \\frac{11}{2}\\). It takes the gradient away from \\(y\\) without multiplying it by \\(x = −2\\) first.",
        "misconceptionId": "G9-INCOMPLETE:r7-A"
      },
      {
        "text": "\\(y = −\\frac{x}{2} + 4\\)",
        "correct": true,
        "feedback": "Correct. Put (\\(−2\\), \\(5\\)) into \\(y = −\\frac{x}{2} + c\\): \\(5 = 1 + c\\), so \\(c = 4\\) and the line is \\(y = −\\frac{x}{2} + 4\\)."
      },
      {
        "text": "\\(y = −\\frac{x}{2} + \\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{2} + \\frac{1}{2}\\). It substitutes the point the wrong way round, with \\(5\\) for \\(x\\) and \\(−2\\) for \\(y\\).",
        "misconceptionId": "G9-ROUND:r7-C"
      },
      {
        "text": "\\(y = −\\frac{x}{2} + 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = −\\frac{x}{2} + 5\\). It uses the point's \\(y\\)-coordinate as c; c is the value of \\(y\\) where \\(x = 0\\).",
        "misconceptionId": "G9-SIMULT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the equation from the gradient and one point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r7-A",
        "description": "Chose \\(y = −\\frac{x}{2} + \\frac{11}{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It takes the gradient away from \\(y\\) without multiplying it by \\(x = −2\\) first.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-ROUND:r7-C",
        "description": "Chose \\(y = −\\frac{x}{2} + \\frac{1}{2}\\)",
        "rootCause": "Rounding or Significant Figures Error — It substitutes the point the wrong way round, with \\(5\\) for \\(x\\) and \\(−2\\) for \\(y\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-SIMULT:r7-D",
        "description": "Chose \\(y = −\\frac{x}{2} + 5\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It uses the point's \\(y\\)-coordinate as c; c is the value of \\(y\\) where \\(x = 0\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Parallel and perpendicular lines",
    "question": "Which pair of gradients belongs to two perpendicular lines?",
    "options": [
      {
        "text": "gradients \\(−\\frac{1}{6}\\) and \\(−6\\)",
        "correct": false,
        "feedback": "Chose gradients \\(−\\frac{1}{6}\\) and \\(−6\\). Both are negative. Their product is \\(1\\), not \\(−1\\).",
        "misconceptionId": "G9-SIGN:r8-A"
      },
      {
        "text": "gradients \\(\\frac{1}{6}\\) and \\(6\\)",
        "correct": false,
        "feedback": "Chose gradients \\(\\frac{1}{6}\\) and \\(6\\). One is the other turned upside down, but with the same sign. Their product is \\(1\\), not \\(−1\\).",
        "misconceptionId": "G9-FRACTION:r8-B"
      },
      {
        "text": "gradients \\(−\\frac{1}{6}\\) and \\(6\\)",
        "correct": true,
        "feedback": "Correct. Perpendicular gradients multiply to \\(−1\\): \\(6 × (−\\frac{1}{6}) = −1\\)."
      },
      {
        "text": "gradients \\(−6\\) and \\(6\\)",
        "correct": false,
        "feedback": "Chose gradients \\(−6\\) and \\(6\\). One is the negative of the other, but not also turned upside down. Their product is \\(−36\\), not \\(−1\\).",
        "misconceptionId": "G9-FRACTION:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for recognising a pair of perpendicular gradients.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r8-A",
        "description": "Chose gradients \\(−\\frac{1}{6}\\) and \\(−6\\)",
        "rootCause": "Sign Error (Negative Numbers) — Both are negative.",
        "remediation": "Their product is \\(1\\), not \\(−1\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:r8-B",
        "description": "Chose gradients \\(\\frac{1}{6}\\) and \\(6\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — One is the other turned upside down, but with the same sign.",
        "remediation": "Their product is \\(1\\), not \\(−1\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:r8-D",
        "description": "Chose gradients \\(−6\\) and \\(6\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — One is the negative of the other, but not also turned upside down.",
        "remediation": "Their product is \\(−36\\), not \\(−1\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Graphs of linear equations",
    "question": "State the \\(x\\)-intercept of \\(y = −2x + 6\\) as a point (\\(x\\), \\(0\\)).",
    "options": [
      {
        "text": "(\\(3\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. On the \\(x\\)-axis \\(y = 0\\): \\(−2x + 6 = 0\\), so \\(−2x = −6\\) and \\(x = 3\\). The point is (\\(3\\), \\(0\\))."
      },
      {
        "text": "(\\(0\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(3\\)). The right number in the wrong place: a point on the \\(x\\)-axis is written (\\(x\\), \\(0\\)).",
        "misconceptionId": "G9-OTHER:r9-B"
      },
      {
        "text": "(\\(0\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(6\\)). That is where the line crosses the \\(y\\)-axis \\((x = 0)\\); on the \\(x\\)-axis \\(y = 0\\).",
        "misconceptionId": "G9-INTERCEPT:r9-C"
      },
      {
        "text": "(\\(−6\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(0\\)). It stops at \\(−2x = −6\\) and forgets to divide by \\(−2\\).",
        "misconceptionId": "G9-INCOMPLETE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding where \\(y\\) = mx + c crosses the \\(x\\)-axis.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r9-B",
        "description": "Chose (\\(0\\), \\(3\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — The right number in the wrong place: a point on the \\(x\\)-axis is written (\\(x\\), \\(0\\)).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INTERCEPT:r9-C",
        "description": "Chose (\\(0\\), \\(6\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is where the line crosses the \\(y\\)-axis \\((x = 0)\\); on the \\(x\\)-axis \\(y = 0\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r9-D",
        "description": "Chose (\\(−6\\), \\(0\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It stops at \\(−2x = −6\\) and forgets to divide by \\(−2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Length, midpoint and perpendicular bisector",
    "question": "Find the length of AB, shown on the grid in the diagram with its right-angled triangle.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 460\" width=\"460\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 7 and y from −7 to 7; point A at (−6, −3); point B at (6, 2); segment AB is drawn; a dashed right-angled triangle shows the horizontal and vertical steps from A to B.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 7 and y from −7 to 7; point A at (−6, −3); point B at (6, 2); segment AB is drawn; a dashed right-angled triangle shows the horizontal and vertical steps from A to B.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"426\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"426\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"426\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"426\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"426\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"426\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"426\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"426\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"426\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"426\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"426\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"438\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,230 435,225 435,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"436\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"triangle\" points=\"62,314 398,314 398,174\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<line class=\"segment\" x1=\"62\" y1=\"314\" x2=\"398\" y2=\"174\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"62\" cy=\"314\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"55\" y=\"306\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"398\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"405\" y=\"166\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(7\\) units",
        "correct": false,
        "feedback": "Chose \\(7\\) units. It subtracts the shorter side from the longer; Pythagoras adds the squares.",
        "misconceptionId": "G9-WRONGOP:r10-A"
      },
      {
        "text": "\\(17\\) units",
        "correct": false,
        "feedback": "Chose \\(17\\) units. It adds the two shorter sides; the straight line is shorter than going across and up.",
        "misconceptionId": "G9-WRONGOP:r10-B"
      },
      {
        "text": "\\(\\sqrt{119}\\) units",
        "correct": false,
        "feedback": "Chose \\(\\sqrt{119}\\) units. It subtracts the squares, \\(144 − 25\\); Pythagoras adds them for the slanted side.",
        "misconceptionId": "G9-WRONGOP:r10-C"
      },
      {
        "text": "\\(13\\) units",
        "correct": true,
        "feedback": "Correct. The triangle has sides \\(12\\) and \\(5\\). AB² = \\(12^{2} + 5^{2} = 144 + 25 = 169\\), so AB = \\(13\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the length of a segment on a grid with Pythagoras.",
    "forward": "In a later chapter Pythagoras' theorem is used to find lengths inside three-dimensional shapes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r10-A",
        "description": "Chose \\(7\\) units",
        "rootCause": "Wrong Operation Substituted — It subtracts the shorter side from the longer; Pythagoras adds the squares.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:r10-B",
        "description": "Chose \\(17\\) units",
        "rootCause": "Wrong Operation Substituted — It adds the two shorter sides; the straight line is shorter than going across and up.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:r10-C",
        "description": "Chose \\(\\sqrt{119}\\) units",
        "rootCause": "Wrong Operation Substituted — It subtracts the squares, \\(144 − 25\\); Pythagoras adds them for the slanted side.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Gradient",
    "question": "What is the gradient of the line through P and Q drawn in the diagram?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 460\" width=\"460\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 7 and y from −7 to 7; point P at (−5, −2); point Q at (−2, 0); a straight line passes through (−5, −2) and (−2, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 7 and y from −7 to 7; point P at (−5, −2); point Q at (−2, 0); a straight line passes through (−5, −2) and (−2, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"426\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"426\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"426\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"426\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"426\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"426\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"426\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"426\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"426\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"426\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"426\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"438\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,230 435,225 435,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"436\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"323.33\" x2=\"426\" y2=\"62\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"90\" cy=\"286\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"278\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"174\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"248\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\). It counts the grid lines the line crosses rather than the spaces between them: from P to Q that gives \\(4\\) across and \\(3\\) up, so \\(3 ÷ 4\\); count the steps, \\(3\\) across and \\(2\\) up, so the gradient is \\(2 ÷ 3 = \\frac{2}{3}\\).",
        "misconceptionId": "G9-WRONGQ:r11-A"
      },
      {
        "text": "\\(\\frac{3}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{2}\\). It divides the squares across by the squares up or down; the gradient is up ÷ across.",
        "misconceptionId": "G9-WRONGOP:r11-B"
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": true,
        "feedback": "Correct. From P to Q the line goes \\(3\\) across and \\(2\\) up, so the gradient is \\(2 ÷ 3 = \\frac{2}{3}\\)."
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). That is the number of squares across only.",
        "misconceptionId": "G9-INCOMPLETE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading the gradient of a drawn line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r11-A",
        "description": "Chose \\(\\frac{3}{4}\\)",
        "rootCause": "Wrong Value Reported — It counts the grid lines the line crosses rather than the spaces between them: from P to Q that gives \\(4\\) across and \\(3\\) up, so \\(3 ÷ 4\\); count the steps, \\(3\\) across and \\(2\\) up, so the gradient is \\(2 ÷ 3 = \\frac{2}{3}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGOP:r11-B",
        "description": "Chose \\(\\frac{3}{2}\\)",
        "rootCause": "Wrong Operation Substituted — It divides the squares across by the squares up or down; the gradient is up ÷ across.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r11-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is the number of squares across only.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Coordinates and plotting",
    "question": "A drone takes off from the origin of a map grid (\\(x\\) east, \\(y\\) north, in km). It flies \\(5\\) km west, then \\(3\\) km south. What are its coordinates now?",
    "options": [
      {
        "text": "(\\(5\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(−3\\)). A move west gives a negative \\(x\\)-coordinate.",
        "misconceptionId": "G9-SIGN:r12-A"
      },
      {
        "text": "(\\(−5\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(3\\)). A move south gives a negative \\(y\\)-coordinate.",
        "misconceptionId": "G9-SIGN:r12-B"
      },
      {
        "text": "(\\(−5\\), \\(−3\\))",
        "correct": true,
        "feedback": "Correct. The across move gives \\(x = −5\\) and the up-down move gives \\(y = −3\\), so the point is (\\(−5\\), \\(−3\\))."
      },
      {
        "text": "(\\(−3\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−5\\)). The coordinates are in the wrong order: the across move gives \\(x\\), which comes first.",
        "misconceptionId": "G9-OTHER:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing the coordinates reached by moves from the origin.",
    "forward": "In a later chapter the step from one point to another is written as a column vector.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r12-A",
        "description": "Chose (\\(5\\), \\(−3\\))",
        "rootCause": "Sign Error (Negative Numbers) — A move west gives a negative \\(x\\)-coordinate.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:r12-B",
        "description": "Chose (\\(−5\\), \\(3\\))",
        "rootCause": "Sign Error (Negative Numbers) — A move south gives a negative \\(y\\)-coordinate.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:r12-D",
        "description": "Chose (\\(−3\\), \\(−5\\))",
        "rootCause": "Not Yet Grouped (Grade 9) — The coordinates are in the wrong order: the across move gives \\(x\\), which comes first.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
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
  title: "Straight Lines — Core Fluency",
  subtitle: "Grade 9 · Level 1 · Core Fluency",
  description: "Coordinates, graphs of linear equations, gradient, the equation of a straight line, parallel and perpendicular lines, and length, midpoint and perpendicular bisector — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: coordinates and plotting, graphs of linear equations, gradient, the equation of a straight line, parallel and perpendicular lines, and length, midpoint and the perpendicular bisector. No calculator is needed. Some questions show a coordinate grid: one square is one unit on both axes. Write the working on paper before you choose.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
