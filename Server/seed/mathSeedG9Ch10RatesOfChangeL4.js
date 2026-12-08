// Rates of Change — Grade 9, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch10-rates-of-change-level-4.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch10RatesOfChangeL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-10-rates-of-change";
const CHAPTER_NAME = "Rates of Change";
const LEVEL = 4;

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
    "tier": "S",
    "question": "Read from the graph of a tandem's trip (distance \\(d\\) km from the start, time t minutes) the distance at \\(t = 10\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 429 264\" width=\"429\" height=\"264\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 110 and d from 0 to 14; one square across is 10 min and one square up is 2 km; a graph is drawn in straight sections through (0, 0), (30, 12), (50, 12), (110, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 110 and d from 0 to 14; one square across is 10 min and one square up is 2 km; a graph is drawn in straight sections through (0, 0), (30, 12), (50, 12), (110, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"354\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,230 351,225 351,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"240\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (min)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (km)</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"xt\" x=\"230\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">90</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">100</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">110</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"origin\" x=\"29\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,230 118,62 174,62 342,230\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"230\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"342\" cy=\"230\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(12\\) km",
        "correct": false,
        "feedback": "Chose \\(12\\) km. That is the value at the end of that straight section, not at the point asked for.",
        "misconceptionId": "G9-GRAPHREAD:w1-A"
      },
      {
        "text": "\\(10\\) km",
        "correct": false,
        "feedback": "Chose \\(10\\) km. That is the given time read off the other axis; go to the graph first, then across to the distance axis.",
        "misconceptionId": "G9-GRAPHREAD:w1-B"
      },
      {
        "text": "\\(4\\) km",
        "correct": true,
        "feedback": "Correct. Up from \\(t = 10\\) to the graph, then across: \\(d = 4\\) km."
      },
      {
        "text": "\\(6\\) km",
        "correct": false,
        "feedback": "Chose \\(6\\) km. It reads the grid line next to the right one; the graph meets the line at \\(4\\).",
        "misconceptionId": "G9-GRAPHREAD:w1-D"
      }
    ],
    "retryHint": "Go from the given value to the graph, then across to the other axis, and use the scale on that axis.",
    "backward": "Reading values from a graph with a scale, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHREAD:w1-A",
        "description": "Chose \\(12\\) km",
        "rootCause": "Graph Read at the Wrong Grid Line — That is the value at the end of that straight section, not at the point asked for.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w1-B",
        "description": "Chose \\(10\\) km",
        "rootCause": "Graph Read at the Wrong Grid Line — That is the given time read off the other axis; go to the graph first, then across to the distance axis.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w1-D",
        "description": "Chose \\(6\\) km",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads the grid line next to the right one; the graph meets the line at \\(4\\).",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "tier": "S",
    "question": "Look at the curve \\(y = −x^{2} + 4x\\) on the grid. For which \\(x\\)-values does \\(y\\) decrease as \\(x\\) increases?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 236 376\" width=\"236\" height=\"376\" role=\"img\" aria-label=\"A coordinate grid with x from −1 to 5 and y from −6 to 5; the curve y = −x² + 4x is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −1 to 5 and y from −6 to 5; the curve y = −x² + 4x is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"202\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"202\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"202\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"202\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"214\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,174 211,169 211,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"352\" x2=\"62\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,16 57,25 67,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"72\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"57\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"57\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"57\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"57\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"57\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"57\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"57\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"57\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"34.00,314.00 34.70,309.82 35.40,305.67 36.10,301.56 36.80,297.48 37.50,293.44 38.20,289.43 38.90,285.46 39.60,281.52 40.30,277.62 41.00,273.75 41.70,269.92 42.40,266.12 43.10,262.36 43.80,258.63 44.50,254.94 45.20,251.28 45.90,247.66 46.60,244.07 47.30,240.52 48.00,237.00 48.70,233.52 49.40,230.07 50.10,226.66 50.80,223.28 51.50,219.94 52.20,216.63 52.90,213.36 53.60,210.12 54.30,206.92 55.00,203.75 55.70,200.62 56.40,197.52 57.10,194.46 57.80,191.43 58.50,188.44 59.20,185.48 59.90,182.56 60.60,179.67 61.30,176.82 62.00,174.00 62.70,171.22 63.40,168.47 64.10,165.76 64.80,163.08 65.50,160.44 66.20,157.83 66.90,155.26 67.60,152.72 68.30,150.22 69.00,147.75 69.70,145.32 70.40,142.92 71.10,140.56 71.80,138.23 72.50,135.94 73.20,133.68 73.90,131.46 74.60,129.27 75.30,127.12 76.00,125.00 76.70,122.92 77.40,120.87 78.10,118.86 78.80,116.88 79.50,114.94 80.20,113.03 80.90,111.16 81.60,109.32 82.30,107.52 83.00,105.75 83.70,104.02 84.40,102.32 85.10,100.66 85.80,99.03 86.50,97.44 87.20,95.88 87.90,94.36 88.60,92.87 89.30,91.42 90.00,90.00 90.70,88.62 91.40,87.27 92.10,85.96 92.80,84.68 93.50,83.44 94.20,82.23 94.90,81.06 95.60,79.92 96.30,78.82 97.00,77.75 97.70,76.72 98.40,75.72 99.10,74.76 99.80,73.83 100.50,72.94 101.20,72.08 101.90,71.26 102.60,70.47 103.30,69.72 104.00,69.00 104.70,68.32 105.40,67.67 106.10,67.06 106.80,66.48 107.50,65.94 108.20,65.43 108.90,64.96 109.60,64.52 110.30,64.12 111.00,63.75 111.70,63.42 112.40,63.12 113.10,62.86 113.80,62.63 114.50,62.44 115.20,62.28 115.90,62.16 116.60,62.07 117.30,62.02 118.00,62.00 118.70,62.02 119.40,62.07 120.10,62.16 120.80,62.28 121.50,62.44 122.20,62.63 122.90,62.86 123.60,63.12 124.30,63.42 125.00,63.75 125.70,64.12 126.40,64.52 127.10,64.96 127.80,65.43 128.50,65.94 129.20,66.48 129.90,67.06 130.60,67.67 131.30,68.32 132.00,69.00 132.70,69.72 133.40,70.47 134.10,71.26 134.80,72.08 135.50,72.94 136.20,73.83 136.90,74.76 137.60,75.72 138.30,76.72 139.00,77.75 139.70,78.82 140.40,79.92 141.10,81.06 141.80,82.23 142.50,83.44 143.20,84.68 143.90,85.96 144.60,87.27 145.30,88.62 146.00,90.00 146.70,91.42 147.40,92.87 148.10,94.36 148.80,95.88 149.50,97.44 150.20,99.03 150.90,100.66 151.60,102.32 152.30,104.02 153.00,105.75 153.70,107.52 154.40,109.32 155.10,111.16 155.80,113.03 156.50,114.94 157.20,116.88 157.90,118.86 158.60,120.87 159.30,122.92 160.00,125.00 160.70,127.12 161.40,129.27 162.10,131.46 162.80,133.68 163.50,135.94 164.20,138.23 164.90,140.56 165.60,142.92 166.30,145.32 167.00,147.75 167.70,150.22 168.40,152.72 169.10,155.26 169.80,157.83 170.50,160.44 171.20,163.08 171.90,165.76 172.60,168.47 173.30,171.22 174.00,174.00 174.70,176.82 175.40,179.67 176.10,182.56 176.80,185.48 177.50,188.44 178.20,191.43 178.90,194.46 179.60,197.52 180.30,200.62 181.00,203.75 181.70,206.92 182.40,210.12 183.10,213.36 183.80,216.63 184.50,219.94 185.20,223.28 185.90,226.66 186.60,230.07 187.30,233.52 188.00,237.00 188.70,240.52 189.40,244.07 190.10,247.66 190.80,251.28 191.50,254.94 192.20,258.63 192.90,262.36 193.60,266.12 194.30,269.92 195.00,273.75 195.70,277.62 196.40,281.52 197.10,285.46 197.80,289.43 198.50,293.44 199.20,297.48 199.90,301.56 200.60,305.67 201.30,309.82 202.00,314.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "all \\(x\\)",
        "correct": false,
        "feedback": "Chose all \\(x\\). The curve turns at \\(x = 2\\), so its gradient is positive on one side and negative on the other.",
        "misconceptionId": "G9-SIGN:w2-A"
      },
      {
        "text": "\\(x &gt; 2\\)",
        "correct": true,
        "feedback": "Correct. The curve turns at \\(x = 2\\). It goes down from left to right for \\(x &gt; 2\\)."
      },
      {
        "text": "\\(x &lt; 0\\) or \\(x &gt; 4\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; 0\\) or \\(x &gt; 4\\). That is where the curve is below the \\(x\\)-axis; the sign of the gradient depends on whether the curve goes up or down, not on where it sits.",
        "misconceptionId": "G9-SIGN:w2-C"
      },
      {
        "text": "\\(x &lt; 2\\)",
        "correct": false,
        "feedback": "Chose \\(x &lt; 2\\). There the curve goes up; check the direction from left to right on each side of the turn at \\(x = 2\\).",
        "misconceptionId": "G9-TURNING:w2-D"
      }
    ],
    "retryHint": "The gradient is negative where the curve goes down from left to right.",
    "backward": "Graphs of curves and their turning points, from Chapter 9 (Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:w2-A",
        "description": "Chose all \\(x\\)",
        "rootCause": "Sign Error (Negative Numbers) — The curve turns at \\(x = 2\\), so its gradient is positive on one side and negative on the other.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIGN:w2-C",
        "description": "Chose \\(x &lt; 0\\) or \\(x &gt; 4\\)",
        "rootCause": "Sign Error (Negative Numbers) — That is where the curve is below the \\(x\\)-axis; the sign of the gradient depends on whether the curve goes up or down, not on where it sits.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-TURNING:w2-D",
        "description": "Chose \\(x &lt; 2\\)",
        "rootCause": "Turning Point Misidentified on a Graph — There the curve goes up; check the direction from left to right on each side of the turn at \\(x = 2\\).",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "tier": "S",
    "question": "Use the speed-time graph (t in s, \\(v\\) in m/s) to give the speed of a train at the moment \\(t = 20\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 264\" width=\"382\" height=\"264\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 100 and v from 0 to 35; one square across is 10 s and one square up is 5 m/s; a graph is drawn in straight sections through (0, 0), (30, 30), (60, 30), (100, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 100 and v from 0 to 35; one square across is 10 s and one square up is 5 m/s; a graph is drawn in straight sections through (0, 0), (30, 30), (60, 30), (100, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"326\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,230 323,225 323,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"240\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"xt\" x=\"230\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">90</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">100</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"origin\" x=\"29\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,230 118,62 202,62 314,230\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"230\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"314\" cy=\"230\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(20\\) m/s",
        "correct": true,
        "feedback": "Correct. Up from \\(t = 20\\) to the graph, then across: \\(v = 20\\) m/s."
      },
      {
        "text": "\\(30\\) m/s",
        "correct": false,
        "feedback": "Chose \\(30\\) m/s. That is the value at the end of the straight section, not at the point asked for.",
        "misconceptionId": "G9-GRAPHREAD:w3-B"
      },
      {
        "text": "\\(4\\) m/s",
        "correct": false,
        "feedback": "Chose \\(4\\) m/s. It counts squares, \\(4\\) squares, but each square is \\(5\\): \\(4 × 5 = 20\\).",
        "misconceptionId": "G9-GRAPHREAD:w3-C"
      },
      {
        "text": "\\(25\\) m/s",
        "correct": false,
        "feedback": "Chose \\(25\\) m/s. It reads the grid line next to the right one; the graph is at \\(20\\) there.",
        "misconceptionId": "G9-GRAPHREAD:w3-D"
      }
    ],
    "retryHint": "Go from the given value to the graph, then across, using the scale.",
    "backward": "Reading values from a graph with a scale, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHREAD:w3-B",
        "description": "Chose \\(30\\) m/s",
        "rootCause": "Graph Read at the Wrong Grid Line — That is the value at the end of the straight section, not at the point asked for.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w3-C",
        "description": "Chose \\(4\\) m/s",
        "rootCause": "Graph Read at the Wrong Grid Line — It counts squares, \\(4\\) squares, but each square is \\(5\\): \\(4 × 5 = 20\\).",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w3-D",
        "description": "Chose \\(25\\) m/s",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads the grid line next to the right one; the graph is at \\(20\\) there.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "tier": "S",
    "question": "What is \\(\\frac{dy}{dx}\\) for \\(y = (\\frac{8}{3})x^{3}\\)?",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = 8x^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 8x^{3}\\). It multiplies by the power, \\(3 × \\frac{8}{3} = 8\\), but keeps \\(x^{3}\\); the power also goes down by \\(1\\), to \\(x^{2}\\).",
        "misconceptionId": "G9-INDEX:w4-A"
      },
      {
        "text": "\\(\\frac{dy}{dx} = (\\frac{16}{3})x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = (\\frac{16}{3})x^{2}\\). It multiplies by the new power, \\(2 × \\frac{8}{3} = \\frac{16}{3}\\); multiply by the old power \\(3\\).",
        "misconceptionId": "G9-INDEX:w4-B"
      },
      {
        "text": "\\(\\frac{dy}{dx} = (\\frac{8}{3})x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = (\\frac{8}{3})x^{2}\\). It lowers the power to \\(x^{2}\\) but keeps \\(\\frac{8}{3}\\) in front; multiply by the old power too: \\(3 × \\frac{8}{3} = 8\\).",
        "misconceptionId": "G9-INDEX:w4-C"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 8x^{2}\\)",
        "correct": true,
        "feedback": "Correct. Multiply by the power: \\(3 × \\frac{8}{3} = 8\\). Lower the power by \\(1\\): \\(x^{2}\\). So \\(\\frac{dy}{dx} = 8x^{2}\\)."
      }
    ],
    "retryHint": "Multiply by the power, then lower the power by \\(1\\).",
    "backward": "Indices, including negative indices, from Chapter 1 (Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w4-A",
        "description": "Chose \\(\\frac{dy}{dx} = 8x^{3}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies by the power, \\(3 × \\frac{8}{3} = 8\\), but keeps \\(x^{3}\\); the power also goes down by \\(1\\), to \\(x^{2}\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:w4-B",
        "description": "Chose \\(\\frac{dy}{dx} = (\\frac{16}{3})x^{2}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies by the new power, \\(2 × \\frac{8}{3} = \\frac{16}{3}\\); multiply by the old power \\(3\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:w4-C",
        "description": "Chose \\(\\frac{dy}{dx} = (\\frac{8}{3})x^{2}\\)",
        "rootCause": "Exponent Rule Confused — It lowers the power to \\(x^{2}\\) but keeps \\(\\frac{8}{3}\\) in front; multiply by the old power too: \\(3 × \\frac{8}{3} = 8\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "tier": "S",
    "question": "Use the speed-time graph of a metro train (t s, \\(v\\) m/s) to find the distance it covers while its speed is constant.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 298 208\" width=\"298\" height=\"208\" role=\"img\" aria-label=\"A coordinate grid with t from 0 to 70 and v from 0 to 25; one square across is 10 s and one square up is 5 m/s; a graph is drawn in straight sections through (0, 0), (30, 20), (40, 20), (70, 0).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with t from 0 to 70 and v from 0 to 25; one square across is 10 s and one square up is 5 m/s; a graph is drawn in straight sections through (0, 0), (30, 20), (40, 20), (70, 0).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"230\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"230\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"230\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"230\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"230\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"230\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"242\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"248,174 239,169 239,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"184\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"246\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (s)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">v (m/s)</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"xt\" x=\"202\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"xt\" x=\"230\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"origin\" x=\"29\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,174 118,62 146,62 230,174\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"62\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"230\" cy=\"174\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(100\\) m",
        "correct": false,
        "feedback": "Chose \\(100\\) m. It halves \\(20 × 10\\) as if the shape were a triangle; under a flat section it is a rectangle.",
        "misconceptionId": "G9-AREA:w5-A"
      },
      {
        "text": "\\(200\\) m",
        "correct": true,
        "feedback": "Correct. Constant speed \\(20\\) m/s for \\(10\\) s: distance = \\(20 × 10 = 200\\) m."
      },
      {
        "text": "\\(30\\) m",
        "correct": false,
        "feedback": "Chose \\(30\\) m. It adds the speed and the time, \\(20 + 10\\); the distance is the rectangle's area, \\(20 × 10\\).",
        "misconceptionId": "G9-RATE:w5-C"
      },
      {
        "text": "\\(20\\) m",
        "correct": false,
        "feedback": "Chose \\(20\\) m. That is the speed; distance = speed × time = \\(20 × 10\\).",
        "misconceptionId": "G9-RATE:w5-D"
      }
    ],
    "retryHint": "Distance = speed × time: the area of the rectangle under the flat section.",
    "backward": "The area of rectangles, triangles and trapezia, from earlier years.",
    "forward": "In a later chapter (Chapter 16) the areas of other shapes are found.",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:w5-A",
        "description": "Chose \\(100\\) m",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — It halves \\(20 × 10\\) as if the shape were a triangle; under a flat section it is a rectangle.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      },
      {
        "misconceptionId": "G9-RATE:w5-C",
        "description": "Chose \\(30\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — It adds the speed and the time, \\(20 + 10\\); the distance is the rectangle's area, \\(20 × 10\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:w5-D",
        "description": "Chose \\(20\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the speed; distance = speed × time = \\(20 × 10\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "tier": "C",
    "question": "The curve \\(y = 2x^{2} − 6x − 4\\) has one turning point. At what \\(x\\) is it?",
    "options": [
      {
        "text": "\\(x = 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = 6\\). It stops at \\(4x = 6\\); divide by \\(4\\) as well.",
        "misconceptionId": "G9-INCOMPLETE:w6-A"
      },
      {
        "text": "\\(x = \\frac{3}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = 4x − 6 = 0\\), so \\(x = 6 ÷ 4 = \\frac{3}{2}\\)."
      },
      {
        "text": "\\(x = −\\frac{3}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −\\frac{3}{2}\\). The sign is wrong: at \\(x = −\\frac{3}{2}\\) the gradient is \\(−12\\), not \\(0\\).",
        "misconceptionId": "G9-SIGN:w6-C"
      },
      {
        "text": "\\(x = −\\frac{17}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −\\frac{17}{2}\\). That is the \\(y\\)-value of the turning point; the question asks for \\(x\\).",
        "misconceptionId": "G9-WRONGQ:w6-D"
      }
    ],
    "retryHint": "Differentiate, set \\(\\frac{dy}{dx} = 0\\), solve for \\(x\\).",
    "backward": "Graphs of curves and their turning points, from Chapter 9 (Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w6-A",
        "description": "Chose \\(x = 6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It stops at \\(4x = 6\\); divide by \\(4\\) as well.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIGN:w6-C",
        "description": "Chose \\(x = −\\frac{3}{2}\\)",
        "rootCause": "Sign Error (Negative Numbers) — The sign is wrong: at \\(x = −\\frac{3}{2}\\) the gradient is \\(−12\\), not \\(0\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-WRONGQ:w6-D",
        "description": "Chose \\(x = −\\frac{17}{2}\\)",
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
    "tier": "S",
    "question": "A shop prices rice by weight; the graph shows the cost in rupees (up) of up to \\(10\\) kg (across). How much does a \\(9\\) kg bag of rice cost?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 419 628\" width=\"419\" height=\"628\" role=\"img\" aria-label=\"A coordinate grid with m from 0 to 11 and ₹ from 0 to 400; one square across is 1 kg and one square up is 20; a graph is drawn in straight sections through (0, 0), (10, 400).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with m from 0 to 11 and ₹ from 0 to 400; one square across is 1 kg and one square up is 20; a graph is drawn in straight sections through (0, 0), (10, 400).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"594\" x2=\"342\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"566\" x2=\"342\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"342\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"342\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"342\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"342\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"342\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"342\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"342\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"594\" x2=\"354\" y2=\"594\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,594 351,589 351,599\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"604\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"614\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">m (kg)</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">₹</text>\n<text class=\"xt\" x=\"62\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"609\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"570\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"yt\" x=\"29\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"yt\" x=\"29\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">100</text>\n<text class=\"yt\" x=\"29\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">120</text>\n<text class=\"yt\" x=\"29\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">140</text>\n<text class=\"yt\" x=\"29\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">160</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">180</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">200</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">220</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">240</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">260</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">280</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">300</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">320</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">340</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">360</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">380</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">400</text>\n<text class=\"origin\" x=\"29\" y=\"609\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,594 314,34\" fill=\"none\" stroke=\"#006eb8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"594\" r=\"3\" fill=\"#006eb8\"/>\n<circle class=\"gvert\" cx=\"314\" cy=\"34\" r=\"3\" fill=\"#006eb8\"/>\n</svg></div>",
    "options": [
      {
        "text": "₹\\(320\\)",
        "correct": false,
        "feedback": "Chose ₹\\(320\\). It reads the graph at \\(8\\), the grid line before \\(9\\).",
        "misconceptionId": "G9-GRAPHREAD:w7-A"
      },
      {
        "text": "₹\\(400\\)",
        "correct": false,
        "feedback": "Chose ₹\\(400\\). It reads the graph at \\(10\\), the next grid line along, not at \\(9\\).",
        "misconceptionId": "G9-GRAPHREAD:w7-B"
      },
      {
        "text": "₹\\(380\\)",
        "correct": false,
        "feedback": "Chose ₹\\(380\\). It reads one grid line too high; each square up is \\(20\\), and the line is at \\(360\\).",
        "misconceptionId": "G9-GRAPHREAD:w7-C"
      },
      {
        "text": "₹\\(360\\)",
        "correct": true,
        "feedback": "Correct. Up from \\(9\\) to the line, then across: ₹\\(360\\) (each square up is ₹\\(20\\))."
      }
    ],
    "retryHint": "Go up from the given amount to the line, then across, using the scale.",
    "backward": "Reading values from a graph with a scale, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHREAD:w7-A",
        "description": "Chose ₹\\(320\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads the graph at \\(8\\), the grid line before \\(9\\).",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w7-B",
        "description": "Chose ₹\\(400\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads the graph at \\(10\\), the next grid line along, not at \\(9\\).",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      },
      {
        "misconceptionId": "G9-GRAPHREAD:w7-C",
        "description": "Chose ₹\\(380\\)",
        "rootCause": "Graph Read at the Wrong Grid Line — It reads one grid line too high; each square up is \\(20\\), and the line is at \\(360\\).",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "tier": "S",
    "question": "Follow the drawn curve \\(y = x^{3} + 2x^{2}\\) from left to right, past the marked points P, Q, R and S. Between which two neighbouring marked points does the curve stop rising and start to fall?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 236 796\" width=\"236\" height=\"796\" role=\"img\" aria-label=\"A coordinate grid with x from −4 to 2 and y from −13 to 13; point P at (−3, −9); point Q at (−1, 1); point R at (0, 0); point S at (1, 3); the curve y = x³ + 2x² is drawn for x from −3 to 1.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −4 to 2 and y from −13 to 13; point P at (−3, −9); point Q at (−1, 1); point R at (0, 0); point S at (1, 3); the curve y = x³ + 2x² is drawn for x from −3 to 1.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"762\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"762\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"762\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"762\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"762\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"762\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"762\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"762\" x2=\"202\" y2=\"762\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"734\" x2=\"202\" y2=\"734\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"706\" x2=\"202\" y2=\"706\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"678\" x2=\"202\" y2=\"678\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"650\" x2=\"202\" y2=\"650\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"622\" x2=\"202\" y2=\"622\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"594\" x2=\"202\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"566\" x2=\"202\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"202\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"202\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"202\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"202\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"202\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"202\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"202\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"202\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"202\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"398\" x2=\"214\" y2=\"398\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,398 211,393 211,403\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"146\" y1=\"772\" x2=\"146\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"146,16 141,25 151,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"418\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"156\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"62\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"90\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"118\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"174\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"202\" y=\"413\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"141\" y=\"766\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−13</text>\n<text class=\"yt\" x=\"141\" y=\"738\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−12</text>\n<text class=\"yt\" x=\"141\" y=\"710\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−11</text>\n<text class=\"yt\" x=\"141\" y=\"682\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−10</text>\n<text class=\"yt\" x=\"141\" y=\"654\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"141\" y=\"626\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"141\" y=\"598\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"141\" y=\"570\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"141\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"141\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"141\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"141\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"141\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"141\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"141\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"141\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"141\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"141\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"141\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"141\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"141\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"141\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"141\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"141\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"141\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"141\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13</text>\n<text class=\"origin\" x=\"141\" y=\"413\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"62.00,650.00 62.70,639.62 63.40,629.49 64.10,619.59 64.80,609.93 65.50,600.51 66.20,591.32 66.90,582.35 67.60,573.62 68.30,565.10 69.00,556.81 69.70,548.74 70.40,540.88 71.10,533.24 71.80,525.81 72.50,518.59 73.20,511.57 73.90,504.75 74.60,498.14 75.30,491.72 76.00,485.50 76.70,479.47 77.40,473.63 78.10,467.98 78.80,462.51 79.50,457.23 80.20,452.12 80.90,447.19 81.60,442.44 82.30,437.85 83.00,433.44 83.70,429.19 84.40,425.10 85.10,421.18 85.80,417.41 86.50,413.80 87.20,410.35 87.90,407.04 88.60,403.88 89.30,400.87 90.00,398.00 90.70,395.27 91.40,392.68 92.10,390.22 92.80,387.89 93.50,385.70 94.20,383.63 94.90,381.68 95.60,379.86 96.30,378.15 97.00,376.56 97.70,375.09 98.40,373.72 99.10,372.47 99.80,371.32 100.50,370.27 101.20,369.33 101.90,368.48 102.60,367.73 103.30,367.07 104.00,366.50 104.70,366.02 105.40,365.62 106.10,365.31 106.80,365.07 107.50,364.91 108.20,364.83 108.90,364.82 109.60,364.88 110.30,365.00 111.00,365.19 111.70,365.44 112.40,365.74 113.10,366.11 113.80,366.52 114.50,366.99 115.20,367.51 115.90,368.07 116.60,368.67 117.30,369.32 118.00,370.00 118.70,370.72 119.40,371.47 120.10,372.25 120.80,373.05 121.50,373.88 122.20,374.74 122.90,375.61 123.60,376.50 124.30,377.40 125.00,378.31 125.70,379.24 126.40,380.16 127.10,381.10 127.80,382.03 128.50,382.96 129.20,383.89 129.90,384.81 130.60,385.72 131.30,386.62 132.00,387.50 132.70,388.37 133.40,389.21 134.10,390.03 134.80,390.83 135.50,391.60 136.20,392.34 136.90,393.05 137.60,393.72 138.30,394.35 139.00,394.94 139.70,395.48 140.40,395.98 141.10,396.44 141.80,396.83 142.50,397.18 143.20,397.47 143.90,397.70 144.60,397.86 145.30,397.97 146.00,398.00 146.70,397.96 147.40,397.86 148.10,397.67 148.80,397.41 149.50,397.07 150.20,396.65 150.90,396.13 151.60,395.54 152.30,394.85 153.00,394.06 153.70,393.18 154.40,392.20 155.10,391.12 155.80,389.94 156.50,388.65 157.20,387.25 157.90,385.74 158.60,384.11 159.30,382.36 160.00,380.50 160.70,378.51 161.40,376.40 162.10,374.16 162.80,371.79 163.50,369.29 164.20,366.65 164.90,363.87 165.60,360.96 166.30,357.89 167.00,354.69 167.70,351.33 168.40,347.82 169.10,344.16 169.80,340.34 170.50,336.37 171.20,332.23 171.90,327.92 172.60,323.45 173.30,318.81 174.00,314.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"62\" cy=\"650\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"69\" y=\"642\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"118\" cy=\"370\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"362\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"146\" cy=\"398\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"390\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n<circle class=\"pt\" id=\"pt-S\" cx=\"174\" cy=\"314\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"306\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "R to S",
        "correct": false,
        "feedback": "Chose R to S. At R the gradient is \\(3 × 0^{2} + 4 × 0 = 0\\) and at S it is \\(3 × 1^{2} + 4 × 1 = 7\\), so between them the curve changes from flat to rising; look for the pair where a positive gradient has become negative.",
        "misconceptionId": "G9-SIMULT:w8-A"
      },
      {
        "text": "Q to R",
        "correct": false,
        "feedback": "Chose Q to R. At Q the gradient is \\(3 × (−1)^{2} + 4 × (−1) = −1\\) and at R it is \\(0\\), so the curve is already falling at Q and only levels out at R; the turn from rising to falling is further to the left.",
        "misconceptionId": "G9-INCOMPLETE:w8-B"
      },
      {
        "text": "nowhere between the marked points",
        "correct": false,
        "feedback": "Chose nowhere between the marked points. At P the gradient is \\(3 × (−3)^{2} + 4 × (−3) = 15\\), which is positive, and at Q it is \\(−1\\), which is negative, so the direction does change between two of the marked points; compare the sign of the gradient at each point in turn.",
        "misconceptionId": "G9-SIGN:w8-C"
      },
      {
        "text": "P to Q",
        "correct": true,
        "feedback": "Correct. The gradient of this curve is \\(3x^{2} + 4x\\): at P it is \\(15\\), so the curve is rising, and at Q it is \\(−1\\), so the curve is falling. The turn from rising to falling happens between P and Q."
      }
    ],
    "retryHint": "Work out whether the curve is rising or falling at each marked point, then find the neighbouring pair where that changes.",
    "backward": "Graphs of curves and their turning points, from Chapter 9 (Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:w8-A",
        "description": "Chose R to S",
        "rootCause": "Simultaneous Equations Substitution Error — At R the gradient is \\(3 × 0^{2} + 4 × 0 = 0\\) and at S it is \\(3 × 1^{2} + 4 × 1 = 7\\), so between them the curve changes from flat to rising; look for the pair where a positive gradient has become negative.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w8-B",
        "description": "Chose Q to R",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — At Q the gradient is \\(3 × (−1)^{2} + 4 × (−1) = −1\\) and at R it is \\(0\\), so the curve is already falling at Q and only levels out at R; the turn from rising to falling is further to the left.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIGN:w8-C",
        "description": "Chose nowhere between the marked points",
        "rootCause": "Sign Error (Negative Numbers) — At P the gradient is \\(3 × (−3)^{2} + 4 × (−3) = 15\\), which is positive, and at Q it is \\(−1\\), which is negative, so the direction does change between two of the marked points; compare the sign of the gradient at each point in turn.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "tier": "S",
    "question": "The gradient of a curve is given by \\(\\frac{dy}{dx} = 5x + 10\\). Where is the curve flat?",
    "options": [
      {
        "text": "\\(x = 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = 5\\). That is the coefficient of \\(x\\); set the whole expression equal to \\(0\\) and solve.",
        "misconceptionId": "G9-DEGREE:d1-A"
      },
      {
        "text": "\\(x = −\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(x = −\\frac{1}{2}\\). It divides \\(5\\) by \\(−10\\); from \\(5x = −10\\), divide \\(−10\\) by \\(5\\).",
        "misconceptionId": "G9-WRONGOP:d1-B"
      },
      {
        "text": "\\(x = −2\\)",
        "correct": true,
        "feedback": "Correct. Set \\(5x + 10 = 0\\): \\(5x = −10\\), so \\(x = −10 ÷ 5 = −2\\)."
      },
      {
        "text": "\\(x = 10\\)",
        "correct": false,
        "feedback": "Chose \\(x = 10\\). That is the number term; divide it by \\(5\\), the coefficient of \\(x\\).",
        "misconceptionId": "G9-DEGREE:d1-D"
      }
    ],
    "backward": "Solving linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DEGREE:d1-A",
        "description": "Chose \\(x = 5\\)",
        "rootCause": "Coefficient, Term or Degree Misread — That is the coefficient of \\(x\\); set the whole expression equal to \\(0\\) and solve.",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-WRONGOP:d1-B",
        "description": "Chose \\(x = −\\frac{1}{2}\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(5\\) by \\(−10\\); from \\(5x = −10\\), divide \\(−10\\) by \\(5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-DEGREE:d1-D",
        "description": "Chose \\(x = 10\\)",
        "rootCause": "Coefficient, Term or Degree Misread — That is the number term; divide it by \\(5\\), the coefficient of \\(x\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "tier": "C",
    "question": "A rambler travels at \\(3\\) km/h for \\(60\\) minutes, waits \\(30\\) minutes, then travels at \\(4\\) km/h for \\(30\\) minutes. What is their average speed for the whole journey?",
    "options": [
      {
        "text": "\\(\\frac{3}{2}\\) km/h",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{2}\\) km/h. It uses only the first \\(3\\) km: \\(3 × 60 ÷ 120 = \\frac{3}{2}\\); the total distance is \\(5\\) km.",
        "misconceptionId": "G9-RATE:d2-A"
      },
      {
        "text": "\\(\\frac{10}{3}\\) km/h",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{3}\\) km/h. It leaves out the \\(30\\)-minute stop: \\(5 × 60 ÷ 90\\); the stop is part of the journey time.",
        "misconceptionId": "G9-TIME:d2-B"
      },
      {
        "text": "\\(\\frac{5}{2}\\) km/h",
        "correct": true,
        "feedback": "Correct. Total distance \\(3 + 2 = 5\\) km. Total time \\(60 + 30 + 30 = 120\\) minutes = \\(2\\) hours. Average speed = \\(5 × 60 ÷ 120 = \\frac{5}{2}\\) km/h."
      },
      {
        "text": "\\(\\frac{7}{2}\\) km/h",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{2}\\) km/h. It takes the mean of the two speeds, \\((3 + 4) ÷ 2 = \\frac{7}{2}\\); the sections last different times and the stop counts too.",
        "misconceptionId": "G9-WRONGOP:d2-D"
      }
    ],
    "backward": "Speed = distance ÷ time and changing units, from Chapter 5 (Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d2-A",
        "description": "Chose \\(\\frac{3}{2}\\) km/h",
        "rootCause": "Rate Misread (Speed, Density, Average) — It uses only the first \\(3\\) km: \\(3 × 60 ÷ 120 = \\frac{3}{2}\\); the total distance is \\(5\\) km.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-TIME:d2-B",
        "description": "Chose \\(\\frac{10}{3}\\) km/h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It leaves out the \\(30\\)-minute stop: \\(5 × 60 ÷ 90\\); the stop is part of the journey time.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-WRONGOP:d2-D",
        "description": "Chose \\(\\frac{7}{2}\\) km/h",
        "rootCause": "Wrong Operation Substituted — It takes the mean of the two speeds, \\((3 + 4) ÷ 2 = \\frac{7}{2}\\); the sections last different times and the stop counts too.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "tier": "H",
    "question": "The fence for a \\(128\\) m² garden against a wall has length L = \\(2x + \\frac{128}{x}\\) m, where \\(x\\) m is a side. Find the least possible fence length.",
    "options": [
      {
        "text": "\\(130\\) m",
        "correct": false,
        "feedback": "Chose \\(130\\) m. That is the value at \\(x = 1\\): \\(2 + 128\\); first find the \\(x\\) where the derivative is \\(0\\).",
        "misconceptionId": "G9-DERIVATIVE:d3-A"
      },
      {
        "text": "\\(32\\) m",
        "correct": true,
        "feedback": "Correct. Derivative \\(2 − \\frac{128}{x^{2}} = 0\\) gives \\(x^{2} = 64\\), \\(x = 8\\). The derivative is negative just before \\(x = 8\\) and positive just after, so this is the least value: \\(2 × 8 + 128 ÷ 8 = 32\\)."
      },
      {
        "text": "\\(8\\) m",
        "correct": false,
        "feedback": "Chose \\(8\\) m. That is the \\(x\\) that gives the least value; put \\(x = 8\\) back in.",
        "misconceptionId": "G9-COMPARE:d3-C"
      },
      {
        "text": "\\(68\\) m",
        "correct": false,
        "feedback": "Chose \\(68\\) m. It uses \\(x = 128 ÷ (2 × 2) = 32\\), as for a quadratic; here the derivative \\(2 − \\frac{128}{x^{2}} = 0\\) gives \\(x^{2} = 64\\).",
        "misconceptionId": "G9-QUADRATIC:d3-D"
      }
    ],
    "backward": "Indices, including negative indices, from Chapter 1 (Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DERIVATIVE:d3-A",
        "description": "Chose \\(130\\) m",
        "rootCause": "Differentiation Rule Misapplied — That is the value at \\(x = 1\\): \\(2 + 128\\); first find the \\(x\\) where the derivative is \\(0\\).",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      },
      {
        "misconceptionId": "G9-COMPARE:d3-C",
        "description": "Chose \\(8\\) m",
        "rootCause": "Values Not Actually Compared — That is the \\(x\\) that gives the least value; put \\(x = 8\\) back in.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-QUADRATIC:d3-D",
        "description": "Chose \\(68\\) m",
        "rootCause": "Quadratic Equation Solved Incorrectly (Lost Solution) — It uses \\(x = 128 ÷ (2 × 2) = 32\\), as for a quadratic; here the derivative \\(2 − \\frac{128}{x^{2}} = 0\\) gives \\(x^{2} = 64\\).",
        "remediation": "Never divide by x (you lose x = 0); factorise or use the formula, and keep both ± roots, dividing the whole top by 2a."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "tier": "C",
    "question": "Differentiate \\(y = 4x^{2} + \\frac{9}{x}\\). (Write \\(\\frac{9}{x}\\) as \\(9x\\)⁻¹ first.)",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = 8x − \\frac{9}{x^{2}}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{9}{x} = 9x\\) to the power \\((−1)\\); multiply by \\(−1\\) and lower the power to \\(−2\\). \\(\\frac{dy}{dx} = 8x − \\frac{9}{x^{2}}\\)."
      },
      {
        "text": "\\(\\frac{dy}{dx} = 8x − \\frac{9}{x}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 8x − \\frac{9}{x}\\). It multiplies by the power but keeps it at \\(−1\\); lower it by \\(1\\), to \\(−2\\).",
        "misconceptionId": "G9-INDEX:d4-B"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 8x + 9\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 8x + 9\\). It differentiates the bottom of the fraction; write \\(\\frac{9}{x}\\) as a power of \\(x\\) first.",
        "misconceptionId": "G9-INDEX:d4-C"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 8x + \\frac{9}{x^{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 8x + \\frac{9}{x^{2}}\\). It loses the minus sign: the power \\(−1\\) is negative, so \\(−1 × 9 = −9\\).",
        "misconceptionId": "G9-INDEX:d4-D"
      }
    ],
    "backward": "Indices, including negative indices, from Chapter 1 (Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d4-B",
        "description": "Chose \\(\\frac{dy}{dx} = 8x − \\frac{9}{x}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies by the power but keeps it at \\(−1\\); lower it by \\(1\\), to \\(−2\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:d4-C",
        "description": "Chose \\(\\frac{dy}{dx} = 8x + 9\\)",
        "rootCause": "Exponent Rule Confused — It differentiates the bottom of the fraction; write \\(\\frac{9}{x}\\) as a power of \\(x\\) first.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:d4-D",
        "description": "Chose \\(\\frac{dy}{dx} = 8x + \\frac{9}{x^{2}}\\)",
        "rootCause": "Exponent Rule Confused — It loses the minus sign: the power \\(−1\\) is negative, so \\(−1 × 9 = −9\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "tier": "S",
    "question": "A plane speeds up steadily from \\(26\\) m/s to \\(33\\) m/s in \\(2\\) s. What is its acceleration?",
    "options": [
      {
        "text": "\\(33\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(33\\) m/s². That is a speed, not an acceleration; divide the change in speed by the time.",
        "misconceptionId": "G9-RATE:d5-A"
      },
      {
        "text": "\\(\\frac{7}{2}\\) m/s²",
        "correct": true,
        "feedback": "Correct. Change in speed \\(33 − 26 = 7\\) m/s in \\(2\\) s: \\(7 ÷ 2 = \\frac{7}{2}\\) m/s²."
      },
      {
        "text": "\\(14\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(14\\) m/s². It works out \\(7 × 2 = 14\\); acceleration is change in speed ÷ time.",
        "misconceptionId": "G9-RATE:d5-C"
      },
      {
        "text": "\\(\\frac{33}{2}\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(\\frac{33}{2}\\) m/s². It divides \\(33\\) by \\(2\\); use the change in speed, \\(33 − 26 = 7\\).",
        "misconceptionId": "G9-RATE:d5-D"
      }
    ],
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d5-A",
        "description": "Chose \\(33\\) m/s²",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is a speed, not an acceleration; divide the change in speed by the time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d5-C",
        "description": "Chose \\(14\\) m/s²",
        "rootCause": "Rate Misread (Speed, Density, Average) — It works out \\(7 × 2 = 14\\); acceleration is change in speed ÷ time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d5-D",
        "description": "Chose \\(\\frac{33}{2}\\) m/s²",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides \\(33\\) by \\(2\\); use the change in speed, \\(33 − 26 = 7\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "tier": "C",
    "question": "For the curve \\(y = kx^{3} − 5x^{2}\\), where \\(k\\) is a constant, the gradient is \\(2\\) at \\(x = 1\\). Work out the gradient of the curve at \\(x = −2\\).",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = 68\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = 3kx^{2} − 10x\\), so at \\(x = 1\\) the gradient is \\(3k − 10 = 2\\), giving \\(3k = 12\\) and \\(k = 4\\). Then \\(\\frac{dy}{dx} = 12x^{2} − 10x\\), and at \\(x = −2\\) this is \\(48 + 20 = 68\\)."
      },
      {
        "text": "\\(\\frac{dy}{dx} = −12\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = −12\\). It solves \\(3k − 10 = 2\\) as \\(3k = 2 − 10 = −8\\), so \\(k = −\\frac{8}{3}\\) and the gradient comes out as \\(3 × (−\\frac{8}{3}) × 4 − 10 × (−2) = −12\\); moving the \\(−10\\) to the other side changes its sign, so \\(3k = 2 + 10 = 12\\).",
        "misconceptionId": "G9-REARRANGE:d6-B"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 44\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 44\\). It takes \\(k\\) to be the given gradient, \\(k = 2\\), so \\(\\frac{dy}{dx} = 6x^{2} − 10x\\) and at \\(x = −2\\) that is \\(24 + 20 = 44\\); the \\(2\\) is the value of \\(\\frac{dy}{dx}\\) at \\(x = 1\\), not the coefficient \\(k\\).",
        "misconceptionId": "G9-DEGREE:d6-C"
      },
      {
        "text": "\\(\\frac{dy}{dx} = −52\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = −52\\). It puts \\(x = −2\\) into the curve itself, with \\(k = 4\\): \\(4 × (−8) − 5 × 4 = −52\\); differentiate first, then substitute.",
        "misconceptionId": "G9-DERIVATIVE:d6-D"
      }
    ],
    "backward": "Substituting into a function, from Chapter 7 (Ch7).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:d6-B",
        "description": "Chose \\(\\frac{dy}{dx} = −12\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It solves \\(3k − 10 = 2\\) as \\(3k = 2 − 10 = −8\\), so \\(k = −\\frac{8}{3}\\) and the gradient comes out as \\(3 × (−\\frac{8}{3}) × 4 − 10 × (−2) = −12\\); moving the \\(−10\\) to the other side changes its sign, so \\(3k = 2 + 10 = 12\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-DEGREE:d6-C",
        "description": "Chose \\(\\frac{dy}{dx} = 44\\)",
        "rootCause": "Coefficient, Term or Degree Misread — It takes \\(k\\) to be the given gradient, \\(k = 2\\), so \\(\\frac{dy}{dx} = 6x^{2} − 10x\\) and at \\(x = −2\\) that is \\(24 + 20 = 44\\); the \\(2\\) is the value of \\(\\frac{dy}{dx}\\) at \\(x = 1\\), not the coefficient \\(k\\).",
        "remediation": "The coefficient is the number in front of the letter (1 if none is written); count every letter in a term for its degree."
      },
      {
        "misconceptionId": "G9-DERIVATIVE:d6-D",
        "description": "Chose \\(\\frac{dy}{dx} = −52\\)",
        "rootCause": "Differentiation Rule Misapplied — It puts \\(x = −2\\) into the curve itself, with \\(k = 4\\): \\(4 × (−8) − 5 × 4 = −52\\); differentiate first, then substitute.",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "tier": "S",
    "question": "A plane speeds up steadily from rest to \\(15\\) m/s in \\(10\\) s. How far does it travel in that time?",
    "options": [
      {
        "text": "\\(25\\) m",
        "correct": false,
        "feedback": "Chose \\(25\\) m. It adds \\(15\\) and \\(10\\); the distance is ½ × base × height of the triangle.",
        "misconceptionId": "G9-WRONGOP:d7-A"
      },
      {
        "text": "\\(75\\) m",
        "correct": true,
        "feedback": "Correct. The area is a triangle: ½ × \\(10 × 15 = 75\\) m."
      },
      {
        "text": "\\(15\\) m",
        "correct": false,
        "feedback": "Chose \\(15\\) m. That is the top speed; distance is the area ½ × \\(10 × 15\\).",
        "misconceptionId": "G9-RATE:d7-C"
      },
      {
        "text": "\\(\\frac{15}{2}\\) m",
        "correct": false,
        "feedback": "Chose \\(\\frac{15}{2}\\) m. That is the average speed, \\(15 ÷ 2 = \\frac{15}{2}\\) m/s; multiply it by the \\(10\\) s.",
        "misconceptionId": "G9-RATE:d7-D"
      }
    ],
    "backward": "The area of rectangles, triangles and trapezia, from earlier years.",
    "forward": "In a later chapter (Chapter 16) the areas of other shapes are found.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d7-A",
        "description": "Chose \\(25\\) m",
        "rootCause": "Wrong Operation Substituted — It adds \\(15\\) and \\(10\\); the distance is ½ × base × height of the triangle.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-RATE:d7-C",
        "description": "Chose \\(15\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the top speed; distance is the area ½ × \\(10 × 15\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d7-D",
        "description": "Chose \\(\\frac{15}{2}\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — That is the average speed, \\(15 ÷ 2 = \\frac{15}{2}\\) m/s; multiply it by the \\(10\\) s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "tier": "C",
    "question": "Find the positive value of \\(x\\) at which the curve \\(y = x^{3} − 11x\\) has gradient \\(37\\).",
    "options": [
      {
        "text": "\\(x = 8\\)",
        "correct": false,
        "feedback": "Chose \\(x = 8\\). It halves \\(16\\) instead of taking its square root; \\(x^{2} = 16\\) gives \\(x = 4\\).",
        "misconceptionId": "G9-SURD:d8-A"
      },
      {
        "text": "\\(x = 20\\)",
        "correct": false,
        "feedback": "Chose \\(x = 20\\). That is the \\(y\\)-value of the point; the question asks for \\(x\\).",
        "misconceptionId": "G9-WRONGQ:d8-B"
      },
      {
        "text": "\\(x = 4\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = 3x^{2} − 11 = 37\\), so \\(3x^{2} = 48\\), \\(x^{2} = 16\\), and the positive root is \\(x = 4\\)."
      },
      {
        "text": "\\(x = 16\\)",
        "correct": false,
        "feedback": "Chose \\(x = 16\\). That is \\(x^{2}\\); take the square root: \\(x^{2} = 16\\) gives \\(x = 4\\).",
        "misconceptionId": "G9-SURD:d8-D"
      }
    ],
    "backward": "Solving quadratic equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:d8-A",
        "description": "Chose \\(x = 8\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It halves \\(16\\) instead of taking its square root; \\(x^{2} = 16\\) gives \\(x = 4\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-WRONGQ:d8-B",
        "description": "Chose \\(x = 20\\)",
        "rootCause": "Wrong Value Reported — That is the \\(y\\)-value of the point; the question asks for \\(x\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-SURD:d8-D",
        "description": "Chose \\(x = 16\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — That is \\(x^{2}\\); take the square root: \\(x^{2} = 16\\) gives \\(x = 4\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "tier": "T",
    "question": "The curve \\(y = \\frac{7}{x}\\) has gradient function \\(\\frac{dy}{dx} = −\\frac{7}{x^{2}}\\). How steep is it where \\(x = 3\\)?",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = −\\frac{7}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = −\\frac{7}{3}\\). It divides \\(−7\\) by \\(3\\), using \\(x\\) instead of \\(x^{2}\\); \\(x^{2} = 9\\).",
        "misconceptionId": "G9-WRONGOP:d9-A"
      },
      {
        "text": "\\(\\frac{dy}{dx} = \\frac{7}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = \\frac{7}{9}\\). It loses the minus sign; \\(x^{2} = 9\\) is positive, so \\(−7 ÷ 9\\) is negative.",
        "misconceptionId": "G9-SIGN:d9-B"
      },
      {
        "text": "\\(\\frac{dy}{dx} = −\\frac{7}{9}\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} = 3 × 3 = 9\\), so \\(\\frac{dy}{dx} = −7 ÷ 9 = −\\frac{7}{9}\\)."
      },
      {
        "text": "\\(\\frac{dy}{dx} = \\frac{7}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = \\frac{7}{3}\\). That is the \\(y\\)-value \\(7 ÷ 3\\) on the curve, not the gradient.",
        "misconceptionId": "G9-GRADIENT:d9-D"
      }
    ],
    "backward": "Indices, including negative indices, from Chapter 1 (Ch1).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d9-A",
        "description": "Chose \\(\\frac{dy}{dx} = −\\frac{7}{3}\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(−7\\) by \\(3\\), using \\(x\\) instead of \\(x^{2}\\); \\(x^{2} = 9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-SIGN:d9-B",
        "description": "Chose \\(\\frac{dy}{dx} = \\frac{7}{9}\\)",
        "rootCause": "Sign Error (Negative Numbers) — It loses the minus sign; \\(x^{2} = 9\\) is positive, so \\(−7 ÷ 9\\) is negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-GRADIENT:d9-D",
        "description": "Chose \\(\\frac{dy}{dx} = \\frac{7}{3}\\)",
        "rootCause": "Gradient of a Graph Misread — That is the \\(y\\)-value \\(7 ÷ 3\\) on the curve, not the gradient.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "tier": "C",
    "question": "A go-kart sets off from rest and speeds up steadily, reaching \\(36\\) km/h after the first \\(40\\) m. How large is the acceleration, in m/s²?",
    "options": [
      {
        "text": "\\(\\frac{5}{4}\\) m/s²",
        "correct": true,
        "feedback": "Correct. \\(36\\) km/h ÷ \\(3.6 = 10\\) m/s. From rest the average speed is \\(10 ÷ 2 = 5\\) m/s, so the \\(40\\) m takes \\(40 ÷ 5 = 8\\) s. Acceleration = \\(10 ÷ 8 = \\frac{5}{4}\\) m/s²."
      },
      {
        "text": "\\(\\frac{5}{2}\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{2}\\) m/s². It takes the whole \\(40\\) m as covered at \\(10\\) m/s, \\(40 ÷ 10 = 4\\) s, and then \\(10 ÷ 4\\); the go-kart starts from rest, so the average speed over those metres is only \\(5\\) m/s.",
        "misconceptionId": "G9-RATE:d10-B"
      },
      {
        "text": "\\(\\frac{4}{5}\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{5}\\) m/s². It divides the time by the speed, \\(8 ÷ 10\\); acceleration = speed gained ÷ time.",
        "misconceptionId": "G9-RATE:d10-C"
      },
      {
        "text": "\\(\\frac{1}{4}\\) m/s²",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\) m/s². It divides the speed by the distance, \\(10 ÷ 40\\); acceleration is the speed gained ÷ the time taken, and the time has to be found from the average speed first.",
        "misconceptionId": "G9-RATE:d10-D"
      }
    ],
    "backward": "Speed = distance ÷ time and changing units, from Chapter 5 (Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d10-B",
        "description": "Chose \\(\\frac{5}{2}\\) m/s²",
        "rootCause": "Rate Misread (Speed, Density, Average) — It takes the whole \\(40\\) m as covered at \\(10\\) m/s, \\(40 ÷ 10 = 4\\) s, and then \\(10 ÷ 4\\); the go-kart starts from rest, so the average speed over those metres is only \\(5\\) m/s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d10-C",
        "description": "Chose \\(\\frac{4}{5}\\) m/s²",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides the time by the speed, \\(8 ÷ 10\\); acceleration = speed gained ÷ time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d10-D",
        "description": "Chose \\(\\frac{1}{4}\\) m/s²",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides the speed by the distance, \\(10 ÷ 40\\); acceleration is the speed gained ÷ the time taken, and the time has to be found from the average speed first.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "tier": "T",
    "question": "Look carefully at \\(y = 7 + 12x − 2x^{2}\\). Where is its turning point, and is it a highest or a lowest point?",
    "options": [
      {
        "text": "a maximum at (\\(25\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose a maximum at (\\(25\\), \\(3\\)). The coordinates are the wrong way round: \\(x = 3\\), \\(y = 25\\).",
        "misconceptionId": "G9-ROUND:d11-A"
      },
      {
        "text": "a minimum at (\\(3\\), \\(25\\))",
        "correct": false,
        "feedback": "Chose a minimum at (\\(3\\), \\(25\\)). The squared term is \\(−2x^{2}\\), negative, even though it is written last, so the curve opens downwards: a maximum.",
        "misconceptionId": "G9-SIGN:d11-B"
      },
      {
        "text": "a maximum at (\\(0\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose a maximum at (\\(0\\), \\(7\\)). That is where the curve crosses the \\(y\\)-axis, not where the gradient is \\(0\\).",
        "misconceptionId": "G9-GRADIENT:d11-C"
      },
      {
        "text": "a maximum at (\\(3\\), \\(25\\))",
        "correct": true,
        "feedback": "Correct. The derivative \\(12 − 4x = 0\\) gives \\(x = 3\\), and then \\(y = 25\\). The squared term is negative, so it is a maximum at (\\(3\\), \\(25\\))."
      }
    ],
    "backward": "Graphs of curves and their turning points, from Chapter 9 (Ch9).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d11-A",
        "description": "Chose a maximum at (\\(25\\), \\(3\\))",
        "rootCause": "Rounding or Significant Figures Error — The coordinates are the wrong way round: \\(x = 3\\), \\(y = 25\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-SIGN:d11-B",
        "description": "Chose a minimum at (\\(3\\), \\(25\\))",
        "rootCause": "Sign Error (Negative Numbers) — The squared term is \\(−2x^{2}\\), negative, even though it is written last, so the curve opens downwards: a maximum.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-GRADIENT:d11-C",
        "description": "Chose a maximum at (\\(0\\), \\(7\\))",
        "rootCause": "Gradient of a Graph Misread — That is where the curve crosses the \\(y\\)-axis, not where the gradient is \\(0\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "tier": "T",
    "question": "A round trip of \\(24\\) km each way by e-scooter: \\(24\\) km/h going, \\(12\\) km/h coming back. Find the average speed for the round trip.",
    "options": [
      {
        "text": "\\(36\\) km/h",
        "correct": false,
        "feedback": "Chose \\(36\\) km/h. It adds the speeds, \\(24 + 12\\); average speed is total distance ÷ total time.",
        "misconceptionId": "G9-RATE:d12-A"
      },
      {
        "text": "\\(16\\) km/h",
        "correct": true,
        "feedback": "Correct. Time out \\(24 ÷ 24 = 1\\) h, back \\(24 ÷ 12 = 2\\) h. Average = \\(48 ÷ 3 = 16\\) km/h."
      },
      {
        "text": "\\(24\\) km/h",
        "correct": false,
        "feedback": "Chose \\(24\\) km/h. It divides the whole \\(48\\) km by the time of the way back only, \\(2\\) hours.",
        "misconceptionId": "G9-TIME:d12-C"
      },
      {
        "text": "\\(18\\) km/h",
        "correct": false,
        "feedback": "Chose \\(18\\) km/h. It averages the speeds, \\((24 + 12) ÷ 2\\); more time is spent at the slower speed, so the average is lower.",
        "misconceptionId": "G9-RATE:d12-D"
      }
    ],
    "backward": "Speed = distance ÷ time and changing units, from Chapter 5 (Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d12-A",
        "description": "Chose \\(36\\) km/h",
        "rootCause": "Rate Misread (Speed, Density, Average) — It adds the speeds, \\(24 + 12\\); average speed is total distance ÷ total time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-TIME:d12-C",
        "description": "Chose \\(24\\) km/h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It divides the whole \\(48\\) km by the time of the way back only, \\(2\\) hours.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-RATE:d12-D",
        "description": "Chose \\(18\\) km/h",
        "rootCause": "Rate Misread (Speed, Density, Average) — It averages the speeds, \\((24 + 12) ÷ 2\\); more time is spent at the slower speed, so the average is lower.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "tier": "C",
    "question": "How many seconds after braking does a truck come to rest, if it was going at \\(36\\) km/h and slows by \\(2\\) m/s²?",
    "options": [
      {
        "text": "\\(25\\) s",
        "correct": false,
        "feedback": "Chose \\(25\\) s. That is the stopping distance in metres, ½ × \\(5 × 10\\); the question asks for the time, speed ÷ deceleration.",
        "misconceptionId": "G9-WRONGQ:d13-A"
      },
      {
        "text": "\\(5\\) s",
        "correct": true,
        "feedback": "Correct. \\(36\\) km/h ÷ \\(3.6 = 10\\) m/s. Time = \\(10 ÷ 2 = 5\\) s."
      },
      {
        "text": "\\(18\\) s",
        "correct": false,
        "feedback": "Chose \\(18\\) s. It divides \\(36\\) by \\(2\\) with the speed still in km/h; change it first: \\(36 ÷ 3.6 = 10\\) m/s.",
        "misconceptionId": "G9-RATE:d13-C"
      },
      {
        "text": "\\(20\\) s",
        "correct": false,
        "feedback": "Chose \\(20\\) s. It works out \\(10 × 2 = 20\\); time = speed ÷ deceleration.",
        "misconceptionId": "G9-RATE:d13-D"
      }
    ],
    "backward": "Speed = distance ÷ time and changing units, from Chapter 5 (Ch5).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d13-A",
        "description": "Chose \\(25\\) s",
        "rootCause": "Wrong Value Reported — That is the stopping distance in metres, ½ × \\(5 × 10\\); the question asks for the time, speed ÷ deceleration.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-RATE:d13-C",
        "description": "Chose \\(18\\) s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides \\(36\\) by \\(2\\) with the speed still in km/h; change it first: \\(36 ÷ 3.6 = 10\\) m/s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d13-D",
        "description": "Chose \\(20\\) s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It works out \\(10 × 2 = 20\\); time = speed ÷ deceleration.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "tier": "H",
    "question": "Rest to top speed in \\(19\\) s, steady for \\(12\\) s, top speed to rest in \\(17\\) s: a monorail covers \\(240\\) m in all. Find the top speed.",
    "options": [
      {
        "text": "\\(8\\) m/s",
        "correct": true,
        "feedback": "Correct. Distance = top speed × \\((12 + (19 + 17) ÷ 2)\\) = top speed × \\(30\\). So the top speed is \\(240 ÷ 30 = 8\\) m/s."
      },
      {
        "text": "\\(\\frac{40}{3}\\) m/s",
        "correct": false,
        "feedback": "Chose \\(\\frac{40}{3}\\) m/s. It works out \\(2 × 240 ÷ (19 + 17)\\), leaving the steady section out.",
        "misconceptionId": "G9-ARITH:d14-B"
      },
      {
        "text": "\\(10\\) m/s",
        "correct": false,
        "feedback": "Chose \\(10\\) m/s. It divides \\(2 × 240\\) by the whole time; only the sloping sections are halved.",
        "misconceptionId": "G9-INCOMPLETE:d14-C"
      },
      {
        "text": "\\(5\\) m/s",
        "correct": false,
        "feedback": "Chose \\(5\\) m/s. It divides \\(240\\) m by the whole \\(48\\) s: that is the average speed, not the top speed.",
        "misconceptionId": "G9-RATE:d14-D"
      }
    ],
    "backward": "Solving linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-ARITH:d14-B",
        "description": "Chose \\(\\frac{40}{3}\\) m/s",
        "rootCause": "Computation Error — It works out \\(2 × 240 ÷ (19 + 17)\\), leaving the steady section out.",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d14-C",
        "description": "Chose \\(10\\) m/s",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(2 × 240\\) by the whole time; only the sloping sections are halved.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-RATE:d14-D",
        "description": "Chose \\(5\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides \\(240\\) m by the whole \\(48\\) s: that is the average speed, not the top speed.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "tier": "C",
    "question": "The graph shows \\(y = x^{2} − 4x + 5\\) and its tangent at \\(x = 0\\). The tangent passes through the marked points A(\\(−1\\), \\(9\\)) and B(\\(2\\), \\(−3\\)). What is the gradient of the curve at \\(x = 0\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 264 572\" width=\"264\" height=\"572\" role=\"img\" aria-label=\"A coordinate grid with x from −3 to 4 and y from −4 to 14; point A at (−1, 9); point B at (2, −3); the curve y = x² − 4x + 5 is drawn for x from −1 to 4; a straight line touching the curve at x = 0 passes through (−1, 9) and (2, −3).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −3 to 4 and y from −4 to 14; point A at (−1, 9); point B at (2, −3); the curve y = x² − 4x + 5 is drawn for x from −1 to 4; a straight line touching the curve at x = 0 passes through (−1, 9) and (2, −3).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"230\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"230\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"230\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"230\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"230\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"230\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"230\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"230\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"230\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"230\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"230\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"230\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"230\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"230\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"426\" x2=\"242\" y2=\"426\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"248,426 239,421 239,431\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"118\" y1=\"548\" x2=\"118\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"118,16 113,25 123,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"246\" y=\"446\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"128\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"62\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"90\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"146\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"174\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"202\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"230\" y=\"441\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"113\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"113\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"113\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"113\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"113\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"113\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"113\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"113\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"113\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"113\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"113\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"113\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"113\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"113\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"113\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"113\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"113\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13</text>\n<text class=\"yt\" x=\"113\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"origin\" x=\"113\" y=\"441\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"curve\" points=\"90.00,146.00 90.70,150.18 91.40,154.33 92.10,158.44 92.80,162.52 93.50,166.56 94.20,170.57 94.90,174.54 95.60,178.48 96.30,182.38 97.00,186.25 97.70,190.08 98.40,193.88 99.10,197.64 99.80,201.37 100.50,205.06 101.20,208.72 101.90,212.34 102.60,215.93 103.30,219.48 104.00,223.00 104.70,226.48 105.40,229.93 106.10,233.34 106.80,236.72 107.50,240.06 108.20,243.37 108.90,246.64 109.60,249.88 110.30,253.08 111.00,256.25 111.70,259.38 112.40,262.48 113.10,265.54 113.80,268.57 114.50,271.56 115.20,274.52 115.90,277.44 116.60,280.33 117.30,283.18 118.00,286.00 118.70,288.78 119.40,291.53 120.10,294.24 120.80,296.92 121.50,299.56 122.20,302.17 122.90,304.74 123.60,307.28 124.30,309.78 125.00,312.25 125.70,314.68 126.40,317.08 127.10,319.44 127.80,321.77 128.50,324.06 129.20,326.32 129.90,328.54 130.60,330.73 131.30,332.88 132.00,335.00 132.70,337.08 133.40,339.13 134.10,341.14 134.80,343.12 135.50,345.06 136.20,346.97 136.90,348.84 137.60,350.68 138.30,352.48 139.00,354.25 139.70,355.98 140.40,357.68 141.10,359.34 141.80,360.97 142.50,362.56 143.20,364.12 143.90,365.64 144.60,367.13 145.30,368.58 146.00,370.00 146.70,371.38 147.40,372.73 148.10,374.04 148.80,375.32 149.50,376.56 150.20,377.77 150.90,378.94 151.60,380.08 152.30,381.18 153.00,382.25 153.70,383.28 154.40,384.28 155.10,385.24 155.80,386.17 156.50,387.06 157.20,387.92 157.90,388.74 158.60,389.53 159.30,390.28 160.00,391.00 160.70,391.68 161.40,392.33 162.10,392.94 162.80,393.52 163.50,394.06 164.20,394.57 164.90,395.04 165.60,395.48 166.30,395.88 167.00,396.25 167.70,396.58 168.40,396.88 169.10,397.14 169.80,397.37 170.50,397.56 171.20,397.72 171.90,397.84 172.60,397.93 173.30,397.98 174.00,398.00 174.70,397.98 175.40,397.93 176.10,397.84 176.80,397.72 177.50,397.56 178.20,397.37 178.90,397.14 179.60,396.88 180.30,396.58 181.00,396.25 181.70,395.88 182.40,395.48 183.10,395.04 183.80,394.57 184.50,394.06 185.20,393.52 185.90,392.94 186.60,392.33 187.30,391.68 188.00,391.00 188.70,390.28 189.40,389.53 190.10,388.74 190.80,387.92 191.50,387.06 192.20,386.17 192.90,385.24 193.60,384.28 194.30,383.28 195.00,382.25 195.70,381.18 196.40,380.08 197.10,378.94 197.80,377.77 198.50,376.56 199.20,375.32 199.90,374.04 200.60,372.73 201.30,371.38 202.00,370.00 202.70,368.58 203.40,367.13 204.10,365.64 204.80,364.12 205.50,362.56 206.20,360.97 206.90,359.34 207.60,357.68 208.30,355.98 209.00,354.25 209.70,352.48 210.40,350.68 211.10,348.84 211.80,346.97 212.50,345.06 213.20,343.12 213.90,341.14 214.60,339.13 215.30,337.08 216.00,335.00 216.70,332.88 217.40,330.73 218.10,328.54 218.80,326.32 219.50,324.06 220.20,321.77 220.90,319.44 221.60,317.08 222.30,314.68 223.00,312.25 223.70,309.78 224.40,307.28 225.10,304.74 225.80,302.17 226.50,299.56 227.20,296.92 227.90,294.24 228.60,291.53 229.30,288.78 230.00,286.00\" fill=\"none\" stroke=\"#a62c37\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"55\" y1=\"34\" x2=\"181\" y2=\"538\" stroke=\"#006eb8\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"90\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"97\" y=\"192\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"174\" cy=\"510\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"528\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "gradient = \\(4\\)",
        "correct": false,
        "feedback": "Chose gradient = \\(4\\). The tangent goes down from left to right (\\(y\\) falls from \\(9\\) to \\(−3\\)), so the gradient is negative.",
        "misconceptionId": "G9-SIGN:d15-A"
      },
      {
        "text": "gradient = \\(−12\\)",
        "correct": false,
        "feedback": "Chose gradient = \\(−12\\). That is the rise from A to B, \\(−12\\); the run is \\(3\\), so divide: \\(−12 ÷ 3 = −4\\).",
        "misconceptionId": "G9-GRADIENT:d15-B"
      },
      {
        "text": "gradient = \\(−4\\)",
        "correct": true,
        "feedback": "Correct. From A to B the rise is \\(−3 − 9 = −12\\) and the run is \\(2 − (−1) = 3\\). Gradient = \\(−12 ÷ 3 = −4\\)."
      },
      {
        "text": "gradient = \\(5\\)",
        "correct": false,
        "feedback": "Chose gradient = \\(5\\). That is the \\(y\\)-value of the curve at \\(x = 0\\); the gradient is the slope of the tangent there.",
        "misconceptionId": "G9-GRADIENT:d15-D"
      }
    ],
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d15-A",
        "description": "Chose gradient = \\(4\\)",
        "rootCause": "Sign Error (Negative Numbers) — The tangent goes down from left to right (\\(y\\) falls from \\(9\\) to \\(−3\\)), so the gradient is negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-GRADIENT:d15-B",
        "description": "Chose gradient = \\(−12\\)",
        "rootCause": "Gradient of a Graph Misread — That is the rise from A to B, \\(−12\\); the run is \\(3\\), so divide: \\(−12 ÷ 3 = −4\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-GRADIENT:d15-D",
        "description": "Chose gradient = \\(5\\)",
        "rootCause": "Gradient of a Graph Misread — That is the \\(y\\)-value of the curve at \\(x = 0\\); the gradient is the slope of the tangent there.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "tier": "C",
    "question": "A \\(12\\) km path has a hiker at each end. They set off towards each other together, one at \\(5\\) km/h, the other at \\(3\\) km/h. How many minutes until they meet?",
    "options": [
      {
        "text": "\\(360\\) minutes",
        "correct": false,
        "feedback": "Chose \\(360\\) minutes. It divides by the difference of the speeds, \\(2\\) km/h; moving towards each other, the gap closes at \\(5 + 3 = 8\\) km/h.",
        "misconceptionId": "G9-RATE:d16-A"
      },
      {
        "text": "\\(144\\) minutes",
        "correct": false,
        "feedback": "Chose \\(144\\) minutes. That is the time for one of them to cover the whole \\(12\\) km at \\(5\\) km/h alone.",
        "misconceptionId": "G9-WRONGQ:d16-B"
      },
      {
        "text": "\\(240\\) minutes",
        "correct": false,
        "feedback": "Chose \\(240\\) minutes. That is the time for one of them to cover the whole \\(12\\) km at \\(3\\) km/h alone: \\(12 × 60 ÷ 3\\).",
        "misconceptionId": "G9-WRONGQ:d16-C"
      },
      {
        "text": "\\(90\\) minutes",
        "correct": true,
        "feedback": "Correct. The gap closes at \\(5 + 3 = 8\\) km/h. Time = \\(12 ÷ 8 = (\\frac{3}{2})\\) hour = \\(90\\) minutes."
      }
    ],
    "backward": "Solving linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d16-A",
        "description": "Chose \\(360\\) minutes",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides by the difference of the speeds, \\(2\\) km/h; moving towards each other, the gap closes at \\(5 + 3 = 8\\) km/h.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-WRONGQ:d16-B",
        "description": "Chose \\(144\\) minutes",
        "rootCause": "Wrong Value Reported — That is the time for one of them to cover the whole \\(12\\) km at \\(5\\) km/h alone.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGQ:d16-C",
        "description": "Chose \\(240\\) minutes",
        "rootCause": "Wrong Value Reported — That is the time for one of them to cover the whole \\(12\\) km at \\(3\\) km/h alone: \\(12 × 60 ÷ 3\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "tier": "H",
    "question": "A tanker slows steadily from \\(4\\) m/s to rest, taking \\(8\\) s. What distance does it travel during the last \\(2\\) seconds of braking?",
    "options": [
      {
        "text": "\\(7\\) m",
        "correct": false,
        "feedback": "Chose \\(7\\) m. That is the distance in the first \\(2\\) s of braking; the last \\(2\\) s are slower.",
        "misconceptionId": "G9-AREA:d17-A"
      },
      {
        "text": "\\(1\\) m",
        "correct": true,
        "feedback": "Correct. Deceleration \\(4 ÷ 8 = \\frac{1}{2}\\) m/s². \\(2\\) s before stopping the speed is \\(\\frac{1}{2} × 2 = 1\\) m/s. Distance = ½ × \\(2 × 1 = 1\\) m."
      },
      {
        "text": "\\(8\\) m",
        "correct": false,
        "feedback": "Chose \\(8\\) m. It works out \\(4 × 2\\), using the speed at the start of braking; \\(2\\) s before stopping the speed is only \\(1\\) m/s.",
        "misconceptionId": "G9-RATE:d17-C"
      },
      {
        "text": "\\(4\\) m",
        "correct": false,
        "feedback": "Chose \\(4\\) m. It uses half the braking speed, \\(4 ÷ 2\\), for the last \\(2\\) s: \\(2 × 2\\); the speed then is only \\(1\\) m/s at the start of that time.",
        "misconceptionId": "G9-RATE:d17-D"
      }
    ],
    "backward": "The gradient of a straight line, from Chapter 8 (Ch8).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:d17-A",
        "description": "Chose \\(7\\) m",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — That is the distance in the first \\(2\\) s of braking; the last \\(2\\) s are slower.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      },
      {
        "misconceptionId": "G9-RATE:d17-C",
        "description": "Chose \\(8\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — It works out \\(4 × 2\\), using the speed at the start of braking; \\(2\\) s before stopping the speed is only \\(1\\) m/s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d17-D",
        "description": "Chose \\(4\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — It uses half the braking speed, \\(4 ÷ 2\\), for the last \\(2\\) s: \\(2 × 2\\); the speed then is only \\(1\\) m/s at the start of that time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "tier": "H",
    "question": "The curve \\(y = kx^{2} − x\\) has gradient \\(7\\) at the point where \\(x = −2\\). Find \\(k\\).",
    "options": [
      {
        "text": "\\(k = −2\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = 2kx − 1\\). At \\(x = −2\\): \\(−4k − 1 = 7\\), so \\(−4k = 8\\) and \\(k = −2\\)."
      },
      {
        "text": "\\(k = −\\frac{7}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(k = −\\frac{7}{4}\\). It leaves out the \\(x\\)-term, whose derivative is \\(−1\\).",
        "misconceptionId": "G9-INCOMPLETE:d18-B"
      },
      {
        "text": "\\(k = \\frac{5}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(k = \\frac{5}{4}\\). It puts \\(x = −2\\) into \\(y\\) and sets that equal to \\(7\\); \\(7\\) is the gradient, so use \\(\\frac{dy}{dx}\\).",
        "misconceptionId": "G9-GRADIENT:d18-C"
      },
      {
        "text": "\\(k = −\\frac{3}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(k = −\\frac{3}{2}\\). It moves the \\(−1\\) to the other side without changing its sign.",
        "misconceptionId": "G9-REARRANGE:d18-D"
      }
    ],
    "backward": "Solving linear equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d18-B",
        "description": "Chose \\(k = −\\frac{7}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It leaves out the \\(x\\)-term, whose derivative is \\(−1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-GRADIENT:d18-C",
        "description": "Chose \\(k = \\frac{5}{4}\\)",
        "rootCause": "Gradient of a Graph Misread — It puts \\(x = −2\\) into \\(y\\) and sets that equal to \\(7\\); \\(7\\) is the gradient, so use \\(\\frac{dy}{dx}\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-REARRANGE:d18-D",
        "description": "Chose \\(k = −\\frac{3}{2}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It moves the \\(−1\\) to the other side without changing its sign.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "tier": "H",
    "question": "Which describes the points on \\(y = x^{3} + 12x − 2\\) where the gradient is zero?",
    "options": [
      {
        "text": "two, at \\(x = −2\\) and \\(x = 2\\)",
        "correct": false,
        "feedback": "Chose two, at \\(x = −2\\) and \\(x = 2\\). \\(3x^{2} = −12\\) has no solution: \\(x^{2}\\) cannot be negative, so there are no stationary points.",
        "misconceptionId": "G9-SIGN:d19-A"
      },
      {
        "text": "one, at \\(x = 0\\)",
        "correct": false,
        "feedback": "Chose one, at \\(x = 0\\). That is where \\(\\frac{dy}{dx}\\) is smallest, not where it is \\(0\\); solve \\(\\frac{dy}{dx} = 3x^{2} + 12 = 0\\).",
        "misconceptionId": "G9-DERIVATIVE:d19-B"
      },
      {
        "text": "one, at \\(x = 2\\)",
        "correct": false,
        "feedback": "Chose one, at \\(x = 2\\). \\(3x^{2} = −12\\) has no solution, because \\(x^{2}\\) cannot be negative.",
        "misconceptionId": "G9-SIGN:d19-C"
      },
      {
        "text": "no stationary points",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = 3x^{2} + 12 = 0\\) gives \\(3x^{2} = −12\\), which has no solution: no stationary points."
      }
    ],
    "backward": "Solving quadratic equations, from Chapter 6 (Ch6).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d19-A",
        "description": "Chose two, at \\(x = −2\\) and \\(x = 2\\)",
        "rootCause": "Sign Error (Negative Numbers) — \\(3x^{2} = −12\\) has no solution: \\(x^{2}\\) cannot be negative, so there are no stationary points.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-DERIVATIVE:d19-B",
        "description": "Chose one, at \\(x = 0\\)",
        "rootCause": "Differentiation Rule Misapplied — That is where \\(\\frac{dy}{dx}\\) is smallest, not where it is \\(0\\); solve \\(\\frac{dy}{dx} = 3x^{2} + 12 = 0\\).",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      },
      {
        "misconceptionId": "G9-SIGN:d19-C",
        "description": "Chose one, at \\(x = 2\\)",
        "rootCause": "Sign Error (Negative Numbers) — \\(3x^{2} = −12\\) has no solution, because \\(x^{2}\\) cannot be negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "tier": "H",
    "question": "A straight line touches \\(y = x^{2} − 4\\) at the point with \\(x\\)-coordinate \\(−1\\). What is the equation of this line?",
    "options": [
      {
        "text": "\\(y = −2x + 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x + 5\\). The sign of c is wrong: \\(c = −3 − (−2) × (−1) = −5\\).",
        "misconceptionId": "G9-SIGN:d20-A"
      },
      {
        "text": "\\(y = −2x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x − 3\\). It uses \\(y = −3\\) at the point as c; \\(c = −3 − (−2) × (−1) = −5\\).",
        "misconceptionId": "G9-SIMULT:d20-B"
      },
      {
        "text": "\\(y = −2x\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x\\). It has no intercept; the tangent must pass through (\\(−1\\), \\(−3\\)), so \\(c = −5\\).",
        "misconceptionId": "G9-SIMULT:d20-C"
      },
      {
        "text": "\\(y = −2x − 5\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx}\\) at \\(x = −1\\) is \\(−2\\), and \\(y = −3\\) there. \\(c = −3 − (−2) × (−1) = −5\\), so \\(y = −2x − 5\\)."
      }
    ],
    "backward": "Substituting into a function, from Chapter 7 (Ch7).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d20-A",
        "description": "Chose \\(y = −2x + 5\\)",
        "rootCause": "Sign Error (Negative Numbers) — The sign of c is wrong: \\(c = −3 − (−2) × (−1) = −5\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-SIMULT:d20-B",
        "description": "Chose \\(y = −2x − 3\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It uses \\(y = −3\\) at the point as c; \\(c = −3 − (−2) × (−1) = −5\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d20-C",
        "description": "Chose \\(y = −2x\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It has no intercept; the tangent must pass through (\\(−1\\), \\(−3\\)), so \\(c = −5\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "Solve \\(\\frac{dy}{dx} = 0\\) to find the stationary points of \\(y = x^{3} − 3x^{2} − 45x\\). Which statement is true?",
    "options": [
      {
        "text": "no stationary points",
        "correct": false,
        "feedback": "Chose no stationary points. \\(\\frac{dy}{dx} = 3x^{2} − 6x − 45 = 0\\) does have solutions: \\(x = −3\\) and \\(x = 5\\).",
        "misconceptionId": "G9-DERIVATIVE:r1-A"
      },
      {
        "text": "two, at \\(x = −5\\) and \\(x = 3\\)",
        "correct": false,
        "feedback": "Chose two, at \\(x = −5\\) and \\(x = 3\\). The signs are wrong: \\(\\frac{dy}{dx} = 3x^{2} − 6x − 45 = 3(x + 3)(x − 5)\\), which is \\(0\\) at \\(x = −3\\) and \\(x = 5\\).",
        "misconceptionId": "G9-SIGN:r1-B"
      },
      {
        "text": "two, at \\(x = −3\\) and \\(x = 5\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = 3x^{2} − 6x − 45 = 0\\) gives \\(x = −3\\) or \\(x = 5\\): two, at \\(x = −3\\) and \\(x = 5\\)."
      },
      {
        "text": "one, at \\(x = 1\\)",
        "correct": false,
        "feedback": "Chose one, at \\(x = 1\\). That is where \\(\\frac{dy}{dx}\\) is smallest, not where it is \\(0\\); solve \\(\\frac{dy}{dx} = 3x^{2} − 6x − 45 = 0\\).",
        "misconceptionId": "G9-DERIVATIVE:r1-D"
      }
    ],
    "backward": "The same skill appeared earlier in this chapter, in D19, for counting the stationary points of a cubic.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DERIVATIVE:r1-A",
        "description": "Chose no stationary points",
        "rootCause": "Differentiation Rule Misapplied — \\(\\frac{dy}{dx} = 3x^{2} − 6x − 45 = 0\\) does have solutions: \\(x = −3\\) and \\(x = 5\\).",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      },
      {
        "misconceptionId": "G9-SIGN:r1-B",
        "description": "Chose two, at \\(x = −5\\) and \\(x = 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — The signs are wrong: \\(\\frac{dy}{dx} = 3x^{2} − 6x − 45 = 3(x + 3)(x − 5)\\), which is \\(0\\) at \\(x = −3\\) and \\(x = 5\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-DERIVATIVE:r1-D",
        "description": "Chose one, at \\(x = 1\\)",
        "rootCause": "Differentiation Rule Misapplied — That is where \\(\\frac{dy}{dx}\\) is smallest, not where it is \\(0\\); solve \\(\\frac{dy}{dx} = 3x^{2} − 6x − 45 = 0\\).",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "A coach speeds up steadily from rest for \\(16\\) s, travels at its top speed for \\(54\\) s, then slows steadily to rest in \\(20\\) s. It covers \\(540\\) m. What is its top speed?",
    "options": [
      {
        "text": "\\(\\frac{15}{2}\\) m/s",
        "correct": true,
        "feedback": "Correct. Distance = top speed × \\((54 + (16 + 20) ÷ 2)\\) = top speed × \\(72\\). So the top speed is \\(540 ÷ 72 = \\frac{15}{2}\\) m/s."
      },
      {
        "text": "\\(6\\) m/s",
        "correct": false,
        "feedback": "Chose \\(6\\) m/s. It divides \\(540\\) m by the whole \\(90\\) s: that is the average speed, not the top speed.",
        "misconceptionId": "G9-RATE:r2-B"
      },
      {
        "text": "\\(12\\) m/s",
        "correct": false,
        "feedback": "Chose \\(12\\) m/s. It divides \\(2 × 540\\) by the whole time; only the sloping sections are halved.",
        "misconceptionId": "G9-INCOMPLETE:r2-C"
      },
      {
        "text": "\\(10\\) m/s",
        "correct": false,
        "feedback": "Chose \\(10\\) m/s. It divides \\(540\\) by the steady \\(54\\) s only; the sloping sections cover distance too.",
        "misconceptionId": "G9-INCOMPLETE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the top speed from the total distance, in D14.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:r2-B",
        "description": "Chose \\(6\\) m/s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides \\(540\\) m by the whole \\(90\\) s: that is the average speed, not the top speed.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r2-C",
        "description": "Chose \\(12\\) m/s",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(2 × 540\\) by the whole time; only the sloping sections are halved.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r2-D",
        "description": "Chose \\(10\\) m/s",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(540\\) by the steady \\(54\\) s only; the sloping sections cover distance too.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "A factory models the cost of making a box with side \\(x\\) cm as C = \\(3x + \\frac{243}{x}\\) rupees. Find the smallest possible cost.",
    "options": [
      {
        "text": "₹\\(54\\)",
        "correct": true,
        "feedback": "Correct. Derivative \\(3 − \\frac{243}{x^{2}} = 0\\) gives \\(x^{2} = 81\\), \\(x = 9\\). The derivative is negative just before \\(x = 9\\) and positive just after, so this is the least value: \\(3 × 9 + 243 ÷ 9 = 54\\)."
      },
      {
        "text": "₹\\(246\\)",
        "correct": false,
        "feedback": "Chose ₹\\(246\\). That is the value at \\(x = 1\\): \\(3 + 243\\); first find the \\(x\\) where the derivative is \\(0\\).",
        "misconceptionId": "G9-DERIVATIVE:r3-B"
      },
      {
        "text": "₹\\(27\\)",
        "correct": false,
        "feedback": "Chose ₹\\(27\\). It works out only \\(3 × 9 = 27\\); the \\(\\frac{243}{x}\\) part adds \\(243 ÷ 9 = 27\\) as well.",
        "misconceptionId": "G9-RATIO:r3-C"
      },
      {
        "text": "₹\\(9\\)",
        "correct": false,
        "feedback": "Chose ₹\\(9\\). That is the \\(x\\) that gives the least value; put \\(x = 9\\) back in.",
        "misconceptionId": "G9-COMPARE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a least value with a \\(\\frac{k}{x}\\) term, in D3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-DERIVATIVE:r3-B",
        "description": "Chose ₹\\(246\\)",
        "rootCause": "Differentiation Rule Misapplied — That is the value at \\(x = 1\\): \\(3 + 243\\); first find the \\(x\\) where the derivative is \\(0\\).",
        "remediation": "Differentiate term by term: multiply by the power, then lower the power by 1; a constant differentiates to 0. Substitute only after differentiating."
      },
      {
        "misconceptionId": "G9-RATIO:r3-C",
        "description": "Chose ₹\\(27\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It works out only \\(3 × 9 = 27\\); the \\(\\frac{243}{x}\\) part adds \\(243 ÷ 9 = 27\\) as well.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-COMPARE:r3-D",
        "description": "Chose ₹\\(9\\)",
        "rootCause": "Values Not Actually Compared — That is the \\(x\\) that gives the least value; put \\(x = 9\\) back in.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Speed–time graphs and acceleration",
    "question": "A tanker at \\(54\\) km/h slows steadily at \\(\\frac{1}{2}\\) m/s². How long until it stops?",
    "options": [
      {
        "text": "\\(\\frac{31}{2}\\) s",
        "correct": false,
        "feedback": "Chose \\(\\frac{31}{2}\\) s. It adds the speed and the deceleration, \\(15 + \\frac{1}{2}\\); divide them.",
        "misconceptionId": "G9-RATE:r4-A"
      },
      {
        "text": "\\(108\\) s",
        "correct": false,
        "feedback": "Chose \\(108\\) s. It divides \\(54\\) by \\(\\frac{1}{2}\\) with the speed still in km/h; change it first: \\(54 ÷ 3.6 = 15\\) m/s.",
        "misconceptionId": "G9-RATE:r4-B"
      },
      {
        "text": "\\(30\\) s",
        "correct": true,
        "feedback": "Correct. \\(54\\) km/h ÷ \\(3.6 = 15\\) m/s. Time = \\(15 ÷ \\frac{1}{2} = 30\\) s."
      },
      {
        "text": "\\(225\\) s",
        "correct": false,
        "feedback": "Chose \\(225\\) s. That is the stopping distance in metres, ½ × \\(30 × 15\\); the question asks for the time, speed ÷ deceleration.",
        "misconceptionId": "G9-WRONGQ:r4-D"
      }
    ],
    "backward": "The same skill appeared earlier in this chapter, in D13, for finding the time to stop when braking.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:r4-A",
        "description": "Chose \\(\\frac{31}{2}\\) s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It adds the speed and the deceleration, \\(15 + \\frac{1}{2}\\); divide them.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:r4-B",
        "description": "Chose \\(108\\) s",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides \\(54\\) by \\(\\frac{1}{2}\\) with the speed still in km/h; change it first: \\(54 ÷ 3.6 = 15\\) m/s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-WRONGQ:r4-D",
        "description": "Chose \\(225\\) s",
        "rootCause": "Wrong Value Reported — That is the stopping distance in metres, ½ × \\(30 × 15\\); the question asks for the time, speed ÷ deceleration.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Distance as the area under a speed–time graph",
    "question": "A goods train comes to a stop \\(6\\) s after starting to brake at \\(6\\) m/s, slowing steadily. How many metres does it move in the final \\(2\\) s?",
    "options": [
      {
        "text": "\\(18\\) m",
        "correct": false,
        "feedback": "Chose \\(18\\) m. That is the whole stopping distance, ½ × \\(6 × 6\\); only the last \\(2\\) s are asked for.",
        "misconceptionId": "G9-INCOMPLETE:r5-A"
      },
      {
        "text": "\\(2\\) m",
        "correct": true,
        "feedback": "Correct. Deceleration \\(6 ÷ 6 = 1\\) m/s². \\(2\\) s before stopping the speed is \\(1 × 2 = 2\\) m/s. Distance = ½ × \\(2 × 2 = 2\\) m."
      },
      {
        "text": "\\(6\\) m",
        "correct": false,
        "feedback": "Chose \\(6\\) m. It uses half the braking speed, \\(6 ÷ 2\\), for the last \\(2\\) s: \\(3 × 2\\); the speed then is only \\(2\\) m/s at the start of that time.",
        "misconceptionId": "G9-RATE:r5-C"
      },
      {
        "text": "\\(10\\) m",
        "correct": false,
        "feedback": "Chose \\(10\\) m. That is the distance in the first \\(2\\) s of braking; the last \\(2\\) s are slower.",
        "misconceptionId": "G9-AREA:r5-D"
      }
    ],
    "backward": "Earlier in this chapter D17 used the same skill, for finding the distance covered in the last seconds of braking.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r5-A",
        "description": "Chose \\(18\\) m",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is the whole stopping distance, ½ × \\(6 × 6\\); only the last \\(2\\) s are asked for.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-RATE:r5-C",
        "description": "Chose \\(6\\) m",
        "rootCause": "Rate Misread (Speed, Density, Average) — It uses half the braking speed, \\(6 ÷ 2\\), for the last \\(2\\) s: \\(3 × 2\\); the speed then is only \\(2\\) m/s at the start of that time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-AREA:r5-D",
        "description": "Chose \\(10\\) m",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — That is the distance in the first \\(2\\) s of braking; the last \\(2\\) s are slower.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "The tangent to \\(y = x^{3} − 6x\\) touches the curve at \\(x = 1\\). Write its equation in the form \\(y\\) = mx + c.",
    "options": [
      {
        "text": "\\(y = −3x − 2\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx}\\) at \\(x = 1\\) is \\(−3\\), and \\(y = −5\\) there. \\(c = −5 − (−3) × 1 = −2\\), so \\(y = −3x − 2\\)."
      },
      {
        "text": "\\(y = −3x\\)",
        "correct": false,
        "feedback": "Chose \\(y = −3x\\). It has no intercept; the tangent must pass through (\\(1\\), \\(−5\\)), so \\(c = −2\\).",
        "misconceptionId": "G9-SIMULT:r6-B"
      },
      {
        "text": "\\(y = \\frac{x}{3} − \\frac{16}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{x}{3} − \\frac{16}{3}\\). Its gradient is at right angles to the tangent; the tangent's gradient is \\(−3\\).",
        "misconceptionId": "G9-SIMULT:r6-C"
      },
      {
        "text": "\\(y = 3x − 8\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x − 8\\). Its gradient leaves out the \\(−6x\\) term of the curve, which adds \\(−6\\) to \\(\\frac{dy}{dx}\\).",
        "misconceptionId": "G9-INCOMPLETE:r6-D"
      }
    ],
    "backward": "The same skill appeared earlier in this chapter, in D20, for finding the equation of a tangent.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r6-B",
        "description": "Chose \\(y = −3x\\)",
        "rootCause": "Simultaneous Equations Substitution Error — It has no intercept; the tangent must pass through (\\(1\\), \\(−5\\)), so \\(c = −2\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:r6-C",
        "description": "Chose \\(y = \\frac{x}{3} − \\frac{16}{3}\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Its gradient is at right angles to the tangent; the tangent's gradient is \\(−3\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r6-D",
        "description": "Chose \\(y = 3x − 8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Its gradient leaves out the \\(−6x\\) term of the curve, which adds \\(−6\\) to \\(\\frac{dy}{dx}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Derivatives",
    "question": "The tangent to \\(y = kx^{3} + 4x\\) at \\(x = −2\\) has gradient \\(16\\). Work out \\(k\\).",
    "options": [
      {
        "text": "\\(k = 3\\)",
        "correct": false,
        "feedback": "Chose \\(k = 3\\). It forgets to multiply by the power when differentiating \\(kx^{3}\\).",
        "misconceptionId": "G9-INDEX:r7-A"
      },
      {
        "text": "\\(k = −3\\)",
        "correct": false,
        "feedback": "Chose \\(k = −3\\). It puts \\(x = −2\\) into \\(y\\) and sets that equal to \\(16\\); \\(16\\) is the gradient, so use \\(\\frac{dy}{dx}\\).",
        "misconceptionId": "G9-GRADIENT:r7-B"
      },
      {
        "text": "\\(k = \\frac{5}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(k = \\frac{5}{3}\\). It moves the \\(4\\) to the other side without changing its sign.",
        "misconceptionId": "G9-REARRANGE:r7-C"
      },
      {
        "text": "\\(k = 1\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{dy}{dx} = 3kx^{2} + 4\\). At \\(x = −2\\): \\(12k + 4 = 16\\), so \\(12k = 12\\) and \\(k = 1\\)."
      }
    ],
    "backward": "The same skill appeared earlier in this chapter, in D18, for finding an unknown coefficient from a gradient.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r7-A",
        "description": "Chose \\(k = 3\\)",
        "rootCause": "Exponent Rule Confused — It forgets to multiply by the power when differentiating \\(kx^{3}\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-GRADIENT:r7-B",
        "description": "Chose \\(k = −3\\)",
        "rootCause": "Gradient of a Graph Misread — It puts \\(x = −2\\) into \\(y\\) and sets that equal to \\(16\\); \\(16\\) is the gradient, so use \\(\\frac{dy}{dx}\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-REARRANGE:r7-C",
        "description": "Chose \\(k = \\frac{5}{3}\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — It moves the \\(4\\) to the other side without changing its sign.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C1",
    "clusterName": "Distance–time and conversion graphs",
    "question": "A truck drives \\(42\\) km out at \\(21\\) km/h, loaded, and comes straight back the same way, empty, at \\(42\\) km/h. What is its average speed for the round trip?",
    "options": [
      {
        "text": "\\(28\\) km/h",
        "correct": true,
        "feedback": "Correct. Time out \\(42 ÷ 21 = 2\\) h, back \\(42 ÷ 42 = 1\\) h. Average = \\(84 ÷ 3 = 28\\) km/h."
      },
      {
        "text": "\\(\\frac{63}{2}\\) km/h",
        "correct": false,
        "feedback": "Chose \\(\\frac{63}{2}\\) km/h. It takes the mean of the two speeds, \\((21 + 42) ÷ 2\\); the two legs take different times, so the mean of the speeds is not the average speed.",
        "misconceptionId": "G9-RATE:r8-B"
      },
      {
        "text": "\\(42\\) km/h",
        "correct": false,
        "feedback": "Chose \\(42\\) km/h. It divides the whole \\(84\\) km by the time of the way out only, \\(2\\) hours.",
        "misconceptionId": "G9-TIME:r8-C"
      },
      {
        "text": "\\(84\\) km/h",
        "correct": false,
        "feedback": "Chose \\(84\\) km/h. It divides the whole \\(84\\) km by the time of the way back only, \\(1\\) hour.",
        "misconceptionId": "G9-TIME:r8-D"
      }
    ],
    "backward": "The same skill appeared earlier in this chapter, in D12, for finding the average speed of an out-and-back trip.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:r8-B",
        "description": "Chose \\(\\frac{63}{2}\\) km/h",
        "rootCause": "Rate Misread (Speed, Density, Average) — It takes the mean of the two speeds, \\((21 + 42) ÷ 2\\); the two legs take different times, so the mean of the speeds is not the average speed.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-TIME:r8-C",
        "description": "Chose \\(42\\) km/h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It divides the whole \\(84\\) km by the time of the way out only, \\(2\\) hours.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:r8-D",
        "description": "Chose \\(84\\) km/h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It divides the whole \\(84\\) km by the time of the way back only, \\(1\\) hour.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C4",
    "clusterName": "The gradient of a curve",
    "question": "Use \\(\\frac{dy}{dx} = −\\frac{100}{x^{2}}\\) to find the gradient of \\(y = \\frac{100}{x}\\) at the point where \\(x = −5\\).",
    "options": [
      {
        "text": "\\(\\frac{dy}{dx} = 10\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 10\\). It divides \\(−100\\) by \\(−10\\), taking \\(x^{2}\\) as \\(2x\\); \\(x^{2} = −5 × −5 = 25\\).",
        "misconceptionId": "G9-WRONGOP:r9-A"
      },
      {
        "text": "\\(\\frac{dy}{dx} = −20\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = −20\\). That is the \\(y\\)-value \\(100 ÷ −5\\) on the curve, not the gradient.",
        "misconceptionId": "G9-GRADIENT:r9-B"
      },
      {
        "text": "\\(\\frac{dy}{dx} = 20\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{dy}{dx} = 20\\). It divides \\(−100\\) by \\(−5\\), using \\(x\\) instead of \\(x^{2}\\); \\(x^{2} = 25\\).",
        "misconceptionId": "G9-WRONGOP:r9-C"
      },
      {
        "text": "\\(\\frac{dy}{dx} = −4\\)",
        "correct": true,
        "feedback": "Correct. \\(x^{2} = −5 × −5 = 25\\), so \\(\\frac{dy}{dx} = −100 ÷ 25 = −4\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the gradient of \\(y = \\frac{k}{x}\\) at a point, in D9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r9-A",
        "description": "Chose \\(\\frac{dy}{dx} = 10\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(−100\\) by \\(−10\\), taking \\(x^{2}\\) as \\(2x\\); \\(x^{2} = −5 × −5 = 25\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-GRADIENT:r9-B",
        "description": "Chose \\(\\frac{dy}{dx} = −20\\)",
        "rootCause": "Gradient of a Graph Misread — That is the \\(y\\)-value \\(100 ÷ −5\\) on the curve, not the gradient.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-WRONGOP:r9-C",
        "description": "Chose \\(\\frac{dy}{dx} = 20\\)",
        "rootCause": "Wrong Operation Substituted — It divides \\(−100\\) by \\(−5\\), using \\(x\\) instead of \\(x^{2}\\); \\(x^{2} = 25\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Stationary points",
    "question": "A drone takes off from the ground, \\(5\\) m below a viewing deck. Its height above the deck is \\(h = 6t − t^{2} − 5\\) m after t s. Where is the stationary point of this curve, and is it a maximum or a minimum?",
    "options": [
      {
        "text": "a maximum at (\\(4\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose a maximum at (\\(4\\), \\(3\\)). The coordinates are the wrong way round: \\(t = 3\\), \\(h = 4\\).",
        "misconceptionId": "G9-ROUND:r10-A"
      },
      {
        "text": "a maximum at (\\(0\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose a maximum at (\\(0\\), \\(−5\\)). That is where the curve crosses the h-axis, not where the gradient is \\(0\\).",
        "misconceptionId": "G9-GRADIENT:r10-B"
      },
      {
        "text": "a maximum at (\\(3\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. The derivative \\(6 − 2t = 0\\) gives \\(t = 3\\), and then \\(h = 4\\). The squared term is negative, so it is a maximum at (\\(3\\), \\(4\\))."
      },
      {
        "text": "a minimum at (\\(3\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose a minimum at (\\(3\\), \\(4\\)). The squared term is −t², negative, even though it is not written first, so the curve opens downwards: a maximum.",
        "misconceptionId": "G9-SIGN:r10-D"
      }
    ],
    "backward": "The same skill appeared earlier in this chapter, in D11, for finding a maximum when the squared term is not written first.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:r10-A",
        "description": "Chose a maximum at (\\(4\\), \\(3\\))",
        "rootCause": "Rounding or Significant Figures Error — The coordinates are the wrong way round: \\(t = 3\\), \\(h = 4\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-GRADIENT:r10-B",
        "description": "Chose a maximum at (\\(0\\), \\(−5\\))",
        "rootCause": "Gradient of a Graph Misread — That is where the curve crosses the h-axis, not where the gradient is \\(0\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G9-SIGN:r10-D",
        "description": "Chose a minimum at (\\(3\\), \\(4\\))",
        "rootCause": "Sign Error (Negative Numbers) — The squared term is −t², negative, even though it is not written first, so the curve opens downwards: a maximum.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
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
  title: "Rates of Change — Speed & Strategy",
  subtitle: "Grade 9 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 25-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every rates of change cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 25 minutes for them. Some are quick one-step questions that should take well under a minute; others are longer problems that can take two or three minutes, so plan your time. Three of the timed questions are traps: they look routine but hide a common pitfall, so read each one carefully before you answer. The last four diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. Some questions show a graph on a grid. Read the scale on each axis first: one square is not always one unit, and the units (minutes or hours, km or m) are printed on the axes. Where a tangent is drawn, two points on it are marked so you can find its gradient. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
