// Rates of Change — Grade 9, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch10-rates-of-change-level-3.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch10RatesOfChangeL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-10-rates-of-change";
const CHAPTER_NAME = "Rates of Change";
const LEVEL = 3;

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
    "question": "A dairy's price graph shows the cost (₹, up) of litres of milk (across). A family buys \\(8\\) litres. What do they pay?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 376 628\" width=\"376\" height=\"628\" role=\"img\" aria-label=\"A coordinate grid with L from 0 to 11 and ₹ from 0 to 500; one square across is 1 and one square up is 25; a graph is drawn in straight sections through (0, 0), (10, 500).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with L from 0 to 11 and ₹ from 0 to 500; one square across is 1 and one square up is 25; a graph is drawn in straight sections through (0, 0), (10, 500).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"594\" x2=\"342\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"566\" x2=\"342\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"342\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"342\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"342\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"342\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"342\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"342\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"342\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"594\" x2=\"354\" y2=\"594\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,594 351,589 351,599\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"604\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"614\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">L</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">₹</text>\n<text class=\"xt\" x=\"62\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"570\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"yt\" x=\"29\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">75</text>\n<text class=\"yt\" x=\"29\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">100</text>\n<text class=\"yt\" x=\"29\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">125</text>\n<text class=\"yt\" x=\"29\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">150</text>\n<text class=\"yt\" x=\"29\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">175</text>\n<text class=\"yt\" x=\"29\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">200</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">225</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">250</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">275</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">300</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">325</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">350</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">375</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">400</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">425</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">450</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">475</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">500</text>\n<text class=\"origin\" x=\"29\" y=\"609\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,594 314,34\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"594\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"314\" cy=\"34\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "₹\\(425\\)",
        "correct": false,
        "feedback": "Chose ₹\\(425\\). It reads one grid line too high; each square up is \\(25\\), and the line is at \\(400\\).",
        "misconceptionId": "G9-GRAPHREAD:w1-A"
      },
      {
        "text": "₹\\(450\\)",
        "correct": false,
        "feedback": "Chose ₹\\(450\\). It reads the graph at \\(9\\), the next grid line along, not at \\(8\\).",
        "misconceptionId": "G9-GRAPHREAD:w1-B"
      },
      {
        "text": "₹\\(200\\)",
        "correct": false,
        "feedback": "Chose ₹\\(200\\). It takes each square up as \\(\\frac{25}{2}\\) instead of \\(25\\): \\(16\\) squares × \\(\\frac{25}{2} = 200\\).",
        "misconceptionId": "G9-WRONGOP:w1-C"
      },
      {
        "text": "₹\\(400\\)",
        "correct": true,
        "feedback": "Correct. Up from \\(8\\) to the line, then across: ₹\\(400\\) (each square up is ₹\\(25\\))."
      }
    ],
    "retryHint": "Go up from the given amount to the line, then across, using the scale.",
    "backward": "Reading values from a graph with a scale, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHREAD:w1-A",
        "description": "Chose ₹\\(425\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads one grid line too high; each square up is \\(25\\), and the line is at \\(400\\).",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w1-B",
        "description": "Chose ₹\\(450\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads the graph at \\(9\\), the next grid line along, not at \\(8\\).",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-WRONGOP:w1-C",
        "description": "Chose ₹\\(200\\)",
        "rootCause": "Wrong Operation Substituted — It takes each square up as \\(\\frac{25}{2}\\) instead of \\(25\\): \\(16\\) squares × \\(\\frac{25}{2} = 200\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "The graph shows the curve \\(y = x^{3} − 3x + 2\\). For which values of \\(x\\) is the gradient negative?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 208 460\" width=\"208\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −3 to 2 and y from −9 to 5; the curve y = x³ − 3x + 2 is drawn for x from −2 to 2.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −3 to 2 and y from −9 to 5; the curve y = x³ − 3x + 2 is drawn for x from −2 to 2.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"174\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"174\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"174\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"174\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"174\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"174\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"174\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"186\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,174 183,169 183,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"118\" y1=\"436\" x2=\"118\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"118,16 113,25 123,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"128\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"113\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"113\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"113\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"113\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"113\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"113\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"113\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"113\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"113\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"113\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"113\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"113\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"113\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"113\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"113\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"62.00,174.00 62.70,167.80 63.40,161.82 64.10,156.03 64.80,150.45 65.50,145.07 66.20,139.89 66.90,134.89 67.60,130.10 68.30,125.49 69.00,121.06 69.70,116.82 70.40,112.76 71.10,108.88 71.80,105.18 72.50,101.65 73.20,98.29 73.90,95.10 74.60,92.07 75.30,89.20 76.00,86.50 76.70,83.95 77.40,81.56 78.10,79.32 78.80,77.23 79.50,75.29 80.20,73.49 80.90,71.83 81.60,70.32 82.30,68.93 83.00,67.69 83.70,66.57 84.40,65.58 85.10,64.72 85.80,63.98 86.50,63.37 87.20,62.87 87.90,62.48 88.60,62.21 89.30,62.05 90.00,62.00 90.70,62.05 91.40,62.21 92.10,62.46 92.80,62.81 93.50,63.26 94.20,63.80 94.90,64.42 95.60,65.14 96.30,65.93 97.00,66.81 97.70,67.77 98.40,68.80 99.10,69.91 99.80,71.09 100.50,72.34 101.20,73.65 101.90,75.02 102.60,76.46 103.30,77.95 104.00,79.50 104.70,81.10 105.40,82.75 106.10,84.45 106.80,86.19 107.50,87.98 108.20,89.80 108.90,91.66 109.60,93.56 110.30,95.48 111.00,97.44 111.70,99.42 112.40,101.42 113.10,103.45 113.80,105.49 114.50,107.55 115.20,109.63 115.90,111.71 116.60,113.80 117.30,115.90 118.00,118.00 118.70,120.10 119.40,122.20 120.10,124.29 120.80,126.37 121.50,128.45 122.20,130.51 122.90,132.55 123.60,134.58 124.30,136.58 125.00,138.56 125.70,140.52 126.40,142.44 127.10,144.34 127.80,146.20 128.50,148.02 129.20,149.81 129.90,151.55 130.60,153.25 131.30,154.90 132.00,156.50 132.70,158.05 133.40,159.54 134.10,160.98 134.80,162.35 135.50,163.66 136.20,164.91 136.90,166.09 137.60,167.20 138.30,168.23 139.00,169.19 139.70,170.07 140.40,170.86 141.10,171.58 141.80,172.20 142.50,172.74 143.20,173.19 143.90,173.54 144.60,173.79 145.30,173.95 146.00,174.00 146.70,173.95 147.40,173.79 148.10,173.52 148.80,173.13 149.50,172.63 150.20,172.02 150.90,171.28 151.60,170.42 152.30,169.43 153.00,168.31 153.70,167.07 154.40,165.68 155.10,164.17 155.80,162.51 156.50,160.71 157.20,158.77 157.90,156.68 158.60,154.44 159.30,152.05 160.00,149.50 160.70,146.80 161.40,143.93 162.10,140.90 162.80,137.71 163.50,134.35 164.20,130.82 164.90,127.12 165.60,123.24 166.30,119.18 167.00,114.94 167.70,110.51 168.40,105.90 169.10,101.11 169.80,96.11 170.50,90.93 171.20,85.55 171.90,79.97 172.60,74.18 173.30,68.20 174.00,62.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "all \\(x\\)",
        "correct": false,
        "feedback": "Chose all \\(x\\). The curve turns at \\(x = −1\\) and \\(x = 1\\), so its gradient is positive on one side and negative on the other.",
        "misconceptionId": "G9-SIGN:w2-A"
      },
      {
        "text": "\\(−1 &lt; x &lt; 1\\)",
        "correct": true,
        "feedback": "Correct. The curve turns at \\(x = −1\\) and \\(x = 1\\). It goes down from left to right for \\(−1 &lt; x &lt; 1\\)."
      },
      {
        "text": "\\(x &lt; −1\\) or \\(x &gt; 1\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; −1\\) or \\(x &gt; 1\\). There the curve goes up; check the direction from left to right on each side of the turn at \\(x = −1\\) and \\(x = 1\\).",
        "misconceptionId": "G9-TURNING:w2-C"
      },
      {
        "text": "\\(x &lt; −2\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; −2\\). That is where the curve is below the \\(x\\)-axis; the sign of the gradient depends on whether the curve goes up or down, not on where it sits.",
        "misconceptionId": "G9-SIGN:w2-D"
      }
    ],
    "retryHint": "The gradient is negative where the curve goes down from left to right.",
    "backward": "Graphs of curves and their turning points, from Chapter 9 (Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w2-A",
        "description": "Chose all \\(x\\)",
        "rootCause": "Sign Error (Negative Numbers) — The curve turns at \\(x = −1\\) and \\(x = 1\\), so its gradient is positive on one side and negative on the other.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-TURNING:w2-C",
        "description": "Chose \\(x &lt; −1\\) or \\(x &gt; 1\\)",
        "rootCause": "Turning Point Misidentified on a Graph — There the curve goes up; check the direction from left to right on each side of the turn at \\(x = −1\\) and \\(x = 1\\).",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-SIGN:w2-D",
        "description": "Chose \\(x &lt; −2\\)",
        "rootCause": "Sign Error (Negative Numbers) — That is where the curve is below the \\(x\\)-axis; the sign of the gradient depends on whether the curve goes up or down, not on where it sits.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "When does a tram first go at \\(5\\) m/s? Use its speed-time graph (t in s, \\(v\\) in m/s).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 152\" width=\"410\" height=\"152\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 110 and v from 0 to 15; one square across is 10 s and one square up is 5 m/s; a graph is drawn in straight sections through (0, 0), (40, 10), (80, 10), (110, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 110 and v from 0 to 15; one square across is 10 s and one square up is 5 m/s; a graph is drawn in straight sections through (0, 0), (40, 10), (80, 10), (110, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"118\" x2=\"354\" y2=\"118\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,118 351,113 351,123\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"128\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"138\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"90\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"118\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"146\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"xt\" x=\"174\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"xt\" x=\"202\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"xt\" x=\"230\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"xt\" x=\"258\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"xt\" x=\"286\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">90</text>\n<text class=\"xt\" x=\"314\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">100</text>\n<text class=\"xt\" x=\"342\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">110</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"origin\" x=\"29\" y=\"133\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,118 146,62 258,62 342,118\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"118\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"342\" cy=\"118\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(5\\) s",
        "correct": false,
        "feedback": "Chose \\(5\\) s. That is the given value read off the other axis; go to the graph first, then across.",
        "misconceptionId": "G9-GRAPHREAD:w3-A"
      },
      {
        "text": "\\(20\\) s",
        "correct": true,
        "feedback": "Correct. Across from \\(v = 5\\) to the graph, then down: \\(t = 20\\) s."
      },
      {
        "text": "\\(30\\) s",
        "correct": false,
        "feedback": "Chose \\(30\\) s. It reads the grid line next to the right one; the graph reaches \\(5\\) m/s at \\(t = 20\\).",
        "misconceptionId": "G9-GRAPHREAD:w3-C"
      },
      {
        "text": "\\(2\\) s",
        "correct": false,
        "feedback": "Chose \\(2\\) s. It counts squares, \\(2\\) squares, but each square is \\(10\\): \\(2 × 10 = 20\\).",
        "misconceptionId": "G9-GRAPHREAD:w3-D"
      }
    ],
    "retryHint": "Go from the given value to the graph, then across, using the scale.",
    "backward": "Reading values from a graph with a scale, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHREAD:w3-A",
        "description": "Chose \\(5\\) s",
        "rootCause": "Graph Read at the Wrong Grid Line — That is the given value read off the other axis; go to the graph first, then across.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w3-C",
        "description": "Chose \\(30\\) s",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads the grid line next to the right one; the graph reaches \\(5\\) m/s at \\(t = 20\\).",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w3-D",
        "description": "Chose \\(2\\) s",
        "rootCause": "Graph Read at the Wrong Grid Line — It counts squares, \\(2\\) squares, but each square is \\(10\\): \\(2 × 10 = 20\\).",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "Differentiate \\(y = 7x^{2}\\).",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = 14x\\)",
        "correct": true,
        "feedback": "Correct. Multiply by the power: \\(2 × 7 = 14\\). Lower the power by \\(1\\): \\(x\\). So \\(\\frac{dy}{dx} = 14x\\)."
      },
      {
        "text": "\\(\\frac{dy}{dx} = 14x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 14x^{2}\\). It multiplies by the power, \\(2 × 7 = 14\\), but keeps \\(x^{2}\\); the power also goes down by \\(1\\), to \\(x\\).",
        "misconceptionId": "G9-INDEX:w4-B"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 7x\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 7x\\). It lowers the power to \\(x\\) but keeps \\(7\\) in front; multiply by the old power too: \\(2 × 7 = 14\\).",
        "misconceptionId": "G9-INDEX:w4-C"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 7x^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 7x^{3}\\). It raises the power to \\(3\\); differentiating lowers the power by \\(1\\).",
        "misconceptionId": "G9-INDEX:w4-D"
      }
    ],
    "retryHint": "Multiply by the power, then lower the power by \\(1\\).",
    "backward": "Indices, including negative indices, from Chapter 1 (Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w4-B",
        "description": "Chose \\(\\frac{dy}{dx} = 14x^{2}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies by the power, \\(2 × 7 = 14\\), but keeps \\(x^{2}\\); the power also goes down by \\(1\\), to \\(x\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:w4-C",
        "description": "Chose \\(\\frac{dy}{dx} = 7x\\)",
        "rootCause": "Exponent Rule Confused — It lowers the power to \\(x\\) but keeps \\(7\\) in front; multiply by the old power too: \\(2 × 7 = 14\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:w4-D",
        "description": "Chose \\(\\frac{dy}{dx} = 7x^{3}\\)",
        "rootCause": "Exponent Rule Confused — It raises the power to \\(3\\); differentiating lowers the power by \\(1\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "From the speed-time graph of a train (t s, \\(v\\) m/s), find the distance covered in the last section, as it slows to rest.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 236\" width=\"382\" height=\"236\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 50 and v from 0 to 12; one square across is 5 s and one square up is 2 m/s; a graph is drawn in straight sections through (0, 0), (20, 10), (40, 10), (50, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 50 and v from 0 to 12; one square across is 5 s and one square up is 2 m/s; a graph is drawn in straight sections through (0, 0), (20, 10), (40, 10), (50, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"326\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,202 323,197 323,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"212\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">45</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"29\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,202 146,62 258,62 314,202\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"202\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"314\" cy=\"202\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(10\\) m",
        "correct": false,
        "feedback": "Chose \\(10\\) m. That is the top speed; distance is the area ½ × \\(10 × 10\\).",
        "misconceptionId": "G9-RATE:w5-A"
      },
      {
        "text": "\\(100\\) m",
        "correct": false,
        "feedback": "Chose \\(100\\) m. It works out \\(10 × 10 = 100\\), the rectangle; the area under the sloping line is a triangle, so halve it.",
        "misconceptionId": "G9-ARITH:w5-B"
      },
      {
        "text": "\\(50\\) m",
        "correct": true,
        "feedback": "Correct. The area is a triangle: ½ × \\(10 × 10 = 50\\) m."
      },
      {
        "text": "\\(20\\) m",
        "correct": false,
        "feedback": "Chose \\(20\\) m. It adds \\(10\\) and \\(10\\); the distance is ½ × base × height of the triangle.",
        "misconceptionId": "G9-WRONGOP:w5-D"
      }
    ],
    "retryHint": "Distance is the area of the triangle: ½ × base × height.",
    "backward": "The area of rectangles, triangles and trapezia, from earlier years.",
    "forward": "In a later chapter (Chapter 16) the areas of other shapes are found.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:w5-A",
        "description": "Chose \\(10\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the top speed; distance is the area ½ × \\(10 × 10\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-ARITH:w5-B",
        "description": "Chose \\(100\\) m",
        "rootCause": "Computation Error — It works out \\(10 × 10 = 100\\), the rectangle; the area under the sloping line is a triangle, so halve it.",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G9-WRONGOP:w5-D",
        "description": "Chose \\(20\\) m",
        "rootCause": "Wrong Operation Substituted — It adds \\(10\\) and \\(10\\); the distance is ½ × base × height of the triangle.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "Find the \\(x\\)-coordinate of the turning point of \\(y = x^{2} − 2x − 3\\) by differentiating.",
    "options": [
      {
        "text": "\\(x = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2\\). It works out \\(−(−2) ÷ 1\\), forgetting the \\(2\\): \\(\\frac{dy}{dx} = 2x − 2\\).",
        "misconceptionId": "G9-INCOMPLETE:w6-A"
      },
      {
        "text": "\\(x = 1\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = 2x − 2 = 0\\), so \\(x = 2 ÷ 2 = 1\\)."
      },
      {
        "text": "\\(x = −1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −1\\). The sign is wrong: at \\(x = −1\\) the gradient is \\(−4\\), not \\(0\\).",
        "misconceptionId": "G9-SIGN:w6-C"
      },
      {
        "text": "\\(x = −4\\)",
        "correct": false,
        "feedback": "Chose \\(x = −4\\). That is the \\(y\\)-value of the turning point; the question asks for \\(x\\).",
        "misconceptionId": "G9-WRONGQ:w6-D"
      }
    ],
    "retryHint": "Differentiate, set \\(\\frac{dy}{dx} = 0\\), solve for \\(x\\).",
    "backward": "Graphs of curves and their turning points, from Chapter 9 (Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w6-A",
        "description": "Chose \\(x = 2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(−(−2) ÷ 1\\), forgetting the \\(2\\): \\(\\frac{dy}{dx} = 2x − 2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIGN:w6-C",
        "description": "Chose \\(x = −1\\)",
        "rootCause": "Sign Error (Negative Numbers) — The sign is wrong: at \\(x = −1\\) the gradient is \\(−4\\), not \\(0\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-WRONGQ:w6-D",
        "description": "Chose \\(x = −4\\)",
        "rootCause": "Wrong Value Reported — That is the \\(y\\)-value of the turning point; the question asks for \\(x\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "Find, in km/h, the speed of a walker on the last part of the journey shown on the graph (t in minutes, \\(d\\) in km).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 345 180\" width=\"345\" height=\"180\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 80 and d from 0 to 4; one square across is 10 min and one square up is 1 km; a graph is drawn in straight sections through (0, 0), (30, 3), (50, 3), (80, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 80 and d from 0 to 4; one square across is 10 min and one square up is 1 km; a graph is drawn in straight sections through (0, 0), (30, 3), (50, 3), (80, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"146\" x2=\"270\" y2=\"146\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,146 267,141 267,151\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"156\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"166\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (min)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (km)</text>\n<text class=\"xt\" x=\"62\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"90\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"118\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"146\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"xt\" x=\"174\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"xt\" x=\"202\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"xt\" x=\"230\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"xt\" x=\"258\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"origin\" x=\"29\" y=\"161\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,146 118,62 174,62 258,146\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"146\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"146\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{9}{2}\\) km/h",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{2}\\) km/h. It uses the whole trip, out and back, \\(6 × 60 ÷ 80\\); the question asks about the way back only.",
        "misconceptionId": "G9-WRONGQ:w7-A"
      },
      {
        "text": "\\(\\frac{3}{2}\\) km/h",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{2}\\) km/h. It works out \\(3 × \\frac{1}{2} = \\frac{3}{2}\\); speed is distance ÷ time.",
        "misconceptionId": "G9-RATE:w7-B"
      },
      {
        "text": "\\(6\\) km/h",
        "correct": true,
        "feedback": "Correct. Way back: \\(3\\) km in \\(30\\) minutes = \\(\\frac{1}{2}\\) hour. Speed = \\(3 × 60 ÷ 30 = 6\\) km/h."
      },
      {
        "text": "\\(10\\) km/h",
        "correct": false,
        "feedback": "Chose \\(10\\) km/h. It writes \\(30\\) minutes as \\(0.3\\) hours, as if an hour had \\(100\\) minutes: \\(3 ÷ 0.3 = 10\\); \\(30\\) minutes is \\(\\frac{1}{2}\\) hour.",
        "misconceptionId": "G9-TIME:w7-D"
      }
    ],
    "retryHint": "Speed = distance ÷ time; change the minutes to hours first (× \\(60\\) ÷ minutes).",
    "backward": "Time in hours and minutes, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w7-A",
        "description": "Chose \\(\\frac{9}{2}\\) km/h",
        "rootCause": "Wrong Value Reported — It uses the whole trip, out and back, \\(6 × 60 ÷ 80\\); the question asks about the way back only.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-RATE:w7-B",
        "description": "Chose \\(\\frac{3}{2}\\) km/h",
        "rootCause": "Rate Misread (Speed, Density, Average) — It works out \\(3 × \\frac{1}{2} = \\frac{3}{2}\\); speed is distance ÷ time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-TIME:w7-D",
        "description": "Chose \\(10\\) km/h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It writes \\(30\\) minutes as \\(0.3\\) hours, as if an hour had \\(100\\) minutes: \\(3 ÷ 0.3 = 10\\); \\(30\\) minutes is \\(\\frac{1}{2}\\) hour.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "A robot speeds up along a track. The curve shows the distance \\(d\\) m it has gone after t seconds; the tangent at \\(t = 3\\) passes through A(\\(3\\), \\(9\\)) and B(\\(4\\), \\(15\\)). What is its speed at \\(t = 3\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 208 544\" width=\"208\" height=\"544\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 5 and d from 0 to 17; point A at (3, 9); point B at (4, 15); the curve d = t² is drawn for t from 0 to 4; a straight line touching the curve at t = 3 passes through (3, 9) and (4, 15).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 5 and d from 0 to 17; point A at (3, 9); point B at (4, 15); the curve d = t² is drawn for t from 0 to 4; a straight line touching the curve at t = 3 passes through (3, 9) and (4, 15).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"174\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"174\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"174\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"174\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"174\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"174\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"174\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"174\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"174\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"174\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"510\" x2=\"186\" y2=\"510\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,510 183,505 183,515\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"520\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"530\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d</text>\n<text class=\"xt\" x=\"62\" y=\"525\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"525\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"525\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"525\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"525\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">17</text>\n<text class=\"origin\" x=\"29\" y=\"525\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,510.00 34.70,509.98 35.40,509.93 36.10,509.84 36.80,509.72 37.50,509.56 38.20,509.37 38.90,509.14 39.60,508.88 40.30,508.58 41.00,508.25 41.70,507.88 42.40,507.48 43.10,507.04 43.80,506.57 44.50,506.06 45.20,505.52 45.90,504.94 46.60,504.33 47.30,503.68 48.00,503.00 48.70,502.28 49.40,501.53 50.10,500.74 50.80,499.92 51.50,499.06 52.20,498.17 52.90,497.24 53.60,496.28 54.30,495.28 55.00,494.25 55.70,493.18 56.40,492.08 57.10,490.94 57.80,489.77 58.50,488.56 59.20,487.32 59.90,486.04 60.60,484.73 61.30,483.38 62.00,482.00 62.70,480.58 63.40,479.13 64.10,477.64 64.80,476.12 65.50,474.56 66.20,472.97 66.90,471.34 67.60,469.68 68.30,467.98 69.00,466.25 69.70,464.48 70.40,462.68 71.10,460.84 71.80,458.97 72.50,457.06 73.20,455.12 73.90,453.14 74.60,451.13 75.30,449.08 76.00,447.00 76.70,444.88 77.40,442.73 78.10,440.54 78.80,438.32 79.50,436.06 80.20,433.77 80.90,431.44 81.60,429.08 82.30,426.68 83.00,424.25 83.70,421.78 84.40,419.28 85.10,416.74 85.80,414.17 86.50,411.56 87.20,408.92 87.90,406.24 88.60,403.53 89.30,400.78 90.00,398.00 90.70,395.18 91.40,392.33 92.10,389.44 92.80,386.52 93.50,383.56 94.20,380.57 94.90,377.54 95.60,374.48 96.30,371.38 97.00,368.25 97.70,365.08 98.40,361.88 99.10,358.64 99.80,355.37 100.50,352.06 101.20,348.72 101.90,345.34 102.60,341.93 103.30,338.48 104.00,335.00 104.70,331.48 105.40,327.93 106.10,324.34 106.80,320.72 107.50,317.06 108.20,313.37 108.90,309.64 109.60,305.88 110.30,302.08 111.00,298.25 111.70,294.38 112.40,290.48 113.10,286.54 113.80,282.57 114.50,278.56 115.20,274.52 115.90,270.44 116.60,266.33 117.30,262.18 118.00,258.00 118.70,253.78 119.40,249.53 120.10,245.24 120.80,240.92 121.50,236.56 122.20,232.17 122.90,227.74 123.60,223.28 124.30,218.78 125.00,214.25 125.70,209.68 126.40,205.08 127.10,200.44 127.80,195.77 128.50,191.06 129.20,186.32 129.90,181.54 130.60,176.73 131.30,171.88 132.00,167.00 132.70,162.08 133.40,157.13 134.10,152.14 134.80,147.12 135.50,142.06 136.20,136.97 136.90,131.84 137.60,126.68 138.30,121.48 139.00,116.25 139.70,110.98 140.40,105.68 141.10,100.34 141.80,94.97 142.50,89.56 143.20,84.12 143.90,78.64 144.60,73.13 145.30,67.58 146.00,62.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"76\" y1=\"510\" x2=\"155.33\" y2=\"34\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"118\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"276\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"146\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"108\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\) m/s",
        "correct": true,
        "feedback": "Correct. Tangent from A to B: rise \\(15 − 9 = 6\\), run \\(1\\). Rate = \\(6 ÷ 1 = 6\\) m/s."
      },
      {
        "text": "\\(3\\) m/s",
        "correct": false,
        "feedback": "Chose \\(3\\) m/s. It divides \\(9\\) by \\(3\\), the average rate from the start; the rate at \\(t = 3\\) is the gradient of the tangent.",
        "misconceptionId": "G9-RATE:w8-B"
      },
      {
        "text": "\\(\\frac{15}{4}\\) m/s",
        "correct": false,
        "feedback": "Chose \\(\\frac{15}{4}\\) m/s. It divides \\(15\\) by \\(4\\), the coordinates of B, as if the tangent went through (\\(0\\), \\(0\\)); use the rise and run from A to B.",
        "misconceptionId": "G9-WRONGOP:w8-C"
      },
      {
        "text": "\\(9\\) m/s",
        "correct": false,
        "feedback": "Chose \\(9\\) m/s. That is the value on the curve at \\(t = 3\\), an amount, not a rate.",
        "misconceptionId": "G9-RATE:w8-D"
      }
    ],
    "retryHint": "The rate at that moment is the gradient of the tangent: rise ÷ run.",
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:w8-B",
        "description": "Chose \\(3\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides \\(9\\) by \\(3\\), the average rate from the start; the rate at \\(t = 3\\) is the gradient of the tangent.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-WRONGOP:w8-C",
        "description": "Chose \\(\\frac{15}{4}\\) m/s",
        "rootCause": "Wrong Operation Substituted — It divides \\(15\\) by \\(4\\), the coordinates of B, as if the tangent went through (\\(0\\), \\(0\\)); use the rise and run from A to B.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-RATE:w8-D",
        "description": "Chose \\(9\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the value on the curve at \\(t = 3\\), an amount, not a rate.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "From rest, a tractor reaches \\(18\\) km/h in \\(6\\) s, speeding up steadily. What is its acceleration in m/s²?",
    "options": [
      {
        "text": "\\(\\frac{6}{5}\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{5}\\) m/s². It divides the time by the speed, \\(6 ÷ 5\\); acceleration = speed ÷ time.",
        "misconceptionId": "G9-RATE:d1-A"
      },
      {
        "text": "\\(3\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(3\\) m/s². It divides \\(18\\) km/h by \\(6\\) s without changing units; \\(18\\) km/h ÷ \\(3.6 = 5\\) m/s.",
        "misconceptionId": "G9-RATE:d1-B"
      },
      {
        "text": "\\(\\frac{5}{6}\\) m/s²",
        "correct": true,
        "feedback": "Correct. \\(18\\) km/h ÷ \\(3.6 = 5\\) m/s. Acceleration = \\(5 ÷ 6 = \\frac{5}{6}\\) m/s²."
      },
      {
        "text": "\\(5\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(5\\) m/s². That is the speed in m/s, \\(18 ÷ 3.6\\); now divide by the \\(6\\) s.",
        "misconceptionId": "G9-RATE:d1-D"
      }
    ],
    "backward": "Speed = distance ÷ time and changing units, from Chapter 5 (Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d1-A",
        "description": "Chose \\(\\frac{6}{5}\\) m/s²",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides the time by the speed, \\(6 ÷ 5\\); acceleration = speed ÷ time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d1-B",
        "description": "Chose \\(3\\) m/s²",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides \\(18\\) km/h by \\(6\\) s without changing units; \\(18\\) km/h ÷ \\(3.6 = 5\\) m/s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d1-D",
        "description": "Chose \\(5\\) m/s²",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the speed in m/s, \\(18 ÷ 3.6\\); now divide by the \\(6\\) s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "A lift speeds up steadily from rest to \\(6\\) m/s in \\(7\\) s, travels at \\(6\\) m/s, then slows steadily to rest in \\(7\\) s. Altogether it travels \\(150\\) m. For how long does it travel at \\(6\\) m/s?",
    "options": [
      {
        "text": "\\(18\\) s",
        "correct": true,
        "feedback": "Correct. Sloping sections: ½ × \\(7 × 6\\) + ½ × \\(7 × 6 = 42\\) m. Steady part: \\(150 − 42 = 108\\) m, so time = \\(108 ÷ 6 = 18\\) s."
      },
      {
        "text": "\\(32\\) s",
        "correct": false,
        "feedback": "Chose \\(32\\) s. That is the whole time, \\(7 + 18 + 7\\); the question asks only for the steady part.",
        "misconceptionId": "G9-WRONGQ:d2-B"
      },
      {
        "text": "\\(25\\) s",
        "correct": false,
        "feedback": "Chose \\(25\\) s. It divides all \\(150\\) m by \\(6\\); the sloping sections cover \\(42\\) m of it.",
        "misconceptionId": "G9-WRONGOP:d2-C"
      },
      {
        "text": "\\(11\\) s",
        "correct": false,
        "feedback": "Chose \\(11\\) s. It takes the sloping sections as \\(6 × 7\\) and \\(6 × 7\\); they are triangles, so halve each.",
        "misconceptionId": "G9-AREA:d2-D"
      }
    ],
    "backward": "The area of rectangles, triangles and trapezia, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d2-B",
        "description": "Chose \\(32\\) s",
        "rootCause": "Wrong Value Reported — That is the whole time, \\(7 + 18 + 7\\); the question asks only for the steady part.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGOP:d2-C",
        "description": "Chose \\(25\\) s",
        "rootCause": "Wrong Operation Substituted — It divides all \\(150\\) m by \\(6\\); the sloping sections cover \\(42\\) m of it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-AREA:d2-D",
        "description": "Chose \\(11\\) s",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — It takes the sloping sections as \\(6 × 7\\) and \\(6 × 7\\); they are triangles, so halve each.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "At what point on \\(y = 4x^{2} − 12x − 4\\) is the gradient \\(16\\)? Give its \\(x\\)-coordinate.",
    "options": [
      {
        "text": "\\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\). That is the \\(y\\)-value of the point; the question asks for \\(x\\).",
        "misconceptionId": "G9-WRONGQ:d3-A"
      },
      {
        "text": "\\(x = \\frac{7}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = 8x − 12 = 16\\), so \\(8x = 16 − (−12) = 28\\) and \\(x = \\frac{7}{2}\\)."
      },
      {
        "text": "\\(x = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2\\). It divides \\(16\\) by \\(8\\) and forgets the number term \\(−12\\) in the derivative.",
        "misconceptionId": "G9-INCOMPLETE:d3-C"
      },
      {
        "text": "\\(x = \\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = \\frac{1}{2}\\). It moves the number term to the other side without changing its sign; solve \\(8x − 12 = 16\\) carefully.",
        "misconceptionId": "G9-REARRANGE:d3-D"
      }
    ],
    "backward": "Solving linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d3-A",
        "description": "Chose \\(x = 3\\)",
        "rootCause": "Wrong Value Reported — That is the \\(y\\)-value of the point; the question asks for \\(x\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d3-C",
        "description": "Chose \\(x = 2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(16\\) by \\(8\\) and forgets the number term \\(−12\\) in the derivative.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-REARRANGE:d3-D",
        "description": "Chose \\(x = \\frac{1}{2}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It moves the number term to the other side without changing its sign; solve \\(8x − 12 = 16\\) carefully.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "The drone's distance \\(d = t^{2}\\) (m, t in s) is drawn with the chord from A \\((t = 1)\\) to B \\((t = 4)\\). When is the tangent parallel to AB, so that the speed equals the average speed between A and B?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 208 544\" width=\"208\" height=\"544\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 5 and d from 0 to 17; point A at (1, 1); point B at (4, 16); segment AB is drawn; the curve d = t² is drawn for t from 0 to 4.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 5 and d from 0 to 17; point A at (1, 1); point B at (4, 16); segment AB is drawn; the curve d = t² is drawn for t from 0 to 4.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"174\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"174\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"174\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"174\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"174\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"174\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"174\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"174\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"174\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"174\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"510\" x2=\"186\" y2=\"510\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,510 183,505 183,515\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"520\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"530\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d</text>\n<text class=\"xt\" x=\"62\" y=\"525\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"525\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"525\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"525\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"525\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">17</text>\n<text class=\"origin\" x=\"29\" y=\"525\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,510.00 34.70,509.98 35.40,509.93 36.10,509.84 36.80,509.72 37.50,509.56 38.20,509.37 38.90,509.14 39.60,508.88 40.30,508.58 41.00,508.25 41.70,507.88 42.40,507.48 43.10,507.04 43.80,506.57 44.50,506.06 45.20,505.52 45.90,504.94 46.60,504.33 47.30,503.68 48.00,503.00 48.70,502.28 49.40,501.53 50.10,500.74 50.80,499.92 51.50,499.06 52.20,498.17 52.90,497.24 53.60,496.28 54.30,495.28 55.00,494.25 55.70,493.18 56.40,492.08 57.10,490.94 57.80,489.77 58.50,488.56 59.20,487.32 59.90,486.04 60.60,484.73 61.30,483.38 62.00,482.00 62.70,480.58 63.40,479.13 64.10,477.64 64.80,476.12 65.50,474.56 66.20,472.97 66.90,471.34 67.60,469.68 68.30,467.98 69.00,466.25 69.70,464.48 70.40,462.68 71.10,460.84 71.80,458.97 72.50,457.06 73.20,455.12 73.90,453.14 74.60,451.13 75.30,449.08 76.00,447.00 76.70,444.88 77.40,442.73 78.10,440.54 78.80,438.32 79.50,436.06 80.20,433.77 80.90,431.44 81.60,429.08 82.30,426.68 83.00,424.25 83.70,421.78 84.40,419.28 85.10,416.74 85.80,414.17 86.50,411.56 87.20,408.92 87.90,406.24 88.60,403.53 89.30,400.78 90.00,398.00 90.70,395.18 91.40,392.33 92.10,389.44 92.80,386.52 93.50,383.56 94.20,380.57 94.90,377.54 95.60,374.48 96.30,371.38 97.00,368.25 97.70,365.08 98.40,361.88 99.10,358.64 99.80,355.37 100.50,352.06 101.20,348.72 101.90,345.34 102.60,341.93 103.30,338.48 104.00,335.00 104.70,331.48 105.40,327.93 106.10,324.34 106.80,320.72 107.50,317.06 108.20,313.37 108.90,309.64 109.60,305.88 110.30,302.08 111.00,298.25 111.70,294.38 112.40,290.48 113.10,286.54 113.80,282.57 114.50,278.56 115.20,274.52 115.90,270.44 116.60,266.33 117.30,262.18 118.00,258.00 118.70,253.78 119.40,249.53 120.10,245.24 120.80,240.92 121.50,236.56 122.20,232.17 122.90,227.74 123.60,223.28 124.30,218.78 125.00,214.25 125.70,209.68 126.40,205.08 127.10,200.44 127.80,195.77 128.50,191.06 129.20,186.32 129.90,181.54 130.60,176.73 131.30,171.88 132.00,167.00 132.70,162.08 133.40,157.13 134.10,152.14 134.80,147.12 135.50,142.06 136.20,136.97 136.90,131.84 137.60,126.68 138.30,121.48 139.00,116.25 139.70,110.98 140.40,105.68 141.10,100.34 141.80,94.97 142.50,89.56 143.20,84.12 143.90,78.64 144.60,73.13 145.30,67.58 146.00,62.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"482\" x2=\"146\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"62\" cy=\"482\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"55\" y=\"474\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"146\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"54\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(t = 0\\)",
        "correct": false,
        "feedback": "Chose \\(t = 0\\). That is where the gradient is \\(0\\) (the turning point); here the gradient must be \\(5\\).",
        "misconceptionId": "G9-GRADIENT:d4-A"
      },
      {
        "text": "\\(t = \\frac{17}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(t = \\frac{17}{2}\\). That is the distance halfway between A and B; the question asks for t.",
        "misconceptionId": "G9-WRONGQ:d4-B"
      },
      {
        "text": "\\(t = \\frac{5}{2}\\)",
        "correct": true,
        "feedback": "Correct. Gradient of AB = \\((16 − 1) ÷ (4 − 1) = 5\\). The gradient of the curve is \\(2t = 5\\), so \\(t = \\frac{5}{2}\\)."
      },
      {
        "text": "\\(t = 4\\)",
        "correct": false,
        "feedback": "Chose \\(t = 4\\). That is the t-value at B, an end of the chord.",
        "misconceptionId": "G9-GRADIENT:d4-D"
      }
    ],
    "backward": "Solving linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRADIENT:d4-A",
        "description": "Chose \\(t = 0\\)",
        "rootCause": "Gradient of a Graph Misread — That is where the gradient is \\(0\\) (the turning point); here the gradient must be \\(5\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-WRONGQ:d4-B",
        "description": "Chose \\(t = \\frac{17}{2}\\)",
        "rootCause": "Wrong Value Reported — That is the distance halfway between A and B; the question asks for t.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-GRADIENT:d4-D",
        "description": "Chose \\(t = 4\\)",
        "rootCause": "Gradient of a Graph Misread — That is the t-value at B, an end of the chord.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "A ferry sails \\(9\\) km out at \\(18\\) km/h, waits there, and returns along the same route in \\(36\\) minutes. Its average speed for the whole trip, waiting included, is \\(12\\) km/h. How many minutes does the ferry wait?",
    "options": [
      {
        "text": "\\(54\\) minutes",
        "correct": false,
        "feedback": "Chose \\(54\\) minutes. It takes away only the return time, \\(90 − 36 = 54\\), and forgets the way out; the way out takes \\(9 × 60 ÷ 18 = 30\\) minutes as well.",
        "misconceptionId": "G9-TIME:d5-A"
      },
      {
        "text": "\\(24\\) minutes",
        "correct": true,
        "feedback": "Correct. The way out takes \\(9 × 60 ÷ 18 = 30\\) minutes. Total distance \\(9 + 9 = 18\\) km, so the whole trip takes \\(18 × 60 ÷ 12 = 90\\) minutes. The wait is \\(90 − 30 − 36 = 24\\) minutes."
      },
      {
        "text": "\\(90\\) minutes",
        "correct": false,
        "feedback": "Chose \\(90\\) minutes. That is the time for the whole trip, \\(18 × 60 ÷ 12 = 90\\); take away the two sailing times, \\(30\\) and \\(36\\) minutes, to leave the wait.",
        "misconceptionId": "G9-WRONGQ:d5-C"
      },
      {
        "text": "\\(84\\) minutes",
        "correct": false,
        "feedback": "Chose \\(84\\) minutes. It writes the total time \\(\\frac{3}{2}\\) hours as \\(150\\) minutes, as if an hour had \\(100\\) minutes: \\(150 − 30 − 36 = 84\\); \\(\\frac{3}{2}\\) hours is \\(90\\) minutes.",
        "misconceptionId": "G9-RATE:d5-D"
      }
    ],
    "backward": "Speed = distance ÷ time and changing units, from Chapter 5 (Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:d5-A",
        "description": "Chose \\(54\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It takes away only the return time, \\(90 − 36 = 54\\), and forgets the way out; the way out takes \\(9 × 60 ÷ 18 = 30\\) minutes as well.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-WRONGQ:d5-C",
        "description": "Chose \\(90\\) minutes",
        "rootCause": "Wrong Value Reported — That is the time for the whole trip, \\(18 × 60 ÷ 12 = 90\\); take away the two sailing times, \\(30\\) and \\(36\\) minutes, to leave the wait.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-RATE:d5-D",
        "description": "Chose \\(84\\) minutes",
        "rootCause": "Rate Misread (Speed, Density, Average) — It writes the total time \\(\\frac{3}{2}\\) hours as \\(150\\) minutes, as if an hour had \\(100\\) minutes: \\(150 − 30 − 36 = 84\\); \\(\\frac{3}{2}\\) hours is \\(90\\) minutes.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "Where does \\(y = x^{3} − 6x^{2} + 9x\\) have gradient zero? Give both \\(x\\)-values.",
    "options": [
      {
        "text": "\\(x = −3\\) and \\(x = −1\\)",
        "correct": false,
        "feedback": "Chose \\(x = −3\\) and \\(x = −1\\). The signs are swapped: \\(3x^{2} − 12x + 9 = 3(x − 1)(x − 3)\\), which is \\(0\\) at \\(x = 1\\) and \\(x = 3\\).",
        "misconceptionId": "G9-SIGN:d6-A"
      },
      {
        "text": "\\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\). That is only one solution; the quadratic \\(3x^{2} − 12x + 9 = 0\\) has two.",
        "misconceptionId": "G9-QUADRATIC:d6-B"
      },
      {
        "text": "\\(x = 1\\) and \\(x = 3\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = 3x^{2} − 12x + 9 = 3(x − 1)(x − 3) = 0\\), so \\(x = 1\\) and \\(x = 3\\)."
      },
      {
        "text": "\\(x = 0\\) and \\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 0\\) and \\(x = 3\\). Those are where \\(y = 0\\); the stationary points are where \\(\\frac{dy}{dx} = 3x^{2} − 12x + 9 = 0\\).",
        "misconceptionId": "G9-SIMULT:d6-D"
      }
    ],
    "backward": "Solving quadratic equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d6-A",
        "description": "Chose \\(x = −3\\) and \\(x = −1\\)",
        "rootCause": "Sign Error (Negative Numbers) — The signs are swapped: \\(3x^{2} − 12x + 9 = 3(x − 1)(x − 3)\\), which is \\(0\\) at \\(x = 1\\) and \\(x = 3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-QUADRATIC:d6-B",
        "description": "Chose \\(x = 3\\)",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — That is only one solution; the quadratic \\(3x^{2} − 12x + 9 = 0\\) has two.",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      },
      {
        "misconceptionId": "G9-SIMULT:d6-D",
        "description": "Chose \\(x = 0\\) and \\(x = 3\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Those are where \\(y = 0\\); the stationary points are where \\(\\frac{dy}{dx} = 3x^{2} − 12x + 9 = 0\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "The drawn tangent touches \\(y = \\frac{x^{2}}{2} + x + \\frac{1}{2}\\) at A(\\(3\\), \\(8\\)) and passes through B(\\(4\\), \\(12\\)). A second tangent to the same curve, not drawn, touches it beyond the right-hand edge of the grid, at the point where the gradient of the curve is double the gradient of the drawn tangent. In the equation \\(y\\) = mx + c of this second tangent, what is c?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 264 488\" width=\"264\" height=\"488\" role=\"img\" aria-label=\"A coordinate grid with x from −1 to 6 and y from −1 to 14; point A at (3, 8); point B at (4, 12); the curve y = x²/2 + x + 1/2 is drawn for x from −1 to 4; a straight line touching the curve at x = 3 passes through (3, 8) and (4, 12).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −1 to 6 and y from −1 to 14; point A at (3, 8); point B at (4, 12); the curve y = x²/2 + x + 1/2 is drawn for x from −1 to 4; a straight line touching the curve at x = 3 passes through (3, 8) and (4, 12).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"230\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"230\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"230\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"230\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"230\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"230\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"230\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"230\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"230\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"230\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"230\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"426\" x2=\"242\" y2=\"426\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"248,426 239,421 239,431\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"464\" x2=\"62\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,16 57,25 67,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"246\" y=\"446\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"72\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"230\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"57\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"57\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"57\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"57\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"57\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13</text>\n<text class=\"yt\" x=\"57\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"origin\" x=\"57\" y=\"441\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,426.00 34.70,425.99 35.40,425.96 36.10,425.92 36.80,425.86 37.50,425.78 38.20,425.69 38.90,425.57 39.60,425.44 40.30,425.29 41.00,425.12 41.70,424.94 42.40,424.74 43.10,424.52 43.80,424.28 44.50,424.03 45.20,423.76 45.90,423.47 46.60,423.17 47.30,422.84 48.00,422.50 48.70,422.14 49.40,421.76 50.10,421.37 50.80,420.96 51.50,420.53 52.20,420.08 52.90,419.62 53.60,419.14 54.30,418.64 55.00,418.12 55.70,417.59 56.40,417.04 57.10,416.47 57.80,415.88 58.50,415.28 59.20,414.66 59.90,414.02 60.60,413.36 61.30,412.69 62.00,412.00 62.70,411.29 63.40,410.56 64.10,409.82 64.80,409.06 65.50,408.28 66.20,407.48 66.90,406.67 67.60,405.84 68.30,404.99 69.00,404.12 69.70,403.24 70.40,402.34 71.10,401.42 71.80,400.48 72.50,399.53 73.20,398.56 73.90,397.57 74.60,396.56 75.30,395.54 76.00,394.50 76.70,393.44 77.40,392.36 78.10,391.27 78.80,390.16 79.50,389.03 80.20,387.88 80.90,386.72 81.60,385.54 82.30,384.34 83.00,383.12 83.70,381.89 84.40,380.64 85.10,379.37 85.80,378.08 86.50,376.78 87.20,375.46 87.90,374.12 88.60,372.76 89.30,371.39 90.00,370.00 90.70,368.59 91.40,367.16 92.10,365.72 92.80,364.26 93.50,362.78 94.20,361.29 94.90,359.77 95.60,358.24 96.30,356.69 97.00,355.12 97.70,353.54 98.40,351.94 99.10,350.32 99.80,348.68 100.50,347.03 101.20,345.36 101.90,343.67 102.60,341.96 103.30,340.24 104.00,338.50 104.70,336.74 105.40,334.96 106.10,333.17 106.80,331.36 107.50,329.53 108.20,327.68 108.90,325.82 109.60,323.94 110.30,322.04 111.00,320.12 111.70,318.19 112.40,316.24 113.10,314.27 113.80,312.28 114.50,310.28 115.20,308.26 115.90,306.22 116.60,304.16 117.30,302.09 118.00,300.00 118.70,297.89 119.40,295.76 120.10,293.62 120.80,291.46 121.50,289.28 122.20,287.08 122.90,284.87 123.60,282.64 124.30,280.39 125.00,278.12 125.70,275.84 126.40,273.54 127.10,271.22 127.80,268.88 128.50,266.53 129.20,264.16 129.90,261.77 130.60,259.36 131.30,256.94 132.00,254.50 132.70,252.04 133.40,249.56 134.10,247.07 134.80,244.56 135.50,242.03 136.20,239.48 136.90,236.92 137.60,234.34 138.30,231.74 139.00,229.12 139.70,226.49 140.40,223.84 141.10,221.17 141.80,218.48 142.50,215.78 143.20,213.06 143.90,210.32 144.60,207.56 145.30,204.79 146.00,202.00 146.70,199.19 147.40,196.37 148.10,193.52 148.80,190.66 149.50,187.78 150.20,184.88 150.90,181.97 151.60,179.04 152.30,176.09 153.00,173.12 153.70,170.14 154.40,167.14 155.10,164.12 155.80,161.08 156.50,158.03 157.20,154.96 157.90,151.87 158.60,148.76 159.30,145.64 160.00,142.50 160.70,139.34 161.40,136.16 162.10,132.97 162.80,129.76 163.50,126.53 164.20,123.28 164.90,120.02 165.60,116.74 166.30,113.44 167.00,110.12 167.70,106.79 168.40,103.44 169.10,100.07 169.80,96.68 170.50,93.28 171.20,89.86 171.90,86.42 172.60,82.96 173.30,79.49 174.00,76.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"83\" y1=\"454\" x2=\"188\" y2=\"34\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"146\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"220\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"174\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"108\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(c = 32\\)",
        "correct": false,
        "feedback": "Chose \\(c = 32\\). That is the \\(y\\)-value of the curve where the second tangent touches it, at \\(x = 7\\): \\(\\frac{49}{2} + 7 + \\frac{1}{2} = 32\\); c is where that tangent meets the \\(y\\)-axis, at \\(x = 0\\), so \\(c = 32 − 8 × 7 = −24\\).",
        "misconceptionId": "G9-GRADIENT:d7-A"
      },
      {
        "text": "\\(c = −16\\)",
        "correct": false,
        "feedback": "Chose \\(c = −16\\). It keeps A(\\(3\\), \\(8\\)) as the touching point instead of finding where the gradient of the curve is \\(8\\): \\(8 − 8 × 3 = −16\\); the second tangent touches the curve further along, where \\(x + 1 = 8\\).",
        "misconceptionId": "G9-WRONGOP:d7-B"
      },
      {
        "text": "\\(c = −\\frac{47}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(c = −\\frac{47}{2}\\). It reads the gradient \\(8\\) as the \\(x\\)-value, dropping the \\(1\\) in \\(\\frac{dy}{dx} = x + 1\\): \\(\\frac{81}{2} − 8 × 8 = −\\frac{47}{2}\\); solve \\(x + 1 = 8\\) to get \\(x = 7\\).",
        "misconceptionId": "G9-GRADIENT:d7-C"
      },
      {
        "text": "\\(c = −24\\)",
        "correct": true,
        "feedback": "Correct. The drawn tangent has gradient \\(m = (12 − 8) ÷ (4 − 3) = 4\\), so the second tangent has gradient \\(8\\). For this curve \\(\\frac{dy}{dx} = x + 1\\), and \\(x + 1 = 8\\) gives \\(x = 7\\), where \\(y = 32\\). So \\(c = 32 − 8 × 7 = −24\\)."
      }
    ],
    "backward": "The equation \\(y\\) = mx + c of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRADIENT:d7-A",
        "description": "Chose \\(c = 32\\)",
        "rootCause": "Gradient of a Graph Misread — That is the \\(y\\)-value of the curve where the second tangent touches it, at \\(x = 7\\): \\(\\frac{49}{2} + 7 + \\frac{1}{2} = 32\\); c is where that tangent meets the \\(y\\)-axis, at \\(x = 0\\), so \\(c = 32 − 8 × 7 = −24\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-WRONGOP:d7-B",
        "description": "Chose \\(c = −16\\)",
        "rootCause": "Wrong Operation Substituted — It keeps A(\\(3\\), \\(8\\)) as the touching point instead of finding where the gradient of the curve is \\(8\\): \\(8 − 8 × 3 = −16\\); the second tangent touches the curve further along, where \\(x + 1 = 8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-GRADIENT:d7-C",
        "description": "Chose \\(c = −\\frac{47}{2}\\)",
        "rootCause": "Gradient of a Graph Misread — It reads the gradient \\(8\\) as the \\(x\\)-value, dropping the \\(1\\) in \\(\\frac{dy}{dx} = x + 1\\): \\(\\frac{81}{2} − 8 × 8 = −\\frac{47}{2}\\); solve \\(x + 1 = 8\\) to get \\(x = 7\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "The height of a firework t seconds after launch is \\(h = 30t − 5t^{2}\\) m. Find the greatest height it reaches.",
    "options": [
      {
        "text": "\\(45\\) m",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dh}{dt} = 30 − 10t = 0\\) gives \\(t = 3\\). \\(h = 30 × 3 − 5 × 3^{2} = 45\\) m."
      },
      {
        "text": "\\(75\\) m",
        "correct": false,
        "feedback": "Chose \\(75\\) m. It forgets to square t: \\(30 × 3 − 5 × 3 = 75\\); in the formula t is squared.",
        "misconceptionId": "G9-INCOMPLETE:d8-B"
      },
      {
        "text": "\\(30\\) m",
        "correct": false,
        "feedback": "Chose \\(30\\) m. That is the gradient at the start, \\(30\\); the greatest value is where the gradient is \\(0\\).",
        "misconceptionId": "G9-COMPARE:d8-C"
      },
      {
        "text": "\\(6\\) m",
        "correct": false,
        "feedback": "Chose \\(6\\) m. That is the time it takes to come back down, when \\(h = 0\\) again; the top is halfway, at \\(t = 3\\).",
        "misconceptionId": "G9-FRACTION:d8-D"
      }
    ],
    "backward": "Substituting into a function, from Chapter 7 (Ch7).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d8-B",
        "description": "Chose \\(75\\) m",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It forgets to square t: \\(30 × 3 − 5 × 3 = 75\\); in the formula t is squared.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-COMPARE:d8-C",
        "description": "Chose \\(30\\) m",
        "rootCause": "Values Not Actually Compared — That is the gradient at the start, \\(30\\); the greatest value is where the gradient is \\(0\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-FRACTION:d8-D",
        "description": "Chose \\(6\\) m",
        "rootCause": "Fraction Rule Misapplied (Denominators) — That is the time it takes to come back down, when \\(h = 0\\) again; the top is halfway, at \\(t = 3\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "The graph shows a jogger running out from home and stopping (t in minutes, \\(d\\) in km). To be home at \\(t = 90\\), at what speed in km/h must the jogger run back?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 373 152\" width=\"373\" height=\"152\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 90 and d from 0 to 15; one square across is 10 min and one square up is 5 km; a graph is drawn in straight sections through (0, 0), (50, 5), (60, 5).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 90 and d from 0 to 15; one square across is 10 min and one square up is 5 km; a graph is drawn in straight sections through (0, 0), (50, 5), (60, 5).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"118\" x2=\"298\" y2=\"118\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,118 295,113 295,123\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"128\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"138\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (min)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (km)</text>\n<text class=\"xt\" x=\"62\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"90\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"118\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"146\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"xt\" x=\"174\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"xt\" x=\"202\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"xt\" x=\"230\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"xt\" x=\"258\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"xt\" x=\"286\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">90</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"origin\" x=\"29\" y=\"133\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,118 174,90 202,90\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"118\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"90\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"90\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(10\\) km/h",
        "correct": true,
        "feedback": "Correct. The stop ends at \\(50 + 10 = 60\\) minutes, leaving \\(90 − 60 = 30\\) minutes = \\(\\frac{1}{2}\\) hour. Speed = \\(5 × 60 ÷ 30 = 10\\) km/h."
      },
      {
        "text": "\\(6\\) km/h",
        "correct": false,
        "feedback": "Chose \\(6\\) km/h. That is the speed on the way out, \\(5 × 60 ÷ 50\\); the way back has its own time.",
        "misconceptionId": "G9-RATE:d9-B"
      },
      {
        "text": "\\(\\frac{10}{3}\\) km/h",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{3}\\) km/h. It divides \\(5\\) km by the whole \\(90\\) minutes; only \\(90 − 60 = 30\\) minutes are left for the way back.",
        "misconceptionId": "G9-TIME:d9-C"
      },
      {
        "text": "\\(\\frac{15}{2}\\) km/h",
        "correct": false,
        "feedback": "Chose \\(\\frac{15}{2}\\) km/h. It forgets the stop: \\(90 − 50 = 40\\) minutes, but the stop uses \\(10\\) of them.",
        "misconceptionId": "G9-TIME:d9-D"
      }
    ],
    "backward": "Speed = distance ÷ time and changing units, from Chapter 5 (Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d9-B",
        "description": "Chose \\(6\\) km/h",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the speed on the way out, \\(5 × 60 ÷ 50\\); the way back has its own time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-TIME:d9-C",
        "description": "Chose \\(\\frac{10}{3}\\) km/h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It divides \\(5\\) km by the whole \\(90\\) minutes; only \\(90 − 60 = 30\\) minutes are left for the way back.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:d9-D",
        "description": "Chose \\(\\frac{15}{2}\\) km/h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It forgets the stop: \\(90 − 50 = 40\\) minutes, but the stop uses \\(10\\) of them.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "A curve has equation \\(y = \\frac{2}{x}\\). Which is its gradient function \\(\\frac{dy}{dx}\\)?",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = 2\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 2\\). It differentiates the bottom of the fraction; write \\(\\frac{2}{x}\\) as a power of \\(x\\) first.",
        "misconceptionId": "G9-INDEX:d10-A"
      },
      {
        "text": "\\(\\frac{dy}{dx} = −\\frac{4}{x^{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = −\\frac{4}{x^{2}}\\). It multiplies by the new power \\(−2\\) instead of the old power \\(−1\\); multiply by \\(−1\\) and then lower the power.",
        "misconceptionId": "G9-INDEX:d10-B"
      },
      {
        "text": "\\(\\frac{dy}{dx} = \\frac{2}{x^{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = \\frac{2}{x^{2}}\\). It loses the minus sign: the power \\(−1\\) is negative, so \\(−1 × 2 = −2\\).",
        "misconceptionId": "G9-INDEX:d10-C"
      },
      {
        "text": "\\(\\frac{dy}{dx} = −\\frac{2}{x^{2}}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{2}{x} = 2x\\) to the power \\((−1)\\); multiply by \\(−1\\) and lower the power to \\(−2\\). \\(\\frac{dy}{dx} = −\\frac{2}{x^{2}}\\)."
      }
    ],
    "backward": "Indices, including negative indices, from Chapter 1 (Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d10-A",
        "description": "Chose \\(\\frac{dy}{dx} = 2\\)",
        "rootCause": "Exponent Rule Confused — It differentiates the bottom of the fraction; write \\(\\frac{2}{x}\\) as a power of \\(x\\) first.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:d10-B",
        "description": "Chose \\(\\frac{dy}{dx} = −\\frac{4}{x^{2}}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies by the new power \\(−2\\) instead of the old power \\(−1\\); multiply by \\(−1\\) and then lower the power.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:d10-C",
        "description": "Chose \\(\\frac{dy}{dx} = \\frac{2}{x^{2}}\\)",
        "rootCause": "Exponent Rule Confused — It loses the minus sign: the power \\(−1\\) is negative, so \\(−1 × 2 = −2\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "A skier accelerates steadily from rest down a slope, and the graph records only the first part of the run (t in s, \\(v\\) in m/s). The acceleration stays the same afterwards. At what time has the skier reached \\(54\\) km/h?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 158 264\" width=\"158\" height=\"264\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 4 and v from 0 to 7; one square across is 2 s and one square up is 1 m/s; a graph is drawn in straight sections through (0, 0), (4, 6).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 4 and v from 0 to 7; one square across is 2 s and one square up is 1 m/s; a graph is drawn in straight sections through (0, 0), (4, 6).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"90\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"90\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"90\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"90\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"90\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"90\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"90\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"90\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"102\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"108,230 99,225 99,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"240\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"106\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"29\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,230 90,62\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"230\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(36\\) s",
        "correct": false,
        "feedback": "Chose \\(36\\) s. It uses \\(54\\) as a speed in m/s: \\((54 − 6) ÷ \\frac{3}{2} = 32\\) s after the graph, so \\(t = 36\\); change the units first, \\(54\\) km/h ÷ \\(3.6 = 15\\) m/s.",
        "misconceptionId": "G9-RATE:d11-A"
      },
      {
        "text": "\\(10\\) s",
        "correct": true,
        "feedback": "Correct. Acceleration = \\((6 − 0) ÷ 4 = \\frac{3}{2}\\) m/s². The target speed is \\(54\\) km/h ÷ \\(3.6 = 15\\) m/s, which is \\(15 − 6 = 9\\) m/s above the end of the graph, and \\(9 ÷ \\frac{3}{2} = 6\\) s later. So \\(t = 4 + 6 = 10\\) s."
      },
      {
        "text": "\\(6\\) s",
        "correct": false,
        "feedback": "Chose \\(6\\) s. That is how long the skier takes after the graph ends, \\(9 ÷ \\frac{3}{2}\\); the graph has already used \\(4\\) s, so add them.",
        "misconceptionId": "G9-OTHER:d11-C"
      },
      {
        "text": "\\(\\frac{45}{2}\\) s",
        "correct": false,
        "feedback": "Chose \\(\\frac{45}{2}\\) s. It reads the gradient of the graph upside down, \\(4 ÷ 6 = \\frac{2}{3}\\) m/s² instead of \\(6 ÷ 4\\), and then \\(15 ÷ \\frac{2}{3} = \\frac{45}{2}\\); the gradient is the rise, \\(6\\), over the run, \\(4\\).",
        "misconceptionId": "G9-FRACTION:d11-D"
      }
    ],
    "backward": "The equation \\(y\\) = mx + c of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d11-A",
        "description": "Chose \\(36\\) s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It uses \\(54\\) as a speed in m/s: \\((54 − 6) ÷ \\frac{3}{2} = 32\\) s after the graph, so \\(t = 36\\); change the units first, \\(54\\) km/h ÷ \\(3.6 = 15\\) m/s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-OTHER:d11-C",
        "description": "Chose \\(6\\) s",
        "rootCause": "Not Yet Grouped (Grade 9) — That is how long the skier takes after the graph ends, \\(9 ÷ \\frac{3}{2}\\); the graph has already used \\(4\\) s, so add them.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-FRACTION:d11-D",
        "description": "Chose \\(\\frac{45}{2}\\) s",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It reads the gradient of the graph upside down, \\(4 ÷ 6 = \\frac{2}{3}\\) m/s² instead of \\(6 ÷ 4\\), and then \\(15 ÷ \\frac{2}{3} = \\frac{45}{2}\\); the gradient is the rise, \\(6\\), over the run, \\(4\\).",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "A motorbike speeds up steadily from rest to \\(8\\) m/s in \\(4\\) s, travels at \\(8\\) m/s for \\(7\\) s, then slows steadily to rest in \\(9\\) s. Vikram works out the total distance, section by section. Step 1: speeding up: ½ × \\(4 × 8 = 16\\) m; Step 2: steady: \\(8 × 7 = 56\\) m; Step 3: slowing down: ½ × \\(20 × 8 = 80\\) m, so the distance is \\(16 + 56 + 80 = 152\\) m. Which step contains the first error?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is right: it uses the length of the steady section, \\(7\\) s. The first mistake is in Step 3: the last section lasts \\(9\\) s, not the whole \\(20\\) s.",
        "misconceptionId": "G9-STEP:d12-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 3 uses the wrong method: the last section lasts \\(9\\) s, not the whole \\(20\\) s.",
        "misconceptionId": "G9-INCOMPLETE:d12-B"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is right: it uses ½ × base × height for the triangle. The first mistake is in Step 3: the last section lasts \\(9\\) s, not the whole \\(20\\) s.",
        "misconceptionId": "G9-STEP:d12-C"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: the last section lasts \\(9\\) s, not the whole \\(20\\) s."
      }
    ],
    "backward": "The area of rectangles, triangles and trapezia, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d12-A",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is right: it uses the length of the steady section, \\(7\\) s.",
        "remediation": "The first mistake is in Step 3: the last section lasts \\(9\\) s, not the whole \\(20\\) s."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d12-B",
        "description": "Chose There is no mistake",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 3 uses the wrong method: the last section lasts \\(9\\) s, not the whole \\(20\\) s.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-STEP:d12-C",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is right: it uses ½ × base × height for the triangle.",
        "remediation": "The first mistake is in Step 3: the last section lasts \\(9\\) s, not the whole \\(20\\) s."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "Sending a parcel abroad costs ₹\\(450\\) for each kilogram. The cost of sending a \\(6\\) kg parcel is more than the conversion graph reaches (US dollars across, rupees up). At the same rate, what is that cost in dollars?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 348\" width=\"348\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with $ from 0 to 10 and ₹ from 0 to 900; one square across is 1 and one square up is 90; a graph is drawn in straight sections through (0, 0), (10, 900).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with $ from 0 to 10 and ₹ from 0 to 900; one square across is 1 and one square up is 90; a graph is drawn in straight sections through (0, 0), (10, 900).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"326\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,314 323,309 323,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">$</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">₹</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">90</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">180</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">270</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">360</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">450</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">540</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">630</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">720</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">810</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">900</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,314 314,34\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"314\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"314\" cy=\"34\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "$\\(30\\)",
        "correct": true,
        "feedback": "Correct. The \\(6\\) kg parcel costs \\(6 × 450 =\\) ₹\\(2700\\). The graph ends at $\\(10\\), worth ₹\\(900\\), so each $\\(1\\) is worth ₹\\(900 ÷ 10 =\\) ₹\\(90\\). Going the other way, \\(2700 ÷ 90\\) = $\\(30\\)."
      },
      {
        "text": "$\\(300\\)",
        "correct": false,
        "feedback": "Chose $\\(300\\). It divides ₹\\(2700\\) by \\(9\\) instead of by the rate: \\(2700 ÷ 9 = 300\\); the graph gives ₹\\(900 ÷ 10 =\\) ₹\\(90\\) for each $\\(1\\).",
        "misconceptionId": "G9-RATE:d13-B"
      },
      {
        "text": "$\\(40\\)",
        "correct": false,
        "feedback": "Chose $\\(40\\). It converts the whole ₹\\(2700\\), \\(2700 ÷ 90 = 30\\), and then adds the $\\(10\\) at the end of the graph as well: \\(30 + 10 = 40\\); the first ₹\\(900\\) is already part of the ₹\\(2700\\).",
        "misconceptionId": "G9-UNITS:d13-C"
      },
      {
        "text": "$\\(20\\)",
        "correct": false,
        "feedback": "Chose $\\(20\\). It converts only the ₹\\(1800\\) above the top of the graph, \\(1800 ÷ 90 = 20\\); the first ₹\\(900\\) is worth $\\(10\\) and counts too.",
        "misconceptionId": "G9-UNITS:d13-D"
      }
    ],
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d13-B",
        "description": "Chose $\\(300\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides ₹\\(2700\\) by \\(9\\) instead of by the rate: \\(2700 ÷ 9 = 300\\); the graph gives ₹\\(900 ÷ 10 =\\) ₹\\(90\\) for each $\\(1\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-UNITS:d13-C",
        "description": "Chose $\\(40\\)",
        "rootCause": "Unit Conversion Error — It converts the whole ₹\\(2700\\), \\(2700 ÷ 90 = 30\\), and then adds the $\\(10\\) at the end of the graph as well: \\(30 + 10 = 40\\); the first ₹\\(900\\) is already part of the ₹\\(2700\\).",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      },
      {
        "misconceptionId": "G9-UNITS:d13-D",
        "description": "Chose $\\(20\\)",
        "rootCause": "Unit Conversion Error — It converts only the ₹\\(1800\\) above the top of the graph, \\(1800 ÷ 90 = 20\\); the first ₹\\(900\\) is worth $\\(10\\) and counts too.",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "For \\(y = −2x\\)⁴ − \\(3x^{2}\\), find the value of \\(\\frac{d^{2}y}{dx^{2}}\\), the second derivative, when \\(x = −3\\).",
    "options": [
      {
        "text": "\\(\\frac{d^{2}y}{dx^{2}} = 234\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{d^{2}y}{dx^{2}} = 234\\). That is \\(\\frac{dy}{dx}\\) at \\(x = −3\\); differentiate a second time.",
        "misconceptionId": "G9-DERIVATIVE:d14-A"
      },
      {
        "text": "\\(\\frac{d^{2}y}{dx^{2}} = 210\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{d^{2}y}{dx^{2}} = 210\\). It works out \\((−3)^{2}\\) as \\(−9\\); it is \\(9\\).",
        "misconceptionId": "G9-ARITH:d14-B"
      },
      {
        "text": "\\(\\frac{d^{2}y}{dx^{2}} = −222\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = −8x^{3} − 6x\\), so \\(\\frac{d^{2}y}{dx^{2}} = −24x^{2} − 6\\). At \\(x = −3\\): \\(−222\\)."
      },
      {
        "text": "\\(\\frac{d^{2}y}{dx^{2}} = −21\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{d^{2}y}{dx^{2}} = −21\\). It lowers each power by \\(2\\) without multiplying by the powers.",
        "misconceptionId": "G9-INDEX:d14-D"
      }
    ],
    "backward": "Calculating with negative numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DERIVATIVE:d14-A",
        "description": "Chose \\(\\frac{d^{2}y}{dx^{2}} = 234\\)",
        "rootCause": "Differentiation Rule Misapplied — That is \\(\\frac{dy}{dx}\\) at \\(x = −3\\); differentiate a second time.",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      },
      {
        "misconceptionId": "G9-ARITH:d14-B",
        "description": "Chose \\(\\frac{d^{2}y}{dx^{2}} = 210\\)",
        "rootCause": "Computation Error — It works out \\((−3)^{2}\\) as \\(−9\\); it is \\(9\\).",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G9-INDEX:d14-D",
        "description": "Chose \\(\\frac{d^{2}y}{dx^{2}} = −21\\)",
        "rootCause": "Exponent Rule Confused — It lowers each power by \\(2\\) without multiplying by the powers.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "Tanvi works out the gradient of \\(y = 2x^{3} − 5x^{2} − 8\\) at \\(x = −2\\). Step 1: \\(\\frac{dy}{dx} = 6x^{2} − 10x\\); Step 2: at \\(x = −2\\): \\(6 × 4 − 10 × (−2) = 24 + 20\\); Step 3: so the gradient is \\(4\\). Which step contains the first error?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is right: it differentiates term by term, and the constant gives \\(0\\). The first mistake is in Step 3: \\(24 + 20 = 44\\).",
        "misconceptionId": "G9-STEP:d15-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 has a slip: \\(24 + 20 = 44\\).",
        "misconceptionId": "G9-ARITH:d15-B"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: \\(24 + 20 = 44\\)."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is right: it puts \\(x = −2\\) into \\(\\frac{dy}{dx}\\); \\((−2)^{2} = 4\\). The first mistake is in Step 3: \\(24 + 20 = 44\\).",
        "misconceptionId": "G9-STEP:d15-D"
      }
    ],
    "backward": "Indices, including negative indices, from Chapter 1 (Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d15-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is right: it differentiates term by term, and the constant gives \\(0\\).",
        "remediation": "The first mistake is in Step 3: \\(24 + 20 = 44\\)."
      },
      {
        "misconceptionId": "G9-ARITH:d15-B",
        "description": "Chose There is no mistake",
        "rootCause": "Computation Error — Step 3 has a slip: \\(24 + 20 = 44\\).",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G9-STEP:d15-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is right: it puts \\(x = −2\\) into \\(\\frac{dy}{dx}\\); \\((−2)^{2} = 4\\).",
        "remediation": "The first mistake is in Step 3: \\(24 + 20 = 44\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "A go-kart brakes steadily until it comes to rest. It is going at \\(15\\) m/s as the brakes go on, and \\(2\\) s later its speed has fallen to \\(10\\) m/s. How many seconds after the brakes go on does it stop?",
    "options": [
      {
        "text": "\\(6\\) s",
        "correct": true,
        "feedback": "Correct. Deceleration = \\((15 − 10) ÷ 2 = \\frac{5}{2}\\) m/s². Time to stop = \\(15 ÷ \\frac{5}{2} = 6\\) s."
      },
      {
        "text": "\\(\\frac{75}{2}\\) s",
        "correct": false,
        "feedback": "Chose \\(\\frac{75}{2}\\) s. It works out \\(15 × \\frac{5}{2} = \\frac{75}{2}\\) with the deceleration \\(\\frac{5}{2}\\) m/s²; time = speed ÷ deceleration.",
        "misconceptionId": "G9-RATE:d16-B"
      },
      {
        "text": "\\(4\\) s",
        "correct": false,
        "feedback": "Chose \\(4\\) s. That is the time still to come after the \\(2\\) s already gone, \\(10 ÷ \\frac{5}{2}\\); the braking lasts those \\(2\\) s as well.",
        "misconceptionId": "G9-OTHER:d16-C"
      },
      {
        "text": "\\(8\\) s",
        "correct": false,
        "feedback": "Chose \\(8\\) s. It works out the whole braking time, \\(15 ÷ \\frac{5}{2} = 6\\) s, and then puts the first \\(2\\) s on top of it, \\(2 + 6 = 8\\); those \\(2\\) s are already inside the \\(6\\) s.",
        "misconceptionId": "G9-FRACTION:d16-D"
      }
    ],
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d16-B",
        "description": "Chose \\(\\frac{75}{2}\\) s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It works out \\(15 × \\frac{5}{2} = \\frac{75}{2}\\) with the deceleration \\(\\frac{5}{2}\\) m/s²; time = speed ÷ deceleration.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-OTHER:d16-C",
        "description": "Chose \\(4\\) s",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the time still to come after the \\(2\\) s already gone, \\(10 ÷ \\frac{5}{2}\\); the braking lasts those \\(2\\) s as well.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-FRACTION:d16-D",
        "description": "Chose \\(8\\) s",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It works out the whole braking time, \\(15 ÷ \\frac{5}{2} = 6\\) s, and then puts the first \\(2\\) s on top of it, \\(2 + 6 = 8\\); those \\(2\\) s are already inside the \\(6\\) s.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "A robot moves along a straight track. The curve shows its position \\(d\\) m east of a post after t seconds; points P, Q, R and S are marked. At which point is the robot moving fastest?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 236 544\" width=\"236\" height=\"544\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 6 and d from −4 to 13; point P at (2, 5); point Q at (3, 0); point R at (4, −3); point S at (5, 2); the curve d = t³ − 8t² + 16t − 3 is drawn for t from 0 to 5.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 6 and d from −4 to 13; point P at (2, 5); point Q at (3, 0); point R at (4, −3); point S at (5, 2); the curve d = t³ − 8t² + 16t − 3 is drawn for t from 0 to 5.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"202\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"202\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"202\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"202\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"202\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"202\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"202\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"202\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"398\" x2=\"214\" y2=\"398\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,398 211,393 211,403\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"520\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"418\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d</text>\n<text class=\"xt\" x=\"62\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"29\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"29\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"29\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"29\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13</text>\n<text class=\"origin\" x=\"29\" y=\"413\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,482.00 34.70,470.94 35.40,460.16 36.10,449.65 36.80,439.41 37.50,429.45 38.20,419.75 38.90,410.31 39.60,401.14 40.30,392.22 41.00,383.56 41.70,375.16 42.40,367.00 43.10,359.10 43.80,351.44 44.50,344.02 45.20,336.85 45.90,329.91 46.60,323.21 47.30,316.74 48.00,310.50 48.70,304.49 49.40,298.70 50.10,293.14 50.80,287.79 51.50,282.66 52.20,277.75 52.90,273.05 53.60,268.56 54.30,264.27 55.00,260.19 55.70,256.31 56.40,252.62 57.10,249.14 57.80,245.84 58.50,242.74 59.20,239.83 59.90,237.10 60.60,234.55 61.30,232.19 62.00,230.00 62.70,227.99 63.40,226.15 64.10,224.48 64.80,222.97 65.50,221.63 66.20,220.46 66.90,219.44 67.60,218.58 68.30,217.87 69.00,217.31 69.70,216.91 70.40,216.64 71.10,216.53 71.80,216.55 72.50,216.71 73.20,217.01 73.90,217.44 74.60,218.00 75.30,218.69 76.00,219.50 76.70,220.44 77.40,221.49 78.10,222.66 78.80,223.95 79.50,225.35 80.20,226.86 80.90,228.48 81.60,230.20 82.30,232.02 83.00,233.94 83.70,235.95 84.40,238.06 85.10,240.27 85.80,242.55 86.50,244.93 87.20,247.39 87.90,249.93 88.60,252.54 89.30,255.24 90.00,258.00 90.70,260.83 91.40,263.74 92.10,266.70 92.80,269.73 93.50,272.82 94.20,275.97 94.90,279.16 95.60,282.42 96.30,285.72 97.00,289.06 97.70,292.45 98.40,295.88 99.10,299.35 99.80,302.86 100.50,306.40 101.20,309.97 101.90,313.57 102.60,317.19 103.30,320.83 104.00,324.50 104.70,328.18 105.40,331.88 106.10,335.59 106.80,339.31 107.50,343.04 108.20,346.77 108.90,350.50 109.60,354.24 110.30,357.96 111.00,361.69 111.70,365.40 112.40,369.10 113.10,372.79 113.80,376.46 114.50,380.12 115.20,383.75 115.90,387.35 116.60,390.93 117.30,394.48 118.00,398.00 118.70,401.48 119.40,404.93 120.10,408.33 120.80,411.69 121.50,415.01 122.20,418.28 122.90,421.49 123.60,424.66 124.30,427.76 125.00,430.81 125.70,433.80 126.40,436.72 127.10,439.58 127.80,442.37 128.50,445.09 129.20,447.73 129.90,450.29 130.60,452.78 131.30,455.18 132.00,457.50 132.70,459.73 133.40,461.87 134.10,463.92 134.80,465.87 135.50,467.73 136.20,469.48 136.90,471.13 137.60,472.68 138.30,474.11 139.00,475.44 139.70,476.65 140.40,477.74 141.10,478.72 141.80,479.57 142.50,480.30 143.20,480.91 143.90,481.38 144.60,481.72 145.30,481.93 146.00,482.00 146.70,481.93 147.40,481.72 148.10,481.36 148.80,480.85 149.50,480.20 150.20,479.39 150.90,478.42 151.60,477.30 152.30,476.01 153.00,474.56 153.70,472.95 154.40,471.16 155.10,469.21 155.80,467.08 156.50,464.77 157.20,462.29 157.90,459.62 158.60,456.77 159.30,453.73 160.00,450.50 160.70,447.08 161.40,443.46 162.10,439.65 162.80,435.63 163.50,431.41 164.20,426.99 164.90,422.36 165.60,417.52 166.30,412.46 167.00,407.19 167.70,401.70 168.40,395.98 169.10,390.05 169.80,383.88 170.50,377.49 171.20,370.87 171.90,364.01 172.60,356.91 173.30,349.58 174.00,342.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"90\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"97\" y=\"250\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"118\" cy=\"398\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"390\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"146\" cy=\"482\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"474\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n<circle class=\"pt\" id=\"pt-S\" cx=\"174\" cy=\"342\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"334\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "P",
        "correct": false,
        "feedback": "Chose P. That is the highest of the four points; the gradient measures how steep the curve is there, not how high it is.",
        "misconceptionId": "G9-GRADIENT:d17-A"
      },
      {
        "text": "S",
        "correct": true,
        "feedback": "Correct. The curve is steepest at S: the robot covers distance fastest there."
      },
      {
        "text": "Q",
        "correct": false,
        "feedback": "Chose Q. There \\(d\\) is decreasing (the robot is moving west, back towards the post), and the curve is less steep than at S, so it is moving more slowly.",
        "misconceptionId": "G9-GRADIENT:d17-C"
      },
      {
        "text": "R",
        "correct": false,
        "feedback": "Chose R. The curve is flat there: the gradient is \\(0\\).",
        "misconceptionId": "G9-GRADIENT:d17-D"
      }
    ],
    "backward": "Graphs of curves and their turning points, from Chapter 9 (Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRADIENT:d17-A",
        "description": "Chose P",
        "rootCause": "Gradient of a Graph Misread — That is the highest of the four points; the gradient measures how steep the curve is there, not how high it is.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-GRADIENT:d17-C",
        "description": "Chose Q",
        "rootCause": "Gradient of a Graph Misread — There \\(d\\) is decreasing (the robot is moving west, back towards the post), and the curve is less steep than at S, so it is moving more slowly.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-GRADIENT:d17-D",
        "description": "Chose R",
        "rootCause": "Gradient of a Graph Misread — The curve is flat there: the gradient is \\(0\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "A monorail's speed-time graph covers its whole run between two stations (t s, \\(v\\) m/s). How far has it gone in the first \\(43\\) seconds?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 376\" width=\"410\" height=\"376\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 55 and v from 0 to 11; one square across is 5 s and one square up is 1 m/s; a graph is drawn in straight sections through (0, 0), (10, 10), (35, 10), (55, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 55 and v from 0 to 11; one square across is 5 s and one square up is 1 m/s; a graph is drawn in straight sections through (0, 0), (10, 10), (35, 10), (55, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"342\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"342\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"342\" x2=\"354\" y2=\"342\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,342 351,337 351,347\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"352\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"362\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"90\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"118\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"xt\" x=\"146\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"174\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"xt\" x=\"202\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"230\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"xt\" x=\"258\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"xt\" x=\"286\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">45</text>\n<text class=\"xt\" x=\"314\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"xt\" x=\"342\" y=\"357\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">55</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"origin\" x=\"29\" y=\"357\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,342 90,62 230,62 342,342\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"342\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"230\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"342\" cy=\"342\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(300\\) m",
        "correct": false,
        "feedback": "Chose \\(300\\) m. It stops at the corner of the graph, \\(t = 35\\): \\(50 + 250 = 300\\); the monorail is still moving for \\(8\\) s after that, so add the part from \\(t = 35\\) to \\(t = 43\\).",
        "misconceptionId": "G9-RATIO:d18-A"
      },
      {
        "text": "\\(400\\) m",
        "correct": false,
        "feedback": "Chose \\(400\\) m. That is the distance for the whole run, to \\(t = 55\\): \\(50 + 250\\) + ½ × \\(20 × 10 = 400\\); stop at \\(t = 43\\).",
        "misconceptionId": "G9-GRADIENT:d18-B"
      },
      {
        "text": "\\(364\\) m",
        "correct": true,
        "feedback": "Correct. The first section gives ½ × \\(10 × 10 = 50\\) m and the steady section \\(25 × 10 = 250\\) m. The graph then falls by \\(10 ÷ 20 = \\frac{1}{2}\\) m/s², so at \\(t = 43\\) the speed is \\(10 − \\frac{1}{2} × 8 = 6\\) m/s and that part is a trapezium: ½ × \\((10 + 6) × 8 = 64\\) m. Total distance = \\(50 + 250 + 64 = 364\\) m."
      },
      {
        "text": "\\(324\\) m",
        "correct": false,
        "feedback": "Chose \\(324\\) m. It takes the part from \\(t = 35\\) to \\(t = 43\\) as a triangle, ½ × \\(8 × 6 = 24\\), giving \\(50 + 250 + 24 = 324\\); the speed only drops from \\(10\\) m/s to \\(6\\) m/s there, so that part is a trapezium, ½ × \\((10 + 6) × 8 = 64\\).",
        "misconceptionId": "G9-RATE:d18-D"
      }
    ],
    "backward": "The area of rectangles, triangles and trapezia, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d18-A",
        "description": "Chose \\(300\\) m",
        "rootCause": "Ratio Parts or Order Mixed Up — It stops at the corner of the graph, \\(t = 35\\): \\(50 + 250 = 300\\); the monorail is still moving for \\(8\\) s after that, so add the part from \\(t = 35\\) to \\(t = 43\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-GRADIENT:d18-B",
        "description": "Chose \\(400\\) m",
        "rootCause": "Gradient of a Graph Misread — That is the distance for the whole run, to \\(t = 55\\): \\(50 + 250\\) + ½ × \\(20 × 10 = 400\\); stop at \\(t = 43\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-RATE:d18-D",
        "description": "Chose \\(324\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — It takes the part from \\(t = 35\\) to \\(t = 43\\) as a triangle, ½ × \\(8 × 6 = 24\\), giving \\(50 + 250 + 24 = 324\\); the speed only drops from \\(10\\) m/s to \\(6\\) m/s there, so that part is a trapezium, ½ × \\((10 + 6) × 8 = 64\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "A straight line touches \\(y = −2x^{2} + 4x + 3\\) at \\(x = 2\\) and goes through (\\(2\\), \\(3\\)) and (\\(3\\), \\(−1\\)). At what value of \\(x\\) does it meet the \\(x\\)-axis?",
    "options": [
      {
        "text": "\\(x = −\\frac{11}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −\\frac{11}{4}\\). The sign is wrong: \\(−4x = −11\\), so \\(x = −11 ÷ (−4) = \\frac{11}{4}\\).",
        "misconceptionId": "G9-SIGN:d19-A"
      },
      {
        "text": "\\(x = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2\\). That is where the tangent touches the curve; it crosses the \\(x\\)-axis where \\(y = 0\\).",
        "misconceptionId": "G9-GRADIENT:d19-B"
      },
      {
        "text": "\\(x = 11\\)",
        "correct": false,
        "feedback": "Chose \\(x = 11\\). That is c, where the tangent crosses the \\(y\\)-axis; set \\(y = 0\\) and solve \\(11 − 4x = 0\\).",
        "misconceptionId": "G9-SIMULT:d19-C"
      },
      {
        "text": "\\(x = \\frac{11}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(m = (−1 − 3) ÷ (3 − 2) = −4\\); \\(c = 3 − (−4) × 2 = 11\\). \\(11 − 4x = 0\\) gives \\(x = \\frac{11}{4}\\)."
      }
    ],
    "backward": "The equation \\(y\\) = mx + c of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d19-A",
        "description": "Chose \\(x = −\\frac{11}{4}\\)",
        "rootCause": "Sign Error (Negative Numbers) — The sign is wrong: \\(−4x = −11\\), so \\(x = −11 ÷ (−4) = \\frac{11}{4}\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-GRADIENT:d19-B",
        "description": "Chose \\(x = 2\\)",
        "rootCause": "Gradient of a Graph Misread — That is where the tangent touches the curve; it crosses the \\(x\\)-axis where \\(y = 0\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-SIMULT:d19-C",
        "description": "Chose \\(x = 11\\)",
        "rootCause": "Simultaneous Equations Substitution Error — That is c, where the tangent crosses the \\(y\\)-axis; set \\(y = 0\\) and solve \\(11 − 4x = 0\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "The graph shows the lower section of a cable car's trip, which ends at the middle station (t in seconds, \\(v\\) in m/s); after that it sets off again and keeps a steady \\(18\\) km/h for the next minute; ignore the few seconds it takes to reach that speed. How many metres has it covered \\(1\\) minute after leaving the bottom station?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 264\" width=\"410\" height=\"264\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 22 and v from 0 to 7; one square across is 2 s and one square up is 1 m/s; a graph is drawn in straight sections through (0, 0), (6, 6), (16, 6), (22, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 22 and v from 0 to 7; one square across is 2 s and one square up is 1 m/s; a graph is drawn in straight sections through (0, 0), (6, 6), (16, 6), (22, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"354\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,230 351,225 351,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"240\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"xt\" x=\"230\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"29\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,230 118,62 258,62 342,230\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"230\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"342\" cy=\"230\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(780\\) m",
        "correct": false,
        "feedback": "Chose \\(780\\) m. It reads \\(18\\) km/h as \\(18\\) m/s: \\(18 × 38 = 684\\), and \\(96 + 684 = 780\\); change \\(18\\) km/h ÷ \\(3.6 = 5\\) m/s before working out that part.",
        "misconceptionId": "G9-RATE:d20-A"
      },
      {
        "text": "\\(322\\) m",
        "correct": false,
        "feedback": "Chose \\(322\\) m. It treats the two sloping sections as rectangles at their higher speed, \\(6 × 6\\) each, so the graph gives \\(132\\) m instead of \\(96\\) m and the total comes to \\(132 + 190 = 322\\); under a sloping line the area is a triangle, so halve it.",
        "misconceptionId": "G9-RATE:d20-B"
      },
      {
        "text": "\\(396\\) m",
        "correct": false,
        "feedback": "Chose \\(396\\) m. It gives the steady part the whole minute: \\(5 × 60 = 300\\), and \\(96 + 300 = 396\\); the graph already uses the first \\(22\\) s, so the steady part lasts \\(60 − 22 = 38\\) s.",
        "misconceptionId": "G9-TIME:d20-C"
      },
      {
        "text": "\\(286\\) m",
        "correct": true,
        "feedback": "Correct. The graph gives \\(18 + 60 + 18 = 96\\) m in its \\(22\\) s. Then \\(18\\) km/h ÷ \\(3.6 = 5\\) m/s for the remaining \\(60 − 22 = 38\\) s, which is \\(5 × 38 = 190\\) m. Total distance = \\(96 + 190 = 286\\) m."
      }
    ],
    "backward": "The area of rectangles, triangles and trapezia, from earlier years.",
    "forward": "In a later chapter (Chapter 16) the areas of other shapes are found.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d20-A",
        "description": "Chose \\(780\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — It reads \\(18\\) km/h as \\(18\\) m/s: \\(18 × 38 = 684\\), and \\(96 + 684 = 780\\); change \\(18\\) km/h ÷ \\(3.6 = 5\\) m/s before working out that part.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d20-B",
        "description": "Chose \\(322\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — It treats the two sloping sections as rectangles at their higher speed, \\(6 × 6\\) each, so the graph gives \\(132\\) m instead of \\(96\\) m and the total comes to \\(132 + 190 = 322\\); under a sloping line the area is a triangle, so halve it.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-TIME:d20-C",
        "description": "Chose \\(396\\) m",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It gives the steady part the whole minute: \\(5 × 60 = 300\\), and \\(96 + 300 = 396\\); the graph already uses the first \\(22\\) s, so the steady part lasts \\(60 − 22 = 38\\) s.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "For \\(y = (x + 7)(x − 4)\\), work out \\(\\frac{dy}{dx}\\) when \\(x = 1\\). (Expand the brackets first.)",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = 5\\)",
        "correct": true,
        "feedback": "Correct. Expand: \\(y = x^{2} + 3x − 28\\). \\(\\frac{dy}{dx} = 2x + 3\\). At \\(x = 1\\): \\(5\\)."
      },
      {
        "text": "\\(\\frac{dy}{dx} = −24\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = −24\\). That is the \\(y\\)-value at \\(x = 1\\); differentiate first, then substitute.",
        "misconceptionId": "G9-DERIVATIVE:d21-B"
      },
      {
        "text": "\\(\\frac{dy}{dx} = −1\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = −1\\). The middle term has the wrong sign: expanded, \\(y = x^{2} + 3x − 28\\).",
        "misconceptionId": "G9-MIDDLE:d21-C"
      },
      {
        "text": "\\(\\frac{dy}{dx} = −23\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = −23\\). It keeps the constant \\(−28\\) in \\(\\frac{dy}{dx}\\); a constant differentiates to \\(0\\).",
        "misconceptionId": "G9-DERIVATIVE:d21-D"
      }
    ],
    "backward": "Substituting into a function, from Chapter 7 (Ch7).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DERIVATIVE:d21-B",
        "description": "Chose \\(\\frac{dy}{dx} = −24\\)",
        "rootCause": "Differentiation Rule Misapplied — That is the \\(y\\)-value at \\(x = 1\\); differentiate first, then substitute.",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      },
      {
        "misconceptionId": "G9-MIDDLE:d21-C",
        "description": "Chose \\(\\frac{dy}{dx} = −1\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — The middle term has the wrong sign: expanded, \\(y = x^{2} + 3x − 28\\).",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-DERIVATIVE:d21-D",
        "description": "Chose \\(\\frac{dy}{dx} = −23\\)",
        "rootCause": "Differentiation Rule Misapplied — It keeps the constant \\(−28\\) in \\(\\frac{dy}{dx}\\); a constant differentiates to \\(0\\).",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "The curve \\(y = x^{2}\\) + bx + \\(12\\) passes through the point (\\(3\\), \\(−3\\)). Which describes its stationary point?",
    "options": [
      {
        "text": "a minimum at (\\(2\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose a minimum at (\\(2\\), \\(8\\)). It leaves the \\(12\\) out of the substitution: \\(9 + 3b = −3\\) gives \\(b = −4\\), and \\(2x − 4 = 0\\) then gives \\(x = 2\\) and \\(y = 8\\); the constant is part of \\(y\\), so substitute into \\(9 + 3b + 12 = −3\\).",
        "misconceptionId": "G9-RATIO:d22-A"
      },
      {
        "text": "a maximum at (\\(4\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose a maximum at (\\(4\\), \\(−4\\)). The point is right but its nature is not: \\(\\frac{dy}{dx} = 2 × 3 − 8 = −2\\) just before \\(x = 4\\) and \\(2 × 5 − 8 = 2\\) just after, so the curve falls and then rises; the \\(x^{2}\\) term is positive, so the curve opens upwards and the point is a minimum.",
        "misconceptionId": "G9-DERIVATIVE:d22-B"
      },
      {
        "text": "a minimum at (\\(4\\), \\(−4\\))",
        "correct": true,
        "feedback": "Correct. At (\\(3\\), \\(−3\\)): \\(9 + 3b + 12 = −3\\), so \\(3b = −24\\) and \\(b = −8\\). \\(\\frac{dy}{dx} = 2x − 8 = 0\\) gives \\(x = 4\\), and \\(y = 16 − 32 + 12 = −4\\). The \\(x^{2}\\) term is positive, so it is a minimum at (\\(4\\), \\(−4\\))."
      },
      {
        "text": "a minimum at (\\(−4\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose a minimum at (\\(−4\\), \\(−4\\)). The minus sign is lost when solving for b: \\(3b = −24\\) is read as \\(b = 8\\), and \\(2x + 8 = 0\\) then gives \\(x = −4\\); \\(−24 ÷ 3 = −8\\).",
        "misconceptionId": "G9-SIGN:d22-D"
      }
    ],
    "backward": "Graphs of curves and their turning points, from Chapter 9 (Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d22-A",
        "description": "Chose a minimum at (\\(2\\), \\(8\\))",
        "rootCause": "Ratio Parts or Order Mixed Up — It leaves the \\(12\\) out of the substitution: \\(9 + 3b = −3\\) gives \\(b = −4\\), and \\(2x − 4 = 0\\) then gives \\(x = 2\\) and \\(y = 8\\); the constant is part of \\(y\\), so substitute into \\(9 + 3b + 12 = −3\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-DERIVATIVE:d22-B",
        "description": "Chose a maximum at (\\(4\\), \\(−4\\))",
        "rootCause": "Differentiation Rule Misapplied — The point is right but its nature is not: \\(\\frac{dy}{dx} = 2 × 3 − 8 = −2\\) just before \\(x = 4\\) and \\(2 × 5 − 8 = 2\\) just after, so the curve falls and then rises; the \\(x^{2}\\) term is positive, so the curve opens upwards and the point is a minimum.",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      },
      {
        "misconceptionId": "G9-SIGN:d22-D",
        "description": "Chose a minimum at (\\(−4\\), \\(−4\\))",
        "rootCause": "Sign Error (Negative Numbers) — The minus sign is lost when solving for b: \\(3b = −24\\) is read as \\(b = 8\\), and \\(2x + 8 = 0\\) then gives \\(x = −4\\); \\(−24 ÷ 3 = −8\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "A tram goes from \\(18\\) km/h to \\(54\\) km/h in \\(15\\) s, speeding up steadily. Find the acceleration in m/s².",
    "options": [
      {
        "text": "\\(1\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(1\\) m/s². It uses the final speed, \\(54\\) km/h = \\(15\\) m/s; the speed changes by only \\(36\\) km/h.",
        "misconceptionId": "G9-RATE:d23-A"
      },
      {
        "text": "\\(\\frac{2}{3}\\) m/s²",
        "correct": true,
        "feedback": "Correct. Change \\(54 − 18 = 36\\) km/h = \\(36 ÷ 3.6 = 10\\) m/s. Acceleration = \\(10 ÷ 15 = \\frac{2}{3}\\) m/s²."
      },
      {
        "text": "\\(\\frac{12}{5}\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(\\frac{12}{5}\\) m/s². It divides the change of \\(36\\) km/h by \\(15\\) s without changing units; \\(36\\) km/h ÷ \\(3.6 = 10\\) m/s.",
        "misconceptionId": "G9-RATE:d23-C"
      },
      {
        "text": "\\(\\frac{4}{3}\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{3}\\) m/s². It uses the sum of the speeds instead of the change: \\((18 + 54) ÷ 3.6 = 20\\) m/s, and \\(20 ÷ 15 = \\frac{4}{3}\\).",
        "misconceptionId": "G9-WRONGOP:d23-D"
      }
    ],
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d23-A",
        "description": "Chose \\(1\\) m/s²",
        "rootCause": "Rate Misread (Speed, Density, Average) — It uses the final speed, \\(54\\) km/h = \\(15\\) m/s; the speed changes by only \\(36\\) km/h.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d23-C",
        "description": "Chose \\(\\frac{12}{5}\\) m/s²",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides the change of \\(36\\) km/h by \\(15\\) s without changing units; \\(36\\) km/h ÷ \\(3.6 = 10\\) m/s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-WRONGOP:d23-D",
        "description": "Chose \\(\\frac{4}{3}\\) m/s²",
        "rootCause": "Wrong Operation Substituted — It uses the sum of the speeds instead of the change: \\((18 + 54) ÷ 3.6 = 20\\) m/s, and \\(20 ÷ 15 = \\frac{4}{3}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "A taxi leaves a town for a city \\(135\\) km away and travels at \\(50\\) km/h. A car leaves the same town \\(40\\) minutes later and travels at \\(90\\) km/h on the same road. How many minutes before the taxi does the car arrive?",
    "options": [
      {
        "text": "\\(72\\) minutes",
        "correct": false,
        "feedback": "Chose \\(72\\) minutes. That is the difference of the journey times, \\(162 − 90\\); the car loses \\(40\\) minutes by starting later.",
        "misconceptionId": "G9-TIME:d24-A"
      },
      {
        "text": "\\(112\\) minutes",
        "correct": false,
        "feedback": "Chose \\(112\\) minutes. It adds the \\(40\\)-minute late start, \\(72 + 40\\); a later start makes the gap smaller, so take it away.",
        "misconceptionId": "G9-TIME:d24-B"
      },
      {
        "text": "\\(32\\) minutes",
        "correct": true,
        "feedback": "Correct. The taxi takes \\(135 × 60 ÷ 50 = 162\\) minutes. The car finishes \\(40 + 135 × 60 ÷ 90 = 130\\) minutes after the taxi leaves. Difference \\(162 − 130 = 32\\) minutes."
      },
      {
        "text": "\\(162\\) minutes",
        "correct": false,
        "feedback": "Chose \\(162\\) minutes. That is how long the taxi takes, \\(135 × 60 ÷ 50\\); compare it with the car's finishing time.",
        "misconceptionId": "G9-COMPARE:d24-D"
      }
    ],
    "backward": "Speed = distance ÷ time and changing units, from Chapter 5 (Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:d24-A",
        "description": "Chose \\(72\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — That is the difference of the journey times, \\(162 − 90\\); the car loses \\(40\\) minutes by starting later.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:d24-B",
        "description": "Chose \\(112\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It adds the \\(40\\)-minute late start, \\(72 + 40\\); a later start makes the gap smaller, so take it away.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-COMPARE:d24-D",
        "description": "Chose \\(162\\) minutes",
        "rootCause": "Values Not Actually Compared — That is how long the taxi takes, \\(135 × 60 ÷ 50\\); compare it with the car's finishing time.",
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
    "clusterName": "Distance–time and conversion graphs",
    "question": "The auto-rickshaw starts \\(10\\) minutes after the e-scooter on a \\(28\\) km journey. The auto-rickshaw travels at \\(35\\) km/h and the e-scooter at \\(14\\) km/h. How many minutes before the e-scooter does the auto-rickshaw finish?",
    "options": [
      {
        "text": "\\(82\\) minutes",
        "correct": false,
        "feedback": "Chose \\(82\\) minutes. It adds the \\(10\\)-minute late start, \\(72 + 10\\); a later start makes the gap smaller, so take it away.",
        "misconceptionId": "G9-TIME:r1-A"
      },
      {
        "text": "\\(72\\) minutes",
        "correct": false,
        "feedback": "Chose \\(72\\) minutes. That is the difference of the journey times, \\(120 − 48\\); the auto-rickshaw loses \\(10\\) minutes by starting later.",
        "misconceptionId": "G9-TIME:r1-B"
      },
      {
        "text": "\\(80\\) minutes",
        "correct": false,
        "feedback": "Chose \\(80\\) minutes. It divides \\(28\\) km by the difference of the speeds, \\(21\\) km/h; work out each journey time separately.",
        "misconceptionId": "G9-RATE:r1-C"
      },
      {
        "text": "\\(62\\) minutes",
        "correct": true,
        "feedback": "Correct. The e-scooter takes \\(28 × 60 ÷ 14 = 120\\) minutes. The auto-rickshaw finishes \\(10 + 28 × 60 ÷ 35 = 58\\) minutes after the e-scooter leaves. Difference \\(120 − 58 = 62\\) minutes."
      }
    ],
    "backward": "The same skill appeared earlier in this chapter, in D24, for working out which of two journeys ends first and by how much.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:r1-A",
        "description": "Chose \\(82\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It adds the \\(10\\)-minute late start, \\(72 + 10\\); a later start makes the gap smaller, so take it away.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:r1-B",
        "description": "Chose \\(72\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — That is the difference of the journey times, \\(120 − 48\\); the auto-rickshaw loses \\(10\\) minutes by starting later.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-RATE:r1-C",
        "description": "Chose \\(80\\) minutes",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides \\(28\\) km by the difference of the speeds, \\(21\\) km/h; work out each journey time separately.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "A fire engine is already moving when the recording of its speed starts, and the graph breaks off at \\(t = 4\\) while it is still gaining speed at the same steady rate (t in s, \\(v\\) in m/s). When does its speed reach \\(72\\) km/h?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 158 236\" width=\"158\" height=\"236\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 4 and v from 0 to 12; one square across is 2 s and one square up is 2 m/s; a graph is drawn in straight sections through (0, 2), (4, 10).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 4 and v from 0 to 12; one square across is 2 s and one square up is 2 m/s; a graph is drawn in straight sections through (0, 2), (4, 10).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"90\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"90\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"90\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"90\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"90\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"90\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"90\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"102\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"108,202 99,197 99,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"212\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"106\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"29\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,174 90,62\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(35\\) s",
        "correct": false,
        "feedback": "Chose \\(35\\) s. It uses \\(72\\) as a speed in m/s: \\((72 − 2) ÷ 2 = 35\\); change the units first, \\(72\\) km/h ÷ \\(3.6 = 20\\) m/s.",
        "misconceptionId": "G9-RATE:r2-A"
      },
      {
        "text": "\\(9\\) s",
        "correct": true,
        "feedback": "Correct. Acceleration = \\((10 − 2) ÷ 4 = 2\\) m/s². The target speed is \\(72\\) km/h ÷ \\(3.6 = 20\\) m/s, which is \\(20 − 2 = 18\\) m/s above the starting speed. The time is \\(18 ÷ 2 = 9\\) s."
      },
      {
        "text": "\\(10\\) s",
        "correct": false,
        "feedback": "Chose \\(10\\) s. It divides the whole \\(20\\) m/s by the acceleration, \\(20 ÷ 2 = 10\\), as if the fire engine had started from rest; the graph starts at \\(2\\) m/s, so only \\(20 − 2 = 18\\) m/s has to be gained.",
        "misconceptionId": "G9-INCOMPLETE:r2-C"
      },
      {
        "text": "\\(19\\) s",
        "correct": false,
        "feedback": "Chose \\(19\\) s. It reads one square up as \\(1\\) m/s, so the graph seems to run from \\(1\\) m/s to \\(5\\) m/s with acceleration \\((5 − 1) ÷ 4 = 1\\) m/s², giving \\((20 − 1) ÷ 1 = 19\\); one square up is \\(2\\) m/s.",
        "misconceptionId": "G9-GRADIENT:r2-D"
      }
    ],
    "backward": "Earlier in this chapter D11 used the same skill, for extending a speed-time graph at the same acceleration.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:r2-A",
        "description": "Chose \\(35\\) s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It uses \\(72\\) as a speed in m/s: \\((72 − 2) ÷ 2 = 35\\); change the units first, \\(72\\) km/h ÷ \\(3.6 = 20\\) m/s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r2-C",
        "description": "Chose \\(10\\) s",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides the whole \\(20\\) m/s by the acceleration, \\(20 ÷ 2 = 10\\), as if the fire engine had started from rest; the graph starts at \\(2\\) m/s, so only \\(20 − 2 = 18\\) m/s has to be gained.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-GRADIENT:r2-D",
        "description": "Chose \\(19\\) s",
        "rootCause": "Gradient of a Graph Misread — It reads one square up as \\(1\\) m/s, so the graph seems to run from \\(1\\) m/s to \\(5\\) m/s with acceleration \\((5 − 1) ÷ 4 = 1\\) m/s², giving \\((20 − 1) ÷ 1 = 19\\); one square up is \\(2\\) m/s.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "The tangent to \\(y = \\frac{x^{2}}{2} − x + \\frac{1}{2}\\) at \\(x = 3\\) passes through (\\(3\\), \\(2\\)) and (\\(6\\), \\(8\\)). Where does this tangent cross the \\(x\\)-axis?",
    "options": [
      {
        "text": "\\(x = −\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −\\frac{1}{2}\\). It divides \\(2\\) by \\(−4\\); from \\(2x + (−4) = 0\\), \\(x\\) = −\\(c ÷ m\\).",
        "misconceptionId": "G9-WRONGOP:r3-A"
      },
      {
        "text": "\\(x = 2\\)",
        "correct": true,
        "feedback": "Correct. \\(m = (8 − 2) ÷ (6 − 3) = 2\\); \\(c = 2 − 2 × 3 = −4\\). \\(2x − 4 = 0\\) gives \\(x = 2\\)."
      },
      {
        "text": "\\(x = −4\\)",
        "correct": false,
        "feedback": "Chose \\(x = −4\\). That is c, where the tangent crosses the \\(y\\)-axis; set \\(y = 0\\) and solve \\(2x − 4 = 0\\).",
        "misconceptionId": "G9-SIMULT:r3-C"
      },
      {
        "text": "\\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\). That is where the tangent touches the curve; it crosses the \\(x\\)-axis where \\(y = 0\\).",
        "misconceptionId": "G9-GRADIENT:r3-D"
      }
    ],
    "backward": "The same skill appeared earlier in this chapter, in D19, for finding where a tangent crosses the \\(x\\)-axis.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r3-A",
        "description": "Chose \\(x = −\\frac{1}{2}\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(2\\) by \\(−4\\); from \\(2x + (−4) = 0\\), \\(x\\) = −\\(c ÷ m\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIMULT:r3-C",
        "description": "Chose \\(x = −4\\)",
        "rootCause": "Simultaneous Equations Substitution Error — That is c, where the tangent crosses the \\(y\\)-axis; set \\(y = 0\\) and solve \\(2x − 4 = 0\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-GRADIENT:r3-D",
        "description": "Chose \\(x = 3\\)",
        "rootCause": "Gradient of a Graph Misread — That is where the tangent touches the curve; it crosses the \\(x\\)-axis where \\(y = 0\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "Here is how Kiran finds the gradient of the curve \\(y = 2x^{3} + 5x^{2} − 8\\) at the point where \\(x = −1\\). Step 1: \\(\\frac{dy}{dx} = 6x^{2} + 10x\\); Step 2: at \\(x = −1\\): \\(6 × 1 + 10 × (−1) = 6 − 10\\); Step 3: so the gradient is \\(−4\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is right: it puts \\(x = −1\\) into \\(\\frac{dy}{dx}\\); \\((−1)^{2} = 1\\). Every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G9-STEP:r4-A"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is right: it adds the two values correctly. Every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G9-WRONGOP:r4-B"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is right: it differentiates term by term, and the constant gives \\(0\\). Every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G9-STEP:r4-C"
      },
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is right: Step 1 differentiates term by term, and the constant gives \\(0\\); Step 2 puts \\(x = −1\\) into \\(\\frac{dy}{dx}\\); \\((−1)^{2} = 1\\); Step 3 adds the two values correctly. There is no mistake."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a learner's differentiation, in D15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r4-A",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is right: it puts \\(x = −1\\) into \\(\\frac{dy}{dx}\\); \\((−1)^{2} = 1\\).",
        "remediation": "Every step follows from the one before, so there is no mistake."
      },
      {
        "misconceptionId": "G9-WRONGOP:r4-B",
        "description": "Chose Step 3",
        "rootCause": "Wrong Operation Substituted — Step 3 is right: it adds the two values correctly.",
        "remediation": "Every step follows from the one before, so there is no mistake."
      },
      {
        "misconceptionId": "G9-STEP:r4-C",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is right: it differentiates term by term, and the constant gives \\(0\\).",
        "remediation": "Every step follows from the one before, so there is no mistake."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "The chord AB joins A(\\(4\\), \\(−2\\)) and B(\\(6\\), \\(4\\)) on the curve \\(y = \\frac{x^{2}}{2} − 2x − 2\\). At what value of \\(x\\) is the tangent to the curve parallel to AB?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 488\" width=\"292\" height=\"488\" role=\"img\" aria-label=\"A coordinate grid with x from −1 to 7 and y from −5 to 10; point A at (4, −2); point B at (6, 4); segment AB is drawn; the curve y = x²/2 − 2x − 2 is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −1 to 7 and y from −5 to 10; point A at (4, −2); point B at (6, 4); segment AB is drawn; the curve y = x²/2 − 2x − 2 is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"258\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"258\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"258\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"270\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,314 267,309 267,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"464\" x2=\"62\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,16 57,25 67,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"72\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"57\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"57\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"57\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"57\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"57\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"57\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"57\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,300.00 34.70,302.09 35.40,304.17 36.10,306.22 36.80,308.26 37.50,310.28 38.20,312.29 38.90,314.27 39.60,316.24 40.30,318.19 41.00,320.12 41.70,322.04 42.40,323.94 43.10,325.82 43.80,327.69 44.50,329.53 45.20,331.36 45.90,333.17 46.60,334.96 47.30,336.74 48.00,338.50 48.70,340.24 49.40,341.97 50.10,343.67 50.80,345.36 51.50,347.03 52.20,348.69 52.90,350.32 53.60,351.94 54.30,353.54 55.00,355.12 55.70,356.69 56.40,358.24 57.10,359.77 57.80,361.29 58.50,362.78 59.20,364.26 59.90,365.72 60.60,367.17 61.30,368.59 62.00,370.00 62.70,371.39 63.40,372.76 64.10,374.12 64.80,375.46 65.50,376.78 66.20,378.09 66.90,379.37 67.60,380.64 68.30,381.89 69.00,383.12 69.70,384.34 70.40,385.54 71.10,386.72 71.80,387.88 72.50,389.03 73.20,390.16 73.90,391.27 74.60,392.37 75.30,393.44 76.00,394.50 76.70,395.54 77.40,396.56 78.10,397.57 78.80,398.56 79.50,399.53 80.20,400.49 80.90,401.42 81.60,402.34 82.30,403.24 83.00,404.12 83.70,404.99 84.40,405.84 85.10,406.67 85.80,407.49 86.50,408.28 87.20,409.06 87.90,409.82 88.60,410.57 89.30,411.29 90.00,412.00 90.70,412.69 91.40,413.37 92.10,414.02 92.80,414.66 93.50,415.28 94.20,415.88 94.90,416.47 95.60,417.04 96.30,417.59 97.00,418.12 97.70,418.64 98.40,419.14 99.10,419.62 99.80,420.09 100.50,420.53 101.20,420.96 101.90,421.37 102.60,421.76 103.30,422.14 104.00,422.50 104.70,422.84 105.40,423.17 106.10,423.47 106.80,423.76 107.50,424.03 108.20,424.29 108.90,424.52 109.60,424.74 110.30,424.94 111.00,425.12 111.70,425.29 112.40,425.44 113.10,425.57 113.80,425.69 114.50,425.78 115.20,425.86 115.90,425.92 116.60,425.97 117.30,425.99 118.00,426.00 118.70,425.99 119.40,425.96 120.10,425.92 120.80,425.86 121.50,425.78 122.20,425.69 122.90,425.57 123.60,425.44 124.30,425.29 125.00,425.12 125.70,424.94 126.40,424.74 127.10,424.52 127.80,424.28 128.50,424.03 129.20,423.76 129.90,423.47 130.60,423.16 131.30,422.84 132.00,422.50 132.70,422.14 133.40,421.76 134.10,421.37 134.80,420.96 135.50,420.53 136.20,420.08 136.90,419.62 137.60,419.14 138.30,418.64 139.00,418.12 139.70,417.59 140.40,417.04 141.10,416.47 141.80,415.88 142.50,415.28 143.20,414.66 143.90,414.02 144.60,413.37 145.30,412.69 146.00,412.00 146.70,411.29 147.40,410.57 148.10,409.82 148.80,409.06 149.50,408.28 150.20,407.48 150.90,406.67 151.60,405.84 152.30,404.99 153.00,404.12 153.70,403.24 154.40,402.34 155.10,401.42 155.80,400.48 156.50,399.53 157.20,398.56 157.90,397.57 158.60,396.56 159.30,395.54 160.00,394.50 160.70,393.44 161.40,392.37 162.10,391.27 162.80,390.16 163.50,389.03 164.20,387.88 164.90,386.72 165.60,385.54 166.30,384.34 167.00,383.12 167.70,381.89 168.40,380.64 169.10,379.37 169.80,378.08 170.50,376.78 171.20,375.46 171.90,374.12 172.60,372.76 173.30,371.39 174.00,370.00 174.70,368.59 175.40,367.16 176.10,365.72 176.80,364.26 177.50,362.78 178.20,361.28 178.90,359.77 179.60,358.24 180.30,356.69 181.00,355.12 181.70,353.54 182.40,351.94 183.10,350.32 183.80,348.68 184.50,347.03 185.20,345.36 185.90,343.67 186.60,341.96 187.30,340.24 188.00,338.50 188.70,336.74 189.40,334.96 190.10,333.17 190.80,331.36 191.50,329.53 192.20,327.68 192.90,325.82 193.60,323.94 194.30,322.04 195.00,320.12 195.70,318.19 196.40,316.24 197.10,314.27 197.80,312.28 198.50,310.28 199.20,308.26 199.90,306.22 200.60,304.16 201.30,302.09 202.00,300.00 202.70,297.89 203.40,295.76 204.10,293.62 204.80,291.46 205.50,289.28 206.20,287.08 206.90,284.87 207.60,282.64 208.30,280.39 209.00,278.12 209.70,275.84 210.40,273.54 211.10,271.22 211.80,268.88 212.50,266.53 213.20,264.16 213.90,261.77 214.60,259.37 215.30,256.94 216.00,254.50 216.70,252.04 217.40,249.56 218.10,247.07 218.80,244.56 219.50,242.03 220.20,239.48 220.90,236.92 221.60,234.34 222.30,231.74 223.00,229.12 223.70,226.49 224.40,223.84 225.10,221.17 225.80,218.48 226.50,215.78 227.20,213.06 227.90,210.32 228.60,207.56 229.30,204.79 230.00,202.00 230.70,199.19 231.40,196.36 232.10,193.52 232.80,190.66 233.50,187.78 234.20,184.88 234.90,181.97 235.60,179.04 236.30,176.09 237.00,173.12 237.70,170.14 238.40,167.14 239.10,164.12 239.80,161.08 240.50,158.03 241.20,154.96 241.90,151.87 242.60,148.77 243.30,145.64 244.00,142.50 244.70,139.34 245.40,136.16 246.10,132.97 246.80,129.76 247.50,126.53 248.20,123.28 248.90,120.02 249.60,116.74 250.30,113.44 251.00,110.12 251.70,106.79 252.40,103.44 253.10,100.07 253.80,96.68 254.50,93.28 255.20,89.86 255.90,86.42 256.60,82.96 257.30,79.49 258.00,76.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"174\" y1=\"370\" x2=\"230\" y2=\"202\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"174\" cy=\"370\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"362\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"230\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"223\" y=\"194\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 5\\)",
        "correct": true,
        "feedback": "Correct. Gradient of AB = \\((4 − (−2)) ÷ (6 − 4) = 3\\). The gradient of the curve is \\(x − 2 = 3\\), so \\(x = 5\\)."
      },
      {
        "text": "\\(x = 2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 2\\). That is where the gradient is \\(0\\) (the turning point); here the gradient must be \\(3\\).",
        "misconceptionId": "G9-GRADIENT:r5-B"
      },
      {
        "text": "\\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\). That is the gradient of AB, \\(3\\); now find the \\(x\\) where \\(\\frac{dy}{dx}\\) equals it.",
        "misconceptionId": "G9-GRADIENT:r5-C"
      },
      {
        "text": "\\(x = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\). That is the \\(y\\)-value halfway between A and B; the question asks for \\(x\\).",
        "misconceptionId": "G9-WRONGQ:r5-D"
      }
    ],
    "backward": "Earlier in this chapter D4 used the same skill, for finding where a tangent is parallel to a chord.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRADIENT:r5-B",
        "description": "Chose \\(x = 2\\)",
        "rootCause": "Gradient of a Graph Misread — That is where the gradient is \\(0\\) (the turning point); here the gradient must be \\(3\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-GRADIENT:r5-C",
        "description": "Chose \\(x = 3\\)",
        "rootCause": "Gradient of a Graph Misread — That is the gradient of AB, \\(3\\); now find the \\(x\\) where \\(\\frac{dy}{dx}\\) equals it.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-WRONGQ:r5-D",
        "description": "Chose \\(x = 1\\)",
        "rootCause": "Wrong Value Reported — That is the \\(y\\)-value halfway between A and B; the question asks for \\(x\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "A helicopter lifts off, flies in a straight line and lands again; its speed-time graph is drawn (t in s, \\(v\\) in m/s). What distance has it covered when \\(t = 80\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 354 208\" width=\"354\" height=\"208\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 90 and v from 0 to 25; one square across is 10 s and one square up is 5 m/s; a graph is drawn in straight sections through (0, 0), (30, 20), (70, 20), (90, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 90 and v from 0 to 25; one square across is 10 s and one square up is 5 m/s; a graph is drawn in straight sections through (0, 0), (30, 20), (70, 20), (90, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"298\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,174 295,169 295,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"184\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"xt\" x=\"202\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"xt\" x=\"230\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"xt\" x=\"258\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"xt\" x=\"286\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">90</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"origin\" x=\"29\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,174 118,62 230,62 286,174\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"230\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"286\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(1150\\) m",
        "correct": false,
        "feedback": "Chose \\(1150\\) m. It takes the part from \\(t = 70\\) to \\(t = 80\\) as a triangle, ½ × \\(10 × 10 = 50\\), giving \\(300 + 800 + 50 = 1150\\); the speed only drops from \\(20\\) m/s to \\(10\\) m/s there, so that part is a trapezium, ½ × \\((20 + 10) × 10 = 150\\).",
        "misconceptionId": "G9-RATE:r6-A"
      },
      {
        "text": "\\(450\\) m",
        "correct": false,
        "feedback": "Chose \\(450\\) m. It leaves out the steady section: \\(300 + 150 = 450\\); between \\(t = 30\\) and \\(t = 70\\) the helicopter flies at \\(20\\) m/s, which adds \\(20 × 40 = 800\\) m.",
        "misconceptionId": "G9-INCOMPLETE:r6-B"
      },
      {
        "text": "\\(1400\\) m",
        "correct": false,
        "feedback": "Chose \\(1400\\) m. It uses the whole \\(20\\) s of the last section as the width, ½ × \\((20 + 10) × 20 = 300\\), giving \\(300 + 800 + 300 = 1400\\); only the \\(10\\) s from \\(t = 70\\) to \\(t = 80\\) count.",
        "misconceptionId": "G9-INCOMPLETE:r6-C"
      },
      {
        "text": "\\(1250\\) m",
        "correct": true,
        "feedback": "Correct. The first section gives ½ × \\(30 × 20 = 300\\) m and the steady section \\(40 × 20 = 800\\) m. The graph then falls by \\(20 ÷ 20 = 1\\) m/s², so at \\(t = 80\\) the speed is \\(20 − 1 × 10 = 10\\) m/s and that part is a trapezium: ½ × \\((20 + 10) × 10 = 150\\) m. Total distance = \\(300 + 800 + 150 = 1250\\) m."
      }
    ],
    "backward": "Earlier in this chapter D18 used the same skill, for finding the distance covered up to a given time.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:r6-A",
        "description": "Chose \\(1150\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — It takes the part from \\(t = 70\\) to \\(t = 80\\) as a triangle, ½ × \\(10 × 10 = 50\\), giving \\(300 + 800 + 50 = 1150\\); the speed only drops from \\(20\\) m/s to \\(10\\) m/s there, so that part is a trapezium, ½ × \\((20 + 10) × 10 = 150\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r6-B",
        "description": "Chose \\(450\\) m",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It leaves out the steady section: \\(300 + 150 = 450\\); between \\(t = 30\\) and \\(t = 70\\) the helicopter flies at \\(20\\) m/s, which adds \\(20 × 40 = 800\\) m.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r6-C",
        "description": "Chose \\(1400\\) m",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It uses the whole \\(20\\) s of the last section as the width, ½ × \\((20 + 10) × 20 = 300\\), giving \\(300 + 800 + 300 = 1400\\); only the \\(10\\) s from \\(t = 70\\) to \\(t = 80\\) count.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "A farmer has \\(20\\) m of fencing for three sides of a rectangular pen against a wall. With sides \\(x\\) m, the area is \\(A = x(20 − 2x)\\) m². What is the greatest area?",
    "options": [
      {
        "text": "\\(20\\) m²",
        "correct": false,
        "feedback": "Chose \\(20\\) m². That is the gradient at the start, \\(20\\); the greatest value is where the gradient is \\(0\\).",
        "misconceptionId": "G9-COMPARE:r7-A"
      },
      {
        "text": "\\(5\\) m²",
        "correct": false,
        "feedback": "Chose \\(5\\) m². That is the side \\(x\\) where it is greatest; put \\(x = 5\\) back into the formula.",
        "misconceptionId": "G9-COMPARE:r7-B"
      },
      {
        "text": "\\(10\\) m²",
        "correct": false,
        "feedback": "Chose \\(10\\) m². That is the length of the other side, \\(20 − 2 × 5\\); the question asks for the area.",
        "misconceptionId": "G9-WRONGQ:r7-C"
      },
      {
        "text": "\\(50\\) m²",
        "correct": true,
        "feedback": "Correct. \\(A = 20x − 2x^{2}\\), \\(\\frac{dA}{dx} = 20 − 4x = 0\\) gives \\(x = 5\\). \\(A = 5 × (20 − 10) = 50\\) m²."
      }
    ],
    "backward": "Earlier in this chapter D8 used the same skill, for finding a greatest value in a real situation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:r7-A",
        "description": "Chose \\(20\\) m²",
        "rootCause": "Values Not Actually Compared — That is the gradient at the start, \\(20\\); the greatest value is where the gradient is \\(0\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-COMPARE:r7-B",
        "description": "Chose \\(5\\) m²",
        "rootCause": "Values Not Actually Compared — That is the side \\(x\\) where it is greatest; put \\(x = 5\\) back into the formula.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-WRONGQ:r7-C",
        "description": "Chose \\(10\\) m²",
        "rootCause": "Wrong Value Reported — That is the length of the other side, \\(20 − 2 × 5\\); the question asks for the area.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "On a slip road, a tanker increases its speed steadily from \\(54\\) km/h to \\(72\\) km/h over \\(5\\) s. Find its acceleration in m/s².",
    "options": [
      {
        "text": "\\(1\\) m/s²",
        "correct": true,
        "feedback": "Correct. Change \\(72 − 54 = 18\\) km/h = \\(18 ÷ 3.6 = 5\\) m/s. Acceleration = \\(5 ÷ 5 = 1\\) m/s²."
      },
      {
        "text": "\\(7\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(7\\) m/s². It uses the sum of the speeds instead of the change: \\((54 + 72) ÷ 3.6 = 35\\) m/s, and \\(35 ÷ 5 = 7\\).",
        "misconceptionId": "G9-WRONGOP:r8-B"
      },
      {
        "text": "\\(\\frac{324}{25}\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(\\frac{324}{25}\\) m/s². It multiplies the change by \\(3.6\\); to change km/h to m/s, divide by \\(3.6\\).",
        "misconceptionId": "G9-RATE:r8-C"
      },
      {
        "text": "\\(\\frac{18}{5}\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(\\frac{18}{5}\\) m/s². It divides the change of \\(18\\) km/h by \\(5\\) s without changing units; \\(18\\) km/h ÷ \\(3.6 = 5\\) m/s.",
        "misconceptionId": "G9-RATE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter D23 used the same skill, for finding an acceleration from two speeds in km/h.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r8-B",
        "description": "Chose \\(7\\) m/s²",
        "rootCause": "Wrong Operation Substituted — It uses the sum of the speeds instead of the change: \\((54 + 72) ÷ 3.6 = 35\\) m/s, and \\(35 ÷ 5 = 7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-RATE:r8-C",
        "description": "Chose \\(\\frac{324}{25}\\) m/s²",
        "rootCause": "Rate Misread (Speed, Density, Average) — It multiplies the change by \\(3.6\\); to change km/h to m/s, divide by \\(3.6\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:r8-D",
        "description": "Chose \\(\\frac{18}{5}\\) m/s²",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides the change of \\(18\\) km/h by \\(5\\) s without changing units; \\(18\\) km/h ÷ \\(3.6 = 5\\) m/s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "Differentiate \\(y = −3x^{3} − 2x^{2} + 7x + 1\\) twice and find the second derivative at \\(x = 2\\).",
    "options": [
      {
        "text": "\\(\\frac{d^{2}y}{dx^{2}} = −40\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = −9x^{2} − 4x + 7\\), so \\(\\frac{d^{2}y}{dx^{2}} = −18x − 4\\). At \\(x = 2\\): \\(−40\\)."
      },
      {
        "text": "\\(\\frac{d^{2}y}{dx^{2}} = −17\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{d^{2}y}{dx^{2}} = −17\\). That is \\(y\\) at \\(x = 2\\); differentiate twice first.",
        "misconceptionId": "G9-DERIVATIVE:r9-B"
      },
      {
        "text": "\\(\\frac{d^{2}y}{dx^{2}} = −37\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{d^{2}y}{dx^{2}} = −37\\). That is \\(\\frac{dy}{dx}\\) at \\(x = 2\\); differentiate a second time.",
        "misconceptionId": "G9-DERIVATIVE:r9-C"
      },
      {
        "text": "\\(\\frac{d^{2}y}{dx^{2}} = −8\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{d^{2}y}{dx^{2}} = −8\\). It lowers each power by \\(2\\) without multiplying by the powers.",
        "misconceptionId": "G9-INDEX:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for differentiating twice, in D14.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DERIVATIVE:r9-B",
        "description": "Chose \\(\\frac{d^{2}y}{dx^{2}} = −17\\)",
        "rootCause": "Differentiation Rule Misapplied — That is \\(y\\) at \\(x = 2\\); differentiate twice first.",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      },
      {
        "misconceptionId": "G9-DERIVATIVE:r9-C",
        "description": "Chose \\(\\frac{d^{2}y}{dx^{2}} = −37\\)",
        "rootCause": "Differentiation Rule Misapplied — That is \\(\\frac{dy}{dx}\\) at \\(x = 2\\); differentiate a second time.",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      },
      {
        "misconceptionId": "G9-INDEX:r9-D",
        "description": "Chose \\(\\frac{d^{2}y}{dx^{2}} = −8\\)",
        "rootCause": "Exponent Rule Confused — It lowers each power by \\(2\\) without multiplying by the powers.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "The speed-time graph of a coach goes in straight lines from (\\(0\\), \\(0\\)) to (\\(8\\), \\(14\\)), to (\\(13\\), \\(14\\)), then to (\\(25\\), \\(0\\)) (t in s, \\(v\\) in m/s). Jay works out the total distance travelled. Step 1: speeding up: \\(8 × 14 = 112\\) m; Step 2: steady: \\(14 × 5 = 70\\) m; Step 3: slowing down: ½ × \\(12 × 14 = 84\\) m, so the distance is \\(112 + 70 + 84 = 266\\) m. Which step is the first one with a mistake?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 1 uses the wrong method: the first section is a triangle, so its area is ½ × \\(8 × 14 = 56\\).",
        "misconceptionId": "G9-INCOMPLETE:r10-A"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is right: it uses the length of the last section and adds the three areas. The first mistake is earlier, in Step 1: the first section is a triangle, so its area is ½ × \\(8 × 14 = 56\\).",
        "misconceptionId": "G9-WRONGOP:r10-B"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 1: the first section is a triangle, so its area is ½ × \\(8 × 14 = 56\\)."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is right: it uses the length of the steady section, \\(5\\) s. The first mistake is earlier, in Step 1: the first section is a triangle, so its area is ½ × \\(8 × 14 = 56\\).",
        "misconceptionId": "G9-STEP:r10-D"
      }
    ],
    "backward": "The same skill appeared earlier in this chapter, in D12, for finding the first mistake in a learner's distance working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r10-A",
        "description": "Chose There is no mistake",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Every calculation is done correctly, so checking only the arithmetic finds nothing; but Step 1 uses the wrong method: the first section is a triangle, so its area is ½ × \\(8 × 14 = 56\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:r10-B",
        "description": "Chose Step 3",
        "rootCause": "Wrong Operation Substituted — Step 3 is right: it uses the length of the last section and adds the three areas.",
        "remediation": "The first mistake is earlier, in Step 1: the first section is a triangle, so its area is ½ × \\(8 × 14 = 56\\)."
      },
      {
        "misconceptionId": "G9-STEP:r10-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is right: it uses the length of the steady section, \\(5\\) s.",
        "remediation": "The first mistake is earlier, in Step 1: the first section is a triangle, so its area is ½ × \\(8 × 14 = 56\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "How steep is the curve \\(y = (x − 2)(x − 3)\\) at \\(x = −4\\)? Give \\(\\frac{dy}{dx}\\).",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = −3\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = −3\\). The middle term has the wrong sign: expanded, \\(y = x^{2} − 5x + 6\\).",
        "misconceptionId": "G9-MIDDLE:r11-A"
      },
      {
        "text": "\\(\\frac{dy}{dx} = −13\\)",
        "correct": true,
        "feedback": "Correct. Expand: \\(y = x^{2} − 5x + 6\\). \\(\\frac{dy}{dx} = 2x − 5\\). At \\(x = −4\\): \\(−13\\)."
      },
      {
        "text": "\\(\\frac{dy}{dx} = −8\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = −8\\). It drops the middle term \\(−5x\\) when expanding, so \\(\\frac{dy}{dx} = 2x\\) only.",
        "misconceptionId": "G9-MIDDLE:r11-C"
      },
      {
        "text": "\\(\\frac{dy}{dx} = −7\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = −7\\). It keeps the constant \\(6\\) in \\(\\frac{dy}{dx}\\); a constant differentiates to \\(0\\).",
        "misconceptionId": "G9-DERIVATIVE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for expanding, differentiating and finding a gradient, in D21.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:r11-A",
        "description": "Chose \\(\\frac{dy}{dx} = −3\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — The middle term has the wrong sign: expanded, \\(y = x^{2} − 5x + 6\\).",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-MIDDLE:r11-C",
        "description": "Chose \\(\\frac{dy}{dx} = −8\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — It drops the middle term \\(−5x\\) when expanding, so \\(\\frac{dy}{dx} = 2x\\) only.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-DERIVATIVE:r11-D",
        "description": "Chose \\(\\frac{dy}{dx} = −7\\)",
        "rootCause": "Differentiation Rule Misapplied — It keeps the constant \\(6\\) in \\(\\frac{dy}{dx}\\); a constant differentiates to \\(0\\).",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "A cycle rickshaw's ride out from a market is drawn (t in minutes, \\(d\\) in km); the rider then rests at the far end before pedalling the same road back, which takes \\(70\\) minutes. Over the whole trip, rest included, the average speed works out at \\(6\\) km/h. How many minutes does the rest last?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 261 208\" width=\"261\" height=\"208\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 50 and d from 0 to 10; one square across is 10 min and one square up is 2 km; a graph is drawn in straight sections through (0, 0), (50, 8).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 50 and d from 0 to 10; one square across is 10 min and one square up is 2 km; a graph is drawn in straight sections through (0, 0), (50, 8).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"174\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"174\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"174\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"174\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"174\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"186\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,174 183,169 183,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"184\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (min)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (km)</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"29\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,174 174,62\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(160\\) minutes",
        "correct": false,
        "feedback": "Chose \\(160\\) minutes. That is how long the whole trip takes, \\(16 × 60 ÷ 6 = 160\\); take away the \\(50\\) minutes out and the \\(70\\) minutes back to leave the rest.",
        "misconceptionId": "G9-TIME:r12-A"
      },
      {
        "text": "\\(110\\) minutes",
        "correct": false,
        "feedback": "Chose \\(110\\) minutes. The ride back is missing from the subtraction: \\(160 − 50 = 110\\); the \\(70\\) minutes back come out of the \\(160\\) as well, so the rest is \\(160 − 50 − 70\\).",
        "misconceptionId": "G9-TIME:r12-B"
      },
      {
        "text": "\\(30\\) minutes",
        "correct": false,
        "feedback": "Chose \\(30\\) minutes. It reads the ride out as lasting \\(60\\) minutes, one grid line too far: \\(160 − 60 − 70 = 30\\); the graph ends at \\(50\\) minutes.",
        "misconceptionId": "G9-TIME:r12-C"
      },
      {
        "text": "\\(40\\) minutes",
        "correct": true,
        "feedback": "Correct. The graph gives \\(8\\) km in \\(50\\) minutes. The whole trip covers \\(8 + 8 = 16\\) km, so it lasts \\(16 × 60 ÷ 6 = 160\\) minutes. The rest is \\(160 − 50 − 70 = 40\\) minutes."
      }
    ],
    "backward": "Earlier in this chapter D5 used the same skill, for relating a whole journey's average speed to its parts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:r12-A",
        "description": "Chose \\(160\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — That is how long the whole trip takes, \\(16 × 60 ÷ 6 = 160\\); take away the \\(50\\) minutes out and the \\(70\\) minutes back to leave the rest.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:r12-B",
        "description": "Chose \\(110\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — The ride back is missing from the subtraction: \\(160 − 50 = 110\\); the \\(70\\) minutes back come out of the \\(160\\) as well, so the rest is \\(160 − 50 − 70\\).",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:r12-C",
        "description": "Chose \\(30\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It reads the ride out as lasting \\(60\\) minutes, one grid line too far: \\(160 − 60 − 70 = 30\\); the graph ends at \\(50\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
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
  title: "Rates of Change — Synthesis",
  subtitle: "Grade 9 · Level 3 · Synthesis",
  description: "Distance-time, conversion and speed-time graphs, acceleration, distance as the area under a speed-time graph, the gradient of a curve, derivatives and stationary points — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> In this diagnostic most questions join two ideas: you read a graph and then use it, find a speed and then work backwards, or differentiate and then solve. Before you calculate, decide what the question is really asking, then plan the order of your steps. There is no calculator and no time limit: the thinking is the point. Some questions show a graph on a grid. Read the scale on each axis first: one square is not always one unit, and the units (minutes or hours, km or m) are printed on the axes. Where a tangent is drawn, two points on it are marked so you can find its gradient.</p><p>A few questions show a learner's working: find the first step that is wrong. You will meet all six topics, mixed together.</p>",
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
