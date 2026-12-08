// Rates of Change — Grade 9, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch10-rates-of-change-level-1.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch10RatesOfChangeL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-10-rates-of-change";
const CHAPTER_NAME = "Rates of Change";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Distance–time and conversion graphs",
  "C2": "Speed–time graphs and acceleration",
  "C3": "Distance as the area under a speed–time graph",
  "C4": "The gradient of a curve",
  "C5": "Derivatives",
  "C6": "Stationary points"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "Read from the electricity price graph (units across, ₹ up) the cost of \\(70\\) units.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 448 628\" width=\"448\" height=\"628\" role=\"img\" aria-label=\"A coordinate grid with n from 0 to 110 and ₹ from 0 to 800; one square across is 10 units and one square up is 40; a graph is drawn in straight sections through (0, 0), (100, 800).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with n from 0 to 110 and ₹ from 0 to 800; one square across is 10 units and one square up is 40; a graph is drawn in straight sections through (0, 0), (100, 800).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"594\" x2=\"342\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"566\" x2=\"342\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"342\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"342\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"342\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"342\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"342\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"342\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"342\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"594\" x2=\"354\" y2=\"594\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,594 351,589 351,599\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"604\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"614\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">n (units)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">₹</text>\n<text class=\"xt\" x=\"62\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"90\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"118\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"146\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"xt\" x=\"174\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"xt\" x=\"202\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"xt\" x=\"230\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"xt\" x=\"258\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"xt\" x=\"286\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">90</text>\n<text class=\"xt\" x=\"314\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">100</text>\n<text class=\"xt\" x=\"342\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">110</text>\n<text class=\"yt\" x=\"29\" y=\"570\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"yt\" x=\"29\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">120</text>\n<text class=\"yt\" x=\"29\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">160</text>\n<text class=\"yt\" x=\"29\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">200</text>\n<text class=\"yt\" x=\"29\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">240</text>\n<text class=\"yt\" x=\"29\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">280</text>\n<text class=\"yt\" x=\"29\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">320</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">360</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">400</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">440</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">480</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">520</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">560</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">600</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">640</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">680</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">720</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">760</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">800</text>\n<text class=\"origin\" x=\"29\" y=\"609\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,594 314,34\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"594\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"314\" cy=\"34\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "₹\\(640\\)",
        "correct": false,
        "feedback": "Chose ₹\\(640\\). It reads the graph at \\(80\\), the next grid line along, not at \\(70\\).",
        "misconceptionId": "G9-GRAPHREAD:w1-A"
      },
      {
        "text": "₹\\(600\\)",
        "correct": false,
        "feedback": "Chose ₹\\(600\\). It reads one grid line too high; each square up is \\(40\\), and the line is at \\(560\\).",
        "misconceptionId": "G9-GRAPHREAD:w1-B"
      },
      {
        "text": "₹\\(560\\)",
        "correct": true,
        "feedback": "Correct. Up from \\(70\\) to the line, then across: ₹\\(560\\) (each square up is ₹\\(40\\))."
      },
      {
        "text": "₹\\(480\\)",
        "correct": false,
        "feedback": "Chose ₹\\(480\\). It reads the graph at \\(60\\), the grid line before \\(70\\).",
        "misconceptionId": "G9-GRAPHREAD:w1-D"
      }
    ],
    "retryHint": "Go up from the given amount to the line, then across, using the scale.",
    "backward": "Reading values from a graph with a scale, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHREAD:w1-A",
        "description": "Chose ₹\\(640\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads the graph at \\(80\\), the next grid line along, not at \\(70\\).",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w1-B",
        "description": "Chose ₹\\(600\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads one grid line too high; each square up is \\(40\\), and the line is at \\(560\\).",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w1-D",
        "description": "Chose ₹\\(480\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads the graph at \\(60\\), the grid line before \\(70\\).",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "The graph shows the curve \\(y = x^{2} + 2x − 8\\). For what value of \\(x\\) is the gradient of the curve zero?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 236 376\" width=\"236\" height=\"376\" role=\"img\" aria-label=\"A coordinate grid with x from −4 to 2 and y from −10 to 1; the curve y = x² + 2x − 8 is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −4 to 2 and y from −10 to 1; the curve y = x² + 2x − 8 is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"202\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"202\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"202\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"202\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"62\" x2=\"214\" y2=\"62\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,62 211,57 211,67\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"146\" y1=\"352\" x2=\"146\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"146,16 141,25 151,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"82\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"156\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"77\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"62\" y=\"77\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"90\" y=\"77\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"118\" y=\"77\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"174\" y=\"77\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"202\" y=\"77\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"141\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−10</text>\n<text class=\"yt\" x=\"141\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"141\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"141\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"141\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"141\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"141\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"141\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"141\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"141\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"141\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"origin\" x=\"141\" y=\"77\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,62.00 34.70,66.18 35.40,70.33 36.10,74.44 36.80,78.52 37.50,82.56 38.20,86.57 38.90,90.54 39.60,94.48 40.30,98.38 41.00,102.25 41.70,106.08 42.40,109.88 43.10,113.64 43.80,117.37 44.50,121.06 45.20,124.72 45.90,128.34 46.60,131.93 47.30,135.48 48.00,139.00 48.70,142.48 49.40,145.93 50.10,149.34 50.80,152.72 51.50,156.06 52.20,159.37 52.90,162.64 53.60,165.88 54.30,169.08 55.00,172.25 55.70,175.38 56.40,178.48 57.10,181.54 57.80,184.57 58.50,187.56 59.20,190.52 59.90,193.44 60.60,196.33 61.30,199.18 62.00,202.00 62.70,204.78 63.40,207.53 64.10,210.24 64.80,212.92 65.50,215.56 66.20,218.17 66.90,220.74 67.60,223.28 68.30,225.78 69.00,228.25 69.70,230.68 70.40,233.08 71.10,235.44 71.80,237.77 72.50,240.06 73.20,242.32 73.90,244.54 74.60,246.73 75.30,248.88 76.00,251.00 76.70,253.08 77.40,255.13 78.10,257.14 78.80,259.12 79.50,261.06 80.20,262.97 80.90,264.84 81.60,266.68 82.30,268.48 83.00,270.25 83.70,271.98 84.40,273.68 85.10,275.34 85.80,276.97 86.50,278.56 87.20,280.12 87.90,281.64 88.60,283.13 89.30,284.58 90.00,286.00 90.70,287.38 91.40,288.73 92.10,290.04 92.80,291.32 93.50,292.56 94.20,293.77 94.90,294.94 95.60,296.08 96.30,297.18 97.00,298.25 97.70,299.28 98.40,300.28 99.10,301.24 99.80,302.17 100.50,303.06 101.20,303.92 101.90,304.74 102.60,305.53 103.30,306.28 104.00,307.00 104.70,307.68 105.40,308.33 106.10,308.94 106.80,309.52 107.50,310.06 108.20,310.57 108.90,311.04 109.60,311.48 110.30,311.88 111.00,312.25 111.70,312.58 112.40,312.88 113.10,313.14 113.80,313.37 114.50,313.56 115.20,313.72 115.90,313.84 116.60,313.93 117.30,313.98 118.00,314.00 118.70,313.98 119.40,313.93 120.10,313.84 120.80,313.72 121.50,313.56 122.20,313.37 122.90,313.14 123.60,312.88 124.30,312.58 125.00,312.25 125.70,311.88 126.40,311.48 127.10,311.04 127.80,310.57 128.50,310.06 129.20,309.52 129.90,308.94 130.60,308.33 131.30,307.68 132.00,307.00 132.70,306.28 133.40,305.53 134.10,304.74 134.80,303.92 135.50,303.06 136.20,302.17 136.90,301.24 137.60,300.28 138.30,299.28 139.00,298.25 139.70,297.18 140.40,296.08 141.10,294.94 141.80,293.77 142.50,292.56 143.20,291.32 143.90,290.04 144.60,288.73 145.30,287.38 146.00,286.00 146.70,284.58 147.40,283.13 148.10,281.64 148.80,280.12 149.50,278.56 150.20,276.97 150.90,275.34 151.60,273.68 152.30,271.98 153.00,270.25 153.70,268.48 154.40,266.68 155.10,264.84 155.80,262.97 156.50,261.06 157.20,259.12 157.90,257.14 158.60,255.13 159.30,253.08 160.00,251.00 160.70,248.88 161.40,246.73 162.10,244.54 162.80,242.32 163.50,240.06 164.20,237.77 164.90,235.44 165.60,233.08 166.30,230.68 167.00,228.25 167.70,225.78 168.40,223.28 169.10,220.74 169.80,218.17 170.50,215.56 171.20,212.92 171.90,210.24 172.60,207.53 173.30,204.78 174.00,202.00 174.70,199.18 175.40,196.33 176.10,193.44 176.80,190.52 177.50,187.56 178.20,184.57 178.90,181.54 179.60,178.48 180.30,175.38 181.00,172.25 181.70,169.08 182.40,165.88 183.10,162.64 183.80,159.37 184.50,156.06 185.20,152.72 185.90,149.34 186.60,145.93 187.30,142.48 188.00,139.00 188.70,135.48 189.40,131.93 190.10,128.34 190.80,124.72 191.50,121.06 192.20,117.37 192.90,113.64 193.60,109.88 194.30,106.08 195.00,102.25 195.70,98.38 196.40,94.48 197.10,90.54 197.80,86.57 198.50,82.56 199.20,78.52 199.90,74.44 200.60,70.33 201.30,66.18 202.00,62.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = −8\\)",
        "correct": false,
        "feedback": "Chose \\(x = −8\\). That number is the \\(y\\)-value where the curve crosses the \\(y\\)-axis, not an \\(x\\)-value; the gradient is zero at the turning point.",
        "misconceptionId": "G9-GRADIENT:w2-A"
      },
      {
        "text": "\\(x = −4\\)",
        "correct": false,
        "feedback": "Chose \\(x = −4\\). That is where the curve meets the \\(x\\)-axis \\((y = 0)\\); the gradient is zero at the turning point.",
        "misconceptionId": "G9-GRADIENT:w2-B"
      },
      {
        "text": "\\(x = −9\\)",
        "correct": false,
        "feedback": "Chose \\(x = −9\\). That is the \\(y\\)-value at the turning point; the question asks for the \\(x\\)-value.",
        "misconceptionId": "G9-WRONGQ:w2-C"
      },
      {
        "text": "\\(x = −1\\)",
        "correct": true,
        "feedback": "Correct. The tangent is flat at the turning point of the curve, at \\(x = −1\\)."
      }
    ],
    "retryHint": "The gradient is zero at the turning point, where the tangent is flat.",
    "backward": "Graphs of curves and their turning points, from Chapter 9 (Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRADIENT:w2-A",
        "description": "Chose \\(x = −8\\)",
        "rootCause": "Gradient of a Graph Misread — That number is the \\(y\\)-value where the curve crosses the \\(y\\)-axis, not an \\(x\\)-value; the gradient is zero at the turning point.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-GRADIENT:w2-B",
        "description": "Chose \\(x = −4\\)",
        "rootCause": "Gradient of a Graph Misread — That is where the curve meets the \\(x\\)-axis \\((y = 0)\\); the gradient is zero at the turning point.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-WRONGQ:w2-C",
        "description": "Chose \\(x = −9\\)",
        "rootCause": "Wrong Value Reported — That is the \\(y\\)-value at the turning point; the question asks for the \\(x\\)-value.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "The speed of a skater rises steadily from \\(2\\) m/s to \\(6\\) m/s over \\(2\\) s. Find their acceleration in m/s².",
    "options": [
      {
        "text": "\\(\\frac{1}{2}\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\) m/s². It divides the time by the change in speed, \\(2 ÷ 4\\); acceleration is change in speed ÷ time.",
        "misconceptionId": "G9-RATE:w3-A"
      },
      {
        "text": "\\(6\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(6\\) m/s². That is a speed, not an acceleration; divide the change in speed by the time.",
        "misconceptionId": "G9-RATE:w3-B"
      },
      {
        "text": "\\(8\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(8\\) m/s². It works out \\(4 × 2 = 8\\); acceleration is change in speed ÷ time.",
        "misconceptionId": "G9-RATE:w3-C"
      },
      {
        "text": "\\(2\\) m/s²",
        "correct": true,
        "feedback": "Correct. Change in speed \\(6 − 2 = 4\\) m/s in \\(2\\) s: \\(4 ÷ 2 = 2\\) m/s²."
      }
    ],
    "retryHint": "Acceleration = change in speed ÷ time taken.",
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:w3-A",
        "description": "Chose \\(\\frac{1}{2}\\) m/s²",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides the time by the change in speed, \\(2 ÷ 4\\); acceleration is change in speed ÷ time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:w3-B",
        "description": "Chose \\(6\\) m/s²",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is a speed, not an acceleration; divide the change in speed by the time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:w3-C",
        "description": "Chose \\(8\\) m/s²",
        "rootCause": "Rate Misread (Speed, Density, Average) — It works out \\(4 × 2 = 8\\); acceleration is change in speed ÷ time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "Find \\(\\frac{dy}{dx}\\) for the straight line \\(y = −7x + 11\\).",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = 1\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 1\\). \\(x\\) differentiates to \\(1\\), so \\(−7x\\) differentiates to \\(−7 × 1 = −7\\).",
        "misconceptionId": "G9-DERIVATIVE:w4-A"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 4\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 4\\). It adds the constant: \\(−7 + 11\\); a constant on its own differentiates to \\(0\\).",
        "misconceptionId": "G9-PARTIAL:w4-B"
      },
      {
        "text": "\\(\\frac{dy}{dx} = −7\\)",
        "correct": true,
        "feedback": "Correct. \\(−7x\\) differentiates to \\(−7\\) and the constant \\(11\\) to \\(0\\), so the answer is \\(−7\\)."
      },
      {
        "text": "\\(\\frac{dy}{dx} = 0\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 0\\). Only the constant gives \\(0\\); \\(−7x\\) differentiates to \\(−7\\).",
        "misconceptionId": "G9-INCOMPLETE:w4-D"
      }
    ],
    "retryHint": "mx differentiates to m; a constant differentiates to \\(0\\).",
    "backward": "The equation \\(y\\) = mx + c of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DERIVATIVE:w4-A",
        "description": "Chose \\(\\frac{dy}{dx} = 1\\)",
        "rootCause": "Differentiation Rule Misapplied — \\(x\\) differentiates to \\(1\\), so \\(−7x\\) differentiates to \\(−7 × 1 = −7\\).",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      },
      {
        "misconceptionId": "G9-PARTIAL:w4-B",
        "description": "Chose \\(\\frac{dy}{dx} = 4\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It adds the constant: \\(−7 + 11\\); a constant on its own differentiates to \\(0\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w4-D",
        "description": "Chose \\(\\frac{dy}{dx} = 0\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Only the constant gives \\(0\\); \\(−7x\\) differentiates to \\(−7\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "The speed-time graph shows a jeep's whole journey (t in s, \\(v\\) in m/s). How far does it travel altogether?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 152\" width=\"410\" height=\"152\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 22 and v from 0 to 15; one square across is 2 s and one square up is 5 m/s; a graph is drawn in straight sections through (0, 0), (4, 10), (14, 10), (22, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 22 and v from 0 to 15; one square across is 2 s and one square up is 5 m/s; a graph is drawn in straight sections through (0, 0), (4, 10), (14, 10), (22, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"118\" x2=\"354\" y2=\"118\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,118 351,113 351,123\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"128\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"138\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"90\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"118\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"146\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"174\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"202\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"xt\" x=\"230\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"xt\" x=\"258\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"xt\" x=\"286\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"xt\" x=\"314\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"342\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"origin\" x=\"29\" y=\"133\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,118 90,62 230,62 342,118\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"118\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"230\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"342\" cy=\"118\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(220\\) m",
        "correct": false,
        "feedback": "Chose \\(220\\) m. It treats the sloping sections as rectangles at their higher speed; under a sloping line the area is a triangle or trapezium.",
        "misconceptionId": "G9-RATE:w5-A"
      },
      {
        "text": "\\(140\\) m",
        "correct": false,
        "feedback": "Chose \\(140\\) m. It leaves out one section; the sections give \\(20 + 100 + 40 = 160\\).",
        "misconceptionId": "G9-INCOMPLETE:w5-B"
      },
      {
        "text": "\\(110\\) m",
        "correct": false,
        "feedback": "Chose \\(110\\) m. It works out \\((0 + 10 + 10 + 0) ÷ 4 × 22 = 110\\), the mean corner speed times the whole time; add the areas of the sections instead.",
        "misconceptionId": "G9-RATE:w5-C"
      },
      {
        "text": "\\(160\\) m",
        "correct": true,
        "feedback": "Correct. Area of each section: \\(20 + 100 + 40\\). Total distance = \\(160\\) m."
      }
    ],
    "retryHint": "Split the area into triangles and rectangles and add them.",
    "backward": "The area of rectangles, triangles and trapezia, from earlier years.",
    "forward": "In a later chapter (Chapter 16) the areas of other shapes are found.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:w5-A",
        "description": "Chose \\(220\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — It treats the sloping sections as rectangles at their higher speed; under a sloping line the area is a triangle or trapezium.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w5-B",
        "description": "Chose \\(140\\) m",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It leaves out one section; the sections give \\(20 + 100 + 40 = 160\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-RATE:w5-C",
        "description": "Chose \\(110\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — It works out \\((0 + 10 + 10 + 0) ÷ 4 × 22 = 110\\), the mean corner speed times the whole time; add the areas of the sections instead.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "A curve has \\(\\frac{dy}{dx} = −6x − 24\\). Find the \\(x\\)-coordinate of its stationary point.",
    "options": [
      {
        "text": "\\(x = −4\\)",
        "correct": true,
        "feedback": "Correct. Set \\(−6x − 24 = 0\\): \\(6x = −24\\), so \\(x = −24 ÷ 6 = −4\\)."
      },
      {
        "text": "\\(x = 24\\)",
        "correct": false,
        "feedback": "Chose \\(x = 24\\). That is the number term; divide it by \\(6\\), the coefficient of \\(x\\).",
        "misconceptionId": "G9-DEGREE:w6-B"
      },
      {
        "text": "\\(x = 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = 6\\). That is the coefficient of \\(x\\); set the whole expression equal to \\(0\\) and solve.",
        "misconceptionId": "G9-DEGREE:w6-C"
      },
      {
        "text": "\\(x = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\). The sign is wrong: put it back in, \\(−6x − 24\\), and the gradient is not \\(0\\) there.",
        "misconceptionId": "G9-SIGN:w6-D"
      }
    ],
    "retryHint": "Set \\(\\frac{dy}{dx} = 0\\) and solve.",
    "backward": "Solving linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:w6-B",
        "description": "Chose \\(x = 24\\)",
        "rootCause": "Coefficient, Term or Degree Misread — That is the number term; divide it by \\(6\\), the coefficient of \\(x\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-DEGREE:w6-C",
        "description": "Chose \\(x = 6\\)",
        "rootCause": "Coefficient, Term or Degree Misread — That is the coefficient of \\(x\\); set the whole expression equal to \\(0\\) and solve.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-SIGN:w6-D",
        "description": "Chose \\(x = 4\\)",
        "rootCause": "Sign Error (Negative Numbers) — The sign is wrong: put it back in, \\(−6x − 24\\), and the gradient is not \\(0\\) there.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "Use the tangent drawn to \\(y = x^{3} − 6x\\) at \\(x = 2\\), which passes through A(\\(2\\), \\(−4\\)) and B(\\(3\\), \\(2\\)), to find the gradient of the curve there.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 236 628\" width=\"236\" height=\"628\" role=\"img\" aria-label=\"A coordinate grid with x from −1 to 5 and y from −6 to 14; point A at (2, −4); point B at (3, 2); the curve y = x³ − 6x is drawn for x from −1 to 3; a straight line touching the curve at x = 2 passes through (2, −4) and (3, 2).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −1 to 5 and y from −6 to 14; point A at (2, −4); point B at (3, 2); the curve y = x³ − 6x is drawn for x from −1 to 3; a straight line touching the curve at x = 2 passes through (2, −4) and (3, 2).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"594\" x2=\"202\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"566\" x2=\"202\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"202\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"202\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"202\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"202\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"202\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"202\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"202\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"202\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"202\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"426\" x2=\"214\" y2=\"426\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,426 211,421 211,431\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"604\" x2=\"62\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,16 57,25 67,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"446\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"72\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"598\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"57\" y=\"570\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"57\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"57\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"57\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"57\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"57\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"57\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"57\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"57\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"57\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13</text>\n<text class=\"yt\" x=\"57\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"origin\" x=\"57\" y=\"441\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,286.00 34.70,288.15 35.40,290.41 36.10,292.76 36.80,295.21 37.50,297.76 38.20,300.40 38.90,303.12 39.60,305.94 40.30,308.83 41.00,311.81 41.70,314.87 42.40,318.00 43.10,321.21 43.80,324.49 44.50,327.84 45.20,331.25 45.90,334.72 46.60,338.26 47.30,341.85 48.00,345.50 48.70,349.20 49.40,352.95 50.10,356.75 50.80,360.59 51.50,364.48 52.20,368.40 52.90,372.36 53.60,376.36 54.30,380.38 55.00,384.44 55.70,388.52 56.40,392.62 57.10,396.75 57.80,400.89 58.50,405.05 59.20,409.23 59.90,413.41 60.60,417.60 61.30,421.80 62.00,426.00 62.70,430.20 63.40,434.40 64.10,438.59 64.80,442.77 65.50,446.95 66.20,451.11 66.90,455.25 67.60,459.38 68.30,463.48 69.00,467.56 69.70,471.62 70.40,475.64 71.10,479.64 71.80,483.60 72.50,487.52 73.20,491.41 73.90,495.25 74.60,499.05 75.30,502.80 76.00,506.50 76.70,510.15 77.40,513.74 78.10,517.28 78.80,520.75 79.50,524.16 80.20,527.51 80.90,530.79 81.60,534.00 82.30,537.13 83.00,540.19 83.70,543.17 84.40,546.06 85.10,548.88 85.80,551.60 86.50,554.24 87.20,556.79 87.90,559.24 88.60,561.59 89.30,563.85 90.00,566.00 90.70,568.05 91.40,569.99 92.10,571.82 92.80,573.53 93.50,575.13 94.20,576.62 94.90,577.98 95.60,579.22 96.30,580.33 97.00,581.31 97.70,582.17 98.40,582.88 99.10,583.47 99.80,583.91 100.50,584.21 101.20,584.37 101.90,584.38 102.60,584.24 103.30,583.95 104.00,583.50 104.70,582.90 105.40,582.13 106.10,581.20 106.80,580.11 107.50,578.85 108.20,577.42 108.90,575.82 109.60,574.04 110.30,572.08 111.00,569.94 111.70,567.61 112.40,565.10 113.10,562.41 113.80,559.51 114.50,556.43 115.20,553.15 115.90,549.67 116.60,545.98 117.30,542.10 118.00,538.00 118.70,533.69 119.40,529.18 120.10,524.44 120.80,519.49 121.50,514.32 122.20,508.93 122.90,503.30 123.60,497.46 124.30,491.38 125.00,485.06 125.70,478.51 126.40,471.72 127.10,464.69 127.80,457.42 128.50,449.90 129.20,442.13 129.90,434.11 130.60,425.83 131.30,417.29 132.00,408.50 132.70,399.44 133.40,390.12 134.10,380.53 134.80,370.67 135.50,360.54 136.20,350.13 136.90,339.44 137.60,328.48 138.30,317.22 139.00,305.69 139.70,293.86 140.40,281.74 141.10,269.33 141.80,256.62 142.50,243.62 143.20,230.31 143.90,216.69 144.60,202.77 145.30,188.54 146.00,174.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"108.67\" y1=\"594\" x2=\"202\" y2=\"34\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"118\" cy=\"538\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"556\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"146\" cy=\"370\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"388\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "gradient = \\(−6\\)",
        "correct": false,
        "feedback": "Chose gradient = \\(−6\\). The tangent goes up from left to right (\\(y\\) rises from \\(−4\\) to \\(2\\)), so the gradient is positive.",
        "misconceptionId": "G9-GRADIENT:w7-A"
      },
      {
        "text": "gradient = \\(−4\\)",
        "correct": false,
        "feedback": "Chose gradient = \\(−4\\). That is the \\(y\\)-value of the curve at \\(x = 2\\); the gradient is the slope of the tangent there.",
        "misconceptionId": "G9-GRADIENT:w7-B"
      },
      {
        "text": "gradient = \\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose gradient = \\(\\frac{2}{3}\\). It divides \\(2\\) by \\(3\\), the coordinates of B, as if the tangent passed through (\\(0\\), \\(0\\)); use the change from A to B.",
        "misconceptionId": "G9-WRONGOP:w7-C"
      },
      {
        "text": "gradient = \\(6\\)",
        "correct": true,
        "feedback": "Correct. From A to B the rise is \\(2 − (−4) = 6\\) and the run is \\(3 − 2 = 1\\). Gradient = \\(6 ÷ 1 = 6\\)."
      }
    ],
    "retryHint": "Gradient = rise ÷ run between the two marked points on the tangent.",
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRADIENT:w7-A",
        "description": "Chose gradient = \\(−6\\)",
        "rootCause": "Gradient of a Graph Misread — The tangent goes up from left to right (\\(y\\) rises from \\(−4\\) to \\(2\\)), so the gradient is positive.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-GRADIENT:w7-B",
        "description": "Chose gradient = \\(−4\\)",
        "rootCause": "Gradient of a Graph Misread — That is the \\(y\\)-value of the curve at \\(x = 2\\); the gradient is the slope of the tangent there.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-WRONGOP:w7-C",
        "description": "Chose gradient = \\(\\frac{2}{3}\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(2\\) by \\(3\\), the coordinates of B, as if the tangent passed through (\\(0\\), \\(0\\)); use the change from A to B.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "For \\(s = 9t^{2}\\), find \\(\\frac{ds}{dt}\\).",
    "options": [
      {
        "text": "\\(\\frac{ds}{dt} = 18t^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{ds}{dt} = 18t^{2}\\). It multiplies by the power, \\(2 × 9 = 18\\), but keeps t²; the power also goes down by \\(1\\), to t.",
        "misconceptionId": "G9-INDEX:w8-A"
      },
      {
        "text": "\\(\\frac{ds}{dt} = 9t^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{ds}{dt} = 9t^{3}\\). It raises the power to \\(3\\); differentiating lowers the power by \\(1\\).",
        "misconceptionId": "G9-INDEX:w8-B"
      },
      {
        "text": "\\(\\frac{ds}{dt} = 9t\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{ds}{dt} = 9t\\). It lowers the power to t but keeps \\(9\\) in front; multiply by the old power too: \\(2 × 9 = 18\\).",
        "misconceptionId": "G9-INDEX:w8-C"
      },
      {
        "text": "\\(\\frac{ds}{dt} = 18t\\)",
        "correct": true,
        "feedback": "Correct. Multiply by the power: \\(2 × 9 = 18\\). Lower the power by \\(1\\): t. So \\(\\frac{ds}{dt} = 18t\\)."
      }
    ],
    "retryHint": "The letters change, the rule does not: multiply by the power, lower it by \\(1\\).",
    "backward": "Indices, including negative indices, from Chapter 1 (Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w8-A",
        "description": "Chose \\(\\frac{ds}{dt} = 18t^{2}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies by the power, \\(2 × 9 = 18\\), but keeps t²; the power also goes down by \\(1\\), to t.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:w8-B",
        "description": "Chose \\(\\frac{ds}{dt} = 9t^{3}\\)",
        "rootCause": "Exponent Rule Confused — It raises the power to \\(3\\); differentiating lowers the power by \\(1\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:w8-C",
        "description": "Chose \\(\\frac{ds}{dt} = 9t\\)",
        "rootCause": "Exponent Rule Confused — It lowers the power to t but keeps \\(9\\) in front; multiply by the old power too: \\(2 × 9 = 18\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "Use the drawn curve \\(y = x^{3} + 3x^{2}\\) to decide for which \\(x\\)-values its gradient is negative.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 208 460\" width=\"208\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −4 to 1 and y from −9 to 5; the curve y = x³ + 3x² is drawn for x from −3 to 1.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −4 to 1 and y from −9 to 5; the curve y = x³ + 3x² is drawn for x from −3 to 1.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"174\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"174\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"174\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"174\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"174\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"174\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"174\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"186\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,174 183,169 183,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"146\" y1=\"436\" x2=\"146\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"146,16 141,25 151,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"156\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"141\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"141\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"141\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"141\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"141\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"141\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"141\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"141\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"141\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"141\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"141\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"141\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"141\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"141\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"141\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"62.00,174.00 62.70,167.80 63.40,161.82 64.10,156.03 64.80,150.45 65.50,145.07 66.20,139.89 66.90,134.89 67.60,130.10 68.30,125.49 69.00,121.06 69.70,116.82 70.40,112.76 71.10,108.88 71.80,105.18 72.50,101.65 73.20,98.29 73.90,95.10 74.60,92.07 75.30,89.20 76.00,86.50 76.70,83.95 77.40,81.56 78.10,79.32 78.80,77.23 79.50,75.29 80.20,73.49 80.90,71.83 81.60,70.32 82.30,68.93 83.00,67.69 83.70,66.57 84.40,65.58 85.10,64.72 85.80,63.98 86.50,63.37 87.20,62.87 87.90,62.48 88.60,62.21 89.30,62.05 90.00,62.00 90.70,62.05 91.40,62.21 92.10,62.46 92.80,62.81 93.50,63.26 94.20,63.80 94.90,64.42 95.60,65.14 96.30,65.93 97.00,66.81 97.70,67.77 98.40,68.80 99.10,69.91 99.80,71.09 100.50,72.34 101.20,73.65 101.90,75.02 102.60,76.46 103.30,77.95 104.00,79.50 104.70,81.10 105.40,82.75 106.10,84.45 106.80,86.19 107.50,87.98 108.20,89.80 108.90,91.66 109.60,93.56 110.30,95.48 111.00,97.44 111.70,99.42 112.40,101.42 113.10,103.45 113.80,105.49 114.50,107.55 115.20,109.63 115.90,111.71 116.60,113.80 117.30,115.90 118.00,118.00 118.70,120.10 119.40,122.20 120.10,124.29 120.80,126.37 121.50,128.45 122.20,130.51 122.90,132.55 123.60,134.58 124.30,136.58 125.00,138.56 125.70,140.52 126.40,142.44 127.10,144.34 127.80,146.20 128.50,148.02 129.20,149.81 129.90,151.55 130.60,153.25 131.30,154.90 132.00,156.50 132.70,158.05 133.40,159.54 134.10,160.98 134.80,162.35 135.50,163.66 136.20,164.91 136.90,166.09 137.60,167.20 138.30,168.23 139.00,169.19 139.70,170.07 140.40,170.86 141.10,171.58 141.80,172.20 142.50,172.74 143.20,173.19 143.90,173.54 144.60,173.79 145.30,173.95 146.00,174.00 146.70,173.95 147.40,173.79 148.10,173.52 148.80,173.13 149.50,172.63 150.20,172.02 150.90,171.28 151.60,170.42 152.30,169.43 153.00,168.31 153.70,167.07 154.40,165.68 155.10,164.17 155.80,162.51 156.50,160.71 157.20,158.77 157.90,156.68 158.60,154.44 159.30,152.05 160.00,149.50 160.70,146.80 161.40,143.93 162.10,140.90 162.80,137.71 163.50,134.35 164.20,130.82 164.90,127.12 165.60,123.24 166.30,119.18 167.00,114.94 167.70,110.51 168.40,105.90 169.10,101.11 169.80,96.11 170.50,90.93 171.20,85.55 171.90,79.97 172.60,74.18 173.30,68.20 174.00,62.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(−2 &lt; x &lt; 0\\)",
        "correct": true,
        "feedback": "Correct. The curve turns at \\(x = −2\\) and \\(x = 0\\). It goes down from left to right for \\(−2 &lt; x &lt; 0\\)."
      },
      {
        "text": "\\(x &lt; −3\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; −3\\). That is where the curve is below the \\(x\\)-axis; the sign of the gradient depends on whether the curve goes up or down, not on where it sits.",
        "misconceptionId": "G9-SIGN:d1-B"
      },
      {
        "text": "all \\(x\\)",
        "correct": false,
        "feedback": "Chose all \\(x\\). The curve turns at \\(x = −2\\) and \\(x = 0\\), so its gradient is positive on one side and negative on the other.",
        "misconceptionId": "G9-SIGN:d1-C"
      },
      {
        "text": "\\(x &lt; −2\\) or \\(x &gt; 0\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; −2\\) or \\(x &gt; 0\\). There the curve goes up; check the direction from left to right on each side of the turn at \\(x = −2\\) and \\(x = 0\\).",
        "misconceptionId": "G9-TURNING:d1-D"
      }
    ],
    "backward": "Graphs of curves and their turning points, from Chapter 9 (Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d1-B",
        "description": "Chose \\(x &lt; −3\\)",
        "rootCause": "Sign Error (Negative Numbers) — That is where the curve is below the \\(x\\)-axis; the sign of the gradient depends on whether the curve goes up or down, not on where it sits.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:d1-C",
        "description": "Chose all \\(x\\)",
        "rootCause": "Sign Error (Negative Numbers) — The curve turns at \\(x = −2\\) and \\(x = 0\\), so its gradient is positive on one side and negative on the other.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-TURNING:d1-D",
        "description": "Chose \\(x &lt; −2\\) or \\(x &gt; 0\\)",
        "rootCause": "Turning Point Misidentified on a Graph — There the curve goes up; check the direction from left to right on each side of the turn at \\(x = −2\\) and \\(x = 0\\).",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "The speed-time graph shows a hovercraft's journey (t in s, \\(v\\) in m/s). How far does it travel during the section at constant speed?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 152\" width=\"382\" height=\"152\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 20 and v from 0 to 15; one square across is 2 s and one square up is 5 m/s; a graph is drawn in straight sections through (0, 0), (8, 10), (12, 10), (20, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 20 and v from 0 to 15; one square across is 2 s and one square up is 5 m/s; a graph is drawn in straight sections through (0, 0), (8, 10), (12, 10), (20, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"118\" x2=\"326\" y2=\"118\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,118 323,113 323,123\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"128\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"138\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"90\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"118\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"146\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"174\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"202\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"xt\" x=\"230\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"xt\" x=\"258\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"xt\" x=\"286\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"xt\" x=\"314\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"origin\" x=\"29\" y=\"133\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,118 146,62 202,62 314,118\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"118\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"314\" cy=\"118\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(14\\) m",
        "correct": false,
        "feedback": "Chose \\(14\\) m. It adds the speed and the time, \\(10 + 4\\); the distance is the rectangle's area, \\(10 × 4\\).",
        "misconceptionId": "G9-RATE:d2-A"
      },
      {
        "text": "\\(10\\) m",
        "correct": false,
        "feedback": "Chose \\(10\\) m. That is the speed; distance = speed × time = \\(10 × 4\\).",
        "misconceptionId": "G9-RATE:d2-B"
      },
      {
        "text": "\\(40\\) m",
        "correct": true,
        "feedback": "Correct. Constant speed \\(10\\) m/s for \\(4\\) s: distance = \\(10 × 4 = 40\\) m."
      },
      {
        "text": "\\(20\\) m",
        "correct": false,
        "feedback": "Chose \\(20\\) m. It halves \\(10 × 4\\) as if the shape were a triangle; under a flat section it is a rectangle.",
        "misconceptionId": "G9-AREA:d2-D"
      }
    ],
    "backward": "The area of rectangles, triangles and trapezia, from earlier years.",
    "forward": "In a later chapter (Chapter 16) the areas of other shapes are found.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d2-A",
        "description": "Chose \\(14\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — It adds the speed and the time, \\(10 + 4\\); the distance is the rectangle's area, \\(10 × 4\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d2-B",
        "description": "Chose \\(10\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the speed; distance = speed × time = \\(10 × 4\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-AREA:d2-D",
        "description": "Chose \\(20\\) m",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — It halves \\(10 × 4\\) as if the shape were a triangle; under a flat section it is a rectangle.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "On a curve, \\(y\\) is \\(4\\) times \\(x\\) to the power \\(3\\). What is \\(\\frac{dy}{dx}\\)?",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = 4x\\)⁴",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 4x\\)⁴. It raises the power to \\(4\\); differentiating lowers the power by \\(1\\).",
        "misconceptionId": "G9-INDEX:d3-A"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 12x^{2}\\)",
        "correct": true,
        "feedback": "Correct. Multiply by the power: \\(3 × 4 = 12\\). Lower the power by \\(1\\): \\(x^{2}\\). So \\(\\frac{dy}{dx} = 12x^{2}\\)."
      },
      {
        "text": "\\(\\frac{dy}{dx} = 12x^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 12x^{3}\\). It multiplies by the power, \\(3 × 4 = 12\\), but keeps \\(x^{3}\\); the power also goes down by \\(1\\), to \\(x^{2}\\).",
        "misconceptionId": "G9-INDEX:d3-C"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 8x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 8x^{2}\\). It multiplies by the new power, \\(2 × 4 = 8\\); multiply by the old power \\(3\\).",
        "misconceptionId": "G9-INDEX:d3-D"
      }
    ],
    "backward": "Indices, including negative indices, from Chapter 1 (Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d3-A",
        "description": "Chose \\(\\frac{dy}{dx} = 4x\\)⁴",
        "rootCause": "Exponent Rule Confused — It raises the power to \\(4\\); differentiating lowers the power by \\(1\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:d3-C",
        "description": "Chose \\(\\frac{dy}{dx} = 12x^{3}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies by the power, \\(3 × 4 = 12\\), but keeps \\(x^{3}\\); the power also goes down by \\(1\\), to \\(x^{2}\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:d3-D",
        "description": "Chose \\(\\frac{dy}{dx} = 8x^{2}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies by the new power, \\(2 × 4 = 8\\); multiply by the old power \\(3\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "Read from the speed-time graph of a go-kart (\\(v\\) m/s, t s) the speed when \\(t = 1\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 438 264\" width=\"438\" height=\"264\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 12 and v from 0 to 7; a graph is drawn in straight sections through (0, 0), (3, 6), (8, 6), (12, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 12 and v from 0 to 7; a graph is drawn in straight sections through (0, 0), (3, 6), (8, 6), (12, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"382\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,230 379,225 379,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"240\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"29\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,230 118,62 258,62 370,230\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"230\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"370\" cy=\"230\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(2\\) m/s",
        "correct": true,
        "feedback": "Correct. Up from \\(t = 1\\) to the graph, then across: \\(v = 2\\) m/s."
      },
      {
        "text": "\\(6\\) m/s",
        "correct": false,
        "feedback": "Chose \\(6\\) m/s. That is the value at the end of the straight section, not at the point asked for.",
        "misconceptionId": "G9-GRAPHREAD:d4-B"
      },
      {
        "text": "\\(1\\) m/s",
        "correct": false,
        "feedback": "Chose \\(1\\) m/s. That is the given value read off the other axis; go to the graph first, then across.",
        "misconceptionId": "G9-GRAPHREAD:d4-C"
      },
      {
        "text": "\\(3\\) m/s",
        "correct": false,
        "feedback": "Chose \\(3\\) m/s. It reads the grid line next to the right one; the graph is at \\(2\\) there.",
        "misconceptionId": "G9-GRAPHREAD:d4-D"
      }
    ],
    "backward": "Reading values from a graph with a scale, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHREAD:d4-B",
        "description": "Chose \\(6\\) m/s",
        "rootCause": "Graph Read at the Wrong Grid Line — That is the value at the end of the straight section, not at the point asked for.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:d4-C",
        "description": "Chose \\(1\\) m/s",
        "rootCause": "Graph Read at the Wrong Grid Line — That is the given value read off the other axis; go to the graph first, then across.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:d4-D",
        "description": "Chose \\(3\\) m/s",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads the grid line next to the right one; the graph is at \\(2\\) there.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "Find, from its distance-time graph (t in minutes, \\(d\\) in km), the first time at which a unicyclist is \\(6\\) km away.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 429 208\" width=\"429\" height=\"208\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 110 and d from 0 to 10; one square across is 10 min and one square up is 2 km; a graph is drawn in straight sections through (0, 0), (40, 8), (50, 8), (110, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 110 and d from 0 to 10; one square across is 10 min and one square up is 2 km; a graph is drawn in straight sections through (0, 0), (40, 8), (50, 8), (110, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"354\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,174 351,169 351,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"184\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (min)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (km)</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"xt\" x=\"202\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"xt\" x=\"230\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"xt\" x=\"258\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"xt\" x=\"286\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">90</text>\n<text class=\"xt\" x=\"314\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">100</text>\n<text class=\"xt\" x=\"342\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">110</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"29\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,174 146,62 174,62 342,174\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"342\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(20\\) minutes",
        "correct": false,
        "feedback": "Chose \\(20\\) minutes. It reads the grid line next to the right one; the graph meets the line at \\(30\\).",
        "misconceptionId": "G9-TIME:d5-A"
      },
      {
        "text": "\\(40\\) minutes",
        "correct": false,
        "feedback": "Chose \\(40\\) minutes. That is the value at the end of that straight section, not at the point asked for.",
        "misconceptionId": "G9-TIME:d5-B"
      },
      {
        "text": "\\(6\\) minutes",
        "correct": false,
        "feedback": "Chose \\(6\\) minutes. That is the given distance read off the other axis; go to the graph first, then across to the time axis.",
        "misconceptionId": "G9-TIME:d5-C"
      },
      {
        "text": "\\(30\\) minutes",
        "correct": true,
        "feedback": "Correct. Across from \\(d = 6\\) to the graph, then down: \\(t = 30\\) minutes."
      }
    ],
    "backward": "Reading values from a graph with a scale, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:d5-A",
        "description": "Chose \\(20\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It reads the grid line next to the right one; the graph meets the line at \\(30\\).",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:d5-B",
        "description": "Chose \\(40\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — That is the value at the end of that straight section, not at the point asked for.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:d5-C",
        "description": "Chose \\(6\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — That is the given distance read off the other axis; go to the graph first, then across to the time axis.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "A rectangular pen has area \\(A = x(12 − 2x)\\) m², where \\(x\\) m is one side. What value of \\(x\\) makes the area as large as possible?",
    "options": [
      {
        "text": "\\(x = 18\\)",
        "correct": false,
        "feedback": "Chose \\(x = 18\\). That is the greatest area; the question asks for \\(x\\).",
        "misconceptionId": "G9-WRONGQ:d6-A"
      },
      {
        "text": "\\(x = 3\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dA}{dx} = 12 − 4x = 0\\), so \\(x = −12 ÷ (−4) = 3\\)."
      },
      {
        "text": "\\(x = \\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{1}{3}\\). It divides \\(4\\) by \\(12\\), the wrong way up; solve \\(−4x + 12 = 0\\).",
        "misconceptionId": "G9-WRONGOP:d6-C"
      },
      {
        "text": "\\(x = 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = 6\\). It works out \\(−(12) ÷ (−2)\\), forgetting the \\(2\\): \\(\\frac{dA}{dx} = −4x + 12\\).",
        "misconceptionId": "G9-INCOMPLETE:d6-D"
      }
    ],
    "backward": "Graphs of curves and their turning points, from Chapter 9 (Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d6-A",
        "description": "Chose \\(x = 18\\)",
        "rootCause": "Wrong Value Reported — That is the greatest area; the question asks for \\(x\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGOP:d6-C",
        "description": "Chose \\(x = \\frac{1}{3}\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(4\\) by \\(12\\), the wrong way up; solve \\(−4x + 12 = 0\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d6-D",
        "description": "Chose \\(x = 6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(−(12) ÷ (−2)\\), forgetting the \\(2\\): \\(\\frac{dA}{dx} = −4x + 12\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "Find the deceleration, in m/s², of a van as it slows to a stop at the end of the speed-time graph (t s, \\(v\\) m/s).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 242 180\" width=\"242\" height=\"180\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 25 and v from 0 to 20; one square across is 5 s and one square up is 5 m/s; a graph is drawn in straight sections through (0, 0), (15, 15), (20, 15), (25, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 25 and v from 0 to 20; one square across is 5 s and one square up is 5 m/s; a graph is drawn in straight sections through (0, 0), (15, 15), (20, 15), (25, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"174\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"174\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"174\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"174\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"174\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"146\" x2=\"186\" y2=\"146\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,146 183,141 183,151\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"156\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"166\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"90\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"118\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"xt\" x=\"146\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"174\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"origin\" x=\"29\" y=\"161\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,146 118,62 146,62 174,146\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"146\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"146\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(3\\) m/s²",
        "correct": true,
        "feedback": "Correct. Drop in speed \\(15 − 0 = 15\\) m/s in \\(5\\) s: \\(15 ÷ 5 = 3\\) m/s²."
      },
      {
        "text": "\\(\\frac{3}{5}\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\) m/s². It divides by \\(25\\) s, the time from the start; the section lasts \\(5\\) s.",
        "misconceptionId": "G9-WRONGOP:d7-B"
      },
      {
        "text": "\\(\\frac{1}{3}\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\) m/s². It divides the time by the drop in speed, \\(5 ÷ 15\\); acceleration is drop in speed ÷ time.",
        "misconceptionId": "G9-RATE:d7-C"
      },
      {
        "text": "\\(15\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(15\\) m/s². That is a speed, not an acceleration; divide the drop in speed by the time.",
        "misconceptionId": "G9-RATE:d7-D"
      }
    ],
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d7-B",
        "description": "Chose \\(\\frac{3}{5}\\) m/s²",
        "rootCause": "Wrong Operation Substituted — It divides by \\(25\\) s, the time from the start; the section lasts \\(5\\) s.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-RATE:d7-C",
        "description": "Chose \\(\\frac{1}{3}\\) m/s²",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides the time by the drop in speed, \\(5 ÷ 15\\); acceleration is drop in speed ÷ time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d7-D",
        "description": "Chose \\(15\\) m/s²",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is a speed, not an acceleration; divide the drop in speed by the time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "The gradient of a curve is positive just to the left of \\(x = 2\\) and negative just to the right. What is the point at \\(x = 2\\)?",
    "options": [
      {
        "text": "a maximum",
        "correct": true,
        "feedback": "Correct. The gradient is positive, then \\(0\\), then negative: the curve goes up and then down, so the answer is a maximum."
      },
      {
        "text": "a minimum",
        "correct": false,
        "feedback": "Chose a minimum. The gradient is positive and then negative: the curve goes up and then down, so it is a maximum.",
        "misconceptionId": "G9-SIGN:d8-B"
      },
      {
        "text": "not a stationary point",
        "correct": false,
        "feedback": "Chose not a stationary point. A gradient that changes from positive to negative has to pass through \\(0\\), so the curve does turn there.",
        "misconceptionId": "G9-SIGN:d8-C"
      },
      {
        "text": "neither: the gradient does not change sign",
        "correct": false,
        "feedback": "Chose neither: the gradient does not change sign. The gradient changes sign, from positive to negative, so the curve turns there.",
        "misconceptionId": "G9-SIGN:d8-D"
      }
    ],
    "backward": "Graphs of curves and their turning points, from Chapter 9 (Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d8-B",
        "description": "Chose a minimum",
        "rootCause": "Sign Error (Negative Numbers) — The gradient is positive and then negative: the curve goes up and then down, so it is a maximum.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:d8-C",
        "description": "Chose not a stationary point",
        "rootCause": "Sign Error (Negative Numbers) — A gradient that changes from positive to negative has to pass through \\(0\\), so the curve does turn there.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:d8-D",
        "description": "Chose neither: the gradient does not change sign",
        "rootCause": "Sign Error (Negative Numbers) — The gradient changes sign, from positive to negative, so the curve turns there.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "The distance-time graph shows a skater's journey (t in minutes, \\(d\\) in km). For how many minutes is the skater not moving?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 289 152\" width=\"289\" height=\"152\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 60 and d from 0 to 6; one square across is 10 min and one square up is 2 km; a graph is drawn in straight sections through (0, 0), (30, 4), (40, 4), (60, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 60 and d from 0 to 6; one square across is 10 min and one square up is 2 km; a graph is drawn in straight sections through (0, 0), (30, 4), (40, 4), (60, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"202\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"202\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"202\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"118\" x2=\"214\" y2=\"118\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,118 211,113 211,123\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"128\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"138\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (min)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (km)</text>\n<text class=\"xt\" x=\"62\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"90\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"118\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"146\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"xt\" x=\"174\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"xt\" x=\"202\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"29\" y=\"133\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,118 118,62 146,62 202,118\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"118\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"118\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(40\\) minutes",
        "correct": false,
        "feedback": "Chose \\(40\\) minutes. That is the time the stop ends; take away the start of the flat section: \\(40 − 30 = 10\\).",
        "misconceptionId": "G9-TIME:d9-A"
      },
      {
        "text": "\\(10\\) minutes",
        "correct": true,
        "feedback": "Correct. The graph is flat from \\(t = 30\\) to \\(t = 40\\): \\(40 − 30 = 10\\) minutes."
      },
      {
        "text": "\\(30\\) minutes",
        "correct": false,
        "feedback": "Chose \\(30\\) minutes. That is the time the stop begins; the stop lasts \\(40 − 30 = 10\\) minutes.",
        "misconceptionId": "G9-TIME:d9-C"
      },
      {
        "text": "\\(60\\) minutes",
        "correct": false,
        "feedback": "Chose \\(60\\) minutes. That is the time for the whole journey; only the flat section is the stop.",
        "misconceptionId": "G9-WRONGQ:d9-D"
      }
    ],
    "backward": "Reading values from a graph with a scale, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:d9-A",
        "description": "Chose \\(40\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — That is the time the stop ends; take away the start of the flat section: \\(40 − 30 = 10\\).",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:d9-C",
        "description": "Chose \\(30\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — That is the time the stop begins; the stop lasts \\(40 − 30 = 10\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-WRONGQ:d9-D",
        "description": "Chose \\(60\\) minutes",
        "rootCause": "Wrong Value Reported — That is the time for the whole journey; only the flat section is the stop.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "Starting from rest, an e-scooter reaches \\(5\\) m/s after \\(10\\) s, speeding up steadily. How far has it gone?",
    "options": [
      {
        "text": "\\(15\\) m",
        "correct": false,
        "feedback": "Chose \\(15\\) m. It adds \\(5\\) and \\(10\\); the distance is ½ × base × height of the triangle.",
        "misconceptionId": "G9-WRONGOP:d10-A"
      },
      {
        "text": "\\(\\frac{5}{2}\\) m",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{2}\\) m. That is the average speed, \\(5 ÷ 2 = \\frac{5}{2}\\) m/s; multiply it by the \\(10\\) s.",
        "misconceptionId": "G9-RATE:d10-B"
      },
      {
        "text": "\\(5\\) m",
        "correct": false,
        "feedback": "Chose \\(5\\) m. That is the top speed; distance is the area ½ × \\(10 × 5\\).",
        "misconceptionId": "G9-RATE:d10-C"
      },
      {
        "text": "\\(25\\) m",
        "correct": true,
        "feedback": "Correct. The area is a triangle: ½ × \\(10 × 5 = 25\\) m."
      }
    ],
    "backward": "The area of rectangles, triangles and trapezia, from earlier years.",
    "forward": "In a later chapter (Chapter 16) the areas of other shapes are found.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d10-A",
        "description": "Chose \\(15\\) m",
        "rootCause": "Wrong Operation Substituted — It adds \\(5\\) and \\(10\\); the distance is ½ × base × height of the triangle.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-RATE:d10-B",
        "description": "Chose \\(\\frac{5}{2}\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the average speed, \\(5 ÷ 2 = \\frac{5}{2}\\) m/s; multiply it by the \\(10\\) s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d10-C",
        "description": "Chose \\(5\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the top speed; distance is the area ½ × \\(10 × 5\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "The curve \\(y = x^{3} + 2x^{2}\\) has points P, Q, R and S marked. At which point is the gradient zero?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 236 796\" width=\"236\" height=\"796\" role=\"img\" aria-label=\"A coordinate grid with x from −4 to 2 and y from −13 to 13; point P at (−3, −9); point Q at (−1, 1); point R at (0, 0); point S at (1, 3); the curve y = x³ + 2x² is drawn for x from −3 to 1.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −4 to 2 and y from −13 to 13; point P at (−3, −9); point Q at (−1, 1); point R at (0, 0); point S at (1, 3); the curve y = x³ + 2x² is drawn for x from −3 to 1.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"762\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"762\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"762\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"762\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"762\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"762\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"762\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"762\" x2=\"202\" y2=\"762\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"734\" x2=\"202\" y2=\"734\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"706\" x2=\"202\" y2=\"706\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"678\" x2=\"202\" y2=\"678\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"650\" x2=\"202\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"622\" x2=\"202\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"594\" x2=\"202\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"566\" x2=\"202\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"202\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"202\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"202\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"202\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"202\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"202\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"202\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"202\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"202\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"398\" x2=\"214\" y2=\"398\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,398 211,393 211,403\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"146\" y1=\"772\" x2=\"146\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"146,16 141,25 151,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"418\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"156\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"62\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"90\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"118\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"174\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"202\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"141\" y=\"766\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−13</text>\n<text class=\"yt\" x=\"141\" y=\"738\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−12</text>\n<text class=\"yt\" x=\"141\" y=\"710\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−11</text>\n<text class=\"yt\" x=\"141\" y=\"682\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−10</text>\n<text class=\"yt\" x=\"141\" y=\"654\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"141\" y=\"626\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"141\" y=\"598\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"141\" y=\"570\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"141\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"141\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"141\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"141\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"141\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"141\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"141\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"141\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"141\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"141\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"141\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"141\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"141\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"141\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"141\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"141\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"141\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"141\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13</text>\n<text class=\"origin\" x=\"141\" y=\"413\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"62.00,650.00 62.70,639.62 63.40,629.49 64.10,619.59 64.80,609.93 65.50,600.51 66.20,591.32 66.90,582.35 67.60,573.62 68.30,565.10 69.00,556.81 69.70,548.74 70.40,540.88 71.10,533.24 71.80,525.81 72.50,518.59 73.20,511.57 73.90,504.75 74.60,498.14 75.30,491.72 76.00,485.50 76.70,479.47 77.40,473.63 78.10,467.98 78.80,462.51 79.50,457.23 80.20,452.12 80.90,447.19 81.60,442.44 82.30,437.85 83.00,433.44 83.70,429.19 84.40,425.10 85.10,421.18 85.80,417.41 86.50,413.80 87.20,410.35 87.90,407.04 88.60,403.88 89.30,400.87 90.00,398.00 90.70,395.27 91.40,392.68 92.10,390.22 92.80,387.89 93.50,385.70 94.20,383.63 94.90,381.68 95.60,379.86 96.30,378.15 97.00,376.56 97.70,375.09 98.40,373.72 99.10,372.47 99.80,371.32 100.50,370.27 101.20,369.33 101.90,368.48 102.60,367.73 103.30,367.07 104.00,366.50 104.70,366.02 105.40,365.62 106.10,365.31 106.80,365.07 107.50,364.91 108.20,364.83 108.90,364.82 109.60,364.88 110.30,365.00 111.00,365.19 111.70,365.44 112.40,365.74 113.10,366.11 113.80,366.52 114.50,366.99 115.20,367.51 115.90,368.07 116.60,368.67 117.30,369.32 118.00,370.00 118.70,370.72 119.40,371.47 120.10,372.25 120.80,373.05 121.50,373.88 122.20,374.74 122.90,375.61 123.60,376.50 124.30,377.40 125.00,378.31 125.70,379.24 126.40,380.16 127.10,381.10 127.80,382.03 128.50,382.96 129.20,383.89 129.90,384.81 130.60,385.72 131.30,386.62 132.00,387.50 132.70,388.37 133.40,389.21 134.10,390.03 134.80,390.83 135.50,391.60 136.20,392.34 136.90,393.05 137.60,393.72 138.30,394.35 139.00,394.94 139.70,395.48 140.40,395.98 141.10,396.44 141.80,396.83 142.50,397.18 143.20,397.47 143.90,397.70 144.60,397.86 145.30,397.97 146.00,398.00 146.70,397.96 147.40,397.86 148.10,397.67 148.80,397.41 149.50,397.07 150.20,396.65 150.90,396.13 151.60,395.54 152.30,394.85 153.00,394.06 153.70,393.18 154.40,392.20 155.10,391.12 155.80,389.94 156.50,388.65 157.20,387.25 157.90,385.74 158.60,384.11 159.30,382.36 160.00,380.50 160.70,378.51 161.40,376.40 162.10,374.16 162.80,371.79 163.50,369.29 164.20,366.65 164.90,363.87 165.60,360.96 166.30,357.89 167.00,354.69 167.70,351.33 168.40,347.82 169.10,344.16 169.80,340.34 170.50,336.37 171.20,332.23 171.90,327.92 172.60,323.45 173.30,318.81 174.00,314.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"62\" cy=\"650\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"69\" y=\"642\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"118\" cy=\"370\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"362\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"146\" cy=\"398\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"390\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n<circle class=\"pt\" id=\"pt-S\" cx=\"174\" cy=\"314\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"306\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "R",
        "correct": true,
        "feedback": "Correct. The tangent is flat at R, so the gradient there is \\(0\\)."
      },
      {
        "text": "S",
        "correct": false,
        "feedback": "Chose S. That is the highest of the four points; the gradient measures how steep the curve is there, not how high it is.",
        "misconceptionId": "G9-GRADIENT:d11-B"
      },
      {
        "text": "P",
        "correct": false,
        "feedback": "Chose P. The curve is steepest there; gradient \\(0\\) is where the tangent is flat.",
        "misconceptionId": "G9-GRADIENT:d11-C"
      },
      {
        "text": "Q",
        "correct": false,
        "feedback": "Chose Q. The curve is falling there, so the gradient is negative, not zero.",
        "misconceptionId": "G9-SIGN:d11-D"
      }
    ],
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRADIENT:d11-B",
        "description": "Chose S",
        "rootCause": "Gradient of a Graph Misread — That is the highest of the four points; the gradient measures how steep the curve is there, not how high it is.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-GRADIENT:d11-C",
        "description": "Chose P",
        "rootCause": "Gradient of a Graph Misread — The curve is steepest there; gradient \\(0\\) is where the tangent is flat.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-SIGN:d11-D",
        "description": "Chose Q",
        "rootCause": "Sign Error (Negative Numbers) — The curve is falling there, so the gradient is negative, not zero.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "Find \\(\\frac{dy}{dx}\\) when \\(y = 6x^{2} + 8x + 7\\).",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = 12x + 8\\)",
        "correct": true,
        "feedback": "Correct. Differentiate term by term (a constant gives \\(0\\)): \\(\\frac{dy}{dx} = 12x + 8\\)."
      },
      {
        "text": "\\(\\frac{dy}{dx} = 20x\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 20x\\). It leaves \\(x\\) in the derivative of \\(8x\\), writing \\(8x\\) instead of \\(8\\); that term differentiates to \\(8\\).",
        "misconceptionId": "G9-WRONGOP:d12-B"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 12x + 15\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 12x + 15\\). It keeps the constant \\(7\\); a constant term differentiates to \\(0\\).",
        "misconceptionId": "G9-DEGREE:d12-C"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 12x^{2} + 8x\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 12x^{2} + 8x\\). It multiplies each term by its power but keeps the powers; each power also goes down by \\(1\\).",
        "misconceptionId": "G9-INDEX:d12-D"
      }
    ],
    "backward": "Indices, including negative indices, from Chapter 1 (Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d12-B",
        "description": "Chose \\(\\frac{dy}{dx} = 20x\\)",
        "rootCause": "Wrong Operation Substituted — It leaves \\(x\\) in the derivative of \\(8x\\), writing \\(8x\\) instead of \\(8\\); that term differentiates to \\(8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-DEGREE:d12-C",
        "description": "Chose \\(\\frac{dy}{dx} = 12x + 15\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It keeps the constant \\(7\\); a constant term differentiates to \\(0\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-INDEX:d12-D",
        "description": "Chose \\(\\frac{dy}{dx} = 12x^{2} + 8x\\)",
        "rootCause": "Exponent Rule Confused — It multiplies each term by its power but keeps the powers; each power also goes down by \\(1\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "An auto-rickshaw travels at a steady \\(30\\) km/h for \\(20\\) minutes. How far does it go, in km?",
    "options": [
      {
        "text": "\\(6\\) km",
        "correct": false,
        "feedback": "Chose \\(6\\) km. It treats an hour as \\(100\\) minutes: \\(30 × 20 ÷ 100\\); there are \\(60\\) minutes in an hour.",
        "misconceptionId": "G9-TIME:d13-A"
      },
      {
        "text": "\\(10\\) km",
        "correct": true,
        "feedback": "Correct. \\(20\\) minutes = \\(\\frac{1}{3}\\) hour. Distance = \\(30 × \\frac{1}{3} = 10\\) km."
      },
      {
        "text": "\\(90\\) km",
        "correct": false,
        "feedback": "Chose \\(90\\) km. It multiplies by \\(60 ÷ 20 = 3\\) instead of by the time in hours: \\(30 × 3 = 90\\); \\(20\\) minutes is \\(\\frac{1}{3}\\) hour, so multiply by \\(\\frac{1}{3}\\).",
        "misconceptionId": "G9-TIME:d13-C"
      },
      {
        "text": "\\(30\\) km",
        "correct": false,
        "feedback": "Chose \\(30\\) km. That is the speed; multiply by the time in hours.",
        "misconceptionId": "G9-RATE:d13-D"
      }
    ],
    "backward": "Speed = distance ÷ time and changing units, from Chapter 5 (Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:d13-A",
        "description": "Chose \\(6\\) km",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It treats an hour as \\(100\\) minutes: \\(30 × 20 ÷ 100\\); there are \\(60\\) minutes in an hour.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:d13-C",
        "description": "Chose \\(90\\) km",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It multiplies by \\(60 ÷ 20 = 3\\) instead of by the time in hours: \\(30 × 3 = 90\\); \\(20\\) minutes is \\(\\frac{1}{3}\\) hour, so multiply by \\(\\frac{1}{3}\\).",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-RATE:d13-D",
        "description": "Chose \\(30\\) km",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the speed; multiply by the time in hours.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "The graph shows the curve \\(y = x^{2} − 2x + 2\\) with points A(\\(−2\\), \\(10\\)) and B(\\(2\\), \\(2\\)) joined by a chord. What is the average rate of change of \\(y\\) from A to B?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 236 460\" width=\"236\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −3 to 3 and y from 0 to 14; point A at (−2, 10); point B at (2, 2); segment AB is drawn; the curve y = x² − 2x + 2 is drawn for x from −2 to 3.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −3 to 3 and y from 0 to 14; point A at (−2, 10); point B at (2, 2); segment AB is drawn; the curve y = x² − 2x + 2 is drawn for x from −2 to 3.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"202\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"202\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"202\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"202\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"202\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"426\" x2=\"214\" y2=\"426\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,426 211,421 211,431\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"118\" y1=\"436\" x2=\"118\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"118,16 113,25 123,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"446\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"128\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"62\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"90\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"146\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"174\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"202\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"113\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"113\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"113\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"113\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"113\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"113\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"113\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"113\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"113\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"113\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"113\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"113\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"113\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13</text>\n<text class=\"yt\" x=\"113\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"origin\" x=\"113\" y=\"441\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"62.00,146.00 62.70,150.18 63.40,154.33 64.10,158.44 64.80,162.52 65.50,166.56 66.20,170.57 66.90,174.54 67.60,178.48 68.30,182.38 69.00,186.25 69.70,190.08 70.40,193.88 71.10,197.64 71.80,201.37 72.50,205.06 73.20,208.72 73.90,212.34 74.60,215.93 75.30,219.48 76.00,223.00 76.70,226.48 77.40,229.93 78.10,233.34 78.80,236.72 79.50,240.06 80.20,243.37 80.90,246.64 81.60,249.88 82.30,253.08 83.00,256.25 83.70,259.38 84.40,262.48 85.10,265.54 85.80,268.57 86.50,271.56 87.20,274.52 87.90,277.44 88.60,280.33 89.30,283.18 90.00,286.00 90.70,288.78 91.40,291.53 92.10,294.24 92.80,296.92 93.50,299.56 94.20,302.17 94.90,304.74 95.60,307.28 96.30,309.78 97.00,312.25 97.70,314.68 98.40,317.08 99.10,319.44 99.80,321.77 100.50,324.06 101.20,326.32 101.90,328.54 102.60,330.73 103.30,332.88 104.00,335.00 104.70,337.08 105.40,339.13 106.10,341.14 106.80,343.12 107.50,345.06 108.20,346.97 108.90,348.84 109.60,350.68 110.30,352.48 111.00,354.25 111.70,355.98 112.40,357.68 113.10,359.34 113.80,360.97 114.50,362.56 115.20,364.12 115.90,365.64 116.60,367.13 117.30,368.58 118.00,370.00 118.70,371.38 119.40,372.73 120.10,374.04 120.80,375.32 121.50,376.56 122.20,377.77 122.90,378.94 123.60,380.08 124.30,381.18 125.00,382.25 125.70,383.28 126.40,384.28 127.10,385.24 127.80,386.17 128.50,387.06 129.20,387.92 129.90,388.74 130.60,389.53 131.30,390.28 132.00,391.00 132.70,391.68 133.40,392.33 134.10,392.94 134.80,393.52 135.50,394.06 136.20,394.57 136.90,395.04 137.60,395.48 138.30,395.88 139.00,396.25 139.70,396.58 140.40,396.88 141.10,397.14 141.80,397.37 142.50,397.56 143.20,397.72 143.90,397.84 144.60,397.93 145.30,397.98 146.00,398.00 146.70,397.98 147.40,397.93 148.10,397.84 148.80,397.72 149.50,397.56 150.20,397.37 150.90,397.14 151.60,396.88 152.30,396.58 153.00,396.25 153.70,395.88 154.40,395.48 155.10,395.04 155.80,394.57 156.50,394.06 157.20,393.52 157.90,392.94 158.60,392.33 159.30,391.68 160.00,391.00 160.70,390.28 161.40,389.53 162.10,388.74 162.80,387.92 163.50,387.06 164.20,386.17 164.90,385.24 165.60,384.28 166.30,383.28 167.00,382.25 167.70,381.18 168.40,380.08 169.10,378.94 169.80,377.77 170.50,376.56 171.20,375.32 171.90,374.04 172.60,372.73 173.30,371.38 174.00,370.00 174.70,368.58 175.40,367.13 176.10,365.64 176.80,364.12 177.50,362.56 178.20,360.97 178.90,359.34 179.60,357.68 180.30,355.98 181.00,354.25 181.70,352.48 182.40,350.68 183.10,348.84 183.80,346.97 184.50,345.06 185.20,343.12 185.90,341.14 186.60,339.13 187.30,337.08 188.00,335.00 188.70,332.88 189.40,330.73 190.10,328.54 190.80,326.32 191.50,324.06 192.20,321.77 192.90,319.44 193.60,317.08 194.30,314.68 195.00,312.25 195.70,309.78 196.40,307.28 197.10,304.74 197.80,302.17 198.50,299.56 199.20,296.92 199.90,294.24 200.60,291.53 201.30,288.78 202.00,286.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"146\" x2=\"174\" y2=\"370\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"62\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"55\" y=\"138\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"174\" cy=\"370\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"362\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "gradient = \\(1\\)",
        "correct": false,
        "feedback": "Chose gradient = \\(1\\). It divides \\(2\\) by \\(2\\), measuring from (\\(0\\), \\(0\\)); use the change between A and B.",
        "misconceptionId": "G9-WRONGOP:d14-A"
      },
      {
        "text": "gradient = \\(−\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose gradient = \\(−\\frac{1}{2}\\). It divides the change in \\(x\\), \\(4\\), by the change in \\(y\\), \\(−8\\); the rate is the other way up.",
        "misconceptionId": "G9-RATE:d14-B"
      },
      {
        "text": "gradient = \\(−2\\)",
        "correct": true,
        "feedback": "Correct. Change in \\(y\\): \\(2 − 10 = −8\\). Change in \\(x\\): \\(2 − (−2) = 4\\). Average rate = \\(−8 ÷ 4 = −2\\)."
      },
      {
        "text": "gradient = \\(−8\\)",
        "correct": false,
        "feedback": "Chose gradient = \\(−8\\). That is the change \\(2 − 10 = −8\\); divide it by the change in \\(x\\), \\(4\\).",
        "misconceptionId": "G9-GRADIENT:d14-D"
      }
    ],
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d14-A",
        "description": "Chose gradient = \\(1\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(2\\) by \\(2\\), measuring from (\\(0\\), \\(0\\)); use the change between A and B.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-RATE:d14-B",
        "description": "Chose gradient = \\(−\\frac{1}{2}\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides the change in \\(x\\), \\(4\\), by the change in \\(y\\), \\(−8\\); the rate is the other way up.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-GRADIENT:d14-D",
        "description": "Chose gradient = \\(−8\\)",
        "rootCause": "Gradient of a Graph Misread — That is the change \\(2 − 10 = −8\\); divide it by the change in \\(x\\), \\(4\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "Find the coordinates of the point on \\(y = 8 − 6x − x^{2}\\) where the gradient is zero.",
    "options": [
      {
        "text": "(\\(3\\), \\(−19\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−19\\)). The sign of \\(x\\) is wrong: \\(2 × (−1) × x − 6 = 0\\) gives \\(x = −3\\).",
        "misconceptionId": "G9-SIGN:d15-A"
      },
      {
        "text": "(\\(−3\\), \\(17\\))",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = −2x − 6 = 0\\) gives \\(x = −3\\). Then \\(y = 17\\) from the equation of the curve, so the stationary point is (\\(−3\\), \\(17\\))."
      },
      {
        "text": "(\\(−3\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(0\\)). It puts \\(x = −3\\) into \\(\\frac{dy}{dx}\\), which is \\(0\\) there; put it into the equation of the curve for \\(y\\).",
        "misconceptionId": "G9-DERIVATIVE:d15-C"
      },
      {
        "text": "(\\(−6\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(8\\)). It uses \\(x = −(−6) ÷ (−1)\\), forgetting the \\(2\\) in \\(\\frac{dy}{dx} = −2x − 6\\).",
        "misconceptionId": "G9-INCOMPLETE:d15-D"
      }
    ],
    "backward": "Graphs of curves and their turning points, from Chapter 9 (Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d15-A",
        "description": "Chose (\\(3\\), \\(−19\\))",
        "rootCause": "Sign Error (Negative Numbers) — The sign of \\(x\\) is wrong: \\(2 × (−1) × x − 6 = 0\\) gives \\(x = −3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-DERIVATIVE:d15-C",
        "description": "Chose (\\(−3\\), \\(0\\))",
        "rootCause": "Differentiation Rule Misapplied — It puts \\(x = −3\\) into \\(\\frac{dy}{dx}\\), which is \\(0\\) there; put it into the equation of the curve for \\(y\\).",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d15-D",
        "description": "Chose (\\(−6\\), \\(8\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It uses \\(x = −(−6) ÷ (−1)\\), forgetting the \\(2\\) in \\(\\frac{dy}{dx} = −2x − 6\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "The graph shows a truck's journey in four parts, A to B, B to C, C to D and D to E (t in minutes, \\(d\\) in km). In which part is the truck going fastest?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 317 376\" width=\"317\" height=\"376\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 70 and d from 0 to 22; one square across is 10 min and one square up is 2 km; point A at (0, 0); point B at (30, 6); point C at (40, 6); point D at (50, 12); point E at (70, 20); a graph is drawn in straight sections through (0, 0), (30, 6), (40, 6), (50, 12), (70, 20).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 70 and d from 0 to 22; one square across is 10 min and one square up is 2 km; point A at (0, 0); point B at (30, 6); point C at (40, 6); point D at (50, 12); point E at (70, 20); a graph is drawn in straight sections through (0, 0), (30, 6), (40, 6), (50, 12), (70, 20).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"230\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"230\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"230\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"230\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"230\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"230\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"230\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"230\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"230\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"342\" x2=\"242\" y2=\"342\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"248,342 239,337 239,347\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"352\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"246\" y=\"362\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (min)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (km)</text>\n<text class=\"xt\" x=\"62\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"90\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"118\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"146\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"xt\" x=\"174\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"xt\" x=\"202\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"xt\" x=\"230\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"origin\" x=\"29\" y=\"357\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,342 118,258 146,258 174,174 230,62\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"342\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"258\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"258\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"230\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"34\" cy=\"342\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"27\" y=\"334\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"118\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"250\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"146\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"250\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"174\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n<circle class=\"pt\" id=\"pt-E\" cx=\"230\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"223\" y=\"54\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">E</text>\n</svg></div>",
    "options": [
      {
        "text": "A to B",
        "correct": false,
        "feedback": "Chose A to B. It lasts longest (\\(6\\) km in \\(30\\) minutes); speed is distance ÷ time, and C to D (\\(6\\) km in \\(10\\) minutes) is steeper.",
        "misconceptionId": "G9-RATE:d16-A"
      },
      {
        "text": "D to E",
        "correct": false,
        "feedback": "Chose D to E. It covers the most distance (\\(8\\) km in \\(20\\) minutes) but takes longer; the steepest part, C to D (\\(6\\) km in \\(10\\) minutes), is the fastest.",
        "misconceptionId": "G9-TIME:d16-B"
      },
      {
        "text": "C to D",
        "correct": true,
        "feedback": "Correct. The fastest part is the steepest: C to D, \\(6\\) km in \\(10\\) minutes."
      },
      {
        "text": "B to C",
        "correct": false,
        "feedback": "Chose B to C. That part is flat: the distance does not change, so the speed is \\(0\\).",
        "misconceptionId": "G9-RATE:d16-D"
      }
    ],
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d16-A",
        "description": "Chose A to B",
        "rootCause": "Rate Misread (Speed, Density, Average) — It lasts longest (\\(6\\) km in \\(30\\) minutes); speed is distance ÷ time, and C to D (\\(6\\) km in \\(10\\) minutes) is steeper.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-TIME:d16-B",
        "description": "Chose D to E",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It covers the most distance (\\(8\\) km in \\(20\\) minutes) but takes longer; the steepest part, C to D (\\(6\\) km in \\(10\\) minutes), is the fastest.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-RATE:d16-D",
        "description": "Chose B to C",
        "rootCause": "Rate Misread (Speed, Density, Average) — That part is flat: the distance does not change, so the speed is \\(0\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "Find the gradient of \\(y = 2x^{3} + 2x\\) when \\(x = −3\\).",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = 56\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = 6x^{2} + 2\\). At \\(x = −3\\) this is \\(56\\)."
      },
      {
        "text": "\\(\\frac{dy}{dx} = −168\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = −168\\). It multiplies each term by its power but keeps the powers; the powers go down by \\(1\\).",
        "misconceptionId": "G9-INDEX:d17-B"
      },
      {
        "text": "\\(\\frac{dy}{dx} = −52\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = −52\\). It works out \\((−3)^{2}\\) as \\(−9\\); a negative number squared is positive: \\((−3)^{2} = 9\\).",
        "misconceptionId": "G9-SIGN:d17-C"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 20\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 20\\). It lowers the powers but does not multiply by them.",
        "misconceptionId": "G9-INDEX:d17-D"
      }
    ],
    "backward": "Substituting into a function, from Chapter 7 (Ch7).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d17-B",
        "description": "Chose \\(\\frac{dy}{dx} = −168\\)",
        "rootCause": "Exponent Rule Confused — It multiplies each term by its power but keeps the powers; the powers go down by \\(1\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-SIGN:d17-C",
        "description": "Chose \\(\\frac{dy}{dx} = −52\\)",
        "rootCause": "Sign Error (Negative Numbers) — It works out \\((−3)^{2}\\) as \\(−9\\); a negative number squared is positive: \\((−3)^{2} = 9\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INDEX:d17-D",
        "description": "Chose \\(\\frac{dy}{dx} = 20\\)",
        "rootCause": "Exponent Rule Confused — It lowers the powers but does not multiply by them.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "The speed-time graph of a chairlift has four sections, A to B, B to C, C to D and D to E (t in s, \\(v\\) in m/s). In which section is its acceleration greatest?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 152\" width=\"410\" height=\"152\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 11 and v from 0 to 3; point A at (0, 0); point B at (2, 1); point C at (5, 2); point D at (9, 2); point E at (11, 0); a graph is drawn in straight sections through (0, 0), (2, 1), (5, 2), (9, 2), (11, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 11 and v from 0 to 3; point A at (0, 0); point B at (2, 1); point C at (5, 2); point D at (9, 2); point E at (11, 0); a graph is drawn in straight sections through (0, 0), (2, 1), (5, 2), (9, 2), (11, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"118\" x2=\"354\" y2=\"118\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,118 351,113 351,123\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"128\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"138\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"origin\" x=\"29\" y=\"133\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,118 90,90 174,62 286,62 342,118\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"118\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"90\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"286\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"342\" cy=\"118\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"34\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"27\" y=\"110\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"90\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"82\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"174\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"54\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"286\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"279\" y=\"54\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n<circle class=\"pt\" id=\"pt-E\" cx=\"342\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"335\" y=\"110\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">E</text>\n</svg></div>",
    "options": [
      {
        "text": "A to B",
        "correct": true,
        "feedback": "Correct. The steepest rising section has the greatest acceleration: A to B, \\(1\\) m/s in \\(2\\) s."
      },
      {
        "text": "C to D",
        "correct": false,
        "feedback": "Chose C to D. It is the longest section, but acceleration is how fast the speed changes: A to B gains \\(1\\) m/s in \\(2\\) s.",
        "misconceptionId": "G9-RATE:d18-B"
      },
      {
        "text": "D to E",
        "correct": false,
        "feedback": "Chose D to E. That section is steepest but falling: the chairlift is slowing down there, not speeding up.",
        "misconceptionId": "G9-GRADIENT:d18-C"
      },
      {
        "text": "B to C",
        "correct": false,
        "feedback": "Chose B to C. It reaches the highest speed, but it gains \\(1\\) m/s in \\(3\\) s; A to B gains \\(1\\) m/s in \\(2\\) s.",
        "misconceptionId": "G9-RATE:d18-D"
      }
    ],
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d18-B",
        "description": "Chose C to D",
        "rootCause": "Rate Misread (Speed, Density, Average) — It is the longest section, but acceleration is how fast the speed changes: A to B gains \\(1\\) m/s in \\(2\\) s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-GRADIENT:d18-C",
        "description": "Chose D to E",
        "rootCause": "Gradient of a Graph Misread — That section is steepest but falling: the chairlift is slowing down there, not speeding up.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-RATE:d18-D",
        "description": "Chose B to C",
        "rootCause": "Rate Misread (Speed, Density, Average) — It reaches the highest speed, but it gains \\(1\\) m/s in \\(3\\) s; A to B gains \\(1\\) m/s in \\(2\\) s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "A yacht returns \\(6\\) km across a lake, leaving at minute \\(70\\) of the trip and arriving at minute \\(90\\). What is its speed in km/h?",
    "options": [
      {
        "text": "\\(8\\) km/h",
        "correct": false,
        "feedback": "Chose \\(8\\) km/h. It uses the whole trip, out and back, \\(12 × 60 ÷ 90\\); the question asks about the way back only.",
        "misconceptionId": "G9-WRONGQ:d19-A"
      },
      {
        "text": "\\(30\\) km/h",
        "correct": false,
        "feedback": "Chose \\(30\\) km/h. It writes \\(20\\) minutes as \\(0.2\\) hours, as if an hour had \\(100\\) minutes: \\(6 ÷ 0.2 = 30\\); \\(20\\) minutes is \\(\\frac{1}{3}\\) hour.",
        "misconceptionId": "G9-TIME:d19-B"
      },
      {
        "text": "\\(18\\) km/h",
        "correct": true,
        "feedback": "Correct. Way back: \\(6\\) km in \\(20\\) minutes = \\(\\frac{1}{3}\\) hour. Speed = \\(6 × 60 ÷ 20 = 18\\) km/h."
      },
      {
        "text": "\\(2\\) km/h",
        "correct": false,
        "feedback": "Chose \\(2\\) km/h. It works out \\(6 × \\frac{1}{3} = 2\\); speed is distance ÷ time.",
        "misconceptionId": "G9-RATE:d19-D"
      }
    ],
    "backward": "Speed = distance ÷ time and changing units, from Chapter 5 (Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d19-A",
        "description": "Chose \\(8\\) km/h",
        "rootCause": "Wrong Value Reported — It uses the whole trip, out and back, \\(12 × 60 ÷ 90\\); the question asks about the way back only.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-TIME:d19-B",
        "description": "Chose \\(30\\) km/h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It writes \\(20\\) minutes as \\(0.2\\) hours, as if an hour had \\(100\\) minutes: \\(6 ÷ 0.2 = 30\\); \\(20\\) minutes is \\(\\frac{1}{3}\\) hour.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-RATE:d19-D",
        "description": "Chose \\(2\\) km/h",
        "rootCause": "Rate Misread (Speed, Density, Average) — It works out \\(6 × \\frac{1}{3} = 2\\); speed is distance ÷ time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "A ball is rolled up a ramp. The curve shows its distance \\(d\\) m up the ramp after t seconds; the tangent at \\(t = 5\\) passes through A(\\(5\\), \\(5\\)) and B(\\(6\\), \\(1\\)). What is the rate of change of \\(d\\) at \\(t = 5\\), in m/s?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 264 348\" width=\"264\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 7 and d from 0 to 10; point A at (5, 5); point B at (6, 1); the curve d = −t² + 6t is drawn for t from 0 to 6; a straight line touching the curve at t = 5 passes through (5, 5) and (6, 1).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 7 and d from 0 to 10; point A at (5, 5); point B at (6, 1); the curve d = −t² + 6t is drawn for t from 0 to 6; a straight line touching the curve at t = 5 passes through (5, 5) and (6, 1).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"230\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"230\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"230\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"230\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"230\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"230\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"230\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"230\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"242\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"248,314 239,309 239,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"246\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,314.00 34.70,309.82 35.40,305.67 36.10,301.56 36.80,297.48 37.50,293.44 38.20,289.43 38.90,285.46 39.60,281.52 40.30,277.62 41.00,273.75 41.70,269.92 42.40,266.12 43.10,262.36 43.80,258.63 44.50,254.94 45.20,251.28 45.90,247.66 46.60,244.07 47.30,240.52 48.00,237.00 48.70,233.52 49.40,230.07 50.10,226.66 50.80,223.28 51.50,219.94 52.20,216.63 52.90,213.36 53.60,210.12 54.30,206.92 55.00,203.75 55.70,200.62 56.40,197.52 57.10,194.46 57.80,191.43 58.50,188.44 59.20,185.48 59.90,182.56 60.60,179.67 61.30,176.82 62.00,174.00 62.70,171.22 63.40,168.47 64.10,165.76 64.80,163.08 65.50,160.44 66.20,157.83 66.90,155.26 67.60,152.72 68.30,150.22 69.00,147.75 69.70,145.32 70.40,142.92 71.10,140.56 71.80,138.23 72.50,135.94 73.20,133.68 73.90,131.46 74.60,129.27 75.30,127.12 76.00,125.00 76.70,122.92 77.40,120.87 78.10,118.86 78.80,116.88 79.50,114.94 80.20,113.03 80.90,111.16 81.60,109.32 82.30,107.52 83.00,105.75 83.70,104.02 84.40,102.32 85.10,100.66 85.80,99.03 86.50,97.44 87.20,95.88 87.90,94.36 88.60,92.87 89.30,91.42 90.00,90.00 90.70,88.62 91.40,87.27 92.10,85.96 92.80,84.68 93.50,83.44 94.20,82.23 94.90,81.06 95.60,79.92 96.30,78.82 97.00,77.75 97.70,76.72 98.40,75.72 99.10,74.76 99.80,73.83 100.50,72.94 101.20,72.08 101.90,71.26 102.60,70.47 103.30,69.72 104.00,69.00 104.70,68.32 105.40,67.67 106.10,67.06 106.80,66.48 107.50,65.94 108.20,65.43 108.90,64.96 109.60,64.52 110.30,64.12 111.00,63.75 111.70,63.42 112.40,63.12 113.10,62.86 113.80,62.63 114.50,62.44 115.20,62.28 115.90,62.16 116.60,62.07 117.30,62.02 118.00,62.00 118.70,62.02 119.40,62.07 120.10,62.16 120.80,62.28 121.50,62.44 122.20,62.63 122.90,62.86 123.60,63.12 124.30,63.42 125.00,63.75 125.70,64.12 126.40,64.52 127.10,64.96 127.80,65.43 128.50,65.94 129.20,66.48 129.90,67.06 130.60,67.67 131.30,68.32 132.00,69.00 132.70,69.72 133.40,70.47 134.10,71.26 134.80,72.08 135.50,72.94 136.20,73.83 136.90,74.76 137.60,75.72 138.30,76.72 139.00,77.75 139.70,78.82 140.40,79.92 141.10,81.06 141.80,82.23 142.50,83.44 143.20,84.68 143.90,85.96 144.60,87.27 145.30,88.62 146.00,90.00 146.70,91.42 147.40,92.87 148.10,94.36 148.80,95.88 149.50,97.44 150.20,99.03 150.90,100.66 151.60,102.32 152.30,104.02 153.00,105.75 153.70,107.52 154.40,109.32 155.10,111.16 155.80,113.03 156.50,114.94 157.20,116.88 157.90,118.86 158.60,120.87 159.30,122.92 160.00,125.00 160.70,127.12 161.40,129.27 162.10,131.46 162.80,133.68 163.50,135.94 164.20,138.23 164.90,140.56 165.60,142.92 166.30,145.32 167.00,147.75 167.70,150.22 168.40,152.72 169.10,155.26 169.80,157.83 170.50,160.44 171.20,163.08 171.90,165.76 172.60,168.47 173.30,171.22 174.00,174.00 174.70,176.82 175.40,179.67 176.10,182.56 176.80,185.48 177.50,188.44 178.20,191.43 178.90,194.46 179.60,197.52 180.30,200.62 181.00,203.75 181.70,206.92 182.40,210.12 183.10,213.36 183.80,216.63 184.50,219.94 185.20,223.28 185.90,226.66 186.60,230.07 187.30,233.52 188.00,237.00 188.70,240.52 189.40,244.07 190.10,247.66 190.80,251.28 191.50,254.94 192.20,258.63 192.90,262.36 193.60,266.12 194.30,269.92 195.00,273.75 195.70,277.62 196.40,281.52 197.10,285.46 197.80,289.43 198.50,293.44 199.20,297.48 199.90,301.56 200.60,305.67 201.30,309.82 202.00,314.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"139\" y1=\"34\" x2=\"209\" y2=\"314\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"174\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"192\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"202\" cy=\"286\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"209\" y=\"304\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\) m/s",
        "correct": false,
        "feedback": "Chose \\(4\\) m/s. The tangent slopes down: \\(d\\) is getting smaller (the ball is rolling back), so the rate of change is negative.",
        "misconceptionId": "G9-RATE:d20-A"
      },
      {
        "text": "\\(−4\\) m/s",
        "correct": true,
        "feedback": "Correct. Tangent from A to B: rise \\(1 − 5 = −4\\), run \\(1\\). Rate = \\(−4 ÷ 1 = −4\\) m/s."
      },
      {
        "text": "\\(5\\) m/s",
        "correct": false,
        "feedback": "Chose \\(5\\) m/s. That is the value on the curve at \\(t = 5\\), an amount, not a rate.",
        "misconceptionId": "G9-RATE:d20-C"
      },
      {
        "text": "\\(1\\) m/s",
        "correct": false,
        "feedback": "Chose \\(1\\) m/s. It divides \\(5\\) by \\(5\\), the average rate from the start; the rate at \\(t = 5\\) is the gradient of the tangent.",
        "misconceptionId": "G9-RATE:d20-D"
      }
    ],
    "backward": "Speed = distance ÷ time and changing units, from Chapter 5 (Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d20-A",
        "description": "Chose \\(4\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — The tangent slopes down: \\(d\\) is getting smaller (the ball is rolling back), so the rate of change is negative.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d20-C",
        "description": "Chose \\(5\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the value on the curve at \\(t = 5\\), an amount, not a rate.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d20-D",
        "description": "Chose \\(1\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides \\(5\\) by \\(5\\), the average rate from the start; the rate at \\(t = 5\\) is the gradient of the tangent.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "The speed-time graph shows van P (steady) and car Q (speeding up from rest) over \\(8\\) s. Find the difference between the distances they travel.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 214 264\" width=\"214\" height=\"264\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 8 and v from 0 to 7; one square across is 2 s and one square up is 1 m/s; the P graph is drawn in straight sections through (0, 4), (8, 4); the Q graph is drawn in straight sections through (0, 0), (8, 6).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 8 and v from 0 to 7; one square across is 2 s and one square up is 1 m/s; the P graph is drawn in straight sections through (0, 4), (8, 4); the Q graph is drawn in straight sections through (0, 0), (8, 6).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"146\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"146\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"146\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"146\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"146\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"146\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"146\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"146\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"158\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"164,230 155,225 155,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"240\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"162\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"29\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,118 146,118\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"118\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"118\" r=\"3\" fill=\"#006eb8\"/>\n<text class=\"graph-label\" x=\"49.6\" y=\"108\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#006eb8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<polyline class=\"graph\" points=\"34,230 146,62\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"230\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<text class=\"graph-label\" x=\"29.6\" y=\"241.6\" text-anchor=\"end\" font-size=\"14\" font-weight=\"bold\" fill=\"#006eb8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(2\\) m",
        "correct": false,
        "feedback": "Chose \\(2\\) m. That is the difference in top speeds; compare the areas under the two graphs.",
        "misconceptionId": "G9-FRACTION:d21-A"
      },
      {
        "text": "\\(56\\) m",
        "correct": false,
        "feedback": "Chose \\(56\\) m. It adds the two distances, \\(32 + 24\\); the question asks for the difference between them.",
        "misconceptionId": "G9-WRONGQ:d21-B"
      },
      {
        "text": "\\(8\\) m",
        "correct": true,
        "feedback": "Correct. Steady: \\(4 × 8 = 32\\) m. Speeding up: ½ × \\(8 × 6 = 24\\) m. Difference = \\(8\\) m."
      },
      {
        "text": "\\(32\\) m",
        "correct": false,
        "feedback": "Chose \\(32\\) m. That is one distance; the other is \\(24\\) m, so the difference is \\(8\\) m.",
        "misconceptionId": "G9-OTHER:d21-D"
      }
    ],
    "backward": "The area of rectangles, triangles and trapezia, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:d21-A",
        "description": "Chose \\(2\\) m",
        "rootCause": "Fraction Rule Misapplied (Denominators) — That is the difference in top speeds; compare the areas under the two graphs.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-WRONGQ:d21-B",
        "description": "Chose \\(56\\) m",
        "rootCause": "Wrong Value Reported — It adds the two distances, \\(32 + 24\\); the question asks for the difference between them.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-OTHER:d21-D",
        "description": "Chose \\(32\\) m",
        "rootCause": "Not Yet Grouped (Grade 9) — That is one distance; the other is \\(24\\) m, so the difference is \\(8\\) m.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "A ball rolling down a slope is going at \\(3\\) m/s and gains \\(\\frac{9}{2}\\) m/s every second. How fast is it going \\(2\\) s later?",
    "options": [
      {
        "text": "\\(\\frac{21}{4}\\) m/s",
        "correct": false,
        "feedback": "Chose \\(\\frac{21}{4}\\) m/s. It works out \\(3 + \\frac{9}{2} ÷ 2\\); the change is acceleration × time.",
        "misconceptionId": "G9-ARITH:d22-A"
      },
      {
        "text": "\\(12\\) m/s",
        "correct": true,
        "feedback": "Correct. Change in speed = \\(\\frac{9}{2} × 2 = 9\\) m/s. Speed = \\(3 + 9 = 12\\) m/s."
      },
      {
        "text": "\\(\\frac{15}{2}\\) m/s",
        "correct": false,
        "feedback": "Chose \\(\\frac{15}{2}\\) m/s. It works out \\(3 + \\frac{9}{2}\\), one second's change only; the change over \\(2\\) s is \\(\\frac{9}{2} × 2\\).",
        "misconceptionId": "G9-INCOMPLETE:d22-C"
      },
      {
        "text": "\\(9\\) m/s",
        "correct": false,
        "feedback": "Chose \\(9\\) m/s. It works out \\(\\frac{9}{2} × 2 = 9\\) but forgets the starting speed \\(3\\).",
        "misconceptionId": "G9-RATE:d22-D"
      }
    ],
    "backward": "Substituting into a function, from Chapter 7 (Ch7).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-ARITH:d22-A",
        "description": "Chose \\(\\frac{21}{4}\\) m/s",
        "rootCause": "Computation Error — It works out \\(3 + \\frac{9}{2} ÷ 2\\); the change is acceleration × time.",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d22-C",
        "description": "Chose \\(\\frac{15}{2}\\) m/s",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(3 + \\frac{9}{2}\\), one second's change only; the change over \\(2\\) s is \\(\\frac{9}{2} × 2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-RATE:d22-D",
        "description": "Chose \\(9\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It works out \\(\\frac{9}{2} × 2 = 9\\) but forgets the starting speed \\(3\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "The curve \\(y = −4x − x^{2} + 1\\) has one stationary point. Where is it, and is it a maximum or a minimum?",
    "options": [
      {
        "text": "a maximum at (\\(0\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose a maximum at (\\(0\\), \\(1\\)). That is where the curve crosses the \\(y\\)-axis; the stationary point is where \\(\\frac{dy}{dx} = 0\\).",
        "misconceptionId": "G9-DERIVATIVE:d23-A"
      },
      {
        "text": "a minimum at (\\(−2\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose a minimum at (\\(−2\\), \\(5\\)). The \\(x^{2}\\) term is negative, so the curve opens downwards and the point is a maximum.",
        "misconceptionId": "G9-SIGN:d23-B"
      },
      {
        "text": "a maximum at (\\(5\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose a maximum at (\\(5\\), \\(−2\\)). The coordinates are the wrong way round: \\(x = −2\\) and \\(y = 5\\).",
        "misconceptionId": "G9-ROUND:d23-C"
      },
      {
        "text": "a maximum at (\\(−2\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = −2x − 4 = 0\\) gives \\(x = −2\\), and \\(y = 5\\). The \\(x^{2}\\) term is negative, so it is a maximum at (\\(−2\\), \\(5\\))."
      }
    ],
    "backward": "Graphs of curves and their turning points, from Chapter 9 (Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DERIVATIVE:d23-A",
        "description": "Chose a maximum at (\\(0\\), \\(1\\))",
        "rootCause": "Differentiation Rule Misapplied — That is where the curve crosses the \\(y\\)-axis; the stationary point is where \\(\\frac{dy}{dx} = 0\\).",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      },
      {
        "misconceptionId": "G9-SIGN:d23-B",
        "description": "Chose a minimum at (\\(−2\\), \\(5\\))",
        "rootCause": "Sign Error (Negative Numbers) — The \\(x^{2}\\) term is negative, so the curve opens downwards and the point is a maximum.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-ROUND:d23-C",
        "description": "Chose a maximum at (\\(5\\), \\(−2\\))",
        "rootCause": "Rounding or Significant Figures Error — The coordinates are the wrong way round: \\(x = −2\\) and \\(y = 5\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "Find \\(\\frac{dy}{dx}\\) when \\(y = (\\frac{1}{2})x\\)⁴ + \\(2x^{2}\\).",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = (\\frac{1}{2})x^{3} + 4x\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = (\\frac{1}{2})x^{3} + 4x\\). It keeps \\(\\frac{1}{2}\\) without multiplying by the power \\(4\\): \\(\\frac{1}{2} × 4 = 2\\).",
        "misconceptionId": "G9-INDEX:d24-A"
      },
      {
        "text": "\\(\\frac{dy}{dx} = (\\frac{1}{2})x\\)⁵ + \\(4x\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = (\\frac{1}{2})x\\)⁵ + \\(4x\\). It raises a power instead of lowering it.",
        "misconceptionId": "G9-INDEX:d24-B"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 4x^{3} + 4x\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 4x^{3} + 4x\\). It drops the fraction \\(\\frac{1}{2}\\); \\(\\frac{1}{2} × 4 = 2\\).",
        "misconceptionId": "G9-DERIVATIVE:d24-C"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 2x^{3} + 4x\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{2} × 4 = 2\\), and so on term by term: \\(\\frac{dy}{dx} = 2x^{3} + 4x\\)."
      }
    ],
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d24-A",
        "description": "Chose \\(\\frac{dy}{dx} = (\\frac{1}{2})x^{3} + 4x\\)",
        "rootCause": "Exponent Rule Confused — It keeps \\(\\frac{1}{2}\\) without multiplying by the power \\(4\\): \\(\\frac{1}{2} × 4 = 2\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:d24-B",
        "description": "Chose \\(\\frac{dy}{dx} = (\\frac{1}{2})x\\)⁵ + \\(4x\\)",
        "rootCause": "Exponent Rule Confused — It raises a power instead of lowering it.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-DERIVATIVE:d24-C",
        "description": "Chose \\(\\frac{dy}{dx} = 4x^{3} + 4x\\)",
        "rootCause": "Differentiation Rule Misapplied — It drops the fraction \\(\\frac{1}{2}\\); \\(\\frac{1}{2} × 4 = 2\\).",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "A cricket ball rolls down a slope. The curve shows the distance \\(d\\) m it has rolled after t seconds. Points A and B are at \\(t = 1\\) and \\(t = 2\\). What is its average speed between these times, in m/s?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 152 348\" width=\"152\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 3 and d from 0 to 10; point A at (1, 1); point B at (2, 4); segment AB is drawn; the curve d = t² is drawn for t from 0 to 3.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 3 and d from 0 to 10; point A at (1, 1); point B at (2, 4); segment AB is drawn; the curve d = t² is drawn for t from 0 to 3.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"118\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"118\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"118\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"118\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"118\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"118\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"118\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"118\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"130\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"136,314 127,309 127,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"134\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,314.00 34.70,313.98 35.40,313.93 36.10,313.84 36.80,313.72 37.50,313.56 38.20,313.37 38.90,313.14 39.60,312.88 40.30,312.58 41.00,312.25 41.70,311.88 42.40,311.48 43.10,311.04 43.80,310.57 44.50,310.06 45.20,309.52 45.90,308.94 46.60,308.33 47.30,307.68 48.00,307.00 48.70,306.28 49.40,305.53 50.10,304.74 50.80,303.92 51.50,303.06 52.20,302.17 52.90,301.24 53.60,300.28 54.30,299.28 55.00,298.25 55.70,297.18 56.40,296.08 57.10,294.94 57.80,293.77 58.50,292.56 59.20,291.32 59.90,290.04 60.60,288.73 61.30,287.38 62.00,286.00 62.70,284.58 63.40,283.13 64.10,281.64 64.80,280.12 65.50,278.56 66.20,276.97 66.90,275.34 67.60,273.68 68.30,271.98 69.00,270.25 69.70,268.48 70.40,266.68 71.10,264.84 71.80,262.97 72.50,261.06 73.20,259.12 73.90,257.14 74.60,255.13 75.30,253.08 76.00,251.00 76.70,248.88 77.40,246.73 78.10,244.54 78.80,242.32 79.50,240.06 80.20,237.77 80.90,235.44 81.60,233.08 82.30,230.68 83.00,228.25 83.70,225.78 84.40,223.28 85.10,220.74 85.80,218.17 86.50,215.56 87.20,212.92 87.90,210.24 88.60,207.53 89.30,204.78 90.00,202.00 90.70,199.18 91.40,196.33 92.10,193.44 92.80,190.52 93.50,187.56 94.20,184.57 94.90,181.54 95.60,178.48 96.30,175.38 97.00,172.25 97.70,169.08 98.40,165.88 99.10,162.64 99.80,159.37 100.50,156.06 101.20,152.72 101.90,149.34 102.60,145.93 103.30,142.48 104.00,139.00 104.70,135.48 105.40,131.93 106.10,128.34 106.80,124.72 107.50,121.06 108.20,117.37 108.90,113.64 109.60,109.88 110.30,106.08 111.00,102.25 111.70,98.38 112.40,94.48 113.10,90.54 113.80,86.57 114.50,82.56 115.20,78.52 115.90,74.44 116.60,70.33 117.30,66.18 118.00,62.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"286\" x2=\"90\" y2=\"202\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"62\" cy=\"286\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"55\" y=\"278\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"90\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"194\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{1}{3}\\) m/s",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\) m/s. It divides the change in t, \\(1\\), by the change in \\(d\\), \\(3\\); the rate is the other way up.",
        "misconceptionId": "G9-RATE:r1-A"
      },
      {
        "text": "\\(\\frac{5}{2}\\) m/s",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{2}\\) m/s. It averages the two distances, \\((1 + 4) ÷ 2\\); a rate is the change in \\(d\\) ÷ the change in t.",
        "misconceptionId": "G9-RATE:r1-B"
      },
      {
        "text": "\\(3\\) m/s",
        "correct": true,
        "feedback": "Correct. Change in \\(d\\): \\(4 − 1 = 3\\). Change in t: \\(2 − 1 = 1\\). Average rate = \\(3 ÷ 1 = 3\\)."
      },
      {
        "text": "\\(2\\) m/s",
        "correct": false,
        "feedback": "Chose \\(2\\) m/s. It divides \\(4\\) by \\(2\\), measuring from (\\(0\\), \\(0\\)); use the change between A and B.",
        "misconceptionId": "G9-WRONGOP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter D14 used the same skill, for finding an average rate of change between two points.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:r1-A",
        "description": "Chose \\(\\frac{1}{3}\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides the change in t, \\(1\\), by the change in \\(d\\), \\(3\\); the rate is the other way up.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:r1-B",
        "description": "Chose \\(\\frac{5}{2}\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It averages the two distances, \\((1 + 4) ÷ 2\\); a rate is the change in \\(d\\) ÷ the change in t.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-WRONGOP:r1-D",
        "description": "Chose \\(2\\) m/s",
        "rootCause": "Wrong Operation Substituted — It divides \\(4\\) by \\(2\\), measuring from (\\(0\\), \\(0\\)); use the change between A and B.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "The speed-time graph shows an ambulance's journey (t in seconds, \\(v\\) in m/s). What is its speed at \\(t = 10\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 298 180\" width=\"298\" height=\"180\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 14 and v from 0 to 20; one square across is 2 s and one square up is 5 m/s; a graph is drawn in straight sections through (0, 0), (4, 15), (8, 15), (14, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 14 and v from 0 to 20; one square across is 2 s and one square up is 5 m/s; a graph is drawn in straight sections through (0, 0), (4, 15), (8, 15), (14, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"230\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"230\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"230\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"230\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"230\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"146\" x2=\"242\" y2=\"146\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"248,146 239,141 239,151\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"156\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"246\" y=\"166\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"90\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"118\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"146\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"174\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"202\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"xt\" x=\"230\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"origin\" x=\"29\" y=\"161\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,146 90,62 146,62 230,146\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"146\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"230\" cy=\"146\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(2\\) m/s",
        "correct": false,
        "feedback": "Chose \\(2\\) m/s. It counts squares, \\(2\\) squares, but each square is \\(5\\): \\(2 × 5 = 10\\).",
        "misconceptionId": "G9-GRAPHREAD:r2-A"
      },
      {
        "text": "\\(10\\) m/s",
        "correct": true,
        "feedback": "Correct. Up from \\(t = 10\\) to the graph, then across: \\(v = 10\\) m/s."
      },
      {
        "text": "\\(15\\) m/s",
        "correct": false,
        "feedback": "Chose \\(15\\) m/s. It reads the grid line next to the right one; the graph is at \\(10\\) there.",
        "misconceptionId": "G9-GRAPHREAD:r2-C"
      },
      {
        "text": "\\(0\\) m/s",
        "correct": false,
        "feedback": "Chose \\(0\\) m/s. That is the value at the end of the straight section, not at the point asked for.",
        "misconceptionId": "G9-GRAPHREAD:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a speed or a time from a speed-time graph, in D4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHREAD:r2-A",
        "description": "Chose \\(2\\) m/s",
        "rootCause": "Graph Read at the Wrong Grid Line — It counts squares, \\(2\\) squares, but each square is \\(5\\): \\(2 × 5 = 10\\).",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:r2-C",
        "description": "Chose \\(15\\) m/s",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads the grid line next to the right one; the graph is at \\(10\\) there.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:r2-D",
        "description": "Chose \\(0\\) m/s",
        "rootCause": "Graph Read at the Wrong Grid Line — That is the value at the end of the straight section, not at the point asked for.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "Over the \\(10\\) s on the speed-time graph, a runner speeds up from rest and a walker walks steadily. By how many metres does the runner's distance exceed the walker's?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 242 264\" width=\"242\" height=\"264\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 10 and v from 0 to 7; one square across is 2 s and one square up is 1 m/s; the runner graph is drawn in straight sections through (0, 0), (10, 6); the walker graph is drawn in straight sections through (0, 2), (10, 2).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 10 and v from 0 to 7; one square across is 2 s and one square up is 1 m/s; the runner graph is drawn in straight sections through (0, 0), (10, 6); the walker graph is drawn in straight sections through (0, 2), (10, 2).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"174\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"174\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"174\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"174\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"174\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"174\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"186\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,230 183,225 183,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"240\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"29\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,230 174,62\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"230\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<text class=\"graph-label\" x=\"65\" y=\"224.8\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#006eb8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">runner</text>\n<polyline class=\"graph\" points=\"34,174 174,174\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n<text class=\"graph-label\" x=\"79\" y=\"194\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#006eb8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">walker</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\) m",
        "correct": false,
        "feedback": "Chose \\(4\\) m. That is the difference in top speeds; compare the areas under the two graphs.",
        "misconceptionId": "G9-FRACTION:r3-A"
      },
      {
        "text": "\\(10\\) m",
        "correct": true,
        "feedback": "Correct. Steady: \\(2 × 10 = 20\\) m. Speeding up: ½ × \\(10 × 6 = 30\\) m. Difference = \\(10\\) m."
      },
      {
        "text": "\\(40\\) m",
        "correct": false,
        "feedback": "Chose \\(40\\) m. It takes the sloping graph's area as \\(6 × 10\\), a rectangle; it is a triangle, ½ × \\(10 × 6\\).",
        "misconceptionId": "G9-AREA:r3-C"
      },
      {
        "text": "\\(30\\) m",
        "correct": false,
        "feedback": "Chose \\(30\\) m. That is one distance; the other is \\(20\\) m, so the difference is \\(10\\) m.",
        "misconceptionId": "G9-OTHER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two distances from one speed-time graph, in D21.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:r3-A",
        "description": "Chose \\(4\\) m",
        "rootCause": "Fraction Rule Misapplied (Denominators) — That is the difference in top speeds; compare the areas under the two graphs.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-AREA:r3-C",
        "description": "Chose \\(40\\) m",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — It takes the sloping graph's area as \\(6 × 10\\), a rectangle; it is a triangle, ½ × \\(10 × 6\\).",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      },
      {
        "misconceptionId": "G9-OTHER:r3-D",
        "description": "Chose \\(30\\) m",
        "rootCause": "Not Yet Grouped (Grade 9) — That is one distance; the other is \\(20\\) m, so the difference is \\(10\\) m.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "Find the stationary point of \\(y = x^{2} + 6x + 8\\) and say whether it is a maximum or a minimum.",
    "options": [
      {
        "text": "a minimum at (\\(−3\\), \\(−1\\))",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = 2x + 6 = 0\\) gives \\(x = −3\\), and \\(y = −1\\). The \\(x^{2}\\) term is positive, so it is a minimum at (\\(−3\\), \\(−1\\))."
      },
      {
        "text": "a minimum at (\\(0\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose a minimum at (\\(0\\), \\(8\\)). That is where the curve crosses the \\(y\\)-axis; the stationary point is where \\(\\frac{dy}{dx} = 0\\).",
        "misconceptionId": "G9-DERIVATIVE:r4-B"
      },
      {
        "text": "a maximum at (\\(−3\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose a maximum at (\\(−3\\), \\(−1\\)). The \\(x^{2}\\) term is positive, so the curve opens upwards and the point is a minimum.",
        "misconceptionId": "G9-TURNING:r4-C"
      },
      {
        "text": "a minimum at (\\(−1\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose a minimum at (\\(−1\\), \\(−3\\)). The coordinates are the wrong way round: \\(x = −3\\) and \\(y = −1\\).",
        "misconceptionId": "G9-ROUND:r4-D"
      }
    ],
    "backward": "Earlier in this chapter D23 used the same skill, for finding a stationary point and its nature.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DERIVATIVE:r4-B",
        "description": "Chose a minimum at (\\(0\\), \\(8\\))",
        "rootCause": "Differentiation Rule Misapplied — That is where the curve crosses the \\(y\\)-axis; the stationary point is where \\(\\frac{dy}{dx} = 0\\).",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      },
      {
        "misconceptionId": "G9-TURNING:r4-C",
        "description": "Chose a maximum at (\\(−3\\), \\(−1\\))",
        "rootCause": "Turning Point Misidentified on a Graph — The \\(x^{2}\\) term is positive, so the curve opens upwards and the point is a minimum.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-ROUND:r4-D",
        "description": "Chose a minimum at (\\(−1\\), \\(−3\\))",
        "rootCause": "Rounding or Significant Figures Error — The coordinates are the wrong way round: \\(x = −3\\) and \\(y = −1\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "Differentiate \\(y = (\\frac{1}{3})x^{3} − 3x^{2} − 2x\\).",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = x^{2} − 8x\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = x^{2} − 8x\\). It leaves \\(x\\) in the derivative of the \\(x\\)-term; \\(−2x\\) differentiates to \\(−2\\).",
        "misconceptionId": "G9-DERIVATIVE:r5-A"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 3x^{2} − 6x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 3x^{2} − 6x − 2\\). It drops the fraction \\(\\frac{1}{3}\\); \\(\\frac{1}{3} × 3 = 1\\).",
        "misconceptionId": "G9-DERIVATIVE:r5-B"
      },
      {
        "text": "\\(\\frac{dy}{dx} = (\\frac{1}{3})x\\)⁴ − \\(6x − 2\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = (\\frac{1}{3})x\\)⁴ − \\(6x − 2\\). It raises a power instead of lowering it.",
        "misconceptionId": "G9-INDEX:r5-C"
      },
      {
        "text": "\\(\\frac{dy}{dx} = x^{2} − 6x − 2\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{3} × 3 = 1\\), and so on term by term: \\(\\frac{dy}{dx} = x^{2} − 6x − 2\\)."
      }
    ],
    "backward": "Earlier in this chapter D24 used the same skill, for differentiating terms with fraction coefficients.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DERIVATIVE:r5-A",
        "description": "Chose \\(\\frac{dy}{dx} = x^{2} − 8x\\)",
        "rootCause": "Differentiation Rule Misapplied — It leaves \\(x\\) in the derivative of the \\(x\\)-term; \\(−2x\\) differentiates to \\(−2\\).",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      },
      {
        "misconceptionId": "G9-DERIVATIVE:r5-B",
        "description": "Chose \\(\\frac{dy}{dx} = 3x^{2} − 6x − 2\\)",
        "rootCause": "Differentiation Rule Misapplied — It drops the fraction \\(\\frac{1}{3}\\); \\(\\frac{1}{3} × 3 = 1\\).",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      },
      {
        "misconceptionId": "G9-INDEX:r5-C",
        "description": "Chose \\(\\frac{dy}{dx} = (\\frac{1}{3})x\\)⁴ − \\(6x − 2\\)",
        "rootCause": "Exponent Rule Confused — It raises a power instead of lowering it.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "On the way back, a minibus covers \\(20\\) km, leaving at minute \\(50\\) and arriving at minute \\(70\\). Find its speed in km/h.",
    "options": [
      {
        "text": "\\(\\frac{120}{7}\\) km/h",
        "correct": false,
        "feedback": "Chose \\(\\frac{120}{7}\\) km/h. It divides \\(20\\) by the time from the start of the trip, \\(\\frac{7}{6}\\) hours; the way back takes only \\(\\frac{1}{3}\\) hour.",
        "misconceptionId": "G9-TIME:r6-A"
      },
      {
        "text": "\\(60\\) km/h",
        "correct": true,
        "feedback": "Correct. Way back: \\(20\\) km in \\(20\\) minutes = \\(\\frac{1}{3}\\) hour. Speed = \\(20 × 60 ÷ 20 = 60\\) km/h."
      },
      {
        "text": "\\(\\frac{20}{3}\\) km/h",
        "correct": false,
        "feedback": "Chose \\(\\frac{20}{3}\\) km/h. It works out \\(20 × \\frac{1}{3} = \\frac{20}{3}\\); speed is distance ÷ time.",
        "misconceptionId": "G9-RATE:r6-C"
      },
      {
        "text": "\\(\\frac{240}{7}\\) km/h",
        "correct": false,
        "feedback": "Chose \\(\\frac{240}{7}\\) km/h. It uses the whole trip, out and back, \\(40 × 60 ÷ 70\\); the question asks about the way back only.",
        "misconceptionId": "G9-WRONGQ:r6-D"
      }
    ],
    "backward": "Earlier in this chapter D19 used the same skill, for finding a speed in km/h from a journey.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:r6-A",
        "description": "Chose \\(\\frac{120}{7}\\) km/h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It divides \\(20\\) by the time from the start of the trip, \\(\\frac{7}{6}\\) hours; the way back takes only \\(\\frac{1}{3}\\) hour.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-RATE:r6-C",
        "description": "Chose \\(\\frac{20}{3}\\) km/h",
        "rootCause": "Rate Misread (Speed, Density, Average) — It works out \\(20 × \\frac{1}{3} = \\frac{20}{3}\\); speed is distance ÷ time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-WRONGQ:r6-D",
        "description": "Chose \\(\\frac{240}{7}\\) km/h",
        "rootCause": "Wrong Value Reported — It uses the whole trip, out and back, \\(40 × 60 ÷ 70\\); the question asks about the way back only.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "The water level h cm in a tank after t minutes is drawn, with the tangent at \\(t = 4\\) and the two points A and B marked on it. Find the rate at which h is changing at \\(t = 4\\), in cm per minute.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 289 684\" width=\"289\" height=\"684\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 6 and h from 0 to 22; point A at (4, 6); point B at (6, 2); the curve h = t²/2 − 6t + 22 is drawn for t from 0 to 6; a straight line touching the curve at t = 4 passes through (4, 6) and (6, 2).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 6 and h from 0 to 22; point A at (4, 6); point B at (6, 2); the curve h = t²/2 − 6t + 22 is drawn for t from 0 to 6; a straight line touching the curve at t = 4 passes through (4, 6) and (6, 2).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"650\" x2=\"202\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"622\" x2=\"202\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"594\" x2=\"202\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"566\" x2=\"202\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"202\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"202\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"202\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"202\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"202\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"202\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"202\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"202\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"202\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"650\" x2=\"214\" y2=\"650\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,650 211,645 211,655\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"660\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"670\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (min)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">h (cm)</text>\n<text class=\"xt\" x=\"62\" y=\"665\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"665\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"665\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"665\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"665\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"665\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"626\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"598\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"570\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">17</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">19</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">21</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"origin\" x=\"29\" y=\"665\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,34.00 34.70,38.19 35.40,42.36 36.10,46.52 36.80,50.66 37.50,54.78 38.20,58.89 38.90,62.97 39.60,67.04 40.30,71.09 41.00,75.12 41.70,79.14 42.40,83.14 43.10,87.12 43.80,91.09 44.50,95.03 45.20,98.96 45.90,102.87 46.60,106.76 47.30,110.64 48.00,114.50 48.70,118.34 49.40,122.16 50.10,125.97 50.80,129.76 51.50,133.53 52.20,137.28 52.90,141.02 53.60,144.74 54.30,148.44 55.00,152.12 55.70,155.79 56.40,159.44 57.10,163.07 57.80,166.68 58.50,170.28 59.20,173.86 59.90,177.42 60.60,180.97 61.30,184.49 62.00,188.00 62.70,191.49 63.40,194.97 64.10,198.42 64.80,201.86 65.50,205.28 66.20,208.68 66.90,212.07 67.60,215.44 68.30,218.79 69.00,222.12 69.70,225.44 70.40,228.74 71.10,232.02 71.80,235.29 72.50,238.53 73.20,241.76 73.90,244.97 74.60,248.17 75.30,251.34 76.00,254.50 76.70,257.64 77.40,260.77 78.10,263.87 78.80,266.96 79.50,270.03 80.20,273.09 80.90,276.12 81.60,279.14 82.30,282.14 83.00,285.12 83.70,288.09 84.40,291.04 85.10,293.97 85.80,296.89 86.50,299.78 87.20,302.66 87.90,305.52 88.60,308.37 89.30,311.19 90.00,314.00 90.70,316.79 91.40,319.57 92.10,322.32 92.80,325.06 93.50,327.78 94.20,330.48 94.90,333.17 95.60,335.84 96.30,338.49 97.00,341.12 97.70,343.74 98.40,346.34 99.10,348.92 99.80,351.49 100.50,354.03 101.20,356.56 101.90,359.07 102.60,361.57 103.30,364.04 104.00,366.50 104.70,368.94 105.40,371.37 106.10,373.77 106.80,376.16 107.50,378.53 108.20,380.89 108.90,383.22 109.60,385.54 110.30,387.84 111.00,390.12 111.70,392.39 112.40,394.64 113.10,396.87 113.80,399.09 114.50,401.28 115.20,403.46 115.90,405.62 116.60,407.77 117.30,409.89 118.00,412.00 118.70,414.09 119.40,416.16 120.10,418.22 120.80,420.26 121.50,422.28 122.20,424.29 122.90,426.27 123.60,428.24 124.30,430.19 125.00,432.12 125.70,434.04 126.40,435.94 127.10,437.82 127.80,439.69 128.50,441.53 129.20,443.36 129.90,445.17 130.60,446.97 131.30,448.74 132.00,450.50 132.70,452.24 133.40,453.96 134.10,455.67 134.80,457.36 135.50,459.03 136.20,460.69 136.90,462.32 137.60,463.94 138.30,465.54 139.00,467.12 139.70,468.69 140.40,470.24 141.10,471.77 141.80,473.29 142.50,474.78 143.20,476.26 143.90,477.72 144.60,479.17 145.30,480.59 146.00,482.00 146.70,483.39 147.40,484.76 148.10,486.12 148.80,487.46 149.50,488.78 150.20,490.09 150.90,491.37 151.60,492.64 152.30,493.89 153.00,495.12 153.70,496.34 154.40,497.54 155.10,498.72 155.80,499.88 156.50,501.03 157.20,502.16 157.90,503.27 158.60,504.37 159.30,505.44 160.00,506.50 160.70,507.54 161.40,508.56 162.10,509.57 162.80,510.56 163.50,511.53 164.20,512.49 164.90,513.42 165.60,514.34 166.30,515.24 167.00,516.12 167.70,516.99 168.40,517.84 169.10,518.67 169.80,519.48 170.50,520.28 171.20,521.06 171.90,521.82 172.60,522.57 173.30,523.29 174.00,524.00 174.70,524.69 175.40,525.37 176.10,526.02 176.80,526.66 177.50,527.28 178.20,527.88 178.90,528.47 179.60,529.04 180.30,529.59 181.00,530.12 181.70,530.64 182.40,531.14 183.10,531.62 183.80,532.08 184.50,532.53 185.20,532.96 185.90,533.37 186.60,533.77 187.30,534.14 188.00,534.50 188.70,534.84 189.40,535.16 190.10,535.47 190.80,535.76 191.50,536.03 192.20,536.29 192.90,536.52 193.60,536.74 194.30,536.94 195.00,537.12 195.70,537.29 196.40,537.44 197.10,537.57 197.80,537.68 198.50,537.78 199.20,537.86 199.90,537.92 200.60,537.97 201.30,537.99 202.00,538.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"34\" y1=\"258\" x2=\"202\" y2=\"594\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"146\" cy=\"482\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"500\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"202\" cy=\"594\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"209\" y=\"612\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(2\\) cm per minute",
        "correct": false,
        "feedback": "Chose \\(2\\) cm per minute. It works out \\(4 ÷ 2 = 2\\) from the tangent and drops the sign; the tangent slopes down from A to B, so the rise is \\(2 − 6 = −4\\) and the rate is negative.",
        "misconceptionId": "G9-RATE:r7-A"
      },
      {
        "text": "\\(−2\\) cm per minute",
        "correct": true,
        "feedback": "Correct. Tangent from A to B: rise \\(2 − 6 = −4\\), run \\(6 − 4 = 2\\). Rate = \\(−4 ÷ 2 = −2\\) cm per minute."
      },
      {
        "text": "\\(6\\) cm per minute",
        "correct": false,
        "feedback": "Chose \\(6\\) cm per minute. That is the level itself at \\(t = 4\\), an amount, not a rate; the rate is the gradient of the tangent, \\(−4 ÷ 2\\).",
        "misconceptionId": "G9-RATE:r7-C"
      },
      {
        "text": "\\(−\\frac{1}{2}\\) cm per minute",
        "correct": false,
        "feedback": "Chose \\(−\\frac{1}{2}\\) cm per minute. It divides the run \\(2\\) by the rise \\(−4\\); rate = rise ÷ run, so it is \\(−4 ÷ 2\\).",
        "misconceptionId": "G9-RATE:r7-D"
      }
    ],
    "backward": "The same skill appeared earlier in this chapter, in D20, for reading a rate of change from a tangent to a curve.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:r7-A",
        "description": "Chose \\(2\\) cm per minute",
        "rootCause": "Rate Misread (Speed, Density, Average) — It works out \\(4 ÷ 2 = 2\\) from the tangent and drops the sign; the tangent slopes down from A to B, so the rise is \\(2 − 6 = −4\\) and the rate is negative.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:r7-C",
        "description": "Chose \\(6\\) cm per minute",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the level itself at \\(t = 4\\), an amount, not a rate; the rate is the gradient of the tangent, \\(−4 ÷ 2\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:r7-D",
        "description": "Chose \\(−\\frac{1}{2}\\) cm per minute",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides the run \\(2\\) by the rise \\(−4\\); rate = rise ÷ run, so it is \\(−4 ÷ 2\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "The distance of a toy car is \\(s = (\\frac{1}{4})t^{2} + t\\) metres after t seconds. What is \\(\\frac{ds}{dt}\\) at \\(t = 6\\)?",
    "options": [
      {
        "text": "\\(15\\) m/s",
        "correct": false,
        "feedback": "Chose \\(15\\) m/s. It puts \\(t = 6\\) into the curve itself, not into the derivative; differentiate first.",
        "misconceptionId": "G9-DERIVATIVE:r8-A"
      },
      {
        "text": "\\(\\frac{5}{2}\\) m/s",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{2}\\) m/s. It lowers the powers but does not multiply by them.",
        "misconceptionId": "G9-INDEX:r8-B"
      },
      {
        "text": "\\(4\\) m/s",
        "correct": true,
        "feedback": "Correct. \\(\\frac{ds}{dt} = (\\frac{1}{2})t + 1\\). At \\(t = 6\\) this is \\(4\\)."
      },
      {
        "text": "\\(24\\) m/s",
        "correct": false,
        "feedback": "Chose \\(24\\) m/s. It multiplies each term by its power but keeps the powers; the powers go down by \\(1\\).",
        "misconceptionId": "G9-INDEX:r8-D"
      }
    ],
    "backward": "Earlier in this chapter D17 used the same skill, for finding the gradient of a curve at a given \\(x\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DERIVATIVE:r8-A",
        "description": "Chose \\(15\\) m/s",
        "rootCause": "Differentiation Rule Misapplied — It puts \\(t = 6\\) into the curve itself, not into the derivative; differentiate first.",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      },
      {
        "misconceptionId": "G9-INDEX:r8-B",
        "description": "Chose \\(\\frac{5}{2}\\) m/s",
        "rootCause": "Exponent Rule Confused — It lowers the powers but does not multiply by them.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:r8-D",
        "description": "Chose \\(24\\) m/s",
        "rootCause": "Exponent Rule Confused — It multiplies each term by its power but keeps the powers; the powers go down by \\(1\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "From \\(8\\) m/s, a tram decelerates steadily at \\(1\\) m/s². Find its speed \\(3\\) s later.",
    "options": [
      {
        "text": "\\(5\\) m/s",
        "correct": true,
        "feedback": "Correct. Change in speed = \\(1 × 3 = 3\\) m/s. Speed = \\(8 − 3 = 5\\) m/s."
      },
      {
        "text": "\\(11\\) m/s",
        "correct": false,
        "feedback": "Chose \\(11\\) m/s. It works out \\(8 + 3\\); the tram is slowing, so it is \\(8 − 3\\).",
        "misconceptionId": "G9-ARITH:r9-B"
      },
      {
        "text": "\\(3\\) m/s",
        "correct": false,
        "feedback": "Chose \\(3\\) m/s. It works out \\(1 × 3 = 3\\) but forgets the starting speed \\(8\\).",
        "misconceptionId": "G9-RATE:r9-C"
      },
      {
        "text": "\\(7\\) m/s",
        "correct": false,
        "feedback": "Chose \\(7\\) m/s. It works out \\(8 − 1\\), one second's change only; the change over \\(3\\) s is \\(1 × 3\\).",
        "misconceptionId": "G9-INCOMPLETE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a speed after steady acceleration, in D22.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-ARITH:r9-B",
        "description": "Chose \\(11\\) m/s",
        "rootCause": "Computation Error — It works out \\(8 + 3\\); the tram is slowing, so it is \\(8 − 3\\).",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G9-RATE:r9-C",
        "description": "Chose \\(3\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It works out \\(1 × 3 = 3\\) but forgets the starting speed \\(8\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r9-D",
        "description": "Chose \\(7\\) m/s",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(8 − 1\\), one second's change only; the change over \\(3\\) s is \\(1 × 3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "The tangent to \\(y = −x^{2} − 10x + 3\\) is flat at just one point. What are the coordinates of that point?",
    "options": [
      {
        "text": "(\\(−5\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(0\\)). It puts \\(x = −5\\) into \\(\\frac{dy}{dx}\\), which is \\(0\\) there; put it into the equation of the curve for \\(y\\).",
        "misconceptionId": "G9-DERIVATIVE:r10-A"
      },
      {
        "text": "(\\(−5\\), \\(58\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(58\\)). It forgets to square \\(x\\): \\(−(−5) − 10 × (−5) + 3 = 58\\); \\(x^{2} = 25\\), so \\(y = −25 + 50 + 3 = 28\\).",
        "misconceptionId": "G9-INCOMPLETE:r10-B"
      },
      {
        "text": "(\\(5\\), \\(−72\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(−72\\)). The sign of \\(x\\) is wrong: \\(\\frac{dy}{dx} = −2x − 10 = 0\\) gives \\(−2x = 10\\), so \\(x = −5\\) and not \\(5\\); put \\(x = −5\\) into the equation of the curve for \\(y\\).",
        "misconceptionId": "G9-SIGN:r10-C"
      },
      {
        "text": "(\\(−5\\), \\(28\\))",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = −2x − 10 = 0\\) gives \\(x = −5\\). Then \\(y = 28\\) from the equation of the curve, so the stationary point is (\\(−5\\), \\(28\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a stationary point, in D15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DERIVATIVE:r10-A",
        "description": "Chose (\\(−5\\), \\(0\\))",
        "rootCause": "Differentiation Rule Misapplied — It puts \\(x = −5\\) into \\(\\frac{dy}{dx}\\), which is \\(0\\) there; put it into the equation of the curve for \\(y\\).",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r10-B",
        "description": "Chose (\\(−5\\), \\(58\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It forgets to square \\(x\\): \\(−(−5) − 10 × (−5) + 3 = 58\\); \\(x^{2} = 25\\), so \\(y = −25 + 50 + 3 = 28\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIGN:r10-C",
        "description": "Chose (\\(5\\), \\(−72\\))",
        "rootCause": "Sign Error (Negative Numbers) — The sign of \\(x\\) is wrong: \\(\\frac{dy}{dx} = −2x − 10 = 0\\) gives \\(−2x = 10\\), so \\(x = −5\\) and not \\(5\\); put \\(x = −5\\) into the equation of the curve for \\(y\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "For part of its journey, a coach keeps a steady speed (graph: t in s, \\(v\\) in m/s). How many metres does it go in that part?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 326 180\" width=\"326\" height=\"180\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 16 and v from 0 to 4; one square across is 2 s and one square up is 1 m/s; a graph is drawn in straight sections through (0, 0), (6, 3), (14, 3), (16, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 16 and v from 0 to 4; one square across is 2 s and one square up is 1 m/s; a graph is drawn in straight sections through (0, 0), (6, 3), (14, 3), (16, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"146\" x2=\"270\" y2=\"146\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,146 267,141 267,151\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"156\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"166\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"90\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"118\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"146\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"174\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"202\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"xt\" x=\"230\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"xt\" x=\"258\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"origin\" x=\"29\" y=\"161\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,146 118,62 230,62 258,146\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"146\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"230\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"146\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(8\\) m",
        "correct": false,
        "feedback": "Chose \\(8\\) m. That is how long the section lasts; multiply by the speed \\(3\\) m/s.",
        "misconceptionId": "G9-RATE:r11-A"
      },
      {
        "text": "\\(3\\) m",
        "correct": false,
        "feedback": "Chose \\(3\\) m. That is the speed; distance = speed × time = \\(3 × 8\\).",
        "misconceptionId": "G9-RATE:r11-B"
      },
      {
        "text": "\\(24\\) m",
        "correct": true,
        "feedback": "Correct. Constant speed \\(3\\) m/s for \\(8\\) s: distance = \\(3 × 8 = 24\\) m."
      },
      {
        "text": "\\(11\\) m",
        "correct": false,
        "feedback": "Chose \\(11\\) m. It adds the speed and the time, \\(3 + 8\\); the distance is the rectangle's area, \\(3 × 8\\).",
        "misconceptionId": "G9-RATE:r11-D"
      }
    ],
    "backward": "The same skill appeared earlier in this chapter, in D2, for finding a distance at constant speed as the area of a rectangle.",
    "forward": "In a later chapter (Chapter 16) the areas of other shapes are found.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:r11-A",
        "description": "Chose \\(8\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is how long the section lasts; multiply by the speed \\(3\\) m/s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:r11-B",
        "description": "Chose \\(3\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the speed; distance = speed × time = \\(3 × 8\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:r11-D",
        "description": "Chose \\(11\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — It adds the speed and the time, \\(3 + 8\\); the distance is the rectangle's area, \\(3 × 8\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "A ship sails out from a port, anchors for a while and then comes back (t in minutes, \\(d\\) in km). When is the ship first \\(10\\) km from the port?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 429 236\" width=\"429\" height=\"236\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 110 and d from 0 to 30; one square across is 10 min and one square up is 5 km; a graph is drawn in straight sections through (0, 0), (50, 25), (60, 25), (110, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 110 and d from 0 to 30; one square across is 10 min and one square up is 5 km; a graph is drawn in straight sections through (0, 0), (50, 25), (60, 25), (110, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"354\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,202 351,197 351,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"212\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (min)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (km)</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">90</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">100</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">110</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"origin\" x=\"29\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,202 174,62 202,62 342,202\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"202\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"342\" cy=\"202\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(2\\) minutes",
        "correct": false,
        "feedback": "Chose \\(2\\) minutes. It counts squares as units, \\(2\\) squares across; each square across is \\(10\\) minutes, so it is \\(2 × 10 = 20\\) minutes.",
        "misconceptionId": "G9-TIME:r12-A"
      },
      {
        "text": "\\(50\\) minutes",
        "correct": false,
        "feedback": "Chose \\(50\\) minutes. That is the value at the end of that straight section, not at the point asked for; the graph reaches \\(10\\) km before the corner.",
        "misconceptionId": "G9-TIME:r12-B"
      },
      {
        "text": "\\(20\\) minutes",
        "correct": true,
        "feedback": "Correct. Across from \\(d = 10\\) to the graph, then down: \\(t = 20\\) minutes."
      },
      {
        "text": "\\(90\\) minutes",
        "correct": false,
        "feedback": "Chose \\(90\\) minutes. That is when the ship is \\(10\\) km from the port again, on the way back; the question asks for the first time.",
        "misconceptionId": "G9-WRONGQ:r12-D"
      }
    ],
    "backward": "Earlier in this chapter D5 used the same skill, for reading a distance or a time from a distance-time graph.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:r12-A",
        "description": "Chose \\(2\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It counts squares as units, \\(2\\) squares across; each square across is \\(10\\) minutes, so it is \\(2 × 10 = 20\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:r12-B",
        "description": "Chose \\(50\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — That is the value at the end of that straight section, not at the point asked for; the graph reaches \\(10\\) km before the corner.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-WRONGQ:r12-D",
        "description": "Chose \\(90\\) minutes",
        "rootCause": "Wrong Value Reported — That is when the ship is \\(10\\) km from the port again, on the way back; the question asks for the first time.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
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
  title: "Rates of Change — Core Fluency",
  subtitle: "Grade 9 · Level 1 · Core Fluency",
  description: "Distance-time, conversion and speed-time graphs, acceleration, distance as the area under a speed-time graph, the gradient of a curve, derivatives and stationary points — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: distance-time and conversion graphs; speed-time graphs and acceleration; distance as the area under a speed-time graph; the gradient of a curve; differentiating powers of x; and stationary points. No calculator is needed. Some questions show a graph on a grid. Read the scale on each axis first: one square is not always one unit, and the units (minutes or hours, km or m) are printed on the axes. Where a tangent is drawn, two points on it are marked so you can find its gradient. Write the working on paper before you choose.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
