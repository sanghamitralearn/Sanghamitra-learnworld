// Graphs of Curves — Grade 9, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch09-graphs-of-curves-level-3.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch9GraphsOfCurvesL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-9-graphs-of-curves";
const CHAPTER_NAME = "Graphs of Curves";
const LEVEL = 3;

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
    "question": "A garden water jet follows the curve \\(y = 15 + 2x − x^{2}\\), where \\(y\\) decimetres is its height. What is its height where \\(x = 0\\), the \\(y\\)-intercept?",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). That is where the curve crosses the \\(x\\)-axis \\((y = 0)\\), not the \\(y\\)-axis.",
        "misconceptionId": "G9-INTERCEPT:w1-A"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Adding all the numbers gives \\(y\\) when \\(x = 1\\). The \\(y\\)-axis is \\(x = 0\\).",
        "misconceptionId": "G9-WRONGOP:w1-B"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). That is the number in front of \\(x\\). On the \\(y\\)-axis \\(x = 0\\), so only the constant is left.",
        "misconceptionId": "G9-INCOMPLETE:w1-C"
      },
      {
        "text": "\\(15\\)",
        "correct": true,
        "feedback": "Correct. On the \\(y\\)-axis \\(x = 0\\), so every \\(x\\)-term is \\(0\\) and \\(y = 15\\)."
      }
    ],
    "retryHint": "On the \\(y\\)-axis \\(x = 0\\), so only the constant term is left.",
    "backward": "Reading the output of a function for a given input, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:w1-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is where the curve crosses the \\(x\\)-axis \\((y = 0)\\), not the \\(y\\)-axis.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-WRONGOP:w1-B",
        "description": "Chose \\(16\\)",
        "rootCause": "Wrong Operation Substituted — Adding all the numbers gives \\(y\\) when \\(x = 1\\).",
        "remediation": "The \\(y\\)-axis is \\(x = 0\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w1-C",
        "description": "Chose \\(2\\)",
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
    "question": "Find the \\(y\\)-intercept of \\(y = 3(x − 2)(x + 4)\\).",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). It adds the numbers in the brackets. At \\(x = 0\\) the brackets are multiplied.",
        "misconceptionId": "G9-WRONGOP:w2-A"
      },
      {
        "text": "\\(−24\\)",
        "correct": true,
        "feedback": "Correct. Put \\(x = 0\\): \\(3 × (−2) × 4 = −24\\)."
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). The sign is wrong: multiply the bracket values with their signs.",
        "misconceptionId": "G9-SIGN:w2-C"
      },
      {
        "text": "\\(−8\\)",
        "correct": false,
        "feedback": "Chose \\(−8\\). The \\(3\\) in front is left out; it multiplies too.",
        "misconceptionId": "G9-INCOMPLETE:w2-D"
      }
    ],
    "retryHint": "Put \\(x = 0\\) and multiply the bracket values.",
    "backward": "Calculating with negative numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w2-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Operation Substituted — It adds the numbers in the brackets.",
        "remediation": "At \\(x = 0\\) the brackets are multiplied."
      },
      {
        "misconceptionId": "G9-SIGN:w2-C",
        "description": "Chose \\(24\\)",
        "rootCause": "Sign Error (Negative Numbers) — The sign is wrong: multiply the bracket values with their signs.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w2-D",
        "description": "Chose \\(−8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The \\(3\\) in front is left out; it multiplies too.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "A table of values is being made for \\(y = x^{3} + x^{2} − 1\\). What is the value of \\(y\\) when \\(x = −3\\)?",
    "options": [
      {
        "text": "\\(−18\\)",
        "correct": false,
        "feedback": "Chose \\(−18\\). One term of the expression is left out; every term must be worked out and added.",
        "misconceptionId": "G9-PARTIAL:w3-A"
      },
      {
        "text": "\\(−19\\)",
        "correct": true,
        "feedback": "Correct. \\((−3)^{3} = −27\\); \\((−3)^{2} = 9\\); the constant is \\(−1\\). Adding: \\(y = −19\\)."
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). A negative number cubed stays negative: \\((−3)^{3} = −27\\).",
        "misconceptionId": "G9-SIGN:w3-C"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). It squares \\(x\\) where the term is \\(x^{3}\\): \\((−3)^{3} = −27\\).",
        "misconceptionId": "G9-OTHER:w3-D"
      }
    ],
    "retryHint": "Cube the \\(x\\)-value (a negative cubed stays negative), then work out every term.",
    "backward": "Squares, cubes and powers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:w3-A",
        "description": "Chose \\(−18\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — One term of the expression is left out; every term must be worked out and added.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-SIGN:w3-C",
        "description": "Chose \\(35\\)",
        "rootCause": "Sign Error (Negative Numbers) — A negative number cubed stays negative: \\((−3)^{3} = −27\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-OTHER:w3-D",
        "description": "Chose \\(17\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It squares \\(x\\) where the term is \\(x^{3}\\): \\((−3)^{3} = −27\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "The region \\(y ≤ 4 − x\\) is shown on a grid by shading the unwanted side. How is the boundary drawn, and which side is shaded?",
    "options": [
      {
        "text": "Solid line, shade above",
        "correct": true,
        "feedback": "Correct. \\(≤\\) includes the boundary, so the line is solid. The wanted points are below, so shade above."
      },
      {
        "text": "Broken line, shade below",
        "correct": false,
        "feedback": "Chose Broken line, shade below. Both are wrong: the line must be solid (\\(≤\\) or \\(≥\\)), and the shading goes on the side where the inequality is false.",
        "misconceptionId": "G9-INEQUALITY:w4-B"
      },
      {
        "text": "Broken line, shade above",
        "correct": false,
        "feedback": "Chose Broken line, shade above. The line style is wrong: \\(≤\\) and \\(≥\\) use a solid line, because points on the line are included.",
        "misconceptionId": "G9-INEQUALITY:w4-C"
      },
      {
        "text": "Solid line, shade below",
        "correct": false,
        "feedback": "Chose Solid line, shade below. That shades the wanted side. The convention here is to shade the side that is NOT wanted and leave the region clear.",
        "misconceptionId": "G9-REGION:w4-D"
      }
    ],
    "retryHint": "Broken line for \\(&lt;\\) and \\(&gt;\\), solid for \\(≤\\) and \\(≥\\); shade the side you do NOT want.",
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:w4-B",
        "description": "Chose Broken line, shade below",
        "rootCause": "Inequality Direction Reversed — Both are wrong: the line must be solid (\\(≤\\) or \\(≥\\)), and the shading goes on the side where the inequality is false.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:w4-C",
        "description": "Chose Broken line, shade above",
        "rootCause": "Inequality Direction Reversed — The line style is wrong: \\(≤\\) and \\(≥\\) use a solid line, because points on the line are included.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-REGION:w4-D",
        "description": "Chose Solid line, shade below",
        "rootCause": "Inequality Region Shading Convention Confused — That shades the wanted side.",
        "remediation": "The convention here is to shade the side that is NOT wanted and leave the region clear."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "A dive is graphed as height h metres against time t seconds. Exactly how high is the diver \\(1\\) second after leaving the board?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 264 344\" width=\"264\" height=\"344\" role=\"img\" aria-label=\"A diver's path drawn on a coordinate grid with t from −1 to 6 and h from −1 to 8; the curve of the diver's path is drawn for t from 0 to 5.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A diver's path drawn on a coordinate grid with t from −1 to 6 and h from −1 to 8; the curve of the diver's path is drawn for t from 0 to 5.</title>\n<text class=\"caption\" x=\"132.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">diver's path</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"230\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"230\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"230\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"230\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"230\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"230\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"230\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"230\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"230\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"230\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"282\" x2=\"242\" y2=\"282\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"248,282 239,277 239,287\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"320\" x2=\"62\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,40 57,49 67,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"246\" y=\"302\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t</text>\n<text class=\"axis-name\" x=\"72\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">h</text>\n<text class=\"xt\" x=\"34\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"230\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"57\" y=\"297\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"62.00,282.00 62.70,278.52 63.40,275.07 64.10,271.66 64.80,268.28 65.50,264.94 66.20,261.63 66.90,258.36 67.60,255.12 68.30,251.92 69.00,248.75 69.70,245.62 70.40,242.52 71.10,239.46 71.80,236.43 72.50,233.44 73.20,230.48 73.90,227.56 74.60,224.67 75.30,221.82 76.00,219.00 76.70,216.22 77.40,213.47 78.10,210.76 78.80,208.08 79.50,205.44 80.20,202.83 80.90,200.26 81.60,197.72 82.30,195.22 83.00,192.75 83.70,190.32 84.40,187.92 85.10,185.56 85.80,183.23 86.50,180.94 87.20,178.68 87.90,176.46 88.60,174.27 89.30,172.12 90.00,170.00 90.70,167.92 91.40,165.87 92.10,163.86 92.80,161.88 93.50,159.94 94.20,158.03 94.90,156.16 95.60,154.32 96.30,152.52 97.00,150.75 97.70,149.02 98.40,147.32 99.10,145.66 99.80,144.03 100.50,142.44 101.20,140.88 101.90,139.36 102.60,137.87 103.30,136.42 104.00,135.00 104.70,133.62 105.40,132.27 106.10,130.96 106.80,129.68 107.50,128.44 108.20,127.23 108.90,126.06 109.60,124.92 110.30,123.82 111.00,122.75 111.70,121.72 112.40,120.72 113.10,119.76 113.80,118.83 114.50,117.94 115.20,117.08 115.90,116.26 116.60,115.47 117.30,114.72 118.00,114.00 118.70,113.32 119.40,112.67 120.10,112.06 120.80,111.48 121.50,110.94 122.20,110.43 122.90,109.96 123.60,109.52 124.30,109.12 125.00,108.75 125.70,108.42 126.40,108.12 127.10,107.86 127.80,107.63 128.50,107.44 129.20,107.28 129.90,107.16 130.60,107.07 131.30,107.02 132.00,107.00 132.70,107.02 133.40,107.07 134.10,107.16 134.80,107.28 135.50,107.44 136.20,107.63 136.90,107.86 137.60,108.12 138.30,108.42 139.00,108.75 139.70,109.12 140.40,109.52 141.10,109.96 141.80,110.43 142.50,110.94 143.20,111.48 143.90,112.06 144.60,112.67 145.30,113.32 146.00,114.00 146.70,114.72 147.40,115.47 148.10,116.26 148.80,117.08 149.50,117.94 150.20,118.83 150.90,119.76 151.60,120.72 152.30,121.72 153.00,122.75 153.70,123.82 154.40,124.92 155.10,126.06 155.80,127.23 156.50,128.44 157.20,129.68 157.90,130.96 158.60,132.27 159.30,133.62 160.00,135.00 160.70,136.42 161.40,137.87 162.10,139.36 162.80,140.88 163.50,142.44 164.20,144.03 164.90,145.66 165.60,147.32 166.30,149.02 167.00,150.75 167.70,152.52 168.40,154.32 169.10,156.16 169.80,158.03 170.50,159.94 171.20,161.88 171.90,163.86 172.60,165.87 173.30,167.92 174.00,170.00 174.70,172.12 175.40,174.27 176.10,176.46 176.80,178.68 177.50,180.94 178.20,183.23 178.90,185.56 179.60,187.92 180.30,190.32 181.00,192.75 181.70,195.22 182.40,197.72 183.10,200.26 183.80,202.83 184.50,205.44 185.20,208.08 185.90,210.76 186.60,213.47 187.30,216.22 188.00,219.00 188.70,221.82 189.40,224.67 190.10,227.56 190.80,230.48 191.50,233.44 192.20,236.43 192.90,239.46 193.60,242.52 194.30,245.62 195.00,248.75 195.70,251.92 196.40,255.12 197.10,258.36 197.80,261.63 198.50,264.94 199.20,268.28 199.90,271.66 200.60,275.07 201.30,278.52 202.00,282.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). It reads one grid line away from the curve; follow the grid line exactly to the axis.",
        "misconceptionId": "G9-GRAPHREAD:w5-A"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). That is the given value read back off the other axis. Go up (or down) from the given value to the curve, then across to read the answer.",
        "misconceptionId": "G9-GRAPHREAD:w5-B"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. Up (or down) from \\(t = 1\\) to the curve, then across to the axis: the value is \\(4\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). It counts each square as \\(2\\) units; on this grid one square is one unit.",
        "misconceptionId": "G9-GRAPHREAD:w5-D"
      }
    ],
    "retryHint": "Go up or down from the given value to the curve, then across to the other axis.",
    "backward": "Reading the output of a function for a given input, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHREAD:w5-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads one grid line away from the curve; follow the grid line exactly to the axis.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w5-B",
        "description": "Chose \\(1\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — That is the given value read back off the other axis.",
        "remediation": "Go up (or down) from the given value to the curve, then across to read the answer."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w5-D",
        "description": "Chose \\(8\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — It counts each square as \\(2\\) units; on this grid one square is one unit.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "Two vertical lines bound a clear strip and the rest of the grid is shaded. Write the strip as inequalities in \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 292\" width=\"292\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 2 and y from −4 to 4; a solid straight line passes through (−4, 0) and (−4, 1); a broken straight line passes through (0, 0) and (0, 1); the side of each line away from (−2, 3) is shaded, leaving that region clear.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 2 and y from −4 to 4; a solid straight line passes through (−4, 0) and (−4, 1); a broken straight line passes through (0, 0) and (0, 1); the side of each line away from (−2, 3) is shaded, leaving that region clear.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shade\" points=\"34,258 90,258 90,34 34,34\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<polygon class=\"shade\" points=\"202,258 258,258 258,34 202,34\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"146\" x2=\"270\" y2=\"146\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,146 267,141 267,151\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"268\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"166\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"origin\" x=\"197\" y=\"161\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"90\" y1=\"258\" x2=\"90\" y2=\"34\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"202\" y1=\"258\" x2=\"202\" y2=\"34\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(x ≥ −4\\)",
        "correct": false,
        "feedback": "Chose \\(x ≥ −4\\). Only one boundary is used; the strip is between two lines, so both are needed.",
        "misconceptionId": "G9-PARTIAL:w6-A"
      },
      {
        "text": "\\(−4 ≤ x &lt; 0\\)",
        "correct": true,
        "feedback": "Correct. The strip lies between \\(x = −4\\) (solid) and \\(x = 0\\) (broken): \\(−4 ≤ x &lt; 0\\)."
      },
      {
        "text": "\\(−4 &lt; x ≤ 0\\)",
        "correct": false,
        "feedback": "Chose \\(−4 &lt; x ≤ 0\\). The solid and broken lines are mixed up: solid means \\(≤\\), broken means \\(&lt;\\).",
        "misconceptionId": "G9-INEQUALITY:w6-C"
      },
      {
        "text": "\\(−4 ≤ y &lt; 0\\)",
        "correct": false,
        "feedback": "Chose \\(−4 ≤ y &lt; 0\\). The lines are vertical, \\(x = −4\\) and \\(x = 0\\), so the inequalities are about \\(x\\).",
        "misconceptionId": "G9-INEQUALITY:w6-D"
      }
    ],
    "retryHint": "Write one inequality for each line; solid \\(≤\\), broken \\(&lt;\\).",
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:w6-A",
        "description": "Chose \\(x ≥ −4\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Only one boundary is used; the strip is between two lines, so both are needed.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-INEQUALITY:w6-C",
        "description": "Chose \\(−4 &lt; x ≤ 0\\)",
        "rootCause": "Inequality Direction Reversed — The solid and broken lines are mixed up: solid means \\(≤\\), broken means \\(&lt;\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:w6-D",
        "description": "Chose \\(−4 ≤ y &lt; 0\\)",
        "rootCause": "Inequality Direction Reversed — The lines are vertical, \\(x = −4\\) and \\(x = 0\\), so the inequalities are about \\(x\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "A bridge curve is drawn on the grid; the road is the \\(x\\)-axis. Where does the curve meet the road?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 260\" width=\"320\" height=\"260\" role=\"img\" aria-label=\"A bridge curve over a road drawn on a coordinate grid with x from −2 to 7 and y from −1 to 5; the curve of the quadratic is drawn for x from 1 to 5.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A bridge curve over a road drawn on a coordinate grid with x from −2 to 7 and y from −1 to 5; the curve of the quadratic is drawn for x from 1 to 5.</title>\n<text class=\"caption\" x=\"160.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">bridge curve over a road</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"286\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"286\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"286\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"286\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"286\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"286\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"286\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"198\" x2=\"298\" y2=\"198\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,198 295,193 295,203\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"90\" y1=\"236\" x2=\"90\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"90,40 85,49 95,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"218\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"100\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"62\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"118\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"146\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"174\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"202\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"230\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"258\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"286\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"85\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"85\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"85\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"85\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"85\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"85\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"85\" y=\"213\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"118.00,198.00 118.70,195.22 119.40,192.47 120.10,189.76 120.80,187.08 121.50,184.44 122.20,181.83 122.90,179.26 123.60,176.72 124.30,174.22 125.00,171.75 125.70,169.32 126.40,166.92 127.10,164.56 127.80,162.23 128.50,159.94 129.20,157.68 129.90,155.46 130.60,153.27 131.30,151.12 132.00,149.00 132.70,146.92 133.40,144.87 134.10,142.86 134.80,140.88 135.50,138.94 136.20,137.03 136.90,135.16 137.60,133.32 138.30,131.52 139.00,129.75 139.70,128.02 140.40,126.32 141.10,124.66 141.80,123.03 142.50,121.44 143.20,119.88 143.90,118.36 144.60,116.87 145.30,115.42 146.00,114.00 146.70,112.62 147.40,111.27 148.10,109.96 148.80,108.68 149.50,107.44 150.20,106.23 150.90,105.06 151.60,103.92 152.30,102.82 153.00,101.75 153.70,100.72 154.40,99.72 155.10,98.76 155.80,97.83 156.50,96.94 157.20,96.08 157.90,95.26 158.60,94.47 159.30,93.72 160.00,93.00 160.70,92.32 161.40,91.67 162.10,91.06 162.80,90.48 163.50,89.94 164.20,89.43 164.90,88.96 165.60,88.52 166.30,88.12 167.00,87.75 167.70,87.42 168.40,87.12 169.10,86.86 169.80,86.63 170.50,86.44 171.20,86.28 171.90,86.16 172.60,86.07 173.30,86.02 174.00,86.00 174.70,86.02 175.40,86.07 176.10,86.16 176.80,86.28 177.50,86.44 178.20,86.63 178.90,86.86 179.60,87.12 180.30,87.42 181.00,87.75 181.70,88.12 182.40,88.52 183.10,88.96 183.80,89.43 184.50,89.94 185.20,90.48 185.90,91.06 186.60,91.67 187.30,92.32 188.00,93.00 188.70,93.72 189.40,94.47 190.10,95.26 190.80,96.08 191.50,96.94 192.20,97.83 192.90,98.76 193.60,99.72 194.30,100.72 195.00,101.75 195.70,102.82 196.40,103.92 197.10,105.06 197.80,106.23 198.50,107.44 199.20,108.68 199.90,109.96 200.60,111.27 201.30,112.62 202.00,114.00 202.70,115.42 203.40,116.87 204.10,118.36 204.80,119.88 205.50,121.44 206.20,123.03 206.90,124.66 207.60,126.32 208.30,128.02 209.00,129.75 209.70,131.52 210.40,133.32 211.10,135.16 211.80,137.03 212.50,138.94 213.20,140.88 213.90,142.86 214.60,144.87 215.30,146.92 216.00,149.00 216.70,151.12 217.40,153.27 218.10,155.46 218.80,157.68 219.50,159.94 220.20,162.23 220.90,164.56 221.60,166.92 222.30,169.32 223.00,171.75 223.70,174.22 224.40,176.72 225.10,179.26 225.80,181.83 226.50,184.44 227.20,187.08 227.90,189.76 228.60,192.47 229.30,195.22 230.00,198.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 1\\) and \\(x = 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\) and \\(x = 6\\). One value is read one grid line away. Count the squares from the origin along the \\(x\\)-axis.",
        "misconceptionId": "G9-COUNT:w7-A"
      },
      {
        "text": "\\(x = 0\\) and \\(x = 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = 0\\) and \\(x = 5\\). The left crossing is misread by one grid square; follow the curve down to the \\(x\\)-axis and read the grid line it meets.",
        "misconceptionId": "G9-GRAPHREAD:w7-B"
      },
      {
        "text": "\\(x = 1\\) and \\(x = 5\\)",
        "correct": true,
        "feedback": "Correct. The roots are where \\(y = 0\\), where the curve crosses the \\(x\\)-axis: \\(x = 1\\) and \\(x = 5\\)."
      },
      {
        "text": "\\(x = 3\\) and \\(x = 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\) and \\(x = 5\\). One value is the \\(x\\)-coordinate of the turning point; the curve does not cross the \\(x\\)-axis there.",
        "misconceptionId": "G9-TURNING:w7-D"
      }
    ],
    "retryHint": "The roots are where the curve crosses the \\(x\\)-axis, where \\(y = 0\\).",
    "backward": "Reading the output of a function for a given input, from Stage 9 (S9-Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:w7-A",
        "description": "Chose \\(x = 1\\) and \\(x = 6\\)",
        "rootCause": "Counting Off-By-One — One value is read one grid line away.",
        "remediation": "Count the squares from the origin along the \\(x\\)-axis."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w7-B",
        "description": "Chose \\(x = 0\\) and \\(x = 5\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — The left crossing is misread by one grid square; follow the curve down to the \\(x\\)-axis and read the grid line it meets.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-TURNING:w7-D",
        "description": "Chose \\(x = 3\\) and \\(x = 5\\)",
        "rootCause": "Turning Point Misidentified on a Graph — One value is the \\(x\\)-coordinate of the turning point; the curve does not cross the \\(x\\)-axis there.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "Which describes the ends of the graph of \\(y = x^{3} − 4x\\), far to the left and far to the right?",
    "options": [
      {
        "text": "down on the left, up on the right",
        "correct": true,
        "feedback": "Correct. For large \\(x\\) the \\(x^{3}\\) term wins. It is positive, so the graph goes down on the left, up on the right."
      },
      {
        "text": "down at both ends",
        "correct": false,
        "feedback": "Chose down at both ends. Both ends down is a ∩ quadratic; a cubic's ends go opposite ways.",
        "misconceptionId": "G9-QUADRATIC:w8-B"
      },
      {
        "text": "up at both ends",
        "correct": false,
        "feedback": "Chose up at both ends. Both ends up is a ∪ quadratic. For a cubic, \\(x^{3}\\) is negative for large negative \\(x\\), so the two ends go opposite ways.",
        "misconceptionId": "G9-QUADRATIC:w8-C"
      },
      {
        "text": "up on the left, down on the right",
        "correct": false,
        "feedback": "Chose up on the left, down on the right. That is the shape when the \\(x^{3}\\) term is negative; here it is positive.",
        "misconceptionId": "G9-SIGN:w8-D"
      }
    ],
    "retryHint": "For large \\(x\\) the \\(x^{3}\\) term wins; its sign tells you which way each end goes.",
    "backward": "Squares, cubes and powers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-QUADRATIC:w8-B",
        "description": "Chose down at both ends",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — Both ends down is a ∩ quadratic; a cubic's ends go opposite ways.",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      },
      {
        "misconceptionId": "G9-QUADRATIC:w8-C",
        "description": "Chose up at both ends",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — Both ends up is a ∪ quadratic.",
        "remediation": "For a cubic, \\(x^{3}\\) is negative for large negative \\(x\\), so the two ends go opposite ways."
      },
      {
        "misconceptionId": "G9-SIGN:w8-D",
        "description": "Chose up on the left, down on the right",
        "rootCause": "Sign Error (Negative Numbers) — That is the shape when the \\(x^{3}\\) term is negative; here it is positive.",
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
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "N, the number of followers in thousands after t weeks, is \\(7\\), \\(21\\), \\(63\\), \\(189\\) for weeks \\(0\\) to \\(3\\). Which rule gives N?",
    "options": [
      {
        "text": "N = \\(14t + 7\\)",
        "correct": false,
        "feedback": "Chose N = \\(14t + 7\\). A straight-line rule fits the first two values but not the rest: here N is multiplied, not added to, at each step.",
        "misconceptionId": "G9-PARTIAL:d1-A"
      },
      {
        "text": "N = \\(21 × 3^{t}\\)",
        "correct": false,
        "feedback": "Chose N = \\(21 × 3^{t}\\). Right factor, but the value at \\(t = 0\\) is \\(7\\), so the number in front is \\(7\\).",
        "misconceptionId": "G9-EXPRULE:d1-B"
      },
      {
        "text": "N = \\(7 × 3^{t}\\)",
        "correct": true,
        "feedback": "Correct. Each step scales the value by \\(3\\) and the starting value is \\(7\\), so the rule is N = \\(7 × 3^{t}\\)."
      },
      {
        "text": "N = \\(7 × 2^{t}\\)",
        "correct": false,
        "feedback": "Chose N = \\(7 × 2^{t}\\). Right type of rule, wrong number: check the factor between columns.",
        "misconceptionId": "G9-EXPRULE:d1-D"
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d1-A",
        "description": "Chose N = \\(14t + 7\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — A straight-line rule fits the first two values but not the rest: here N is multiplied, not added to, at each step.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-EXPRULE:d1-B",
        "description": "Chose N = \\(21 × 3^{t}\\)",
        "rootCause": "Exponential Growth Rule Misapplied — Right factor, but the value at \\(t = 0\\) is \\(7\\), so the number in front is \\(7\\).",
        "remediation": "Exponential growth multiplies by the same factor each step; the starting value is the number in front and the asymptote gives the constant added."
      },
      {
        "misconceptionId": "G9-EXPRULE:d1-D",
        "description": "Chose N = \\(7 × 2^{t}\\)",
        "rootCause": "Exponential Growth Rule Misapplied — Right type of rule, wrong number: check the factor between columns.",
        "remediation": "Exponential growth multiplies by the same factor each step; the starting value is the number in front and the asymptote gives the constant added."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "Make your own table of values for \\(y = x^{3} − 3x − 6\\) from \\(x = 0\\) to \\(x = 4\\). Between which two consecutive whole numbers is the solution of \\(x^{3} − 3x − 6 = 0\\)?",
    "options": [
      {
        "text": "between \\(2\\) and \\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(y\\) is \\(−4\\) at \\(x = 2\\) and \\(12\\) at \\(x = 3\\): it changes sign, so a root lies between \\(2\\) and \\(3\\)."
      },
      {
        "text": "between \\(1\\) and \\(2\\)",
        "correct": false,
        "feedback": "Chose between \\(1\\) and \\(2\\). Between those two whole numbers \\(y\\) keeps the same sign, so no root is crossed there; a root lies where the sign of \\(y\\) changes.",
        "misconceptionId": "G9-NUMSET:d2-B"
      },
      {
        "text": "between \\(3\\) and \\(4\\)",
        "correct": false,
        "feedback": "Chose between \\(3\\) and \\(4\\). \\(y\\) does not change sign there, so the curve does not cross the \\(x\\)-axis between those numbers.",
        "misconceptionId": "G9-SIGN:d2-C"
      },
      {
        "text": "between \\(0\\) and \\(1\\)",
        "correct": false,
        "feedback": "Chose between \\(0\\) and \\(1\\). It assumes the root comes straight after \\(x = 0\\) without checking; work out \\(y\\) at each whole number and find where the sign changes.",
        "misconceptionId": "G9-NUMSET:d2-D"
      }
    ],
    "backward": "Calculating with negative numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d2-B",
        "description": "Chose between \\(1\\) and \\(2\\)",
        "rootCause": "Number Set Classification Confused — Between those two whole numbers \\(y\\) keeps the same sign, so no root is crossed there; a root lies where the sign of \\(y\\) changes.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-SIGN:d2-C",
        "description": "Chose between \\(3\\) and \\(4\\)",
        "rootCause": "Sign Error (Negative Numbers) — \\(y\\) does not change sign there, so the curve does not cross the \\(x\\)-axis between those numbers.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-NUMSET:d2-D",
        "description": "Chose between \\(0\\) and \\(1\\)",
        "rootCause": "Number Set Classification Confused — It assumes the root comes straight after \\(x = 0\\) without checking; work out \\(y\\) at each whole number and find where the sign changes.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "The broken line \\(−3x + 3y = 6\\) is drawn and its unwanted side shaded. Write the inequality for the clear side in the form \\(y\\) \\(&lt;\\) mx + c or \\(y\\) \\(&gt;\\) mx + c (with \\(≤\\) or \\(≥\\) if needed).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 404\" width=\"404\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −6 to 6; a broken straight line labelled −3x + 3y = 6 passes through (0, 2) and (1, 3); the side of that line away from (0, 3) is shaded.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −6 to 6; a broken straight line labelled −3x + 3y = 6 passes through (0, 2) and (1, 3); the side of that line away from (0, 3) is shaded.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shade\" points=\"34,370 370,370 370,34 314,34 34,314\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"382\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,202 379,197 379,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"380\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"197\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"34\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"40\" y=\"328\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#006eb8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3x + 3y = 6</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y &gt; 3x + 6\\)",
        "correct": false,
        "feedback": "Chose \\(y &gt; 3x + 6\\). It moves the \\(x\\)-term across but does not divide by \\(3\\): \\(−3x + 3y = 6\\) gives \\(y = x + 2\\).",
        "misconceptionId": "G9-SIMULT:d3-A"
      },
      {
        "text": "\\(y &gt; x + 2\\)",
        "correct": true,
        "feedback": "Correct. \\(−3x + 3y = 6\\) rearranges to \\(y = x + 2\\). The line crosses the \\(y\\)-axis at \\(2\\) with gradient \\(1\\), so it is \\(y = x + 2\\); it is broken, and the clear side is above: \\(y &gt; x + 2\\)."
      },
      {
        "text": "\\(y &gt; x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(y &gt; x − 2\\). The intercept has the wrong sign: the line crosses the \\(y\\)-axis at \\(2\\).",
        "misconceptionId": "G9-SIGN:d3-C"
      },
      {
        "text": "\\(y ≥ x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y ≥ x + 2\\). A broken line means \\(&lt;\\) or \\(&gt;\\).",
        "misconceptionId": "G9-INEQUALITY:d3-D"
      }
    ],
    "backward": "The gradient and equation of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d3-A",
        "description": "Chose \\(y &gt; 3x + 6\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It moves the \\(x\\)-term across but does not divide by \\(3\\): \\(−3x + 3y = 6\\) gives \\(y = x + 2\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIGN:d3-C",
        "description": "Chose \\(y &gt; x − 2\\)",
        "rootCause": "Sign Error (Negative Numbers) — The intercept has the wrong sign: the line crosses the \\(y\\)-axis at \\(2\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d3-D",
        "description": "Chose \\(y ≥ x + 2\\)",
        "rootCause": "Inequality Direction Reversed — A broken line means \\(&lt;\\) or \\(&gt;\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "The graph of \\(y = x^{2}\\) + bx + c crosses the \\(x\\)-axis at \\(x = −3\\) and has the line \\(x = −1\\) as its line of symmetry. What is its equation?",
    "options": [
      {
        "text": "\\(y = x^{2} + 2x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = x^{2} + 2x + 3\\). The constant is the product of the roots, \\(−3 × 1 = −3\\).",
        "misconceptionId": "G9-SIMULT:d4-A"
      },
      {
        "text": "\\(y = x^{2} − 2x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = x^{2} − 2x − 3\\). The brackets use the roots with their signs. A root at \\(x = −3\\) gives the factor \\((x + 3)\\).",
        "misconceptionId": "G9-SIGN:d4-B"
      },
      {
        "text": "\\(y = x^{2} + 2x − 3\\)",
        "correct": true,
        "feedback": "Correct. By symmetry the other root is \\(2 × (−1) − (−3) = 1\\). \\(y = (x + 3)(x − 1) = x^{2} + 2x − 3\\)."
      },
      {
        "text": "\\(y = x^{2} − 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = x^{2} − 3\\). The middle term is lost when expanding: \\((x + 3)(x − 1)\\) has an \\(x\\)-term.",
        "misconceptionId": "G9-MIDDLE:d4-D"
      }
    ],
    "backward": "Factorising quadratic expressions, from Chapter 2 (Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d4-A",
        "description": "Chose \\(y = x^{2} + 2x + 3\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The constant is the product of the roots, \\(−3 × 1 = −3\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIGN:d4-B",
        "description": "Chose \\(y = x^{2} − 2x − 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — The brackets use the roots with their signs.",
        "remediation": "A root at \\(x = −3\\) gives the factor \\((x + 3)\\)."
      },
      {
        "misconceptionId": "G9-MIDDLE:d4-D",
        "description": "Chose \\(y = x^{2} − 3\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — The middle term is lost when expanding: \\((x + 3)(x − 1)\\) has an \\(x\\)-term.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "\\(y = x^{2}\\) + bx + c is symmetric about \\(x = −2\\) and goes through (\\(4\\), \\(−3\\)). What is c?",
    "options": [
      {
        "text": "\\(−19\\)",
        "correct": false,
        "feedback": "Chose \\(−19\\). The \\(x\\)-term \\(4 × 4 = 16\\) is left out.",
        "misconceptionId": "G9-INCOMPLETE:d5-A"
      },
      {
        "text": "\\(−35\\)",
        "correct": true,
        "feedback": "Correct. The line of symmetry \\(x = −2\\) gives \\(b = −2 × (−2) = 4\\). Substitute: \\(−3 = 32 + c\\), so \\(c = −3 − 32 = −35\\)."
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\). That is the \\(y\\)-value of the point. c is the \\(y\\)-intercept; here \\(x\\) is not \\(0\\), so the other terms count too.",
        "misconceptionId": "G9-INTERCEPT:d5-C"
      },
      {
        "text": "\\(29\\)",
        "correct": false,
        "feedback": "Chose \\(29\\). The other terms come to \\(32\\); c is what is left, so take them away from \\(−3\\).",
        "misconceptionId": "G9-OTHER:d5-D"
      }
    ],
    "backward": "Calculating with negative numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d5-A",
        "description": "Chose \\(−19\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The \\(x\\)-term \\(4 × 4 = 16\\) is left out.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-INTERCEPT:d5-C",
        "description": "Chose \\(−3\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is the \\(y\\)-value of the point. c is the \\(y\\)-intercept; here \\(x\\) is not \\(0\\), so the other terms count too.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-OTHER:d5-D",
        "description": "Chose \\(29\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The other terms come to \\(32\\); c is what is left, so take them away from \\(−3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "\\(x\\) packs of pens and \\(y\\) packs of pencils are bought: at least \\(2\\) of pens, more than \\(1\\) of pencils and no more than \\(8\\) packs altogether. Write the three inequalities, then count the possible plans (\\(x\\), \\(y\\)).",
    "options": [
      {
        "text": "\\(6\\) plans",
        "correct": false,
        "feedback": "Chose \\(6\\) plans. It leaves out points on a \\(≤\\) or \\(≥\\) boundary, which are included.",
        "misconceptionId": "G9-INEQUALITY:d6-A"
      },
      {
        "text": "\\(28\\) plans",
        "correct": false,
        "feedback": "Chose \\(28\\) plans. It starts counting at \\(x = 0\\); the region starts at \\(x = 2\\).",
        "misconceptionId": "G9-COUNT:d6-B"
      },
      {
        "text": "\\(15\\) plans",
        "correct": true,
        "feedback": "Correct. The rules are \\(x ≥ 2\\), \\(y &gt; 1\\), \\(x + y ≤ 8\\). Row by row: \\(y = 2\\): \\(5\\), \\(y = 3\\): \\(4\\), \\(y = 4\\): \\(3\\), \\(y = 5\\): \\(2\\), \\(y = 6\\): \\(1\\). Total \\(15\\) plans."
      },
      {
        "text": "\\(21\\) plans",
        "correct": false,
        "feedback": "Chose \\(21\\) plans. It counts points on a strict boundary (\\(&lt;\\) or \\(&gt;\\)), which are not included.",
        "misconceptionId": "G9-REGION:d6-D"
      }
    ],
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d6-A",
        "description": "Chose \\(6\\) plans",
        "rootCause": "Inequality Direction Reversed — It leaves out points on a \\(≤\\) or \\(≥\\) boundary, which are included.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-COUNT:d6-B",
        "description": "Chose \\(28\\) plans",
        "rootCause": "Counting Off-By-One — It starts counting at \\(x = 0\\); the region starts at \\(x = 2\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-REGION:d6-D",
        "description": "Chose \\(21\\) plans",
        "rootCause": "Inequality Region Shading Convention Confused — It counts points on a strict boundary (\\(&lt;\\) or \\(&gt;\\)), which are not included.",
        "remediation": "Use a broken line for < or >, a solid line for ≤ or ≥, and shade the side that is NOT wanted."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "What is the greatest value of the expression \\(4 − (x − 2)(x − 4)\\)?",
    "options": [
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\). That is the value at \\(x = 0\\), which is not the highest point.",
        "misconceptionId": "G9-TURNING:d7-A"
      },
      {
        "text": "\\(−13\\)",
        "correct": false,
        "feedback": "Chose \\(−13\\). With \\(−x^{2}\\) in front, the square is taken outside with a minus sign, so \\(9\\) must be added to \\(−4\\), giving \\(5\\); taking it away gives \\(−13\\).",
        "misconceptionId": "G9-SIGN:d7-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). That is the \\(x\\)-value where the greatest value happens; the question asks for the value itself.",
        "misconceptionId": "G9-WRONGQ:d7-C"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. Expand: \\(4 − (x − 2)(x − 4) = −x^{2} + 6x − 4\\). Completing the square: \\(−x^{2} + 6x − 4 = −(x − 3)^{2} + 5\\). The square is subtracted and never negative, so the greatest value is \\(5\\), when \\(x = 3\\)."
      }
    ],
    "backward": "Completing the square, from Chapter 6 (Ch6).",
    "forward": "In a later chapter the gradient of a curve is found, and at a turning point it is zero.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TURNING:d7-A",
        "description": "Chose \\(−4\\)",
        "rootCause": "Turning Point Misidentified on a Graph — That is the value at \\(x = 0\\), which is not the highest point.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-SIGN:d7-B",
        "description": "Chose \\(−13\\)",
        "rootCause": "Sign Error (Negative Numbers) — With \\(−x^{2}\\) in front, the square is taken outside with a minus sign, so \\(9\\) must be added to \\(−4\\), giving \\(5\\); taking it away gives \\(−13\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-WRONGQ:d7-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Wrong Value Reported — That is the \\(x\\)-value where the greatest value happens; the question asks for the value itself.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "Find the greatest value of \\(x + 2y\\) at points with whole-number coordinates satisfying \\(x ≥ 0\\), \\(y ≥ 0\\), \\(2x + y ≤ 8\\), \\(y ≤ 4\\).",
    "options": [
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. Work out the expression at each corner of the region (whole-number points); the largest value is \\(10\\)."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Making \\(x\\) as large as possible is not best here, because each unit of \\(y\\) is worth more.",
        "misconceptionId": "G9-CONSTRAINT:d8-B"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Adding the limits does not give the value of the expression; substitute the corners.",
        "misconceptionId": "G9-WRONGOP:d8-C"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That is the value at another corner; work out the value at every corner and take the largest.",
        "misconceptionId": "G9-ARITH:d8-D"
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-CONSTRAINT:d8-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Constraint Not Checked (Optimisation) — Making \\(x\\) as large as possible is not best here, because each unit of \\(y\\) is worth more.",
        "remediation": "Test the chosen plan against every condition (cost, limits, strict or not) before deciding it is the best."
      },
      {
        "misconceptionId": "G9-WRONGOP:d8-C",
        "description": "Chose \\(12\\)",
        "rootCause": "Wrong Operation Substituted — Adding the limits does not give the value of the expression; substitute the corners.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-ARITH:d8-D",
        "description": "Chose \\(8\\)",
        "rootCause": "Computation Error — That is the value at another corner; work out the value at every corner and take the largest.",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "A ∩-shaped graph \\(y = −x^{2}\\) + bx + c meets the \\(x\\)-axis at \\(x = −2\\), and its line of symmetry is \\(x = −3\\). Find its highest point.",
    "options": [
      {
        "text": "(\\(−3\\), \\(1\\))",
        "correct": true,
        "feedback": "Correct. By symmetry the other root is \\(2 × (−3) − (−2) = −4\\). The roots are \\(−4\\) and \\(−2\\), so the turning point has \\(x = (−4 + (−2)) ÷ 2 = −3\\). Then \\(y = 1\\), so the point is (\\(−3\\), \\(1\\))."
      },
      {
        "text": "(\\(−2\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(0\\)). That is a root, where \\(y = 0\\); the turning point is halfway between the roots.",
        "misconceptionId": "G9-INTERCEPT:d9-B"
      },
      {
        "text": "(\\(−3\\), \\(−8\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−8\\)). The constant \\(−8\\) is the \\(y\\)-intercept \\((x = 0)\\), not the \\(y\\)-value at the turning point.",
        "misconceptionId": "G9-INTERCEPT:d9-C"
      },
      {
        "text": "(\\(−3\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(0\\)). The \\(x\\)-coordinate is right, but the turning point is on the curve, not on the \\(x\\)-axis: substitute \\(x = −3\\) to find \\(y\\).",
        "misconceptionId": "G9-TURNING:d9-D"
      }
    ],
    "backward": "Factorising quadratic expressions, from Chapter 2 (Ch2).",
    "forward": "In a later chapter the gradient of a curve is found, and at a turning point it is zero.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INTERCEPT:d9-B",
        "description": "Chose (\\(−2\\), \\(0\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — That is a root, where \\(y = 0\\); the turning point is halfway between the roots.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-INTERCEPT:d9-C",
        "description": "Chose (\\(−3\\), \\(−8\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — The constant \\(−8\\) is the \\(y\\)-intercept \\((x = 0)\\), not the \\(y\\)-value at the turning point.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-TURNING:d9-D",
        "description": "Chose (\\(−3\\), \\(0\\))",
        "rootCause": "Turning Point Misidentified on a Graph — The \\(x\\)-coordinate is right, but the turning point is on the curve, not on the \\(x\\)-axis: substitute \\(x = −3\\) to find \\(y\\).",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "A goods lift can carry at most \\(600\\) kg. A box weighs \\(15\\) kg and a crate weighs three times as much. Which inequality must \\(x\\) crates and \\(y\\) boxes satisfy?",
    "options": [
      {
        "text": "\\(45x + 15y ≥ 600\\)",
        "correct": false,
        "feedback": "Chose \\(45x + 15y ≥ 600\\). The inequality points the wrong way: check which side must be the bigger one.",
        "misconceptionId": "G9-INEQUALITY:d10-A"
      },
      {
        "text": "\\(45x + 15y &lt; 600\\)",
        "correct": false,
        "feedback": "Chose \\(45x + 15y &lt; 600\\). The sign is wrong: \"at most\" and \"at least\" include the limit (\\(≤\\), \\(≥\\)); \"more than\" and \"less than\" do not (\\(&gt;\\), \\(&lt;\\)).",
        "misconceptionId": "G9-INEQUALITY:d10-B"
      },
      {
        "text": "\\(15x + 45y ≤ 600\\)",
        "correct": false,
        "feedback": "Chose \\(15x + 45y ≤ 600\\). The numbers are attached to the wrong letters; match each number to its own quantity.",
        "misconceptionId": "G9-INEQUALITY:d10-C"
      },
      {
        "text": "\\(45x + 15y ≤ 600\\)",
        "correct": true,
        "feedback": "Correct. First a crate weighs \\(3 × 15 = 45\\). Translate each phrase: \\(45x + 15y ≤ 600\\)."
      }
    ],
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d10-A",
        "description": "Chose \\(45x + 15y ≥ 600\\)",
        "rootCause": "Inequality Direction Reversed — The inequality points the wrong way: check which side must be the bigger one.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d10-B",
        "description": "Chose \\(45x + 15y &lt; 600\\)",
        "rootCause": "Inequality Direction Reversed — The sign is wrong: \"at most\" and \"at least\" include the limit (\\(≤\\), \\(≥\\)); \"more than\" and \"less than\" do not (\\(&gt;\\), \\(&lt;\\)).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d10-C",
        "description": "Chose \\(15x + 45y ≤ 600\\)",
        "rootCause": "Inequality Direction Reversed — The numbers are attached to the wrong letters; match each number to its own quantity.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "Yeast cells triple in number each hour; two hours after the start there are \\(180\\). Counting from the start, after how many whole hours is the number first above \\(4800\\)?",
    "options": [
      {
        "text": "\\(4\\) hours",
        "correct": false,
        "feedback": "Chose \\(4\\) hours. After \\(4\\) hours the amount is \\(1620\\), not yet more than \\(4800\\); one more step is needed.",
        "misconceptionId": "G9-TIME:d11-A"
      },
      {
        "text": "\\(5\\) hours",
        "correct": true,
        "feedback": "Correct. Work back first: \\(180 ÷ 3^{2} = 20\\) at the start. Multiply by \\(3\\) each step: \\(20\\), \\(60\\), \\(180\\), \\(540\\), \\(1620\\), \\(4860\\). The first value over \\(4800\\) comes after \\(5\\) hours."
      },
      {
        "text": "\\(6\\) hours",
        "correct": false,
        "feedback": "Chose \\(6\\) hours. It counts the starting amount as step \\(1\\). The start is step \\(0\\); after \\(1\\) step the amount is \\(60\\).",
        "misconceptionId": "G9-COUNT:d11-C"
      },
      {
        "text": "\\(3\\) hours",
        "correct": false,
        "feedback": "Chose \\(3\\) hours. It counts from the moment the \\(180\\) was measured; add the \\(2\\) hours before it, or work back to the start first.",
        "misconceptionId": "G9-TIME:d11-D"
      }
    ],
    "backward": "Squares, cubes and powers, from earlier years.",
    "forward": "In a later chapter the steepness of a curve is read as a rate of change, such as a speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:d11-A",
        "description": "Chose \\(4\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — After \\(4\\) hours the amount is \\(1620\\), not yet more than \\(4800\\); one more step is needed.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-COUNT:d11-C",
        "description": "Chose \\(6\\) hours",
        "rootCause": "Counting Off-By-One — It counts the starting amount as step \\(1\\).",
        "remediation": "The start is step \\(0\\); after \\(1\\) step the amount is \\(60\\)."
      },
      {
        "misconceptionId": "G9-TIME:d11-D",
        "description": "Chose \\(3\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It counts from the moment the \\(180\\) was measured; add the \\(2\\) hours before it, or work back to the start first.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "Decide which straight line to add to the graph of \\(y = x^{2} + 3x\\) to solve \\(x^{2} + 5x + 6 = 0\\), then use it. What are the solutions?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 208 292\" width=\"208\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from −4 to 1 and y from −3 to 5; the curve y = x² + 3x is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −4 to 1 and y from −3 to 5; the curve y = x² + 3x is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"174\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"174\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"174\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"174\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"174\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"174\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"186\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,174 183,169 183,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"146\" y1=\"268\" x2=\"146\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"146,16 141,25 151,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"156\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"141\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"141\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"141\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"141\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"141\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"141\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"141\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"141\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"141\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,62.00 34.70,65.48 35.40,68.93 36.10,72.34 36.80,75.72 37.50,79.06 38.20,82.37 38.90,85.64 39.60,88.88 40.30,92.08 41.00,95.25 41.70,98.38 42.40,101.48 43.10,104.54 43.80,107.57 44.50,110.56 45.20,113.52 45.90,116.44 46.60,119.33 47.30,122.18 48.00,125.00 48.70,127.78 49.40,130.53 50.10,133.24 50.80,135.92 51.50,138.56 52.20,141.17 52.90,143.74 53.60,146.28 54.30,148.78 55.00,151.25 55.70,153.68 56.40,156.08 57.10,158.44 57.80,160.77 58.50,163.06 59.20,165.32 59.90,167.54 60.60,169.73 61.30,171.88 62.00,174.00 62.70,176.08 63.40,178.13 64.10,180.14 64.80,182.12 65.50,184.06 66.20,185.97 66.90,187.84 67.60,189.68 68.30,191.48 69.00,193.25 69.70,194.98 70.40,196.68 71.10,198.34 71.80,199.97 72.50,201.56 73.20,203.12 73.90,204.64 74.60,206.13 75.30,207.58 76.00,209.00 76.70,210.38 77.40,211.73 78.10,213.04 78.80,214.32 79.50,215.56 80.20,216.77 80.90,217.94 81.60,219.08 82.30,220.18 83.00,221.25 83.70,222.28 84.40,223.28 85.10,224.24 85.80,225.17 86.50,226.06 87.20,226.92 87.90,227.74 88.60,228.53 89.30,229.28 90.00,230.00 90.70,230.68 91.40,231.33 92.10,231.94 92.80,232.52 93.50,233.06 94.20,233.57 94.90,234.04 95.60,234.48 96.30,234.88 97.00,235.25 97.70,235.58 98.40,235.88 99.10,236.14 99.80,236.37 100.50,236.56 101.20,236.72 101.90,236.84 102.60,236.93 103.30,236.98 104.00,237.00 104.70,236.98 105.40,236.93 106.10,236.84 106.80,236.72 107.50,236.56 108.20,236.37 108.90,236.14 109.60,235.88 110.30,235.58 111.00,235.25 111.70,234.88 112.40,234.48 113.10,234.04 113.80,233.57 114.50,233.06 115.20,232.52 115.90,231.94 116.60,231.33 117.30,230.68 118.00,230.00 118.70,229.28 119.40,228.53 120.10,227.74 120.80,226.92 121.50,226.06 122.20,225.17 122.90,224.24 123.60,223.28 124.30,222.28 125.00,221.25 125.70,220.18 126.40,219.08 127.10,217.94 127.80,216.77 128.50,215.56 129.20,214.32 129.90,213.04 130.60,211.73 131.30,210.38 132.00,209.00 132.70,207.58 133.40,206.13 134.10,204.64 134.80,203.12 135.50,201.56 136.20,199.97 136.90,198.34 137.60,196.68 138.30,194.98 139.00,193.25 139.70,191.48 140.40,189.68 141.10,187.84 141.80,185.97 142.50,184.06 143.20,182.12 143.90,180.14 144.60,178.13 145.30,176.08 146.00,174.00 146.70,171.88 147.40,169.73 148.10,167.54 148.80,165.32 149.50,163.06 150.20,160.77 150.90,158.44 151.60,156.08 152.30,153.68 153.00,151.25 153.70,148.78 154.40,146.28 155.10,143.74 155.80,141.17 156.50,138.56 157.20,135.92 157.90,133.24 158.60,130.53 159.30,127.78 160.00,125.00 160.70,122.18 161.40,119.33 162.10,116.44 162.80,113.52 163.50,110.56 164.20,107.57 164.90,104.54 165.60,101.48 166.30,98.38 167.00,95.25 167.70,92.08 168.40,88.88 169.10,85.64 169.80,82.37 170.50,79.06 171.20,75.72 171.90,72.34 172.60,68.93 173.30,65.48 174.00,62.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = −2\\) and \\(x = 0\\)",
        "correct": false,
        "feedback": "Chose \\(x = −2\\) and \\(x = 0\\). Those are the heights of the meeting points; the solutions are their \\(x\\)-values.",
        "misconceptionId": "G9-GRAPHSOLVE:d12-A"
      },
      {
        "text": "\\(x = −\\frac{3}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −\\frac{3}{2}\\). That is the \\(x\\)-value of the curve's turning point; the solutions are where the drawn line crosses the curve.",
        "misconceptionId": "G9-TURNING:d12-B"
      },
      {
        "text": "\\(x = −2\\)",
        "correct": false,
        "feedback": "Chose \\(x = −2\\). The line \\(y = −2x − 6\\) meets the curve twice; there are two solutions.",
        "misconceptionId": "G9-SIMULT:d12-C"
      },
      {
        "text": "\\(x = −3\\) and \\(x = −2\\)",
        "correct": true,
        "feedback": "Correct. Rearrange so that the curve is on one side: \\(x^{2} + 3x = −2x − 6\\). Draw \\(y = −2x − 6\\); it meets the curve at \\(x = −3\\) and \\(x = −2\\)."
      }
    ],
    "backward": "The gradient and equation of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHSOLVE:d12-A",
        "description": "Chose \\(x = −2\\) and \\(x = 0\\)",
        "rootCause": "Missing Solution When Reading a Graph — Those are the heights of the meeting points; the solutions are their \\(x\\)-values.",
        "remediation": "Follow the line all the way across the grid and list every crossing; give the x-values of the meeting points."
      },
      {
        "misconceptionId": "G9-TURNING:d12-B",
        "description": "Chose \\(x = −\\frac{3}{2}\\)",
        "rootCause": "Turning Point Misidentified on a Graph — That is the \\(x\\)-value of the curve's turning point; the solutions are where the drawn line crosses the curve.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-SIMULT:d12-C",
        "description": "Chose \\(x = −2\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The line \\(y = −2x − 6\\) meets the curve twice; there are two solutions.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "A thrown stone follows a parabola, landing \\(4\\) m from the start and reaching a greatest height of \\(3\\) m. Find its height \\(1\\) m from the start.",
    "options": [
      {
        "text": "\\(\\frac{9}{4}\\)",
        "correct": true,
        "feedback": "Correct. Take \\(y = a\\)·\\(x(4 − x)\\). At the middle, \\(x = 2\\): \\(a × 4 = 3\\), so \\(a = \\frac{3}{4}\\). Then \\(y = \\frac{3}{4} × 1 × 3 = \\frac{9}{4}\\)."
      },
      {
        "text": "\\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\). It treats the path as \\(y = a × x × x\\) rising from the start to the top: \\(3 × 1 × 1 ÷ (2 × 2) = \\frac{3}{4}\\). The curve is \\(y = a\\)·\\(x(4 − x)\\), which rises fastest near the start.",
        "misconceptionId": "G9-SIMULT:d13-B"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). It takes \\(1\\) off the top height for each unit away from the middle: \\(3 − 1 = 2\\). The drop is not steady: use \\(y = a\\)·\\(x(4 − x)\\).",
        "misconceptionId": "G9-FRACTION:d13-C"
      },
      {
        "text": "\\(\\frac{3}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{2}\\). It scales the height in proportion to the distance, \\(3 × 1 ÷ 2\\), as if the path were straight. A parabola rises faster near the ends.",
        "misconceptionId": "G9-PROPORTION:d13-D"
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d13-B",
        "description": "Chose \\(\\frac{3}{4}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It treats the path as \\(y = a × x × x\\) rising from the start to the top: \\(3 × 1 × 1 ÷ (2 × 2) = \\frac{3}{4}\\).",
        "remediation": "The curve is \\(y = a\\)·\\(x(4 − x)\\), which rises fastest near the start."
      },
      {
        "misconceptionId": "G9-FRACTION:d13-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It takes \\(1\\) off the top height for each unit away from the middle: \\(3 − 1 = 2\\).",
        "remediation": "The drop is not steady: use \\(y = a\\)·\\(x(4 − x)\\)."
      },
      {
        "misconceptionId": "G9-PROPORTION:d13-D",
        "description": "Chose \\(\\frac{3}{2}\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It scales the height in proportion to the distance, \\(3 × 1 ÷ 2\\), as if the path were straight.",
        "remediation": "A parabola rises faster near the ends."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "What is the area of the triangular region \\(x ≥ 0\\), \\(y ≥ 0\\), \\(x + y ≤ 5\\)?",
    "options": [
      {
        "text": "\\(25\\) square units",
        "correct": false,
        "feedback": "Chose \\(25\\) square units. It forgets the half: the area of a triangle is ½ × base × height.",
        "misconceptionId": "G9-INCOMPLETE:d14-A"
      },
      {
        "text": "\\(21\\) square units",
        "correct": false,
        "feedback": "Chose \\(21\\) square units. That counts the whole-number points; area measures the space, ½ × base × height.",
        "misconceptionId": "G9-COUNT:d14-B"
      },
      {
        "text": "\\(\\frac{25}{2}\\) square units",
        "correct": true,
        "feedback": "Correct. The corners are (\\(0\\), \\(0\\)), (\\(5\\), \\(0\\)), (\\(0\\), \\(5\\)). The two short sides are \\(5\\) and \\(5\\), so the area is ½ × \\(5 × 5 = \\frac{25}{2}\\) square units."
      },
      {
        "text": "\\(5\\) square units",
        "correct": false,
        "feedback": "Chose \\(5\\) square units. That is the length of the base only; the area is ½ × base × height.",
        "misconceptionId": "G9-INCOMPLETE:d14-D"
      }
    ],
    "backward": "The area of a triangle, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d14-A",
        "description": "Chose \\(25\\) square units",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It forgets the half: the area of a triangle is ½ × base × height.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-COUNT:d14-B",
        "description": "Chose \\(21\\) square units",
        "rootCause": "Counting Off-By-One — That counts the whole-number points; area measures the space, ½ × base × height.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d14-D",
        "description": "Chose \\(5\\) square units",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is the length of the base only; the area is ½ × base × height.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "Pots cost ₹\\(300\\) and trays ₹\\(800\\). An order of \\(x\\) pots and \\(y\\) trays must have at least \\(7\\) items and cost at most ₹\\(3300\\). Which order meets both rules?",
    "options": [
      {
        "text": "\\(7\\) pots and \\(2\\) trays",
        "correct": false,
        "feedback": "Chose \\(7\\) pots and \\(2\\) trays. It costs ₹\\(3700\\), which is more than ₹\\(3300\\).",
        "misconceptionId": "G9-CONSTRAINT:d15-A"
      },
      {
        "text": "\\(1\\) pot and \\(8\\) trays",
        "correct": false,
        "feedback": "Chose \\(1\\) pot and \\(8\\) trays. It fits only if the two prices are swapped; it really costs ₹\\(6700\\).",
        "misconceptionId": "G9-SWAP:d15-B"
      },
      {
        "text": "\\(8\\) pots and \\(1\\) tray",
        "correct": true,
        "feedback": "Correct. The budget rule is \\(300x + 800y ≤ 3300\\). The plan \\(8\\) and \\(1\\) costs \\(300 × 8 + 800 × 1 =\\) ₹\\(3200\\), which fits. It has \\(9\\) items, at least \\(7\\)."
      },
      {
        "text": "\\(4\\) pots and \\(1\\) tray",
        "correct": false,
        "feedback": "Chose \\(4\\) pots and \\(1\\) tray. It costs ₹\\(2000\\), within the budget, but it has only \\(5\\) items; at least \\(7\\) are needed.",
        "misconceptionId": "G9-COMPARE:d15-D"
      }
    ],
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-CONSTRAINT:d15-A",
        "description": "Chose \\(7\\) pots and \\(2\\) trays",
        "rootCause": "Constraint Not Checked (Optimisation) — It costs ₹\\(3700\\), which is more than ₹\\(3300\\).",
        "remediation": "Test the chosen plan against every condition (cost, limits, strict or not) before deciding it is the best."
      },
      {
        "misconceptionId": "G9-SWAP:d15-B",
        "description": "Chose \\(1\\) pot and \\(8\\) trays",
        "rootCause": "Values Swapped (Order Confused) — It fits only if the two prices are swapped; it really costs ₹\\(6700\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-COMPARE:d15-D",
        "description": "Chose \\(4\\) pots and \\(1\\) tray",
        "rootCause": "Values Not Actually Compared — It costs ₹\\(2000\\), within the budget, but it has only \\(5\\) items; at least \\(7\\) are needed.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "\\(y = \\frac{a}{x} + b\\) has asymptote \\(y = −1\\) and goes through (\\(2\\), \\(1\\)). What is \\(y\\) when \\(x = 3\\)?",
    "options": [
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": true,
        "feedback": "Correct. The asymptote gives \\(b = −1\\). At the point: \\(1 = \\frac{a}{2} − 1\\), so \\(a = 4\\). Then \\(y = \\frac{4}{3} − 1 = \\frac{1}{3}\\)."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). It puts b with \\(x\\) in the denominator; work out \\(a ÷ x\\) first, then add b.",
        "misconceptionId": "G9-FRACTION:d16-B"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). That is a, the middle step. Now work out \\(\\frac{a}{3} − 1\\).",
        "misconceptionId": "G9-ARITH:d16-C"
      },
      {
        "text": "\\(−\\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{4}{3}\\). It uses the asymptote value \\((−1)\\) for a as well as for b and never uses the point: \\(−\\frac{1}{3} + (−1) = −\\frac{4}{3}\\). The asymptote gives b; a comes from the point.",
        "misconceptionId": "G9-EXPRULE:d16-D"
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d16-B",
        "description": "Chose \\(2\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It puts b with \\(x\\) in the denominator; work out \\(a ÷ x\\) first, then add b.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-ARITH:d16-C",
        "description": "Chose \\(4\\)",
        "rootCause": "Computation Error — That is a, the middle step.",
        "remediation": "Now work out \\(\\frac{a}{3} − 1\\)."
      },
      {
        "misconceptionId": "G9-EXPRULE:d16-D",
        "description": "Chose \\(−\\frac{4}{3}\\)",
        "rootCause": "Exponential Growth Rule Misapplied — It uses the asymptote value \\((−1)\\) for a as well as for b and never uses the point: \\(−\\frac{1}{3} + (−1) = −\\frac{4}{3}\\).",
        "remediation": "The asymptote gives b; a comes from the point."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "The quadratic in the diagram crosses the \\(x\\)-axis at \\(−2\\) and \\(−1\\) and the \\(y\\)-axis at \\(6\\). Find its equation in the form \\(y = a(x − p)(x − q)\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 180 460\" width=\"180\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −3 to 1 and y from −2 to 12; the curve of the quadratic is drawn for x from −3 to 0.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −3 to 1 and y from −2 to 12; the curve of the quadratic is drawn for x from −3 to 0.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"146\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"146\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"146\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"146\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"146\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"146\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"146\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"146\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"146\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"146\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"158\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"164,370 155,365 155,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"118\" y1=\"436\" x2=\"118\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"118,16 113,25 123,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"162\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"128\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"113\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"113\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"113\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"113\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"113\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"113\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"113\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"113\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"113\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"113\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"113\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"113\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"113\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"113\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"113\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,202.00 34.70,208.25 35.40,214.39 36.10,220.43 36.80,226.36 37.50,232.19 38.20,237.91 38.90,243.53 39.60,249.04 40.30,254.45 41.00,259.75 41.70,264.95 42.40,270.04 43.10,275.03 43.80,279.91 44.50,284.69 45.20,289.36 45.90,293.93 46.60,298.39 47.30,302.75 48.00,307.00 48.70,311.15 49.40,315.19 50.10,319.13 50.80,322.96 51.50,326.69 52.20,330.31 52.90,333.83 53.60,337.24 54.30,340.55 55.00,343.75 55.70,346.85 56.40,349.84 57.10,352.73 57.80,355.51 58.50,358.19 59.20,360.76 59.90,363.23 60.60,365.59 61.30,367.85 62.00,370.00 62.70,372.05 63.40,373.99 64.10,375.83 64.80,377.56 65.50,379.19 66.20,380.71 66.90,382.13 67.60,383.44 68.30,384.65 69.00,385.75 69.70,386.75 70.40,387.64 71.10,388.43 71.80,389.11 72.50,389.69 73.20,390.16 73.90,390.53 74.60,390.79 75.30,390.95 76.00,391.00 76.70,390.95 77.40,390.79 78.10,390.53 78.80,390.16 79.50,389.69 80.20,389.11 80.90,388.43 81.60,387.64 82.30,386.75 83.00,385.75 83.70,384.65 84.40,383.44 85.10,382.13 85.80,380.71 86.50,379.19 87.20,377.56 87.90,375.83 88.60,373.99 89.30,372.05 90.00,370.00 90.70,367.85 91.40,365.59 92.10,363.23 92.80,360.76 93.50,358.19 94.20,355.51 94.90,352.73 95.60,349.84 96.30,346.85 97.00,343.75 97.70,340.55 98.40,337.24 99.10,333.83 99.80,330.31 100.50,326.69 101.20,322.96 101.90,319.13 102.60,315.19 103.30,311.15 104.00,307.00 104.70,302.75 105.40,298.39 106.10,293.93 106.80,289.36 107.50,284.69 108.20,279.91 108.90,275.03 109.60,270.04 110.30,264.95 111.00,259.75 111.70,254.45 112.40,249.04 113.10,243.53 113.80,237.91 114.50,232.19 115.20,226.36 115.90,220.43 116.60,214.39 117.30,208.25 118.00,202.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = 3(x − 1)(x − 2)\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3(x − 1)(x − 2)\\). The bracket signs are wrong: a root at \\(x = −2\\) gives the factor \\((x + 2)\\).",
        "misconceptionId": "G9-SIGN:d17-A"
      },
      {
        "text": "\\(y = 3(x + 2)(x + 1)\\)",
        "correct": true,
        "feedback": "Correct. Roots \\(−2\\) and \\(−1\\) give \\(y = a(x + 2)(x + 1)\\). At \\(x = 0\\): \\(a × 2 = 6\\), so \\(a = 3\\) and \\(y = 3(x + 2)(x + 1)\\)."
      },
      {
        "text": "\\(y = −3(x + 2)(x + 1)\\)",
        "correct": false,
        "feedback": "Chose \\(y = −3(x + 2)(x + 1)\\). a has the wrong sign: check the \\(y\\)-intercept with \\(x = 0\\).",
        "misconceptionId": "G9-SIGN:d17-C"
      },
      {
        "text": "\\(y = (x + 2)(x + 1)\\)",
        "correct": false,
        "feedback": "Chose \\(y = (x + 2)(x + 1)\\). It leaves out a: at \\(x = 0\\) that equation gives \\(2\\), not \\(6\\).",
        "misconceptionId": "G9-INCOMPLETE:d17-D"
      }
    ],
    "backward": "Factorising quadratic expressions, from Chapter 2 (Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d17-A",
        "description": "Chose \\(y = 3(x − 1)(x − 2)\\)",
        "rootCause": "Sign Error (Negative Numbers) — The bracket signs are wrong: a root at \\(x = −2\\) gives the factor \\((x + 2)\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:d17-C",
        "description": "Chose \\(y = −3(x + 2)(x + 1)\\)",
        "rootCause": "Sign Error (Negative Numbers) — . a has the wrong sign: check the \\(y\\)-intercept with \\(x = 0\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d17-D",
        "description": "Chose \\(y = (x + 2)(x + 1)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It leaves out a: at \\(x = 0\\) that equation gives \\(2\\), not \\(6\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "For what value of \\(k\\) does \\(x^{2} + 10x + k = 0\\) have exactly one solution?",
    "options": [
      {
        "text": "\\(k = −25\\)",
        "correct": false,
        "feedback": "Chose \\(k = −25\\). The sign is wrong: \\(k\\) must make a perfect square, so \\(k\\) is positive.",
        "misconceptionId": "G9-IDENTITY:d18-A"
      },
      {
        "text": "\\(k = 5\\)",
        "correct": false,
        "feedback": "Chose \\(k = 5\\). That is half of the \\(x\\)-coefficient; one solution needs a perfect square, so \\(k\\) is that half squared.",
        "misconceptionId": "G9-IDENTITY:d18-B"
      },
      {
        "text": "\\(k = 25\\)",
        "correct": true,
        "feedback": "Correct. Exactly one solution means a perfect square: \\(x^{2} + 10x + k = (x + 5)^{2}\\), so \\(k = 5^{2} = 25\\)."
      },
      {
        "text": "\\(k = 10\\)",
        "correct": false,
        "feedback": "Chose \\(k = 10\\). That is the \\(x\\)-coefficient itself. For a perfect square, \\(k\\) is the square of half the \\(x\\)-coefficient.",
        "misconceptionId": "G9-DEGREE:d18-D"
      }
    ],
    "backward": "Completing the square, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-IDENTITY:d18-A",
        "description": "Chose \\(k = −25\\)",
        "rootCause": "Algebraic Identity Misapplied — The sign is wrong: \\(k\\) must make a perfect square, so \\(k\\) is positive.",
        "remediation": "Match the expression to the identity first: a² − b² = (a − b)(a + b) has exactly two square terms."
      },
      {
        "misconceptionId": "G9-IDENTITY:d18-B",
        "description": "Chose \\(k = 5\\)",
        "rootCause": "Algebraic Identity Misapplied — That is half of the \\(x\\)-coefficient; one solution needs a perfect square, so \\(k\\) is that half squared.",
        "remediation": "Match the expression to the identity first: a² − b² = (a − b)(a + b) has exactly two square terms."
      },
      {
        "misconceptionId": "G9-DEGREE:d18-D",
        "description": "Chose \\(k = 10\\)",
        "rootCause": "Coefficient, Term or Degree Misread — That is the \\(x\\)-coefficient itself.",
        "remediation": "For a perfect square, \\(k\\) is the square of half the \\(x\\)-coefficient."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "The drawn cubic has roots \\(−3\\), \\(−1\\) and \\(1\\); it meets the \\(y\\)-axis at \\(6\\). Find the number a, then give the full equation \\(y = a(x − p)(x − q)(x − r)\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 236 740\" width=\"236\" height=\"740\" role=\"img\" aria-label=\"A coordinate grid with x from −4 to 2 and y from −12 to 12; the curve of the cubic is drawn for x from −3 to 1.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −4 to 2 and y from −12 to 12; the curve of the cubic is drawn for x from −3 to 1.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"706\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"706\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"706\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"706\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"706\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"706\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"706\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"706\" x2=\"202\" y2=\"706\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"678\" x2=\"202\" y2=\"678\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"650\" x2=\"202\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"622\" x2=\"202\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"594\" x2=\"202\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"566\" x2=\"202\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"202\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"202\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"202\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"202\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"202\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"202\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"202\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"202\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"202\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"214\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,370 211,365 211,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"146\" y1=\"716\" x2=\"146\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"146,16 141,25 151,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"156\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"141\" y=\"710\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−12</text>\n<text class=\"yt\" x=\"141\" y=\"682\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−11</text>\n<text class=\"yt\" x=\"141\" y=\"654\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−10</text>\n<text class=\"yt\" x=\"141\" y=\"626\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"141\" y=\"598\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"141\" y=\"570\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"141\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"141\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"141\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"141\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"141\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"141\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"141\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"141\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"141\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"141\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"141\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"141\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"141\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"141\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"141\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"141\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"141\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"141\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"141\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"62.00,370.00 62.70,380.99 63.40,391.57 64.10,401.73 64.80,411.50 65.50,420.86 66.20,429.83 66.90,438.41 67.60,446.61 68.30,454.43 69.00,461.88 69.70,468.95 70.40,475.67 71.10,482.03 71.80,488.04 72.50,493.70 73.20,499.02 73.90,504.01 74.60,508.66 75.30,512.99 76.00,517.00 76.70,520.69 77.40,524.08 78.10,527.16 78.80,529.94 79.50,532.42 80.20,534.62 80.90,536.53 81.60,538.17 82.30,539.53 83.00,540.62 83.70,541.46 84.40,542.03 85.10,542.35 85.80,542.43 86.50,542.27 87.20,541.86 87.90,541.23 88.60,540.37 89.30,539.29 90.00,538.00 90.70,536.50 91.40,534.79 92.10,532.88 92.80,530.78 93.50,528.48 94.20,526.01 94.90,523.36 95.60,520.53 96.30,517.53 97.00,514.38 97.70,511.06 98.40,507.59 99.10,503.98 99.80,500.22 100.50,496.33 101.20,492.30 101.90,488.15 102.60,483.88 103.30,479.50 104.00,475.00 104.70,470.40 105.40,465.70 106.10,460.90 106.80,456.02 107.50,451.05 108.20,446.00 108.90,440.88 109.60,435.69 110.30,430.44 111.00,425.12 111.70,419.76 112.40,414.35 113.10,408.90 113.80,403.41 114.50,397.89 115.20,392.34 115.90,386.78 116.60,381.19 117.30,375.60 118.00,370.00 118.70,364.40 119.40,358.81 120.10,353.22 120.80,347.66 121.50,342.11 122.20,336.59 122.90,331.10 123.60,325.65 124.30,320.24 125.00,314.88 125.70,309.56 126.40,304.31 127.10,299.12 127.80,294.00 128.50,288.95 129.20,283.98 129.90,279.10 130.60,274.30 131.30,269.60 132.00,265.00 132.70,260.50 133.40,256.12 134.10,251.85 134.80,247.70 135.50,243.67 136.20,239.78 136.90,236.02 137.60,232.41 138.30,228.94 139.00,225.62 139.70,222.47 140.40,219.47 141.10,216.64 141.80,213.99 142.50,211.52 143.20,209.22 143.90,207.12 144.60,205.21 145.30,203.50 146.00,202.00 146.70,200.71 147.40,199.63 148.10,198.77 148.80,198.14 149.50,197.73 150.20,197.57 150.90,197.65 151.60,197.97 152.30,198.54 153.00,199.38 153.70,200.47 154.40,201.83 155.10,203.47 155.80,205.38 156.50,207.58 157.20,210.06 157.90,212.84 158.60,215.92 159.30,219.31 160.00,223.00 160.70,227.01 161.40,231.34 162.10,235.99 162.80,240.98 163.50,246.30 164.20,251.96 164.90,257.97 165.60,264.33 166.30,271.05 167.00,278.12 167.70,285.57 168.40,293.39 169.10,301.59 169.80,310.17 170.50,319.14 171.20,328.50 171.90,338.27 172.60,348.43 173.30,359.01 174.00,370.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = (x + 3)(x + 1)(x − 1)\\)",
        "correct": false,
        "feedback": "Chose \\(y = (x + 3)(x + 1)(x − 1)\\). It leaves out a; that cubic does not pass through the given point.",
        "misconceptionId": "G9-INCOMPLETE:d19-A"
      },
      {
        "text": "\\(y = 2(x + 3)(x + 1)(x − 1)\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2(x + 3)(x + 1)(x − 1)\\). a has the wrong sign; check with the given point.",
        "misconceptionId": "G9-SIGN:d19-B"
      },
      {
        "text": "\\(y = −2(x + 1)(x − 1)(x − 3)\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2(x + 1)(x − 1)(x − 3)\\). The bracket signs are wrong: a root at \\(x = −3\\) gives the factor \\((x + 3)\\).",
        "misconceptionId": "G9-SIGN:d19-C"
      },
      {
        "text": "\\(y = −2(x + 3)(x + 1)(x − 1)\\)",
        "correct": true,
        "feedback": "Correct. \\(y = a(x + 3)(x + 1)(x − 1)\\). At \\(x = 0\\) the brackets multiply to \\(−3\\), so \\(a × (−3) = 6\\) and \\(a = −2\\): \\(y = −2(x + 3)(x + 1)(x − 1)\\)."
      }
    ],
    "backward": "Factorising quadratic expressions, from Chapter 2 (Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d19-A",
        "description": "Chose \\(y = (x + 3)(x + 1)(x − 1)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It leaves out a; that cubic does not pass through the given point.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIGN:d19-B",
        "description": "Chose \\(y = 2(x + 3)(x + 1)(x − 1)\\)",
        "rootCause": "Sign Error (Negative Numbers) — . a has the wrong sign; check with the given point.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:d19-C",
        "description": "Chose \\(y = −2(x + 1)(x − 1)(x − 3)\\)",
        "rootCause": "Sign Error (Negative Numbers) — The bracket signs are wrong: a root at \\(x = −3\\) gives the factor \\((x + 3)\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "Here is how Eshan works out two values of \\(y = x^{2} − 4x − 1\\) to find its line of symmetry. Step 1: at \\(x = −2\\), \\(y = (−2)^{2} − 8 − 1 = −5\\); Step 2: at \\(x = 6\\), \\(y = 6^{2} − 24 − 1 = 11\\); Step 3: the \\(y\\)-values are different, so these two \\(x\\)-values are not symmetric. Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is not where the first mistake is: the first mistake is earlier, in Step 1, where the \\(x\\)-term has the wrong sign: \\(−4 × (−2) = 8\\).",
        "misconceptionId": "G9-SIGN:d20-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: the \\(x\\)-term has the wrong sign: \\(−4 × (−2) = 8\\).",
        "misconceptionId": "G9-STEP:d20-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is not where the first mistake is: the first mistake is earlier, in Step 1, where the \\(x\\)-term has the wrong sign: \\(−4 × (−2) = 8\\).",
        "misconceptionId": "G9-SIGN:d20-C"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 1: the \\(x\\)-term has the wrong sign: \\(−4 × (−2) = 8\\)."
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d20-A",
        "description": "Chose Step 2",
        "rootCause": "Sign Error (Negative Numbers) — Step 2 is not where the first mistake is: the first mistake is earlier, in Step 1, where the \\(x\\)-term has the wrong sign: \\(−4 × (−2) = 8\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-STEP:d20-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: the \\(x\\)-term has the wrong sign: \\(−4 × (−2) = 8\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-SIGN:d20-C",
        "description": "Chose Step 3",
        "rootCause": "Sign Error (Negative Numbers) — Step 3 is not where the first mistake is: the first mistake is earlier, in Step 1, where the \\(x\\)-term has the wrong sign: \\(−4 × (−2) = 8\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "Find the inequality for the side of the solid line through (\\(2\\), \\(−1\\)) and (\\(4\\), \\(−5\\)) that contains (\\(−3\\), \\(0\\)).",
    "options": [
      {
        "text": "\\(y ≤ 3 − 2x\\)",
        "correct": true,
        "feedback": "Correct. Gradient = rise ÷ run = \\(−2\\), and the line crosses the \\(y\\)-axis at \\(3\\): \\(y = 3 − 2x\\). At \\(x = −3\\) the line gives \\(9\\), and the point has \\(y = 0\\), so it is below: \\(y ≤ 3 − 2x\\)."
      },
      {
        "text": "\\(y &lt; 3 − 2x\\)",
        "correct": false,
        "feedback": "Chose \\(y &lt; 3 − 2x\\). A solid line means \\(≤\\) or \\(≥\\).",
        "misconceptionId": "G9-INEQUALITY:d21-B"
      },
      {
        "text": "\\(y ≥ 3 − 2x\\)",
        "correct": false,
        "feedback": "Chose \\(y ≥ 3 − 2x\\). The right line, but the given point is on the other side: substitute it to check.",
        "misconceptionId": "G9-REARRANGE:d21-C"
      },
      {
        "text": "\\(y = −2x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x + 3\\). That is the boundary line only; the region needs an inequality.",
        "misconceptionId": "G9-INEQUALITY:d21-D"
      }
    ],
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d21-B",
        "description": "Chose \\(y &lt; 3 − 2x\\)",
        "rootCause": "Inequality Direction Reversed — A solid line means \\(≤\\) or \\(≥\\).",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-REARRANGE:d21-C",
        "description": "Chose \\(y ≥ 3 − 2x\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — The right line, but the given point is on the other side: substitute it to check.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d21-D",
        "description": "Chose \\(y = −2x + 3\\)",
        "rootCause": "Inequality Direction Reversed — That is the boundary line only; the region needs an inequality.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "The broken line through (\\(−3\\), \\(4\\)) and (\\(−2\\), \\(2\\)) is the edge of a region containing (\\(−1\\), \\(7\\)). Here is how Rohit finds which side of this line the region is on, as an inequality. Step 1: the gradient is \\((2 − 4) ÷ (−2 − (−3)) = −2\\); Step 2: \\(c = 4 − (−2 × (−3)) = 2\\); Step 3: (\\(−1\\), \\(7\\)) lies above the line, giving \\(y &gt; 2 − 2x\\). Which step contains the first error?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is not where the first mistake is: the first mistake is earlier, in Step 2, where the sign of c is wrong: \\(4 − (−2 × (−3)) = −2\\).",
        "misconceptionId": "G9-SIGN:d22-A"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct; the first mistake comes later, in Step 2, where the sign of c is wrong: \\(4 − (−2 × (−3)) = −2\\).",
        "misconceptionId": "G9-STEP:d22-B"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 2: the sign of c is wrong: \\(4 − (−2 × (−3)) = −2\\)."
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 2 is wrong: the sign of c is wrong: \\(4 − (−2 × (−3)) = −2\\).",
        "misconceptionId": "G9-STEP:d22-D"
      }
    ],
    "backward": "Inequality signs and checking whether numbers satisfy an inequality, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d22-A",
        "description": "Chose Step 3",
        "rootCause": "Sign Error (Negative Numbers) — Step 3 is not where the first mistake is: the first mistake is earlier, in Step 2, where the sign of c is wrong: \\(4 − (−2 × (−3)) = −2\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-STEP:d22-B",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct; the first mistake comes later, in Step 2, where the sign of c is wrong: \\(4 − (−2 × (−3)) = −2\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d22-D",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 2 is wrong: the sign of c is wrong: \\(4 − (−2 × (−3)) = −2\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "The curve \\(y = a × 2^{x}\\) in the diagram goes through A. What is \\(y\\) at \\(x = 5\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 236 432\" width=\"236\" height=\"432\" role=\"img\" aria-label=\"A coordinate grid with x from −2 to 4 and y from −1 to 12; point A at (2, 8); the curve y = a × 2^x is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −2 to 4 and y from −1 to 12; point A at (2, 8); the curve y = a × 2^x is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"202\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"202\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"202\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"202\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"202\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"214\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,370 211,365 211,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"90\" y1=\"408\" x2=\"90\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"90,16 85,25 95,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"100\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"85\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"85\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"85\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"85\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"85\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"85\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"85\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"85\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"85\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"85\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"85\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"85\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"85\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"85\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,356.00 34.70,355.76 35.40,355.51 36.10,355.25 36.80,355.00 37.50,354.73 38.20,354.47 38.90,354.19 39.60,353.92 40.30,353.64 41.00,353.35 41.70,353.06 42.40,352.76 43.10,352.46 43.80,352.16 44.50,351.84 45.20,351.53 45.90,351.20 46.60,350.88 47.30,350.54 48.00,350.20 48.70,349.85 49.40,349.50 50.10,349.14 50.80,348.78 51.50,348.41 52.20,348.03 52.90,347.65 53.60,347.26 54.30,346.86 55.00,346.45 55.70,346.04 56.40,345.62 57.10,345.20 57.80,344.76 58.50,344.32 59.20,343.88 59.90,343.42 60.60,342.95 61.30,342.48 62.00,342.00 62.70,341.51 63.40,341.01 64.10,340.51 64.80,339.99 65.50,339.47 66.20,338.93 66.90,338.39 67.60,337.84 68.30,337.27 69.00,336.70 69.70,336.12 70.40,335.53 71.10,334.93 71.80,334.31 72.50,333.69 73.20,333.05 73.90,332.41 74.60,331.75 75.30,331.08 76.00,330.40 76.70,329.71 77.40,329.01 78.10,328.29 78.80,327.56 79.50,326.82 80.20,326.06 80.90,325.30 81.60,324.51 82.30,323.72 83.00,322.91 83.70,322.09 84.40,321.25 85.10,320.40 85.80,319.53 86.50,318.65 87.20,317.75 87.90,316.84 88.60,315.91 89.30,314.96 90.00,314.00 90.70,313.02 91.40,312.03 92.10,311.01 92.80,309.98 93.50,308.93 94.20,307.86 94.90,306.78 95.60,305.67 96.30,304.55 97.00,303.40 97.70,302.24 98.40,301.06 99.10,299.85 99.80,298.62 100.50,297.38 101.20,296.11 101.90,294.82 102.60,293.50 103.30,292.16 104.00,290.80 104.70,289.42 105.40,288.01 106.10,286.58 106.80,285.12 107.50,283.64 108.20,282.13 108.90,280.59 109.60,279.03 110.30,277.44 111.00,275.82 111.70,274.17 112.40,272.50 113.10,270.79 113.80,269.06 114.50,267.30 115.20,265.50 115.90,263.67 116.60,261.82 117.30,259.92 118.00,258.00 118.70,256.04 119.40,254.05 120.10,252.02 120.80,249.96 121.50,247.86 122.20,245.73 122.90,243.56 123.60,241.35 124.30,239.10 125.00,236.81 125.70,234.48 126.40,232.11 127.10,229.70 127.80,227.25 128.50,224.75 129.20,222.22 129.90,219.63 130.60,217.00 131.30,214.33 132.00,211.61 132.70,208.84 133.40,206.02 134.10,203.16 134.80,200.24 135.50,197.27 136.20,194.25 136.90,191.18 137.60,188.06 138.30,184.88 139.00,181.64 139.70,178.35 140.40,175.00 141.10,171.59 141.80,168.12 142.50,164.59 143.20,161.00 143.90,157.35 144.60,153.63 145.30,149.85 146.00,146.00 146.70,142.08 147.40,138.10 148.10,134.05 148.80,129.92 149.50,125.73 150.20,121.46 150.90,117.11 151.60,112.69 152.30,108.19 153.00,103.62 153.70,98.96 154.40,94.22 155.10,89.40 155.80,84.50 156.50,79.51 157.20,74.43 157.90,69.26 158.60,64.01 159.30,58.66 160.00,53.22 160.70,47.68 161.40,42.04 162.10,36.31 162.38,34.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"146\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"138\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). It works out a × base × \\(x\\); the base must be raised to the power \\(x\\).",
        "misconceptionId": "G9-INDEX:d23-A"
      },
      {
        "text": "\\(64\\)",
        "correct": true,
        "feedback": "Correct. \\(8 = a × 2^{2} = a × 4\\), so \\(a = 2\\). Then \\(y = 2 × 2^{5} = 64\\)."
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). It continues the graph as a straight line; an exponential graph grows (or shrinks) by the same factor at each step.",
        "misconceptionId": "G9-INDEX:d23-C"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). It scales by the number of steps; each step uses the factor \\(2\\).",
        "misconceptionId": "G9-EXPRULE:d23-D"
      }
    ],
    "backward": "Squares, cubes and powers, from earlier years.",
    "forward": "In a later chapter the steepness of a curve is read as a rate of change, such as a speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d23-A",
        "description": "Chose \\(20\\)",
        "rootCause": "Exponent Rule Confused — It works out a × base × \\(x\\); the base must be raised to the power \\(x\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:d23-C",
        "description": "Chose \\(17\\)",
        "rootCause": "Exponent Rule Confused — It continues the graph as a straight line; an exponential graph grows (or shrinks) by the same factor at each step.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-EXPRULE:d23-D",
        "description": "Chose \\(24\\)",
        "rootCause": "Exponential Growth Rule Misapplied — It scales by the number of steps; each step uses the factor \\(2\\).",
        "remediation": "Exponential growth multiplies by the same factor each step; the starting value is the number in front and the asymptote gives the constant added."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "The curve \\(y = x^{2}\\) + bx + c has equal \\(y\\)-values at \\(x = −5\\) and \\(x = −1\\), and passes through (\\(0\\), \\(−4\\)). Find the least value of \\(y\\).",
    "options": [
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\). That is \\(y\\) at \\(x = 0\\). The least value is at the line of symmetry, \\(x = −3\\).",
        "misconceptionId": "G9-COMPARE:d24-A"
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\). That is where the least value happens, \\(x = −3\\); the question asks for the value of \\(y\\) there.",
        "misconceptionId": "G9-WRONGQ:d24-B"
      },
      {
        "text": "\\(−13\\)",
        "correct": true,
        "feedback": "Correct. Equal values at \\(x = −5\\) and \\(x = −1\\) put the line of symmetry at \\(x = −3\\), so \\(b = 6\\) and \\(c = −4\\). Least value: \\((−3)^{2} − 18 − 4 = −13\\)."
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). b has the wrong sign. The line of symmetry \\(x = −3\\) gives \\(b = 6\\), because \\(x\\) = −\\(b ÷ 2\\).",
        "misconceptionId": "G9-SIGN:d24-D"
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch4).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:d24-A",
        "description": "Chose \\(−4\\)",
        "rootCause": "Values Not Actually Compared — That is \\(y\\) at \\(x = 0\\).",
        "remediation": "The least value is at the line of symmetry, \\(x = −3\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:d24-B",
        "description": "Chose \\(−3\\)",
        "rootCause": "Wrong Value Reported — That is where the least value happens, \\(x = −3\\); the question asks for the value of \\(y\\) there.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-SIGN:d24-D",
        "description": "Chose \\(23\\)",
        "rootCause": "Sign Error (Negative Numbers) — . b has the wrong sign.",
        "remediation": "The line of symmetry \\(x = −3\\) gives \\(b = 6\\), because \\(x\\) = −\\(b ÷ 2\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "A table of values for \\(y = x^{2}\\) + bx + c shows the same \\(y\\)-value at \\(x = −1\\) and \\(x = 7\\), and \\(y = 5\\) at \\(x = 0\\). Find the least value of \\(y\\).",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). That is \\(y\\) at \\(x = 0\\). The least value is at the line of symmetry, \\(x = 3\\).",
        "misconceptionId": "G9-COMPARE:r1-A"
      },
      {
        "text": "\\(−11\\)",
        "correct": false,
        "feedback": "Chose \\(−11\\). It uses half the gap between the equal values as the line of symmetry; the line is at their midpoint, \\(3\\).",
        "misconceptionId": "G9-TURNING:r1-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). That is where the least value happens, \\(x = 3\\); the question asks for the value of \\(y\\) there.",
        "misconceptionId": "G9-WRONGQ:r1-C"
      },
      {
        "text": "\\(−4\\)",
        "correct": true,
        "feedback": "Correct. Equal values at \\(x = −1\\) and \\(x = 7\\) put the line of symmetry at \\(x = 3\\), so \\(b = −6\\) and \\(c = 5\\). Least value: \\((3)^{2} − 18 + 5 = −4\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for using equal values and symmetry to find a least value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:r1-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Values Not Actually Compared — That is \\(y\\) at \\(x = 0\\).",
        "remediation": "The least value is at the line of symmetry, \\(x = 3\\)."
      },
      {
        "misconceptionId": "G9-TURNING:r1-B",
        "description": "Chose \\(−11\\)",
        "rootCause": "Turning Point Misidentified on a Graph — It uses half the gap between the equal values as the line of symmetry; the line is at their midpoint, \\(3\\).",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-WRONGQ:r1-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Wrong Value Reported — That is where the least value happens, \\(x = 3\\); the question asks for the value of \\(y\\) there.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "The curve \\(y = \\frac{a}{x} + b\\) in the diagram levels off at the broken line \\(y = 2\\) and passes through A. Find \\(y\\) when \\(x = 3\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 320\" width=\"320\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with x from −1 to 8 and y from −1 to 8; point A at (2, 4); the curve y = a/x + b is drawn; a broken straight line labelled y = 2 passes through (0, 2) and (1, 2).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −1 to 8 and y from −1 to 8; point A at (2, 4); the curve y = a/x + b is drawn; a broken straight line labelled y = 2 passes through (0, 2) and (1, 2).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"298\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,258 295,253 295,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"296\" x2=\"62\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,16 57,25 67,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"72\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"57\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"57\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"80.67,34.00 80.90,36.07 81.60,42.00 82.30,47.52 83.00,52.67 83.70,57.48 84.40,62.00 85.10,66.24 85.80,70.24 86.50,74.00 87.20,77.56 87.90,80.92 88.60,84.11 89.30,87.13 90.00,90.00 90.70,92.73 91.40,95.33 92.10,97.81 92.80,100.18 93.50,102.44 94.20,104.61 94.90,106.68 95.60,108.67 96.30,110.57 97.00,112.40 97.70,114.16 98.40,115.85 99.10,117.47 99.80,119.04 100.50,120.55 101.20,122.00 101.90,123.40 102.60,124.76 103.30,126.07 104.00,127.33 104.70,128.56 105.40,129.74 106.10,130.89 106.80,132.00 107.50,133.08 108.20,134.12 108.90,135.13 109.60,136.12 110.30,137.07 111.00,138.00 111.70,138.90 112.40,139.78 113.10,140.63 113.80,141.46 114.50,142.27 115.20,143.05 115.90,143.82 116.60,144.56 117.30,145.29 118.00,146.00 118.70,146.69 119.40,147.37 120.10,148.02 120.80,148.67 121.50,149.29 122.20,149.91 122.90,150.51 123.60,151.09 124.30,151.66 125.00,152.22 125.70,152.77 126.40,153.30 127.10,153.83 127.80,154.34 128.50,154.84 129.20,155.33 129.90,155.81 130.60,156.29 131.30,156.75 132.00,157.20 132.70,157.64 133.40,158.08 134.10,158.50 134.80,158.92 135.50,159.33 136.20,159.74 136.90,160.13 137.60,160.52 138.30,160.90 139.00,161.27 139.70,161.64 140.40,162.00 141.10,162.35 141.80,162.70 142.50,163.04 143.20,163.38 143.90,163.71 144.60,164.03 145.30,164.35 146.00,164.67 146.70,164.98 147.40,165.28 148.10,165.58 148.80,165.87 149.50,166.16 150.20,166.44 150.90,166.72 151.60,167.00 152.30,167.27 153.00,167.54 153.70,167.80 154.40,168.06 155.10,168.32 155.80,168.57 156.50,168.81 157.20,169.06 157.90,169.30 158.60,169.54 159.30,169.77 160.00,170.00 160.70,170.23 161.40,170.45 162.10,170.67 162.80,170.89 163.50,171.10 164.20,171.32 164.90,171.52 165.60,171.73 166.30,171.93 167.00,172.13 167.70,172.33 168.40,172.53 169.10,172.72 169.80,172.91 170.50,173.10 171.20,173.28 171.90,173.46 172.60,173.65 173.30,173.82 174.00,174.00 174.70,174.17 175.40,174.35 176.10,174.52 176.80,174.68 177.50,174.85 178.20,175.01 178.90,175.17 179.60,175.33 180.30,175.49 181.00,175.65 181.70,175.80 182.40,175.95 183.10,176.10 183.80,176.25 184.50,176.40 185.20,176.55 185.90,176.69 186.60,176.83 187.30,176.97 188.00,177.11 188.70,177.25 189.40,177.38 190.10,177.52 190.80,177.65 191.50,177.78 192.20,177.91 192.90,178.04 193.60,178.17 194.30,178.30 195.00,178.42 195.70,178.54 196.40,178.67 197.10,178.79 197.80,178.91 198.50,179.03 199.20,179.14 199.90,179.26 200.60,179.37 201.30,179.49 202.00,179.60 202.70,179.71 203.40,179.82 204.10,179.93 204.80,180.04 205.50,180.15 206.20,180.25 206.90,180.36 207.60,180.46 208.30,180.56 209.00,180.67 209.70,180.77 210.40,180.87 211.10,180.97 211.80,181.07 212.50,181.16 213.20,181.26 213.90,181.35 214.60,181.45 215.30,181.54 216.00,181.64 216.70,181.73 217.40,181.82 218.10,181.91 218.80,182.00 219.50,182.09 220.20,182.18 220.90,182.26 221.60,182.35 222.30,182.44 223.00,182.52 223.70,182.61 224.40,182.69 225.10,182.77 225.80,182.85 226.50,182.94 227.20,183.02 227.90,183.10 228.60,183.18 229.30,183.26 230.00,183.33 230.70,183.41 231.40,183.49 232.10,183.56 232.80,183.64 233.50,183.71 234.20,183.79 234.90,183.86 235.60,183.94 236.30,184.01 237.00,184.08 237.70,184.15 238.40,184.22 239.10,184.29 239.80,184.36 240.50,184.43 241.20,184.50 241.90,184.57 242.60,184.64 243.30,184.70 244.00,184.77 244.70,184.84 245.40,184.90 246.10,184.97 246.80,185.03 247.50,185.09 248.20,185.16 248.90,185.22 249.60,185.28 250.30,185.35 251.00,185.41 251.70,185.47 252.40,185.53 253.10,185.59 253.80,185.65 254.50,185.71 255.20,185.77 255.90,185.83 256.60,185.88 257.30,185.94 258.00,186.00 258.70,186.06 259.40,186.11 260.10,186.17 260.80,186.23 261.50,186.28 262.20,186.34 262.90,186.39 263.60,186.44 264.30,186.50 265.00,186.55 265.70,186.60 266.40,186.66 267.10,186.71 267.80,186.76 268.50,186.81 269.20,186.86 269.90,186.92 270.60,186.97 271.30,187.02 272.00,187.07 272.70,187.12 273.40,187.17 274.10,187.21 274.80,187.26 275.50,187.31 276.20,187.36 276.90,187.41 277.60,187.45 278.30,187.50 279.00,187.55 279.70,187.59 280.40,187.64 281.10,187.69 281.80,187.73 282.50,187.78 283.20,187.82 283.90,187.87 284.60,187.91 285.30,187.96 286.00,188.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"280\" y=\"216\" text-anchor=\"end\" font-size=\"14\" font-weight=\"bold\" fill=\"#006eb8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">y = 2</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"118\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{8}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{3}\\). It uses the asymptote value \\(2\\) for a as well as for b and never uses the point: \\(\\frac{2}{3} + 2 = \\frac{8}{3}\\). The asymptote gives b; a comes from the point.",
        "misconceptionId": "G9-EXPRULE:r2-A"
      },
      {
        "text": "\\(\\frac{10}{3}\\)",
        "correct": true,
        "feedback": "Correct. The asymptote gives \\(b = 2\\). At the point: \\(4 = \\frac{a}{2} + 2\\), so \\(a = 4\\). Then \\(y = \\frac{4}{3} + 2 = \\frac{10}{3}\\)."
      },
      {
        "text": "\\(\\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{5}\\). It puts b with \\(x\\) in the denominator; work out \\(a ÷ x\\) first, then add b.",
        "misconceptionId": "G9-FRACTION:r2-C"
      },
      {
        "text": "\\(\\frac{14}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{14}{3}\\). It finds a as \\(x × y = 2 × 4 = 8\\) without taking off b first; use \\(a = (4 − 2) × 2 = 4\\).",
        "misconceptionId": "G9-INCOMPLETE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a value on a shifted reciprocal curve.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-EXPRULE:r2-A",
        "description": "Chose \\(\\frac{8}{3}\\)",
        "rootCause": "Exponential Growth Rule Misapplied — It uses the asymptote value \\(2\\) for a as well as for b and never uses the point: \\(\\frac{2}{3} + 2 = \\frac{8}{3}\\).",
        "remediation": "The asymptote gives b; a comes from the point."
      },
      {
        "misconceptionId": "G9-FRACTION:r2-C",
        "description": "Chose \\(\\frac{4}{5}\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It puts b with \\(x\\) in the denominator; work out \\(a ÷ x\\) first, then add b.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r2-D",
        "description": "Chose \\(\\frac{14}{3}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It finds a as \\(x × y = 2 × 4 = 8\\) without taking off b first; use \\(a = (4 − 2) × 2 = 4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "A cubic has roots \\(−3\\), \\(2\\) and \\(4\\) and \\(y\\)-intercept \\(−48\\). Write its equation.",
    "options": [
      {
        "text": "\\(y = 2(x + 3)(x − 2)(x − 4)\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2(x + 3)(x − 2)(x − 4)\\). a has the wrong sign; check with the given point.",
        "misconceptionId": "G9-SIGN:r3-A"
      },
      {
        "text": "\\(y = −2(x + 3)(x − 2)(x − 4)\\)",
        "correct": true,
        "feedback": "Correct. \\(y = a(x + 3)(x − 2)(x − 4)\\). At \\(x = 0\\) the brackets multiply to \\(24\\), so \\(a × 24 = −48\\) and \\(a = −2\\): \\(y = −2(x + 3)(x − 2)(x − 4)\\)."
      },
      {
        "text": "\\(y = −48(x + 3)(x − 2)(x − 4)\\)",
        "correct": false,
        "feedback": "Chose \\(y = −48(x + 3)(x − 2)(x − 4)\\). It uses the given \\(y\\)-value as a. a is that value divided by the product of the brackets there, \\(24\\).",
        "misconceptionId": "G9-SIMULT:r3-C"
      },
      {
        "text": "\\(y = −2(x + 4)(x + 2)(x − 3)\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2(x + 4)(x + 2)(x − 3)\\). The bracket signs are wrong: a root at \\(x = 4\\) gives the factor \\((x − 4)\\).",
        "misconceptionId": "G9-SIGN:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the equation of a cubic from its sketch.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r3-A",
        "description": "Chose \\(y = 2(x + 3)(x − 2)(x − 4)\\)",
        "rootCause": "Sign Error (Negative Numbers) — . a has the wrong sign; check with the given point.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIMULT:r3-C",
        "description": "Chose \\(y = −48(x + 3)(x − 2)(x − 4)\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It uses the given \\(y\\)-value as a. a is that value divided by the product of the brackets there, \\(24\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIGN:r3-D",
        "description": "Chose \\(y = −2(x + 4)(x + 2)(x − 3)\\)",
        "rootCause": "Sign Error (Negative Numbers) — The bracket signs are wrong: a root at \\(x = 4\\) gives the factor \\((x − 4)\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "The broken line in the diagram passes through A and B. Write the inequality for the region on the side of the line that contains P.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 460\" width=\"404\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −7 to 7; point A at (−1, 0); point B at (1, 6); point P at (2, −1); a broken straight line passes through (−1, 0) and (1, 6).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −7 to 7; point A at (−1, 0); point B at (1, 6); point P at (2, −1); a broken straight line passes through (−1, 0) and (1, 6).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"370\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"382\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,230 379,225 379,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"436\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"197\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"197\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"108.67\" y1=\"426\" x2=\"239.33\" y2=\"34\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"174\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"222\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"230\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"54\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"258\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"276\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = 3x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x + 3\\). That is the boundary line only; the region needs an inequality.",
        "misconceptionId": "G9-INEQUALITY:r4-A"
      },
      {
        "text": "\\(y &lt; 3x − 1\\)",
        "correct": false,
        "feedback": "Chose \\(y &lt; 3x − 1\\). It uses where the line crosses the \\(x\\)-axis as c; c is where it crosses the \\(y\\)-axis.",
        "misconceptionId": "G9-INTERCEPT:r4-B"
      },
      {
        "text": "\\(y &lt; 3 − 3x\\)",
        "correct": false,
        "feedback": "Chose \\(y &lt; 3 − 3x\\). The gradient has the wrong sign: rise ÷ run between the two points is \\(3\\).",
        "misconceptionId": "G9-SIGN:r4-C"
      },
      {
        "text": "\\(y &lt; 3x + 3\\)",
        "correct": true,
        "feedback": "Correct. Gradient = rise ÷ run = \\(3\\), and the line crosses the \\(y\\)-axis at \\(3\\): \\(y = 3x + 3\\). At \\(x = 2\\) the line gives \\(9\\), and the point has \\(y = −1\\), so it is below: \\(y &lt; 3x + 3\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing the inequality for a region from two points.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:r4-A",
        "description": "Chose \\(y = 3x + 3\\)",
        "rootCause": "Inequality Direction Reversed — That is the boundary line only; the region needs an inequality.",
        "remediation": "Multiplying or dividing an inequality by a negative number reverses its direction."
      },
      {
        "misconceptionId": "G9-INTERCEPT:r4-B",
        "description": "Chose \\(y &lt; 3x − 1\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — It uses where the line crosses the \\(x\\)-axis as c; c is where it crosses the \\(y\\)-axis.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G9-SIGN:r4-C",
        "description": "Chose \\(y &lt; 3 − 3x\\)",
        "rootCause": "Sign Error (Negative Numbers) — The gradient has the wrong sign: rise ÷ run between the two points is \\(3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Sketching curves",
    "question": "Find the equation of the quadratic with roots \\(−3\\) and \\(1\\) that crosses the \\(y\\)-axis at \\(−6\\), in the form \\(y = a(x − p)(x − q)\\).",
    "options": [
      {
        "text": "\\(y = 2(x + 3)(x − 1)\\)",
        "correct": true,
        "feedback": "Correct. Roots \\(−3\\) and \\(1\\) give \\(y = a(x + 3)(x − 1)\\). At \\(x = 0\\): \\(a × (−3) = −6\\), so \\(a = 2\\) and \\(y = 2(x + 3)(x − 1)\\)."
      },
      {
        "text": "\\(y = 2(x + 1)(x − 3)\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2(x + 1)(x − 3)\\). The bracket signs are wrong: a root at \\(x = −3\\) gives the factor \\((x + 3)\\).",
        "misconceptionId": "G9-SIGN:r5-B"
      },
      {
        "text": "\\(y = −6(x + 3)(x − 1)\\)",
        "correct": false,
        "feedback": "Chose \\(y = −6(x + 3)(x − 1)\\). It uses the \\(y\\)-intercept as a. a is the \\(y\\)-intercept divided by \\(−3 × 1\\).",
        "misconceptionId": "G9-SIMULT:r5-C"
      },
      {
        "text": "\\(y = −2(x + 3)(x − 1)\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2(x + 3)(x − 1)\\). a has the wrong sign: check the \\(y\\)-intercept with \\(x = 0\\).",
        "misconceptionId": "G9-SIGN:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the equation of a quadratic from its graph.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r5-B",
        "description": "Chose \\(y = 2(x + 1)(x − 3)\\)",
        "rootCause": "Sign Error (Negative Numbers) — The bracket signs are wrong: a root at \\(x = −3\\) gives the factor \\((x + 3)\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIMULT:r5-C",
        "description": "Chose \\(y = −6(x + 3)(x − 1)\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It uses the \\(y\\)-intercept as a. a is the \\(y\\)-intercept divided by \\(−3 × 1\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIGN:r5-D",
        "description": "Chose \\(y = −2(x + 3)(x − 1)\\)",
        "rootCause": "Sign Error (Negative Numbers) — . a has the wrong sign: check the \\(y\\)-intercept with \\(x = 0\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "\\(x^{2} − 4 = 0\\) is not the equation of the drawn curve \\(y = x^{2} − 3x\\). Rearrange it, decide which straight line to add, and read the solutions.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 264 488\" width=\"264\" height=\"488\" role=\"img\" aria-label=\"A coordinate grid with x from −3 to 4 and y from −3 to 12; the curve y = x² − 3x is drawn for x from −2 to 4.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −3 to 4 and y from −3 to 12; the curve y = x² − 3x is drawn for x from −2 to 4.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"230\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"230\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"230\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"230\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"230\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"230\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"230\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"230\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"230\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"230\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"230\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"242\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"248,370 239,365 239,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"118\" y1=\"464\" x2=\"118\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"118,16 113,25 123,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"246\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"128\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"113\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"113\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"113\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"113\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"113\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"113\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"113\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"113\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"113\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"113\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"113\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"113\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"113\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"113\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"113\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"113\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"62.00,90.00 62.70,94.88 63.40,99.73 64.10,104.54 64.80,109.32 65.50,114.06 66.20,118.77 66.90,123.44 67.60,128.08 68.30,132.68 69.00,137.25 69.70,141.78 70.40,146.28 71.10,150.74 71.80,155.17 72.50,159.56 73.20,163.92 73.90,168.24 74.60,172.53 75.30,176.78 76.00,181.00 76.70,185.18 77.40,189.33 78.10,193.44 78.80,197.52 79.50,201.56 80.20,205.57 80.90,209.54 81.60,213.48 82.30,217.38 83.00,221.25 83.70,225.08 84.40,228.88 85.10,232.64 85.80,236.37 86.50,240.06 87.20,243.72 87.90,247.34 88.60,250.93 89.30,254.48 90.00,258.00 90.70,261.48 91.40,264.93 92.10,268.34 92.80,271.72 93.50,275.06 94.20,278.37 94.90,281.64 95.60,284.88 96.30,288.08 97.00,291.25 97.70,294.38 98.40,297.48 99.10,300.54 99.80,303.57 100.50,306.56 101.20,309.52 101.90,312.44 102.60,315.33 103.30,318.18 104.00,321.00 104.70,323.78 105.40,326.53 106.10,329.24 106.80,331.92 107.50,334.56 108.20,337.17 108.90,339.74 109.60,342.28 110.30,344.78 111.00,347.25 111.70,349.68 112.40,352.08 113.10,354.44 113.80,356.77 114.50,359.06 115.20,361.32 115.90,363.54 116.60,365.73 117.30,367.88 118.00,370.00 118.70,372.08 119.40,374.13 120.10,376.14 120.80,378.12 121.50,380.06 122.20,381.97 122.90,383.84 123.60,385.68 124.30,387.48 125.00,389.25 125.70,390.98 126.40,392.68 127.10,394.34 127.80,395.97 128.50,397.56 129.20,399.12 129.90,400.64 130.60,402.13 131.30,403.58 132.00,405.00 132.70,406.38 133.40,407.73 134.10,409.04 134.80,410.32 135.50,411.56 136.20,412.77 136.90,413.94 137.60,415.08 138.30,416.18 139.00,417.25 139.70,418.28 140.40,419.28 141.10,420.24 141.80,421.17 142.50,422.06 143.20,422.92 143.90,423.74 144.60,424.53 145.30,425.28 146.00,426.00 146.70,426.68 147.40,427.33 148.10,427.94 148.80,428.52 149.50,429.06 150.20,429.57 150.90,430.04 151.60,430.48 152.30,430.88 153.00,431.25 153.70,431.58 154.40,431.88 155.10,432.14 155.80,432.37 156.50,432.56 157.20,432.72 157.90,432.84 158.60,432.93 159.30,432.98 160.00,433.00 160.70,432.98 161.40,432.93 162.10,432.84 162.80,432.72 163.50,432.56 164.20,432.37 164.90,432.14 165.60,431.88 166.30,431.58 167.00,431.25 167.70,430.88 168.40,430.48 169.10,430.04 169.80,429.57 170.50,429.06 171.20,428.52 171.90,427.94 172.60,427.33 173.30,426.68 174.00,426.00 174.70,425.28 175.40,424.53 176.10,423.74 176.80,422.92 177.50,422.06 178.20,421.17 178.90,420.24 179.60,419.28 180.30,418.28 181.00,417.25 181.70,416.18 182.40,415.08 183.10,413.94 183.80,412.77 184.50,411.56 185.20,410.32 185.90,409.04 186.60,407.73 187.30,406.38 188.00,405.00 188.70,403.58 189.40,402.13 190.10,400.64 190.80,399.12 191.50,397.56 192.20,395.97 192.90,394.34 193.60,392.68 194.30,390.98 195.00,389.25 195.70,387.48 196.40,385.68 197.10,383.84 197.80,381.97 198.50,380.06 199.20,378.12 199.90,376.14 200.60,374.13 201.30,372.08 202.00,370.00 202.70,367.88 203.40,365.73 204.10,363.54 204.80,361.32 205.50,359.06 206.20,356.77 206.90,354.44 207.60,352.08 208.30,349.68 209.00,347.25 209.70,344.78 210.40,342.28 211.10,339.74 211.80,337.17 212.50,334.56 213.20,331.92 213.90,329.24 214.60,326.53 215.30,323.78 216.00,321.00 216.70,318.18 217.40,315.33 218.10,312.44 218.80,309.52 219.50,306.56 220.20,303.57 220.90,300.54 221.60,297.48 222.30,294.38 223.00,291.25 223.70,288.08 224.40,284.88 225.10,281.64 225.80,278.37 226.50,275.06 227.20,271.72 227.90,268.34 228.60,264.93 229.30,261.48 230.00,258.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 0\\) and \\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 0\\) and \\(x = 3\\). Those are where the curve meets the axis, which solves \\(x^{2} − 3x = 0\\). Draw the line \\(y = 4 − 3x\\) and read where it meets the curve.",
        "misconceptionId": "G9-SIMULT:r6-A"
      },
      {
        "text": "\\(x = \\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{4}{3}\\). That is where the added line \\(y = 4 − 3x\\) crosses the \\(x\\)-axis; the solutions are where it meets the curve.",
        "misconceptionId": "G9-SIMULT:r6-B"
      },
      {
        "text": "\\(x = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2\\). The line \\(y = 4 − 3x\\) meets the curve twice; there are two solutions.",
        "misconceptionId": "G9-SIMULT:r6-C"
      },
      {
        "text": "\\(x = −2\\) and \\(x = 2\\)",
        "correct": true,
        "feedback": "Correct. Rearrange so that the curve is on one side: \\(x^{2} − 3x = 4 − 3x\\). Draw \\(y = 4 − 3x\\); it meets the curve at \\(x = −2\\) and \\(x = 2\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the line to draw to solve an equation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r6-A",
        "description": "Chose \\(x = 0\\) and \\(x = 3\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Those are where the curve meets the axis, which solves \\(x^{2} − 3x = 0\\).",
        "remediation": "Draw the line \\(y = 4 − 3x\\) and read where it meets the curve."
      },
      {
        "misconceptionId": "G9-SIMULT:r6-B",
        "description": "Chose \\(x = \\frac{4}{3}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — That is where the added line \\(y = 4 − 3x\\) crosses the \\(x\\)-axis; the solutions are where it meets the curve.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:r6-C",
        "description": "Chose \\(x = 2\\)",
        "rootCause": "Simultaneous Equations Substitution Error — The line \\(y = 4 − 3x\\) meets the curve twice; there are two solutions.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "The solid line through (\\(−3\\), \\(7\\)) and (\\(−1\\), \\(3\\)) is the edge of a region containing (\\(0\\), \\(−4\\)). Kavya finds the inequality for the region. Step 1: gradient = \\((−1 − (−3)) ÷ (3 − 7) = −\\frac{1}{2}\\); Step 2: \\(c = 7 − (−\\frac{1}{2} × (−3)) = \\frac{11}{2}\\); Step 3: (\\(0\\), \\(−4\\)) is below the line, so the region is \\(y ≤ \\frac{11}{2} − \\frac{x}{2}\\). Which step is the first one with a mistake?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is not where the first mistake is: the first mistake is earlier, in Step 1, where the gradient is rise ÷ run, change in \\(y\\) over change in \\(x\\), not the other way up.",
        "misconceptionId": "G9-STEP:r7-A"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is not where the first mistake is: the first mistake is earlier, in Step 1, where the gradient is rise ÷ run, change in \\(y\\) over change in \\(x\\), not the other way up.",
        "misconceptionId": "G9-STEP:r7-B"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: the gradient is rise ÷ run, change in \\(y\\) over change in \\(x\\), not the other way up.",
        "misconceptionId": "G9-STEP:r7-C"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 1: the gradient is rise ÷ run, change in \\(y\\) over change in \\(x\\), not the other way up."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a learner's region working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r7-A",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is not where the first mistake is: the first mistake is earlier, in Step 1, where the gradient is rise ÷ run, change in \\(y\\) over change in \\(x\\), not the other way up.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r7-B",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is not where the first mistake is: the first mistake is earlier, in Step 1, where the gradient is rise ÷ run, change in \\(y\\) over change in \\(x\\), not the other way up.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r7-C",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: the gradient is rise ÷ run, change in \\(y\\) over change in \\(x\\), not the other way up.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Cubic, reciprocal and exponential graphs",
    "question": "The curve \\(y = a × 3^{x}\\) goes through (\\(2\\), \\(27\\)). What is \\(y\\) when \\(x = 4\\)?",
    "options": [
      {
        "text": "\\(243\\)",
        "correct": true,
        "feedback": "Correct. \\(27 = a × 3^{2} = a × 9\\), so \\(a = 3\\). Then \\(y = 3 × 3^{4} = 243\\)."
      },
      {
        "text": "\\(81\\)",
        "correct": false,
        "feedback": "Chose \\(81\\). It uses the power \\(3\\) instead of \\(4\\).",
        "misconceptionId": "G9-INDEX:r8-B"
      },
      {
        "text": "\\(2187\\)",
        "correct": false,
        "feedback": "Chose \\(2187\\). It starts from the given value \\(27\\) but still uses the power \\(4\\); from the marked point only \\(2\\) more steps are needed (or start from a).",
        "misconceptionId": "G9-INDEX:r8-C"
      },
      {
        "text": "\\(51\\)",
        "correct": false,
        "feedback": "Chose \\(51\\). It continues the graph as a straight line; an exponential graph grows (or shrinks) by the same factor at each step.",
        "misconceptionId": "G9-INDEX:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for predicting a value of an exponential graph off the grid.",
    "forward": "In a later chapter the steepness of a curve is read as a rate of change, such as a speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r8-B",
        "description": "Chose \\(81\\)",
        "rootCause": "Exponent Rule Confused — It uses the power \\(3\\) instead of \\(4\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:r8-C",
        "description": "Chose \\(2187\\)",
        "rootCause": "Exponent Rule Confused — It starts from the given value \\(27\\) but still uses the power \\(4\\); from the marked point only \\(2\\) more steps are needed (or start from a).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:r8-D",
        "description": "Chose \\(51\\)",
        "rootCause": "Exponent Rule Confused — It continues the graph as a straight line; an exponential graph grows (or shrinks) by the same factor at each step.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Regions: several inequalities",
    "question": "What is the area, in square units, of the unshaded triangle? Read its three corners where the boundary lines cross, then use half base times height.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 376 404\" width=\"376\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −1 to 10 and y from −1 to 11; a solid straight line passes through (1, 0) and (1, 1); a solid straight line passes through (0, 2) and (1, 2); a solid straight line passes through (0, 10) and (1, 9); the side of each line away from (3, 4) is shaded, leaving that region clear.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −1 to 10 and y from −1 to 11; a solid straight line passes through (1, 0) and (1, 1); a solid straight line passes through (0, 2) and (1, 2); a solid straight line passes through (0, 10) and (1, 9); the side of each line away from (3, 4) is shaded, leaving that region clear.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"342\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"342\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shade\" points=\"34,370 90,370 90,34 34,34\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<polygon class=\"shade\" points=\"34,370 342,370 342,286 34,286\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<polygon class=\"shade\" points=\"342,342 342,34 34,34\" fill=\"#b6bfc1\" fill-opacity=\"0.55\" stroke=\"none\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"342\" x2=\"354\" y2=\"342\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,342 351,337 351,347\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"380\" x2=\"62\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,16 57,25 67,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"362\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"72\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"230\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"258\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"286\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"314\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"342\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"57\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"57\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"57\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"57\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"origin\" x=\"57\" y=\"357\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"90\" y1=\"370\" x2=\"90\" y2=\"34\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"34\" y1=\"286\" x2=\"342\" y2=\"286\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"342\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{49}{2}\\) square units",
        "correct": true,
        "feedback": "Correct. The corners are (\\(1\\), \\(2\\)), (\\(8\\), \\(2\\)), (\\(1\\), \\(9\\)). The two short sides are \\(7\\) and \\(7\\), so the area is ½ × \\(7 × 7 = \\frac{49}{2}\\) square units."
      },
      {
        "text": "\\(36\\) square units",
        "correct": false,
        "feedback": "Chose \\(36\\) square units. That counts the whole-number points; area measures the space, ½ × base × height.",
        "misconceptionId": "G9-COUNT:r9-B"
      },
      {
        "text": "\\(7\\) square units",
        "correct": false,
        "feedback": "Chose \\(7\\) square units. That is the length of the base only; the area is ½ × base × height.",
        "misconceptionId": "G9-INCOMPLETE:r9-C"
      },
      {
        "text": "\\(14\\) square units",
        "correct": false,
        "feedback": "Chose \\(14\\) square units. It adds the two short sides instead of using ½ × base × height.",
        "misconceptionId": "G9-WRONGOP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the area of a region.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:r9-B",
        "description": "Chose \\(36\\) square units",
        "rootCause": "Counting Off-By-One — That counts the whole-number points; area measures the space, ½ × base × height.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r9-C",
        "description": "Chose \\(7\\) square units",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is the length of the base only; the area is ½ × base × height.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:r9-D",
        "description": "Chose \\(14\\) square units",
        "rootCause": "Wrong Operation Substituted — It adds the two short sides instead of using ½ × base × height.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Solving equations graphically",
    "question": "Divya tests two \\(x\\)-values by substitution in \\(y = x^{2} − 4x + 3\\) to find where its line of symmetry is. Step 1: substituting \\(x = 1\\) gives \\(1^{2} − 4 + 3 = 0\\); Step 2: substituting \\(x = 3\\) gives \\(3^{2} − 12 + 3 = 0\\); Step 3: the two results are equal, so the line of symmetry is \\(x = 2\\). Which step contains the first error?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is correct: every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G9-STEP:r10-A"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct: every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G9-STEP:r10-B"
      },
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is right: each line follows from the one before, so there is no mistake."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct: every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G9-STEP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a learner's graph working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r10-A",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: every step follows from the one before, so there is no mistake.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r10-B",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: every step follows from the one before, so there is no mistake.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r10-D",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: every step follows from the one before, so there is no mistake.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Regions: one inequality",
    "question": "A school buys \\(x\\) footballs at ₹\\(800\\) each and \\(y\\) cricket bats at ₹\\(200\\) each. It can spend less than ₹\\(3000\\) and needs at least \\(7\\) items in all. Which plan meets both rules?",
    "options": [
      {
        "text": "\\(1\\) football and \\(4\\) cricket bats",
        "correct": false,
        "feedback": "Chose \\(1\\) football and \\(4\\) cricket bats. It costs ₹\\(1600\\), within the budget, but it has only \\(5\\) items; at least \\(7\\) are needed.",
        "misconceptionId": "G9-COMPARE:r11-A"
      },
      {
        "text": "\\(2\\) footballs and \\(6\\) cricket bats",
        "correct": true,
        "feedback": "Correct. The budget rule is \\(800x + 200y &lt; 3000\\). The plan \\(2\\) and \\(6\\) costs \\(800 × 2 + 200 × 6 =\\) ₹\\(2800\\), which fits. It has \\(8\\) items, at least \\(7\\)."
      },
      {
        "text": "\\(10\\) footballs and \\(1\\) cricket bat",
        "correct": false,
        "feedback": "Chose \\(10\\) footballs and \\(1\\) cricket bat. It fits only if the two prices are swapped; it really costs ₹\\(8200\\).",
        "misconceptionId": "G9-SWAP:r11-C"
      },
      {
        "text": "\\(2\\) footballs and \\(7\\) cricket bats",
        "correct": false,
        "feedback": "Chose \\(2\\) footballs and \\(7\\) cricket bats. It costs exactly ₹\\(3000\\), but the cost must be less than ₹\\(3000\\).",
        "misconceptionId": "G9-CONSTRAINT:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing a plan that meets a money limit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:r11-A",
        "description": "Chose \\(1\\) football and \\(4\\) cricket bats",
        "rootCause": "Values Not Actually Compared — It costs ₹\\(1600\\), within the budget, but it has only \\(5\\) items; at least \\(7\\) are needed.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-SWAP:r11-C",
        "description": "Chose \\(10\\) footballs and \\(1\\) cricket bat",
        "rootCause": "Values Swapped (Order Confused) — It fits only if the two prices are swapped; it really costs ₹\\(8200\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G9-CONSTRAINT:r11-D",
        "description": "Chose \\(2\\) footballs and \\(7\\) cricket bats",
        "rootCause": "Constraint Not Checked (Optimisation) — It costs exactly ₹\\(3000\\), but the cost must be less than ₹\\(3000\\).",
        "remediation": "Test the chosen plan against every condition (cost, limits, strict or not) before deciding it is the best."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Quadratic graphs",
    "question": "A gate top is the parabola \\(y = a\\)·\\(x(12 − x)\\), meeting the posts at \\(x = 0\\) and \\(x = 12\\), with height \\(3\\) in the middle. Find its height at \\(x = 4\\).",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). It scales the height in proportion to the distance, \\(3 × 4 ÷ 6\\), as if the path were straight. A parabola rises faster near the ends.",
        "misconceptionId": "G9-PROPORTION:r12-A"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). That is the greatest height, at \\(x = 6\\); the question asks for \\(x = 4\\).",
        "misconceptionId": "G9-WRONGQ:r12-B"
      },
      {
        "text": "\\(\\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{3}\\). It treats the path as \\(y = a × x × x\\) rising from the start to the top: \\(3 × 4 × 4 ÷ (6 × 6) = \\frac{4}{3}\\). The curve is \\(y = a\\)·\\(x(12 − x)\\), which rises fastest near the start.",
        "misconceptionId": "G9-SIMULT:r12-C"
      },
      {
        "text": "\\(\\frac{8}{3}\\)",
        "correct": true,
        "feedback": "Correct. Take \\(y = a\\)·\\(x(12 − x)\\). At the middle, \\(x = 6\\): \\(a × 36 = 3\\), so \\(a = \\frac{1}{12}\\). Then \\(y = \\frac{1}{12} × 4 × 8 = \\frac{8}{3}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for using a quadratic model of an arch or path.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PROPORTION:r12-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It scales the height in proportion to the distance, \\(3 × 4 ÷ 6\\), as if the path were straight.",
        "remediation": "A parabola rises faster near the ends."
      },
      {
        "misconceptionId": "G9-WRONGQ:r12-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Wrong Value Reported — That is the greatest height, at \\(x = 6\\); the question asks for \\(x = 4\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-SIMULT:r12-C",
        "description": "Chose \\(\\frac{4}{3}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It treats the path as \\(y = a × x × x\\) rising from the start to the top: \\(3 × 4 × 4 ÷ (6 × 6) = \\frac{4}{3}\\).",
        "remediation": "The curve is \\(y = a\\)·\\(x(12 − x)\\), which rises fastest near the start."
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
  title: "Graphs of Curves — Synthesis",
  subtitle: "Grade 9 · Level 3 · Synthesis",
  description: "Quadratic, cubic, reciprocal and exponential graphs, solving equations graphically, sketching curves, and regions defined by inequalities — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> In this diagnostic most questions join two ideas: you read a graph and then use it, find a rule and then predict with it, or turn a description into inequalities and then test points. Before you calculate, decide what the question is really asking, then plan the order of your steps. There is no calculator and no time limit: the thinking is the point. Some questions show a coordinate grid: one square is one unit on both axes. In region questions the UNWANTED side of each line is shaded, so the region you want is left clear; a solid line means the line itself is included (≤ or ≥), a broken line means it is not (&lt; or &gt;).</p><p>A few questions show a learner's working: find the first step that is wrong. You will meet all six topics, mixed together.</p>",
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
