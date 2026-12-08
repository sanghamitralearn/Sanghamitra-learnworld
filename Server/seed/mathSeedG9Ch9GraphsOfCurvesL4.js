// Graphs of Curves — Grade 9, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch09-graphs-of-curves-level-4.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch9GraphsOfCurvesL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-9-graphs-of-curves";
const CHAPTER_NAME = "Graphs of Curves";
const LEVEL = 4;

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
    "tier": "S",
    "question": "Find \\(y\\) when \\(x = −2\\) for the curve \\(y = −x^{2} + 5x − 1\\).",
    "options": [
      {
        "text": "\\(−7\\)",
        "correct": false,
        "feedback": "Chose \\(−7\\). It squares the minus sign too. The minus in front of \\(x^{2}\\) is not squared: \\(−(−2)^{2} = −4\\).",
        "misconceptionId": "G9-SIGN:w1-A"
      },
      {
        "text": "\\(−14\\)",
        "correct": false,
        "feedback": "Chose \\(−14\\). The constant \\(−1\\) is left out; every term must be added in.",
        "misconceptionId": "G9-PARTIAL:w1-B"
      },
      {
        "text": "\\(−15\\)",
        "correct": true,
        "feedback": "Correct. Square first: \\((−2)^{2} = 4\\). Then \\(−4 − 10 − 1 = −15\\)."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). The \\(x\\)-term has the wrong sign: \\(5 × (−2) = −10\\).",
        "misconceptionId": "G9-SIGN:w1-D"
      }
    ],
    "retryHint": "Square the \\(x\\)-value first (a negative squared is positive), then multiply, then add every term.",
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w1-A",
        "description": "Chose \\(−7\\)",
        "rootCause": "Sign Error (Negative Numbers) — It squares the minus sign too.",
        "remediation": "The minus in front of \\(x^{2}\\) is not squared: \\(−(−2)^{2} = −4\\)."
      },
      {
        "misconceptionId": "G9-PARTIAL:w1-B",
        "description": "Chose \\(−14\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — The constant \\(−1\\) is left out; every term must be added in.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-SIGN:w1-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Sign Error (Negative Numbers) — The \\(x\\)-term has the wrong sign: \\(5 × (−2) = −10\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "tier": "S",
    "question": "Before sketching \\(y = (2x − 3)(x + 3)\\), a learner marks its \\(x\\)-intercepts. Which two values are they?",
    "options": [
      {
        "text": "\\(x = −3\\) and \\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = −3\\) and \\(x = 3\\). \\(2x − 3 = 0\\) gives \\(x = \\frac{3}{2}\\), not \\(3\\): divide by \\(2\\).",
        "misconceptionId": "G9-OTHER:w2-A"
      },
      {
        "text": "\\(x = −3\\) and \\(x = \\frac{3}{2}\\)",
        "correct": true,
        "feedback": "Correct. Each bracket can be \\(0\\): \\(2x − 3 = 0\\) gives \\(\\frac{3}{2}\\), and \\(x + 3 = 0\\) gives \\(−3\\). So \\(x = −3\\) and \\(x = \\frac{3}{2}\\)."
      },
      {
        "text": "\\(x = −\\frac{3}{2}\\) and \\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = −\\frac{3}{2}\\) and \\(x = 3\\). Each bracket is \\(0\\) when \\(x\\) is the number that cancels it: \\(x + 3 = 0\\) gives \\(x = −3\\), not \\(3\\).",
        "misconceptionId": "G9-CANCEL:w2-C"
      },
      {
        "text": "\\(x = −3\\) and \\(x = −\\frac{3}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −3\\) and \\(x = −\\frac{3}{2}\\). One root has the wrong sign; set each bracket equal to \\(0\\) and solve.",
        "misconceptionId": "G9-SIGN:w2-D"
      }
    ],
    "retryHint": "Set each bracket equal to \\(0\\) and solve.",
    "backward": "Solving quadratic equations by factorising, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w2-A",
        "description": "Chose \\(x = −3\\) and \\(x = 3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(2x − 3 = 0\\) gives \\(x = \\frac{3}{2}\\), not \\(3\\): divide by \\(2\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-CANCEL:w2-C",
        "description": "Chose \\(x = −\\frac{3}{2}\\) and \\(x = 3\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Each bracket is \\(0\\) when \\(x\\) is the number that cancels it: \\(x + 3 = 0\\) gives \\(x = −3\\), not \\(3\\).",
        "remediation": "Factorise top and bottom fully, then cancel only whole factors that appear on both."
      },
      {
        "misconceptionId": "G9-SIGN:w2-D",
        "description": "Chose \\(x = −3\\) and \\(x = −\\frac{3}{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — One root has the wrong sign; set each bracket equal to \\(0\\) and solve.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "tier": "S",
    "question": "The point with \\(x\\)-coordinate \\(−2\\) lies on the shifted reciprocal graph \\(y = \\frac{6}{x} + 6\\). What is its \\(y\\)-coordinate?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(6 ÷ (−2) = −3\\), then add \\(6\\): \\(3\\)."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Dividing by a negative number gives a negative answer: \\(6 ÷ (−2) = −3\\).",
        "misconceptionId": "G9-SIGN:w3-B"
      },
      {
        "text": "\\(\\frac{17}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{17}{3}\\). The division is the wrong way round: \\(x ÷ 6\\) instead of \\(6 ÷ x\\).",
        "misconceptionId": "G9-ROUND:w3-C"
      },
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\). It multiplies \\(6\\) by \\(−2\\). The rule divides: \\(6 ÷ (−2)\\).",
        "misconceptionId": "G9-WRONGOP:w3-D"
      }
    ],
    "retryHint": "Divide \\(k\\) by \\(x\\), keeping the sign; add any shift afterwards.",
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w3-B",
        "description": "Chose \\(9\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dividing by a negative number gives a negative answer: \\(6 ÷ (−2) = −3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-ROUND:w3-C",
        "description": "Chose \\(\\frac{17}{3}\\)",
        "rootCause": "Rounding or Significant Figures Error — The division is the wrong way round: \\(x ÷ 6\\) instead of \\(6 ÷ x\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-WRONGOP:w3-D",
        "description": "Chose \\(−6\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(6\\) by \\(−2\\).",
        "remediation": "The rule divides: \\(6 ÷ (−2)\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "tier": "S",
    "question": "Give the inequality for the unshaded side of the vertical line in the diagram; the line style matters.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 292\" width=\"348\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from −5 to 5 and y from −4 to 4; a broken straight line passes through (−4, 0) and (−4, 1); the side of that line away from (−3, 0) is shaded.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −5 to 5 and y from −4 to 4; a broken straight line passes through (−4, 0) and (−4, 1); the side of that line away from (−3, 0) is shaded.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shade\" points=\"34,258 62,258 62,34 34,34\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"146\" x2=\"326\" y2=\"146\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,146 323,141 323,151\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"174\" y1=\"268\" x2=\"174\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"174,16 169,25 179,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"166\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"184\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"62\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"90\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"118\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"146\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"202\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"230\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"258\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"286\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"314\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"169\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"169\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"169\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"169\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"169\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"169\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"169\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"169\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"origin\" x=\"169\" y=\"161\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"62\" y1=\"258\" x2=\"62\" y2=\"34\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(x &gt; 4\\)",
        "correct": false,
        "feedback": "Chose \\(x &gt; 4\\). The line is at \\(x = −4\\); read its position with its sign.",
        "misconceptionId": "G9-SIGN:w4-A"
      },
      {
        "text": "\\(y &gt; −4\\)",
        "correct": false,
        "feedback": "Chose \\(y &gt; −4\\). A vertical line has equation \\(x = −4\\), so the inequality is about \\(x\\).",
        "misconceptionId": "G9-INEQUALITY:w4-B"
      },
      {
        "text": "\\(x &lt; −4\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; −4\\). That describes the shaded side. The shaded part is what is NOT wanted.",
        "misconceptionId": "G9-RATIO:w4-C"
      },
      {
        "text": "\\(x &gt; −4\\)",
        "correct": true,
        "feedback": "Correct. The boundary is the broken line \\(x = −4\\), so the sign is strict. The clear region is right of it: \\(x &gt; −4\\)."
      }
    ],
    "retryHint": "Read the line, its style, and which side is left clear.",
    "backward": "Drawing and reading straight-line graphs, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w4-A",
        "description": "Chose \\(x &gt; 4\\)",
        "rootCause": "Sign Error (Negative Numbers) — The line is at \\(x = −4\\); read its position with its sign.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INEQUALITY:w4-B",
        "description": "Chose \\(y &gt; −4\\)",
        "rootCause": "Inequality Direction Reversed — A vertical line has equation \\(x = −4\\), so the inequality is about \\(x\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-RATIO:w4-C",
        "description": "Chose \\(x &lt; −4\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — That describes the shaded side.",
        "remediation": "The shaded part is what is NOT wanted."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "tier": "S",
    "question": "On the left-hand branch of the drawn reciprocal graph \\(y = \\frac{10}{x}\\), what is the \\(y\\)-coordinate of the point where \\(x = −2\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 404\" width=\"404\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −6 to 6; the curve y = 10/x is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −6 to 6; the curve y = 10/x is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"382\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,202 379,197 379,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"380\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"197\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,248.67 34.70,248.86 35.40,249.06 36.10,249.26 36.80,249.46 37.50,249.66 38.20,249.86 38.90,250.07 39.60,250.28 40.30,250.48 41.00,250.70 41.70,250.91 42.40,251.12 43.10,251.34 43.80,251.56 44.50,251.78 45.20,252.00 45.90,252.22 46.60,252.45 47.30,252.68 48.00,252.91 48.70,253.14 49.40,253.38 50.10,253.61 50.80,253.85 51.50,254.09 52.20,254.34 52.90,254.58 53.60,254.83 54.30,255.08 55.00,255.33 55.70,255.59 56.40,255.85 57.10,256.11 57.80,256.37 58.50,256.63 59.20,256.90 59.90,257.17 60.60,257.45 61.30,257.72 62.00,258.00 62.70,258.28 63.40,258.57 64.10,258.85 64.80,259.14 65.50,259.44 66.20,259.73 66.90,260.03 67.60,260.33 68.30,260.64 69.00,260.95 69.70,261.26 70.40,261.57 71.10,261.89 71.80,262.22 72.50,262.54 73.20,262.87 73.90,263.20 74.60,263.54 75.30,263.88 76.00,264.22 76.70,264.57 77.40,264.92 78.10,265.28 78.80,265.64 79.50,266.00 80.20,266.37 80.90,266.74 81.60,267.12 82.30,267.50 83.00,267.88 83.70,268.27 84.40,268.67 85.10,269.07 85.80,269.47 86.50,269.88 87.20,270.29 87.90,270.71 88.60,271.14 89.30,271.57 90.00,272.00 90.70,272.44 91.40,272.89 92.10,273.34 92.80,273.79 93.50,274.26 94.20,274.73 94.90,275.20 95.60,275.68 96.30,276.17 97.00,276.67 97.70,277.17 98.40,277.68 99.10,278.19 99.80,278.71 100.50,279.24 101.20,279.78 101.90,280.32 102.60,280.87 103.30,281.43 104.00,282.00 104.70,282.58 105.40,283.16 106.10,283.75 106.80,284.35 107.50,284.96 108.20,285.58 108.90,286.21 109.60,286.85 110.30,287.50 111.00,288.15 111.70,288.82 112.40,289.50 113.10,290.19 113.80,290.89 114.50,291.60 115.20,292.32 115.90,293.06 116.60,293.80 117.30,294.56 118.00,295.33 118.70,296.12 119.40,296.92 120.10,297.73 120.80,298.55 121.50,299.39 122.20,300.25 122.90,301.12 123.60,302.00 124.30,302.90 125.00,303.82 125.70,304.75 126.40,305.70 127.10,306.67 127.80,307.66 128.50,308.67 129.20,309.69 129.90,310.74 130.60,311.80 131.30,312.89 132.00,314.00 132.70,315.13 133.40,316.29 134.10,317.46 134.80,318.67 135.50,319.89 136.20,321.15 136.90,322.43 137.60,323.74 138.30,325.08 139.00,326.44 139.70,327.84 140.40,329.27 141.10,330.74 141.80,332.23 142.50,333.76 143.20,335.33 143.90,336.94 144.60,338.59 145.30,340.27 146.00,342.00 146.70,343.77 147.40,345.59 148.10,347.45 148.80,349.37 149.50,351.33 150.20,353.35 150.90,355.42 151.60,357.56 152.30,359.75 153.00,362.00 153.70,364.32 154.40,366.71 155.10,369.16 155.33,370.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<polyline class=\"curve\" points=\"248.67,34.00 248.90,34.84 249.60,37.29 250.30,39.68 251.00,42.00 251.70,44.25 252.40,46.44 253.10,48.58 253.80,50.65 254.50,52.67 255.20,54.63 255.90,56.55 256.60,58.41 257.30,60.23 258.00,62.00 258.70,63.73 259.40,65.41 260.10,67.06 260.80,68.67 261.50,70.24 262.20,71.77 262.90,73.26 263.60,74.73 264.30,76.16 265.00,77.56 265.70,78.92 266.40,80.26 267.10,81.57 267.80,82.85 268.50,84.11 269.20,85.33 269.90,86.54 270.60,87.71 271.30,88.87 272.00,90.00 272.70,91.11 273.40,92.20 274.10,93.26 274.80,94.31 275.50,95.33 276.20,96.34 276.90,97.33 277.60,98.30 278.30,99.25 279.00,100.18 279.70,101.10 280.40,102.00 281.10,102.88 281.80,103.75 282.50,104.61 283.20,105.45 283.90,106.27 284.60,107.08 285.30,107.88 286.00,108.67 286.70,109.44 287.40,110.20 288.10,110.94 288.80,111.68 289.50,112.40 290.20,113.11 290.90,113.81 291.60,114.50 292.30,115.18 293.00,115.85 293.70,116.50 294.40,117.15 295.10,117.79 295.80,118.42 296.50,119.04 297.20,119.65 297.90,120.25 298.60,120.84 299.30,121.42 300.00,122.00 300.70,122.57 301.40,123.13 302.10,123.68 302.80,124.22 303.50,124.76 304.20,125.29 304.90,125.81 305.60,126.32 306.30,126.83 307.00,127.33 307.70,127.83 308.40,128.32 309.10,128.80 309.80,129.27 310.50,129.74 311.20,130.21 311.90,130.66 312.60,131.11 313.30,131.56 314.00,132.00 314.70,132.43 315.40,132.86 316.10,133.29 316.80,133.71 317.50,134.12 318.20,134.53 318.90,134.93 319.60,135.33 320.30,135.73 321.00,136.12 321.70,136.50 322.40,136.88 323.10,137.26 323.80,137.63 324.50,138.00 325.20,138.36 325.90,138.72 326.60,139.08 327.30,139.43 328.00,139.78 328.70,140.12 329.40,140.46 330.10,140.80 330.80,141.13 331.50,141.46 332.20,141.78 332.90,142.11 333.60,142.43 334.30,142.74 335.00,143.05 335.70,143.36 336.40,143.67 337.10,143.97 337.80,144.27 338.50,144.56 339.20,144.86 339.90,145.15 340.60,145.43 341.30,145.72 342.00,146.00 342.70,146.28 343.40,146.55 344.10,146.83 344.80,147.10 345.50,147.37 346.20,147.63 346.90,147.89 347.60,148.15 348.30,148.41 349.00,148.67 349.70,148.92 350.40,149.17 351.10,149.42 351.80,149.66 352.50,149.91 353.20,150.15 353.90,150.39 354.60,150.62 355.30,150.86 356.00,151.09 356.70,151.32 357.40,151.55 358.10,151.78 358.80,152.00 359.50,152.22 360.20,152.44 360.90,152.66 361.60,152.88 362.30,153.09 363.00,153.30 363.70,153.52 364.40,153.72 365.10,153.93 365.80,154.14 366.50,154.34 367.20,154.54 367.90,154.74 368.60,154.94 369.30,155.14 370.00,155.33\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). The curve is below the \\(x\\)-axis there, so the value is negative.",
        "misconceptionId": "G9-SIGN:w5-A"
      },
      {
        "text": "\\(−5\\)",
        "correct": true,
        "feedback": "Correct. Up (or down) from \\(x = −2\\) to the curve, then across to the axis: the value is \\(−5\\)."
      },
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\). That is the given value read back off the other axis. Go up (or down) from the given value to the curve, then across to read the answer.",
        "misconceptionId": "G9-GRAPHREAD:w5-C"
      },
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\). It reads one grid line away from the curve; follow the grid line exactly to the axis.",
        "misconceptionId": "G9-GRAPHREAD:w5-D"
      }
    ],
    "retryHint": "Go up or down from the given value to the curve, then across to the other axis.",
    "backward": "Reading the output of a function for a given input, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w5-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Sign Error (Negative Numbers) — The curve is below the \\(x\\)-axis there, so the value is negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w5-C",
        "description": "Chose \\(−2\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — That is the given value read back off the other axis.",
        "remediation": "Go up (or down) from the given value to the curve, then across to read the answer."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w5-D",
        "description": "Chose \\(−4\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads one grid line away from the curve; follow the grid line exactly to the axis.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "tier": "S",
    "question": "A clear band runs up the grid between two vertical lines; everything outside the band is shaded. Write the band as one double inequality in \\(x\\), taking care over which edge is included.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 292\" width=\"404\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from −2 to 10 and y from −4 to 4; a broken straight line passes through (3, 0) and (3, 1); a solid straight line passes through (8, 0) and (8, 1); the side of each line away from (5, 3) is shaded, leaving that region clear.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −2 to 10 and y from −4 to 4; a broken straight line passes through (3, 0) and (3, 1); a solid straight line passes through (8, 0) and (8, 1); the side of each line away from (5, 3) is shaded, leaving that region clear.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shade\" points=\"34,258 174,258 174,34 34,34\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<polygon class=\"shade\" points=\"314,258 370,258 370,34 314,34\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"146\" x2=\"382\" y2=\"146\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,146 379,141 379,151\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"90\" y1=\"268\" x2=\"90\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"90,16 85,25 95,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"166\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"100\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"62\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"118\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"146\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"174\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"202\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"230\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"258\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"286\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"314\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"342\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"370\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"85\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"85\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"85\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"85\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"85\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"85\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"85\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"85\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"origin\" x=\"85\" y=\"161\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"174\" y1=\"258\" x2=\"174\" y2=\"34\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<line class=\"line\" x1=\"314\" y1=\"258\" x2=\"314\" y2=\"34\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(x ≤ 3\\) or \\(x &gt; 8\\)",
        "correct": false,
        "feedback": "Chose \\(x ≤ 3\\) or \\(x &gt; 8\\). That describes the shaded parts outside the strip; the clear region is between the lines.",
        "misconceptionId": "G9-RATIO:w6-A"
      },
      {
        "text": "\\(3 &lt; x ≤ 8\\)",
        "correct": true,
        "feedback": "Correct. The strip lies between \\(x = 3\\) (broken) and \\(x = 8\\) (solid): \\(3 &lt; x ≤ 8\\)."
      },
      {
        "text": "\\(3 &lt; y ≤ 8\\)",
        "correct": false,
        "feedback": "Chose \\(3 &lt; y ≤ 8\\). The lines are vertical, \\(x = 3\\) and \\(x = 8\\), so the inequalities are about \\(x\\).",
        "misconceptionId": "G9-INEQUALITY:w6-C"
      },
      {
        "text": "\\(x &gt; 3\\)",
        "correct": false,
        "feedback": "Chose \\(x &gt; 3\\). Only one boundary is used; the strip is between two lines, so both are needed.",
        "misconceptionId": "G9-PARTIAL:w6-D"
      }
    ],
    "retryHint": "Write one inequality for each line; solid \\(≤\\), broken \\(&lt;\\).",
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:w6-A",
        "description": "Chose \\(x ≤ 3\\) or \\(x &gt; 8\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — That describes the shaded parts outside the strip; the clear region is between the lines.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-INEQUALITY:w6-C",
        "description": "Chose \\(3 &lt; y ≤ 8\\)",
        "rootCause": "Inequality Direction Reversed — The lines are vertical, \\(x = 3\\) and \\(x = 8\\), so the inequalities are about \\(x\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-PARTIAL:w6-D",
        "description": "Chose \\(x &gt; 3\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Only one boundary is used; the strip is between two lines, so both are needed.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "tier": "S",
    "question": "The drawn ∩ curve reaches its maximum in the second quadrant. What are the coordinates of the maximum point?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 544\" width=\"320\" height=\"544\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 1 and y from −12 to 5; the curve of the quadratic is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 1 and y from −12 to 5; the curve of the quadratic is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"286\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"286\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"286\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"286\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"286\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"298\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,174 295,169 295,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"520\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−12</text>\n<text class=\"yt\" x=\"253\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−11</text>\n<text class=\"yt\" x=\"253\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−10</text>\n<text class=\"yt\" x=\"253\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"253\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"253\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"253\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"253\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,510.00 34.70,504.42 35.40,498.87 36.10,493.36 36.80,487.88 37.50,482.44 38.20,477.03 38.90,471.66 39.60,466.32 40.30,461.02 41.00,455.75 41.70,450.52 42.40,445.32 43.10,440.16 43.80,435.03 44.50,429.94 45.20,424.88 45.90,419.86 46.60,414.87 47.30,409.92 48.00,405.00 48.70,400.12 49.40,395.27 50.10,390.46 50.80,385.68 51.50,380.94 52.20,376.23 52.90,371.56 53.60,366.92 54.30,362.32 55.00,357.75 55.70,353.22 56.40,348.72 57.10,344.26 57.80,339.83 58.50,335.44 59.20,331.08 59.90,326.76 60.60,322.47 61.30,318.22 62.00,314.00 62.70,309.82 63.40,305.67 64.10,301.56 64.80,297.48 65.50,293.44 66.20,289.43 66.90,285.46 67.60,281.52 68.30,277.62 69.00,273.75 69.70,269.92 70.40,266.12 71.10,262.36 71.80,258.63 72.50,254.94 73.20,251.28 73.90,247.66 74.60,244.07 75.30,240.52 76.00,237.00 76.70,233.52 77.40,230.07 78.10,226.66 78.80,223.28 79.50,219.94 80.20,216.63 80.90,213.36 81.60,210.12 82.30,206.92 83.00,203.75 83.70,200.62 84.40,197.52 85.10,194.46 85.80,191.43 86.50,188.44 87.20,185.48 87.90,182.56 88.60,179.67 89.30,176.82 90.00,174.00 90.70,171.22 91.40,168.47 92.10,165.76 92.80,163.08 93.50,160.44 94.20,157.83 94.90,155.26 95.60,152.72 96.30,150.22 97.00,147.75 97.70,145.32 98.40,142.92 99.10,140.56 99.80,138.23 100.50,135.94 101.20,133.68 101.90,131.46 102.60,129.27 103.30,127.12 104.00,125.00 104.70,122.92 105.40,120.87 106.10,118.86 106.80,116.88 107.50,114.94 108.20,113.03 108.90,111.16 109.60,109.32 110.30,107.52 111.00,105.75 111.70,104.02 112.40,102.32 113.10,100.66 113.80,99.03 114.50,97.44 115.20,95.88 115.90,94.36 116.60,92.87 117.30,91.42 118.00,90.00 118.70,88.62 119.40,87.27 120.10,85.96 120.80,84.68 121.50,83.44 122.20,82.23 122.90,81.06 123.60,79.92 124.30,78.82 125.00,77.75 125.70,76.72 126.40,75.72 127.10,74.76 127.80,73.83 128.50,72.94 129.20,72.08 129.90,71.26 130.60,70.47 131.30,69.72 132.00,69.00 132.70,68.32 133.40,67.67 134.10,67.06 134.80,66.48 135.50,65.94 136.20,65.43 136.90,64.96 137.60,64.52 138.30,64.12 139.00,63.75 139.70,63.42 140.40,63.12 141.10,62.86 141.80,62.63 142.50,62.44 143.20,62.28 143.90,62.16 144.60,62.07 145.30,62.02 146.00,62.00 146.70,62.02 147.40,62.07 148.10,62.16 148.80,62.28 149.50,62.44 150.20,62.63 150.90,62.86 151.60,63.12 152.30,63.42 153.00,63.75 153.70,64.12 154.40,64.52 155.10,64.96 155.80,65.43 156.50,65.94 157.20,66.48 157.90,67.06 158.60,67.67 159.30,68.32 160.00,69.00 160.70,69.72 161.40,70.47 162.10,71.26 162.80,72.08 163.50,72.94 164.20,73.83 164.90,74.76 165.60,75.72 166.30,76.72 167.00,77.75 167.70,78.82 168.40,79.92 169.10,81.06 169.80,82.23 170.50,83.44 171.20,84.68 171.90,85.96 172.60,87.27 173.30,88.62 174.00,90.00 174.70,91.42 175.40,92.87 176.10,94.36 176.80,95.88 177.50,97.44 178.20,99.03 178.90,100.66 179.60,102.32 180.30,104.02 181.00,105.75 181.70,107.52 182.40,109.32 183.10,111.16 183.80,113.03 184.50,114.94 185.20,116.88 185.90,118.86 186.60,120.87 187.30,122.92 188.00,125.00 188.70,127.12 189.40,129.27 190.10,131.46 190.80,133.68 191.50,135.94 192.20,138.23 192.90,140.56 193.60,142.92 194.30,145.32 195.00,147.75 195.70,150.22 196.40,152.72 197.10,155.26 197.80,157.83 198.50,160.44 199.20,163.08 199.90,165.76 200.60,168.47 201.30,171.22 202.00,174.00 202.70,176.82 203.40,179.67 204.10,182.56 204.80,185.48 205.50,188.44 206.20,191.43 206.90,194.46 207.60,197.52 208.30,200.62 209.00,203.75 209.70,206.92 210.40,210.12 211.10,213.36 211.80,216.63 212.50,219.94 213.20,223.28 213.90,226.66 214.60,230.07 215.30,233.52 216.00,237.00 216.70,240.52 217.40,244.07 218.10,247.66 218.80,251.28 219.50,254.94 220.20,258.63 220.90,262.36 221.60,266.12 222.30,269.92 223.00,273.75 223.70,277.62 224.40,281.52 225.10,285.46 225.80,289.43 226.50,293.44 227.20,297.48 227.90,301.56 228.60,305.67 229.30,309.82 230.00,314.00 230.70,318.22 231.40,322.47 232.10,326.76 232.80,331.08 233.50,335.44 234.20,339.83 234.90,344.26 235.60,348.72 236.30,353.22 237.00,357.75 237.70,362.32 238.40,366.92 239.10,371.56 239.80,376.23 240.50,380.94 241.20,385.68 241.90,390.46 242.60,395.27 243.30,400.12 244.00,405.00 244.70,409.92 245.40,414.87 246.10,419.86 246.80,424.88 247.50,429.94 248.20,435.03 248.90,440.16 249.60,445.32 250.30,450.52 251.00,455.75 251.70,461.02 252.40,466.32 253.10,471.66 253.80,477.03 254.50,482.44 255.20,487.88 255.90,493.36 256.60,498.87 257.30,504.42 258.00,510.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "(\\(4\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(4\\)). The \\(x\\)-coordinate has the wrong sign: the turning point is left of the \\(y\\)-axis.",
        "misconceptionId": "G9-SIGN:w7-A"
      },
      {
        "text": "(\\(4\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−4\\)). The coordinates are the wrong way round: across \\((x)\\) first, then up or down \\((y)\\).",
        "misconceptionId": "G9-ROUND:w7-B"
      },
      {
        "text": "(\\(−2\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(0\\)). That is a root, where the curve crosses the \\(x\\)-axis. The turning point is the lowest or highest point.",
        "misconceptionId": "G9-INTERCEPT:w7-C"
      },
      {
        "text": "(\\(−4\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. The curve turns at (\\(−4\\), \\(4\\)): \\(4\\) left of the \\(y\\)-axis and at height \\(4\\)."
      }
    ],
    "retryHint": "The turning point is the lowest (or highest) point, where the curve changes direction.",
    "backward": "Reading the output of a function for a given input, from Stage 9 (S9-Ch9).",
    "forward": "In a later chapter the gradient of a curve is found, and at a turning point it is zero.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w7-A",
        "description": "Chose (\\(4\\), \\(4\\))",
        "rootCause": "Sign Error (Negative Numbers) — The \\(x\\)-coordinate has the wrong sign: the turning point is left of the \\(y\\)-axis.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-ROUND:w7-B",
        "description": "Chose (\\(4\\), \\(−4\\))",
        "rootCause": "Rounding or Significant Figures Error — The coordinates are the wrong way round: across \\((x)\\) first, then up or down \\((y)\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-INTERCEPT:w7-C",
        "description": "Chose (\\(−2\\), \\(0\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is a root, where the curve crosses the \\(x\\)-axis.",
        "remediation": "The turning point is the lowest or highest point."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "tier": "S",
    "question": "Without drawing, which describes the graph of \\(y = 8 − x^{3}\\)?",
    "options": [
      {
        "text": "rises to the right, crosses the \\(y\\)-axis below \\(0\\)",
        "correct": false,
        "feedback": "Chose rises to the right, crosses the \\(y\\)-axis below \\(0\\). Both features are wrong: the \\(x^{3}\\) term is negative, and at \\(x = 0\\) the value is \\(8\\).",
        "misconceptionId": "G9-SIGN:w8-A"
      },
      {
        "text": "rises to the right, crosses the \\(y\\)-axis above \\(0\\)",
        "correct": false,
        "feedback": "Chose rises to the right, crosses the \\(y\\)-axis above \\(0\\). The direction is wrong: a negative \\(x^{3}\\) term makes the graph fall to the right.",
        "misconceptionId": "G9-SIGN:w8-B"
      },
      {
        "text": "falls to the right, crosses the \\(y\\)-axis below \\(0\\)",
        "correct": false,
        "feedback": "Chose falls to the right, crosses the \\(y\\)-axis below \\(0\\). The \\(y\\)-intercept is wrong: put \\(x = 0\\), which leaves the constant \\(8\\).",
        "misconceptionId": "G9-INTERCEPT:w8-C"
      },
      {
        "text": "falls to the right, crosses the \\(y\\)-axis above \\(0\\)",
        "correct": true,
        "feedback": "Correct. The \\(x^{3}\\) term is negative, and at \\(x = 0\\) \\(y = 8\\), so the graph falls to the right, crosses the \\(y\\)-axis above \\(0\\)."
      }
    ],
    "retryHint": "The sign of the highest power gives the direction; the value at \\(x = 0\\) gives the \\(y\\)-intercept.",
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w8-A",
        "description": "Chose rises to the right, crosses the \\(y\\)-axis below \\(0\\)",
        "rootCause": "Sign Error (Negative Numbers) — Both features are wrong: the \\(x^{3}\\) term is negative, and at \\(x = 0\\) the value is \\(8\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:w8-B",
        "description": "Chose rises to the right, crosses the \\(y\\)-axis above \\(0\\)",
        "rootCause": "Sign Error (Negative Numbers) — The direction is wrong: a negative \\(x^{3}\\) term makes the graph fall to the right.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INTERCEPT:w8-C",
        "description": "Chose falls to the right, crosses the \\(y\\)-axis below \\(0\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — The \\(y\\)-intercept is wrong: put \\(x = 0\\), which leaves the constant \\(8\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "tier": "S",
    "question": "Which horizontal line does \\(y = 4 − \\frac{12}{x}\\) approach for large \\(x\\)?",
    "options": [
      {
        "text": "\\(y = 0\\)",
        "correct": false,
        "feedback": "Chose \\(y = 0\\). Without the \\(4\\) the curve would approach \\(y = 0\\); adding \\(4\\) moves the whole curve, and its asymptote, by \\(4\\).",
        "misconceptionId": "G9-INCOMPLETE:d1-A"
      },
      {
        "text": "\\(x = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\). A horizontal line has equation \\(y\\) = …, not \\(x\\) = ….",
        "misconceptionId": "G9-OTHER:d1-B"
      },
      {
        "text": "\\(y = 4\\)",
        "correct": true,
        "feedback": "Correct. The varying part gets closer and closer to \\(0\\), so the graph approaches \\(y = 4\\)."
      },
      {
        "text": "\\(y = −4\\)",
        "correct": false,
        "feedback": "Chose \\(y = −4\\). The sign is wrong: the curve is moved by \\(4\\), so it approaches \\(y = 4\\).",
        "misconceptionId": "G9-SIGN:d1-D"
      }
    ],
    "backward": "Drawing and reading straight-line graphs, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d1-A",
        "description": "Chose \\(y = 0\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Without the \\(4\\) the curve would approach \\(y = 0\\); adding \\(4\\) moves the whole curve, and its asymptote, by \\(4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:d1-B",
        "description": "Chose \\(x = 4\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — A horizontal line has equation \\(y\\) = …, not \\(x\\) = ….",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIGN:d1-D",
        "description": "Chose \\(y = −4\\)",
        "rootCause": "Sign Error (Negative Numbers) — The sign is wrong: the curve is moved by \\(4\\), so it approaches \\(y = 4\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "tier": "C",
    "question": "Exactly one of these points satisfies all three of \\(x ≥ 1\\), \\(y &gt; 1\\), \\(2x + y ≤ 9\\). Which one?",
    "options": [
      {
        "text": "(\\(2\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(1\\)). It lies exactly on a boundary whose inequality is strict (\\(&lt;\\) or \\(&gt;\\)), so it is not included.",
        "misconceptionId": "G9-INEQUALITY:d2-A"
      },
      {
        "text": "(\\(−1\\), \\(10\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(10\\)). It fails \\(x ≥ 1\\); a point must satisfy every inequality.",
        "misconceptionId": "G9-INEQUALITY:d2-B"
      },
      {
        "text": "(\\(2\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. (\\(2\\), \\(5\\)) makes every inequality true: \\(x ≥ 1\\), \\(y &gt; 1\\), \\(2x + y ≤ 9\\)."
      },
      {
        "text": "(\\(0\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(1\\)). It is just outside a corner of the region: it fails \\(x ≥ 1\\) and \\(y &gt; 1\\).",
        "misconceptionId": "G9-INEQUALITY:d2-D"
      }
    ],
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d2-A",
        "description": "Chose (\\(2\\), \\(1\\))",
        "rootCause": "Inequality Direction Reversed — It lies exactly on a boundary whose inequality is strict (\\(&lt;\\) or \\(&gt;\\)), so it is not included.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d2-B",
        "description": "Chose (\\(−1\\), \\(10\\))",
        "rootCause": "Inequality Direction Reversed — It fails \\(x ≥ 1\\); a point must satisfy every inequality.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d2-D",
        "description": "Chose (\\(0\\), \\(1\\))",
        "rootCause": "Inequality Direction Reversed — It is just outside a corner of the region: it fails \\(x ≥ 1\\) and \\(y &gt; 1\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "tier": "S",
    "question": "The graph of \\(y = −2(x − 2)(x + 4)\\) meets the \\(y\\)-axis at one point. What is its \\(y\\)-value?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It uses one bracket only; at \\(x = 0\\) every bracket is multiplied together.",
        "misconceptionId": "G9-INCOMPLETE:d3-A"
      },
      {
        "text": "\\(16\\)",
        "correct": true,
        "feedback": "Correct. Put \\(x = 0\\): \\(−2 × (−2) × 4 = 16\\)."
      },
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\). It adds the numbers in the brackets. At \\(x = 0\\) the brackets are multiplied.",
        "misconceptionId": "G9-WRONGOP:d3-C"
      },
      {
        "text": "\\(−16\\)",
        "correct": false,
        "feedback": "Chose \\(−16\\). The sign is wrong: multiply the bracket values with their signs.",
        "misconceptionId": "G9-SIGN:d3-D"
      }
    ],
    "backward": "Calculating with negative numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d3-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It uses one bracket only; at \\(x = 0\\) every bracket is multiplied together.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:d3-C",
        "description": "Chose \\(−4\\)",
        "rootCause": "Wrong Operation Substituted — It adds the numbers in the brackets.",
        "remediation": "At \\(x = 0\\) the brackets are multiplied."
      },
      {
        "misconceptionId": "G9-SIGN:d3-D",
        "description": "Chose \\(−16\\)",
        "rootCause": "Sign Error (Negative Numbers) — The sign is wrong: multiply the bracket values with their signs.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "tier": "T",
    "question": "A ball's height is h = −\\(t^{2} + 6t\\), drawn in the diagram. Add a straight line to this graph so that its meeting points solve \\(t^{2} − 9t + 20 = 0\\). What are the solutions?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 596\" width=\"292\" height=\"596\" role=\"img\" aria-label=\"A ball path drawn on a coordinate grid with t from −1 to 7 and h from −8 to 10; the curve h = −t² + 6t is drawn for t from 0 to 6.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A ball path drawn on a coordinate grid with t from −1 to 7 and h from −8 to 10; the curve h = −t² + 6t is drawn for t from 0 to 6.</title>\n<text class=\"caption\" x=\"146.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">ball path</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"562\" x2=\"258\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"258\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"258\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"258\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"258\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"258\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"258\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"258\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"258\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"258\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"258\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"258\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"258\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"258\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"258\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"258\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"258\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"258\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"258\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"338\" x2=\"270\" y2=\"338\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,338 267,333 267,343\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"572\" x2=\"62\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,40 57,49 67,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"358\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t</text>\n<text class=\"axis-name\" x=\"72\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">h</text>\n<text class=\"xt\" x=\"34\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"230\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"258\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"566\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"57\" y=\"538\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"57\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"57\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"57\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"57\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"57\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"57\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"57\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"57\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"57\" y=\"353\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"62.00,338.00 62.70,333.82 63.40,329.67 64.10,325.56 64.80,321.48 65.50,317.44 66.20,313.43 66.90,309.46 67.60,305.52 68.30,301.62 69.00,297.75 69.70,293.92 70.40,290.12 71.10,286.36 71.80,282.63 72.50,278.94 73.20,275.28 73.90,271.66 74.60,268.07 75.30,264.52 76.00,261.00 76.70,257.52 77.40,254.07 78.10,250.66 78.80,247.28 79.50,243.94 80.20,240.63 80.90,237.36 81.60,234.12 82.30,230.92 83.00,227.75 83.70,224.62 84.40,221.52 85.10,218.46 85.80,215.43 86.50,212.44 87.20,209.48 87.90,206.56 88.60,203.67 89.30,200.82 90.00,198.00 90.70,195.22 91.40,192.47 92.10,189.76 92.80,187.08 93.50,184.44 94.20,181.83 94.90,179.26 95.60,176.72 96.30,174.22 97.00,171.75 97.70,169.32 98.40,166.92 99.10,164.56 99.80,162.23 100.50,159.94 101.20,157.68 101.90,155.46 102.60,153.27 103.30,151.12 104.00,149.00 104.70,146.92 105.40,144.87 106.10,142.86 106.80,140.88 107.50,138.94 108.20,137.03 108.90,135.16 109.60,133.32 110.30,131.52 111.00,129.75 111.70,128.02 112.40,126.32 113.10,124.66 113.80,123.03 114.50,121.44 115.20,119.88 115.90,118.36 116.60,116.87 117.30,115.42 118.00,114.00 118.70,112.62 119.40,111.27 120.10,109.96 120.80,108.68 121.50,107.44 122.20,106.23 122.90,105.06 123.60,103.92 124.30,102.82 125.00,101.75 125.70,100.72 126.40,99.72 127.10,98.76 127.80,97.83 128.50,96.94 129.20,96.08 129.90,95.26 130.60,94.47 131.30,93.72 132.00,93.00 132.70,92.32 133.40,91.67 134.10,91.06 134.80,90.48 135.50,89.94 136.20,89.43 136.90,88.96 137.60,88.52 138.30,88.12 139.00,87.75 139.70,87.42 140.40,87.12 141.10,86.86 141.80,86.63 142.50,86.44 143.20,86.28 143.90,86.16 144.60,86.07 145.30,86.02 146.00,86.00 146.70,86.02 147.40,86.07 148.10,86.16 148.80,86.28 149.50,86.44 150.20,86.63 150.90,86.86 151.60,87.12 152.30,87.42 153.00,87.75 153.70,88.12 154.40,88.52 155.10,88.96 155.80,89.43 156.50,89.94 157.20,90.48 157.90,91.06 158.60,91.67 159.30,92.32 160.00,93.00 160.70,93.72 161.40,94.47 162.10,95.26 162.80,96.08 163.50,96.94 164.20,97.83 164.90,98.76 165.60,99.72 166.30,100.72 167.00,101.75 167.70,102.82 168.40,103.92 169.10,105.06 169.80,106.23 170.50,107.44 171.20,108.68 171.90,109.96 172.60,111.27 173.30,112.62 174.00,114.00 174.70,115.42 175.40,116.87 176.10,118.36 176.80,119.88 177.50,121.44 178.20,123.03 178.90,124.66 179.60,126.32 180.30,128.02 181.00,129.75 181.70,131.52 182.40,133.32 183.10,135.16 183.80,137.03 184.50,138.94 185.20,140.88 185.90,142.86 186.60,144.87 187.30,146.92 188.00,149.00 188.70,151.12 189.40,153.27 190.10,155.46 190.80,157.68 191.50,159.94 192.20,162.23 192.90,164.56 193.60,166.92 194.30,169.32 195.00,171.75 195.70,174.22 196.40,176.72 197.10,179.26 197.80,181.83 198.50,184.44 199.20,187.08 199.90,189.76 200.60,192.47 201.30,195.22 202.00,198.00 202.70,200.82 203.40,203.67 204.10,206.56 204.80,209.48 205.50,212.44 206.20,215.43 206.90,218.46 207.60,221.52 208.30,224.62 209.00,227.75 209.70,230.92 210.40,234.12 211.10,237.36 211.80,240.63 212.50,243.94 213.20,247.28 213.90,250.66 214.60,254.07 215.30,257.52 216.00,261.00 216.70,264.52 217.40,268.07 218.10,271.66 218.80,275.28 219.50,278.94 220.20,282.63 220.90,286.36 221.60,290.12 222.30,293.92 223.00,297.75 223.70,301.62 224.40,305.52 225.10,309.46 225.80,313.43 226.50,317.44 227.20,321.48 227.90,325.56 228.60,329.67 229.30,333.82 230.00,338.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(t = 4\\) and \\(t = 5\\)",
        "correct": true,
        "feedback": "Correct. Rearrange so that the curve is on one side: −\\(t^{2} + 6t = 20 − 3t\\). Draw \\(h = 20 − 3t\\); it meets the curve at \\(t = 4\\) and \\(t = 5\\)."
      },
      {
        "text": "\\(t = 0\\) and \\(t = 6\\)",
        "correct": false,
        "feedback": "Chose \\(t = 0\\) and \\(t = 6\\). Those are where the curve meets the axis, which solves −\\(t^{2} + 6t = 0\\). Draw the line \\(h = 20 − 3t\\) and read where it meets the curve.",
        "misconceptionId": "G9-INTERCEPT:d4-B"
      },
      {
        "text": "\\(t = 5\\)",
        "correct": false,
        "feedback": "Chose \\(t = 5\\). The line \\(h = 20 − 3t\\) meets the curve twice; there are two solutions.",
        "misconceptionId": "G9-GRAPHSOLVE:d4-C"
      },
      {
        "text": "\\(t = 5\\) and \\(t = 8\\)",
        "correct": false,
        "feedback": "Chose \\(t = 5\\) and \\(t = 8\\). Those are the heights of the meeting points; the solutions are their t-values.",
        "misconceptionId": "G9-GRAPHSOLVE:d4-D"
      }
    ],
    "backward": "Solving quadratic equations by factorising, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:d4-B",
        "description": "Chose \\(t = 0\\) and \\(t = 6\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Those are where the curve meets the axis, which solves −\\(t^{2} + 6t = 0\\).",
        "remediation": "Draw the line \\(h = 20 − 3t\\) and read where it meets the curve."
      },
      {
        "misconceptionId": "G9-GRAPHSOLVE:d4-C",
        "description": "Chose \\(t = 5\\)",
        "rootCause": "Missing Solution When Reading a Graph — The line \\(h = 20 − 3t\\) meets the curve twice; there are two solutions.",
        "remediation": "Follow the line all the way across the grid and list every crossing; give the x-values of the meeting points."
      },
      {
        "misconceptionId": "G9-GRAPHSOLVE:d4-D",
        "description": "Chose \\(t = 5\\) and \\(t = 8\\)",
        "rootCause": "Missing Solution When Reading a Graph — Those are the heights of the meeting points; the solutions are their t-values.",
        "remediation": "Follow the line all the way across the grid and list every crossing; give the x-values of the meeting points."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "tier": "H",
    "question": "A farmer plants a hedge from post A to post B, drawn as a broken line on the field map, and the well W must stay on her side. Find the hedge's gradient and intercept, then give the inequality for her side.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 540\" width=\"460\" height=\"540\" role=\"img\" aria-label=\"A farm field map drawn on a coordinate grid with x from −7 to 7 and y from −8 to 8; point A at (2, 3); point B at (3, 4); point W at (2, −2); a broken straight line passes through (2, 3) and (3, 4).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A farm field map drawn on a coordinate grid with x from −7 to 7 and y from −8 to 8; point A at (2, 3); point B at (3, 4); point W at (2, −2); a broken straight line passes through (2, 3) and (3, 4).</title>\n<text class=\"caption\" x=\"230.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">farm field map</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"58\" x2=\"314\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"58\" x2=\"342\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"58\" x2=\"370\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"58\" x2=\"398\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"58\" x2=\"426\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"426\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"426\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"426\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"426\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"426\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"426\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"426\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"426\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"426\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"426\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"426\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"426\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"426\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"426\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"426\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"426\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"426\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"282\" x2=\"438\" y2=\"282\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,282 435,277 435,287\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"516\" x2=\"230\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,40 225,49 235,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"302\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"225\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"225\" y=\"297\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"450\" x2=\"426\" y2=\"58\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"286\" cy=\"198\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"279\" y=\"190\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"314\" cy=\"170\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"162\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-W\" cx=\"286\" cy=\"338\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"293\" y=\"356\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">W</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y ≤ x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(y ≤ x + 1\\). A broken line means \\(&lt;\\) or \\(&gt;\\).",
        "misconceptionId": "G9-INEQUALITY:d5-A"
      },
      {
        "text": "\\(y &lt; x + 1\\)",
        "correct": true,
        "feedback": "Correct. Gradient = rise ÷ run = \\(1\\), and the line crosses the \\(y\\)-axis at \\(1\\): \\(y = x + 1\\). At \\(x = 2\\) the line gives \\(3\\), and the point has \\(y = −2\\), so it is below: \\(y &lt; x + 1\\)."
      },
      {
        "text": "\\(y = x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = x + 1\\). That is the boundary line only; the region needs an inequality.",
        "misconceptionId": "G9-INEQUALITY:d5-C"
      },
      {
        "text": "\\(y &lt; 1 − x\\)",
        "correct": false,
        "feedback": "Chose \\(y &lt; 1 − x\\). The gradient has the wrong sign: rise ÷ run between the two points is \\(1\\).",
        "misconceptionId": "G9-SIGN:d5-D"
      }
    ],
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d5-A",
        "description": "Chose \\(y ≤ x + 1\\)",
        "rootCause": "Inequality Direction Reversed — A broken line means \\(&lt;\\) or \\(&gt;\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d5-C",
        "description": "Chose \\(y = x + 1\\)",
        "rootCause": "Inequality Direction Reversed — That is the boundary line only; the region needs an inequality.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-SIGN:d5-D",
        "description": "Chose \\(y &lt; 1 − x\\)",
        "rootCause": "Sign Error (Negative Numbers) — The gradient has the wrong sign: rise ÷ run between the two points is \\(1\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "tier": "C",
    "question": "The play area is the unshaded triangle bounded by the diagonal \\(y = x\\) and two grid lines. Which set of three inequalities describes it exactly?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 344\" width=\"320\" height=\"344\" role=\"img\" aria-label=\"A play area drawn on a coordinate grid with x from −1 to 8 and y from −1 to 8; a broken straight line passes through (0, 0) and (1, 1); a solid straight line passes through (0, 6) and (1, 6); a broken straight line passes through (1, 0) and (1, 1); the side of each line away from (3, 4) is shaded, leaving that region clear.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A play area drawn on a coordinate grid with x from −1 to 8 and y from −1 to 8; a broken straight line passes through (0, 0) and (1, 1); a solid straight line passes through (0, 6) and (1, 6); a broken straight line passes through (1, 0) and (1, 1); the side of each line away from (3, 4) is shaded, leaving that region clear.</title>\n<text class=\"caption\" x=\"160.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">play area</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"286\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"286\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"286\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"286\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"286\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"286\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"286\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"286\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"286\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"286\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shade\" points=\"34,310 286,310 286,58\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<polygon class=\"shade\" points=\"286,114 286,58 34,58 34,114\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<polygon class=\"shade\" points=\"34,310 90,310 90,58 34,58\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"282\" x2=\"298\" y2=\"282\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,282 295,277 295,287\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"320\" x2=\"62\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,40 57,49 67,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"302\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"72\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"230\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"258\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"286\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"57\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"57\" y=\"297\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"310\" x2=\"286\" y2=\"58\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<line class=\"line\" x1=\"34\" y1=\"114\" x2=\"286\" y2=\"114\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"90\" y1=\"310\" x2=\"90\" y2=\"58\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(x &gt; 1\\), \\(y ≤ 6\\), \\(y &gt; x\\)",
        "correct": true,
        "feedback": "Correct. Each boundary with its side and style: \\(x &gt; 1\\), \\(y ≤ 6\\), \\(y &gt; x\\)."
      },
      {
        "text": "\\(x &lt; 1\\), \\(y ≤ 6\\), \\(y &gt; x\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; 1\\), \\(y ≤ 6\\), \\(y &gt; x\\). One inequality points the wrong way; test a point inside the region in each.",
        "misconceptionId": "G9-INEQUALITY:d6-B"
      },
      {
        "text": "\\(x &gt; 1\\), \\(y ≤ 6\\), \\(y ≥ x\\)",
        "correct": false,
        "feedback": "Chose \\(x &gt; 1\\), \\(y ≤ 6\\), \\(y ≥ x\\). One sign does not match its line: a solid line needs \\(≤\\) or \\(≥\\), a broken line \\(&lt;\\) or \\(&gt;\\).",
        "misconceptionId": "G9-INEQUALITY:d6-C"
      },
      {
        "text": "\\(x &lt; 1\\), \\(y ≥ 6\\), \\(y &lt; x\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; 1\\), \\(y ≥ 6\\), \\(y &lt; x\\). Every inequality points the wrong way, which describes the shaded side of each line.",
        "misconceptionId": "G9-INEQUALITY:d6-D"
      }
    ],
    "backward": "The gradient and equation of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d6-B",
        "description": "Chose \\(x &lt; 1\\), \\(y ≤ 6\\), \\(y &gt; x\\)",
        "rootCause": "Inequality Direction Reversed — One inequality points the wrong way; test a point inside the region in each.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d6-C",
        "description": "Chose \\(x &gt; 1\\), \\(y ≤ 6\\), \\(y ≥ x\\)",
        "rootCause": "Inequality Direction Reversed — One sign does not match its line: a solid line needs \\(≤\\) or \\(≥\\), a broken line \\(&lt;\\) or \\(&gt;\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d6-D",
        "description": "Chose \\(x &lt; 1\\), \\(y ≥ 6\\), \\(y &lt; x\\)",
        "rootCause": "Inequality Direction Reversed — Every inequality points the wrong way, which describes the shaded side of each line.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "tier": "C",
    "question": "Only the clear part of the grid satisfies one inequality. Count the rise and run of its sloping boundary on the grid, then write the inequality.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 404\" width=\"404\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −6 to 6; a broken straight line passes through (0, 3) and (2, 2); the side of that line away from (0, 2) is shaded.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −6 to 6; a broken straight line passes through (0, 3) and (2, 2); the side of that line away from (0, 2) is shaded.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shade\" points=\"370,202 370,34 34,34\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"382\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,202 379,197 379,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"380\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"197\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"202\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(y &lt; 3 − 2x\\)",
        "correct": false,
        "feedback": "Chose \\(y &lt; 3 − 2x\\). The gradient is misread: count the rise for one step across (rise ÷ run), with a minus if the line falls.",
        "misconceptionId": "G9-SIGN:d7-A"
      },
      {
        "text": "\\(y &lt; 3 − \\frac{x}{2}\\)",
        "correct": true,
        "feedback": "Correct. The line crosses the \\(y\\)-axis at \\(3\\) with gradient \\(−\\frac{1}{2}\\), so it is \\(y = 3 − \\frac{x}{2}\\); it is broken, and the clear side is below: \\(y &lt; 3 − \\frac{x}{2}\\)."
      },
      {
        "text": "\\(y &lt; −\\frac{x}{2} − 3\\)",
        "correct": false,
        "feedback": "Chose \\(y &lt; −\\frac{x}{2} − 3\\). The intercept has the wrong sign: the line crosses the \\(y\\)-axis at \\(3\\).",
        "misconceptionId": "G9-SIGN:d7-C"
      },
      {
        "text": "\\(y &gt; 3 − \\frac{x}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(y &gt; 3 − \\frac{x}{2}\\). That is the shaded side; the clear side is the region wanted.",
        "misconceptionId": "G9-REGION:d7-D"
      }
    ],
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d7-A",
        "description": "Chose \\(y &lt; 3 − 2x\\)",
        "rootCause": "Sign Error (Negative Numbers) — The gradient is misread: count the rise for one step across (rise ÷ run), with a minus if the line falls.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:d7-C",
        "description": "Chose \\(y &lt; −\\frac{x}{2} − 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — The intercept has the wrong sign: the line crosses the \\(y\\)-axis at \\(3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-REGION:d7-D",
        "description": "Chose \\(y &gt; 3 − \\frac{x}{2}\\)",
        "rootCause": "Inequality Region Shading Convention Confused — That is the shaded side; the clear side is the region wanted.",
        "remediation": "Use a broken line for < or >, a solid line for ≤ or ≥, and shade the side that is NOT wanted."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "tier": "S",
    "question": "Test the points against \\(y ≥ 2x\\) and \\(x + y &lt; 6\\). Which one satisfies both?",
    "options": [
      {
        "text": "(\\(4\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(0\\)). It satisfies one condition but not the other; it must satisfy both.",
        "misconceptionId": "G9-PARTIAL:d8-A"
      },
      {
        "text": "(\\(3\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(0\\)). It works only with \\(x\\) and \\(y\\) swapped; the first coordinate is \\(x\\).",
        "misconceptionId": "G9-SWAP:d8-B"
      },
      {
        "text": "(\\(−2\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. (\\(−2\\), \\(4\\)) satisfies every condition: \\(y ≥ 2x\\) is true, \\(x + y &lt; 6\\) is true."
      },
      {
        "text": "(\\(0\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(6\\)). It lies exactly on a boundary whose inequality is strict (\\(&lt;\\) or \\(&gt;\\)), so it is not included.",
        "misconceptionId": "G9-INEQUALITY:d8-D"
      }
    ],
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d8-A",
        "description": "Chose (\\(4\\), \\(0\\))",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It satisfies one condition but not the other; it must satisfy both.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-SWAP:d8-B",
        "description": "Chose (\\(3\\), \\(0\\))",
        "rootCause": "Values Swapped (Order Confused) — It works only with \\(x\\) and \\(y\\) swapped; the first coordinate is \\(x\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d8-D",
        "description": "Chose (\\(0\\), \\(6\\))",
        "rootCause": "Inequality Direction Reversed — It lies exactly on a boundary whose inequality is strict (\\(&lt;\\) or \\(&gt;\\)), so it is not included.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "tier": "C",
    "question": "For which positive value of \\(k\\) does the graph of \\(y = x^{2} + kx + 9\\) just touch the \\(x\\)-axis?",
    "options": [
      {
        "text": "\\(k = \\frac{9}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(k = \\frac{9}{4}\\). It divides \\(9\\) by \\(4\\); one solution needs \\(k^{2} = 4 × 9\\).",
        "misconceptionId": "G9-WRONGOP:d9-A"
      },
      {
        "text": "\\(k = \\frac{9}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(k = \\frac{9}{2}\\). It halves \\(9\\); \\(k\\) is twice the square root of \\(9\\), not half of it.",
        "misconceptionId": "G9-QUADRATIC:d9-B"
      },
      {
        "text": "\\(k = 6\\)",
        "correct": true,
        "feedback": "Correct. One solution means a perfect square: \\((x + 3)^{2} = x^{2} + 6x + 9\\), so \\(k = 6\\)."
      },
      {
        "text": "\\(k = 36\\)",
        "correct": false,
        "feedback": "Chose \\(k = 36\\). That is \\(k^{2} = 4 × 9\\); take the square root to find \\(k\\).",
        "misconceptionId": "G9-SURD:d9-D"
      }
    ],
    "backward": "Completing the square, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d9-A",
        "description": "Chose \\(k = \\frac{9}{4}\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(9\\) by \\(4\\); one solution needs \\(k^{2} = 4 × 9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-QUADRATIC:d9-B",
        "description": "Chose \\(k = \\frac{9}{2}\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It halves \\(9\\); \\(k\\) is twice the square root of \\(9\\), not half of it.",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      },
      {
        "misconceptionId": "G9-SURD:d9-D",
        "description": "Chose \\(k = 36\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — That is \\(k^{2} = 4 × 9\\); take the square root to find \\(k\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "tier": "C",
    "question": "The average cost per leaflet of printing \\(n\\) thousand leaflets is C = \\(n^{2} − 12n + 53\\) (in paise). By completing the square, find the least average cost.",
    "options": [
      {
        "text": "\\(17\\) paise",
        "correct": true,
        "feedback": "Correct. Completing the square: \\(n^{2} − 12n + 53 = (n − 6)^{2} + 17\\). The square is never negative, so the least value is \\(17\\), when \\(n = 6\\)."
      },
      {
        "text": "\\(53\\) paise",
        "correct": false,
        "feedback": "Chose \\(53\\) paise. That is the value at \\(n = 0\\), which is not the lowest point.",
        "misconceptionId": "G9-TURNING:d10-B"
      },
      {
        "text": "\\(89\\) paise",
        "correct": false,
        "feedback": "Chose \\(89\\) paise. Completing the square adds and takes away \\(36\\); it is the taking away that is left outside the bracket.",
        "misconceptionId": "G9-QUADRATIC:d10-C"
      },
      {
        "text": "\\(36\\) paise",
        "correct": false,
        "feedback": "Chose \\(36\\) paise. That is the square of half the \\(n\\)-coefficient; it must be combined with the constant \\(53\\).",
        "misconceptionId": "G9-DEGREE:d10-D"
      }
    ],
    "backward": "Completing the square, from Chapter 6 (Ch6).",
    "forward": "In a later chapter the gradient of a curve is found, and at a turning point it is zero.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TURNING:d10-B",
        "description": "Chose \\(53\\) paise",
        "rootCause": "Turning Point Misidentified on a Graph — That is the value at \\(n = 0\\), which is not the lowest point.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-QUADRATIC:d10-C",
        "description": "Chose \\(89\\) paise",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — Completing the square adds and takes away \\(36\\); it is the taking away that is left outside the bracket.",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      },
      {
        "misconceptionId": "G9-DEGREE:d10-D",
        "description": "Chose \\(36\\) paise",
        "rootCause": "Coefficient, Term or Degree Misread — That is the square of half the \\(n\\)-coefficient; it must be combined with the constant \\(53\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "tier": "T",
    "question": "Page P has \\(3\\) followers and the number doubles every week. Page Q has \\(80\\) followers and gains \\(20\\) every week. After how many weeks does P first have more followers than Q?",
    "options": [
      {
        "text": "after \\(5\\) weeks",
        "correct": false,
        "feedback": "Chose after \\(5\\) weeks. That is when P first passes \\(80\\), Q's starting number; but Q keeps growing by \\(20\\) each step, so compare with Q at the same step.",
        "misconceptionId": "G9-COMPARE:d11-A"
      },
      {
        "text": "after \\(6\\) weeks",
        "correct": false,
        "feedback": "Chose after \\(6\\) weeks. At that step P is still behind or level; the next step is the first time P is ahead.",
        "misconceptionId": "G9-CONSTRAINT:d11-B"
      },
      {
        "text": "after \\(8\\) weeks",
        "correct": false,
        "feedback": "Chose after \\(8\\) weeks. P is already ahead one step earlier; count the start as step \\(0\\).",
        "misconceptionId": "G9-COUNT:d11-C"
      },
      {
        "text": "after \\(7\\) weeks",
        "correct": true,
        "feedback": "Correct. Step by step: after \\(6\\), P = \\(192\\) and Q = \\(200\\) (P not ahead); after \\(7\\), P = \\(384\\) and Q = \\(220\\), so P is first ahead after \\(7\\)."
      }
    ],
    "backward": "Squares, cubes and powers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:d11-A",
        "description": "Chose after \\(5\\) weeks",
        "rootCause": "Values Not Actually Compared — That is when P first passes \\(80\\), Q's starting number; but Q keeps growing by \\(20\\) each step, so compare with Q at the same step.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-CONSTRAINT:d11-B",
        "description": "Chose after \\(6\\) weeks",
        "rootCause": "Constraint Not Checked (Optimisation) — At that step P is still behind or level; the next step is the first time P is ahead.",
        "remediation": "Test the chosen plan against every condition (cost, limits, strict or not) before deciding it is the best."
      },
      {
        "misconceptionId": "G9-COUNT:d11-C",
        "description": "Chose after \\(8\\) weeks",
        "rootCause": "Counting Off-By-One — P is already ahead one step earlier; count the start as step \\(0\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "tier": "C",
    "question": "Move carefully along the line \\(y = −2\\) and note each place the drawn cubic \\(y = f(x)\\) crosses it. Which \\(x\\)-values solve \\(f(x) = −2\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 824\" width=\"320\" height=\"824\" role=\"img\" aria-label=\"A coordinate grid with x from −5 to 4 and y from −16 to 11; the curve y = f(x) is drawn for x from −19/4 to 13/4; a straight line labelled y = −2 passes through (0, −2) and (1, −2).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −5 to 4 and y from −16 to 11; the curve y = f(x) is drawn for x from −19/4 to 13/4; a straight line labelled y = −2 passes through (0, −2) and (1, −2).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"790\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"790\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"790\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"790\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"790\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"790\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"790\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"790\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"790\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"790\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"790\" x2=\"286\" y2=\"790\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"762\" x2=\"286\" y2=\"762\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"734\" x2=\"286\" y2=\"734\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"706\" x2=\"286\" y2=\"706\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"678\" x2=\"286\" y2=\"678\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"650\" x2=\"286\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"622\" x2=\"286\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"594\" x2=\"286\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"566\" x2=\"286\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"286\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"286\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"286\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"286\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"286\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"286\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"342\" x2=\"298\" y2=\"342\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,342 295,337 295,347\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"174\" y1=\"800\" x2=\"174\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"174,16 169,25 179,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"362\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"184\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"62\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"90\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"118\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"146\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"202\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"230\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"258\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"286\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"169\" y=\"794\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−16</text>\n<text class=\"yt\" x=\"169\" y=\"766\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−15</text>\n<text class=\"yt\" x=\"169\" y=\"738\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−14</text>\n<text class=\"yt\" x=\"169\" y=\"710\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−13</text>\n<text class=\"yt\" x=\"169\" y=\"682\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−12</text>\n<text class=\"yt\" x=\"169\" y=\"654\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−11</text>\n<text class=\"yt\" x=\"169\" y=\"626\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−10</text>\n<text class=\"yt\" x=\"169\" y=\"598\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"169\" y=\"570\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"169\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"169\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"169\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"169\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"169\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"169\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"169\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"169\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"169\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"169\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"169\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"169\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"169\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"169\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"169\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"169\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"169\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"169\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"origin\" x=\"169\" y=\"357\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"41.00,682.81 41.70,668.51 42.40,654.56 43.10,640.97 43.80,627.73 44.50,614.84 45.20,602.29 45.90,590.08 46.60,578.22 47.30,566.69 48.00,555.50 48.70,544.64 49.40,534.11 50.10,523.91 50.80,514.03 51.50,504.48 52.20,495.24 52.90,486.32 53.60,477.72 54.30,469.42 55.00,461.44 55.70,453.76 56.40,446.38 57.10,439.31 57.80,432.53 58.50,426.05 59.20,419.87 59.90,413.97 60.60,408.36 61.30,403.04 62.00,398.00 62.70,393.24 63.40,388.76 64.10,384.55 64.80,380.61 65.50,376.95 66.20,373.55 66.90,370.41 67.60,367.54 68.30,364.92 69.00,362.56 69.70,360.46 70.40,358.60 71.10,357.00 71.80,355.64 72.50,354.52 73.20,353.65 73.90,353.01 74.60,352.61 75.30,352.44 76.00,352.50 76.70,352.79 77.40,353.30 78.10,354.04 78.80,354.99 79.50,356.16 80.20,357.55 80.90,359.15 81.60,360.96 82.30,362.97 83.00,365.19 83.70,367.61 84.40,370.22 85.10,373.04 85.80,376.04 86.50,379.24 87.20,382.63 87.90,386.20 88.60,389.95 89.30,393.89 90.00,398.00 90.70,402.29 91.40,406.75 92.10,411.38 92.80,416.17 93.50,421.13 94.20,426.26 94.90,431.54 95.60,436.98 96.30,442.57 97.00,448.31 97.70,454.21 98.40,460.24 99.10,466.43 99.80,472.75 100.50,479.21 101.20,485.81 101.90,492.54 102.60,499.40 103.30,506.39 104.00,513.50 104.70,520.74 105.40,528.09 106.10,535.56 106.80,543.15 107.50,550.85 108.20,558.66 108.90,566.58 109.60,574.60 110.30,582.72 111.00,590.94 111.70,599.25 112.40,607.66 113.10,616.17 113.80,624.75 114.50,633.43 115.20,642.19 115.90,651.03 116.60,659.94 117.30,668.94 118.00,678.00 118.70,687.13 119.40,696.34 120.10,705.60 120.80,714.93 121.50,724.32 122.20,733.77 122.90,743.26 123.60,752.82 124.30,762.42 125.00,772.06 125.70,781.75 126.29,790.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<polyline class=\"curve\" points=\"247.48,790.00 247.50,789.29 248.20,766.21 248.90,742.71 249.60,718.80 250.30,694.45 251.00,669.69 251.70,644.49 252.40,618.86 253.10,592.80 253.80,566.30 254.50,539.37 255.20,511.99 255.90,484.16 256.60,455.89 257.30,427.17 258.00,398.00 258.70,368.37 259.40,338.29 260.10,307.74 260.80,276.73 261.50,245.26 262.20,213.32 262.90,180.90 263.60,148.02 264.30,114.65 265.00,80.81\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"34\" y1=\"398\" x2=\"286\" y2=\"398\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<text class=\"line-label\" x=\"254.8\" y=\"392\" text-anchor=\"end\" font-size=\"14\" font-weight=\"bold\" fill=\"#006eb8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">y = −2</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = −4\\), \\(x = −3\\) and \\(x = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = −4\\), \\(x = −3\\) and \\(x = 4\\). One crossing is misread by a grid square; follow each crossing straight down to the \\(x\\)-axis.",
        "misconceptionId": "G9-GRAPHREAD:d12-A"
      },
      {
        "text": "\\(x = −4\\), \\(x = −3\\) and \\(x = 3\\)",
        "correct": true,
        "feedback": "Correct. The solutions are where the line \\(y = −2\\) meets the curve: \\(x = −4\\), \\(x = −3\\) and \\(x = 3\\)."
      },
      {
        "text": "\\(x = −3\\) and \\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = −3\\) and \\(x = 3\\). Some meeting points are missing: the line \\(y = −2\\) crosses the curve \\(3\\) times.",
        "misconceptionId": "G9-WRONGOP:d12-C"
      },
      {
        "text": "\\(x = −2\\)",
        "correct": false,
        "feedback": "Chose \\(x = −2\\). It reads \\(−2\\) on the \\(x\\)-axis. The \\(−2\\) is a height: go across at \\(y = −2\\) to the curve, then down.",
        "misconceptionId": "G9-GRAPHREAD:d12-D"
      }
    ],
    "backward": "Function notation \\(f(x)\\), from Chapter 7 (Ch7).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHREAD:d12-A",
        "description": "Chose \\(x = −4\\), \\(x = −3\\) and \\(x = 4\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — One crossing is misread by a grid square; follow each crossing straight down to the \\(x\\)-axis.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-WRONGOP:d12-C",
        "description": "Chose \\(x = −3\\) and \\(x = 3\\)",
        "rootCause": "Wrong Operation Substituted — Some meeting points are missing: the line \\(y = −2\\) crosses the curve \\(3\\) times.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:d12-D",
        "description": "Chose \\(x = −2\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads \\(−2\\) on the \\(x\\)-axis.",
        "remediation": "The \\(−2\\) is a height: go across at \\(y = −2\\) to the curve, then down."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "tier": "T",
    "question": "The arch of a footbridge follows \\(y = a\\)·\\(x(12 − x)\\) (metres) over a \\(12\\) m span. It is \\(4\\) m high at \\(2\\) m from one end. Find its height at \\(1\\) m from that end.",
    "options": [
      {
        "text": "\\(2\\) m",
        "correct": false,
        "feedback": "Chose \\(2\\) m. It scales the height in proportion to the distance, \\(4 × 1 ÷ 2\\), as if the arch were a straight line. A curve does not grow in proportion: find a first.",
        "misconceptionId": "G9-PROPORTION:d13-A"
      },
      {
        "text": "\\(\\frac{11}{5}\\) m",
        "correct": true,
        "feedback": "Correct. At \\(x = 2\\): \\(4 = a × 2 × 10\\), so \\(a = \\frac{1}{5}\\). At \\(x = 1\\): \\(y = \\frac{1}{5} × 1 × 11 = \\frac{11}{5}\\) m."
      },
      {
        "text": "\\(\\frac{36}{5}\\) m",
        "correct": false,
        "feedback": "Chose \\(\\frac{36}{5}\\) m. That is the height at the middle of the span, \\(x = 6\\), not at \\(x = 1\\).",
        "misconceptionId": "G9-OTHER:d13-C"
      },
      {
        "text": "\\(1\\) m",
        "correct": false,
        "feedback": "Chose \\(1\\) m. It treats the arch as \\(y = a × x × x\\) from the end, so the height goes with the square of the distance: \\(4 × 1 × 1 ÷ (2 × 2) = 1\\). The arch is \\(y = a\\)·\\(x(12 − x)\\): find a first.",
        "misconceptionId": "G9-SIMULT:d13-D"
      }
    ],
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PROPORTION:d13-A",
        "description": "Chose \\(2\\) m",
        "rootCause": "Direct and Inverse Proportion Confused — It scales the height in proportion to the distance, \\(4 × 1 ÷ 2\\), as if the arch were a straight line.",
        "remediation": "A curve does not grow in proportion: find a first."
      },
      {
        "misconceptionId": "G9-OTHER:d13-C",
        "description": "Chose \\(\\frac{36}{5}\\) m",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the height at the middle of the span, \\(x = 6\\), not at \\(x = 1\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIMULT:d13-D",
        "description": "Chose \\(1\\) m",
        "rootCause": "Simultaneous Equations Substitution Error — It treats the arch as \\(y = a × x × x\\) from the end, so the height goes with the square of the distance: \\(4 × 1 × 1 ÷ (2 × 2) = 1\\).",
        "remediation": "The arch is \\(y = a\\)·\\(x(12 − x)\\): find a first."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "tier": "C",
    "question": "Framing \\(x\\) large paintings at ₹\\(600\\) and \\(y\\) small paintings at ₹\\(300\\) must cost less than ₹\\(3000\\). Which plan is possible?",
    "options": [
      {
        "text": "\\(4\\) large paintings and \\(1\\) small painting",
        "correct": true,
        "feedback": "Correct. The inequality is \\(600x + 300y &lt; 3000\\). The plan \\(4\\) and \\(1\\) costs \\(600 × 4 + 300 × 1 =\\) ₹\\(2700\\), which fits."
      },
      {
        "text": "\\(7\\) large paintings and \\(1\\) small painting",
        "correct": false,
        "feedback": "Chose \\(7\\) large paintings and \\(1\\) small painting. It fits only if the two prices are swapped; it really costs ₹\\(4500\\).",
        "misconceptionId": "G9-SWAP:d14-B"
      },
      {
        "text": "\\(8\\) large paintings and \\(5\\) small paintings",
        "correct": false,
        "feedback": "Chose \\(8\\) large paintings and \\(5\\) small paintings. It costs ₹\\(6300\\), which is more than ₹\\(3000\\).",
        "misconceptionId": "G9-CONSTRAINT:d14-C"
      },
      {
        "text": "\\(4\\) large paintings and \\(2\\) small paintings",
        "correct": false,
        "feedback": "Chose \\(4\\) large paintings and \\(2\\) small paintings. It costs exactly ₹\\(3000\\), but the cost must be less than ₹\\(3000\\).",
        "misconceptionId": "G9-CONSTRAINT:d14-D"
      }
    ],
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SWAP:d14-B",
        "description": "Chose \\(7\\) large paintings and \\(1\\) small painting",
        "rootCause": "Values Swapped (Order Confused) — It fits only if the two prices are swapped; it really costs ₹\\(4500\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-CONSTRAINT:d14-C",
        "description": "Chose \\(8\\) large paintings and \\(5\\) small paintings",
        "rootCause": "Constraint Not Checked (Optimisation) — It costs ₹\\(6300\\), which is more than ₹\\(3000\\).",
        "remediation": "Test the chosen plan against every condition (cost, limits, strict or not) before deciding it is the best."
      },
      {
        "misconceptionId": "G9-CONSTRAINT:d14-D",
        "description": "Chose \\(4\\) large paintings and \\(2\\) small paintings",
        "rootCause": "Constraint Not Checked (Optimisation) — It costs exactly ₹\\(3000\\), but the cost must be less than ₹\\(3000\\).",
        "remediation": "Test the chosen plan against every condition (cost, limits, strict or not) before deciding it is the best."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "tier": "H",
    "question": "The profile of a skate bowl is \\(y = x^{2} + 4x\\). Use its roots to find the lowest point.",
    "options": [
      {
        "text": "(\\(2\\), \\(12\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(12\\)). It halves the gap between the roots. The midpoint of \\(−4\\) and \\(0\\) is their sum halved, \\(−2\\).",
        "misconceptionId": "G9-TURNING:d15-A"
      },
      {
        "text": "(\\(−2\\), \\(12\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(12\\)). The \\(x\\)-term has the wrong sign when substituting: \\(4 × (−2) = −8\\).",
        "misconceptionId": "G9-SIGN:d15-B"
      },
      {
        "text": "(\\(−2\\), \\(−4\\))",
        "correct": true,
        "feedback": "Correct. The roots are \\(−4\\) and \\(0\\), so the turning point has \\(x = (−4 + 0) ÷ 2 = −2\\). Then \\(y = −4\\), so the point is (\\(−2\\), \\(−4\\))."
      },
      {
        "text": "(\\(−2\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(0\\)). The \\(x\\)-coordinate is right, but the turning point is on the curve, not on the \\(x\\)-axis: substitute \\(x = −2\\) to find \\(y\\).",
        "misconceptionId": "G9-TURNING:d15-D"
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TURNING:d15-A",
        "description": "Chose (\\(2\\), \\(12\\))",
        "rootCause": "Turning Point Misidentified on a Graph — It halves the gap between the roots.",
        "remediation": "The midpoint of \\(−4\\) and \\(0\\) is their sum halved, \\(−2\\)."
      },
      {
        "misconceptionId": "G9-SIGN:d15-B",
        "description": "Chose (\\(−2\\), \\(12\\))",
        "rootCause": "Sign Error (Negative Numbers) — The \\(x\\)-term has the wrong sign when substituting: \\(4 × (−2) = −8\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-TURNING:d15-D",
        "description": "Chose (\\(−2\\), \\(0\\))",
        "rootCause": "Turning Point Misidentified on a Graph — The \\(x\\)-coordinate is right, but the turning point is on the curve, not on the \\(x\\)-axis: substitute \\(x = −2\\) to find \\(y\\).",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "tier": "C",
    "question": "The mass m grams of a sample is measured each hour: \\(80\\), \\(40\\), \\(20\\), \\(10\\) at \\(t = 0\\), \\(1\\), \\(2\\), \\(3\\). Which rule for m fits?",
    "options": [
      {
        "text": "\\(m = 40\\)/t",
        "correct": false,
        "feedback": "Chose \\(m = 40\\)/t. This rule fits some values of the table but not all of them; check every column, and a different type of rule is needed.",
        "misconceptionId": "G9-EXPRULE:d16-A"
      },
      {
        "text": "\\(m = 40 × (\\frac{1}{2})^{t}\\)",
        "correct": false,
        "feedback": "Chose \\(m = 40 × (\\frac{1}{2})^{t}\\). Right factor, but the value at \\(t = 0\\) is \\(80\\), so the number in front is \\(80\\).",
        "misconceptionId": "G9-EXPRULE:d16-B"
      },
      {
        "text": "\\(m = 80 × 2^{t}\\)",
        "correct": false,
        "feedback": "Chose \\(m = 80 × 2^{t}\\). Right type of rule, wrong number: check the factor between columns.",
        "misconceptionId": "G9-EXPRULE:d16-C"
      },
      {
        "text": "\\(m = 80 × (\\frac{1}{2})^{t}\\)",
        "correct": true,
        "feedback": "Correct. Each step scales the value by \\(\\frac{1}{2}\\) and the starting value is \\(80\\), so the rule is \\(m = 80 × (\\frac{1}{2})^{t}\\)."
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-EXPRULE:d16-A",
        "description": "Chose \\(m = 40\\)/t",
        "rootCause": "Exponential Growth Rule Misapplied — This rule fits some values of the table but not all of them; check every column, and a different type of rule is needed.",
        "remediation": "Exponential growth multiplies by the same factor each step; the starting value is the number in front and the asymptote gives the constant added."
      },
      {
        "misconceptionId": "G9-EXPRULE:d16-B",
        "description": "Chose \\(m = 40 × (\\frac{1}{2})^{t}\\)",
        "rootCause": "Exponential Growth Rule Misapplied — Right factor, but the value at \\(t = 0\\) is \\(80\\), so the number in front is \\(80\\).",
        "remediation": "Exponential growth multiplies by the same factor each step; the starting value is the number in front and the asymptote gives the constant added."
      },
      {
        "misconceptionId": "G9-EXPRULE:d16-C",
        "description": "Chose \\(m = 80 × 2^{t}\\)",
        "rootCause": "Exponential Growth Rule Misapplied — Right type of rule, wrong number: check the factor between columns.",
        "remediation": "Exponential growth multiplies by the same factor each step; the starting value is the number in front and the asymptote gives the constant added."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "tier": "H",
    "question": "A parabola \\(y = a(x − h)^{2} + k\\) has its turning point at (\\(−3\\), \\(−6\\)) and passes through (\\(−6\\), \\(3\\)). Find a.",
    "options": [
      {
        "text": "\\(\\frac{1}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{9}\\). A turning point at \\(x = −3\\) gives the bracket \\((x + 3)\\), not \\((x − 3)\\).",
        "misconceptionId": "G9-TURNING:d17-A"
      },
      {
        "text": "\\(1\\)",
        "correct": true,
        "feedback": "Correct. \\(y = a(x + 3)^{2} − 6\\). At (\\(−6\\), \\(3\\)): \\(3 = a × 9 − 6\\), so \\(a = (3 − (−6)) ÷ 9 = 1\\)."
      },
      {
        "text": "\\(−\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{1}{3}\\). It divides \\(3 + (−6) = −3\\) by \\(9\\), giving \\(−\\frac{1}{3}\\); the \\((−6)\\) must be taken off, not added.",
        "misconceptionId": "G9-WRONGOP:d17-C"
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). It divides \\(3\\) by the square without taking off \\(k = −6\\) first.",
        "misconceptionId": "G9-INCOMPLETE:d17-D"
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TURNING:d17-A",
        "description": "Chose \\(\\frac{1}{9}\\)",
        "rootCause": "Turning Point Misidentified on a Graph — A turning point at \\(x = −3\\) gives the bracket \\((x + 3)\\), not \\((x − 3)\\).",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-WRONGOP:d17-C",
        "description": "Chose \\(−\\frac{1}{3}\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(3 + (−6) = −3\\) by \\(9\\), giving \\(−\\frac{1}{3}\\); the \\((−6)\\) must be taken off, not added.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d17-D",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(3\\) by the square without taking off \\(k = −6\\) first.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "tier": "H",
    "question": "How many points with whole-number coordinates lie in the triangular region \\(y ≥ 1\\), \\(y ≤ 2x\\), \\(x + y ≤ 9\\)?",
    "options": [
      {
        "text": "\\(27\\) points",
        "correct": true,
        "feedback": "Correct. Column by column: \\(x = 1\\): \\(2\\), \\(x = 2\\): \\(4\\), \\(x = 3\\): \\(6\\), \\(x = 4\\): \\(5\\), \\(x = 5\\): \\(4\\), \\(x = 6\\): \\(3\\), \\(x = 7\\): \\(2\\), \\(x = 8\\): \\(1\\); total \\(27\\) points."
      },
      {
        "text": "\\(48\\) points",
        "correct": false,
        "feedback": "Chose \\(48\\) points. It counts a rectangle, \\(8\\) columns × \\(6\\) rows = \\(48\\); the region is a triangle, so count each column separately.",
        "misconceptionId": "G9-AREA:d18-B"
      },
      {
        "text": "\\(37\\) points",
        "correct": false,
        "feedback": "Chose \\(37\\) points. It also counts the points on the \\(x\\)-axis \\((y = 0)\\), which \\(y ≥ 1\\) leaves out.",
        "misconceptionId": "G9-INEQUALITY:d18-C"
      },
      {
        "text": "\\(24\\) points",
        "correct": false,
        "feedback": "Chose \\(24\\) points. It leaves out the points on the line \\(y = 2x\\), but \\(≤\\) includes them.",
        "misconceptionId": "G9-SIMULT:d18-D"
      }
    ],
    "backward": "Drawing and reading straight-line graphs, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:d18-B",
        "description": "Chose \\(48\\) points",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — It counts a rectangle, \\(8\\) columns × \\(6\\) rows = \\(48\\); the region is a triangle, so count each column separately.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d18-C",
        "description": "Chose \\(37\\) points",
        "rootCause": "Inequality Direction Reversed — It also counts the points on the \\(x\\)-axis \\((y = 0)\\), which \\(y ≥ 1\\) leaves out.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-SIMULT:d18-D",
        "description": "Chose \\(24\\) points",
        "rootCause": "Simultaneous Equations Substitution Error — It leaves out the points on the line \\(y = 2x\\), but \\(≤\\) includes them.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "tier": "H",
    "question": "The curve \\(y = \\frac{a}{x} + b\\) passes through (\\(2\\), \\(15\\)) and (\\(6\\), \\(3\\)). Find a.",
    "options": [
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\). That is b; the question asks for a.",
        "misconceptionId": "G9-WRONGQ:d19-A"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). That is the difference of the two values, \\(15 − 3\\); it equals a(\\(\\frac{1}{2} − \\frac{1}{6}\\)), so divide by that.",
        "misconceptionId": "G9-OTHER:d19-B"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). It takes \\(a = 2 × 15\\) from one point, which only works if \\(b = 0\\). Subtract the two equations to remove b.",
        "misconceptionId": "G9-INCOMPLETE:d19-C"
      },
      {
        "text": "\\(36\\)",
        "correct": true,
        "feedback": "Correct. Subtract: \\(15 − 3 = a(\\frac{1}{2} − \\frac{1}{6})\\), so \\(12 = a × \\frac{1}{3}\\) and \\(a = 36\\)."
      }
    ],
    "backward": "Solving simultaneous linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d19-A",
        "description": "Chose \\(−3\\)",
        "rootCause": "Wrong Value Reported — That is b; the question asks for a.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-OTHER:d19-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the difference of the two values, \\(15 − 3\\); it equals a(\\(\\frac{1}{2} − \\frac{1}{6}\\)), so divide by that.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d19-C",
        "description": "Chose \\(30\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It takes \\(a = 2 × 15\\) from one point, which only works if \\(b = 0\\).",
        "remediation": "Subtract the two equations to remove b."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "tier": "H",
    "question": "The graph of \\(y = a(x − 3)^{2}\\)\\((x − 1)\\) touches the \\(x\\)-axis at \\(x = 3\\), crosses it at \\(x = 1\\) and crosses the \\(y\\)-axis at (\\(0\\), \\(18\\)). What is a?",
    "options": [
      {
        "text": "\\(a = 6\\)",
        "correct": false,
        "feedback": "Chose \\(a = 6\\). It uses \\((x − 3)\\) once; touching the \\(x\\)-axis means a repeated root, so the bracket is squared.",
        "misconceptionId": "G9-OTHER:d20-A"
      },
      {
        "text": "\\(a = 2\\)",
        "correct": false,
        "feedback": "Chose \\(a = 2\\). The sign is wrong: at \\(x = 0\\) the brackets give \\(−9\\), and \\(a = 18 ÷ −9\\).",
        "misconceptionId": "G9-SIGN:d20-B"
      },
      {
        "text": "\\(a = 18\\)",
        "correct": false,
        "feedback": "Chose \\(a = 18\\). It takes a as the value \\(18\\); substitute \\(x = 0\\) and divide by the brackets.",
        "misconceptionId": "G9-OTHER:d20-C"
      },
      {
        "text": "\\(a = −2\\)",
        "correct": true,
        "feedback": "Correct. At \\(x = 0\\): \\((x − 3)^{2}\\)\\((x − 1) = −9\\), so \\(a = 18 ÷ −9 = −2\\)."
      }
    ],
    "backward": "Factorising quadratic expressions, from Chapter 2 (Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d20-A",
        "description": "Chose \\(a = 6\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It uses \\((x − 3)\\) once; touching the \\(x\\)-axis means a repeated root, so the bracket is squared.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIGN:d20-B",
        "description": "Chose \\(a = 2\\)",
        "rootCause": "Sign Error (Negative Numbers) — The sign is wrong: at \\(x = 0\\) the brackets give \\(−9\\), and \\(a = 18 ÷ −9\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:d20-C",
        "description": "Chose \\(a = 18\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It takes a as the value \\(18\\); substitute \\(x = 0\\) and divide by the brackets.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "The cost per person of a trip is C = \\(\\frac{a}{n} + b\\) rupees for \\(n\\) people. It is ₹\\(700\\) for \\(2\\) people and ₹\\(300\\) for \\(6\\) people. Find a, the shared cost in rupees.",
    "options": [
      {
        "text": "₹\\(600\\)",
        "correct": false,
        "feedback": "Chose ₹\\(600\\). It divides \\(400\\) by \\(\\frac{1}{2} + \\frac{1}{6} = \\frac{2}{3}\\), giving \\(600\\); subtracting the equations gives \\(\\frac{1}{2} − \\frac{1}{6}\\).",
        "misconceptionId": "G9-WRONGOP:r1-A"
      },
      {
        "text": "₹\\(1400\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1400\\). It takes \\(a = 2 × 700\\) from one point, which only works if \\(b = 0\\). Subtract the two equations to remove b.",
        "misconceptionId": "G9-INCOMPLETE:r1-B"
      },
      {
        "text": "₹\\(1200\\)",
        "correct": true,
        "feedback": "Correct. Subtract: \\(700 − 300 = a(\\frac{1}{2} − \\frac{1}{6})\\), so \\(400 = a × \\frac{1}{3}\\) and \\(a = 1200\\)."
      },
      {
        "text": "₹\\(400\\)",
        "correct": false,
        "feedback": "Chose ₹\\(400\\). That is the difference of the two values, \\(700 − 300\\); it equals a(\\(\\frac{1}{2} − \\frac{1}{6}\\)), so divide by that.",
        "misconceptionId": "G9-OTHER:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a in \\(y = \\frac{a}{x} + b\\) from two points.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r1-A",
        "description": "Chose ₹\\(600\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(400\\) by \\(\\frac{1}{2} + \\frac{1}{6} = \\frac{2}{3}\\), giving \\(600\\); subtracting the equations gives \\(\\frac{1}{2} − \\frac{1}{6}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r1-B",
        "description": "Chose ₹\\(1400\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It takes \\(a = 2 × 700\\) from one point, which only works if \\(b = 0\\).",
        "remediation": "Subtract the two equations to remove b."
      },
      {
        "misconceptionId": "G9-OTHER:r1-D",
        "description": "Chose ₹\\(400\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the difference of the two values, \\(700 − 300\\); it equals a(\\(\\frac{1}{2} − \\frac{1}{6}\\)), so divide by that.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "A valley floor has the cross-section \\(y = x^{2} − 12x + 27\\) (in tens of metres, with \\(y = 0\\) at the rim). By factorising, find its lowest point.",
    "options": [
      {
        "text": "(\\(6\\), \\(−9\\))",
        "correct": true,
        "feedback": "Correct. The roots are \\(3\\) and \\(9\\), so the turning point has \\(x = (3 + 9) ÷ 2 = 6\\). Then \\(y = −9\\), so the point is (\\(6\\), \\(−9\\))."
      },
      {
        "text": "(\\(9\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(9\\), \\(0\\)). That is a root, where \\(y = 0\\); the turning point is halfway between the roots.",
        "misconceptionId": "G9-INTERCEPT:r2-B"
      },
      {
        "text": "(\\(6\\), \\(27\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(27\\)). The constant \\(27\\) is the \\(y\\)-intercept \\((x = 0)\\), not the \\(y\\)-value at the turning point.",
        "misconceptionId": "G9-INTERCEPT:r2-C"
      },
      {
        "text": "(\\(6\\), \\(135\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(135\\)). The \\(x\\)-term has the wrong sign when substituting: \\(−12 × 6 = −72\\).",
        "misconceptionId": "G9-SIGN:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the turning point from the roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:r2-B",
        "description": "Chose (\\(9\\), \\(0\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is a root, where \\(y = 0\\); the turning point is halfway between the roots.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-INTERCEPT:r2-C",
        "description": "Chose (\\(6\\), \\(27\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — The constant \\(27\\) is the \\(y\\)-intercept \\((x = 0)\\), not the \\(y\\)-value at the turning point.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-SIGN:r2-D",
        "description": "Chose (\\(6\\), \\(135\\))",
        "rootCause": "Sign Error (Negative Numbers) — The \\(x\\)-term has the wrong sign when substituting: \\(−12 × 6 = −72\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "Solve \\(x^{2} − 7x + 12 = 0\\) with the profit graph P = \\(−x^{2} + 2x\\) in the diagram: choose a straight line to add, then read where it meets the curve.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 236 484\" width=\"236\" height=\"484\" role=\"img\" aria-label=\"A profit curve drawn on a coordinate grid with x from −1 to 5 and P from −12 to 2; the curve P = −x² + 2x is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A profit curve drawn on a coordinate grid with x from −1 to 5 and P from −12 to 2; the curve P = −x² + 2x is drawn.</title>\n<text class=\"caption\" x=\"118.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">profit curve</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"202\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"202\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"202\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"202\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"202\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"202\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"202\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"202\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"202\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"202\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"202\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"202\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"202\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"202\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"202\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"114\" x2=\"214\" y2=\"114\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,114 211,109 211,119\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"460\" x2=\"62\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,40 57,49 67,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"134\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"72\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">P</text>\n<text class=\"xt\" x=\"34\" y=\"129\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"129\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"129\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"129\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"129\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"129\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−12</text>\n<text class=\"yt\" x=\"57\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−11</text>\n<text class=\"yt\" x=\"57\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−10</text>\n<text class=\"yt\" x=\"57\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"57\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"57\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"57\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"57\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"57\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"57\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"57\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"57\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"origin\" x=\"57\" y=\"129\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,198.00 34.70,195.22 35.40,192.47 36.10,189.76 36.80,187.08 37.50,184.44 38.20,181.83 38.90,179.26 39.60,176.72 40.30,174.22 41.00,171.75 41.70,169.32 42.40,166.92 43.10,164.56 43.80,162.23 44.50,159.94 45.20,157.68 45.90,155.46 46.60,153.27 47.30,151.12 48.00,149.00 48.70,146.92 49.40,144.87 50.10,142.86 50.80,140.88 51.50,138.94 52.20,137.03 52.90,135.16 53.60,133.32 54.30,131.52 55.00,129.75 55.70,128.02 56.40,126.32 57.10,124.66 57.80,123.03 58.50,121.44 59.20,119.88 59.90,118.36 60.60,116.87 61.30,115.42 62.00,114.00 62.70,112.62 63.40,111.27 64.10,109.96 64.80,108.68 65.50,107.44 66.20,106.23 66.90,105.06 67.60,103.92 68.30,102.82 69.00,101.75 69.70,100.72 70.40,99.72 71.10,98.76 71.80,97.83 72.50,96.94 73.20,96.08 73.90,95.26 74.60,94.47 75.30,93.72 76.00,93.00 76.70,92.32 77.40,91.67 78.10,91.06 78.80,90.48 79.50,89.94 80.20,89.43 80.90,88.96 81.60,88.52 82.30,88.12 83.00,87.75 83.70,87.42 84.40,87.12 85.10,86.86 85.80,86.63 86.50,86.44 87.20,86.28 87.90,86.16 88.60,86.07 89.30,86.02 90.00,86.00 90.70,86.02 91.40,86.07 92.10,86.16 92.80,86.28 93.50,86.44 94.20,86.63 94.90,86.86 95.60,87.12 96.30,87.42 97.00,87.75 97.70,88.12 98.40,88.52 99.10,88.96 99.80,89.43 100.50,89.94 101.20,90.48 101.90,91.06 102.60,91.67 103.30,92.32 104.00,93.00 104.70,93.72 105.40,94.47 106.10,95.26 106.80,96.08 107.50,96.94 108.20,97.83 108.90,98.76 109.60,99.72 110.30,100.72 111.00,101.75 111.70,102.82 112.40,103.92 113.10,105.06 113.80,106.23 114.50,107.44 115.20,108.68 115.90,109.96 116.60,111.27 117.30,112.62 118.00,114.00 118.70,115.42 119.40,116.87 120.10,118.36 120.80,119.88 121.50,121.44 122.20,123.03 122.90,124.66 123.60,126.32 124.30,128.02 125.00,129.75 125.70,131.52 126.40,133.32 127.10,135.16 127.80,137.03 128.50,138.94 129.20,140.88 129.90,142.86 130.60,144.87 131.30,146.92 132.00,149.00 132.70,151.12 133.40,153.27 134.10,155.46 134.80,157.68 135.50,159.94 136.20,162.23 136.90,164.56 137.60,166.92 138.30,169.32 139.00,171.75 139.70,174.22 140.40,176.72 141.10,179.26 141.80,181.83 142.50,184.44 143.20,187.08 143.90,189.76 144.60,192.47 145.30,195.22 146.00,198.00 146.70,200.82 147.40,203.67 148.10,206.56 148.80,209.48 149.50,212.44 150.20,215.43 150.90,218.46 151.60,221.52 152.30,224.62 153.00,227.75 153.70,230.92 154.40,234.12 155.10,237.36 155.80,240.63 156.50,243.94 157.20,247.28 157.90,250.66 158.60,254.07 159.30,257.52 160.00,261.00 160.70,264.52 161.40,268.07 162.10,271.66 162.80,275.28 163.50,278.94 164.20,282.63 164.90,286.36 165.60,290.12 166.30,293.92 167.00,297.75 167.70,301.62 168.40,305.52 169.10,309.46 169.80,313.43 170.50,317.44 171.20,321.48 171.90,325.56 172.60,329.67 173.30,333.82 174.00,338.00 174.70,342.22 175.40,346.47 176.10,350.76 176.80,355.08 177.50,359.44 178.20,363.83 178.90,368.26 179.60,372.72 180.30,377.22 181.00,381.75 181.70,386.32 182.40,390.92 183.10,395.56 183.80,400.23 184.50,404.94 185.20,409.68 185.90,414.46 186.60,419.27 187.30,424.12 188.00,429.00 188.70,433.92 189.40,438.87 190.10,443.86 190.80,448.88 190.96,450.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 3\\) and \\(x = 4\\)",
        "correct": true,
        "feedback": "Correct. Rearrange so that the curve is on one side: \\(−x^{2} + 2x = 12 − 5x\\). Draw P = \\(12 − 5x\\); it meets the curve at \\(x = 3\\) and \\(x = 4\\)."
      },
      {
        "text": "\\(x = 0\\) and \\(x = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 0\\) and \\(x = 2\\). Those are where the curve meets the axis, which solves \\(−x^{2} + 2x = 0\\). Draw the line P = \\(12 − 5x\\) and read where it meets the curve.",
        "misconceptionId": "G9-INTERCEPT:r3-B"
      },
      {
        "text": "\\(x = \\frac{12}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{12}{5}\\). That is where the added line P = \\(12 − 5x\\) crosses the \\(x\\)-axis; the solutions are where it meets the curve.",
        "misconceptionId": "G9-INTERCEPT:r3-C"
      },
      {
        "text": "\\(x = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\). That is the \\(x\\)-value of the curve's turning point; the solutions are where the drawn line crosses the curve.",
        "misconceptionId": "G9-TURNING:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the line to draw to solve an equation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:r3-B",
        "description": "Chose \\(x = 0\\) and \\(x = 2\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Those are where the curve meets the axis, which solves \\(−x^{2} + 2x = 0\\).",
        "remediation": "Draw the line P = \\(12 − 5x\\) and read where it meets the curve."
      },
      {
        "misconceptionId": "G9-INTERCEPT:r3-C",
        "description": "Chose \\(x = \\frac{12}{5}\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is where the added line P = \\(12 − 5x\\) crosses the \\(x\\)-axis; the solutions are where it meets the curve.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-TURNING:r3-D",
        "description": "Chose \\(x = 1\\)",
        "rootCause": "Turning Point Misidentified on a Graph — That is the \\(x\\)-value of the curve's turning point; the solutions are where the drawn line crosses the curve.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "For \\(x = 0\\), \\(1\\), \\(2\\), \\(3\\) a table gives \\(y = 2\\), \\(6\\), \\(18\\), \\(54\\). Which equation fits the table?",
    "options": [
      {
        "text": "\\(y = 4x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4x + 2\\). A straight-line rule fits the first two values but not the rest: here \\(y\\) is multiplied, not added to, at each step.",
        "misconceptionId": "G9-PARTIAL:r4-A"
      },
      {
        "text": "\\(y = 2 × 2^{x}\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2 × 2^{x}\\). Right type of rule, wrong number: check the factor between columns.",
        "misconceptionId": "G9-SIMULT:r4-B"
      },
      {
        "text": "\\(y = 2 × 3^{x}\\)",
        "correct": true,
        "feedback": "Correct. Each step scales the value by \\(3\\) and the starting value is \\(2\\), so the rule is \\(y = 2 × 3^{x}\\)."
      },
      {
        "text": "\\(y = 6 × 3^{x}\\)",
        "correct": false,
        "feedback": "Chose \\(y = 6 × 3^{x}\\). Right factor, but the value at \\(x = 0\\) is \\(2\\), so the number in front is \\(2\\).",
        "misconceptionId": "G9-SIMULT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the rule that fits a table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:r4-A",
        "description": "Chose \\(y = 4x + 2\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — A straight-line rule fits the first two values but not the rest: here \\(y\\) is multiplied, not added to, at each step.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-SIMULT:r4-B",
        "description": "Chose \\(y = 2 × 2^{x}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Right type of rule, wrong number: check the factor between columns.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:r4-D",
        "description": "Chose \\(y = 6 × 3^{x}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Right factor, but the value at \\(x = 0\\) is \\(2\\), so the number in front is \\(2\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "The curve \\(y = a(x − 1)^{2} + 4\\) has its turning point at (\\(1\\), \\(4\\)). Which value of a makes it pass through (\\(−2\\), \\(−5\\))?",
    "options": [
      {
        "text": "\\(−\\frac{5}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{5}{9}\\). It divides \\(−5\\) by the square without taking off \\(k = 4\\) first.",
        "misconceptionId": "G9-INCOMPLETE:r5-A"
      },
      {
        "text": "\\(−1\\)",
        "correct": true,
        "feedback": "Correct. \\(y = a(x − 1)^{2} + 4\\). At (\\(−2\\), \\(−5\\)): \\(−5 = a × 9 + 4\\), so \\(a = (−5 − 4) ÷ 9 = −1\\)."
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). It divides by \\(x − h = −3\\), but the bracket is squared: divide by \\(9\\).",
        "misconceptionId": "G9-QUADRATIC:r5-C"
      },
      {
        "text": "\\(−\\frac{1}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{1}{9}\\). It divides \\(−5 + 4 = −1\\) by \\(9\\), giving \\(−\\frac{1}{9}\\); the \\(4\\) must be taken off, not added.",
        "misconceptionId": "G9-WRONGOP:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a from the turning point and one other point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r5-A",
        "description": "Chose \\(−\\frac{5}{9}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(−5\\) by the square without taking off \\(k = 4\\) first.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-QUADRATIC:r5-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It divides by \\(x − h = −3\\), but the bracket is squared: divide by \\(9\\).",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      },
      {
        "misconceptionId": "G9-WRONGOP:r5-D",
        "description": "Chose \\(−\\frac{1}{9}\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(−5 + 4 = −1\\) by \\(9\\), giving \\(−\\frac{1}{9}\\); the \\(4\\) must be taken off, not added.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "A cubic has a repeated root at \\(x = −2\\), a single root at \\(x = 4\\), and passes through (\\(3\\), \\(−25\\)). Find a in \\(y = a(x + 2)^{2}\\)\\((x − 4)\\).",
    "options": [
      {
        "text": "\\(a = 1\\)",
        "correct": true,
        "feedback": "Correct. At \\(x = 3\\): \\((x + 2)^{2}\\)\\((x − 4) = −25\\), so \\(a = −25 ÷ −25 = 1\\)."
      },
      {
        "text": "\\(a = −1\\)",
        "correct": false,
        "feedback": "Chose \\(a = −1\\). The sign is wrong: at \\(x = 3\\) the brackets give \\(−25\\), and \\(a = −25 ÷ −25\\).",
        "misconceptionId": "G9-SIGN:r6-B"
      },
      {
        "text": "\\(a = −\\frac{25}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(a = −\\frac{25}{7}\\). It writes the brackets with the roots' own signs; a root at \\(x = −2\\) gives \\((x + 2)\\).",
        "misconceptionId": "G9-SIGN:r6-C"
      },
      {
        "text": "\\(a = −5\\)",
        "correct": false,
        "feedback": "Chose \\(a = −5\\). It squares the wrong bracket; the repeated root is \\(x = −2\\), so \\((x + 2)\\) is the one squared.",
        "misconceptionId": "G9-OTHER:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a for a cubic with a repeated root.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r6-B",
        "description": "Chose \\(a = −1\\)",
        "rootCause": "Sign Error (Negative Numbers) — The sign is wrong: at \\(x = 3\\) the brackets give \\(−25\\), and \\(a = −25 ÷ −25\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:r6-C",
        "description": "Chose \\(a = −\\frac{25}{7}\\)",
        "rootCause": "Sign Error (Negative Numbers) — It writes the brackets with the roots' own signs; a root at \\(x = −2\\) gives \\((x + 2)\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:r6-D",
        "description": "Chose \\(a = −5\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It squares the wrong bracket; the repeated root is \\(x = −2\\), so \\((x + 2)\\) is the one squared.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "Count the points (\\(x\\), \\(y\\)), both whole numbers, in the region where \\(y ≥ 1\\), \\(y &lt; 3x\\) and \\(x + y ≤ 12\\).",
    "options": [
      {
        "text": "\\(18\\) points",
        "correct": false,
        "feedback": "Chose \\(18\\) points. It counts only the points on the edges of the region; the points inside count too, so go column by column.",
        "misconceptionId": "G9-INCOMPLETE:r7-A"
      },
      {
        "text": "\\(54\\) points",
        "correct": false,
        "feedback": "Chose \\(54\\) points. It counts the points on the line \\(y = 3x\\), but \\(&lt;\\) leaves them out.",
        "misconceptionId": "G9-SIMULT:r7-B"
      },
      {
        "text": "\\(63\\) points",
        "correct": false,
        "feedback": "Chose \\(63\\) points. It also counts the points on the \\(x\\)-axis \\((y = 0)\\), which \\(y ≥ 1\\) leaves out.",
        "misconceptionId": "G9-INEQUALITY:r7-C"
      },
      {
        "text": "\\(51\\) points",
        "correct": true,
        "feedback": "Correct. Column by column: \\(x = 1\\): \\(2\\), \\(x = 2\\): \\(5\\), \\(x = 3\\): \\(8\\), \\(x = 4\\): \\(8\\), \\(x = 5\\): \\(7\\), \\(x = 6\\): \\(6\\), \\(x = 7\\): \\(5\\), \\(x = 8\\): \\(4\\), \\(x = 9\\): \\(3\\), \\(x = 10\\): \\(2\\), \\(x = 11\\): \\(1\\); total \\(51\\) points."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting whole-number points in a triangular region.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r7-A",
        "description": "Chose \\(18\\) points",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It counts only the points on the edges of the region; the points inside count too, so go column by column.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIMULT:r7-B",
        "description": "Chose \\(54\\) points",
        "rootCause": "Simultaneous Equations Substitution Error — It counts the points on the line \\(y = 3x\\), but \\(&lt;\\) leaves them out.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-INEQUALITY:r7-C",
        "description": "Chose \\(63\\) points",
        "rootCause": "Inequality Direction Reversed — It also counts the points on the \\(x\\)-axis \\((y = 0)\\), which \\(y ≥ 1\\) leaves out.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "A fountain's water follows \\(y = a\\)·\\(x(8 − x)\\), leaving the ground at \\(x = 0\\) and landing \\(8\\) m away (\\(x\\) and \\(y\\) in metres). At \\(2\\) m from the start the water is \\(4\\) m high. How high is it \\(1\\) m from the start?",
    "options": [
      {
        "text": "\\(\\frac{7}{3}\\) m",
        "correct": true,
        "feedback": "Correct. At \\(x = 2\\): \\(4 = a × 2 × 6\\), so \\(a = \\frac{1}{3}\\). At \\(x = 1\\): \\(y = \\frac{1}{3} × 1 × 7 = \\frac{7}{3}\\) m."
      },
      {
        "text": "\\(1\\) m",
        "correct": false,
        "feedback": "Chose \\(1\\) m. It treats the arch as \\(y = a × x × x\\) from the end, so the height goes with the square of the distance: \\(4 × 1 × 1 ÷ (2 × 2) = 1\\). The arch is \\(y = a\\)·\\(x(8 − x)\\): find a first.",
        "misconceptionId": "G9-SIMULT:r8-B"
      },
      {
        "text": "\\(\\frac{16}{3}\\) m",
        "correct": false,
        "feedback": "Chose \\(\\frac{16}{3}\\) m. That is the height at the middle of the span, \\(x = 4\\), not at \\(x = 1\\).",
        "misconceptionId": "G9-OTHER:r8-C"
      },
      {
        "text": "\\(\\frac{14}{3}\\) m",
        "correct": false,
        "feedback": "Chose \\(\\frac{14}{3}\\) m. It scales the height by the distance to the far end, \\(4 × 7 ÷ 6 = \\frac{14}{3}\\), as if one straight side ran from that end. The height depends on both distances, \\(x\\) and \\(8 − x\\).",
        "misconceptionId": "G9-OTHER:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the height of an arch \\(y = a\\)·\\(x(w − x)\\) from one known height.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r8-B",
        "description": "Chose \\(1\\) m",
        "rootCause": "Simultaneous Equations Substitution Error — It treats the arch as \\(y = a × x × x\\) from the end, so the height goes with the square of the distance: \\(4 × 1 × 1 ÷ (2 × 2) = 1\\).",
        "remediation": "The arch is \\(y = a\\)·\\(x(8 − x)\\): find a first."
      },
      {
        "misconceptionId": "G9-OTHER:r8-C",
        "description": "Chose \\(\\frac{16}{3}\\) m",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the height at the middle of the span, \\(x = 4\\), not at \\(x = 1\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:r8-D",
        "description": "Chose \\(\\frac{14}{3}\\) m",
        "rootCause": "Not Yet Grouped (Grade 9) — It scales the height by the distance to the far end, \\(4 × 7 ÷ 6 = \\frac{14}{3}\\), as if one straight side ran from that end.",
        "remediation": "The height depends on both distances, \\(x\\) and \\(8 − x\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "Points on the broken edge of a region are given in a table: \\(x = −2\\): \\(y = −2\\); \\(x = −1\\): \\(y = 0\\). The region contains (\\(−1\\), \\(4\\)). Which inequality describes it?",
    "options": [
      {
        "text": "\\(y = 2x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x + 2\\). That is the boundary line only; the region needs an inequality.",
        "misconceptionId": "G9-INEQUALITY:r9-A"
      },
      {
        "text": "\\(y &gt; 2x − 1\\)",
        "correct": false,
        "feedback": "Chose \\(y &gt; 2x − 1\\). It uses where the line crosses the \\(x\\)-axis as c; c is where it crosses the \\(y\\)-axis.",
        "misconceptionId": "G9-INTERCEPT:r9-B"
      },
      {
        "text": "\\(y &lt; 2x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y &lt; 2x + 2\\). The right line, but the given point is on the other side: substitute it to check.",
        "misconceptionId": "G9-REARRANGE:r9-C"
      },
      {
        "text": "\\(y &gt; 2x + 2\\)",
        "correct": true,
        "feedback": "Correct. Gradient = rise ÷ run = \\(2\\), and the line crosses the \\(y\\)-axis at \\(2\\): \\(y = 2x + 2\\). At \\(x = −1\\) the line gives \\(0\\), and the point has \\(y = 4\\), so it is above: \\(y &gt; 2x + 2\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing the inequality for a region from two points.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:r9-A",
        "description": "Chose \\(y = 2x + 2\\)",
        "rootCause": "Inequality Direction Reversed — That is the boundary line only; the region needs an inequality.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INTERCEPT:r9-B",
        "description": "Chose \\(y &gt; 2x − 1\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — It uses where the line crosses the \\(x\\)-axis as c; c is where it crosses the \\(y\\)-axis.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-REARRANGE:r9-C",
        "description": "Chose \\(y &lt; 2x + 2\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — The right line, but the given point is on the other side: substitute it to check.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "Colony P starts with \\(1\\) yeast cell and triples every hour. Colony Q starts with \\(100\\) cells and gains \\(60\\) cells every hour. After how many hours does P first have more cells than Q?",
    "options": [
      {
        "text": "after \\(5\\) hours",
        "correct": false,
        "feedback": "Chose after \\(5\\) hours. At that step P is still behind or level; the next step is the first time P is ahead.",
        "misconceptionId": "G9-TIME:r10-A"
      },
      {
        "text": "after \\(7\\) hours",
        "correct": false,
        "feedback": "Chose after \\(7\\) hours. P is already ahead one step earlier; count the start as step \\(0\\).",
        "misconceptionId": "G9-COUNT:r10-B"
      },
      {
        "text": "after \\(6\\) hours",
        "correct": true,
        "feedback": "Correct. Step by step: after \\(5\\), P = \\(243\\) and Q = \\(400\\) (P not ahead); after \\(6\\), P = \\(729\\) and Q = \\(460\\), so P is first ahead after \\(6\\)."
      },
      {
        "text": "after \\(10\\) hours",
        "correct": false,
        "feedback": "Chose after \\(10\\) hours. It multiplies by \\(2\\) each step instead of \\(3\\).",
        "misconceptionId": "G9-WRONGOP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing repeated growth with steady growth step by step.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:r10-A",
        "description": "Chose after \\(5\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — At that step P is still behind or level; the next step is the first time P is ahead.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-COUNT:r10-B",
        "description": "Chose after \\(7\\) hours",
        "rootCause": "Counting Off-By-One — P is already ahead one step earlier; count the start as step \\(0\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-WRONGOP:r10-D",
        "description": "Chose after \\(10\\) hours",
        "rootCause": "Wrong Operation Substituted — It multiplies by \\(2\\) each step instead of \\(3\\).",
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
  title: "Graphs of Curves — Speed & Strategy",
  subtitle: "Grade 9 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 25-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every graphs of curves cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 25 minutes for them. Some are quick one-step questions that should take well under a minute; others are longer problems that can take two or three minutes, so plan your time. Three of the timed questions are traps: they look routine but hide a common pitfall, so read each one carefully before you answer. The last four diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. Some questions show a coordinate grid: one square is one unit on both axes. In region questions the UNWANTED side of each line is shaded, so the region you want is left clear; a solid line means the line itself is included (≤ or ≥), a broken line means it is not (&lt; or &gt;). If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
