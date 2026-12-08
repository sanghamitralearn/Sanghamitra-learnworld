// Graphs of Curves — Grade 9, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch09-graphs-of-curves-level-2.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch9GraphsOfCurvesL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-9-graphs-of-curves";
const CHAPTER_NAME = "Graphs of Curves";
const LEVEL = 2;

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
    "question": "Complete the table of values for \\(y = x^{2} + 2x + 8\\): what goes under \\(x = −5\\)?",
    "options": [
      {
        "text": "\\(23\\)",
        "correct": true,
        "feedback": "Correct. Square first: \\((−5)^{2} = 25\\). Then \\(25 − 10 + 8 = 23\\)."
      },
      {
        "text": "\\(−12\\)",
        "correct": false,
        "feedback": "Chose \\(−12\\). It works out the square as \\(2 × (−5)\\); squaring means \\((−5) × (−5) = 25\\).",
        "misconceptionId": "G9-ARITH:w1-B"
      },
      {
        "text": "\\(−27\\)",
        "correct": false,
        "feedback": "Chose \\(−27\\). It takes \\((−5)^{2}\\) as \\(−25\\). A negative number squared is positive: \\((−5)^{2} = 25\\).",
        "misconceptionId": "G9-SIGN:w1-C"
      },
      {
        "text": "\\(43\\)",
        "correct": false,
        "feedback": "Chose \\(43\\). The \\(x\\)-term has the wrong sign: \\(2 × (−5) = −10\\).",
        "misconceptionId": "G9-SIGN:w1-D"
      }
    ],
    "retryHint": "Square the \\(x\\)-value first (a negative squared is positive), then multiply, then add every term.",
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-ARITH:w1-B",
        "description": "Chose \\(−12\\)",
        "rootCause": "Computation Error — It works out the square as \\(2 × (−5)\\); squaring means \\((−5) × (−5) = 25\\).",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G9-SIGN:w1-C",
        "description": "Chose \\(−27\\)",
        "rootCause": "Sign Error (Negative Numbers) — It takes \\((−5)^{2}\\) as \\(−25\\).",
        "remediation": "A negative number squared is positive: \\((−5)^{2} = 25\\)."
      },
      {
        "misconceptionId": "G9-SIGN:w1-D",
        "description": "Chose \\(43\\)",
        "rootCause": "Sign Error (Negative Numbers) — The \\(x\\)-term has the wrong sign: \\(2 × (−5) = −10\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "Which \\(x\\)-values make \\((x + 3)(x + 5) = 0\\)? These are where the graph of \\(y = (x + 3)(x + 5)\\) crosses the \\(x\\)-axis.",
    "options": [
      {
        "text": "\\(x = −5\\) and \\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = −5\\) and \\(x = 3\\). One root has the wrong sign; set each bracket equal to \\(0\\) and solve.",
        "misconceptionId": "G9-SIGN:w2-A"
      },
      {
        "text": "\\(x = −5\\) and \\(x = −3\\)",
        "correct": true,
        "feedback": "Correct. Each bracket can be \\(0\\): \\(x + 3 = 0\\) gives \\(−3\\), and \\(x + 5 = 0\\) gives \\(−5\\). So \\(x = −5\\) and \\(x = −3\\)."
      },
      {
        "text": "\\(x = −5\\) and \\(x = 15\\)",
        "correct": false,
        "feedback": "Chose \\(x = −5\\) and \\(x = 15\\). One value is the \\(y\\)-intercept (put \\(x = 0\\)). The roots come from setting each bracket to \\(0\\).",
        "misconceptionId": "G9-INTERCEPT:w2-C"
      },
      {
        "text": "\\(x = 3\\) and \\(x = 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\) and \\(x = 5\\). Each bracket is \\(0\\) when \\(x\\) is the number that cancels it: \\(x + 5 = 0\\) gives \\(x = −5\\), not \\(5\\).",
        "misconceptionId": "G9-CANCEL:w2-D"
      }
    ],
    "retryHint": "Set each bracket equal to \\(0\\) and solve.",
    "backward": "Solving quadratic equations by factorising, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w2-A",
        "description": "Chose \\(x = −5\\) and \\(x = 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — One root has the wrong sign; set each bracket equal to \\(0\\) and solve.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INTERCEPT:w2-C",
        "description": "Chose \\(x = −5\\) and \\(x = 15\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — One value is the \\(y\\)-intercept (put \\(x = 0\\)).",
        "remediation": "The roots come from setting each bracket to \\(0\\)."
      },
      {
        "misconceptionId": "G9-CANCEL:w2-D",
        "description": "Chose \\(x = 3\\) and \\(x = 5\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Each bracket is \\(0\\) when \\(x\\) is the number that cancels it: \\(x + 5 = 0\\) gives \\(x = −5\\), not \\(5\\).",
        "remediation": "Factorise top and bottom fully, then cancel only whole factors that appear on both."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "Write down the equation of the horizontal asymptote of \\(y = 2^{x} + 1\\).",
    "options": [
      {
        "text": "\\(y = −1\\)",
        "correct": false,
        "feedback": "Chose \\(y = −1\\). The sign is wrong: the curve is moved by \\(1\\), so it approaches \\(y = 1\\).",
        "misconceptionId": "G9-SIGN:w3-A"
      },
      {
        "text": "\\(y = 0\\)",
        "correct": false,
        "feedback": "Chose \\(y = 0\\). Without the \\(1\\) the curve would approach \\(y = 0\\); adding \\(1\\) moves the whole curve, and its asymptote, by \\(1\\).",
        "misconceptionId": "G9-INCOMPLETE:w3-B"
      },
      {
        "text": "\\(y = 1\\)",
        "correct": true,
        "feedback": "Correct. The varying part gets closer and closer to \\(0\\), so the graph approaches \\(y = 1\\)."
      },
      {
        "text": "\\(y = 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2\\). That is the starting value, at the beginning; the asymptote is the value it approaches later.",
        "misconceptionId": "G9-EXPRULE:w3-D"
      }
    ],
    "retryHint": "Ask what value \\(y\\) gets closer to as the changing part shrinks to \\(0\\).",
    "backward": "Drawing and reading straight-line graphs, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w3-A",
        "description": "Chose \\(y = −1\\)",
        "rootCause": "Sign Error (Negative Numbers) — The sign is wrong: the curve is moved by \\(1\\), so it approaches \\(y = 1\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w3-B",
        "description": "Chose \\(y = 0\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Without the \\(1\\) the curve would approach \\(y = 0\\); adding \\(1\\) moves the whole curve, and its asymptote, by \\(1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-EXPRULE:w3-D",
        "description": "Chose \\(y = 2\\)",
        "rootCause": "Exponential Growth Rule Misapplied — That is the starting value, at the beginning; the asymptote is the value it approaches later.",
        "remediation": "Exponential growth multiplies by the same factor each step; the starting value is the number in front and the asymptote gives the constant added."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "Which of the four points is in the region \\(2x + y ≥ 4\\)?",
    "options": [
      {
        "text": "(\\(6\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. Substitute (\\(6\\), \\(0\\)): \\(12 ≥ 4\\) is true, so (\\(6\\), \\(0\\)) satisfies the inequality."
      },
      {
        "text": "(\\(0\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−2\\)). At (\\(0\\), \\(−2\\)): \\(2x + y = −2\\), and \\(−2 ≥ 4\\) is false. It is on the other side of the line.",
        "misconceptionId": "G9-INEQUALITY:w4-B"
      },
      {
        "text": "(\\(−2\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(7\\)). It works only if \\(x\\) and \\(y\\) are swapped; the first coordinate is \\(x\\). At (\\(−2\\), \\(7\\)): \\(2x + y = 3\\), and \\(3 ≥ 4\\) is false.",
        "misconceptionId": "G9-SWAP:w4-C"
      },
      {
        "text": "(\\(0\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(0\\)). At (\\(0\\), \\(0\\)): \\(2x + y = 0\\), and \\(0 ≥ 4\\) is false. The origin is not always in the region; test each point.",
        "misconceptionId": "G9-INEQUALITY:w4-D"
      }
    ],
    "retryHint": "Substitute the point and check whether the statement is true.",
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:w4-B",
        "description": "Chose (\\(0\\), \\(−2\\))",
        "rootCause": "Inequality Direction Reversed — At (\\(0\\), \\(−2\\)): \\(2x + y = −2\\), and \\(−2 ≥ 4\\) is false.",
        "remediation": "It is on the other side of the line."
      },
      {
        "misconceptionId": "G9-SWAP:w4-C",
        "description": "Chose (\\(−2\\), \\(7\\))",
        "rootCause": "Values Swapped (Order Confused) — It works only if \\(x\\) and \\(y\\) are swapped; the first coordinate is \\(x\\).",
        "remediation": "At (\\(−2\\), \\(7\\)): \\(2x + y = 3\\), and \\(3 ≥ 4\\) is false."
      },
      {
        "misconceptionId": "G9-INEQUALITY:w4-D",
        "description": "Chose (\\(0\\), \\(0\\))",
        "rootCause": "Inequality Direction Reversed — At (\\(0\\), \\(0\\)): \\(2x + y = 0\\), and \\(0 ≥ 4\\) is false.",
        "remediation": "The origin is not always in the region; test each point."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "Read the drawn parabola at \\(x = 3\\): what is the \\(y\\)-value?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 460\" width=\"320\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −4 to 5 and y from −12 to 2; the curve of the quadratic is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −4 to 5 and y from −12 to 2; the curve of the quadratic is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"286\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"286\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"90\" x2=\"298\" y2=\"90\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,90 295,85 295,95\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"146\" y1=\"436\" x2=\"146\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"146,16 141,25 151,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"110\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"156\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"62\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"90\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"118\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"174\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"202\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"230\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"258\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"286\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"141\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−12</text>\n<text class=\"yt\" x=\"141\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−11</text>\n<text class=\"yt\" x=\"141\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−10</text>\n<text class=\"yt\" x=\"141\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"141\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"141\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"141\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"141\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"141\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"141\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"141\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"141\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"141\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"141\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"origin\" x=\"141\" y=\"105\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"45.04,426.00 45.20,424.88 45.90,419.86 46.60,414.87 47.30,409.92 48.00,405.00 48.70,400.12 49.40,395.27 50.10,390.46 50.80,385.68 51.50,380.94 52.20,376.23 52.90,371.56 53.60,366.92 54.30,362.32 55.00,357.75 55.70,353.22 56.40,348.72 57.10,344.26 57.80,339.83 58.50,335.44 59.20,331.08 59.90,326.76 60.60,322.47 61.30,318.22 62.00,314.00 62.70,309.82 63.40,305.67 64.10,301.56 64.80,297.48 65.50,293.44 66.20,289.43 66.90,285.46 67.60,281.52 68.30,277.62 69.00,273.75 69.70,269.92 70.40,266.12 71.10,262.36 71.80,258.63 72.50,254.94 73.20,251.28 73.90,247.66 74.60,244.07 75.30,240.52 76.00,237.00 76.70,233.52 77.40,230.07 78.10,226.66 78.80,223.28 79.50,219.94 80.20,216.63 80.90,213.36 81.60,210.12 82.30,206.92 83.00,203.75 83.70,200.62 84.40,197.52 85.10,194.46 85.80,191.43 86.50,188.44 87.20,185.48 87.90,182.56 88.60,179.67 89.30,176.82 90.00,174.00 90.70,171.22 91.40,168.47 92.10,165.76 92.80,163.08 93.50,160.44 94.20,157.83 94.90,155.26 95.60,152.72 96.30,150.22 97.00,147.75 97.70,145.32 98.40,142.92 99.10,140.56 99.80,138.23 100.50,135.94 101.20,133.68 101.90,131.46 102.60,129.27 103.30,127.12 104.00,125.00 104.70,122.92 105.40,120.87 106.10,118.86 106.80,116.88 107.50,114.94 108.20,113.03 108.90,111.16 109.60,109.32 110.30,107.52 111.00,105.75 111.70,104.02 112.40,102.32 113.10,100.66 113.80,99.03 114.50,97.44 115.20,95.88 115.90,94.36 116.60,92.87 117.30,91.42 118.00,90.00 118.70,88.62 119.40,87.27 120.10,85.96 120.80,84.68 121.50,83.44 122.20,82.23 122.90,81.06 123.60,79.92 124.30,78.82 125.00,77.75 125.70,76.72 126.40,75.72 127.10,74.76 127.80,73.83 128.50,72.94 129.20,72.08 129.90,71.26 130.60,70.47 131.30,69.72 132.00,69.00 132.70,68.32 133.40,67.67 134.10,67.06 134.80,66.48 135.50,65.94 136.20,65.43 136.90,64.96 137.60,64.52 138.30,64.12 139.00,63.75 139.70,63.42 140.40,63.12 141.10,62.86 141.80,62.63 142.50,62.44 143.20,62.28 143.90,62.16 144.60,62.07 145.30,62.02 146.00,62.00 146.70,62.02 147.40,62.07 148.10,62.16 148.80,62.28 149.50,62.44 150.20,62.63 150.90,62.86 151.60,63.12 152.30,63.42 153.00,63.75 153.70,64.12 154.40,64.52 155.10,64.96 155.80,65.43 156.50,65.94 157.20,66.48 157.90,67.06 158.60,67.67 159.30,68.32 160.00,69.00 160.70,69.72 161.40,70.47 162.10,71.26 162.80,72.08 163.50,72.94 164.20,73.83 164.90,74.76 165.60,75.72 166.30,76.72 167.00,77.75 167.70,78.82 168.40,79.92 169.10,81.06 169.80,82.23 170.50,83.44 171.20,84.68 171.90,85.96 172.60,87.27 173.30,88.62 174.00,90.00 174.70,91.42 175.40,92.87 176.10,94.36 176.80,95.88 177.50,97.44 178.20,99.03 178.90,100.66 179.60,102.32 180.30,104.02 181.00,105.75 181.70,107.52 182.40,109.32 183.10,111.16 183.80,113.03 184.50,114.94 185.20,116.88 185.90,118.86 186.60,120.87 187.30,122.92 188.00,125.00 188.70,127.12 189.40,129.27 190.10,131.46 190.80,133.68 191.50,135.94 192.20,138.23 192.90,140.56 193.60,142.92 194.30,145.32 195.00,147.75 195.70,150.22 196.40,152.72 197.10,155.26 197.80,157.83 198.50,160.44 199.20,163.08 199.90,165.76 200.60,168.47 201.30,171.22 202.00,174.00 202.70,176.82 203.40,179.67 204.10,182.56 204.80,185.48 205.50,188.44 206.20,191.43 206.90,194.46 207.60,197.52 208.30,200.62 209.00,203.75 209.70,206.92 210.40,210.12 211.10,213.36 211.80,216.63 212.50,219.94 213.20,223.28 213.90,226.66 214.60,230.07 215.30,233.52 216.00,237.00 216.70,240.52 217.40,244.07 218.10,247.66 218.80,251.28 219.50,254.94 220.20,258.63 220.90,262.36 221.60,266.12 222.30,269.92 223.00,273.75 223.70,277.62 224.40,281.52 225.10,285.46 225.80,289.43 226.50,293.44 227.20,297.48 227.90,301.56 228.60,305.67 229.30,309.82 230.00,314.00 230.70,318.22 231.40,322.47 232.10,326.76 232.80,331.08 233.50,335.44 234.20,339.83 234.90,344.26 235.60,348.72 236.30,353.22 237.00,357.75 237.70,362.32 238.40,366.92 239.10,371.56 239.80,376.23 240.50,380.94 241.20,385.68 241.90,390.46 242.60,395.27 243.30,400.12 244.00,405.00 244.70,409.92 245.40,414.87 246.10,419.86 246.80,424.88 246.96,426.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). That is the given value read back off the other axis. Go up (or down) from the given value to the curve, then across to read the answer.",
        "misconceptionId": "G9-GRAPHREAD:w5-A"
      },
      {
        "text": "\\(−8\\)",
        "correct": true,
        "feedback": "Correct. Up (or down) from \\(x = 3\\) to the curve, then across to the axis: the value is \\(−8\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). The curve is below the \\(x\\)-axis there, so the value is negative.",
        "misconceptionId": "G9-SIGN:w5-C"
      },
      {
        "text": "\\(−7\\)",
        "correct": false,
        "feedback": "Chose \\(−7\\). It reads one grid line away from the curve; follow the grid line exactly to the axis.",
        "misconceptionId": "G9-GRAPHREAD:w5-D"
      }
    ],
    "retryHint": "Go up or down from the given value to the curve, then across to the other axis.",
    "backward": "Reading the output of a function for a given input, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHREAD:w5-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — That is the given value read back off the other axis.",
        "remediation": "Go up (or down) from the given value to the curve, then across to read the answer."
      },
      {
        "misconceptionId": "G9-SIGN:w5-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Sign Error (Negative Numbers) — The curve is below the \\(x\\)-axis there, so the value is negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w5-D",
        "description": "Chose \\(−7\\)",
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
    "question": "Which point makes \\(x ≥ 1\\) and \\(y &lt; 4\\) both true?",
    "options": [
      {
        "text": "(\\(9\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. (\\(9\\), \\(0\\)) satisfies every condition: \\(x ≥ 1\\) is true, \\(y &lt; 4\\) is true."
      },
      {
        "text": "(\\(5\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(4\\)). It lies exactly on a boundary whose inequality is strict (\\(&lt;\\) or \\(&gt;\\)), so it is not included.",
        "misconceptionId": "G9-INEQUALITY:w6-B"
      },
      {
        "text": "(\\(1\\), \\(9\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(9\\)). It works only with \\(x\\) and \\(y\\) swapped; the first coordinate is \\(x\\).",
        "misconceptionId": "G9-SWAP:w6-C"
      },
      {
        "text": "(\\(2\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(7\\)). It satisfies one condition but not the other; it must satisfy both.",
        "misconceptionId": "G9-PARTIAL:w6-D"
      }
    ],
    "retryHint": "Test the point against both conditions; it must pass both.",
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:w6-B",
        "description": "Chose (\\(5\\), \\(4\\))",
        "rootCause": "Inequality Direction Reversed — It lies exactly on a boundary whose inequality is strict (\\(&lt;\\) or \\(&gt;\\)), so it is not included.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-SWAP:w6-C",
        "description": "Chose (\\(1\\), \\(9\\))",
        "rootCause": "Values Swapped (Order Confused) — It works only with \\(x\\) and \\(y\\) swapped; the first coordinate is \\(x\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-PARTIAL:w6-D",
        "description": "Chose (\\(2\\), \\(7\\))",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It satisfies one condition but not the other; it must satisfy both.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "Which description fits the graph of \\(y = 2x^{2} − 2x + 7\\)?",
    "options": [
      {
        "text": "opens downwards, crosses the \\(y\\)-axis below \\(0\\)",
        "correct": false,
        "feedback": "Chose opens downwards, crosses the \\(y\\)-axis below \\(0\\). Both features are wrong: the \\(x^{2}\\) term is positive, and at \\(x = 0\\) the value is \\(7\\).",
        "misconceptionId": "G9-INTERCEPT:w7-A"
      },
      {
        "text": "opens upwards, crosses the \\(y\\)-axis above \\(0\\)",
        "correct": true,
        "feedback": "Correct. The \\(x^{2}\\) term is positive, and at \\(x = 0\\) \\(y = 7\\), so the graph opens upwards, crosses the \\(y\\)-axis above \\(0\\)."
      },
      {
        "text": "opens downwards, crosses the \\(y\\)-axis above \\(0\\)",
        "correct": false,
        "feedback": "Chose opens downwards, crosses the \\(y\\)-axis above \\(0\\). The direction is wrong: a positive \\(x^{2}\\) term makes the graph open upwards.",
        "misconceptionId": "G9-INTERCEPT:w7-C"
      },
      {
        "text": "opens upwards, crosses the \\(y\\)-axis below \\(0\\)",
        "correct": false,
        "feedback": "Chose opens upwards, crosses the \\(y\\)-axis below \\(0\\). The \\(y\\)-intercept is wrong: put \\(x = 0\\), which leaves the constant \\(7\\).",
        "misconceptionId": "G9-INTERCEPT:w7-D"
      }
    ],
    "retryHint": "The sign of the highest power gives the direction; the value at \\(x = 0\\) gives the \\(y\\)-intercept.",
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:w7-A",
        "description": "Chose opens downwards, crosses the \\(y\\)-axis below \\(0\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Both features are wrong: the \\(x^{2}\\) term is positive, and at \\(x = 0\\) the value is \\(7\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-INTERCEPT:w7-C",
        "description": "Chose opens downwards, crosses the \\(y\\)-axis above \\(0\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — The direction is wrong: a positive \\(x^{2}\\) term makes the graph open upwards.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-INTERCEPT:w7-D",
        "description": "Chose opens upwards, crosses the \\(y\\)-axis below \\(0\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — The \\(y\\)-intercept is wrong: put \\(x = 0\\), which leaves the constant \\(7\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "A vertical boundary line is drawn and the side that is not wanted is shaded. Write the inequality satisfied by the clear side.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 292\" width=\"348\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from −5 to 5 and y from −4 to 4; a broken straight line passes through (1, 0) and (1, 1); the side of that line away from (0, 0) is shaded.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −5 to 5 and y from −4 to 4; a broken straight line passes through (1, 0) and (1, 1); the side of that line away from (0, 0) is shaded.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shade\" points=\"202,258 314,258 314,34 202,34\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"146\" x2=\"326\" y2=\"146\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,146 323,141 323,151\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"174\" y1=\"268\" x2=\"174\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"174,16 169,25 179,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"166\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"184\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"62\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"90\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"118\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"146\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"202\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"230\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"258\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"286\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"314\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"169\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"169\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"169\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"169\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"169\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"169\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"169\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"169\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"origin\" x=\"169\" y=\"161\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"202\" y1=\"258\" x2=\"202\" y2=\"34\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(y &lt; 1\\)",
        "correct": false,
        "feedback": "Chose \\(y &lt; 1\\). A vertical line has equation \\(x = 1\\), so the inequality is about \\(x\\).",
        "misconceptionId": "G9-INEQUALITY:w8-A"
      },
      {
        "text": "\\(x &lt; −1\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; −1\\). The line is at \\(x = 1\\); read its position with its sign.",
        "misconceptionId": "G9-SIGN:w8-B"
      },
      {
        "text": "\\(x &gt; 1\\)",
        "correct": false,
        "feedback": "Chose \\(x &gt; 1\\). That describes the shaded side. The shaded part is what is NOT wanted.",
        "misconceptionId": "G9-RATIO:w8-C"
      },
      {
        "text": "\\(x &lt; 1\\)",
        "correct": true,
        "feedback": "Correct. The boundary is the broken line \\(x = 1\\), so the sign is strict. The clear region is left of it: \\(x &lt; 1\\)."
      }
    ],
    "retryHint": "Read the line, its style, and which side is left clear.",
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:w8-A",
        "description": "Chose \\(y &lt; 1\\)",
        "rootCause": "Inequality Direction Reversed — A vertical line has equation \\(x = 1\\), so the inequality is about \\(x\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-SIGN:w8-B",
        "description": "Chose \\(x &lt; −1\\)",
        "rootCause": "Sign Error (Negative Numbers) — The line is at \\(x = 1\\); read its position with its sign.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-RATIO:w8-C",
        "description": "Chose \\(x &gt; 1\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — That describes the shaded side.",
        "remediation": "The shaded part is what is NOT wanted."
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
    "question": "By factorising, find the three \\(x\\)-values where \\(y = x^{3} + 3x^{2} − 10x\\) meets the \\(x\\)-axis.",
    "options": [
      {
        "text": "\\(x = −5\\), \\(x = 0\\) and \\(x = 2\\)",
        "correct": true,
        "feedback": "Correct. Take out \\(x\\): \\(x^{3} + 3x^{2} − 10x = x(x + 5)(x − 2)\\). Each factor can be \\(0\\), so \\(x = −5\\), \\(x = 0\\) and \\(x = 2\\)."
      },
      {
        "text": "\\(x = −5\\) and \\(x = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = −5\\) and \\(x = 2\\). The factor \\(x\\) gives a root too: \\(x = 0\\).",
        "misconceptionId": "G9-INTERCEPT:d1-B"
      },
      {
        "text": "\\(x = −2\\), \\(x = 0\\) and \\(x = 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = −2\\), \\(x = 0\\) and \\(x = 5\\). Each root has the opposite sign of the number in its bracket: \\((x − 2) = 0\\) gives \\(x = 2\\), not \\(−2\\).",
        "misconceptionId": "G9-SIGN:d1-C"
      },
      {
        "text": "\\(x = −5\\), \\(x = −2\\) and \\(x = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x = −5\\), \\(x = −2\\) and \\(x = 0\\). One root has the wrong sign; set each bracket equal to \\(0\\) in turn.",
        "misconceptionId": "G9-SIGN:d1-D"
      }
    ],
    "backward": "Factorising quadratic expressions, from Chapter 2 (Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:d1-B",
        "description": "Chose \\(x = −5\\) and \\(x = 2\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — The factor \\(x\\) gives a root too: \\(x = 0\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-SIGN:d1-C",
        "description": "Chose \\(x = −2\\), \\(x = 0\\) and \\(x = 5\\)",
        "rootCause": "Sign Error (Negative Numbers) — Each root has the opposite sign of the number in its bracket: \\((x − 2) = 0\\) gives \\(x = 2\\), not \\(−2\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:d1-D",
        "description": "Chose \\(x = −5\\), \\(x = −2\\) and \\(x = 0\\)",
        "rootCause": "Sign Error (Negative Numbers) — One root has the wrong sign; set each bracket equal to \\(0\\) in turn.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "The roots of a quadratic are \\(−3\\) and \\(9\\). Find the equation of the line of symmetry of its graph.",
    "options": [
      {
        "text": "\\(y = 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3\\). The line of symmetry of an upright parabola is vertical, so its equation is \\(x\\) = …, not \\(y\\) = ….",
        "misconceptionId": "G9-TURNING:d2-A"
      },
      {
        "text": "\\(x = 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = 6\\). It halves the gap between the two \\(x\\)-values. The line is halfway between them: add them and halve.",
        "misconceptionId": "G9-TURNING:d2-B"
      },
      {
        "text": "\\(x = 3\\)",
        "correct": true,
        "feedback": "Correct. The line of symmetry is halfway between \\(x = −3\\) and \\(x = 9\\): \\((−3 + 9) ÷ 2 = 3\\), so \\(x = 3\\)."
      },
      {
        "text": "\\(x = −3\\)",
        "correct": false,
        "feedback": "Chose \\(x = −3\\). That is one of the two \\(x\\)-values; the line of symmetry is halfway between them.",
        "misconceptionId": "G9-TURNING:d2-D"
      }
    ],
    "backward": "Solving quadratic equations by factorising, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TURNING:d2-A",
        "description": "Chose \\(y = 3\\)",
        "rootCause": "Turning Point Misidentified on a Graph — The line of symmetry of an upright parabola is vertical, so its equation is \\(x\\) = …, not \\(y\\) = ….",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-TURNING:d2-B",
        "description": "Chose \\(x = 6\\)",
        "rootCause": "Turning Point Misidentified on a Graph — It halves the gap between the two \\(x\\)-values.",
        "remediation": "The line is halfway between them: add them and halve."
      },
      {
        "misconceptionId": "G9-TURNING:d2-D",
        "description": "Chose \\(x = −3\\)",
        "rootCause": "Turning Point Misidentified on a Graph — That is one of the two \\(x\\)-values; the line of symmetry is halfway between them.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "Write the inequality for each edge of the unshaded triangle (a broken edge is not included), then check each point. Which point satisfies all three?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 404\" width=\"404\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −1 to 11 and y from −1 to 11; a solid straight line passes through (0, 1) and (1, 1); a broken straight line passes through (0, 1) and (1, 2); a solid straight line passes through (0, 7) and (1, 6); the side of each line away from (3, 2) is shaded, leaving that region clear.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −1 to 11 and y from −1 to 11; a solid straight line passes through (0, 1) and (1, 1); a broken straight line passes through (0, 1) and (1, 2); a solid straight line passes through (0, 7) and (1, 6); the side of each line away from (3, 2) is shaded, leaving that region clear.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shade\" points=\"34,370 370,370 370,314 34,314\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<polygon class=\"shade\" points=\"342,34 34,34 34,342\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<polygon class=\"shade\" points=\"286,370 370,370 370,34 34,34 34,118\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"342\" x2=\"382\" y2=\"342\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,342 379,337 379,347\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"380\" x2=\"62\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,16 57,25 67,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"362\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"72\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"230\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"258\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"286\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"314\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"342\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"370\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"57\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"57\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"57\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"57\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"origin\" x=\"57\" y=\"357\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"34\" y1=\"342\" x2=\"342\" y2=\"34\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<line class=\"line\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"370\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "(\\(1\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(2\\)). It lies exactly on a boundary whose inequality is strict (\\(&lt;\\) or \\(&gt;\\)), so it is not included.",
        "misconceptionId": "G9-INEQUALITY:d3-A"
      },
      {
        "text": "(\\(4\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. (\\(4\\), \\(2\\)) makes every inequality true: \\(y ≥ 1\\), \\(−x + y &lt; 1\\), \\(x + y ≤ 7\\)."
      },
      {
        "text": "(\\(−2\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(3\\)). It fails \\(−x + y &lt; 1\\); a point must satisfy every inequality.",
        "misconceptionId": "G9-INEQUALITY:d3-C"
      },
      {
        "text": "(\\(1\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(3\\)). It works only with \\(x\\) and \\(y\\) swapped; the first coordinate is \\(x\\). As written it fails \\(−x + y &lt; 1\\).",
        "misconceptionId": "G9-SWAP:d3-D"
      }
    ],
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d3-A",
        "description": "Chose (\\(1\\), \\(2\\))",
        "rootCause": "Inequality Direction Reversed — It lies exactly on a boundary whose inequality is strict (\\(&lt;\\) or \\(&gt;\\)), so it is not included.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d3-C",
        "description": "Chose (\\(−2\\), \\(3\\))",
        "rootCause": "Inequality Direction Reversed — It fails \\(−x + y &lt; 1\\); a point must satisfy every inequality.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-SWAP:d3-D",
        "description": "Chose (\\(1\\), \\(3\\))",
        "rootCause": "Values Swapped (Order Confused) — It works only with \\(x\\) and \\(y\\) swapped; the first coordinate is \\(x\\).",
        "remediation": "As written it fails \\(−x + y &lt; 1\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "A class trip fund has ₹\\(800\\). After keeping ₹\\(100\\) back, the class can spend at most what is left on \\(x\\) museum tickets at ₹\\(50\\) each and \\(y\\) bus seats at ₹\\(25\\) each. Write the inequality.",
    "options": [
      {
        "text": "\\(50x + 25y ≤ 700\\)",
        "correct": true,
        "feedback": "Correct. First the amount left: \\(800 − 100 = 700\\). Translate each phrase: \\(50x + 25y ≤ 700\\)."
      },
      {
        "text": "\\(50x + 25y &lt; 700\\)",
        "correct": false,
        "feedback": "Chose \\(50x + 25y &lt; 700\\). The sign is wrong: \"at most\" and \"at least\" include the limit (\\(≤\\), \\(≥\\)); \"more than\" and \"less than\" do not (\\(&gt;\\), \\(&lt;\\)).",
        "misconceptionId": "G9-INEQUALITY:d4-B"
      },
      {
        "text": "\\(25x + 50y ≤ 700\\)",
        "correct": false,
        "feedback": "Chose \\(25x + 50y ≤ 700\\). The numbers are attached to the wrong letters; match each number to its own quantity.",
        "misconceptionId": "G9-INEQUALITY:d4-C"
      },
      {
        "text": "\\(50x + 25y ≥ 700\\)",
        "correct": false,
        "feedback": "Chose \\(50x + 25y ≥ 700\\). The inequality points the wrong way: check which side must be the bigger one.",
        "misconceptionId": "G9-INEQUALITY:d4-D"
      }
    ],
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d4-B",
        "description": "Chose \\(50x + 25y &lt; 700\\)",
        "rootCause": "Inequality Direction Reversed — The sign is wrong: \"at most\" and \"at least\" include the limit (\\(≤\\), \\(≥\\)); \"more than\" and \"less than\" do not (\\(&gt;\\), \\(&lt;\\)).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d4-C",
        "description": "Chose \\(25x + 50y ≤ 700\\)",
        "rootCause": "Inequality Direction Reversed — The numbers are attached to the wrong letters; match each number to its own quantity.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d4-D",
        "description": "Chose \\(50x + 25y ≥ 700\\)",
        "rootCause": "Inequality Direction Reversed — The inequality points the wrong way: check which side must be the bigger one.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "A table of values gives \\(x\\): \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\); \\(y\\): \\(48\\), \\(24\\), \\(16\\), \\(12\\), \\(8\\). Which equation fits the table?",
    "options": [
      {
        "text": "\\(y = \\frac{48}{x}\\)",
        "correct": true,
        "feedback": "Correct. \\(x × y = 48\\) in every column, so \\(y = \\frac{48}{x}\\)."
      },
      {
        "text": "\\(y = 96 × (\\frac{1}{2})^{x}\\)",
        "correct": false,
        "feedback": "Chose \\(y = 96 × (\\frac{1}{2})^{x}\\). This rule fits some values of the table but not all of them; check every column, and a different type of rule is needed.",
        "misconceptionId": "G9-SIMULT:d5-B"
      },
      {
        "text": "\\(y = \\frac{96}{x}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{96}{x}\\). Right type of rule, but \\(x × y = 48\\), so \\(k = 48\\).",
        "misconceptionId": "G9-SIMULT:d5-C"
      },
      {
        "text": "\\(y = −24x + 72\\)",
        "correct": false,
        "feedback": "Chose \\(y = −24x + 72\\). A straight line fits the first two values but not the rest; here \\(x × y\\) stays the same.",
        "misconceptionId": "G9-PARTIAL:d5-D"
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d5-B",
        "description": "Chose \\(y = 96 × (\\frac{1}{2})^{x}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — This rule fits some values of the table but not all of them; check every column, and a different type of rule is needed.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d5-C",
        "description": "Chose \\(y = \\frac{96}{x}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Right type of rule, but \\(x × y = 48\\), so \\(k = 48\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-PARTIAL:d5-D",
        "description": "Chose \\(y = −24x + 72\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — A straight line fits the first two values but not the rest; here \\(x × y\\) stays the same.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "Only the curve \\(y = x^{2} − 2x − 8\\) is drawn. Solve \\(x^{2} − 2x − 10 = −10\\) with it, after rearranging the equation to \\(x^{2} − 2x − 8 = a\\) number.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 572\" width=\"292\" height=\"572\" role=\"img\" aria-label=\"A coordinate grid with x from −3 to 5 and y from −10 to 8; the curve y = x² − 2x − 8 is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −3 to 5 and y from −10 to 8; the curve y = x² − 2x − 8 is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"258\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"258\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"258\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"258\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"258\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"258\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"270\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,258 267,253 267,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"118\" y1=\"548\" x2=\"118\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"118,16 113,25 123,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"128\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"113\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−10</text>\n<text class=\"yt\" x=\"113\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"113\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"113\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"113\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"113\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"113\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"113\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"113\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"113\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"113\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"113\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"113\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"113\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"113\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"113\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"113\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"113\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"113\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,62.00 34.70,67.58 35.40,73.13 36.10,78.64 36.80,84.12 37.50,89.56 38.20,94.97 38.90,100.34 39.60,105.68 40.30,110.98 41.00,116.25 41.70,121.48 42.40,126.68 43.10,131.84 43.80,136.97 44.50,142.06 45.20,147.12 45.90,152.14 46.60,157.13 47.30,162.08 48.00,167.00 48.70,171.88 49.40,176.73 50.10,181.54 50.80,186.32 51.50,191.06 52.20,195.77 52.90,200.44 53.60,205.08 54.30,209.68 55.00,214.25 55.70,218.78 56.40,223.28 57.10,227.74 57.80,232.17 58.50,236.56 59.20,240.92 59.90,245.24 60.60,249.53 61.30,253.78 62.00,258.00 62.70,262.18 63.40,266.33 64.10,270.44 64.80,274.52 65.50,278.56 66.20,282.57 66.90,286.54 67.60,290.48 68.30,294.38 69.00,298.25 69.70,302.08 70.40,305.88 71.10,309.64 71.80,313.37 72.50,317.06 73.20,320.72 73.90,324.34 74.60,327.93 75.30,331.48 76.00,335.00 76.70,338.48 77.40,341.93 78.10,345.34 78.80,348.72 79.50,352.06 80.20,355.37 80.90,358.64 81.60,361.88 82.30,365.08 83.00,368.25 83.70,371.38 84.40,374.48 85.10,377.54 85.80,380.57 86.50,383.56 87.20,386.52 87.90,389.44 88.60,392.33 89.30,395.18 90.00,398.00 90.70,400.78 91.40,403.53 92.10,406.24 92.80,408.92 93.50,411.56 94.20,414.17 94.90,416.74 95.60,419.28 96.30,421.78 97.00,424.25 97.70,426.68 98.40,429.08 99.10,431.44 99.80,433.77 100.50,436.06 101.20,438.32 101.90,440.54 102.60,442.73 103.30,444.88 104.00,447.00 104.70,449.08 105.40,451.13 106.10,453.14 106.80,455.12 107.50,457.06 108.20,458.97 108.90,460.84 109.60,462.68 110.30,464.48 111.00,466.25 111.70,467.98 112.40,469.68 113.10,471.34 113.80,472.97 114.50,474.56 115.20,476.12 115.90,477.64 116.60,479.13 117.30,480.58 118.00,482.00 118.70,483.38 119.40,484.73 120.10,486.04 120.80,487.32 121.50,488.56 122.20,489.77 122.90,490.94 123.60,492.08 124.30,493.18 125.00,494.25 125.70,495.28 126.40,496.28 127.10,497.24 127.80,498.17 128.50,499.06 129.20,499.92 129.90,500.74 130.60,501.53 131.30,502.28 132.00,503.00 132.70,503.68 133.40,504.33 134.10,504.94 134.80,505.52 135.50,506.06 136.20,506.57 136.90,507.04 137.60,507.48 138.30,507.88 139.00,508.25 139.70,508.58 140.40,508.88 141.10,509.14 141.80,509.37 142.50,509.56 143.20,509.72 143.90,509.84 144.60,509.93 145.30,509.98 146.00,510.00 146.70,509.98 147.40,509.93 148.10,509.84 148.80,509.72 149.50,509.56 150.20,509.37 150.90,509.14 151.60,508.88 152.30,508.58 153.00,508.25 153.70,507.88 154.40,507.48 155.10,507.04 155.80,506.57 156.50,506.06 157.20,505.52 157.90,504.94 158.60,504.33 159.30,503.68 160.00,503.00 160.70,502.28 161.40,501.53 162.10,500.74 162.80,499.92 163.50,499.06 164.20,498.17 164.90,497.24 165.60,496.28 166.30,495.28 167.00,494.25 167.70,493.18 168.40,492.08 169.10,490.94 169.80,489.77 170.50,488.56 171.20,487.32 171.90,486.04 172.60,484.73 173.30,483.38 174.00,482.00 174.70,480.58 175.40,479.13 176.10,477.64 176.80,476.12 177.50,474.56 178.20,472.97 178.90,471.34 179.60,469.68 180.30,467.98 181.00,466.25 181.70,464.48 182.40,462.68 183.10,460.84 183.80,458.97 184.50,457.06 185.20,455.12 185.90,453.14 186.60,451.13 187.30,449.08 188.00,447.00 188.70,444.88 189.40,442.73 190.10,440.54 190.80,438.32 191.50,436.06 192.20,433.77 192.90,431.44 193.60,429.08 194.30,426.68 195.00,424.25 195.70,421.78 196.40,419.28 197.10,416.74 197.80,414.17 198.50,411.56 199.20,408.92 199.90,406.24 200.60,403.53 201.30,400.78 202.00,398.00 202.70,395.18 203.40,392.33 204.10,389.44 204.80,386.52 205.50,383.56 206.20,380.57 206.90,377.54 207.60,374.48 208.30,371.38 209.00,368.25 209.70,365.08 210.40,361.88 211.10,358.64 211.80,355.37 212.50,352.06 213.20,348.72 213.90,345.34 214.60,341.93 215.30,338.48 216.00,335.00 216.70,331.48 217.40,327.93 218.10,324.34 218.80,320.72 219.50,317.06 220.20,313.37 220.90,309.64 221.60,305.88 222.30,302.08 223.00,298.25 223.70,294.38 224.40,290.48 225.10,286.54 225.80,282.57 226.50,278.56 227.20,274.52 227.90,270.44 228.60,266.33 229.30,262.18 230.00,258.00 230.70,253.78 231.40,249.53 232.10,245.24 232.80,240.92 233.50,236.56 234.20,232.17 234.90,227.74 235.60,223.28 236.30,218.78 237.00,214.25 237.70,209.68 238.40,205.08 239.10,200.44 239.80,195.77 240.50,191.06 241.20,186.32 241.90,181.54 242.60,176.73 243.30,171.88 244.00,167.00 244.70,162.08 245.40,157.13 246.10,152.14 246.80,147.12 247.50,142.06 248.20,136.97 248.90,131.84 249.60,126.68 250.30,121.48 251.00,116.25 251.70,110.98 252.40,105.68 253.10,100.34 253.80,94.97 254.50,89.56 255.20,84.12 255.90,78.64 256.60,73.13 257.30,67.58 258.00,62.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\). That is the \\(x\\)-value of the turning point, where the curve is lowest or highest, not where it meets the line \\(y = −8\\).",
        "misconceptionId": "G9-TURNING:d6-A"
      },
      {
        "text": "\\(x = −2\\) and \\(x = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = −2\\) and \\(x = 4\\). Those are where the curve meets the \\(x\\)-axis, where \\(y = 0\\); here the curve must meet the line \\(y = −8\\).",
        "misconceptionId": "G9-INTERCEPT:d6-B"
      },
      {
        "text": "\\(x = 0\\) and \\(x = 2\\)",
        "correct": true,
        "feedback": "Correct. Rearrange: \\(x^{2} − 2x − 10 = −10\\) becomes \\(x^{2} − 2x − 8 = −8\\). The solutions are where the line \\(y = −8\\) meets the curve: \\(x = 0\\) and \\(x = 2\\)."
      },
      {
        "text": "\\(x = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2\\). Some meeting points are missing: the line \\(y = −8\\) crosses the curve \\(2\\) times.",
        "misconceptionId": "G9-WRONGOP:d6-D"
      }
    ],
    "backward": "Reading the output of a function for a given input, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TURNING:d6-A",
        "description": "Chose \\(x = 1\\)",
        "rootCause": "Turning Point Misidentified on a Graph — That is the \\(x\\)-value of the turning point, where the curve is lowest or highest, not where it meets the line \\(y = −8\\).",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-INTERCEPT:d6-B",
        "description": "Chose \\(x = −2\\) and \\(x = 4\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Those are where the curve meets the \\(x\\)-axis, where \\(y = 0\\); here the curve must meet the line \\(y = −8\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-WRONGOP:d6-D",
        "description": "Chose \\(x = 2\\)",
        "rootCause": "Wrong Operation Substituted — Some meeting points are missing: the line \\(y = −8\\) crosses the curve \\(2\\) times.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "A pond weed covers \\(5\\) m² and the area triples every month. After how many whole months does it first cover more than \\(440\\) m²?",
    "options": [
      {
        "text": "\\(4\\) months",
        "correct": false,
        "feedback": "Chose \\(4\\) months. After \\(4\\) months the amount is \\(405\\), not yet more than \\(440\\); one more step is needed.",
        "misconceptionId": "G9-CONSTRAINT:d7-A"
      },
      {
        "text": "\\(7\\) months",
        "correct": false,
        "feedback": "Chose \\(7\\) months. It uses the factor \\(2\\) for each step instead of \\(3\\).",
        "misconceptionId": "G9-WRONGOP:d7-B"
      },
      {
        "text": "\\(6\\) months",
        "correct": false,
        "feedback": "Chose \\(6\\) months. It counts the starting amount as step \\(1\\). The start is step \\(0\\); after \\(1\\) step the amount is \\(15\\).",
        "misconceptionId": "G9-COUNT:d7-C"
      },
      {
        "text": "\\(5\\) months",
        "correct": true,
        "feedback": "Correct. Multiply by \\(3\\) each step: \\(5\\), \\(15\\), \\(45\\), \\(135\\), \\(405\\), \\(1215\\). The first value over \\(440\\) comes after \\(5\\) months."
      }
    ],
    "backward": "Squares, cubes and powers, from earlier years.",
    "forward": "In a later chapter the steepness of a curve is read as a rate of change, such as a speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-CONSTRAINT:d7-A",
        "description": "Chose \\(4\\) months",
        "rootCause": "Constraint Not Checked (Optimisation) — After \\(4\\) months the amount is \\(405\\), not yet more than \\(440\\); one more step is needed.",
        "remediation": "Test the chosen plan against every condition (cost, limits, strict or not) before deciding it is the best."
      },
      {
        "misconceptionId": "G9-WRONGOP:d7-B",
        "description": "Chose \\(7\\) months",
        "rootCause": "Wrong Operation Substituted — It uses the factor \\(2\\) for each step instead of \\(3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-COUNT:d7-C",
        "description": "Chose \\(6\\) months",
        "rootCause": "Counting Off-By-One — It counts the starting amount as step \\(1\\).",
        "remediation": "The start is step \\(0\\); after \\(1\\) step the amount is \\(15\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "Four equations are offered for the cubic sketch in the diagram (roots \\(−2\\), \\(−1\\) and \\(1\\), \\(y\\)-intercept \\(−2\\)). Which one is right?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 208 684\" width=\"208\" height=\"684\" role=\"img\" aria-label=\"A coordinate grid with x from −3 to 2 and y from −10 to 12; the curve of the cubic sketch is drawn for x from −3 to 2.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −3 to 2 and y from −10 to 12; the curve of the cubic sketch is drawn for x from −3 to 2.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"650\" x2=\"174\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"622\" x2=\"174\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"594\" x2=\"174\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"566\" x2=\"174\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"174\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"174\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"174\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"174\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"174\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"174\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"174\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"174\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"174\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"174\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"174\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"186\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,370 183,365 183,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"118\" y1=\"660\" x2=\"118\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"118,16 113,25 123,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"128\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"113\" y=\"654\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−10</text>\n<text class=\"yt\" x=\"113\" y=\"626\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"113\" y=\"598\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"113\" y=\"570\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"113\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"113\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"113\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"113\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"113\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"113\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"113\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"113\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"113\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"113\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"113\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"113\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"113\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"113\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"113\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"113\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"113\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"113\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"113\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,594.00 34.70,584.32 35.40,574.89 36.10,565.69 36.80,556.73 37.50,548.01 38.20,539.52 38.90,531.25 39.60,523.22 40.30,515.40 41.00,507.81 41.70,500.44 42.40,493.28 43.10,486.34 43.80,479.61 44.50,473.09 45.20,466.77 45.90,460.65 46.60,454.74 47.30,449.02 48.00,443.50 48.70,438.17 49.40,433.03 50.10,428.08 50.80,423.31 51.50,418.73 52.20,414.32 52.90,410.09 53.60,406.04 54.30,402.15 55.00,398.44 55.70,394.89 56.40,391.50 57.10,388.28 57.80,385.21 58.50,382.30 59.20,379.55 59.90,376.94 60.60,374.48 61.30,372.17 62.00,370.00 62.70,367.97 63.40,366.08 64.10,364.32 64.80,362.69 65.50,361.20 66.20,359.83 66.90,358.58 67.60,357.46 68.30,356.45 69.00,355.56 69.70,354.79 70.40,354.12 71.10,353.57 71.80,353.12 72.50,352.77 73.20,352.53 73.90,352.38 74.60,352.33 75.30,352.37 76.00,352.50 76.70,352.72 77.40,353.02 78.10,353.41 78.80,353.87 79.50,354.41 80.20,355.03 80.90,355.72 81.60,356.48 82.30,357.30 83.00,358.19 83.70,359.14 84.40,360.14 85.10,361.21 85.80,362.32 86.50,363.49 87.20,364.71 87.90,365.97 88.60,367.27 89.30,368.62 90.00,370.00 90.70,371.42 91.40,372.87 92.10,374.35 92.80,375.85 93.50,377.38 94.20,378.94 94.90,380.51 95.60,382.10 96.30,383.70 97.00,385.31 97.70,386.94 98.40,388.56 99.10,390.20 99.80,391.83 100.50,393.46 101.20,395.09 101.90,396.71 102.60,398.32 103.30,399.92 104.00,401.50 104.70,403.07 105.40,404.61 106.10,406.13 106.80,407.63 107.50,409.10 108.20,410.54 108.90,411.95 109.60,413.32 110.30,414.65 111.00,415.94 111.70,417.18 112.40,418.38 113.10,419.54 113.80,420.63 114.50,421.68 115.20,422.67 115.90,423.60 116.60,424.46 117.30,425.27 118.00,426.00 118.70,426.66 119.40,427.26 120.10,427.77 120.80,428.21 121.50,428.57 122.20,428.85 122.90,429.03 123.60,429.14 124.30,429.15 125.00,429.06 125.70,428.88 126.40,428.60 127.10,428.22 127.80,427.74 128.50,427.15 129.20,426.45 129.90,425.64 130.60,424.71 131.30,423.66 132.00,422.50 132.70,421.21 133.40,419.80 134.10,418.26 134.80,416.59 135.50,414.79 136.20,412.85 136.90,410.77 137.60,408.56 138.30,406.19 139.00,403.69 139.70,401.03 140.40,398.22 141.10,395.26 141.80,392.14 142.50,388.87 143.20,385.43 143.90,381.82 144.60,378.05 145.30,374.11 146.00,370.00 146.70,365.71 147.40,361.25 148.10,356.60 148.80,351.77 149.50,346.76 150.20,341.56 150.90,336.16 151.60,330.58 152.30,324.79 153.00,318.81 153.70,312.63 154.40,306.24 155.10,299.65 155.80,292.85 156.50,285.84 157.20,278.61 157.90,271.16 158.60,263.50 159.30,255.61 160.00,247.50 160.70,239.16 161.40,230.59 162.10,221.79 162.80,212.75 163.50,203.48 164.20,193.96 164.90,184.20 165.60,174.20 166.30,163.94 167.00,153.44 167.70,142.68 168.40,131.66 169.10,120.39 169.80,108.85 170.50,97.05 171.20,84.99 171.90,72.65 172.60,60.04 173.30,47.16 174.00,34.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = (x + 2)(x + 1)\\)",
        "correct": false,
        "feedback": "Chose \\(y = (x + 2)(x + 1)\\). It leaves out the root \\(1\\): every root gives a factor, so a cubic with three roots needs three brackets.",
        "misconceptionId": "G9-INCOMPLETE:d8-A"
      },
      {
        "text": "\\(y = −(x + 2)(x + 1)(x − 1)\\)",
        "correct": false,
        "feedback": "Chose \\(y = −(x + 2)(x + 1)(x − 1)\\). That graph is the other way up; check the sign in front.",
        "misconceptionId": "G9-SIGN:d8-B"
      },
      {
        "text": "\\(y = (x + 1)(x − 1)(x − 2)\\)",
        "correct": false,
        "feedback": "Chose \\(y = (x + 1)(x − 1)(x − 2)\\). The signs in the brackets are wrong: a root at \\(x = −2\\) gives the factor \\((x + 2)\\).",
        "misconceptionId": "G9-SIGN:d8-C"
      },
      {
        "text": "\\(y = (x + 2)(x + 1)(x − 1)\\)",
        "correct": true,
        "feedback": "Correct. Roots give the factors \\((x + 2)(x + 1)(x − 1)\\); with the number in front, a, equal to \\(1\\), the value at \\(x = 0\\) matches the \\(y\\)-intercept, so \\(y = (x + 2)(x + 1)(x − 1)\\)."
      }
    ],
    "backward": "Reading the output of a function for a given input, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d8-A",
        "description": "Chose \\(y = (x + 2)(x + 1)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It leaves out the root \\(1\\): every root gives a factor, so a cubic with three roots needs three brackets.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIGN:d8-B",
        "description": "Chose \\(y = −(x + 2)(x + 1)(x − 1)\\)",
        "rootCause": "Sign Error (Negative Numbers) — That graph is the other way up; check the sign in front.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:d8-C",
        "description": "Chose \\(y = (x + 1)(x − 1)(x − 2)\\)",
        "rootCause": "Sign Error (Negative Numbers) — The signs in the brackets are wrong: a root at \\(x = −2\\) gives the factor \\((x + 2)\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "Two sloping edges of a region lie on \\(y = x − 3\\) and \\(x + y = 5\\). Substitute one into the other to find the corner where they meet.",
    "options": [
      {
        "text": "(\\(0\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−3\\)). That is where the line \\(y = x − 3\\) meets an axis; the corner is on both lines.",
        "misconceptionId": "G9-SIMULT:d9-A"
      },
      {
        "text": "(\\(1\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(4\\)). The coordinates are swapped: \\(x\\) first, then \\(y\\).",
        "misconceptionId": "G9-SWAP:d9-B"
      },
      {
        "text": "(\\(4\\), \\(1\\))",
        "correct": true,
        "feedback": "Correct. Put \\(y = x − 3\\) into \\(x + y = 5\\): \\(x + (x − 3) = 5\\), so \\(2x = 8\\) and \\(x = 4\\); then \\(y = 1\\). The corner is (\\(4\\), \\(1\\))."
      },
      {
        "text": "(\\(5\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(0\\)). That is where \\(x + y = 5\\) meets an axis, not where the two lines meet.",
        "misconceptionId": "G9-SIMULT:d9-D"
      }
    ],
    "backward": "Solving simultaneous linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d9-A",
        "description": "Chose (\\(0\\), \\(−3\\))",
        "rootCause": "Simultaneous Equations Substitution Error — That is where the line \\(y = x − 3\\) meets an axis; the corner is on both lines.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SWAP:d9-B",
        "description": "Chose (\\(1\\), \\(4\\))",
        "rootCause": "Values Swapped (Order Confused) — The coordinates are swapped: \\(x\\) first, then \\(y\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-SIMULT:d9-D",
        "description": "Chose (\\(5\\), \\(0\\))",
        "rootCause": "Simultaneous Equations Substitution Error — That is where \\(x + y = 5\\) meets an axis, not where the two lines meet.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "The graph of \\(y = x^{2} + 2x + 3\\) is drawn. How many solutions does \\(x^{2} + 2x − 1 = 1\\) have? Rewrite it as \\(x^{2} + 2x + 3 = a\\) number first.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 432\" width=\"292\" height=\"432\" role=\"img\" aria-label=\"A coordinate grid with x from −5 to 3 and y from −1 to 12; the curve y = x² + 2x + 3 is drawn for x from −4 to 2.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −5 to 3 and y from −1 to 12; the curve y = x² + 2x + 3 is drawn for x from −4 to 2.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"258\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"258\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"270\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,370 267,365 267,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"174\" y1=\"408\" x2=\"174\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"174,16 169,25 179,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"184\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"169\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"169\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"169\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"169\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"169\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"169\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"169\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"169\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"169\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"169\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"169\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"169\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"169\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"169\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"62.00,62.00 62.70,66.18 63.40,70.33 64.10,74.44 64.80,78.52 65.50,82.56 66.20,86.57 66.90,90.54 67.60,94.48 68.30,98.38 69.00,102.25 69.70,106.08 70.40,109.88 71.10,113.64 71.80,117.37 72.50,121.06 73.20,124.72 73.90,128.34 74.60,131.93 75.30,135.48 76.00,139.00 76.70,142.48 77.40,145.93 78.10,149.34 78.80,152.72 79.50,156.06 80.20,159.37 80.90,162.64 81.60,165.88 82.30,169.08 83.00,172.25 83.70,175.38 84.40,178.48 85.10,181.54 85.80,184.57 86.50,187.56 87.20,190.52 87.90,193.44 88.60,196.33 89.30,199.18 90.00,202.00 90.70,204.78 91.40,207.53 92.10,210.24 92.80,212.92 93.50,215.56 94.20,218.17 94.90,220.74 95.60,223.28 96.30,225.78 97.00,228.25 97.70,230.68 98.40,233.08 99.10,235.44 99.80,237.77 100.50,240.06 101.20,242.32 101.90,244.54 102.60,246.73 103.30,248.88 104.00,251.00 104.70,253.08 105.40,255.13 106.10,257.14 106.80,259.12 107.50,261.06 108.20,262.97 108.90,264.84 109.60,266.68 110.30,268.48 111.00,270.25 111.70,271.98 112.40,273.68 113.10,275.34 113.80,276.97 114.50,278.56 115.20,280.12 115.90,281.64 116.60,283.13 117.30,284.58 118.00,286.00 118.70,287.38 119.40,288.73 120.10,290.04 120.80,291.32 121.50,292.56 122.20,293.77 122.90,294.94 123.60,296.08 124.30,297.18 125.00,298.25 125.70,299.28 126.40,300.28 127.10,301.24 127.80,302.17 128.50,303.06 129.20,303.92 129.90,304.74 130.60,305.53 131.30,306.28 132.00,307.00 132.70,307.68 133.40,308.33 134.10,308.94 134.80,309.52 135.50,310.06 136.20,310.57 136.90,311.04 137.60,311.48 138.30,311.88 139.00,312.25 139.70,312.58 140.40,312.88 141.10,313.14 141.80,313.37 142.50,313.56 143.20,313.72 143.90,313.84 144.60,313.93 145.30,313.98 146.00,314.00 146.70,313.98 147.40,313.93 148.10,313.84 148.80,313.72 149.50,313.56 150.20,313.37 150.90,313.14 151.60,312.88 152.30,312.58 153.00,312.25 153.70,311.88 154.40,311.48 155.10,311.04 155.80,310.57 156.50,310.06 157.20,309.52 157.90,308.94 158.60,308.33 159.30,307.68 160.00,307.00 160.70,306.28 161.40,305.53 162.10,304.74 162.80,303.92 163.50,303.06 164.20,302.17 164.90,301.24 165.60,300.28 166.30,299.28 167.00,298.25 167.70,297.18 168.40,296.08 169.10,294.94 169.80,293.77 170.50,292.56 171.20,291.32 171.90,290.04 172.60,288.73 173.30,287.38 174.00,286.00 174.70,284.58 175.40,283.13 176.10,281.64 176.80,280.12 177.50,278.56 178.20,276.97 178.90,275.34 179.60,273.68 180.30,271.98 181.00,270.25 181.70,268.48 182.40,266.68 183.10,264.84 183.80,262.97 184.50,261.06 185.20,259.12 185.90,257.14 186.60,255.13 187.30,253.08 188.00,251.00 188.70,248.88 189.40,246.73 190.10,244.54 190.80,242.32 191.50,240.06 192.20,237.77 192.90,235.44 193.60,233.08 194.30,230.68 195.00,228.25 195.70,225.78 196.40,223.28 197.10,220.74 197.80,218.17 198.50,215.56 199.20,212.92 199.90,210.24 200.60,207.53 201.30,204.78 202.00,202.00 202.70,199.18 203.40,196.33 204.10,193.44 204.80,190.52 205.50,187.56 206.20,184.57 206.90,181.54 207.60,178.48 208.30,175.38 209.00,172.25 209.70,169.08 210.40,165.88 211.10,162.64 211.80,159.37 212.50,156.06 213.20,152.72 213.90,149.34 214.60,145.93 215.30,142.48 216.00,139.00 216.70,135.48 217.40,131.93 218.10,128.34 218.80,124.72 219.50,121.06 220.20,117.37 220.90,113.64 221.60,109.88 222.30,106.08 223.00,102.25 223.70,98.38 224.40,94.48 225.10,90.54 225.80,86.57 226.50,82.56 227.20,78.52 227.90,74.44 228.60,70.33 229.30,66.18 230.00,62.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). It counts where the curve meets \\(y = 1\\), the number on the right before rearranging; rewrite the equation as \\(x^{2} + 2x + 3 = 5\\) first.",
        "misconceptionId": "G9-OTHER:d10-A"
      },
      {
        "text": "\\(2\\)",
        "correct": true,
        "feedback": "Correct. Rearrange to \\(x^{2} + 2x + 3 = 5\\). The horizontal line \\(y = 5\\) meets the curve \\(2\\) times, so there are \\(2\\) solutions."
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). A ∪ or ∩ curve meets a horizontal line at most twice.",
        "misconceptionId": "G9-GRAPHSOLVE:d10-C"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). A meeting point is missed: follow the line \\(y = 5\\) all the way across the grid.",
        "misconceptionId": "G9-GRAPHSOLVE:d10-D"
      }
    ],
    "backward": "What a solution of an equation is, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d10-A",
        "description": "Chose \\(0\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It counts where the curve meets \\(y = 1\\), the number on the right before rearranging; rewrite the equation as \\(x^{2} + 2x + 3 = 5\\) first.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-GRAPHSOLVE:d10-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Missing Solution When Reading a Graph — A ∪ or ∩ curve meets a horizontal line at most twice.",
        "remediation": "Follow the line all the way across the grid and list every crossing; give the x-values of the meeting points."
      },
      {
        "misconceptionId": "G9-GRAPHSOLVE:d10-D",
        "description": "Chose \\(1\\)",
        "rootCause": "Missing Solution When Reading a Graph — A meeting point is missed: follow the line \\(y = 5\\) all the way across the grid.",
        "remediation": "Follow the line all the way across the grid and list every crossing; give the x-values of the meeting points."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "A region has a straight edge that is parallel to \\(y = 2x − 3\\) and goes through the point (\\(−2\\), \\(−5\\)). Find the equation of that edge.",
    "options": [
      {
        "text": "\\(y = 2x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x − 3\\). The gradient is right, but it keeps the intercept of the other line; work out c from the point (\\(−2\\), \\(−5\\)).",
        "misconceptionId": "G9-ARITH:d11-A"
      },
      {
        "text": "\\(y = −x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = −x + 2\\). The gradient and the intercept are swapped: the number in front of \\(x\\) is the gradient.",
        "misconceptionId": "G9-SWAP:d11-B"
      },
      {
        "text": "\\(y = 2x − 1\\)",
        "correct": true,
        "feedback": "Correct. Parallel lines have the same gradient, \\(2\\). Through (\\(−2\\), \\(−5\\)): \\(c = −5 − (−4) = −1\\), so \\(y = 2x − 1\\)."
      },
      {
        "text": "\\(y = −2x − 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x − 1\\). The gradient has the wrong sign: the line rises from left to right.",
        "misconceptionId": "G9-SIGN:d11-D"
      }
    ],
    "backward": "The gradient and equation of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-ARITH:d11-A",
        "description": "Chose \\(y = 2x − 3\\)",
        "rootCause": "Computation Error — The gradient is right, but it keeps the intercept of the other line; work out c from the point (\\(−2\\), \\(−5\\)).",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G9-SWAP:d11-B",
        "description": "Chose \\(y = −x + 2\\)",
        "rootCause": "Values Swapped (Order Confused) — The gradient and the intercept are swapped: the number in front of \\(x\\) is the gradient.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-SIGN:d11-D",
        "description": "Chose \\(y = −2x − 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — The gradient has the wrong sign: the line rises from left to right.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "The diagram shows a ∪-shaped curve crossing the \\(x\\)-axis at \\(−3\\) and \\(2\\). Which equation is it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 600\" width=\"320\" height=\"600\" role=\"img\" aria-label=\"A coordinate grid with x from −5 to 4 and y from −7 to 12; point P at (−3, 0); point Q at (2, 0); the curve of the quadratic is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −5 to 4 and y from −7 to 12; point P at (−3, 0); point Q at (2, 0); the curve of the quadratic is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"566\" x2=\"286\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"286\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"286\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"286\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"286\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"286\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"286\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"298\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,370 295,365 295,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"174\" y1=\"576\" x2=\"174\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"174,16 169,25 179,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"184\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"286\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"169\" y=\"570\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"169\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"169\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"169\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"169\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"169\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"169\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"169\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"169\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"169\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"169\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"169\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"169\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"169\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"169\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"169\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"169\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"169\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"169\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"169\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"40.38,34.00 41.00,39.25 41.70,45.18 42.40,51.08 43.10,56.94 43.80,62.77 44.50,68.56 45.20,74.32 45.90,80.04 46.60,85.73 47.30,91.38 48.00,97.00 48.70,102.58 49.40,108.13 50.10,113.64 50.80,119.12 51.50,124.56 52.20,129.97 52.90,135.34 53.60,140.68 54.30,145.98 55.00,151.25 55.70,156.48 56.40,161.68 57.10,166.84 57.80,171.97 58.50,177.06 59.20,182.12 59.90,187.14 60.60,192.13 61.30,197.08 62.00,202.00 62.70,206.88 63.40,211.73 64.10,216.54 64.80,221.32 65.50,226.06 66.20,230.77 66.90,235.44 67.60,240.08 68.30,244.68 69.00,249.25 69.70,253.78 70.40,258.28 71.10,262.74 71.80,267.17 72.50,271.56 73.20,275.92 73.90,280.24 74.60,284.53 75.30,288.78 76.00,293.00 76.70,297.18 77.40,301.33 78.10,305.44 78.80,309.52 79.50,313.56 80.20,317.57 80.90,321.54 81.60,325.48 82.30,329.38 83.00,333.25 83.70,337.08 84.40,340.88 85.10,344.64 85.80,348.37 86.50,352.06 87.20,355.72 87.90,359.34 88.60,362.93 89.30,366.48 90.00,370.00 90.70,373.48 91.40,376.93 92.10,380.34 92.80,383.72 93.50,387.06 94.20,390.37 94.90,393.64 95.60,396.88 96.30,400.08 97.00,403.25 97.70,406.38 98.40,409.48 99.10,412.54 99.80,415.57 100.50,418.56 101.20,421.52 101.90,424.44 102.60,427.33 103.30,430.18 104.00,433.00 104.70,435.78 105.40,438.53 106.10,441.24 106.80,443.92 107.50,446.56 108.20,449.17 108.90,451.74 109.60,454.28 110.30,456.78 111.00,459.25 111.70,461.68 112.40,464.08 113.10,466.44 113.80,468.77 114.50,471.06 115.20,473.32 115.90,475.54 116.60,477.73 117.30,479.88 118.00,482.00 118.70,484.08 119.40,486.13 120.10,488.14 120.80,490.12 121.50,492.06 122.20,493.97 122.90,495.84 123.60,497.68 124.30,499.48 125.00,501.25 125.70,502.98 126.40,504.68 127.10,506.34 127.80,507.97 128.50,509.56 129.20,511.12 129.90,512.64 130.60,514.13 131.30,515.58 132.00,517.00 132.70,518.38 133.40,519.73 134.10,521.04 134.80,522.32 135.50,523.56 136.20,524.77 136.90,525.94 137.60,527.08 138.30,528.18 139.00,529.25 139.70,530.28 140.40,531.28 141.10,532.24 141.80,533.17 142.50,534.06 143.20,534.92 143.90,535.74 144.60,536.53 145.30,537.28 146.00,538.00 146.70,538.68 147.40,539.33 148.10,539.94 148.80,540.52 149.50,541.06 150.20,541.57 150.90,542.04 151.60,542.48 152.30,542.88 153.00,543.25 153.70,543.58 154.40,543.88 155.10,544.14 155.80,544.37 156.50,544.56 157.20,544.72 157.90,544.84 158.60,544.93 159.30,544.98 160.00,545.00 160.70,544.98 161.40,544.93 162.10,544.84 162.80,544.72 163.50,544.56 164.20,544.37 164.90,544.14 165.60,543.88 166.30,543.58 167.00,543.25 167.70,542.88 168.40,542.48 169.10,542.04 169.80,541.57 170.50,541.06 171.20,540.52 171.90,539.94 172.60,539.33 173.30,538.68 174.00,538.00 174.70,537.28 175.40,536.53 176.10,535.74 176.80,534.92 177.50,534.06 178.20,533.17 178.90,532.24 179.60,531.28 180.30,530.28 181.00,529.25 181.70,528.18 182.40,527.08 183.10,525.94 183.80,524.77 184.50,523.56 185.20,522.32 185.90,521.04 186.60,519.73 187.30,518.38 188.00,517.00 188.70,515.58 189.40,514.13 190.10,512.64 190.80,511.12 191.50,509.56 192.20,507.97 192.90,506.34 193.60,504.68 194.30,502.98 195.00,501.25 195.70,499.48 196.40,497.68 197.10,495.84 197.80,493.97 198.50,492.06 199.20,490.12 199.90,488.14 200.60,486.13 201.30,484.08 202.00,482.00 202.70,479.88 203.40,477.73 204.10,475.54 204.80,473.32 205.50,471.06 206.20,468.77 206.90,466.44 207.60,464.08 208.30,461.68 209.00,459.25 209.70,456.78 210.40,454.28 211.10,451.74 211.80,449.17 212.50,446.56 213.20,443.92 213.90,441.24 214.60,438.53 215.30,435.78 216.00,433.00 216.70,430.18 217.40,427.33 218.10,424.44 218.80,421.52 219.50,418.56 220.20,415.57 220.90,412.54 221.60,409.48 222.30,406.38 223.00,403.25 223.70,400.08 224.40,396.88 225.10,393.64 225.80,390.37 226.50,387.06 227.20,383.72 227.90,380.34 228.60,376.93 229.30,373.48 230.00,370.00 230.70,366.48 231.40,362.93 232.10,359.34 232.80,355.72 233.50,352.06 234.20,348.37 234.90,344.64 235.60,340.88 236.30,337.08 237.00,333.25 237.70,329.38 238.40,325.48 239.10,321.54 239.80,317.57 240.50,313.56 241.20,309.52 241.90,305.44 242.60,301.33 243.30,297.18 244.00,293.00 244.70,288.78 245.40,284.53 246.10,280.24 246.80,275.92 247.50,271.56 248.20,267.17 248.90,262.74 249.60,258.28 250.30,253.78 251.00,249.25 251.70,244.68 252.40,240.08 253.10,235.44 253.80,230.77 254.50,226.06 255.20,221.32 255.90,216.54 256.60,211.73 257.30,206.88 258.00,202.00 258.70,197.08 259.40,192.13 260.10,187.14 260.80,182.12 261.50,177.06 262.20,171.97 262.90,166.84 263.60,161.68 264.30,156.48 265.00,151.25 265.70,145.98 266.40,140.68 267.10,135.34 267.80,129.97 268.50,124.56 269.20,119.12 269.90,113.64 270.60,108.13 271.30,102.58 272.00,97.00 272.70,91.38 273.40,85.73 274.10,80.04 274.80,74.32 275.50,68.56 276.20,62.77 276.90,56.94 277.60,51.08 278.30,45.18 279.00,39.25 279.62,34.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"90\" cy=\"370\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"362\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"230\" cy=\"370\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"362\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = 2x^{2} + 2x − 12\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x^{2} + 2x − 12\\). It has the right shape but crosses the \\(y\\)-axis at the wrong height: put \\(x = 0\\) to check.",
        "misconceptionId": "G9-SIMULT:d12-A"
      },
      {
        "text": "\\(y = −x^{2} − x + 6\\)",
        "correct": false,
        "feedback": "Chose \\(y = −x^{2} − x + 6\\). That curve opens the other way: the sign of the \\(x^{2}\\) term decides ∪ (positive) or ∩ (negative).",
        "misconceptionId": "G9-SIGN:d12-B"
      },
      {
        "text": "\\(y = x^{2} + x − 6\\)",
        "correct": true,
        "feedback": "Correct. Roots \\(−3\\) and \\(2\\) give the brackets \\((x + 3)(x − 2)\\), and ∪ needs a positive \\(x^{2}\\) term: \\(y = x^{2} + x − 6\\)."
      },
      {
        "text": "\\(y = x^{2} − x − 6\\)",
        "correct": false,
        "feedback": "Chose \\(y = x^{2} − x − 6\\). Its brackets use the roots with their own signs; a root at \\(x = −3\\) gives the bracket \\((x + 3)\\).",
        "misconceptionId": "G9-SIGN:d12-D"
      }
    ],
    "backward": "Solving quadratic equations by factorising, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d12-A",
        "description": "Chose \\(y = 2x^{2} + 2x − 12\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It has the right shape but crosses the \\(y\\)-axis at the wrong height: put \\(x = 0\\) to check.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIGN:d12-B",
        "description": "Chose \\(y = −x^{2} − x + 6\\)",
        "rootCause": "Sign Error (Negative Numbers) — That curve opens the other way: the sign of the \\(x^{2}\\) term decides ∪ (positive) or ∩ (negative).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:d12-D",
        "description": "Chose \\(y = x^{2} − x − 6\\)",
        "rootCause": "Sign Error (Negative Numbers) — Its brackets use the roots with their own signs; a root at \\(x = −3\\) gives the bracket \\((x + 3)\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "The line \\(y = x − 3\\) is not drawn. Plot it, then read the \\(x\\)-coordinates of the points where it crosses the drawn parabola.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 684\" width=\"320\" height=\"684\" role=\"img\" aria-label=\"A coordinate grid with x from −4 to 5 and y from −10 to 12; the curve of the quadratic is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −4 to 5 and y from −10 to 12; the curve of the quadratic is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"650\" x2=\"286\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"622\" x2=\"286\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"594\" x2=\"286\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"566\" x2=\"286\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"286\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"286\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"286\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"286\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"286\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"286\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"298\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,370 295,365 295,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"146\" y1=\"660\" x2=\"146\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"146,16 141,25 151,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"156\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"286\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"141\" y=\"654\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−10</text>\n<text class=\"yt\" x=\"141\" y=\"626\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"141\" y=\"598\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"141\" y=\"570\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"141\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"141\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"141\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"141\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"141\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"141\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"141\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"141\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"141\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"141\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"141\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"141\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"141\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"141\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"141\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"141\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"141\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"141\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"141\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,174.00 34.70,179.58 35.40,185.13 36.10,190.64 36.80,196.12 37.50,201.56 38.20,206.97 38.90,212.34 39.60,217.68 40.30,222.98 41.00,228.25 41.70,233.48 42.40,238.68 43.10,243.84 43.80,248.97 44.50,254.06 45.20,259.12 45.90,264.14 46.60,269.13 47.30,274.08 48.00,279.00 48.70,283.88 49.40,288.73 50.10,293.54 50.80,298.32 51.50,303.06 52.20,307.77 52.90,312.44 53.60,317.08 54.30,321.68 55.00,326.25 55.70,330.78 56.40,335.28 57.10,339.74 57.80,344.17 58.50,348.56 59.20,352.92 59.90,357.24 60.60,361.53 61.30,365.78 62.00,370.00 62.70,374.18 63.40,378.33 64.10,382.44 64.80,386.52 65.50,390.56 66.20,394.57 66.90,398.54 67.60,402.48 68.30,406.38 69.00,410.25 69.70,414.08 70.40,417.88 71.10,421.64 71.80,425.37 72.50,429.06 73.20,432.72 73.90,436.34 74.60,439.93 75.30,443.48 76.00,447.00 76.70,450.48 77.40,453.93 78.10,457.34 78.80,460.72 79.50,464.06 80.20,467.37 80.90,470.64 81.60,473.88 82.30,477.08 83.00,480.25 83.70,483.38 84.40,486.48 85.10,489.54 85.80,492.57 86.50,495.56 87.20,498.52 87.90,501.44 88.60,504.33 89.30,507.18 90.00,510.00 90.70,512.78 91.40,515.53 92.10,518.24 92.80,520.92 93.50,523.56 94.20,526.17 94.90,528.74 95.60,531.28 96.30,533.78 97.00,536.25 97.70,538.68 98.40,541.08 99.10,543.44 99.80,545.77 100.50,548.06 101.20,550.32 101.90,552.54 102.60,554.73 103.30,556.88 104.00,559.00 104.70,561.08 105.40,563.13 106.10,565.14 106.80,567.12 107.50,569.06 108.20,570.97 108.90,572.84 109.60,574.68 110.30,576.48 111.00,578.25 111.70,579.98 112.40,581.68 113.10,583.34 113.80,584.97 114.50,586.56 115.20,588.12 115.90,589.64 116.60,591.13 117.30,592.58 118.00,594.00 118.70,595.38 119.40,596.73 120.10,598.04 120.80,599.32 121.50,600.56 122.20,601.77 122.90,602.94 123.60,604.08 124.30,605.18 125.00,606.25 125.70,607.28 126.40,608.28 127.10,609.24 127.80,610.17 128.50,611.06 129.20,611.92 129.90,612.74 130.60,613.53 131.30,614.28 132.00,615.00 132.70,615.68 133.40,616.33 134.10,616.94 134.80,617.52 135.50,618.06 136.20,618.57 136.90,619.04 137.60,619.48 138.30,619.88 139.00,620.25 139.70,620.58 140.40,620.88 141.10,621.14 141.80,621.37 142.50,621.56 143.20,621.72 143.90,621.84 144.60,621.93 145.30,621.98 146.00,622.00 146.70,621.98 147.40,621.93 148.10,621.84 148.80,621.72 149.50,621.56 150.20,621.37 150.90,621.14 151.60,620.88 152.30,620.58 153.00,620.25 153.70,619.88 154.40,619.48 155.10,619.04 155.80,618.57 156.50,618.06 157.20,617.52 157.90,616.94 158.60,616.33 159.30,615.68 160.00,615.00 160.70,614.28 161.40,613.53 162.10,612.74 162.80,611.92 163.50,611.06 164.20,610.17 164.90,609.24 165.60,608.28 166.30,607.28 167.00,606.25 167.70,605.18 168.40,604.08 169.10,602.94 169.80,601.77 170.50,600.56 171.20,599.32 171.90,598.04 172.60,596.73 173.30,595.38 174.00,594.00 174.70,592.58 175.40,591.13 176.10,589.64 176.80,588.12 177.50,586.56 178.20,584.97 178.90,583.34 179.60,581.68 180.30,579.98 181.00,578.25 181.70,576.48 182.40,574.68 183.10,572.84 183.80,570.97 184.50,569.06 185.20,567.12 185.90,565.14 186.60,563.13 187.30,561.08 188.00,559.00 188.70,556.88 189.40,554.73 190.10,552.54 190.80,550.32 191.50,548.06 192.20,545.77 192.90,543.44 193.60,541.08 194.30,538.68 195.00,536.25 195.70,533.78 196.40,531.28 197.10,528.74 197.80,526.17 198.50,523.56 199.20,520.92 199.90,518.24 200.60,515.53 201.30,512.78 202.00,510.00 202.70,507.18 203.40,504.33 204.10,501.44 204.80,498.52 205.50,495.56 206.20,492.57 206.90,489.54 207.60,486.48 208.30,483.38 209.00,480.25 209.70,477.08 210.40,473.88 211.10,470.64 211.80,467.37 212.50,464.06 213.20,460.72 213.90,457.34 214.60,453.93 215.30,450.48 216.00,447.00 216.70,443.48 217.40,439.93 218.10,436.34 218.80,432.72 219.50,429.06 220.20,425.37 220.90,421.64 221.60,417.88 222.30,414.08 223.00,410.25 223.70,406.38 224.40,402.48 225.10,398.54 225.80,394.57 226.50,390.56 227.20,386.52 227.90,382.44 228.60,378.33 229.30,374.18 230.00,370.00 230.70,365.78 231.40,361.53 232.10,357.24 232.80,352.92 233.50,348.56 234.20,344.17 234.90,339.74 235.60,335.28 236.30,330.78 237.00,326.25 237.70,321.68 238.40,317.08 239.10,312.44 239.80,307.77 240.50,303.06 241.20,298.32 241.90,293.54 242.60,288.73 243.30,283.88 244.00,279.00 244.70,274.08 245.40,269.13 246.10,264.14 246.80,259.12 247.50,254.06 248.20,248.97 248.90,243.84 249.60,238.68 250.30,233.48 251.00,228.25 251.70,222.98 252.40,217.68 253.10,212.34 253.80,206.97 254.50,201.56 255.20,196.12 255.90,190.64 256.60,185.13 257.30,179.58 258.00,174.00 258.70,168.38 259.40,162.73 260.10,157.04 260.80,151.32 261.50,145.56 262.20,139.77 262.90,133.94 263.60,128.08 264.30,122.18 265.00,116.25 265.70,110.28 266.40,104.28 267.10,98.24 267.80,92.17 268.50,86.06 269.20,79.92 269.90,73.74 270.60,67.53 271.30,61.28 272.00,55.00 272.70,48.68 273.40,42.33 274.10,35.94 274.31,34.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = −2\\) and \\(x = 3\\)",
        "correct": true,
        "feedback": "Correct. The line is \\(y = x − 3\\); drawn on the grid, it meets the curve at two grid points: \\(x = −2\\) and \\(x = 3\\)."
      },
      {
        "text": "\\(x = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x = 0\\). That is the \\(x\\)-value of the curve's turning point, not where the line crosses the curve.",
        "misconceptionId": "G9-INTERCEPT:d13-B"
      },
      {
        "text": "\\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\). The line meets the curve twice; give both \\(x\\)-values.",
        "misconceptionId": "G9-GRAPHSOLVE:d13-C"
      },
      {
        "text": "\\(x = −5\\) and \\(x = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x = −5\\) and \\(x = 0\\). Those are the heights (\\(y\\)-values) of the meeting points; the question asks for their \\(x\\)-values.",
        "misconceptionId": "G9-WRONGQ:d13-D"
      }
    ],
    "backward": "Drawing and reading straight-line graphs, from Stage 9 (S9-Ch10).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:d13-B",
        "description": "Chose \\(x = 0\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is the \\(x\\)-value of the curve's turning point, not where the line crosses the curve.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-GRAPHSOLVE:d13-C",
        "description": "Chose \\(x = 3\\)",
        "rootCause": "Missing Solution When Reading a Graph — The line meets the curve twice; give both \\(x\\)-values.",
        "remediation": "Follow the line all the way across the grid and list every crossing; give the x-values of the meeting points."
      },
      {
        "misconceptionId": "G9-WRONGQ:d13-D",
        "description": "Chose \\(x = −5\\) and \\(x = 0\\)",
        "rootCause": "Wrong Value Reported — Those are the heights (\\(y\\)-values) of the meeting points; the question asks for their \\(x\\)-values.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "Find the equation \\(y = x^{2}\\) + bx + c of the ∪-shaped quadratic with roots \\(4\\) and \\(3\\).",
    "options": [
      {
        "text": "\\(y = x^{2} + 7x + 12\\)",
        "correct": false,
        "feedback": "Chose \\(y = x^{2} + 7x + 12\\). The brackets use the roots with their signs. A root at \\(x = 4\\) gives the factor \\((x − 4)\\).",
        "misconceptionId": "G9-SIGN:d14-A"
      },
      {
        "text": "\\(y = x^{2} − 7x + 12\\)",
        "correct": true,
        "feedback": "Correct. \\(y = (x − 4)(x − 3) = x^{2} − 7x + 12\\)."
      },
      {
        "text": "\\(y = x^{2} + 12\\)",
        "correct": false,
        "feedback": "Chose \\(y = x^{2} + 12\\). The middle term is lost when expanding: \\((x − 4)(x − 3)\\) has an \\(x\\)-term.",
        "misconceptionId": "G9-MIDDLE:d14-C"
      },
      {
        "text": "\\(y = x^{2} − 7x − 12\\)",
        "correct": false,
        "feedback": "Chose \\(y = x^{2} − 7x − 12\\). The constant is the product of the roots, \\(4 × 3 = 12\\).",
        "misconceptionId": "G9-SIMULT:d14-D"
      }
    ],
    "backward": "Factorising quadratic expressions, from Chapter 2 (Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d14-A",
        "description": "Chose \\(y = x^{2} + 7x + 12\\)",
        "rootCause": "Sign Error (Negative Numbers) — The brackets use the roots with their signs.",
        "remediation": "A root at \\(x = 4\\) gives the factor \\((x − 4)\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:d14-C",
        "description": "Chose \\(y = x^{2} + 12\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — The middle term is lost when expanding: \\((x − 4)(x − 3)\\) has an \\(x\\)-term.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-SIMULT:d14-D",
        "description": "Chose \\(y = x^{2} − 7x − 12\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The constant is the product of the roots, \\(4 × 3 = 12\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "Count the points (\\(x\\), \\(y\\)), \\(x\\) and \\(y\\) whole numbers, that satisfy \\(x ≥ 1\\), \\(y ≥ 1\\), \\(x + y &lt; 7\\).",
    "options": [
      {
        "text": "\\(28\\) points",
        "correct": false,
        "feedback": "Chose \\(28\\) points. It starts counting at \\(x = 0\\) and \\(y = 0\\); the region starts at \\(x = 1\\) and \\(y = 1\\).",
        "misconceptionId": "G9-SIMULT:d15-A"
      },
      {
        "text": "\\(6\\) points",
        "correct": false,
        "feedback": "Chose \\(6\\) points. It leaves out points on a \\(≤\\) or \\(≥\\) boundary, which are included.",
        "misconceptionId": "G9-INEQUALITY:d15-B"
      },
      {
        "text": "\\(21\\) points",
        "correct": false,
        "feedback": "Chose \\(21\\) points. It counts points on a strict boundary (\\(&lt;\\) or \\(&gt;\\)), which are not included.",
        "misconceptionId": "G9-REGION:d15-C"
      },
      {
        "text": "\\(15\\) points",
        "correct": true,
        "feedback": "Correct. Row by row: \\(y = 1\\): \\(5\\), \\(y = 2\\): \\(4\\), \\(y = 3\\): \\(3\\), \\(y = 4\\): \\(2\\), \\(y = 5\\): \\(1\\). Total \\(15\\) points."
      }
    ],
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d15-A",
        "description": "Chose \\(28\\) points",
        "rootCause": "Simultaneous Equations Substitution Error — It starts counting at \\(x = 0\\) and \\(y = 0\\); the region starts at \\(x = 1\\) and \\(y = 1\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d15-B",
        "description": "Chose \\(6\\) points",
        "rootCause": "Inequality Direction Reversed — It leaves out points on a \\(≤\\) or \\(≥\\) boundary, which are included.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-REGION:d15-C",
        "description": "Chose \\(21\\) points",
        "rootCause": "Inequality Region Shading Convention Confused — It counts points on a strict boundary (\\(&lt;\\) or \\(&gt;\\)), which are not included.",
        "remediation": "Use a broken line for < or >, a solid line for ≤ or ≥, and shade the side that is NOT wanted."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "The diagram shows the curve \\(y = \\frac{k}{x}\\) passing through point A. Find \\(x\\) when \\(y = 1\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 516\" width=\"516\" height=\"516\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −8 to 8; point A at (−3, −2); the curve y = k/x is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −8 to 8; point A at (−3, −2); the curve y = k/x is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"482\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"482\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"482\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"482\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"482\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"494\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,258 491,253 491,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"492\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"253\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"253\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"253\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"253\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"253\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,279.00 34.70,279.07 35.40,279.13 36.10,279.20 36.80,279.27 37.50,279.33 38.20,279.40 38.90,279.47 39.60,279.54 40.30,279.61 41.00,279.68 41.70,279.75 42.40,279.82 43.10,279.89 43.80,279.96 44.50,280.03 45.20,280.11 45.90,280.18 46.60,280.25 47.30,280.33 48.00,280.40 48.70,280.47 49.40,280.55 50.10,280.63 50.80,280.70 51.50,280.78 52.20,280.86 52.90,280.94 53.60,281.01 54.30,281.09 55.00,281.17 55.70,281.25 56.40,281.33 57.10,281.41 57.80,281.50 58.50,281.58 59.20,281.66 59.90,281.75 60.60,281.83 61.30,281.91 62.00,282.00 62.70,282.09 63.40,282.17 64.10,282.26 64.80,282.35 65.50,282.44 66.20,282.53 66.90,282.62 67.60,282.71 68.30,282.80 69.00,282.89 69.70,282.98 70.40,283.07 71.10,283.17 71.80,283.26 72.50,283.36 73.20,283.45 73.90,283.55 74.60,283.65 75.30,283.75 76.00,283.85 76.70,283.95 77.40,284.05 78.10,284.15 78.80,284.25 79.50,284.35 80.20,284.46 80.90,284.56 81.60,284.67 82.30,284.77 83.00,284.88 83.70,284.99 84.40,285.10 85.10,285.21 85.80,285.32 86.50,285.43 87.20,285.54 87.90,285.65 88.60,285.77 89.30,285.88 90.00,286.00 90.70,286.12 91.40,286.24 92.10,286.35 92.80,286.47 93.50,286.60 94.20,286.72 94.90,286.84 95.60,286.97 96.30,287.09 97.00,287.22 97.70,287.34 98.40,287.47 99.10,287.60 99.80,287.73 100.50,287.87 101.20,288.00 101.90,288.13 102.60,288.27 103.30,288.41 104.00,288.55 104.70,288.68 105.40,288.83 106.10,288.97 106.80,289.11 107.50,289.26 108.20,289.40 108.90,289.55 109.60,289.70 110.30,289.85 111.00,290.00 111.70,290.15 112.40,290.31 113.10,290.46 113.80,290.62 114.50,290.78 115.20,290.94 115.90,291.10 116.60,291.27 117.30,291.43 118.00,291.60 118.70,291.77 119.40,291.94 120.10,292.11 120.80,292.29 121.50,292.46 122.20,292.64 122.90,292.82 123.60,293.00 124.30,293.18 125.00,293.37 125.70,293.56 126.40,293.74 127.10,293.94 127.80,294.13 128.50,294.32 129.20,294.52 129.90,294.72 130.60,294.92 131.30,295.13 132.00,295.33 132.70,295.54 133.40,295.75 134.10,295.97 134.80,296.18 135.50,296.40 136.20,296.62 136.90,296.84 137.60,297.07 138.30,297.30 139.00,297.53 139.70,297.76 140.40,298.00 141.10,298.24 141.80,298.48 142.50,298.73 143.20,298.98 143.90,299.23 144.60,299.48 145.30,299.74 146.00,300.00 146.70,300.26 147.40,300.53 148.10,300.80 148.80,301.08 149.50,301.35 150.20,301.64 150.90,301.92 151.60,302.21 152.30,302.50 153.00,302.80 153.70,303.10 154.40,303.41 155.10,303.71 155.80,304.03 156.50,304.34 157.20,304.67 157.90,304.99 158.60,305.32 159.30,305.66 160.00,306.00 160.70,306.35 161.40,306.70 162.10,307.05 162.80,307.41 163.50,307.78 164.20,308.15 164.90,308.53 165.60,308.91 166.30,309.30 167.00,309.69 167.70,310.09 168.40,310.50 169.10,310.91 169.80,311.33 170.50,311.76 171.20,312.19 171.90,312.63 172.60,313.08 173.30,313.54 174.00,314.00 174.70,314.47 175.40,314.95 176.10,315.44 176.80,315.93 177.50,316.43 178.20,316.95 178.90,317.47 179.60,318.00 180.30,318.54 181.00,319.09 181.70,319.65 182.40,320.22 183.10,320.80 183.80,321.40 184.50,322.00 185.20,322.62 185.90,323.24 186.60,323.88 187.30,324.53 188.00,325.20 188.70,325.88 189.40,326.57 190.10,327.28 190.80,328.00 191.50,328.74 192.20,329.49 192.90,330.26 193.60,331.04 194.30,331.85 195.00,332.67 195.70,333.51 196.40,334.36 197.10,335.24 197.80,336.14 198.50,337.06 199.20,338.00 199.90,338.96 200.60,339.95 201.30,340.96 202.00,342.00 202.70,343.06 203.40,344.15 204.10,345.27 204.80,346.42 205.50,347.60 206.20,348.81 206.90,350.05 207.60,351.33 208.30,352.65 209.00,354.00 209.70,355.39 210.40,356.82 211.10,358.30 211.80,359.82 212.50,361.38 213.20,363.00 213.90,364.67 214.60,366.39 215.30,368.16 216.00,370.00 216.70,371.90 217.40,373.86 218.10,375.89 218.80,378.00 219.50,380.18 220.20,382.44 220.90,384.79 221.60,387.23 222.30,389.76 223.00,392.40 223.70,395.14 224.40,398.00 225.10,400.98 225.80,404.09 226.50,407.33 227.20,410.73 227.90,414.28 228.60,418.00 229.30,421.90 230.00,426.00 230.70,430.31 231.40,434.84 232.10,439.62 232.80,444.67 233.50,450.00 234.20,455.65 234.90,461.64 235.60,468.00 236.30,474.77 237.00,482.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<polyline class=\"curve\" points=\"279.00,34.00 279.70,41.23 280.40,48.00 281.10,54.36 281.80,60.35 282.50,66.00 283.20,71.33 283.90,76.38 284.60,81.16 285.30,85.69 286.00,90.00 286.70,94.10 287.40,98.00 288.10,101.72 288.80,105.27 289.50,108.67 290.20,111.91 290.90,115.02 291.60,118.00 292.30,120.86 293.00,123.60 293.70,126.24 294.40,128.77 295.10,131.21 295.80,133.56 296.50,135.82 297.20,138.00 297.90,140.11 298.60,142.14 299.30,144.10 300.00,146.00 300.70,147.84 301.40,149.61 302.10,151.33 302.80,153.00 303.50,154.62 304.20,156.18 304.90,157.70 305.60,159.18 306.30,160.61 307.00,162.00 307.70,163.35 308.40,164.67 309.10,165.95 309.80,167.19 310.50,168.40 311.20,169.58 311.90,170.73 312.60,171.85 313.30,172.94 314.00,174.00 314.70,175.04 315.40,176.05 316.10,177.04 316.80,178.00 317.50,178.94 318.20,179.86 318.90,180.76 319.60,181.64 320.30,182.49 321.00,183.33 321.70,184.15 322.40,184.96 323.10,185.74 323.80,186.51 324.50,187.26 325.20,188.00 325.90,188.72 326.60,189.43 327.30,190.12 328.00,190.80 328.70,191.47 329.40,192.12 330.10,192.76 330.80,193.38 331.50,194.00 332.20,194.60 332.90,195.20 333.60,195.78 334.30,196.35 335.00,196.91 335.70,197.46 336.40,198.00 337.10,198.53 337.80,199.05 338.50,199.57 339.20,200.07 339.90,200.56 340.60,201.05 341.30,201.53 342.00,202.00 342.70,202.46 343.40,202.92 344.10,203.37 344.80,203.81 345.50,204.24 346.20,204.67 346.90,205.09 347.60,205.50 348.30,205.91 349.00,206.31 349.70,206.70 350.40,207.09 351.10,207.47 351.80,207.85 352.50,208.22 353.20,208.59 353.90,208.95 354.60,209.30 355.30,209.65 356.00,210.00 356.70,210.34 357.40,210.68 358.10,211.01 358.80,211.33 359.50,211.66 360.20,211.97 360.90,212.29 361.60,212.59 362.30,212.90 363.00,213.20 363.70,213.50 364.40,213.79 365.10,214.08 365.80,214.36 366.50,214.65 367.20,214.92 367.90,215.20 368.60,215.47 369.30,215.74 370.00,216.00 370.70,216.26 371.40,216.52 372.10,216.77 372.80,217.02 373.50,217.27 374.20,217.52 374.90,217.76 375.60,218.00 376.30,218.24 377.00,218.47 377.70,218.70 378.40,218.93 379.10,219.16 379.80,219.38 380.50,219.60 381.20,219.82 381.90,220.03 382.60,220.25 383.30,220.46 384.00,220.67 384.70,220.87 385.40,221.08 386.10,221.28 386.80,221.48 387.50,221.68 388.20,221.87 388.90,222.06 389.60,222.26 390.30,222.44 391.00,222.63 391.70,222.82 392.40,223.00 393.10,223.18 393.80,223.36 394.50,223.54 395.20,223.71 395.90,223.89 396.60,224.06 397.30,224.23 398.00,224.40 398.70,224.57 399.40,224.73 400.10,224.90 400.80,225.06 401.50,225.22 402.20,225.38 402.90,225.54 403.60,225.69 404.30,225.85 405.00,226.00 405.70,226.15 406.40,226.30 407.10,226.45 407.80,226.60 408.50,226.74 409.20,226.89 409.90,227.03 410.60,227.17 411.30,227.32 412.00,227.45 412.70,227.59 413.40,227.73 414.10,227.87 414.80,228.00 415.50,228.13 416.20,228.27 416.90,228.40 417.60,228.53 418.30,228.66 419.00,228.78 419.70,228.91 420.40,229.03 421.10,229.16 421.80,229.28 422.50,229.40 423.20,229.53 423.90,229.65 424.60,229.76 425.30,229.88 426.00,230.00 426.70,230.12 427.40,230.23 428.10,230.35 428.80,230.46 429.50,230.57 430.20,230.68 430.90,230.79 431.60,230.90 432.30,231.01 433.00,231.12 433.70,231.23 434.40,231.33 435.10,231.44 435.80,231.54 436.50,231.65 437.20,231.75 437.90,231.85 438.60,231.95 439.30,232.05 440.00,232.15 440.70,232.25 441.40,232.35 442.10,232.45 442.80,232.55 443.50,232.64 444.20,232.74 444.90,232.83 445.60,232.93 446.30,233.02 447.00,233.11 447.70,233.20 448.40,233.29 449.10,233.38 449.80,233.47 450.50,233.56 451.20,233.65 451.90,233.74 452.60,233.83 453.30,233.91 454.00,234.00 454.70,234.09 455.40,234.17 456.10,234.25 456.80,234.34 457.50,234.42 458.20,234.50 458.90,234.59 459.60,234.67 460.30,234.75 461.00,234.83 461.70,234.91 462.40,234.99 463.10,235.06 463.80,235.14 464.50,235.22 465.20,235.30 465.90,235.37 466.60,235.45 467.30,235.53 468.00,235.60 468.70,235.67 469.40,235.75 470.10,235.82 470.80,235.89 471.50,235.97 472.20,236.04 472.90,236.11 473.60,236.18 474.30,236.25 475.00,236.32 475.70,236.39 476.40,236.46 477.10,236.53 477.80,236.60 478.50,236.67 479.20,236.73 479.90,236.80 480.60,236.87 481.30,236.93 482.00,237.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"174\" cy=\"314\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"332\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(k = x × y = −3 × (−2) = 6\\). Then \\(x = k ÷ y = 6 ÷ 1 = 6\\)."
      },
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\). The sign is lost: \\(6 ÷ 1 = 6\\).",
        "misconceptionId": "G9-SIGN:d16-B"
      },
      {
        "text": "\\(\\frac{3}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{2}\\). It scales as if \\(y\\) were proportional to \\(x\\). On \\(y = \\frac{k}{x}\\), as \\(y\\) gets bigger \\(x\\) gets smaller.",
        "misconceptionId": "G9-PROPORTION:d16-C"
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\). That is the value at point A; the question asks for \\(x\\) at a different \\(y\\)-value.",
        "misconceptionId": "G9-WRONGQ:d16-D"
      }
    ],
    "backward": "Direct and inverse proportion, from Chapter 5 (Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d16-B",
        "description": "Chose \\(−6\\)",
        "rootCause": "Sign Error (Negative Numbers) — The sign is lost: \\(6 ÷ 1 = 6\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-PROPORTION:d16-C",
        "description": "Chose \\(\\frac{3}{2}\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It scales as if \\(y\\) were proportional to \\(x\\).",
        "remediation": "On \\(y = \\frac{k}{x}\\), as \\(y\\) gets bigger \\(x\\) gets smaller."
      },
      {
        "misconceptionId": "G9-WRONGQ:d16-D",
        "description": "Chose \\(−3\\)",
        "rootCause": "Wrong Value Reported — That is the value at point A; the question asks for \\(x\\) at a different \\(y\\)-value.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "The safe side of the broken flood line \\(y = 4 − x\\) contains a school at (\\(1\\), \\(1\\)). Write the inequality for the safe side.",
    "options": [
      {
        "text": "\\(y &gt; 4 − x\\)",
        "correct": false,
        "feedback": "Chose \\(y &gt; 4 − x\\). The given point does not satisfy this inequality; it describes the other side.",
        "misconceptionId": "G9-INEQUALITY:d17-A"
      },
      {
        "text": "\\(y &lt; −x − 4\\)",
        "correct": false,
        "feedback": "Chose \\(y &lt; −x − 4\\). The constant has the wrong sign; keep each term's sign as it is in the equation of the line.",
        "misconceptionId": "G9-PARTIAL:d17-B"
      },
      {
        "text": "\\(y &lt; 4 − x\\)",
        "correct": true,
        "feedback": "Correct. Substitute (\\(1\\), \\(1\\)): \\(y = 1\\) and the line gives \\(3\\) there, so the point is below the line. The line is broken: \\(y &lt; 4 − x\\)."
      },
      {
        "text": "\\(y = −x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(y = −x + 4\\). That is the boundary line only; the region needs an inequality.",
        "misconceptionId": "G9-INEQUALITY:d17-D"
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d17-A",
        "description": "Chose \\(y &gt; 4 − x\\)",
        "rootCause": "Inequality Direction Reversed — The given point does not satisfy this inequality; it describes the other side.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-PARTIAL:d17-B",
        "description": "Chose \\(y &lt; −x − 4\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — The constant has the wrong sign; keep each term's sign as it is in the equation of the line.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d17-D",
        "description": "Chose \\(y = −x + 4\\)",
        "rootCause": "Inequality Direction Reversed — That is the boundary line only; the region needs an inequality.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "In the table for \\(y = x^{2} + 5x + c\\), the entry under \\(x = −4\\) is \\(−6\\). What is c?",
    "options": [
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\). That is the \\(y\\)-value of the point. c is the \\(y\\)-intercept; here \\(x\\) is not \\(0\\), so the other terms count too.",
        "misconceptionId": "G9-INTERCEPT:d18-A"
      },
      {
        "text": "\\(−2\\)",
        "correct": true,
        "feedback": "Correct. Substitute: \\(−6 = −4 + c\\), so \\(c = −6 − (−4) = −2\\)."
      },
      {
        "text": "\\(−22\\)",
        "correct": false,
        "feedback": "Chose \\(−22\\). The \\(x\\)-term \\(5 × (−4) = −20\\) is left out.",
        "misconceptionId": "G9-INCOMPLETE:d18-C"
      },
      {
        "text": "\\(−10\\)",
        "correct": false,
        "feedback": "Chose \\(−10\\). The other terms come to \\(−4\\); c is what is left, so take them away from \\(−6\\).",
        "misconceptionId": "G9-OTHER:d18-D"
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:d18-A",
        "description": "Chose \\(−6\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is the \\(y\\)-value of the point. c is the \\(y\\)-intercept; here \\(x\\) is not \\(0\\), so the other terms count too.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d18-C",
        "description": "Chose \\(−22\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The \\(x\\)-term \\(5 × (−4) = −20\\) is left out.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:d18-D",
        "description": "Chose \\(−10\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The other terms come to \\(−4\\); c is what is left, so take them away from \\(−6\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "Imagine the graphs of \\(y = x^{2}\\) and \\(y = 3x + 2\\) drawn on one grid. Their meeting points give the solutions of which equation?",
    "options": [
      {
        "text": "\\(x^{2} + 3x + 2 = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 3x + 2 = 0\\). It adds the line's expression instead of taking it away: set the two expressions equal, then move everything to one side.",
        "misconceptionId": "G9-OPSWAP:d19-A"
      },
      {
        "text": "\\(x^{2} − 3x + 2 = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 3x + 2 = 0\\). The constant has the wrong sign: \\(0 − 2 = −2\\).",
        "misconceptionId": "G9-SIGN:d19-B"
      },
      {
        "text": "\\(x^{2} − 3x = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 3x = 0\\). A constant is lost when the terms are moved; collect every number.",
        "misconceptionId": "G9-OTHER:d19-C"
      },
      {
        "text": "\\(x^{2} − 3x − 2 = 0\\)",
        "correct": true,
        "feedback": "Correct. At a meeting point the \\(y\\)-values are equal: \\(x^{2} = 3x + 2\\), so \\(x^{2} − 3x − 2 = 0\\)."
      }
    ],
    "backward": "Solving simultaneous linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d19-A",
        "description": "Chose \\(x^{2} + 3x + 2 = 0\\)",
        "rootCause": "Wrong Operation Substituted — It adds the line's expression instead of taking it away: set the two expressions equal, then move everything to one side.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIGN:d19-B",
        "description": "Chose \\(x^{2} − 3x + 2 = 0\\)",
        "rootCause": "Sign Error (Negative Numbers) — The constant has the wrong sign: \\(0 − 2 = −2\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:d19-C",
        "description": "Chose \\(x^{2} − 3x = 0\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — A constant is lost when the terms are moved; collect every number.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "Factorise \\(x^{2} − 2x − 8\\), then use the roots to find the turning point of \\(y = x^{2} − 2x − 8\\).",
    "options": [
      {
        "text": "(\\(1\\), \\(−9\\))",
        "correct": true,
        "feedback": "Correct. The roots are \\(−2\\) and \\(4\\), so the turning point has \\(x = (−2 + 4) ÷ 2 = 1\\). Then \\(y = −9\\), so the point is (\\(1\\), \\(−9\\))."
      },
      {
        "text": "(\\(4\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(0\\)). That is a root, where \\(y = 0\\); the turning point is halfway between the roots.",
        "misconceptionId": "G9-INTERCEPT:d20-B"
      },
      {
        "text": "(\\(1\\), \\(−8\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(−8\\)). The constant \\(−8\\) is the \\(y\\)-intercept \\((x = 0)\\), not the \\(y\\)-value at the turning point.",
        "misconceptionId": "G9-INTERCEPT:d20-C"
      },
      {
        "text": "(\\(1\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(−5\\)). The \\(x\\)-term has the wrong sign when substituting: \\(−2 × 1 = −2\\).",
        "misconceptionId": "G9-SIGN:d20-D"
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter the gradient of a curve is found, and at a turning point it is zero.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:d20-B",
        "description": "Chose (\\(4\\), \\(0\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is a root, where \\(y = 0\\); the turning point is halfway between the roots.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-INTERCEPT:d20-C",
        "description": "Chose (\\(1\\), \\(−8\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — The constant \\(−8\\) is the \\(y\\)-intercept \\((x = 0)\\), not the \\(y\\)-value at the turning point.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-SIGN:d20-D",
        "description": "Chose (\\(1\\), \\(−5\\))",
        "rootCause": "Sign Error (Negative Numbers) — The \\(x\\)-term has the wrong sign when substituting: \\(−2 × 1 = −2\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "The diagram shows a garden bed as the clear region bounded by three straight edges; everything else is shaded. Which inequalities describe the bed?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 376 400\" width=\"376\" height=\"400\" role=\"img\" aria-label=\"A garden bed drawn on a coordinate grid with x from −2 to 9 and y from −2 to 9; a solid straight line passes through (2, 0) and (2, 1); a broken straight line passes through (0, 0) and (1, 0); a solid straight line passes through (0, 7) and (1, 6); the side of each line away from (4, 2) is shaded, leaving that region clear.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A garden bed drawn on a coordinate grid with x from −2 to 9 and y from −2 to 9; a solid straight line passes through (2, 0) and (2, 1); a broken straight line passes through (0, 0) and (1, 0); a solid straight line passes through (0, 7) and (1, 6); the side of each line away from (4, 2) is shaded, leaving that region clear.</title>\n<text class=\"caption\" x=\"188.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">garden bed</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"58\" x2=\"314\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"58\" x2=\"342\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"342\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"342\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"342\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"342\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"342\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"342\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"342\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"342\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"342\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"342\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"342\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"342\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shade\" points=\"34,366 146,366 146,58 34,58\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<polygon class=\"shade\" points=\"34,366 342,366 342,310 34,310\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<polygon class=\"shade\" points=\"342,366 342,58 34,58\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"310\" x2=\"354\" y2=\"310\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,310 351,305 351,315\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"90\" y1=\"376\" x2=\"90\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"90,40 85,49 95,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"330\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"100\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"62\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"118\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"146\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"174\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"202\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"230\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"258\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"286\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"314\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"342\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"85\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"85\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"85\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"85\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"85\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"85\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"85\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"85\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"85\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"85\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"85\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"origin\" x=\"85\" y=\"325\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"146\" y1=\"366\" x2=\"146\" y2=\"58\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"34\" y1=\"310\" x2=\"342\" y2=\"310\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<line class=\"line\" x1=\"34\" y1=\"58\" x2=\"342\" y2=\"366\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(x &gt; 2\\), \\(x + y ≤ 7\\), \\(y &gt; 0\\)",
        "correct": false,
        "feedback": "Chose \\(x &gt; 2\\), \\(x + y ≤ 7\\), \\(y &gt; 0\\). One sign does not match its line: a solid line needs \\(≤\\) or \\(≥\\), a broken line \\(&lt;\\) or \\(&gt;\\).",
        "misconceptionId": "G9-INEQUALITY:d21-A"
      },
      {
        "text": "\\(x ≥ 2\\), \\(x + y ≥ 7\\), \\(y &gt; 0\\)",
        "correct": false,
        "feedback": "Chose \\(x ≥ 2\\), \\(x + y ≥ 7\\), \\(y &gt; 0\\). One inequality points the wrong way; test a point inside the region in each.",
        "misconceptionId": "G9-INEQUALITY:d21-B"
      },
      {
        "text": "\\(x ≥ 2\\), \\(x + y ≤ 7\\), \\(y &gt; 0\\)",
        "correct": true,
        "feedback": "Correct. Each boundary with its side and style: \\(x ≥ 2\\), \\(x + y ≤ 7\\), \\(y &gt; 0\\)."
      },
      {
        "text": "\\(x ≤ 2\\), \\(x + y ≥ 7\\), \\(y &lt; 0\\)",
        "correct": false,
        "feedback": "Chose \\(x ≤ 2\\), \\(x + y ≥ 7\\), \\(y &lt; 0\\). Every inequality points the wrong way, which describes the shaded side of each line.",
        "misconceptionId": "G9-INEQUALITY:d21-D"
      }
    ],
    "backward": "The gradient and equation of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d21-A",
        "description": "Chose \\(x &gt; 2\\), \\(x + y ≤ 7\\), \\(y &gt; 0\\)",
        "rootCause": "Inequality Direction Reversed — One sign does not match its line: a solid line needs \\(≤\\) or \\(≥\\), a broken line \\(&lt;\\) or \\(&gt;\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d21-B",
        "description": "Chose \\(x ≥ 2\\), \\(x + y ≥ 7\\), \\(y &gt; 0\\)",
        "rootCause": "Inequality Direction Reversed — One inequality points the wrong way; test a point inside the region in each.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d21-D",
        "description": "Chose \\(x ≤ 2\\), \\(x + y ≥ 7\\), \\(y &lt; 0\\)",
        "rootCause": "Inequality Direction Reversed — Every inequality points the wrong way, which describes the shaded side of each line.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "A fete stall makes \\(x\\) badges at a cost of ₹\\(4\\) each and \\(y\\) bookmarks at ₹\\(3\\) each, and can spend less than ₹\\(20\\). Which plan fits?",
    "options": [
      {
        "text": "\\(2\\) badges and \\(2\\) bookmarks",
        "correct": true,
        "feedback": "Correct. The inequality is \\(4x + 3y &lt; 20\\). The plan \\(2\\) and \\(2\\) costs \\(4 × 2 + 3 × 2 =\\) ₹\\(14\\), which fits."
      },
      {
        "text": "\\(9\\) badges and \\(8\\) bookmarks",
        "correct": false,
        "feedback": "Chose \\(9\\) badges and \\(8\\) bookmarks. It costs ₹\\(60\\), which is more than ₹\\(20\\).",
        "misconceptionId": "G9-CONSTRAINT:d22-B"
      },
      {
        "text": "\\(2\\) badges and \\(4\\) bookmarks",
        "correct": false,
        "feedback": "Chose \\(2\\) badges and \\(4\\) bookmarks. It costs exactly ₹\\(20\\), but the cost must be less than ₹\\(20\\).",
        "misconceptionId": "G9-CONSTRAINT:d22-C"
      },
      {
        "text": "\\(5\\) badges and \\(1\\) bookmark",
        "correct": false,
        "feedback": "Chose \\(5\\) badges and \\(1\\) bookmark. It fits only if the two prices are swapped; it really costs ₹\\(23\\).",
        "misconceptionId": "G9-SWAP:d22-D"
      }
    ],
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-CONSTRAINT:d22-B",
        "description": "Chose \\(9\\) badges and \\(8\\) bookmarks",
        "rootCause": "Constraint Not Checked (Optimisation) — It costs ₹\\(60\\), which is more than ₹\\(20\\).",
        "remediation": "Test the chosen plan against every condition (cost, limits, strict or not) before deciding it is the best."
      },
      {
        "misconceptionId": "G9-CONSTRAINT:d22-C",
        "description": "Chose \\(2\\) badges and \\(4\\) bookmarks",
        "rootCause": "Constraint Not Checked (Optimisation) — It costs exactly ₹\\(20\\), but the cost must be less than ₹\\(20\\).",
        "remediation": "Test the chosen plan against every condition (cost, limits, strict or not) before deciding it is the best."
      },
      {
        "misconceptionId": "G9-SWAP:d22-D",
        "description": "Chose \\(5\\) badges and \\(1\\) bookmark",
        "rootCause": "Values Swapped (Order Confused) — It fits only if the two prices are swapped; it really costs ₹\\(23\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "Followers (thousands) grow as F = \\(a × 3^{t}\\), t in weeks. F = \\(81\\) when \\(t = 2\\). What is a?",
    "options": [
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). It subtracts \\(3^{2}\\); the rule multiplies, so divide.",
        "misconceptionId": "G9-WRONGOP:d23-A"
      },
      {
        "text": "\\(\\frac{27}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{27}{2}\\). It divides by \\(3 × 2\\); \\(3^{2}\\) means \\(3\\) multiplied by itself \\(2\\) times.",
        "misconceptionId": "G9-WRONGOP:d23-B"
      },
      {
        "text": "\\(\\frac{81}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{81}{2}\\). It divides by the power \\(2\\); divide by \\(3^{2} = 9\\) instead.",
        "misconceptionId": "G9-INDEX:d23-C"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(81 = a × 3^{2} = a × 9\\), so \\(a = 81 ÷ 9 = 9\\)."
      }
    ],
    "backward": "Squares, cubes and powers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d23-A",
        "description": "Chose \\(72\\)",
        "rootCause": "Wrong Operation Substituted — It subtracts \\(3^{2}\\); the rule multiplies, so divide.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:d23-B",
        "description": "Chose \\(\\frac{27}{2}\\)",
        "rootCause": "Wrong Operation Substituted — It divides by \\(3 × 2\\); \\(3^{2}\\) means \\(3\\) multiplied by itself \\(2\\) times.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INDEX:d23-C",
        "description": "Chose \\(\\frac{81}{2}\\)",
        "rootCause": "Exponent Rule Confused — It divides by the power \\(2\\); divide by \\(3^{2} = 9\\) instead.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "Complete the square for \\(y = x^{2} − 12x + 58\\) and state the minimum value of \\(y\\).",
    "options": [
      {
        "text": "\\(94\\)",
        "correct": false,
        "feedback": "Chose \\(94\\). Completing the square adds and takes away \\(36\\); it is the taking away that is left outside the bracket.",
        "misconceptionId": "G9-QUADRATIC:d24-A"
      },
      {
        "text": "\\(58\\)",
        "correct": false,
        "feedback": "Chose \\(58\\). That is the value at \\(x = 0\\), which is not the lowest point.",
        "misconceptionId": "G9-TURNING:d24-B"
      },
      {
        "text": "\\(22\\)",
        "correct": true,
        "feedback": "Correct. Completing the square: \\(x^{2} − 12x + 58 = (x − 6)^{2} + 22\\). The square is never negative, so the least value is \\(22\\), when \\(x = 6\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That is the \\(x\\)-value where the least value happens; the question asks for the value itself.",
        "misconceptionId": "G9-WRONGQ:d24-D"
      }
    ],
    "backward": "Completing the square, from Chapter 6 (Ch6).",
    "forward": "In a later chapter the gradient of a curve is found, and at a turning point it is zero.",
    "misconceptions": [
      {
        "misconceptionId": "G9-QUADRATIC:d24-A",
        "description": "Chose \\(94\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — Completing the square adds and takes away \\(36\\); it is the taking away that is left outside the bracket.",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      },
      {
        "misconceptionId": "G9-TURNING:d24-B",
        "description": "Chose \\(58\\)",
        "rootCause": "Turning Point Misidentified on a Graph — That is the value at \\(x = 0\\), which is not the lowest point.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-WRONGQ:d24-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Value Reported — That is the \\(x\\)-value where the least value happens; the question asks for the value itself.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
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
    "question": "A patch of moss on a wall covers \\(5\\) cm² and doubles in area every week. After how many weeks does it first cover more than \\(330\\) cm²?",
    "options": [
      {
        "text": "\\(6\\) weeks",
        "correct": false,
        "feedback": "Chose \\(6\\) weeks. After \\(6\\) weeks the amount is \\(320\\), not yet more than \\(330\\); one more step is needed.",
        "misconceptionId": "G9-CONSTRAINT:r1-A"
      },
      {
        "text": "\\(66\\) weeks",
        "correct": false,
        "feedback": "Chose \\(66\\) weeks. It grows by a fixed \\(5\\) each step; the amount is really scaled by \\(2\\) each step.",
        "misconceptionId": "G9-EXPRULE:r1-B"
      },
      {
        "text": "\\(9\\) weeks",
        "correct": false,
        "feedback": "Chose \\(9\\) weeks. It uses \\(n^{2}\\) instead of \\(2^{n}\\); the amount after \\(n\\) steps is \\(5 × 2^{n}\\).",
        "misconceptionId": "G9-WRONGOP:r1-C"
      },
      {
        "text": "\\(7\\) weeks",
        "correct": true,
        "feedback": "Correct. Multiply by \\(2\\) each step: \\(5\\), \\(10\\), \\(20\\), \\(40\\), \\(80\\), \\(160\\), \\(320\\), \\(640\\). The first value over \\(330\\) comes after \\(7\\) weeks."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for using repeated growth to reach a target.",
    "forward": "In a later chapter the steepness of a curve is read as a rate of change, such as a speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-CONSTRAINT:r1-A",
        "description": "Chose \\(6\\) weeks",
        "rootCause": "Constraint Not Checked (Optimisation) — After \\(6\\) weeks the amount is \\(320\\), not yet more than \\(330\\); one more step is needed.",
        "remediation": "Test the chosen plan against every condition (cost, limits, strict or not) before deciding it is the best."
      },
      {
        "misconceptionId": "G9-EXPRULE:r1-B",
        "description": "Chose \\(66\\) weeks",
        "rootCause": "Exponential Growth Rule Misapplied — It grows by a fixed \\(5\\) each step; the amount is really scaled by \\(2\\) each step.",
        "remediation": "Exponential growth multiplies by the same factor each step; the starting value is the number in front and the asymptote gives the constant added."
      },
      {
        "misconceptionId": "G9-WRONGOP:r1-C",
        "description": "Chose \\(9\\) weeks",
        "rootCause": "Wrong Operation Substituted — It uses \\(n^{2}\\) instead of \\(2^{n}\\); the amount after \\(n\\) steps is \\(5 × 2^{n}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "Draw the line with gradient \\(−2\\) through (\\(0\\), \\(3\\)) on the grid. Where does it cross the drawn parabola? Give the \\(x\\)-values.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 684\" width=\"292\" height=\"684\" role=\"img\" aria-label=\"A coordinate grid with x from −2 to 6 and y from −10 to 12; the curve of the quadratic is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −2 to 6 and y from −10 to 12; the curve of the quadratic is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"650\" x2=\"258\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"622\" x2=\"258\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"594\" x2=\"258\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"566\" x2=\"258\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"258\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"258\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"258\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"258\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"258\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"258\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"270\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,370 267,365 267,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"90\" y1=\"660\" x2=\"90\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"90,16 85,25 95,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"100\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"85\" y=\"654\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−10</text>\n<text class=\"yt\" x=\"85\" y=\"626\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"85\" y=\"598\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"85\" y=\"570\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"85\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"85\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"85\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"85\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"85\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"85\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"85\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"85\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"85\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"85\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"85\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"85\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"85\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"85\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"85\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"85\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"85\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"85\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"85\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"55.21,34.00 55.70,38.18 56.40,44.08 57.10,49.94 57.80,55.77 58.50,61.56 59.20,67.32 59.90,73.04 60.60,78.73 61.30,84.38 62.00,90.00 62.70,95.58 63.40,101.13 64.10,106.64 64.80,112.12 65.50,117.56 66.20,122.97 66.90,128.34 67.60,133.68 68.30,138.98 69.00,144.25 69.70,149.48 70.40,154.68 71.10,159.84 71.80,164.97 72.50,170.06 73.20,175.12 73.90,180.14 74.60,185.13 75.30,190.08 76.00,195.00 76.70,199.88 77.40,204.73 78.10,209.54 78.80,214.32 79.50,219.06 80.20,223.77 80.90,228.44 81.60,233.08 82.30,237.68 83.00,242.25 83.70,246.78 84.40,251.28 85.10,255.74 85.80,260.17 86.50,264.56 87.20,268.92 87.90,273.24 88.60,277.53 89.30,281.78 90.00,286.00 90.70,290.18 91.40,294.33 92.10,298.44 92.80,302.52 93.50,306.56 94.20,310.57 94.90,314.54 95.60,318.48 96.30,322.38 97.00,326.25 97.70,330.08 98.40,333.88 99.10,337.64 99.80,341.37 100.50,345.06 101.20,348.72 101.90,352.34 102.60,355.93 103.30,359.48 104.00,363.00 104.70,366.48 105.40,369.93 106.10,373.34 106.80,376.72 107.50,380.06 108.20,383.37 108.90,386.64 109.60,389.88 110.30,393.08 111.00,396.25 111.70,399.38 112.40,402.48 113.10,405.54 113.80,408.57 114.50,411.56 115.20,414.52 115.90,417.44 116.60,420.33 117.30,423.18 118.00,426.00 118.70,428.78 119.40,431.53 120.10,434.24 120.80,436.92 121.50,439.56 122.20,442.17 122.90,444.74 123.60,447.28 124.30,449.78 125.00,452.25 125.70,454.68 126.40,457.08 127.10,459.44 127.80,461.77 128.50,464.06 129.20,466.32 129.90,468.54 130.60,470.73 131.30,472.88 132.00,475.00 132.70,477.08 133.40,479.13 134.10,481.14 134.80,483.12 135.50,485.06 136.20,486.97 136.90,488.84 137.60,490.68 138.30,492.48 139.00,494.25 139.70,495.98 140.40,497.68 141.10,499.34 141.80,500.97 142.50,502.56 143.20,504.12 143.90,505.64 144.60,507.13 145.30,508.58 146.00,510.00 146.70,511.38 147.40,512.73 148.10,514.04 148.80,515.32 149.50,516.56 150.20,517.77 150.90,518.94 151.60,520.08 152.30,521.18 153.00,522.25 153.70,523.28 154.40,524.28 155.10,525.24 155.80,526.17 156.50,527.06 157.20,527.92 157.90,528.74 158.60,529.53 159.30,530.28 160.00,531.00 160.70,531.68 161.40,532.33 162.10,532.94 162.80,533.52 163.50,534.06 164.20,534.57 164.90,535.04 165.60,535.48 166.30,535.88 167.00,536.25 167.70,536.58 168.40,536.88 169.10,537.14 169.80,537.37 170.50,537.56 171.20,537.72 171.90,537.84 172.60,537.93 173.30,537.98 174.00,538.00 174.70,537.98 175.40,537.93 176.10,537.84 176.80,537.72 177.50,537.56 178.20,537.37 178.90,537.14 179.60,536.88 180.30,536.58 181.00,536.25 181.70,535.88 182.40,535.48 183.10,535.04 183.80,534.57 184.50,534.06 185.20,533.52 185.90,532.94 186.60,532.33 187.30,531.68 188.00,531.00 188.70,530.28 189.40,529.53 190.10,528.74 190.80,527.92 191.50,527.06 192.20,526.17 192.90,525.24 193.60,524.28 194.30,523.28 195.00,522.25 195.70,521.18 196.40,520.08 197.10,518.94 197.80,517.77 198.50,516.56 199.20,515.32 199.90,514.04 200.60,512.73 201.30,511.38 202.00,510.00 202.70,508.58 203.40,507.13 204.10,505.64 204.80,504.12 205.50,502.56 206.20,500.97 206.90,499.34 207.60,497.68 208.30,495.98 209.00,494.25 209.70,492.48 210.40,490.68 211.10,488.84 211.80,486.97 212.50,485.06 213.20,483.12 213.90,481.14 214.60,479.13 215.30,477.08 216.00,475.00 216.70,472.88 217.40,470.73 218.10,468.54 218.80,466.32 219.50,464.06 220.20,461.77 220.90,459.44 221.60,457.08 222.30,454.68 223.00,452.25 223.70,449.78 224.40,447.28 225.10,444.74 225.80,442.17 226.50,439.56 227.20,436.92 227.90,434.24 228.60,431.53 229.30,428.78 230.00,426.00 230.70,423.18 231.40,420.33 232.10,417.44 232.80,414.52 233.50,411.56 234.20,408.57 234.90,405.54 235.60,402.48 236.30,399.38 237.00,396.25 237.70,393.08 238.40,389.88 239.10,386.64 239.80,383.37 240.50,380.06 241.20,376.72 241.90,373.34 242.60,369.93 243.30,366.48 244.00,363.00 244.70,359.48 245.40,355.93 246.10,352.34 246.80,348.72 247.50,345.06 248.20,341.37 248.90,337.64 249.60,333.88 250.30,330.08 251.00,326.25 251.70,322.38 252.40,318.48 253.10,314.54 253.80,310.57 254.50,306.56 255.20,302.52 255.90,298.44 256.60,294.33 257.30,290.18 258.00,286.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = \\frac{3}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{3}{2}\\). That is where the line crosses the \\(x\\)-axis, not where it meets the curve.",
        "misconceptionId": "G9-INTERCEPT:r2-A"
      },
      {
        "text": "\\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\). That is the \\(x\\)-value of the curve's turning point, not where the line crosses the curve.",
        "misconceptionId": "G9-INTERCEPT:r2-B"
      },
      {
        "text": "\\(x = −5\\) and \\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = −5\\) and \\(x = 3\\). Those are the heights (\\(y\\)-values) of the meeting points; the question asks for their \\(x\\)-values.",
        "misconceptionId": "G9-WRONGQ:r2-C"
      },
      {
        "text": "\\(x = 0\\) and \\(x = 4\\)",
        "correct": true,
        "feedback": "Correct. The line is \\(y = 3 − 2x\\); drawn on the grid, it meets the curve at two grid points: \\(x = 0\\) and \\(x = 4\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading where a line meets a curve.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:r2-A",
        "description": "Chose \\(x = \\frac{3}{2}\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is where the line crosses the \\(x\\)-axis, not where it meets the curve.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-INTERCEPT:r2-B",
        "description": "Chose \\(x = 3\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is the \\(x\\)-value of the curve's turning point, not where the line crosses the curve.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-WRONGQ:r2-C",
        "description": "Chose \\(x = −5\\) and \\(x = 3\\)",
        "rootCause": "Wrong Value Reported — Those are the heights (\\(y\\)-values) of the meeting points; the question asks for their \\(x\\)-values.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "A ball is thrown along the path \\(h = 15 + 2x − x^{2}\\) (h metres high, \\(x\\) metres along). What are the coordinates of its highest point?",
    "options": [
      {
        "text": "(\\(5\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(0\\)). That is a root, where \\(h = 0\\); the turning point is halfway between the roots.",
        "misconceptionId": "G9-INTERCEPT:r3-A"
      },
      {
        "text": "(\\(1\\), \\(16\\))",
        "correct": true,
        "feedback": "Correct. The roots are \\(−3\\) and \\(5\\), so the turning point has \\(x = (−3 + 5) ÷ 2 = 1\\). Then \\(h = 16\\), so the point is (\\(1\\), \\(16\\))."
      },
      {
        "text": "(\\(4\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(7\\)). It halves the gap between the roots. The midpoint of \\(−3\\) and \\(5\\) is their sum halved, \\(1\\).",
        "misconceptionId": "G9-TURNING:r3-C"
      },
      {
        "text": "(\\(1\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(0\\)). The \\(x\\)-coordinate is right, but the turning point is on the curve, not on the \\(x\\)-axis: substitute \\(x = 1\\) to find h.",
        "misconceptionId": "G9-TURNING:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the turning point from the roots.",
    "forward": "In a later chapter the gradient of a curve is found, and at a turning point it is zero.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:r3-A",
        "description": "Chose (\\(5\\), \\(0\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is a root, where \\(h = 0\\); the turning point is halfway between the roots.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-TURNING:r3-C",
        "description": "Chose (\\(4\\), \\(7\\))",
        "rootCause": "Turning Point Misidentified on a Graph — It halves the gap between the roots.",
        "remediation": "The midpoint of \\(−3\\) and \\(5\\) is their sum halved, \\(1\\)."
      },
      {
        "misconceptionId": "G9-TURNING:r3-D",
        "description": "Chose (\\(1\\), \\(0\\))",
        "rootCause": "Turning Point Misidentified on a Graph — The \\(x\\)-coordinate is right, but the turning point is on the curve, not on the \\(x\\)-axis: substitute \\(x = 1\\) to find h.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "How many points with whole-number coordinates are in the clear triangle? Go row by row, include solid edges and leave out broken edges.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 320\" width=\"320\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with x from −1 to 8 and y from −1 to 8; a broken straight line passes through (1, 0) and (1, 1); a solid straight line passes through (0, 1) and (1, 1); a solid straight line passes through (0, 6) and (1, 5); the side of each line away from (2, 2) is shaded, leaving that region clear.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −1 to 8 and y from −1 to 8; a broken straight line passes through (1, 0) and (1, 1); a solid straight line passes through (0, 1) and (1, 1); a solid straight line passes through (0, 6) and (1, 5); the side of each line away from (2, 2) is shaded, leaving that region clear.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shade\" points=\"34,286 90,286 90,34 34,34\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<polygon class=\"shade\" points=\"34,286 286,286 286,230 34,230\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<polygon class=\"shade\" points=\"258,286 286,286 286,34 34,34 34,62\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"298\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,258 295,253 295,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"296\" x2=\"62\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,16 57,25 67,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"72\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"57\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"57\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"90\" y1=\"286\" x2=\"90\" y2=\"34\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<line class=\"line\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"286\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(15\\) points",
        "correct": false,
        "feedback": "Chose \\(15\\) points. It starts counting at \\(y = 0\\); the region starts at \\(y = 1\\).",
        "misconceptionId": "G9-COUNT:r4-A"
      },
      {
        "text": "\\(10\\) points",
        "correct": true,
        "feedback": "Correct. Row by row: \\(y = 1\\): \\(4\\), \\(y = 2\\): \\(3\\), \\(y = 3\\): \\(2\\), \\(y = 4\\): \\(1\\). Total \\(10\\) points."
      },
      {
        "text": "\\(3\\) points",
        "correct": false,
        "feedback": "Chose \\(3\\) points. It leaves out points on a \\(≤\\) or \\(≥\\) boundary, which are included.",
        "misconceptionId": "G9-INEQUALITY:r4-C"
      },
      {
        "text": "\\(9\\) points",
        "correct": false,
        "feedback": "Chose \\(9\\) points. One row of points is missed; list the points row by row.",
        "misconceptionId": "G9-GRAPHSOLVE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting whole-number points in a region.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:r4-A",
        "description": "Chose \\(15\\) points",
        "rootCause": "Counting Off-By-One — It starts counting at \\(y = 0\\); the region starts at \\(y = 1\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-INEQUALITY:r4-C",
        "description": "Chose \\(3\\) points",
        "rootCause": "Inequality Direction Reversed — It leaves out points on a \\(≤\\) or \\(≥\\) boundary, which are included.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-GRAPHSOLVE:r4-D",
        "description": "Chose \\(9\\) points",
        "rootCause": "Missing Solution When Reading a Graph — One row of points is missed; list the points row by row.",
        "remediation": "Follow the line all the way across the grid and list every crossing; give the x-values of the meeting points."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "For a school trip, an auto-rickshaw (auto) costs ₹\\(200\\) and a minibus ₹\\(1000\\) to hire. Hiring \\(x\\) autos and \\(y\\) minibuses must cost less than ₹\\(3200\\). Which plan fits?",
    "options": [
      {
        "text": "\\(9\\) autos and \\(1\\) minibus",
        "correct": true,
        "feedback": "Correct. The inequality is \\(200x + 1000y &lt; 3200\\). The plan \\(9\\) and \\(1\\) costs \\(200 × 9 + 1000 × 1 =\\) ₹\\(2800\\), which fits."
      },
      {
        "text": "\\(1\\) auto and \\(3\\) minibuses",
        "correct": false,
        "feedback": "Chose \\(1\\) auto and \\(3\\) minibuses. It costs exactly ₹\\(3200\\), but the cost must be less than ₹\\(3200\\).",
        "misconceptionId": "G9-CONSTRAINT:r5-B"
      },
      {
        "text": "\\(5\\) autos and \\(5\\) minibuses",
        "correct": false,
        "feedback": "Chose \\(5\\) autos and \\(5\\) minibuses. It has the same number of items as a plan that works, but these items cost ₹\\(6000\\).",
        "misconceptionId": "G9-CONSTRAINT:r5-C"
      },
      {
        "text": "\\(4\\) autos and \\(5\\) minibuses",
        "correct": false,
        "feedback": "Chose \\(4\\) autos and \\(5\\) minibuses. It costs ₹\\(5800\\), which is more than ₹\\(3200\\).",
        "misconceptionId": "G9-CONSTRAINT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing a plan that meets a money limit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-CONSTRAINT:r5-B",
        "description": "Chose \\(1\\) auto and \\(3\\) minibuses",
        "rootCause": "Constraint Not Checked (Optimisation) — It costs exactly ₹\\(3200\\), but the cost must be less than ₹\\(3200\\).",
        "remediation": "Test the chosen plan against every condition (cost, limits, strict or not) before deciding it is the best."
      },
      {
        "misconceptionId": "G9-CONSTRAINT:r5-C",
        "description": "Chose \\(5\\) autos and \\(5\\) minibuses",
        "rootCause": "Constraint Not Checked (Optimisation) — It has the same number of items as a plan that works, but these items cost ₹\\(6000\\).",
        "remediation": "Test the chosen plan against every condition (cost, limits, strict or not) before deciding it is the best."
      },
      {
        "misconceptionId": "G9-CONSTRAINT:r5-D",
        "description": "Chose \\(4\\) autos and \\(5\\) minibuses",
        "rootCause": "Constraint Not Checked (Optimisation) — It costs ₹\\(5800\\), which is more than ₹\\(3200\\).",
        "remediation": "Test the chosen plan against every condition (cost, limits, strict or not) before deciding it is the best."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "Find a if \\(y = a × 2^{x}\\) goes through (\\(3\\), \\(64\\)).",
    "options": [
      {
        "text": "\\(\\frac{32}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{32}{3}\\). It divides by \\(2 × 3\\); \\(2^{3}\\) means \\(2\\) multiplied by itself \\(3\\) times.",
        "misconceptionId": "G9-WRONGOP:r6-A"
      },
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). It subtracts \\(2^{3}\\); the rule multiplies, so divide.",
        "misconceptionId": "G9-WRONGOP:r6-B"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(64 = a × 2^{3} = a × 8\\), so \\(a = 64 ÷ 8 = 8\\)."
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). It divides by \\(2\\) once; the base is multiplied \\(3\\) times, so divide by \\(2^{3} = 8\\).",
        "misconceptionId": "G9-WRONGOP:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the starting value of an exponential rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r6-A",
        "description": "Chose \\(\\frac{32}{3}\\)",
        "rootCause": "Wrong Operation Substituted — It divides by \\(2 × 3\\); \\(2^{3}\\) means \\(2\\) multiplied by itself \\(3\\) times.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:r6-B",
        "description": "Chose \\(56\\)",
        "rootCause": "Wrong Operation Substituted — It subtracts \\(2^{3}\\); the rule multiplies, so divide.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:r6-D",
        "description": "Chose \\(32\\)",
        "rootCause": "Wrong Operation Substituted — It divides by \\(2\\) once; the base is multiplied \\(3\\) times, so divide by \\(2^{3} = 8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "Two edges of a region lie on \\(y = 2x − 3\\) and \\(y = 9 − x\\). Set the two expressions for \\(y\\) equal to find the corner where they meet.",
    "options": [
      {
        "text": "(\\(\\frac{3}{2}\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(\\frac{3}{2}\\), \\(0\\)). That is where the line \\(y = 2x − 3\\) meets an axis; the corner is on both lines.",
        "misconceptionId": "G9-SIMULT:r7-A"
      },
      {
        "text": "(\\(2\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(7\\)). A sign slips when substituting; substitute one equation into the other carefully, keeping each sign, and solve again.",
        "misconceptionId": "G9-SIGN:r7-B"
      },
      {
        "text": "(\\(0\\), \\(9\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(9\\)). That is where \\(y = 9 − x\\) meets an axis, not where the two lines meet.",
        "misconceptionId": "G9-SIMULT:r7-C"
      },
      {
        "text": "(\\(4\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. Set the two expressions for \\(y\\) equal: \\(2x − 3 = 9 − x\\), so \\(3x = 12\\) and \\(x = 4\\); then \\(y = 5\\). The corner is (\\(4\\), \\(5\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a corner of a region.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r7-A",
        "description": "Chose (\\(\\frac{3}{2}\\), \\(0\\))",
        "rootCause": "Simultaneous Equations Substitution Error — That is where the line \\(y = 2x − 3\\) meets an axis; the corner is on both lines.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIGN:r7-B",
        "description": "Chose (\\(2\\), \\(7\\))",
        "rootCause": "Sign Error (Negative Numbers) — A sign slips when substituting; substitute one equation into the other carefully, keeping each sign, and solve again.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIMULT:r7-C",
        "description": "Chose (\\(0\\), \\(9\\))",
        "rootCause": "Simultaneous Equations Substitution Error — That is where \\(y = 9 − x\\) meets an axis, not where the two lines meet.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "Which equation has as its solutions the \\(x\\)-values where \\(y = x^{2} − 1\\) meets \\(y = x + 2\\)?",
    "options": [
      {
        "text": "\\(x^{2} − x + 3 = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} − x + 3 = 0\\). The constant has the wrong sign: \\(−1 − 2 = −3\\).",
        "misconceptionId": "G9-SIGN:r8-A"
      },
      {
        "text": "\\(x^{2} + x − 3 = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + x − 3 = 0\\). The \\(x\\)-term has the wrong sign: moving \\(x\\) to the left gives \\(−x\\).",
        "misconceptionId": "G9-SIGN:r8-B"
      },
      {
        "text": "\\(x^{2} − x − 3 = 0\\)",
        "correct": true,
        "feedback": "Correct. At a meeting point the \\(y\\)-values are equal: \\(x^{2} − 1 = x + 2\\), so \\(x^{2} − x − 3 = 0\\)."
      },
      {
        "text": "\\(x^{2} + x + 1 = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x^{2} + x + 1 = 0\\). It adds the line's expression instead of taking it away: set the two expressions equal, then move everything to one side.",
        "misconceptionId": "G9-OPSWAP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing the equation solved where a line meets a curve.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r8-A",
        "description": "Chose \\(x^{2} − x + 3 = 0\\)",
        "rootCause": "Sign Error (Negative Numbers) — The constant has the wrong sign: \\(−1 − 2 = −3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:r8-B",
        "description": "Chose \\(x^{2} + x − 3 = 0\\)",
        "rootCause": "Sign Error (Negative Numbers) — The \\(x\\)-term has the wrong sign: moving \\(x\\) to the left gives \\(−x\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OPSWAP:r8-D",
        "description": "Chose \\(x^{2} + x + 1 = 0\\)",
        "rootCause": "Wrong Operation Substituted — It adds the line's expression instead of taking it away: set the two expressions equal, then move everything to one side.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "Given \\(f(x) = 2x^{2} − 4x + c\\) and \\(f(−4) = 7\\), work out c.",
    "options": [
      {
        "text": "\\(−9\\)",
        "correct": false,
        "feedback": "Chose \\(−9\\). The \\(x\\)-term has the wrong sign: \\(−4 × (−4) = 16\\).",
        "misconceptionId": "G9-SIGN:r9-A"
      },
      {
        "text": "\\(−41\\)",
        "correct": true,
        "feedback": "Correct. Substitute: \\(7 = 48 + c\\), so \\(c = 7 − 48 = −41\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). That is the \\(y\\)-value of the point. c is the \\(y\\)-intercept; here \\(x\\) is not \\(0\\), so the other terms count too.",
        "misconceptionId": "G9-INTERCEPT:r9-C"
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). It takes \\((−4)^{2}\\) as \\(−16\\), but a negative number squared is positive: \\((−4)^{2} = 16\\), which changes c.",
        "misconceptionId": "G9-SIGN:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the constant of a quadratic through a point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r9-A",
        "description": "Chose \\(−9\\)",
        "rootCause": "Sign Error (Negative Numbers) — The \\(x\\)-term has the wrong sign: \\(−4 × (−4) = 16\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INTERCEPT:r9-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is the \\(y\\)-value of the point. c is the \\(y\\)-intercept; here \\(x\\) is not \\(0\\), so the other terms count too.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-SIGN:r9-D",
        "description": "Chose \\(23\\)",
        "rootCause": "Sign Error (Negative Numbers) — It takes \\((−4)^{2}\\) as \\(−16\\), but a negative number squared is positive: \\((−4)^{2} = 16\\), which changes c.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "What is the least value of \\(y = x^{2} − 10x + 44\\)?",
    "options": [
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\). That is the value at \\(x = 0\\), which is not the lowest point.",
        "misconceptionId": "G9-TURNING:r10-A"
      },
      {
        "text": "\\(19\\)",
        "correct": true,
        "feedback": "Correct. Completing the square: \\(x^{2} − 10x + 44 = (x − 5)^{2} + 19\\). The square is never negative, so the least value is \\(19\\), when \\(x = 5\\)."
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). That is the square of half the \\(x\\)-coefficient; it must be combined with the constant \\(44\\).",
        "misconceptionId": "G9-DEGREE:r10-C"
      },
      {
        "text": "\\(69\\)",
        "correct": false,
        "feedback": "Chose \\(69\\). Completing the square adds and takes away \\(25\\); it is the taking away that is left outside the bracket.",
        "misconceptionId": "G9-QUADRATIC:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the least or greatest value of a quadratic.",
    "forward": "In a later chapter the gradient of a curve is found, and at a turning point it is zero.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TURNING:r10-A",
        "description": "Chose \\(44\\)",
        "rootCause": "Turning Point Misidentified on a Graph — That is the value at \\(x = 0\\), which is not the lowest point.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-DEGREE:r10-C",
        "description": "Chose \\(25\\)",
        "rootCause": "Coefficient, Term or Degree Misread — That is the square of half the \\(x\\)-coefficient; it must be combined with the constant \\(44\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-QUADRATIC:r10-D",
        "description": "Chose \\(69\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — Completing the square adds and takes away \\(25\\); it is the taking away that is left outside the bracket.",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "The solid line \\(3x + 2y = 12\\) is the edge of a region containing the point (\\(1\\), \\(1\\)). Write the inequality for the region.",
    "options": [
      {
        "text": "\\(y ≤ \\frac{−3x}{2} − 6\\)",
        "correct": false,
        "feedback": "Chose \\(y ≤ \\frac{−3x}{2} − 6\\). The constant has the wrong sign; keep each term's sign as it is in the equation of the line.",
        "misconceptionId": "G9-PARTIAL:r11-A"
      },
      {
        "text": "\\(3x + 2y ≥ 12\\)",
        "correct": false,
        "feedback": "Chose \\(3x + 2y ≥ 12\\). The given point does not satisfy this inequality; it describes the other side.",
        "misconceptionId": "G9-INEQUALITY:r11-B"
      },
      {
        "text": "\\(3x + 2y &lt; 12\\)",
        "correct": false,
        "feedback": "Chose \\(3x + 2y &lt; 12\\). A solid line means \\(≤\\) or \\(≥\\).",
        "misconceptionId": "G9-INEQUALITY:r11-C"
      },
      {
        "text": "\\(3x + 2y ≤ 12\\)",
        "correct": true,
        "feedback": "Correct. Substitute (\\(1\\), \\(1\\)): \\(y = 1\\) and the line gives \\(\\frac{9}{2}\\) there, so the point is below the line. The line is solid: \\(3x + 2y ≤ 12\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for using a point to choose the side of a line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:r11-A",
        "description": "Chose \\(y ≤ \\frac{−3x}{2} − 6\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — The constant has the wrong sign; keep each term's sign as it is in the equation of the line.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-INEQUALITY:r11-B",
        "description": "Chose \\(3x + 2y ≥ 12\\)",
        "rootCause": "Inequality Direction Reversed — The given point does not satisfy this inequality; it describes the other side.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:r11-C",
        "description": "Chose \\(3x + 2y &lt; 12\\)",
        "rootCause": "Inequality Direction Reversed — A solid line means \\(≤\\) or \\(≥\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "A quadratic \\(y = x^{2}\\) + bx + c crosses the \\(x\\)-axis at \\(−6\\) and \\(3\\). What is its equation?",
    "options": [
      {
        "text": "\\(y = x^{2} + 3x + 18\\)",
        "correct": false,
        "feedback": "Chose \\(y = x^{2} + 3x + 18\\). The constant is the product of the roots, \\(−6 × 3 = −18\\).",
        "misconceptionId": "G9-SIMULT:r12-A"
      },
      {
        "text": "\\(y = x^{2} − 18x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = x^{2} − 18x − 3\\). It uses the product of the roots, \\(−18\\), for b and their sum, \\(−3\\), for c. It should be the other way: b is minus the sum and c is the product.",
        "misconceptionId": "G9-SIMULT:r12-B"
      },
      {
        "text": "\\(y = x^{2} − 3x − 18\\)",
        "correct": false,
        "feedback": "Chose \\(y = x^{2} − 3x − 18\\). The brackets use the roots with their signs. A root at \\(x = −6\\) gives the factor \\((x + 6)\\).",
        "misconceptionId": "G9-SIGN:r12-C"
      },
      {
        "text": "\\(y = x^{2} + 3x − 18\\)",
        "correct": true,
        "feedback": "Correct. \\(y = (x + 6)(x − 3) = x^{2} + 3x − 18\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a quadratic from its roots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r12-A",
        "description": "Chose \\(y = x^{2} + 3x + 18\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The constant is the product of the roots, \\(−6 × 3 = −18\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:r12-B",
        "description": "Chose \\(y = x^{2} − 18x − 3\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It uses the product of the roots, \\(−18\\), for b and their sum, \\(−3\\), for c.",
        "remediation": "It should be the other way: b is minus the sum and c is the product."
      },
      {
        "misconceptionId": "G9-SIGN:r12-C",
        "description": "Chose \\(y = x^{2} − 3x − 18\\)",
        "rootCause": "Sign Error (Negative Numbers) — The brackets use the roots with their signs.",
        "remediation": "A root at \\(x = −6\\) gives the factor \\((x + 6)\\)."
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
  title: "Graphs of Curves — Advanced Core",
  subtitle: "Grade 9 · Level 2 · Advanced Core",
  description: "Quadratic, cubic, reciprocal and exponential graphs, solving equations graphically, sketching curves, and regions defined by inequalities — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The diagnostic that follows is not timed, but most questions now take two steps: for example, find the roots and then the turning point, or find k from a point and then use it. Write each step on paper before you choose. Some questions show a coordinate grid: one square is one unit on both axes. In region questions the UNWANTED side of each line is shaded, so the region you want is left clear; a solid line means the line itself is included (≤ or ≥), a broken line means it is not (&lt; or &gt;). Most wrong options come from a common slip, so reading the feedback after each question is part of the work.</p><p>You will meet all six topics, mixed together.</p>",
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
