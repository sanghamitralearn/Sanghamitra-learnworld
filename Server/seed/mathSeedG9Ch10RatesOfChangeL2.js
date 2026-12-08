// Rates of Change — Grade 9, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch10-rates-of-change-level-2.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch10RatesOfChangeL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-10-rates-of-change";
const CHAPTER_NAME = "Rates of Change";
const LEVEL = 2;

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
    "question": "At a filling station, the price graph shows litres of petrol across and the cost in ₹ up. Read off the cost of \\(9\\) litres.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 376 628\" width=\"376\" height=\"628\" role=\"img\" aria-label=\"A coordinate grid with L from 0 to 11 and ₹ from 0 to 1100; one square across is 1 and one square up is 55; a graph is drawn in straight sections through (0, 0), (10, 1100).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with L from 0 to 11 and ₹ from 0 to 1100; one square across is 1 and one square up is 55; a graph is drawn in straight sections through (0, 0), (10, 1100).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"594\" x2=\"342\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"566\" x2=\"342\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"342\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"342\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"342\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"342\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"342\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"342\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"342\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"594\" x2=\"354\" y2=\"594\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,594 351,589 351,599\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"604\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"614\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">L</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">₹</text>\n<text class=\"xt\" x=\"62\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"570\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">55</text>\n<text class=\"yt\" x=\"29\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">110</text>\n<text class=\"yt\" x=\"29\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">165</text>\n<text class=\"yt\" x=\"29\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">220</text>\n<text class=\"yt\" x=\"29\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">275</text>\n<text class=\"yt\" x=\"29\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">330</text>\n<text class=\"yt\" x=\"29\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">385</text>\n<text class=\"yt\" x=\"29\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">440</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">495</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">550</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">605</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">660</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">715</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">770</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">825</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">880</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">935</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">990</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1045</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1100</text>\n<text class=\"origin\" x=\"29\" y=\"609\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,594 314,34\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"594\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"314\" cy=\"34\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "₹\\(990\\)",
        "correct": true,
        "feedback": "Correct. Up from \\(9\\) to the line, then across: ₹\\(990\\) (each square up is ₹\\(55\\))."
      },
      {
        "text": "₹\\(1100\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1100\\). It reads the graph at \\(10\\), the next grid line along, not at \\(9\\).",
        "misconceptionId": "G9-GRAPHREAD:w1-B"
      },
      {
        "text": "₹\\(1045\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1045\\). It reads one grid line too high; each square up is \\(55\\), and the line is at \\(990\\).",
        "misconceptionId": "G9-GRAPHREAD:w1-C"
      },
      {
        "text": "₹\\(495\\)",
        "correct": false,
        "feedback": "Chose ₹\\(495\\). It takes each square up as \\(\\frac{55}{2}\\) instead of \\(55\\): \\(18\\) squares × \\(\\frac{55}{2} = 495\\).",
        "misconceptionId": "G9-WRONGOP:w1-D"
      }
    ],
    "retryHint": "Go up from the given amount to the line, then across, using the scale.",
    "backward": "Reading values from a graph with a scale, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHREAD:w1-B",
        "description": "Chose ₹\\(1100\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads the graph at \\(10\\), the next grid line along, not at \\(9\\).",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w1-C",
        "description": "Chose ₹\\(1045\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads one grid line too high; each square up is \\(55\\), and the line is at \\(990\\).",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-WRONGOP:w1-D",
        "description": "Chose ₹\\(495\\)",
        "rootCause": "Wrong Operation Substituted — It takes each square up as \\(\\frac{55}{2}\\) instead of \\(55\\): \\(18\\) squares × \\(\\frac{55}{2} = 495\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "At which of the marked points P, Q, R, S is the curve \\(y = x^{3} − 2x^{2} − 4x − 1\\) rising most steeply?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 208 712\" width=\"208\" height=\"712\" role=\"img\" aria-label=\"A coordinate grid with x from −1 to 4 and y from −10 to 13; point P at (0, −1); point Q at (1, −6); point R at (2, −9); point S at (3, −4); the curve y = x³ − 2x² − 4x − 1 is drawn for x from −1 to 3.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −1 to 4 and y from −10 to 13; point P at (0, −1); point Q at (1, −6); point R at (2, −9); point S at (3, −4); the curve y = x³ − 2x² − 4x − 1 is drawn for x from −1 to 3.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"678\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"678\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"678\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"678\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"678\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"678\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"678\" x2=\"174\" y2=\"678\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"650\" x2=\"174\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"622\" x2=\"174\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"594\" x2=\"174\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"566\" x2=\"174\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"174\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"174\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"174\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"174\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"174\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"174\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"174\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"174\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"174\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"174\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"174\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"398\" x2=\"186\" y2=\"398\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,398 183,393 183,403\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"688\" x2=\"62\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,16 57,25 67,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"418\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"72\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"682\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−10</text>\n<text class=\"yt\" x=\"57\" y=\"654\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"57\" y=\"626\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"57\" y=\"598\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"57\" y=\"570\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"57\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"57\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"57\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"57\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"57\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"57\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"57\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"57\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"57\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"57\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13</text>\n<text class=\"origin\" x=\"57\" y=\"413\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,398.00 34.70,395.99 35.40,394.15 36.10,392.48 36.80,390.97 37.50,389.63 38.20,388.46 38.90,387.44 39.60,386.58 40.30,385.87 41.00,385.31 41.70,384.91 42.40,384.64 43.10,384.53 43.80,384.55 44.50,384.71 45.20,385.01 45.90,385.44 46.60,386.00 47.30,386.69 48.00,387.50 48.70,388.44 49.40,389.49 50.10,390.66 50.80,391.95 51.50,393.35 52.20,394.86 52.90,396.48 53.60,398.20 54.30,400.02 55.00,401.94 55.70,403.95 56.40,406.06 57.10,408.27 57.80,410.55 58.50,412.93 59.20,415.39 59.90,417.93 60.60,420.54 61.30,423.24 62.00,426.00 62.70,428.83 63.40,431.74 64.10,434.70 64.80,437.73 65.50,440.82 66.20,443.97 66.90,447.16 67.60,450.42 68.30,453.72 69.00,457.06 69.70,460.45 70.40,463.88 71.10,467.35 71.80,470.86 72.50,474.40 73.20,477.97 73.90,481.57 74.60,485.19 75.30,488.83 76.00,492.50 76.70,496.18 77.40,499.88 78.10,503.59 78.80,507.31 79.50,511.04 80.20,514.77 80.90,518.50 81.60,522.24 82.30,525.96 83.00,529.69 83.70,533.40 84.40,537.10 85.10,540.79 85.80,544.46 86.50,548.12 87.20,551.75 87.90,555.35 88.60,558.93 89.30,562.48 90.00,566.00 90.70,569.48 91.40,572.93 92.10,576.33 92.80,579.69 93.50,583.01 94.20,586.28 94.90,589.49 95.60,592.66 96.30,595.76 97.00,598.81 97.70,601.80 98.40,604.72 99.10,607.58 99.80,610.37 100.50,613.09 101.20,615.73 101.90,618.29 102.60,620.78 103.30,623.18 104.00,625.50 104.70,627.73 105.40,629.87 106.10,631.92 106.80,633.87 107.50,635.73 108.20,637.48 108.90,639.13 109.60,640.68 110.30,642.11 111.00,643.44 111.70,644.65 112.40,645.74 113.10,646.72 113.80,647.57 114.50,648.30 115.20,648.91 115.90,649.38 116.60,649.72 117.30,649.93 118.00,650.00 118.70,649.93 119.40,649.72 120.10,649.36 120.80,648.85 121.50,648.20 122.20,647.39 122.90,646.42 123.60,645.30 124.30,644.01 125.00,642.56 125.70,640.95 126.40,639.16 127.10,637.21 127.80,635.08 128.50,632.77 129.20,630.29 129.90,627.62 130.60,624.77 131.30,621.73 132.00,618.50 132.70,615.08 133.40,611.46 134.10,607.65 134.80,603.63 135.50,599.41 136.20,594.99 136.90,590.36 137.60,585.52 138.30,580.46 139.00,575.19 139.70,569.70 140.40,563.98 141.10,558.05 141.80,551.88 142.50,545.49 143.20,538.87 143.90,532.01 144.60,524.91 145.30,517.58 146.00,510.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"62\" cy=\"426\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"69\" y=\"418\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"90\" cy=\"566\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"97\" y=\"558\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"118\" cy=\"650\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"642\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n<circle class=\"pt\" id=\"pt-S\" cx=\"146\" cy=\"510\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"502\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "Q",
        "correct": false,
        "feedback": "Chose Q. The curve is steep there but falling, so the gradient is negative.",
        "misconceptionId": "G9-SIGN:w2-A"
      },
      {
        "text": "S",
        "correct": true,
        "feedback": "Correct. The curve rises most steeply at S: the greatest gradient."
      },
      {
        "text": "P",
        "correct": false,
        "feedback": "Chose P. That is the highest of the four points; the gradient measures how steep the curve is there, not how high it is.",
        "misconceptionId": "G9-GRADIENT:w2-C"
      },
      {
        "text": "R",
        "correct": false,
        "feedback": "Chose R. The curve is flat there: the gradient is \\(0\\).",
        "misconceptionId": "G9-GRADIENT:w2-D"
      }
    ],
    "retryHint": "Imagine the tangent at each point and compare how steep it is, and which way it goes.",
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w2-A",
        "description": "Chose Q",
        "rootCause": "Sign Error (Negative Numbers) — The curve is steep there but falling, so the gradient is negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-GRADIENT:w2-C",
        "description": "Chose P",
        "rootCause": "Gradient of a Graph Misread — That is the highest of the four points; the gradient measures how steep the curve is there, not how high it is.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-GRADIENT:w2-D",
        "description": "Chose R",
        "rootCause": "Gradient of a Graph Misread — The curve is flat there: the gradient is \\(0\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "In which section of a van's speed-time graph (A to B, B to C, C to D, D to E; t in s, \\(v\\) in m/s) is it speeding up fastest?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 208\" width=\"410\" height=\"208\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 11 and v from 0 to 5; point A at (0, 0); point B at (3, 3); point C at (5, 4); point D at (9, 4); point E at (11, 0); a graph is drawn in straight sections through (0, 0), (3, 3), (5, 4), (9, 4), (11, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 11 and v from 0 to 5; point A at (0, 0); point B at (3, 3); point C at (5, 4); point D at (9, 4); point E at (11, 0); a graph is drawn in straight sections through (0, 0), (3, 3), (5, 4), (9, 4), (11, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"354\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,174 351,169 351,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"184\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"29\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,174 118,90 174,62 286,62 342,174\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"90\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"286\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"342\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"34\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"27\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"118\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"82\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"174\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"54\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"286\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"279\" y=\"54\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n<circle class=\"pt\" id=\"pt-E\" cx=\"342\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"335\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">E</text>\n</svg></div>",
    "options": [
      {
        "text": "B to C",
        "correct": false,
        "feedback": "Chose B to C. It reaches the highest speed, but it gains \\(1\\) m/s in \\(2\\) s; A to B gains \\(3\\) m/s in \\(3\\) s.",
        "misconceptionId": "G9-RATE:w3-A"
      },
      {
        "text": "D to E",
        "correct": false,
        "feedback": "Chose D to E. That section is steepest but falling: the van is slowing down there, not speeding up.",
        "misconceptionId": "G9-GRADIENT:w3-B"
      },
      {
        "text": "A to B",
        "correct": true,
        "feedback": "Correct. The steepest rising section has the greatest acceleration: A to B, \\(3\\) m/s in \\(3\\) s."
      },
      {
        "text": "C to D",
        "correct": false,
        "feedback": "Chose C to D. It is the longest section, but acceleration is how fast the speed changes: A to B gains \\(3\\) m/s in \\(3\\) s.",
        "misconceptionId": "G9-RATE:w3-D"
      }
    ],
    "retryHint": "The steepest rising section has the greatest acceleration.",
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:w3-A",
        "description": "Chose B to C",
        "rootCause": "Rate Misread (Speed, Density, Average) — It reaches the highest speed, but it gains \\(1\\) m/s in \\(2\\) s; A to B gains \\(3\\) m/s in \\(3\\) s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-GRADIENT:w3-B",
        "description": "Chose D to E",
        "rootCause": "Gradient of a Graph Misread — That section is steepest but falling: the van is slowing down there, not speeding up.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-RATE:w3-D",
        "description": "Chose C to D",
        "rootCause": "Rate Misread (Speed, Density, Average) — It is the longest section, but acceleration is how fast the speed changes: A to B gains \\(3\\) m/s in \\(3\\) s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "The volume of water in a tank is \\(V = 9h^{3}\\) cm³ when the depth is h cm. Find \\(\\frac{dV}{dh}\\), in cm² per cm.",
    "options": [
      {
        "text": "\\(\\frac{dV}{dh} = 27h^{2}\\)",
        "correct": true,
        "feedback": "Correct. Multiply by the power: \\(3 × 9 = 27\\). Lower the power by \\(1\\): h². So \\(\\frac{dV}{dh} = 27h^{2}\\)."
      },
      {
        "text": "\\(\\frac{dV}{dh} = 27h^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dV}{dh} = 27h^{3}\\). It multiplies by the power, \\(3 × 9 = 27\\), but keeps h³; the power also goes down by \\(1\\), to h².",
        "misconceptionId": "G9-INDEX:w4-B"
      },
      {
        "text": "\\(\\frac{dV}{dh} = 9h\\)⁴",
        "correct": false,
        "feedback": "Chose \\(\\frac{dV}{dh} = 9h\\)⁴. It raises the power to \\(4\\); differentiating lowers the power by \\(1\\).",
        "misconceptionId": "G9-INDEX:w4-C"
      },
      {
        "text": "\\(\\frac{dV}{dh} = 18h^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dV}{dh} = 18h^{2}\\). It multiplies by the new power, \\(2 × 9 = 18\\); multiply by the old power \\(3\\).",
        "misconceptionId": "G9-INDEX:w4-D"
      }
    ],
    "retryHint": "The letters change, the rule does not: multiply by the power, lower it by \\(1\\).",
    "backward": "Indices, including negative indices, from Chapter 1 (Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w4-B",
        "description": "Chose \\(\\frac{dV}{dh} = 27h^{3}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies by the power, \\(3 × 9 = 27\\), but keeps h³; the power also goes down by \\(1\\), to h².",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:w4-C",
        "description": "Chose \\(\\frac{dV}{dh} = 9h\\)⁴",
        "rootCause": "Exponent Rule Confused — It raises the power to \\(4\\); differentiating lowers the power by \\(1\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:w4-D",
        "description": "Chose \\(\\frac{dV}{dh} = 18h^{2}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies by the new power, \\(2 × 9 = 18\\); multiply by the old power \\(3\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "A jeep speeds up from rest. Using its speed-time graph (t s, \\(v\\) m/s), how far does it travel in that first section?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 354 320\" width=\"354\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 18 and v from 0 to 9; one square across is 2 s and one square up is 1 m/s; a graph is drawn in straight sections through (0, 0), (4, 8), (14, 8), (18, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 18 and v from 0 to 9; one square across is 2 s and one square up is 1 m/s; a graph is drawn in straight sections through (0, 0), (4, 8), (14, 8), (18, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"286\" x2=\"298\" y2=\"286\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,286 295,281 295,291\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"296\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"306\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"90\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"118\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"146\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"174\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"202\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"xt\" x=\"230\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"xt\" x=\"258\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"xt\" x=\"286\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"origin\" x=\"29\" y=\"301\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,286 90,62 230,62 286,286\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"286\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"230\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"286\" cy=\"286\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(32\\) m",
        "correct": false,
        "feedback": "Chose \\(32\\) m. It works out \\(8 × 4 = 32\\), the rectangle; the area under the sloping line is a triangle, so halve it.",
        "misconceptionId": "G9-ARITH:w5-A"
      },
      {
        "text": "\\(16\\) m",
        "correct": true,
        "feedback": "Correct. The area is a triangle: ½ × \\(4 × 8 = 16\\) m."
      },
      {
        "text": "\\(4\\) m",
        "correct": false,
        "feedback": "Chose \\(4\\) m. That is the average speed, \\(8 ÷ 2 = 4\\) m/s; multiply it by the \\(4\\) s.",
        "misconceptionId": "G9-RATE:w5-C"
      },
      {
        "text": "\\(12\\) m",
        "correct": false,
        "feedback": "Chose \\(12\\) m. It adds \\(8\\) and \\(4\\); the distance is ½ × base × height of the triangle.",
        "misconceptionId": "G9-WRONGOP:w5-D"
      }
    ],
    "retryHint": "Distance is the area of the triangle: ½ × base × height.",
    "backward": "The area of rectangles, triangles and trapezia, from earlier years.",
    "forward": "In a later chapter (Chapter 16) the areas of other shapes are found.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ARITH:w5-A",
        "description": "Chose \\(32\\) m",
        "rootCause": "Computation Error — It works out \\(8 × 4 = 32\\), the rectangle; the area under the sloping line is a triangle, so halve it.",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G9-RATE:w5-C",
        "description": "Chose \\(4\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the average speed, \\(8 ÷ 2 = 4\\) m/s; multiply it by the \\(4\\) s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-WRONGOP:w5-D",
        "description": "Chose \\(12\\) m",
        "rootCause": "Wrong Operation Substituted — It adds \\(8\\) and \\(4\\); the distance is ½ × base × height of the triangle.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "For a curve, \\(\\frac{dy}{dx} = 1.1\\) at \\(x = −4.1\\), \\(\\frac{dy}{dx} = 0\\) at \\(x = −4\\) and \\(\\frac{dy}{dx} = −0.8\\) at \\(x = −3.9\\). What kind of point is the curve at \\(x = −4\\)?",
    "options": [
      {
        "text": "a maximum",
        "correct": true,
        "feedback": "Correct. The gradient is positive, then \\(0\\), then negative: the curve goes up and then down, so the answer is a maximum."
      },
      {
        "text": "neither: the gradient does not change sign",
        "correct": false,
        "feedback": "Chose neither: the gradient does not change sign. The gradient changes sign, from positive to negative, so the curve turns there.",
        "misconceptionId": "G9-SIGN:w6-B"
      },
      {
        "text": "a minimum",
        "correct": false,
        "feedback": "Chose a minimum. The gradient is positive and then negative: the curve goes up and then down, so it is a maximum.",
        "misconceptionId": "G9-SIGN:w6-C"
      },
      {
        "text": "a stationary point, but the kind cannot be told from this",
        "correct": false,
        "feedback": "Chose a stationary point, but the kind cannot be told from this. The sign of the gradient on each side is enough: positive and then negative is a maximum.",
        "misconceptionId": "G9-SIGN:w6-D"
      }
    ],
    "retryHint": "Negative then positive gradient: a minimum; positive then negative: a maximum.",
    "backward": "Graphs of curves and their turning points, from Chapter 9 (Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w6-B",
        "description": "Chose neither: the gradient does not change sign",
        "rootCause": "Sign Error (Negative Numbers) — The gradient changes sign, from positive to negative, so the curve turns there.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:w6-C",
        "description": "Chose a minimum",
        "rootCause": "Sign Error (Negative Numbers) — The gradient is positive and then negative: the curve goes up and then down, so it is a maximum.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:w6-D",
        "description": "Chose a stationary point, but the kind cannot be told from this",
        "rootCause": "Sign Error (Negative Numbers) — The sign of the gradient on each side is enough: positive and then negative is a maximum.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "A tank is topped up and then drained. The curve h = −\\(t^{2} + 2t + 3\\) models the depth h m of water in it t minutes after the inlet opens. When is the gradient of the curve \\(0\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 152 208\" width=\"152\" height=\"208\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 3 and h from 0 to 5; the curve h = −t² + 2t + 3 is drawn for t from 0 to 3.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 3 and h from 0 to 5; the curve h = −t² + 2t + 3 is drawn for t from 0 to 3.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"118\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"118\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"118\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"118\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"118\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"118\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"130\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"136,174 127,169 127,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"184\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"134\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">h</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"29\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,90.00 34.70,88.62 35.40,87.27 36.10,85.96 36.80,84.68 37.50,83.44 38.20,82.23 38.90,81.06 39.60,79.92 40.30,78.82 41.00,77.75 41.70,76.72 42.40,75.72 43.10,74.76 43.80,73.83 44.50,72.94 45.20,72.08 45.90,71.26 46.60,70.47 47.30,69.72 48.00,69.00 48.70,68.32 49.40,67.67 50.10,67.06 50.80,66.48 51.50,65.94 52.20,65.43 52.90,64.96 53.60,64.52 54.30,64.12 55.00,63.75 55.70,63.42 56.40,63.12 57.10,62.86 57.80,62.63 58.50,62.44 59.20,62.28 59.90,62.16 60.60,62.07 61.30,62.02 62.00,62.00 62.70,62.02 63.40,62.07 64.10,62.16 64.80,62.28 65.50,62.44 66.20,62.63 66.90,62.86 67.60,63.12 68.30,63.42 69.00,63.75 69.70,64.12 70.40,64.52 71.10,64.96 71.80,65.43 72.50,65.94 73.20,66.48 73.90,67.06 74.60,67.67 75.30,68.32 76.00,69.00 76.70,69.72 77.40,70.47 78.10,71.26 78.80,72.08 79.50,72.94 80.20,73.83 80.90,74.76 81.60,75.72 82.30,76.72 83.00,77.75 83.70,78.82 84.40,79.92 85.10,81.06 85.80,82.23 86.50,83.44 87.20,84.68 87.90,85.96 88.60,87.27 89.30,88.62 90.00,90.00 90.70,91.42 91.40,92.87 92.10,94.36 92.80,95.88 93.50,97.44 94.20,99.03 94.90,100.66 95.60,102.32 96.30,104.02 97.00,105.75 97.70,107.52 98.40,109.32 99.10,111.16 99.80,113.03 100.50,114.94 101.20,116.88 101.90,118.86 102.60,120.87 103.30,122.92 104.00,125.00 104.70,127.12 105.40,129.27 106.10,131.46 106.80,133.68 107.50,135.94 108.20,138.23 108.90,140.56 109.60,142.92 110.30,145.32 111.00,147.75 111.70,150.22 112.40,152.72 113.10,155.26 113.80,157.83 114.50,160.44 115.20,163.08 115.90,165.76 116.60,168.47 117.30,171.22 118.00,174.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(t = 4\\)",
        "correct": false,
        "feedback": "Chose \\(t = 4\\). That is the height at the turning point; the question asks for the time.",
        "misconceptionId": "G9-WRONGQ:w7-A"
      },
      {
        "text": "\\(t = 1\\)",
        "correct": true,
        "feedback": "Correct. The tangent is flat at the turning point of the curve, at \\(t = 1\\)."
      },
      {
        "text": "\\(t = 3\\)",
        "correct": false,
        "feedback": "Chose \\(t = 3\\). That is the starting depth, the value of h at \\(t = 0\\); the question asks for the time of the turning point.",
        "misconceptionId": "G9-WRONGQ:w7-C"
      },
      {
        "text": "\\(t = 2\\)",
        "correct": false,
        "feedback": "Chose \\(t = 2\\). That is one grid line past the turning point, \\(t = 1\\).",
        "misconceptionId": "G9-GRAPHREAD:w7-D"
      }
    ],
    "retryHint": "The gradient is zero at the turning point, where the tangent is flat.",
    "backward": "Graphs of curves and their turning points, from Chapter 9 (Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w7-A",
        "description": "Chose \\(t = 4\\)",
        "rootCause": "Wrong Value Reported — That is the height at the turning point; the question asks for the time.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGQ:w7-C",
        "description": "Chose \\(t = 3\\)",
        "rootCause": "Wrong Value Reported — That is the starting depth, the value of h at \\(t = 0\\); the question asks for the time of the turning point.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w7-D",
        "description": "Chose \\(t = 2\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — That is one grid line past the turning point, \\(t = 1\\).",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "The cost of making \\(x\\) lamps is C = \\(800x + 3600\\) rupees. Find \\(\\frac{dC}{dx}\\), the extra cost for each extra lamp.",
    "options": [
      {
        "text": "\\(\\frac{dC}{dx} = 3600\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dC}{dx} = 3600\\). That is the constant term, which differentiates to \\(0\\); the gradient comes from the \\(800x\\) term.",
        "misconceptionId": "G9-DEGREE:w8-A"
      },
      {
        "text": "\\(\\frac{dC}{dx} = 4400\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dC}{dx} = 4400\\). It adds the constant: \\(800 + 3600\\); a constant on its own differentiates to \\(0\\).",
        "misconceptionId": "G9-PARTIAL:w8-B"
      },
      {
        "text": "\\(\\frac{dC}{dx} = 0\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dC}{dx} = 0\\). Only the constant gives \\(0\\); \\(800x\\) differentiates to \\(800\\).",
        "misconceptionId": "G9-INCOMPLETE:w8-C"
      },
      {
        "text": "\\(\\frac{dC}{dx} = 800\\)",
        "correct": true,
        "feedback": "Correct. \\(800x\\) differentiates to \\(800\\) and the constant \\(3600\\) to \\(0\\), so the answer is \\(800\\)."
      }
    ],
    "retryHint": "mx differentiates to m; a constant differentiates to \\(0\\).",
    "backward": "The equation \\(y\\) = mx + c of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:w8-A",
        "description": "Chose \\(\\frac{dC}{dx} = 3600\\)",
        "rootCause": "Coefficient, Term or Degree Misread — That is the constant term, which differentiates to \\(0\\); the gradient comes from the \\(800x\\) term.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-PARTIAL:w8-B",
        "description": "Chose \\(\\frac{dC}{dx} = 4400\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It adds the constant: \\(800 + 3600\\); a constant on its own differentiates to \\(0\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w8-C",
        "description": "Chose \\(\\frac{dC}{dx} = 0\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Only the constant gives \\(0\\); \\(800x\\) differentiates to \\(800\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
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
    "question": "A ruler is laid along the curve \\(y = x^{2} − 4x + 5\\) so that it just touches it at \\(x = 3\\); the ruler's edge passes through A(\\(3\\), \\(2\\)) and B(\\(6\\), \\(8\\)). Find the gradient of the curve at that point.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 488\" width=\"320\" height=\"488\" role=\"img\" aria-label=\"A coordinate grid with x from −1 to 8 and y from −1 to 14; point A at (3, 2); point B at (6, 8); the curve y = x² − 4x + 5 is drawn for x from −1 to 5; a straight line touching the curve at x = 3 passes through (3, 2) and (6, 8).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −1 to 8 and y from −1 to 14; point A at (3, 2); point B at (6, 8); the curve y = x² − 4x + 5 is drawn for x from −1 to 5; a straight line touching the curve at x = 3 passes through (3, 2) and (6, 8).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"286\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"286\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"286\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"426\" x2=\"298\" y2=\"426\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,426 295,421 295,431\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"464\" x2=\"62\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,16 57,25 67,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"446\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"72\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"230\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"258\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"286\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"57\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"57\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"57\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"57\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"57\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"57\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13</text>\n<text class=\"yt\" x=\"57\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"origin\" x=\"57\" y=\"441\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,146.00 34.70,150.18 35.40,154.33 36.10,158.44 36.80,162.52 37.50,166.56 38.20,170.57 38.90,174.54 39.60,178.48 40.30,182.38 41.00,186.25 41.70,190.08 42.40,193.88 43.10,197.64 43.80,201.37 44.50,205.06 45.20,208.72 45.90,212.34 46.60,215.93 47.30,219.48 48.00,223.00 48.70,226.48 49.40,229.93 50.10,233.34 50.80,236.72 51.50,240.06 52.20,243.37 52.90,246.64 53.60,249.88 54.30,253.08 55.00,256.25 55.70,259.38 56.40,262.48 57.10,265.54 57.80,268.57 58.50,271.56 59.20,274.52 59.90,277.44 60.60,280.33 61.30,283.18 62.00,286.00 62.70,288.78 63.40,291.53 64.10,294.24 64.80,296.92 65.50,299.56 66.20,302.17 66.90,304.74 67.60,307.28 68.30,309.78 69.00,312.25 69.70,314.68 70.40,317.08 71.10,319.44 71.80,321.77 72.50,324.06 73.20,326.32 73.90,328.54 74.60,330.73 75.30,332.88 76.00,335.00 76.70,337.08 77.40,339.13 78.10,341.14 78.80,343.12 79.50,345.06 80.20,346.97 80.90,348.84 81.60,350.68 82.30,352.48 83.00,354.25 83.70,355.98 84.40,357.68 85.10,359.34 85.80,360.97 86.50,362.56 87.20,364.12 87.90,365.64 88.60,367.13 89.30,368.58 90.00,370.00 90.70,371.38 91.40,372.73 92.10,374.04 92.80,375.32 93.50,376.56 94.20,377.77 94.90,378.94 95.60,380.08 96.30,381.18 97.00,382.25 97.70,383.28 98.40,384.28 99.10,385.24 99.80,386.17 100.50,387.06 101.20,387.92 101.90,388.74 102.60,389.53 103.30,390.28 104.00,391.00 104.70,391.68 105.40,392.33 106.10,392.94 106.80,393.52 107.50,394.06 108.20,394.57 108.90,395.04 109.60,395.48 110.30,395.88 111.00,396.25 111.70,396.58 112.40,396.88 113.10,397.14 113.80,397.37 114.50,397.56 115.20,397.72 115.90,397.84 116.60,397.93 117.30,397.98 118.00,398.00 118.70,397.98 119.40,397.93 120.10,397.84 120.80,397.72 121.50,397.56 122.20,397.37 122.90,397.14 123.60,396.88 124.30,396.58 125.00,396.25 125.70,395.88 126.40,395.48 127.10,395.04 127.80,394.57 128.50,394.06 129.20,393.52 129.90,392.94 130.60,392.33 131.30,391.68 132.00,391.00 132.70,390.28 133.40,389.53 134.10,388.74 134.80,387.92 135.50,387.06 136.20,386.17 136.90,385.24 137.60,384.28 138.30,383.28 139.00,382.25 139.70,381.18 140.40,380.08 141.10,378.94 141.80,377.77 142.50,376.56 143.20,375.32 143.90,374.04 144.60,372.73 145.30,371.38 146.00,370.00 146.70,368.58 147.40,367.13 148.10,365.64 148.80,364.12 149.50,362.56 150.20,360.97 150.90,359.34 151.60,357.68 152.30,355.98 153.00,354.25 153.70,352.48 154.40,350.68 155.10,348.84 155.80,346.97 156.50,345.06 157.20,343.12 157.90,341.14 158.60,339.13 159.30,337.08 160.00,335.00 160.70,332.88 161.40,330.73 162.10,328.54 162.80,326.32 163.50,324.06 164.20,321.77 164.90,319.44 165.60,317.08 166.30,314.68 167.00,312.25 167.70,309.78 168.40,307.28 169.10,304.74 169.80,302.17 170.50,299.56 171.20,296.92 171.90,294.24 172.60,291.53 173.30,288.78 174.00,286.00 174.70,283.18 175.40,280.33 176.10,277.44 176.80,274.52 177.50,271.56 178.20,268.57 178.90,265.54 179.60,262.48 180.30,259.38 181.00,256.25 181.70,253.08 182.40,249.88 183.10,246.64 183.80,243.37 184.50,240.06 185.20,236.72 185.90,233.34 186.60,229.93 187.30,226.48 188.00,223.00 188.70,219.48 189.40,215.93 190.10,212.34 190.80,208.72 191.50,205.06 192.20,201.37 192.90,197.64 193.60,193.88 194.30,190.08 195.00,186.25 195.70,182.38 196.40,178.48 197.10,174.54 197.80,170.57 198.50,166.56 199.20,162.52 199.90,158.44 200.60,154.33 201.30,150.18 202.00,146.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"104\" y1=\"454\" x2=\"286\" y2=\"90\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"146\" cy=\"370\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"388\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"230\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"220\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "gradient = \\(2\\)",
        "correct": true,
        "feedback": "Correct. From A to B the rise is \\(8 − 2 = 6\\) and the run is \\(6 − 3 = 3\\). Gradient = \\(6 ÷ 3 = 2\\)."
      },
      {
        "text": "gradient = \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose gradient = \\(\\frac{1}{2}\\). It divides the run \\(3\\) by the rise \\(6\\); gradient = rise ÷ run = \\(6 ÷ 3\\).",
        "misconceptionId": "G9-WRONGOP:d1-B"
      },
      {
        "text": "gradient = \\(\\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose gradient = \\(\\frac{4}{3}\\). It divides \\(8\\) by \\(6\\), the coordinates of B, as if the tangent passed through (\\(0\\), \\(0\\)); use the change from A to B.",
        "misconceptionId": "G9-WRONGOP:d1-C"
      },
      {
        "text": "gradient = \\(6\\)",
        "correct": false,
        "feedback": "Chose gradient = \\(6\\). That is the rise from A to B, \\(6\\); the run is \\(3\\), so divide: \\(6 ÷ 3 = 2\\).",
        "misconceptionId": "G9-GRADIENT:d1-D"
      }
    ],
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d1-B",
        "description": "Chose gradient = \\(\\frac{1}{2}\\)",
        "rootCause": "Wrong Operation Substituted — It divides the run \\(3\\) by the rise \\(6\\); gradient = rise ÷ run = \\(6 ÷ 3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:d1-C",
        "description": "Chose gradient = \\(\\frac{4}{3}\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(8\\) by \\(6\\), the coordinates of B, as if the tangent passed through (\\(0\\), \\(0\\)); use the change from A to B.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-GRADIENT:d1-D",
        "description": "Chose gradient = \\(6\\)",
        "rootCause": "Gradient of a Graph Misread — That is the rise from A to B, \\(6\\); the run is \\(3\\), so divide: \\(6 ÷ 3 = 2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "A trekker's distance-time graph is drawn with the distance in metres and the time in minutes. What is the trekker's greatest speed on the journey, in km/h?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 345 208\" width=\"345\" height=\"208\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 24 and d from 0 to 1000; one square across is 3 min and one square up is 200 m; a graph is drawn in straight sections through (0, 0), (6, 400), (12, 400), (24, 1000).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 24 and d from 0 to 1000; one square across is 3 min and one square up is 200 m; a graph is drawn in straight sections through (0, 0), (6, 400), (12, 400), (24, 1000).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"270\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,174 267,169 267,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"184\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (min)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (m)</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"xt\" x=\"202\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"xt\" x=\"230\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">21</text>\n<text class=\"xt\" x=\"258\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">200</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">400</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">600</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">800</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1000</text>\n<text class=\"origin\" x=\"29\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,174 90,118 146,118 258,34\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"118\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"118\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"34\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(3\\) km/h",
        "correct": false,
        "feedback": "Chose \\(3\\) km/h. It picks the part that covers the most ground, \\(600\\) m in \\(12\\) minutes: \\(\\frac{3}{5} × 60 ÷ 12 = 3\\); the greatest speed is on the steepest part, not the longest one.",
        "misconceptionId": "G9-RATE:d2-A"
      },
      {
        "text": "\\(\\frac{5}{2}\\) km/h",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{2}\\) km/h. It uses the whole journey, \\(1000\\) m in \\(24\\) minutes: \\(1 × 60 ÷ 24 = \\frac{5}{2}\\); that is the average speed, and the rest in the middle drags it below every moving part.",
        "misconceptionId": "G9-RATE:d2-B"
      },
      {
        "text": "\\(4\\) km/h",
        "correct": true,
        "feedback": "Correct. The first part is the steepest: \\(400\\) m in \\(6\\) minutes. In kilometres that is \\(\\frac{2}{5}\\) km, so the speed is \\(\\frac{2}{5} × 60 ÷ 6 = 4\\) km/h."
      },
      {
        "text": "\\(\\frac{20}{3}\\) km/h",
        "correct": false,
        "feedback": "Chose \\(\\frac{20}{3}\\) km/h. It writes \\(6\\) minutes as \\(0.06\\) hours, as if an hour had \\(100\\) minutes: \\(\\frac{2}{5} ÷ 0.06 = \\frac{20}{3}\\); \\(6\\) minutes is \\(\\frac{1}{10}\\) hour.",
        "misconceptionId": "G9-TIME:d2-D"
      }
    ],
    "backward": "Speed = distance ÷ time and changing units, from Chapter 5 (Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d2-A",
        "description": "Chose \\(3\\) km/h",
        "rootCause": "Rate Misread (Speed, Density, Average) — It picks the part that covers the most ground, \\(600\\) m in \\(12\\) minutes: \\(\\frac{3}{5} × 60 ÷ 12 = 3\\); the greatest speed is on the steepest part, not the longest one.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d2-B",
        "description": "Chose \\(\\frac{5}{2}\\) km/h",
        "rootCause": "Rate Misread (Speed, Density, Average) — It uses the whole journey, \\(1000\\) m in \\(24\\) minutes: \\(1 × 60 ÷ 24 = \\frac{5}{2}\\); that is the average speed, and the rest in the middle drags it below every moving part.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-TIME:d2-D",
        "description": "Chose \\(\\frac{20}{3}\\) km/h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It writes \\(6\\) minutes as \\(0.06\\) hours, as if an hour had \\(100\\) minutes: \\(\\frac{2}{5} ÷ 0.06 = \\frac{20}{3}\\); \\(6\\) minutes is \\(\\frac{1}{10}\\) hour.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "A cricket ball is hit straight up; its height is \\(h = 15t − 5t^{2}\\) metres after t seconds. At what time is it highest?",
    "options": [
      {
        "text": "\\(t = \\frac{45}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(t = \\frac{45}{4}\\). That is the greatest height; the question asks for t.",
        "misconceptionId": "G9-WRONGQ:d3-A"
      },
      {
        "text": "\\(t = \\frac{3}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dh}{dt} = 15 − 10t = 0\\), so \\(t = −15 ÷ (−10) = \\frac{3}{2}\\)."
      },
      {
        "text": "\\(t = 3\\)",
        "correct": false,
        "feedback": "Chose \\(t = 3\\). It works out \\(−(15) ÷ (−5)\\), forgetting the \\(2\\): \\(\\frac{dh}{dt} = −10t + 15\\).",
        "misconceptionId": "G9-INCOMPLETE:d3-C"
      },
      {
        "text": "\\(t = \\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(t = \\frac{2}{3}\\). It divides \\(10\\) by \\(15\\), the wrong way up; solve \\(−10t + 15 = 0\\).",
        "misconceptionId": "G9-WRONGOP:d3-D"
      }
    ],
    "backward": "Solving linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d3-A",
        "description": "Chose \\(t = \\frac{45}{4}\\)",
        "rootCause": "Wrong Value Reported — That is the greatest height; the question asks for t.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d3-C",
        "description": "Chose \\(t = 3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It works out \\(−(15) ÷ (−5)\\), forgetting the \\(2\\): \\(\\frac{dh}{dt} = −10t + 15\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGOP:d3-D",
        "description": "Chose \\(t = \\frac{2}{3}\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(10\\) by \\(15\\), the wrong way up; solve \\(−10t + 15 = 0\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "Find the gradient of the curve \\(y = 4x^{2} − 4x\\) at the point where \\(x = 3\\).",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = 20\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = 8x − 4\\). At \\(x = 3\\) this is \\(20\\)."
      },
      {
        "text": "\\(\\frac{dy}{dx} = 8\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 8\\). It lowers the powers but does not multiply by them.",
        "misconceptionId": "G9-INDEX:d4-B"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 60\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 60\\). It multiplies each term by its power but keeps the powers; the powers go down by \\(1\\).",
        "misconceptionId": "G9-INDEX:d4-C"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 24\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 24\\). It puts \\(x = 3\\) into the curve itself, not into the derivative; differentiate first.",
        "misconceptionId": "G9-DERIVATIVE:d4-D"
      }
    ],
    "backward": "Substituting into a function, from Chapter 7 (Ch7).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d4-B",
        "description": "Chose \\(\\frac{dy}{dx} = 8\\)",
        "rootCause": "Exponent Rule Confused — It lowers the powers but does not multiply by them.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:d4-C",
        "description": "Chose \\(\\frac{dy}{dx} = 60\\)",
        "rootCause": "Exponent Rule Confused — It multiplies each term by its power but keeps the powers; the powers go down by \\(1\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-DERIVATIVE:d4-D",
        "description": "Chose \\(\\frac{dy}{dx} = 24\\)",
        "rootCause": "Differentiation Rule Misapplied — It puts \\(x = 3\\) into the curve itself, not into the derivative; differentiate first.",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "A ferry starts off at \\(2\\) m/s and its speed rises steadily by \\(1\\) m/s over every \\(4\\) s. At that same rate of gain, what is its speed \\(36\\) s later, in m/s?",
    "options": [
      {
        "text": "\\(11\\) m/s",
        "correct": true,
        "feedback": "Correct. The speed rises \\(1\\) m/s in \\(4\\) s, so the acceleration is \\(1 ÷ 4 = \\frac{1}{4}\\) m/s². Change in speed = \\(\\frac{1}{4} × 36 = 9\\) m/s. Speed = \\(2 + 9 = 11\\) m/s."
      },
      {
        "text": "\\(38\\) m/s",
        "correct": false,
        "feedback": "Chose \\(38\\) m/s. It takes the \\(1\\) m/s as the gain in each second: \\(2 + 1 × 36 = 38\\); the speed rises by \\(1\\) m/s over \\(4\\) s, so the acceleration is \\(1 ÷ 4 = \\frac{1}{4}\\) m/s².",
        "misconceptionId": "G9-RATE:d5-B"
      },
      {
        "text": "\\(27\\) m/s",
        "correct": false,
        "feedback": "Chose \\(27\\) m/s. It scales the whole speed up with the time: the speed is \\(2 + 1 = 3\\) m/s at \\(4\\) s, and \\(3 × 36 ÷ 4 = 27\\); only the gain in speed grows with the time, and the starting \\(2\\) m/s does not.",
        "misconceptionId": "G9-RATE:d5-C"
      },
      {
        "text": "\\(9\\) m/s",
        "correct": false,
        "feedback": "Chose \\(9\\) m/s. It works out \\(\\frac{1}{4} × 36 = 9\\), the gain in speed, and forgets the starting speed; add it on: \\(2 + 9 = 11\\).",
        "misconceptionId": "G9-RATE:d5-D"
      }
    ],
    "backward": "Substituting into a function, from Chapter 7 (Ch7).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d5-B",
        "description": "Chose \\(38\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It takes the \\(1\\) m/s as the gain in each second: \\(2 + 1 × 36 = 38\\); the speed rises by \\(1\\) m/s over \\(4\\) s, so the acceleration is \\(1 ÷ 4 = \\frac{1}{4}\\) m/s².",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d5-C",
        "description": "Chose \\(27\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It scales the whole speed up with the time: the speed is \\(2 + 1 = 3\\) m/s at \\(4\\) s, and \\(3 × 36 ÷ 4 = 27\\); only the gain in speed grows with the time, and the starting \\(2\\) m/s does not.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d5-D",
        "description": "Chose \\(9\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It works out \\(\\frac{1}{4} × 36 = 9\\), the gain in speed, and forgets the starting speed; add it on: \\(2 + 9 = 11\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "A skier's speed-time graph is drawn only as far as \\(8\\) s (t in s, \\(v\\) in m/s), and the skier then holds that steady speed until \\(13\\) s. How far does the skier travel altogether in the \\(13\\) s?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 214 236\" width=\"214\" height=\"236\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 8 and v from 0 to 6; one square across is 2 s and one square up is 1 m/s; a graph is drawn in straight sections through (0, 0), (4, 5), (8, 5).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 8 and v from 0 to 6; one square across is 2 s and one square up is 1 m/s; a graph is drawn in straight sections through (0, 0), (4, 5), (8, 5).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"146\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"146\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"146\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"146\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"146\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"146\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"146\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"158\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"164,202 155,197 155,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"212\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"162\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"29\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,202 90,62 146,62\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"202\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(30\\) m",
        "correct": false,
        "feedback": "Chose \\(30\\) m. It stops at the end of the drawn graph, where the area is \\(10 + 20 = 30\\); the skier keeps going for \\(5\\) s more, which is another \\(5 × 5 = 25\\) m.",
        "misconceptionId": "G9-INCOMPLETE:d6-A"
      },
      {
        "text": "\\(35\\) m",
        "correct": false,
        "feedback": "Chose \\(35\\) m. It leaves out the steady section that is drawn: \\(10 + 25 = 35\\); the three parts give \\(10 + 20 + 25 = 55\\).",
        "misconceptionId": "G9-RATIO:d6-B"
      },
      {
        "text": "\\(55\\) m",
        "correct": true,
        "feedback": "Correct. Area of each drawn section: \\(10 + 20\\). From \\(8\\) s to \\(13\\) s the speed stays \\(5\\) m/s, which is another \\(5 × 5 = 25\\) m. Total distance = \\(55\\) m."
      },
      {
        "text": "\\(65\\) m",
        "correct": false,
        "feedback": "Chose \\(65\\) m. It uses the top speed for the whole time, \\(5 × 13 = 65\\), as if the skier never started from rest; the first \\(4\\) s are a triangle, ½ × \\(4 × 5 = 10\\).",
        "misconceptionId": "G9-RATE:d6-D"
      }
    ],
    "backward": "The area of rectangles, triangles and trapezia, from earlier years.",
    "forward": "In a later chapter (Chapter 16) the areas of other shapes are found.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d6-A",
        "description": "Chose \\(30\\) m",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It stops at the end of the drawn graph, where the area is \\(10 + 20 = 30\\); the skier keeps going for \\(5\\) s more, which is another \\(5 × 5 = 25\\) m.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-RATIO:d6-B",
        "description": "Chose \\(35\\) m",
        "rootCause": "Ratio Parts or Order Mixed Up — It leaves out the steady section that is drawn: \\(10 + 25 = 35\\); the three parts give \\(10 + 20 + 25 = 55\\).",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-RATE:d6-D",
        "description": "Chose \\(65\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — It uses the top speed for the whole time, \\(5 × 13 = 65\\), as if the skier never started from rest; the first \\(4\\) s are a triangle, ½ × \\(4 × 5 = 10\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "A skater travelling at \\(6\\) m/s slows steadily at \\(\\frac{3}{2}\\) m/s². How many seconds does it take to stop?",
    "options": [
      {
        "text": "\\(12\\) s",
        "correct": false,
        "feedback": "Chose \\(12\\) s. That is the stopping distance in metres, ½ × \\(4 × 6\\); the question asks for the time, speed ÷ deceleration.",
        "misconceptionId": "G9-WRONGQ:d7-A"
      },
      {
        "text": "\\(9\\) s",
        "correct": false,
        "feedback": "Chose \\(9\\) s. It works out \\(6 × \\frac{3}{2} = 9\\); time = speed ÷ deceleration.",
        "misconceptionId": "G9-RATE:d7-B"
      },
      {
        "text": "\\(\\frac{15}{2}\\) s",
        "correct": false,
        "feedback": "Chose \\(\\frac{15}{2}\\) s. It adds the speed and the deceleration, \\(6 + \\frac{3}{2}\\); divide them.",
        "misconceptionId": "G9-RATE:d7-C"
      },
      {
        "text": "\\(4\\) s",
        "correct": true,
        "feedback": "Correct. Time = \\(6 ÷ \\frac{3}{2} = 4\\) s."
      }
    ],
    "backward": "Speed = distance ÷ time and changing units, from Chapter 5 (Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d7-A",
        "description": "Chose \\(12\\) s",
        "rootCause": "Wrong Value Reported — That is the stopping distance in metres, ½ × \\(4 × 6\\); the question asks for the time, speed ÷ deceleration.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-RATE:d7-B",
        "description": "Chose \\(9\\) s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It works out \\(6 × \\frac{3}{2} = 9\\); time = speed ÷ deceleration.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d7-C",
        "description": "Chose \\(\\frac{15}{2}\\) s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It adds the speed and the deceleration, \\(6 + \\frac{3}{2}\\); divide them.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "Find the average rate of change of \\(y = x^{2}\\) from \\(x = −3\\) to \\(x = 2\\).",
    "options": [
      {
        "text": "gradient = \\(2\\)",
        "correct": false,
        "feedback": "Chose gradient = \\(2\\). It divides \\(4\\) by \\(2\\), measuring from (\\(0\\), \\(0\\)); use the change between the two given \\(x\\)-values.",
        "misconceptionId": "G9-WRONGOP:d8-A"
      },
      {
        "text": "gradient = \\(−5\\)",
        "correct": false,
        "feedback": "Chose gradient = \\(−5\\). That is the change \\(4 − 9 = −5\\); divide it by the change in \\(x\\), \\(5\\).",
        "misconceptionId": "G9-GRADIENT:d8-B"
      },
      {
        "text": "gradient = \\(1\\)",
        "correct": false,
        "feedback": "Chose gradient = \\(1\\). From \\(x = −3\\) to \\(x = 2\\) the curve goes down, \\(y\\) from \\(9\\) to \\(4\\), so the rate is negative.",
        "misconceptionId": "G9-RATE:d8-C"
      },
      {
        "text": "gradient = \\(−1\\)",
        "correct": true,
        "feedback": "Correct. Change in \\(y\\): \\(4 − 9 = −5\\). Change in \\(x\\): \\(2 − (−3) = 5\\). Average rate = \\(−5 ÷ 5 = −1\\)."
      }
    ],
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d8-A",
        "description": "Chose gradient = \\(2\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(4\\) by \\(2\\), measuring from (\\(0\\), \\(0\\)); use the change between the two given \\(x\\)-values.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-GRADIENT:d8-B",
        "description": "Chose gradient = \\(−5\\)",
        "rootCause": "Gradient of a Graph Misread — That is the change \\(4 − 9 = −5\\); divide it by the change in \\(x\\), \\(5\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-RATE:d8-C",
        "description": "Chose gradient = \\(1\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — From \\(x = −3\\) to \\(x = 2\\) the curve goes down, \\(y\\) from \\(9\\) to \\(4\\), so the rate is negative.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "Where is the lowest or highest point of the curve \\(y = 2x^{2} − 12x − 6\\)? Give both coordinates.",
    "options": [
      {
        "text": "(\\(6\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(−6\\)). It uses \\(x = −(−12) ÷ 2\\), forgetting the \\(2\\) in \\(\\frac{dy}{dx} = 4x − 12\\).",
        "misconceptionId": "G9-INCOMPLETE:d9-A"
      },
      {
        "text": "(\\(−3\\), \\(48\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(48\\)). The sign of \\(x\\) is wrong: \\(2 × 2 × x − 12 = 0\\) gives \\(x = 3\\).",
        "misconceptionId": "G9-SIGN:d9-B"
      },
      {
        "text": "(\\(3\\), \\(−24\\))",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = 4x − 12 = 0\\) gives \\(x = 3\\). Then \\(y = −24\\) from the equation of the curve, so the stationary point is (\\(3\\), \\(−24\\))."
      },
      {
        "text": "(\\(0\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−6\\)). That is where the curve crosses the \\(y\\)-axis; the stationary point is where \\(\\frac{dy}{dx} = 0\\).",
        "misconceptionId": "G9-DERIVATIVE:d9-D"
      }
    ],
    "backward": "Substituting into a function, from Chapter 7 (Ch7).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d9-A",
        "description": "Chose (\\(6\\), \\(−6\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It uses \\(x = −(−12) ÷ 2\\), forgetting the \\(2\\) in \\(\\frac{dy}{dx} = 4x − 12\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIGN:d9-B",
        "description": "Chose (\\(−3\\), \\(48\\))",
        "rootCause": "Sign Error (Negative Numbers) — The sign of \\(x\\) is wrong: \\(2 × 2 × x − 12 = 0\\) gives \\(x = 3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-DERIVATIVE:d9-D",
        "description": "Chose (\\(0\\), \\(−6\\))",
        "rootCause": "Differentiation Rule Misapplied — That is where the curve crosses the \\(y\\)-axis; the stationary point is where \\(\\frac{dy}{dx} = 0\\).",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "An athlete starting from rest and a postman at a steady speed are both drawn on one speed-time graph (t in s, \\(v\\) in m/s). How much further than the postman does the athlete get in the first \\(6\\) seconds?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 214 236\" width=\"214\" height=\"236\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 8 and v from 0 to 6; one square across is 2 s and one square up is 1 m/s; the athlete graph is drawn in straight sections through (0, 0), (8, 5); the postman graph is drawn in straight sections through (0, 1), (8, 1).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 8 and v from 0 to 6; one square across is 2 s and one square up is 1 m/s; the athlete graph is drawn in straight sections through (0, 0), (8, 5); the postman graph is drawn in straight sections through (0, 1), (8, 1).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"146\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"146\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"146\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"146\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"146\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"146\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"146\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"158\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"164,202 155,197 155,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"212\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"162\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"29\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,202 146,62\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"202\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<text class=\"graph-label\" x=\"66.4\" y=\"194\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#006eb8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">athlete</text>\n<polyline class=\"graph\" points=\"34,174 146,174\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n<text class=\"graph-label\" x=\"77.6\" y=\"164\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#006eb8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">postman</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(9\\) m",
        "correct": false,
        "feedback": "Chose \\(9\\) m. It uses the athlete's final speed at \\(6\\) s: ½ × \\(6 × 5 = 15\\), then \\(15 − 6 = 9\\); at \\(6\\) s the athlete is only at \\(\\frac{5}{8} × 6 = \\frac{15}{4}\\) m/s.",
        "misconceptionId": "G9-RATE:d10-A"
      },
      {
        "text": "\\(\\frac{21}{4}\\) m",
        "correct": true,
        "feedback": "Correct. The athlete's line gains \\(5\\) m/s in \\(8\\) s, so its gradient is \\(\\frac{5}{8}\\) m/s² and the speed at \\(6\\) s is \\(\\frac{5}{8} × 6 = \\frac{15}{4}\\) m/s. Athlete: ½ × \\(6 × \\frac{15}{4} = \\frac{45}{4}\\) m. Postman: \\(1 × 6 = 6\\) m. Difference = \\(\\frac{45}{4} − 6 = \\frac{21}{4}\\) m."
      },
      {
        "text": "\\(\\frac{69}{4}\\) m",
        "correct": false,
        "feedback": "Chose \\(\\frac{69}{4}\\) m. It adds the two distances, \\(\\frac{45}{4} + 6 = \\frac{69}{4}\\); \"how much further\" is the difference, \\(\\frac{45}{4} − 6\\).",
        "misconceptionId": "G9-WRONGOP:d10-C"
      },
      {
        "text": "\\(12\\) m",
        "correct": false,
        "feedback": "Chose \\(12\\) m. It uses the whole \\(8\\) s drawn instead of the first \\(6\\) s: \\(20 − 8 = 12\\); stop the areas at \\(6\\) s.",
        "misconceptionId": "G9-WRONGOP:d10-D"
      }
    ],
    "backward": "The area of rectangles, triangles and trapezia, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d10-A",
        "description": "Chose \\(9\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — It uses the athlete's final speed at \\(6\\) s: ½ × \\(6 × 5 = 15\\), then \\(15 − 6 = 9\\); at \\(6\\) s the athlete is only at \\(\\frac{5}{8} × 6 = \\frac{15}{4}\\) m/s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-WRONGOP:d10-C",
        "description": "Chose \\(\\frac{69}{4}\\) m",
        "rootCause": "Wrong Operation Substituted — It adds the two distances, \\(\\frac{45}{4} + 6 = \\frac{69}{4}\\); \"how much further\" is the difference, \\(\\frac{45}{4} − 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:d10-D",
        "description": "Chose \\(12\\) m",
        "rootCause": "Wrong Operation Substituted — It uses the whole \\(8\\) s drawn instead of the first \\(6\\) s: \\(20 − 8 = 12\\); stop the areas at \\(6\\) s.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "For \\(y = 2x^{2} − 3x − 6\\), find \\(x\\) when \\(\\frac{dy}{dx} = −17\\).",
    "options": [
      {
        "text": "\\(x = 29\\)",
        "correct": false,
        "feedback": "Chose \\(x = 29\\). That is the \\(y\\)-value of the point; the question asks for \\(x\\).",
        "misconceptionId": "G9-WRONGQ:d11-A"
      },
      {
        "text": "\\(x = −\\frac{17}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −\\frac{17}{4}\\). It divides \\(−17\\) by \\(4\\) and forgets the number term \\(−3\\) in the derivative.",
        "misconceptionId": "G9-INCOMPLETE:d11-B"
      },
      {
        "text": "\\(x = −\\frac{7}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = 4x − 3 = −17\\), so \\(4x = −17 − (−3) = −14\\) and \\(x = −\\frac{7}{2}\\)."
      },
      {
        "text": "\\(x = −5\\)",
        "correct": false,
        "feedback": "Chose \\(x = −5\\). It moves the number term to the other side without changing its sign; solve \\(4x − 3 = −17\\) carefully.",
        "misconceptionId": "G9-REARRANGE:d11-D"
      }
    ],
    "backward": "Solving linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d11-A",
        "description": "Chose \\(x = 29\\)",
        "rootCause": "Wrong Value Reported — That is the \\(y\\)-value of the point; the question asks for \\(x\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d11-B",
        "description": "Chose \\(x = −\\frac{17}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(−17\\) by \\(4\\) and forgets the number term \\(−3\\) in the derivative.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-REARRANGE:d11-D",
        "description": "Chose \\(x = −5\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It moves the number term to the other side without changing its sign; solve \\(4x − 3 = −17\\) carefully.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "A day trip by bus: \\(30\\) km there in \\(40\\) minutes, a \\(30\\)-minute stop, then the same \\(30\\) km back in \\(50\\) minutes. Find the average speed in km/h for the whole trip.",
    "options": [
      {
        "text": "\\(45\\) km/h",
        "correct": false,
        "feedback": "Chose \\(45\\) km/h. That is the speed of the first part, \\(30 × 60 ÷ 40\\); the average covers the whole journey, stop included.",
        "misconceptionId": "G9-RATE:d12-A"
      },
      {
        "text": "\\(40\\) km/h",
        "correct": false,
        "feedback": "Chose \\(40\\) km/h. It leaves out the \\(30\\)-minute stop: \\(60 × 60 ÷ 90\\); the stop is part of the journey time.",
        "misconceptionId": "G9-TIME:d12-B"
      },
      {
        "text": "\\(30\\) km/h",
        "correct": true,
        "feedback": "Correct. Total distance \\(30 + 30 = 60\\) km. Total time \\(40 + 30 + 50 = 120\\) minutes = \\(2\\) hours. Average speed = \\(60 × 60 ÷ 120 = 30\\) km/h."
      },
      {
        "text": "\\(\\frac{81}{2}\\) km/h",
        "correct": false,
        "feedback": "Chose \\(\\frac{81}{2}\\) km/h. It takes the mean of the two speeds, \\((45 + 36) ÷ 2 = \\frac{81}{2}\\); the sections last different times and the stop counts too.",
        "misconceptionId": "G9-WRONGOP:d12-D"
      }
    ],
    "backward": "Speed = distance ÷ time and changing units, from Chapter 5 (Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d12-A",
        "description": "Chose \\(45\\) km/h",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the speed of the first part, \\(30 × 60 ÷ 40\\); the average covers the whole journey, stop included.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-TIME:d12-B",
        "description": "Chose \\(40\\) km/h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It leaves out the \\(30\\)-minute stop: \\(60 × 60 ÷ 90\\); the stop is part of the journey time.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-WRONGOP:d12-D",
        "description": "Chose \\(\\frac{81}{2}\\) km/h",
        "rootCause": "Wrong Operation Substituted — It takes the mean of the two speeds, \\((45 + 36) ÷ 2 = \\frac{81}{2}\\); the sections last different times and the stop counts too.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "Find the average speed of a toy car over the whole speed-time graph (t s, \\(v\\) m/s).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 214 152\" width=\"214\" height=\"152\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 4 and v from 0 to 3; a graph is drawn in straight sections through (0, 0), (1, 2), (3, 2), (4, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 4 and v from 0 to 3; a graph is drawn in straight sections through (0, 0), (1, 2), (3, 2), (4, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"146\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"146\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"146\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"146\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"118\" x2=\"158\" y2=\"118\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"164,118 155,113 155,123\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"128\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"162\" y=\"138\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"origin\" x=\"29\" y=\"133\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,118 62,62 118,62 146,118\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"118\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"118\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{3}{2}\\) m/s",
        "correct": true,
        "feedback": "Correct. Total distance (area) = \\(6\\) m in \\(4\\) s. Average speed = \\(6 ÷ 4 = \\frac{3}{2}\\) m/s."
      },
      {
        "text": "\\(1\\) m/s",
        "correct": false,
        "feedback": "Chose \\(1\\) m/s. It averages the corner speeds; average speed = total distance ÷ total time.",
        "misconceptionId": "G9-RATE:d13-B"
      },
      {
        "text": "\\(2\\) m/s",
        "correct": false,
        "feedback": "Chose \\(2\\) m/s. That is the top speed; it is slower at the start and end, so the average is less.",
        "misconceptionId": "G9-RATE:d13-C"
      },
      {
        "text": "\\(6\\) m/s",
        "correct": false,
        "feedback": "Chose \\(6\\) m/s. That is the total distance (the area); divide it by the total time \\(4\\) s.",
        "misconceptionId": "G9-RATE:d13-D"
      }
    ],
    "backward": "The area of rectangles, triangles and trapezia, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d13-B",
        "description": "Chose \\(1\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It averages the corner speeds; average speed = total distance ÷ total time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d13-C",
        "description": "Chose \\(2\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the top speed; it is slower at the start and end, so the average is less.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d13-D",
        "description": "Chose \\(6\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the total distance (the area); divide it by the total time \\(4\\) s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "The curve shows the height h cm of a plant after t days; the tangent at \\(t = 2\\) passes through A(\\(2\\), \\(3\\)) and B(\\(3\\), \\(5\\)). How fast is the plant growing on day \\(2\\), in cm per day?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 180 320\" width=\"180\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 4 and h from 0 to 9; point A at (2, 3); point B at (3, 5); the curve h = t²/4 + t is drawn for t from 0 to 4; a straight line touching the curve at t = 2 passes through (2, 3) and (3, 5).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 4 and h from 0 to 9; point A at (2, 3); point B at (3, 5); the curve h = t²/4 + t is drawn for t from 0 to 4; a straight line touching the curve at t = 2 passes through (2, 3) and (3, 5).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"146\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"146\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"146\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"146\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"146\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"146\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"146\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"146\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"286\" x2=\"158\" y2=\"286\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"164,286 155,281 155,291\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"296\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"162\" y=\"306\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">h</text>\n<text class=\"xt\" x=\"62\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"origin\" x=\"29\" y=\"301\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,286.00 34.70,285.30 35.40,284.58 36.10,283.86 36.80,283.13 37.50,282.39 38.20,281.64 38.90,280.89 39.60,280.12 40.30,279.35 41.00,278.56 41.70,277.77 42.40,276.97 43.10,276.16 43.80,275.34 44.50,274.52 45.20,273.68 45.90,272.84 46.60,271.98 47.30,271.12 48.00,270.25 48.70,269.37 49.40,268.48 50.10,267.59 50.80,266.68 51.50,265.77 52.20,264.84 52.90,263.91 53.60,262.97 54.30,262.02 55.00,261.06 55.70,260.10 56.40,259.12 57.10,258.14 57.80,257.14 58.50,256.14 59.20,255.13 59.90,254.11 60.60,253.08 61.30,252.05 62.00,251.00 62.70,249.95 63.40,248.88 64.10,247.81 64.80,246.73 65.50,245.64 66.20,244.54 66.90,243.44 67.60,242.32 68.30,241.20 69.00,240.06 69.70,238.92 70.40,237.77 71.10,236.61 71.80,235.44 72.50,234.27 73.20,233.08 73.90,231.89 74.60,230.68 75.30,229.47 76.00,228.25 76.70,227.02 77.40,225.78 78.10,224.54 78.80,223.28 79.50,222.02 80.20,220.74 80.90,219.46 81.60,218.17 82.30,216.87 83.00,215.56 83.70,214.25 84.40,212.92 85.10,211.59 85.80,210.24 86.50,208.89 87.20,207.53 87.90,206.16 88.60,204.78 89.30,203.40 90.00,202.00 90.70,200.60 91.40,199.18 92.10,197.76 92.80,196.33 93.50,194.89 94.20,193.44 94.90,191.99 95.60,190.52 96.30,189.05 97.00,187.56 97.70,186.07 98.40,184.57 99.10,183.06 99.80,181.54 100.50,180.02 101.20,178.48 101.90,176.94 102.60,175.38 103.30,173.82 104.00,172.25 104.70,170.67 105.40,169.08 106.10,167.49 106.80,165.88 107.50,164.27 108.20,162.64 108.90,161.01 109.60,159.37 110.30,157.72 111.00,156.06 111.70,154.40 112.40,152.72 113.10,151.04 113.80,149.34 114.50,147.64 115.20,145.93 115.90,144.21 116.60,142.48 117.30,140.75 118.00,139.00 118.70,137.25 119.40,135.48 120.10,133.71 120.80,131.93 121.50,130.14 122.20,128.34 122.90,126.54 123.60,124.72 124.30,122.90 125.00,121.06 125.70,119.22 126.40,117.37 127.10,115.51 127.80,113.64 128.50,111.77 129.20,109.88 129.90,107.99 130.60,106.08 131.30,104.17 132.00,102.25 132.70,100.32 133.40,98.38 134.10,96.44 134.80,94.48 135.50,92.52 136.20,90.54 136.90,88.56 137.60,86.57 138.30,84.57 139.00,82.56 139.70,80.55 140.40,78.52 141.10,76.49 141.80,74.44 142.50,72.39 143.20,70.33 143.90,68.26 144.60,66.18 145.30,64.10 146.00,62.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"48\" y1=\"286\" x2=\"146\" y2=\"90\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"90\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"97\" y=\"220\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"118\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"164\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{5}{3}\\) cm per day",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{3}\\) cm per day. It divides \\(5\\) by \\(3\\), the coordinates of B, as if the tangent went through (\\(0\\), \\(0\\)); use the rise and run from A to B.",
        "misconceptionId": "G9-WRONGOP:d14-A"
      },
      {
        "text": "\\(2\\) cm per day",
        "correct": true,
        "feedback": "Correct. Tangent from A to B: rise \\(5 − 3 = 2\\), run \\(1\\). Rate = \\(2 ÷ 1 = 2\\) cm per day."
      },
      {
        "text": "\\(3\\) cm per day",
        "correct": false,
        "feedback": "Chose \\(3\\) cm per day. That is the value on the curve at \\(t = 2\\), an amount, not a rate.",
        "misconceptionId": "G9-RATE:d14-C"
      },
      {
        "text": "\\(\\frac{3}{2}\\) cm per day",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{2}\\) cm per day. It divides \\(3\\) by \\(2\\), the average rate from the start; the rate at \\(t = 2\\) is the gradient of the tangent.",
        "misconceptionId": "G9-RATE:d14-D"
      }
    ],
    "backward": "Speed = distance ÷ time and changing units, from Chapter 5 (Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d14-A",
        "description": "Chose \\(\\frac{5}{3}\\) cm per day",
        "rootCause": "Wrong Operation Substituted — It divides \\(5\\) by \\(3\\), the coordinates of B, as if the tangent went through (\\(0\\), \\(0\\)); use the rise and run from A to B.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-RATE:d14-C",
        "description": "Chose \\(3\\) cm per day",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the value on the curve at \\(t = 2\\), an amount, not a rate.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d14-D",
        "description": "Chose \\(\\frac{3}{2}\\) cm per day",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides \\(3\\) by \\(2\\), the average rate from the start; the rate at \\(t = 2\\) is the gradient of the tangent.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "Multiply out \\(y = (x + 9)(x − 1)\\), then differentiate it. Which statement about the turning point of this curve is true?",
    "options": [
      {
        "text": "a maximum at (\\(−4\\), \\(−25\\))",
        "correct": false,
        "feedback": "Chose a maximum at (\\(−4\\), \\(−25\\)). The point is right, but multiplied out the curve is \\(y = x^{2} + 8x − 9\\), whose \\(x^{2}\\) term is +\\(1\\); a positive \\(x^{2}\\) term makes the curve open upwards, so the turning point is a minimum.",
        "misconceptionId": "G9-SIMULT:d15-A"
      },
      {
        "text": "a minimum at (\\(−4\\), \\(−16\\))",
        "correct": false,
        "feedback": "Chose a minimum at (\\(−4\\), \\(−16\\)). It leaves the \\(−9\\) out when going back for \\(y\\): \\((−4)^{2} + 8 × (−4) = −16\\); the constant counts too, so \\(y = −16 − 9 = −25\\).",
        "misconceptionId": "G9-TURNING:d15-B"
      },
      {
        "text": "a minimum at (\\(4\\), \\(39\\))",
        "correct": false,
        "feedback": "Chose a minimum at (\\(4\\), \\(39\\)). It solves \\(2x + 8 = 0\\) as \\(x = 8 ÷ 2 = 4\\) without changing the sign of the \\(8\\); \\(x = −8 ÷ 2 = −4\\).",
        "misconceptionId": "G9-SIGN:d15-C"
      },
      {
        "text": "a minimum at (\\(−4\\), \\(−25\\))",
        "correct": true,
        "feedback": "Correct. Multiplied out, \\(y = x^{2} + 8x − 9\\), so \\(\\frac{dy}{dx} = 2x + 8 = 0\\) gives \\(x = −4\\), and then \\(y = 16 − 32 − 9 = −25\\). The \\(x^{2}\\) term is positive, so it is a minimum at (\\(−4\\), \\(−25\\))."
      }
    ],
    "backward": "Graphs of curves and their turning points, from Chapter 9 (Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d15-A",
        "description": "Chose a maximum at (\\(−4\\), \\(−25\\))",
        "rootCause": "Simultaneous Equations Substitution Error — The point is right, but multiplied out the curve is \\(y = x^{2} + 8x − 9\\), whose \\(x^{2}\\) term is +\\(1\\); a positive \\(x^{2}\\) term makes the curve open upwards, so the turning point is a minimum.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-TURNING:d15-B",
        "description": "Chose a minimum at (\\(−4\\), \\(−16\\))",
        "rootCause": "Turning Point Misidentified on a Graph — It leaves the \\(−9\\) out when going back for \\(y\\): \\((−4)^{2} + 8 × (−4) = −16\\); the constant counts too, so \\(y = −16 − 9 = −25\\).",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-SIGN:d15-C",
        "description": "Chose a minimum at (\\(4\\), \\(39\\))",
        "rootCause": "Sign Error (Negative Numbers) — It solves \\(2x + 8 = 0\\) as \\(x = 8 ÷ 2 = 4\\) without changing the sign of the \\(8\\); \\(x = −8 ÷ 2 = −4\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "The speed-time graph shows a taxi speeding up steadily (t in s, \\(v\\) in m/s). If it keeps the same acceleration, what will its speed be at \\(t = 12\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 158 320\" width=\"158\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 4 and v from 0 to 9; one square across is 2 s and one square up is 1 m/s; a graph is drawn in straight sections through (0, 0), (4, 8).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 4 and v from 0 to 9; one square across is 2 s and one square up is 1 m/s; a graph is drawn in straight sections through (0, 0), (4, 8).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"90\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"90\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"90\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"90\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"90\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"90\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"90\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"90\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"286\" x2=\"102\" y2=\"286\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"108,286 99,281 99,291\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"296\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"106\" y=\"306\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"90\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"origin\" x=\"29\" y=\"301\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,286 90,62\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"286\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(24\\) m/s",
        "correct": true,
        "feedback": "Correct. Acceleration = \\((8 − 0) ÷ 4 = 2\\) m/s². From \\(t = 4\\) to \\(12\\) is \\(8\\) s: \\(8 + 2 × 8 = 24\\) m/s."
      },
      {
        "text": "\\(16\\) m/s",
        "correct": false,
        "feedback": "Chose \\(16\\) m/s. It doubles the last speed, \\(2 × 8\\); the speed grows by \\(2\\) each second, not by doubling.",
        "misconceptionId": "G9-RATE:d16-B"
      },
      {
        "text": "\\(2\\) m/s",
        "correct": false,
        "feedback": "Chose \\(2\\) m/s. That is the acceleration, \\(8 ÷ 4\\); use it to find the speed.",
        "misconceptionId": "G9-RATE:d16-C"
      },
      {
        "text": "\\(8\\) m/s",
        "correct": false,
        "feedback": "Chose \\(8\\) m/s. That is the speed at the end of the graph, \\(t = 4\\); it keeps speeding up for \\(8\\) s more.",
        "misconceptionId": "G9-RATE:d16-D"
      }
    ],
    "backward": "The equation \\(y\\) = mx + c of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d16-B",
        "description": "Chose \\(16\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It doubles the last speed, \\(2 × 8\\); the speed grows by \\(2\\) each second, not by doubling.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d16-C",
        "description": "Chose \\(2\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the acceleration, \\(8 ÷ 4\\); use it to find the speed.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d16-D",
        "description": "Chose \\(8\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the speed at the end of the graph, \\(t = 4\\); it keeps speeding up for \\(8\\) s more.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "Expand and then differentiate \\(y = (x + 3)(x − 2)\\).",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = 2x − 5\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 2x − 5\\). It keeps the constant \\(−6\\) from the expansion; a constant differentiates to \\(0\\).",
        "misconceptionId": "G9-DERIVATIVE:d17-A"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 2x\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 2x\\). It leaves out the middle term when expanding: \\(y = x^{2} + x − 6\\).",
        "misconceptionId": "G9-MIDDLE:d17-B"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 2x + 1\\)",
        "correct": true,
        "feedback": "Correct. Expand: \\(y = x^{2} + x − 6\\). Then \\(\\frac{dy}{dx} = 2x + 1\\)."
      },
      {
        "text": "\\(\\frac{dy}{dx} = 1\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 1\\). It differentiates each bracket and multiplies the results; expand first, then differentiate term by term.",
        "misconceptionId": "G9-WRONGOP:d17-D"
      }
    ],
    "backward": "Expanding brackets, from Chapter 2 (Ch2).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DERIVATIVE:d17-A",
        "description": "Chose \\(\\frac{dy}{dx} = 2x − 5\\)",
        "rootCause": "Differentiation Rule Misapplied — It keeps the constant \\(−6\\) from the expansion; a constant differentiates to \\(0\\).",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      },
      {
        "misconceptionId": "G9-MIDDLE:d17-B",
        "description": "Chose \\(\\frac{dy}{dx} = 2x\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — It leaves out the middle term when expanding: \\(y = x^{2} + x − 6\\).",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-WRONGOP:d17-D",
        "description": "Chose \\(\\frac{dy}{dx} = 1\\)",
        "rootCause": "Wrong Operation Substituted — It differentiates each bracket and multiplies the results; expand first, then differentiate term by term.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "The conversion graph changes euros (€, across, up to €\\(10\\)) into rupees (₹, up). Use its rate to change €\\(18\\) into rupees.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 348\" width=\"348\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with € from 0 to 10 and ₹ from 0 to 950; one square across is 1 and one square up is 95; a graph is drawn in straight sections through (0, 0), (10, 950).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with € from 0 to 10 and ₹ from 0 to 950; one square across is 1 and one square up is 95; a graph is drawn in straight sections through (0, 0), (10, 950).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"326\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,314 323,309 323,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">€</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">₹</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">95</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">190</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">285</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">380</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">475</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">570</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">665</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">760</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">855</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">950</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,314 314,34\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"314\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"314\" cy=\"34\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "₹\\(958\\)",
        "correct": false,
        "feedback": "Chose ₹\\(958\\). It adds \\(8\\) to the graph's last value \\(950\\): each extra €\\(1\\) is worth ₹\\(95\\), not ₹\\(1\\).",
        "misconceptionId": "G9-WRONGOP:d18-A"
      },
      {
        "text": "₹\\(1710\\)",
        "correct": true,
        "feedback": "Correct. The graph ends at €\\(10\\), worth ₹\\(950\\), so each €\\(1\\) is worth ₹\\(950 ÷ 10 =\\) ₹\\(95\\). For €\\(18\\): \\(18 × 95 =\\) ₹\\(1710\\)."
      },
      {
        "text": "₹\\(950\\)",
        "correct": false,
        "feedback": "Chose ₹\\(950\\). That is the value at the end of the graph, €\\(10\\); €\\(18\\) is beyond it.",
        "misconceptionId": "G9-GRAPHREAD:d18-C"
      },
      {
        "text": "₹\\(760\\)",
        "correct": false,
        "feedback": "Chose ₹\\(760\\). It converts only the €\\(8\\) beyond the end of the graph: \\(8 × 95 = 760\\); the first €\\(10\\) count too.",
        "misconceptionId": "G9-UNITS:d18-D"
      }
    ],
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d18-A",
        "description": "Chose ₹\\(958\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(8\\) to the graph's last value \\(950\\): each extra €\\(1\\) is worth ₹\\(95\\), not ₹\\(1\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:d18-C",
        "description": "Chose ₹\\(950\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — That is the value at the end of the graph, €\\(10\\); €\\(18\\) is beyond it.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-UNITS:d18-D",
        "description": "Chose ₹\\(760\\)",
        "rootCause": "Unit Conversion Error — It converts only the €\\(8\\) beyond the end of the graph: \\(8 × 95 = 760\\); the first €\\(10\\) count too.",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "The speed-time graph shows an ambulance's journey (t in s, \\(v\\) in m/s). How far does it travel in the first \\(12\\) seconds?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 298 236\" width=\"298\" height=\"236\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 35 and v from 0 to 12; one square across is 5 s and one square up is 2 m/s; a graph is drawn in straight sections through (0, 0), (15, 10), (30, 10), (35, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 35 and v from 0 to 12; one square across is 5 s and one square up is 2 m/s; a graph is drawn in straight sections through (0, 0), (15, 10), (30, 10), (35, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"230\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"230\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"230\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"230\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"230\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"230\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"230\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"242\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"248,202 239,197 239,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"212\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"246\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"29\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,202 118,62 202,62 230,202\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"202\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"230\" cy=\"202\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(75\\) m",
        "correct": false,
        "feedback": "Chose \\(75\\) m. That is the distance for the whole first section, to \\(t = 15\\); stop at \\(t = 12\\).",
        "misconceptionId": "G9-AREA:d19-A"
      },
      {
        "text": "\\(60\\) m",
        "correct": false,
        "feedback": "Chose \\(60\\) m. It uses the top speed: ½ × \\(12 × 10\\); at \\(t = 12\\) the speed is only \\(8\\) m/s.",
        "misconceptionId": "G9-RATE:d19-B"
      },
      {
        "text": "\\(120\\) m",
        "correct": false,
        "feedback": "Chose \\(120\\) m. It works out \\(10 × 12 = 120\\), as if it went at top speed from the start; it starts from rest, so use the triangle up to \\(t = 12\\).",
        "misconceptionId": "G9-RATE:d19-C"
      },
      {
        "text": "\\(48\\) m",
        "correct": true,
        "feedback": "Correct. Acceleration \\(10 ÷ 15 = \\frac{2}{3}\\) m/s², so at \\(t = 12\\) the speed is \\(\\frac{2}{3} × 12 = 8\\) m/s. Distance = ½ × \\(12 × 8 = 48\\) m."
      }
    ],
    "backward": "The area of rectangles, triangles and trapezia, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:d19-A",
        "description": "Chose \\(75\\) m",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — That is the distance for the whole first section, to \\(t = 15\\); stop at \\(t = 12\\).",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      },
      {
        "misconceptionId": "G9-RATE:d19-B",
        "description": "Chose \\(60\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — It uses the top speed: ½ × \\(12 × 10\\); at \\(t = 12\\) the speed is only \\(8\\) m/s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d19-C",
        "description": "Chose \\(120\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — It works out \\(10 × 12 = 120\\), as if it went at top speed from the start; it starts from rest, so use the triangle up to \\(t = 12\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "An ambulance and a tractor set off together; both are shown on one distance-time graph (t in minutes, \\(d\\) in km). How much faster is the ambulance, in km/h?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 233 264\" width=\"233\" height=\"264\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 40 and d from 0 to 35; one square across is 10 min and one square up is 5 km; the Ambulance graph is drawn in straight sections through (0, 0), (40, 30); the Tractor graph is drawn in straight sections through (0, 0), (40, 20).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 40 and d from 0 to 35; one square across is 10 min and one square up is 5 km; the Ambulance graph is drawn in straight sections through (0, 0), (40, 30); the Tractor graph is drawn in straight sections through (0, 0), (40, 20).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"146\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"146\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"146\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"146\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"146\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"146\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"146\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"146\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"158\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"164,230 155,225 155,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"240\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"162\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (min)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (km)</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"origin\" x=\"29\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,230 146,62\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"230\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<text class=\"graph-label\" x=\"60.8\" y=\"224.8\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#006eb8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Ambulance</text>\n<polyline class=\"graph\" points=\"34,230 146,118\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"230\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"118\" r=\"3\" fill=\"#006eb8\"/>\n<text class=\"graph-label\" x=\"88.8\" y=\"205.2\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#006eb8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Tractor</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(15\\) km/h",
        "correct": true,
        "feedback": "Correct. Ambulance: \\(30 × 60 ÷ 40 = 45\\) km/h. Tractor: \\(20 × 60 ÷ 40 = 30\\) km/h. Difference \\(45 − 30 = 15\\) km/h."
      },
      {
        "text": "\\(45\\) km/h",
        "correct": false,
        "feedback": "Chose \\(45\\) km/h. That is the ambulance's speed, \\(30 × 60 ÷ 40\\); take away the tractor's speed.",
        "misconceptionId": "G9-RATE:d20-B"
      },
      {
        "text": "\\(75\\) km/h",
        "correct": false,
        "feedback": "Chose \\(75\\) km/h. It adds the speeds, \\(45 + 30\\); \"how much faster\" is the difference.",
        "misconceptionId": "G9-WRONGOP:d20-C"
      },
      {
        "text": "\\(25\\) km/h",
        "correct": false,
        "feedback": "Chose \\(25\\) km/h. It writes \\(40\\) minutes as \\(0.4\\) hours, as if an hour had \\(100\\) minutes: \\(10 ÷ 0.4 = 25\\); \\(40\\) minutes is \\(\\frac{2}{3}\\) hour.",
        "misconceptionId": "G9-TIME:d20-D"
      }
    ],
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d20-B",
        "description": "Chose \\(45\\) km/h",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the ambulance's speed, \\(30 × 60 ÷ 40\\); take away the tractor's speed.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-WRONGOP:d20-C",
        "description": "Chose \\(75\\) km/h",
        "rootCause": "Wrong Operation Substituted — It adds the speeds, \\(45 + 30\\); \"how much faster\" is the difference.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-TIME:d20-D",
        "description": "Chose \\(25\\) km/h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It writes \\(40\\) minutes as \\(0.4\\) hours, as if an hour had \\(100\\) minutes: \\(10 ÷ 0.4 = 25\\); \\(40\\) minutes is \\(\\frac{2}{3}\\) hour.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "The fence round a rectangular field is \\(48\\) m long, so a side of \\(x\\) m gives an area \\(A = x(24 − x)\\) m². Find the largest area the field can have.",
    "options": [
      {
        "text": "\\(12\\) m²",
        "correct": false,
        "feedback": "Chose \\(12\\) m². That is the side \\(x\\) where it is greatest; put \\(x = 12\\) back into the formula.",
        "misconceptionId": "G9-COMPARE:d21-A"
      },
      {
        "text": "\\(24\\) m²",
        "correct": false,
        "feedback": "Chose \\(24\\) m². That is the gradient at the start, \\(24\\); the greatest value is where the gradient is \\(0\\).",
        "misconceptionId": "G9-COMPARE:d21-B"
      },
      {
        "text": "\\(144\\) m²",
        "correct": true,
        "feedback": "Correct. \\(A = 24x − x^{2}\\), \\(\\frac{dA}{dx} = 24 − 2x = 0\\) gives \\(x = 12\\). \\(A = 12 × (24 − 12) = 144\\) m²."
      },
      {
        "text": "\\(276\\) m²",
        "correct": false,
        "feedback": "Chose \\(276\\) m². It forgets to square \\(x\\): \\(24 × 12 − 1 × 12 = 276\\); in the formula \\(x\\) is squared.",
        "misconceptionId": "G9-INCOMPLETE:d21-D"
      }
    ],
    "backward": "Solving linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:d21-A",
        "description": "Chose \\(12\\) m²",
        "rootCause": "Values Not Actually Compared — That is the side \\(x\\) where it is greatest; put \\(x = 12\\) back into the formula.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-COMPARE:d21-B",
        "description": "Chose \\(24\\) m²",
        "rootCause": "Values Not Actually Compared — That is the gradient at the start, \\(24\\); the greatest value is where the gradient is \\(0\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d21-D",
        "description": "Chose \\(276\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It forgets to square \\(x\\): \\(24 × 12 − 1 × 12 = 276\\); in the formula \\(x\\) is squared.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "A curve is given by \\(4y = x\\)⁴ + \\(5x^{3}\\). What is \\(\\frac{dy}{dx}\\)?",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = x^{3} + (\\frac{15}{4})x^{2}\\)",
        "correct": true,
        "feedback": "Correct. Divide both sides by \\(4\\) first: \\(y = (\\frac{1}{4})x\\)⁴ + \\((\\frac{5}{4})x^{3}\\). Then \\(\\frac{1}{4} × 4 = 1\\) and \\(\\frac{5}{4} × 3 = \\frac{15}{4}\\), so \\(\\frac{dy}{dx} = x^{3} + (\\frac{15}{4})x^{2}\\)."
      },
      {
        "text": "\\(\\frac{dy}{dx} = x^{3} + 15x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = x^{3} + 15x^{2}\\). It differentiates the right-hand side to \\(4x^{3} + 15x^{2}\\) and then divides only the first term by \\(4\\): \\(4 ÷ 4 = 1\\); the \\(4\\) belongs to both terms, so the second one is \\(15 ÷ 4 = \\frac{15}{4}\\).",
        "misconceptionId": "G9-PARTIAL:d22-B"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 4x^{3} + 15x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 4x^{3} + 15x^{2}\\). It differentiates the right-hand side and forgets the \\(4\\) on the left altogether: \\(x\\)⁴ + \\(5x^{3}\\) gives \\(4x^{3} + 15x^{2}\\); divide both sides by \\(4\\) before differentiating.",
        "misconceptionId": "G9-REARRANGE:d22-C"
      },
      {
        "text": "\\(\\frac{dy}{dx} = (\\frac{3}{4})x^{3} + (\\frac{5}{2})x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = (\\frac{3}{4})x^{3} + (\\frac{5}{2})x^{2}\\). It lowers each power first and then multiplies by the new power: \\(\\frac{1}{4} × 3 = \\frac{3}{4}\\) and \\(\\frac{5}{4} × 2 = \\frac{5}{2}\\); multiply by the old power, \\(4\\) and \\(3\\).",
        "misconceptionId": "G9-INDEX:d22-D"
      }
    ],
    "backward": "Calculating with fractions, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d22-B",
        "description": "Chose \\(\\frac{dy}{dx} = x^{3} + 15x^{2}\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It differentiates the right-hand side to \\(4x^{3} + 15x^{2}\\) and then divides only the first term by \\(4\\): \\(4 ÷ 4 = 1\\); the \\(4\\) belongs to both terms, so the second one is \\(15 ÷ 4 = \\frac{15}{4}\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-REARRANGE:d22-C",
        "description": "Chose \\(\\frac{dy}{dx} = 4x^{3} + 15x^{2}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It differentiates the right-hand side and forgets the \\(4\\) on the left altogether: \\(x\\)⁴ + \\(5x^{3}\\) gives \\(4x^{3} + 15x^{2}\\); divide both sides by \\(4\\) before differentiating.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-INDEX:d22-D",
        "description": "Chose \\(\\frac{dy}{dx} = (\\frac{3}{4})x^{3} + (\\frac{5}{2})x^{2}\\)",
        "rootCause": "Exponent Rule Confused — It lowers each power first and then multiplies by the new power: \\(\\frac{1}{4} × 3 = \\frac{3}{4}\\) and \\(\\frac{5}{4} × 2 = \\frac{5}{2}\\); multiply by the old power, \\(4\\) and \\(3\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "A motorbike speeds up steadily from \\(3\\) m/s to \\(24\\) m/s with an acceleration of \\(3\\) m/s². How many seconds does this take?",
    "options": [
      {
        "text": "\\(8\\) s",
        "correct": false,
        "feedback": "Chose \\(8\\) s. It divides the final speed \\(24\\) by \\(3\\); use the change, \\(24 − 3 = 21\\).",
        "misconceptionId": "G9-RATE:d23-A"
      },
      {
        "text": "\\(24\\) s",
        "correct": false,
        "feedback": "Chose \\(24\\) s. It adds \\(21\\) and \\(3\\); divide the change in speed by the acceleration.",
        "misconceptionId": "G9-RATE:d23-B"
      },
      {
        "text": "\\(63\\) s",
        "correct": false,
        "feedback": "Chose \\(63\\) s. It works out \\(21 × 3 = 63\\); time = change in speed ÷ acceleration.",
        "misconceptionId": "G9-RATE:d23-C"
      },
      {
        "text": "\\(7\\) s",
        "correct": true,
        "feedback": "Correct. Change in speed \\(24 − 3 = 21\\) m/s. Time = \\(21 ÷ 3 = 7\\) s."
      }
    ],
    "backward": "Solving linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d23-A",
        "description": "Chose \\(8\\) s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides the final speed \\(24\\) by \\(3\\); use the change, \\(24 − 3 = 21\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d23-B",
        "description": "Chose \\(24\\) s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It adds \\(21\\) and \\(3\\); divide the change in speed by the acceleration.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d23-C",
        "description": "Chose \\(63\\) s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It works out \\(21 × 3 = 63\\); time = change in speed ÷ acceleration.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "A tangent touches \\(y = −x^{2} + 2x + 2\\) at \\(x = 2\\) and passes through A(\\(2\\), \\(2\\)) and B(\\(3\\), \\(0\\)). Find where it meets the \\(y\\)-axis (the value of c).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 236 516\" width=\"236\" height=\"516\" role=\"img\" aria-label=\"A coordinate grid with x from −1 to 5 and y from −12 to 4; point A at (2, 2); point B at (3, 0); the curve y = −x² + 2x + 2 is drawn for x from −1 to 4; a straight line touching the curve at x = 2 passes through (2, 2) and (3, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −1 to 5 and y from −12 to 4; point A at (2, 2); point B at (3, 0); the curve y = −x² + 2x + 2 is drawn for x from −1 to 4; a straight line touching the curve at x = 2 passes through (2, 2) and (3, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"202\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"202\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"202\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"202\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"202\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"202\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"202\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"146\" x2=\"214\" y2=\"146\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,146 211,141 211,151\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"492\" x2=\"62\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,16 57,25 67,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"166\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"72\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−12</text>\n<text class=\"yt\" x=\"57\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−11</text>\n<text class=\"yt\" x=\"57\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−10</text>\n<text class=\"yt\" x=\"57\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"57\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"57\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"57\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"57\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"57\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"57\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"57\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"57\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"origin\" x=\"57\" y=\"161\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,174.00 34.70,171.22 35.40,168.47 36.10,165.76 36.80,163.08 37.50,160.44 38.20,157.83 38.90,155.26 39.60,152.72 40.30,150.22 41.00,147.75 41.70,145.32 42.40,142.92 43.10,140.56 43.80,138.23 44.50,135.94 45.20,133.68 45.90,131.46 46.60,129.27 47.30,127.12 48.00,125.00 48.70,122.92 49.40,120.87 50.10,118.86 50.80,116.88 51.50,114.94 52.20,113.03 52.90,111.16 53.60,109.32 54.30,107.52 55.00,105.75 55.70,104.02 56.40,102.32 57.10,100.66 57.80,99.03 58.50,97.44 59.20,95.88 59.90,94.36 60.60,92.87 61.30,91.42 62.00,90.00 62.70,88.62 63.40,87.27 64.10,85.96 64.80,84.68 65.50,83.44 66.20,82.23 66.90,81.06 67.60,79.92 68.30,78.82 69.00,77.75 69.70,76.72 70.40,75.72 71.10,74.76 71.80,73.83 72.50,72.94 73.20,72.08 73.90,71.26 74.60,70.47 75.30,69.72 76.00,69.00 76.70,68.32 77.40,67.67 78.10,67.06 78.80,66.48 79.50,65.94 80.20,65.43 80.90,64.96 81.60,64.52 82.30,64.12 83.00,63.75 83.70,63.42 84.40,63.12 85.10,62.86 85.80,62.63 86.50,62.44 87.20,62.28 87.90,62.16 88.60,62.07 89.30,62.02 90.00,62.00 90.70,62.02 91.40,62.07 92.10,62.16 92.80,62.28 93.50,62.44 94.20,62.63 94.90,62.86 95.60,63.12 96.30,63.42 97.00,63.75 97.70,64.12 98.40,64.52 99.10,64.96 99.80,65.43 100.50,65.94 101.20,66.48 101.90,67.06 102.60,67.67 103.30,68.32 104.00,69.00 104.70,69.72 105.40,70.47 106.10,71.26 106.80,72.08 107.50,72.94 108.20,73.83 108.90,74.76 109.60,75.72 110.30,76.72 111.00,77.75 111.70,78.82 112.40,79.92 113.10,81.06 113.80,82.23 114.50,83.44 115.20,84.68 115.90,85.96 116.60,87.27 117.30,88.62 118.00,90.00 118.70,91.42 119.40,92.87 120.10,94.36 120.80,95.88 121.50,97.44 122.20,99.03 122.90,100.66 123.60,102.32 124.30,104.02 125.00,105.75 125.70,107.52 126.40,109.32 127.10,111.16 127.80,113.03 128.50,114.94 129.20,116.88 129.90,118.86 130.60,120.87 131.30,122.92 132.00,125.00 132.70,127.12 133.40,129.27 134.10,131.46 134.80,133.68 135.50,135.94 136.20,138.23 136.90,140.56 137.60,142.92 138.30,145.32 139.00,147.75 139.70,150.22 140.40,152.72 141.10,155.26 141.80,157.83 142.50,160.44 143.20,163.08 143.90,165.76 144.60,168.47 145.30,171.22 146.00,174.00 146.70,176.82 147.40,179.67 148.10,182.56 148.80,185.48 149.50,188.44 150.20,191.43 150.90,194.46 151.60,197.52 152.30,200.62 153.00,203.75 153.70,206.92 154.40,210.12 155.10,213.36 155.80,216.63 156.50,219.94 157.20,223.28 157.90,226.66 158.60,230.07 159.30,233.52 160.00,237.00 160.70,240.52 161.40,244.07 162.10,247.66 162.80,251.28 163.50,254.94 164.20,258.63 164.90,262.36 165.60,266.12 166.30,269.92 167.00,273.75 167.70,277.62 168.40,281.52 169.10,285.46 169.80,289.43 170.50,293.44 171.20,297.48 171.90,301.56 172.60,305.67 173.30,309.82 174.00,314.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"90\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"118\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"108\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"146\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"164\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(c = 2\\)",
        "correct": false,
        "feedback": "Chose \\(c = 2\\). That is the \\(y\\)-value where the tangent touches the curve, at \\(x = 2\\); c is where it meets the \\(y\\)-axis, at \\(x = 0\\).",
        "misconceptionId": "G9-GRADIENT:d24-A"
      },
      {
        "text": "\\(c = −2\\)",
        "correct": false,
        "feedback": "Chose \\(c = −2\\). That is the gradient m; c is the \\(y\\)-intercept.",
        "misconceptionId": "G9-GRADIENT:d24-B"
      },
      {
        "text": "\\(c = 6\\)",
        "correct": true,
        "feedback": "Correct. Gradient \\(m = (0 − 2) ÷ (3 − 2) = −2\\). At (\\(2\\), \\(2\\)): \\(c = 2 − (−2) × 2 = 6\\)."
      },
      {
        "text": "\\(c = −6\\)",
        "correct": false,
        "feedback": "Chose \\(c = −6\\). Check the sign: \\(c = 2 − (−2) × 2 = 6\\).",
        "misconceptionId": "G9-SIGN:d24-D"
      }
    ],
    "backward": "The equation \\(y\\) = mx + c of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRADIENT:d24-A",
        "description": "Chose \\(c = 2\\)",
        "rootCause": "Gradient of a Graph Misread — That is the \\(y\\)-value where the tangent touches the curve, at \\(x = 2\\); c is where it meets the \\(y\\)-axis, at \\(x = 0\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-GRADIENT:d24-B",
        "description": "Chose \\(c = −2\\)",
        "rootCause": "Gradient of a Graph Misread — That is the gradient m; c is the \\(y\\)-intercept.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-SIGN:d24-D",
        "description": "Chose \\(c = −6\\)",
        "rootCause": "Sign Error (Negative Numbers) — Check the sign: \\(c = 2 − (−2) × 2 = 6\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "Extend the straight speed-time graph of a speedboat (t in s, \\(v\\) in m/s): what speed does it reach at \\(t = 8\\) if the acceleration stays the same?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 214 208\" width=\"214\" height=\"208\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 4 and v from 0 to 5; a graph is drawn in straight sections through (0, 1), (4, 4).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 4 and v from 0 to 5; a graph is drawn in straight sections through (0, 1), (4, 4).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"146\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"146\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"146\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"146\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"146\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"146\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"158\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"164,174 155,169 155,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"184\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"162\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"29\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,146 146,62\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"146\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(8\\) m/s",
        "correct": false,
        "feedback": "Chose \\(8\\) m/s. It doubles the last speed, \\(2 × 4\\); the speed grows by \\(\\frac{3}{4}\\) each second, not by doubling.",
        "misconceptionId": "G9-RATE:r1-A"
      },
      {
        "text": "\\(\\frac{3}{4}\\) m/s",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\) m/s. That is the acceleration, \\(3 ÷ 4\\); use it to find the speed.",
        "misconceptionId": "G9-RATE:r1-B"
      },
      {
        "text": "\\(6\\) m/s",
        "correct": false,
        "feedback": "Chose \\(6\\) m/s. It works out \\(\\frac{3}{4} × 8 = 6\\) but forgets the starting speed \\(1\\).",
        "misconceptionId": "G9-RATE:r1-C"
      },
      {
        "text": "\\(7\\) m/s",
        "correct": true,
        "feedback": "Correct. Acceleration = \\((4 − 1) ÷ 4 = \\frac{3}{4}\\) m/s². From \\(t = 4\\) to \\(8\\) is \\(4\\) s: \\(4 + \\frac{3}{4} × 4 = 7\\) m/s."
      }
    ],
    "backward": "Earlier in this chapter D16 used the same skill, for extending a speed-time graph at the same acceleration.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:r1-A",
        "description": "Chose \\(8\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It doubles the last speed, \\(2 × 4\\); the speed grows by \\(\\frac{3}{4}\\) each second, not by doubling.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:r1-B",
        "description": "Chose \\(\\frac{3}{4}\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the acceleration, \\(3 ÷ 4\\); use it to find the speed.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:r1-C",
        "description": "Chose \\(6\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It works out \\(\\frac{3}{4} × 8 = 6\\) but forgets the starting speed \\(1\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "Using the area under its speed-time graph (t in s, \\(v\\) in m/s), work out the average speed of a taxi from start to finish.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 326 208\" width=\"326\" height=\"208\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 8 and v from 0 to 5; a graph is drawn in straight sections through (0, 0), (4, 4), (6, 4), (8, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 8 and v from 0 to 5; a graph is drawn in straight sections through (0, 0), (4, 4), (6, 4), (8, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"270\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,174 267,169 267,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"184\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"29\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,174 146,62 202,62 258,174\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\) m/s",
        "correct": false,
        "feedback": "Chose \\(4\\) m/s. That is the top speed; it is slower at the start and end, so the average is less.",
        "misconceptionId": "G9-RATE:r2-A"
      },
      {
        "text": "\\(2\\) m/s",
        "correct": false,
        "feedback": "Chose \\(2\\) m/s. It averages the corner speeds; average speed = total distance ÷ total time.",
        "misconceptionId": "G9-RATE:r2-B"
      },
      {
        "text": "\\(10\\) m/s",
        "correct": false,
        "feedback": "Chose \\(10\\) m/s. It divides \\(20\\) m by the steady section's \\(2\\) s; divide by the whole \\(8\\) s.",
        "misconceptionId": "G9-WRONGOP:r2-C"
      },
      {
        "text": "\\(\\frac{5}{2}\\) m/s",
        "correct": true,
        "feedback": "Correct. Total distance (area) = \\(20\\) m in \\(8\\) s. Average speed = \\(20 ÷ 8 = \\frac{5}{2}\\) m/s."
      }
    ],
    "backward": "Earlier in this chapter D13 used the same skill, for finding an average speed from a speed-time graph.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:r2-A",
        "description": "Chose \\(4\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the top speed; it is slower at the start and end, so the average is less.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:r2-B",
        "description": "Chose \\(2\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It averages the corner speeds; average speed = total distance ÷ total time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-WRONGOP:r2-C",
        "description": "Chose \\(10\\) m/s",
        "rootCause": "Wrong Operation Substituted — It divides \\(20\\) m by the steady section's \\(2\\) s; divide by the whole \\(8\\) s.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "A tourist wants to change $\\(25\\) into rupees, but the bank's conversion graph stops at $\\(10\\). How many rupees should the tourist get?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 348\" width=\"348\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with $ from 0 to 10 and ₹ from 0 to 900; one square across is 1 and one square up is 90; a graph is drawn in straight sections through (0, 0), (10, 900).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with $ from 0 to 10 and ₹ from 0 to 900; one square across is 1 and one square up is 90; a graph is drawn in straight sections through (0, 0), (10, 900).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"326\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,314 323,309 323,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">$</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">₹</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">90</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">180</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">270</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">360</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">450</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">540</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">630</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">720</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">810</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">900</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,314 314,34\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"314\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"314\" cy=\"34\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "₹\\(1800\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1800\\). It doubles the value at the end of the graph, \\(2 × 900\\), as if $\\(25\\) were twice $\\(10\\); use the rate: \\(25 × 90\\).",
        "misconceptionId": "G9-RATE:r3-A"
      },
      {
        "text": "₹\\(2250\\)",
        "correct": true,
        "feedback": "Correct. The graph ends at $\\(10\\), worth ₹\\(900\\), so each $\\(1\\) is worth ₹\\(900 ÷ 10 =\\) ₹\\(90\\). For $\\(25\\): \\(25 × 90 =\\) ₹\\(2250\\)."
      },
      {
        "text": "₹\\(900\\)",
        "correct": false,
        "feedback": "Chose ₹\\(900\\). That is the value at the end of the graph, $\\(10\\); $\\(25\\) is beyond it.",
        "misconceptionId": "G9-GRAPHREAD:r3-C"
      },
      {
        "text": "₹\\(915\\)",
        "correct": false,
        "feedback": "Chose ₹\\(915\\). It adds \\(15\\) to the graph's last value \\(900\\): each extra $\\(1\\) is worth ₹\\(90\\), not ₹\\(1\\).",
        "misconceptionId": "G9-WRONGOP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for using the rate from a conversion graph beyond its end, in D18.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:r3-A",
        "description": "Chose ₹\\(1800\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — It doubles the value at the end of the graph, \\(2 × 900\\), as if $\\(25\\) were twice $\\(10\\); use the rate: \\(25 × 90\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:r3-C",
        "description": "Chose ₹\\(900\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — That is the value at the end of the graph, $\\(10\\); $\\(25\\) is beyond it.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-WRONGOP:r3-D",
        "description": "Chose ₹\\(915\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(15\\) to the graph's last value \\(900\\): each extra $\\(1\\) is worth ₹\\(90\\), not ₹\\(1\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "\\(12\\) m of fencing makes three sides of a pen beside a wall; its area is \\(A = x(12 − 2x)\\) m² for a side of \\(x\\) m. Find the largest possible area.",
    "options": [
      {
        "text": "\\(12\\) m²",
        "correct": false,
        "feedback": "Chose \\(12\\) m². That is the gradient at the start, \\(12\\); the greatest value is where the gradient is \\(0\\).",
        "misconceptionId": "G9-COMPARE:r4-A"
      },
      {
        "text": "\\(18\\) m²",
        "correct": true,
        "feedback": "Correct. \\(A = 12x − 2x^{2}\\), \\(\\frac{dA}{dx} = 12 − 4x = 0\\) gives \\(x = 3\\). \\(A = 3 × (12 − 6) = 18\\) m²."
      },
      {
        "text": "\\(3\\) m²",
        "correct": false,
        "feedback": "Chose \\(3\\) m². That is the side \\(x\\) where it is greatest; put \\(x = 3\\) back into the formula.",
        "misconceptionId": "G9-COMPARE:r4-C"
      },
      {
        "text": "\\(6\\) m²",
        "correct": false,
        "feedback": "Chose \\(6\\) m². That is the length of the other side, \\(12 − 2 × 3\\); the question asks for the area.",
        "misconceptionId": "G9-WRONGQ:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a greatest value in a real situation, in D21.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:r4-A",
        "description": "Chose \\(12\\) m²",
        "rootCause": "Values Not Actually Compared — That is the gradient at the start, \\(12\\); the greatest value is where the gradient is \\(0\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-COMPARE:r4-C",
        "description": "Chose \\(3\\) m²",
        "rootCause": "Values Not Actually Compared — That is the side \\(x\\) where it is greatest; put \\(x = 3\\) back into the formula.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-WRONGQ:r4-D",
        "description": "Chose \\(6\\) m²",
        "rootCause": "Wrong Value Reported — That is the length of the other side, \\(12 − 2 × 3\\); the question asks for the area.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "Expand first, then find \\(\\frac{dy}{dx}\\) for \\(y = x(x + 2)^{2}\\).",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = 3x^{2} + 8x + 4\\)",
        "correct": true,
        "feedback": "Correct. Expand: \\(y = x^{3} + 4x^{2} + 4x\\). Then \\(\\frac{dy}{dx} = 3x^{2} + 8x + 4\\)."
      },
      {
        "text": "\\(\\frac{dy}{dx} = 3x^{2} − 8x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 3x^{2} − 8x + 4\\). The sign of the middle term is wrong; expanded, \\(y = x^{3} + 4x^{2} + 4x\\).",
        "misconceptionId": "G9-MIDDLE:r5-B"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 2x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 2x + 4\\). It differentiates each bracket and multiplies the results; expand first, then differentiate term by term.",
        "misconceptionId": "G9-WRONGOP:r5-C"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 3x^{2} + 4\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 3x^{2} + 4\\). It leaves out the middle term when expanding: \\(y = x^{3} + 4x^{2} + 4x\\).",
        "misconceptionId": "G9-MIDDLE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter D17 used the same skill, for expanding brackets and then differentiating.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:r5-B",
        "description": "Chose \\(\\frac{dy}{dx} = 3x^{2} − 8x + 4\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — The sign of the middle term is wrong; expanded, \\(y = x^{3} + 4x^{2} + 4x\\).",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-WRONGOP:r5-C",
        "description": "Chose \\(\\frac{dy}{dx} = 2x + 4\\)",
        "rootCause": "Wrong Operation Substituted — It differentiates each bracket and multiplies the results; expand first, then differentiate term by term.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-MIDDLE:r5-D",
        "description": "Chose \\(\\frac{dy}{dx} = 3x^{2} + 4\\)",
        "rootCause": "Cross Term Lost When Expanding Brackets — It leaves out the middle term when expanding: \\(y = x^{3} + 4x^{2} + 4x\\).",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "At \\(2\\) m/s², how long does a minibus take to go from \\(5\\) m/s to \\(9\\) m/s?",
    "options": [
      {
        "text": "\\(8\\) s",
        "correct": false,
        "feedback": "Chose \\(8\\) s. It works out \\(4 × 2 = 8\\); time = change in speed ÷ acceleration.",
        "misconceptionId": "G9-RATE:r6-A"
      },
      {
        "text": "\\(\\frac{1}{2}\\) s",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\) s. It divides \\(2\\) by \\(4\\); time = change in speed ÷ acceleration.",
        "misconceptionId": "G9-RATE:r6-B"
      },
      {
        "text": "\\(2\\) s",
        "correct": true,
        "feedback": "Correct. Change in speed \\(9 − 5 = 4\\) m/s. Time = \\(4 ÷ 2 = 2\\) s."
      },
      {
        "text": "\\(6\\) s",
        "correct": false,
        "feedback": "Chose \\(6\\) s. It adds \\(4\\) and \\(2\\); divide the change in speed by the acceleration.",
        "misconceptionId": "G9-RATE:r6-D"
      }
    ],
    "backward": "The same skill appeared earlier in this chapter, in D23, for finding the time a steady acceleration takes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:r6-A",
        "description": "Chose \\(8\\) s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It works out \\(4 × 2 = 8\\); time = change in speed ÷ acceleration.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:r6-B",
        "description": "Chose \\(\\frac{1}{2}\\) s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides \\(2\\) by \\(4\\); time = change in speed ÷ acceleration.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:r6-D",
        "description": "Chose \\(6\\) s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It adds \\(4\\) and \\(2\\); divide the change in speed by the acceleration.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "Use \\(\\frac{dy}{dx} = 0\\) to locate the turning point of \\(y = 2x^{2} + 8x\\).",
    "options": [
      {
        "text": "(\\(2\\), \\(24\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(24\\)). The sign of \\(x\\) is wrong: \\(2 × 2 × x + 8 = 0\\) gives \\(x = −2\\).",
        "misconceptionId": "G9-SIGN:r7-A"
      },
      {
        "text": "(\\(−4\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(0\\)). It uses \\(x = −(8) ÷ 2\\), forgetting the \\(2\\) in \\(\\frac{dy}{dx} = 4x + 8\\).",
        "misconceptionId": "G9-INCOMPLETE:r7-B"
      },
      {
        "text": "(\\(−2\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(0\\)). It puts \\(x = −2\\) into \\(\\frac{dy}{dx}\\), which is \\(0\\) there; put it into the equation of the curve for \\(y\\).",
        "misconceptionId": "G9-DERIVATIVE:r7-C"
      },
      {
        "text": "(\\(−2\\), \\(−8\\))",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = 4x + 8 = 0\\) gives \\(x = −2\\). Then \\(y = −8\\) from the equation of the curve, so the stationary point is (\\(−2\\), \\(−8\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a stationary point, in D9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r7-A",
        "description": "Chose (\\(2\\), \\(24\\))",
        "rootCause": "Sign Error (Negative Numbers) — The sign of \\(x\\) is wrong: \\(2 × 2 × x + 8 = 0\\) gives \\(x = −2\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r7-B",
        "description": "Chose (\\(−4\\), \\(0\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It uses \\(x = −(8) ÷ 2\\), forgetting the \\(2\\) in \\(\\frac{dy}{dx} = 4x + 8\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-DERIVATIVE:r7-C",
        "description": "Chose (\\(−2\\), \\(0\\))",
        "rootCause": "Differentiation Rule Misapplied — It puts \\(x = −2\\) into \\(\\frac{dy}{dx}\\), which is \\(0\\) there; put it into the equation of the curve for \\(y\\).",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "How many metres has a train gone by \\(t = 12\\), while it is still speeding up? Use its speed-time graph (t in s, \\(v\\) in m/s).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 298 208\" width=\"298\" height=\"208\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 70 and v from 0 to 25; one square across is 10 s and one square up is 5 m/s; a graph is drawn in straight sections through (0, 0), (20, 20), (30, 20), (70, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 70 and v from 0 to 25; one square across is 10 s and one square up is 5 m/s; a graph is drawn in straight sections through (0, 0), (20, 20), (30, 20), (70, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"230\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"230\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"230\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"230\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"230\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"230\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"242\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"248,174 239,169 239,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"184\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"246\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"xt\" x=\"202\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"xt\" x=\"230\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"origin\" x=\"29\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,174 90,62 118,62 230,174\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"230\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(12\\) m",
        "correct": false,
        "feedback": "Chose \\(12\\) m. That is the speed at \\(t = 12\\); the distance is the area ½ × \\(12 × 12\\).",
        "misconceptionId": "G9-RATE:r8-A"
      },
      {
        "text": "\\(120\\) m",
        "correct": false,
        "feedback": "Chose \\(120\\) m. It uses the top speed: ½ × \\(12 × 20\\); at \\(t = 12\\) the speed is only \\(12\\) m/s.",
        "misconceptionId": "G9-RATE:r8-B"
      },
      {
        "text": "\\(72\\) m",
        "correct": true,
        "feedback": "Correct. Acceleration \\(20 ÷ 20 = 1\\) m/s², so at \\(t = 12\\) the speed is \\(1 × 12 = 12\\) m/s. Distance = ½ × \\(12 × 12 = 72\\) m."
      },
      {
        "text": "\\(200\\) m",
        "correct": false,
        "feedback": "Chose \\(200\\) m. That is the distance for the whole first section, to \\(t = 20\\); stop at \\(t = 12\\).",
        "misconceptionId": "G9-AREA:r8-D"
      }
    ],
    "backward": "Earlier in this chapter D19 used the same skill, for finding the distance covered up to a given time.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:r8-A",
        "description": "Chose \\(12\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the speed at \\(t = 12\\); the distance is the area ½ × \\(12 × 12\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:r8-B",
        "description": "Chose \\(120\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — It uses the top speed: ½ × \\(12 × 20\\); at \\(t = 12\\) the speed is only \\(12\\) m/s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-AREA:r8-D",
        "description": "Chose \\(200\\) m",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — That is the distance for the whole first section, to \\(t = 20\\); stop at \\(t = 12\\).",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "Find the average speed, in km/h, of a boat over the whole journey on the distance-time graph (t in minutes, \\(d\\) in km), including the time it is not moving.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 373 208\" width=\"373\" height=\"208\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 90 and d from 0 to 15; one square across is 10 min and one square up is 3 km; a graph is drawn in straight sections through (0, 0), (30, 9), (40, 9), (90, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 90 and d from 0 to 15; one square across is 10 min and one square up is 3 km; a graph is drawn in straight sections through (0, 0), (30, 9), (40, 9), (90, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"298\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,174 295,169 295,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"184\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (min)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (km)</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"xt\" x=\"202\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"xt\" x=\"230\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"xt\" x=\"258\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"xt\" x=\"286\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">90</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"origin\" x=\"29\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,174 118,90 146,90 286,174\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"90\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"90\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"286\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(18\\) km/h",
        "correct": false,
        "feedback": "Chose \\(18\\) km/h. That is the speed of the first part, \\(9 × 60 ÷ 30\\); the average covers the whole journey, the stop included.",
        "misconceptionId": "G9-RATE:r9-A"
      },
      {
        "text": "\\(12\\) km/h",
        "correct": true,
        "feedback": "Correct. Total distance \\(9 + 9 = 18\\) km. Total time \\(30 + 10 + 50 = 90\\) minutes = \\(\\frac{3}{2}\\) hours. Average speed = \\(18 × 60 ÷ 90 = 12\\) km/h."
      },
      {
        "text": "\\(20\\) km/h",
        "correct": false,
        "feedback": "Chose \\(20\\) km/h. It writes \\(90\\) minutes as \\(0.9\\) hours, as if an hour had \\(100\\) minutes: \\(18 ÷ 0.9 = 20\\); \\(90\\) minutes is \\(\\frac{3}{2}\\) hours.",
        "misconceptionId": "G9-TIME:r9-C"
      },
      {
        "text": "\\(4\\) km/h",
        "correct": false,
        "feedback": "Chose \\(4\\) km/h. The squares are taken as units, \\(3\\) for each leg: \\(6 × 60 ÷ 90 = 4\\); each square up is \\(3\\) km, so each leg is \\(9\\) km and the journey is \\(18\\) km.",
        "misconceptionId": "G9-RATE:r9-D"
      }
    ],
    "backward": "The same skill appeared earlier in this chapter, in D12, for relating a whole journey's average speed to its parts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:r9-A",
        "description": "Chose \\(18\\) km/h",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the speed of the first part, \\(9 × 60 ÷ 30\\); the average covers the whole journey, the stop included.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-TIME:r9-C",
        "description": "Chose \\(20\\) km/h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It writes \\(90\\) minutes as \\(0.9\\) hours, as if an hour had \\(100\\) minutes: \\(18 ÷ 0.9 = 20\\); \\(90\\) minutes is \\(\\frac{3}{2}\\) hours.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-RATE:r9-D",
        "description": "Chose \\(4\\) km/h",
        "rootCause": "Rate Misread (Speed, Density, Average) — The squares are taken as units, \\(3\\) for each leg: \\(6 × 60 ÷ 90 = 4\\); each square up is \\(3\\) km, so each leg is \\(9\\) km and the journey is \\(18\\) km.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "The tangent to \\(y = 2x^{2} − 3\\) at \\(x = 1\\) passes through A(\\(1\\), \\(−1\\)) and B(\\(2\\), \\(3\\)). Its equation is \\(y\\) = mx + c. What is c?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 208 572\" width=\"208\" height=\"572\" role=\"img\" aria-label=\"A coordinate grid with x from −1 to 4 and y from −4 to 14; point A at (1, −1); point B at (2, 3); the curve y = 2x² − 3 is drawn for x from −1 to 2; a straight line touching the curve at x = 1 passes through (1, −1) and (2, 3).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −1 to 4 and y from −4 to 14; point A at (1, −1); point B at (2, 3); the curve y = 2x² − 3 is drawn for x from −1 to 2; a straight line touching the curve at x = 1 passes through (1, −1) and (2, 3).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"174\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"174\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"174\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"174\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"174\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"174\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"174\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"174\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"174\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"174\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"174\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"426\" x2=\"186\" y2=\"426\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,426 183,421 183,431\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"548\" x2=\"62\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,16 57,25 67,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"446\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"72\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"57\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"57\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"57\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"57\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"57\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"57\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"57\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"57\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"57\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13</text>\n<text class=\"yt\" x=\"57\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"origin\" x=\"57\" y=\"441\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,454.00 34.70,456.77 35.40,459.46 36.10,462.08 36.80,464.64 37.50,467.12 38.20,469.54 38.90,471.89 39.60,474.16 40.30,476.36 41.00,478.50 41.70,480.56 42.40,482.56 43.10,484.49 43.80,486.34 44.50,488.12 45.20,489.84 45.90,491.49 46.60,493.06 47.30,494.57 48.00,496.00 48.70,497.37 49.40,498.66 50.10,499.88 50.80,501.04 51.50,502.12 52.20,503.14 52.90,504.09 53.60,504.96 54.30,505.76 55.00,506.50 55.70,507.17 56.40,507.76 57.10,508.29 57.80,508.74 58.50,509.12 59.20,509.44 59.90,509.69 60.60,509.86 61.30,509.96 62.00,510.00 62.70,509.96 63.40,509.86 64.10,509.69 64.80,509.44 65.50,509.12 66.20,508.74 66.90,508.28 67.60,507.76 68.30,507.16 69.00,506.50 69.70,505.76 70.40,504.96 71.10,504.08 71.80,503.14 72.50,502.12 73.20,501.04 73.90,499.88 74.60,498.66 75.30,497.37 76.00,496.00 76.70,494.56 77.40,493.06 78.10,491.48 78.80,489.84 79.50,488.12 80.20,486.34 80.90,484.49 81.60,482.56 82.30,480.56 83.00,478.50 83.70,476.36 84.40,474.16 85.10,471.88 85.80,469.54 86.50,467.12 87.20,464.64 87.90,462.08 88.60,459.46 89.30,456.76 90.00,454.00 90.70,451.17 91.40,448.26 92.10,445.28 92.80,442.24 93.50,439.12 94.20,435.94 94.90,432.68 95.60,429.36 96.30,425.96 97.00,422.50 97.70,418.97 98.40,415.36 99.10,411.68 99.80,407.94 100.50,404.12 101.20,400.24 101.90,396.28 102.60,392.26 103.30,388.16 104.00,384.00 104.70,379.76 105.40,375.46 106.10,371.08 106.80,366.64 107.50,362.12 108.20,357.54 108.90,352.88 109.60,348.16 110.30,343.36 111.00,338.50 111.70,333.56 112.40,328.56 113.10,323.48 113.80,318.34 114.50,313.12 115.20,307.84 115.90,302.48 116.60,297.06 117.30,291.56 118.00,286.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"69\" y1=\"538\" x2=\"174\" y2=\"118\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"90\" cy=\"454\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"97\" y=\"472\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"118\" cy=\"342\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"360\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(c = 5\\)",
        "correct": false,
        "feedback": "Chose \\(c = 5\\). Check the sign: \\(c = −1 − 4 × 1 = −5\\).",
        "misconceptionId": "G9-SIGN:r10-A"
      },
      {
        "text": "\\(c = −5\\)",
        "correct": true,
        "feedback": "Correct. Gradient \\(m = (3 − (−1)) ÷ (2 − 1) = 4\\). At (\\(1\\), \\(−1\\)): \\(c = −1 − 4 × 1 = −5\\)."
      },
      {
        "text": "\\(c = 4\\)",
        "correct": false,
        "feedback": "Chose \\(c = 4\\). That is the gradient m; c is the \\(y\\)-intercept.",
        "misconceptionId": "G9-GRADIENT:r10-C"
      },
      {
        "text": "\\(c = −3\\)",
        "correct": false,
        "feedback": "Chose \\(c = −3\\). That is where the curve crosses the \\(y\\)-axis; the tangent crosses it somewhere else.",
        "misconceptionId": "G9-GRADIENT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding where a tangent crosses the \\(y\\)-axis, in D24.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r10-A",
        "description": "Chose \\(c = 5\\)",
        "rootCause": "Sign Error (Negative Numbers) — Check the sign: \\(c = −1 − 4 × 1 = −5\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-GRADIENT:r10-C",
        "description": "Chose \\(c = 4\\)",
        "rootCause": "Gradient of a Graph Misread — That is the gradient m; c is the \\(y\\)-intercept.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-GRADIENT:r10-D",
        "description": "Chose \\(c = −3\\)",
        "rootCause": "Gradient of a Graph Misread — That is where the curve crosses the \\(y\\)-axis; the tangent crosses it somewhere else.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "A firework shell is launched. Its height t seconds later is \\(h = 25t − 5t^{2}\\) metres. At what time is its height increasing at \\(5\\) m/s?",
    "options": [
      {
        "text": "\\(t = 3\\)",
        "correct": false,
        "feedback": "Chose \\(t = 3\\). It solves \\(−10t + 25 = −5\\), taking the rate as \\(−5\\); the height is rising, so \\(\\frac{dh}{dt}\\) = +\\(5\\).",
        "misconceptionId": "G9-RATE:r11-A"
      },
      {
        "text": "\\(t = \\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(t = \\frac{1}{2}\\). It divides \\(5\\) by \\(10\\) and forgets the number term \\(25\\) in the derivative.",
        "misconceptionId": "G9-INCOMPLETE:r11-B"
      },
      {
        "text": "\\(t = \\frac{5}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(t = \\frac{5}{2}\\). That is when the height stops increasing (\\(\\frac{dh}{dt} = 0\\)), at the top; the question asks when \\(\\frac{dh}{dt} = 5\\).",
        "misconceptionId": "G9-WRONGQ:r11-C"
      },
      {
        "text": "\\(t = 2\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dh}{dt} = −10t + 25 = 5\\), so \\(−10t = 5 − 25 = −20\\) and \\(t = 2\\)."
      }
    ],
    "backward": "Earlier in this chapter D11 used the same skill, for finding where a curve has a given gradient.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:r11-A",
        "description": "Chose \\(t = 3\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — It solves \\(−10t + 25 = −5\\), taking the rate as \\(−5\\); the height is rising, so \\(\\frac{dh}{dt}\\) = +\\(5\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r11-B",
        "description": "Chose \\(t = \\frac{1}{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(5\\) by \\(10\\) and forgets the number term \\(25\\) in the derivative.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGQ:r11-C",
        "description": "Chose \\(t = \\frac{5}{2}\\)",
        "rootCause": "Wrong Value Reported — That is when the height stops increasing (\\(\\frac{dh}{dt} = 0\\)), at the top; the question asks when \\(\\frac{dh}{dt} = 5\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "A chord joins A(\\(−1\\), \\(9\\)) and B(\\(2\\), \\(0\\)) on the curve \\(y = x^{2} − 4x + 4\\). Find its gradient, the average rate of change of \\(y\\) between A and B.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 208 488\" width=\"208\" height=\"488\" role=\"img\" aria-label=\"A coordinate grid with x from −2 to 3 and y from −1 to 14; point A at (−1, 9); point B at (2, 0); segment AB is drawn; the curve y = x² − 4x + 4 is drawn for x from −1 to 3.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −2 to 3 and y from −1 to 14; point A at (−1, 9); point B at (2, 0); segment AB is drawn; the curve y = x² − 4x + 4 is drawn for x from −1 to 3.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"174\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"174\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"174\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"174\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"174\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"174\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"174\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"174\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"426\" x2=\"186\" y2=\"426\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,426 183,421 183,431\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"90\" y1=\"464\" x2=\"90\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"90,16 85,25 95,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"446\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"100\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"62\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"118\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"146\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"174\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"85\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"85\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"85\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"85\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"85\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"85\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"85\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"85\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"85\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"85\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"85\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"85\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"85\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"85\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13</text>\n<text class=\"yt\" x=\"85\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"origin\" x=\"85\" y=\"441\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"62.00,174.00 62.70,178.18 63.40,182.33 64.10,186.44 64.80,190.52 65.50,194.56 66.20,198.57 66.90,202.54 67.60,206.48 68.30,210.38 69.00,214.25 69.70,218.08 70.40,221.88 71.10,225.64 71.80,229.37 72.50,233.06 73.20,236.72 73.90,240.34 74.60,243.93 75.30,247.48 76.00,251.00 76.70,254.48 77.40,257.93 78.10,261.34 78.80,264.72 79.50,268.06 80.20,271.37 80.90,274.64 81.60,277.88 82.30,281.08 83.00,284.25 83.70,287.38 84.40,290.48 85.10,293.54 85.80,296.57 86.50,299.56 87.20,302.52 87.90,305.44 88.60,308.33 89.30,311.18 90.00,314.00 90.70,316.78 91.40,319.53 92.10,322.24 92.80,324.92 93.50,327.56 94.20,330.17 94.90,332.74 95.60,335.28 96.30,337.78 97.00,340.25 97.70,342.68 98.40,345.08 99.10,347.44 99.80,349.77 100.50,352.06 101.20,354.32 101.90,356.54 102.60,358.73 103.30,360.88 104.00,363.00 104.70,365.08 105.40,367.13 106.10,369.14 106.80,371.12 107.50,373.06 108.20,374.97 108.90,376.84 109.60,378.68 110.30,380.48 111.00,382.25 111.70,383.98 112.40,385.68 113.10,387.34 113.80,388.97 114.50,390.56 115.20,392.12 115.90,393.64 116.60,395.13 117.30,396.58 118.00,398.00 118.70,399.38 119.40,400.73 120.10,402.04 120.80,403.32 121.50,404.56 122.20,405.77 122.90,406.94 123.60,408.08 124.30,409.18 125.00,410.25 125.70,411.28 126.40,412.28 127.10,413.24 127.80,414.17 128.50,415.06 129.20,415.92 129.90,416.74 130.60,417.53 131.30,418.28 132.00,419.00 132.70,419.68 133.40,420.33 134.10,420.94 134.80,421.52 135.50,422.06 136.20,422.57 136.90,423.04 137.60,423.48 138.30,423.88 139.00,424.25 139.70,424.58 140.40,424.88 141.10,425.14 141.80,425.37 142.50,425.56 143.20,425.72 143.90,425.84 144.60,425.93 145.30,425.98 146.00,426.00 146.70,425.98 147.40,425.93 148.10,425.84 148.80,425.72 149.50,425.56 150.20,425.37 150.90,425.14 151.60,424.88 152.30,424.58 153.00,424.25 153.70,423.88 154.40,423.48 155.10,423.04 155.80,422.57 156.50,422.06 157.20,421.52 157.90,420.94 158.60,420.33 159.30,419.68 160.00,419.00 160.70,418.28 161.40,417.53 162.10,416.74 162.80,415.92 163.50,415.06 164.20,414.17 164.90,413.24 165.60,412.28 166.30,411.28 167.00,410.25 167.70,409.18 168.40,408.08 169.10,406.94 169.80,405.77 170.50,404.56 171.20,403.32 171.90,402.04 172.60,400.73 173.30,399.38 174.00,398.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"62\" y1=\"174\" x2=\"146\" y2=\"426\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"62\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"55\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"146\" cy=\"426\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"418\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "gradient = \\(−\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose gradient = \\(−\\frac{1}{3}\\). It divides the change in \\(x\\), \\(3\\), by the change in \\(y\\), \\(−9\\); the rate is the other way up.",
        "misconceptionId": "G9-RATE:r12-A"
      },
      {
        "text": "gradient = \\(0\\)",
        "correct": false,
        "feedback": "Chose gradient = \\(0\\). It divides \\(0\\) by \\(2\\), measuring from (\\(0\\), \\(0\\)); use the change between A and B.",
        "misconceptionId": "G9-WRONGOP:r12-B"
      },
      {
        "text": "gradient = \\(−9\\)",
        "correct": false,
        "feedback": "Chose gradient = \\(−9\\). That is the change \\(0 − 9 = −9\\); divide it by the change in \\(x\\), \\(3\\).",
        "misconceptionId": "G9-GRADIENT:r12-C"
      },
      {
        "text": "gradient = \\(−3\\)",
        "correct": true,
        "feedback": "Correct. Change in \\(y\\): \\(0 − 9 = −9\\). Change in \\(x\\): \\(2 − (−1) = 3\\). Average rate = \\(−9 ÷ 3 = −3\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding an average rate of change between two points, in D8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:r12-A",
        "description": "Chose gradient = \\(−\\frac{1}{3}\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides the change in \\(x\\), \\(3\\), by the change in \\(y\\), \\(−9\\); the rate is the other way up.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-WRONGOP:r12-B",
        "description": "Chose gradient = \\(0\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(0\\) by \\(2\\), measuring from (\\(0\\), \\(0\\)); use the change between A and B.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-GRADIENT:r12-C",
        "description": "Chose gradient = \\(−9\\)",
        "rootCause": "Gradient of a Graph Misread — That is the change \\(0 − 9 = −9\\); divide it by the change in \\(x\\), \\(3\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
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
  title: "Rates of Change — Advanced Core",
  subtitle: "Grade 9 · Level 2 · Advanced Core",
  description: "Distance-time, conversion and speed-time graphs, acceleration, distance as the area under a speed-time graph, the gradient of a curve, derivatives and stationary points — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The diagnostic that follows is not timed, but most questions now take two steps: for example, change minutes to hours and then find a speed, or differentiate and then put in a value. Write each step on paper before you choose. Some questions show a graph on a grid. Read the scale on each axis first: one square is not always one unit, and the units (minutes or hours, km or m) are printed on the axes. Where a tangent is drawn, two points on it are marked so you can find its gradient. Most wrong options come from a common slip, so reading the feedback after each question is part of the work.</p><p>You will meet all six topics, mixed together.</p>",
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
