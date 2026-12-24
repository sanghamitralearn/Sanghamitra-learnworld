// Numbers and Place Value — Grade 4, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch01-level-3.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch1NumbersPlaceValueL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-1-numbers-place-value";
const CHAPTER_NAME = "Numbers and Place Value";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Reading, writing and place value",
  "C2": "Partitioning and building numbers",
  "C3": "Comparing, ordering and rounding",
  "C4": "The number line and counting in steps",
  "C5": "Negative numbers and temperature",
  "C6": "Number puzzles and mixed problems"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "\\(142\\) is put in a place-value chart. Give the value of its digit \\(4\\).",
    "options": [
      {
        "text": "\\(400\\)",
        "correct": false,
        "feedback": "Chose \\(400\\). That has one zero too many: the \\(4\\) is in the tens place, so it has \\(1\\) zero after it.",
        "misconceptionId": "G4-PLACEVALUE:w1-A"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). \\(1\\) is the number of digits to the right of the \\(4\\); that tells you its place, not its value.",
        "misconceptionId": "G4-PLACEVALUE:w1-B"
      },
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). That is the value of the digit next to the \\(4\\), not of the \\(4\\) itself.",
        "misconceptionId": "G4-PLACEVALUE:w1-C"
      },
      {
        "text": "\\(40\\)",
        "correct": true,
        "feedback": "Correct. The digit \\(4\\) is in the tens place, so it stands for \\(4\\) tens, which is \\(40\\)."
      }
    ],
    "retryHint": "The value of a digit is the digit times its place: a \\(5\\) in the hundreds place is worth \\(500\\).",
    "backward": "Finding the digit in the tens place of a three-digit number and knowing it is worth that many tens, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:w1-A",
        "description": "Chose \\(400\\)",
        "rootCause": "Place Value Confused (Digit Value) — That has one zero too many: the \\(4\\) is in the tens place, so it has \\(1\\) zero after it.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w1-B",
        "description": "Chose \\(1\\)",
        "rootCause": "Place Value Confused (Digit Value) — \\(1\\) is the number of digits to the right of the \\(4\\); that tells you its place, not its value.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w1-C",
        "description": "Chose \\(100\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is the value of the digit next to the \\(4\\), not of the \\(4\\) itself.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "The picture shows a river gauge in centimetres, drawn as a number line. What is the reading at P?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 112\" width=\"760\" height=\"112\" role=\"img\" aria-label=\"number line from 0 to 1000, labelled every 100, marks every 10, only the hundreds are labelled; points: P at 320\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 0 to 1000, labelled every 100, marks every 10, only the hundreds are labelled; points: P at 320</title>\n<line x1=\"26\" y1=\"62\" x2=\"734\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<polygon points=\"20,62 30,57 30,67\" fill=\"#1f2937\"/>\n<polygon points=\"740,62 730,57 730,67\" fill=\"#1f2937\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"50.00\" y1=\"53\" x2=\"50.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"10\" x1=\"56.60\" y1=\"57\" x2=\"56.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"20\" x1=\"63.20\" y1=\"57\" x2=\"63.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"30\" x1=\"69.80\" y1=\"57\" x2=\"69.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"40\" x1=\"76.40\" y1=\"57\" x2=\"76.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"50\" x1=\"83.00\" y1=\"57\" x2=\"83.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"60\" x1=\"89.60\" y1=\"57\" x2=\"89.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"70\" x1=\"96.20\" y1=\"57\" x2=\"96.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"80\" x1=\"102.80\" y1=\"57\" x2=\"102.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"90\" x1=\"109.40\" y1=\"57\" x2=\"109.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"100\" x1=\"116.00\" y1=\"53\" x2=\"116.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"110\" x1=\"122.60\" y1=\"57\" x2=\"122.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"120\" x1=\"129.20\" y1=\"57\" x2=\"129.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"130\" x1=\"135.80\" y1=\"57\" x2=\"135.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"140\" x1=\"142.40\" y1=\"57\" x2=\"142.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"150\" x1=\"149.00\" y1=\"57\" x2=\"149.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"160\" x1=\"155.60\" y1=\"57\" x2=\"155.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"170\" x1=\"162.20\" y1=\"57\" x2=\"162.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"180\" x1=\"168.80\" y1=\"57\" x2=\"168.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"190\" x1=\"175.40\" y1=\"57\" x2=\"175.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"200\" x1=\"182.00\" y1=\"53\" x2=\"182.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"210\" x1=\"188.60\" y1=\"57\" x2=\"188.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"220\" x1=\"195.20\" y1=\"57\" x2=\"195.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"230\" x1=\"201.80\" y1=\"57\" x2=\"201.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"240\" x1=\"208.40\" y1=\"57\" x2=\"208.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"250\" x1=\"215.00\" y1=\"57\" x2=\"215.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"260\" x1=\"221.60\" y1=\"57\" x2=\"221.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"270\" x1=\"228.20\" y1=\"57\" x2=\"228.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"280\" x1=\"234.80\" y1=\"57\" x2=\"234.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"290\" x1=\"241.40\" y1=\"57\" x2=\"241.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"300\" x1=\"248.00\" y1=\"53\" x2=\"248.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"310\" x1=\"254.60\" y1=\"57\" x2=\"254.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"320\" x1=\"261.20\" y1=\"57\" x2=\"261.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"330\" x1=\"267.80\" y1=\"57\" x2=\"267.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"340\" x1=\"274.40\" y1=\"57\" x2=\"274.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"350\" x1=\"281.00\" y1=\"57\" x2=\"281.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"360\" x1=\"287.60\" y1=\"57\" x2=\"287.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"370\" x1=\"294.20\" y1=\"57\" x2=\"294.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"380\" x1=\"300.80\" y1=\"57\" x2=\"300.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"390\" x1=\"307.40\" y1=\"57\" x2=\"307.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"400\" x1=\"314.00\" y1=\"53\" x2=\"314.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"410\" x1=\"320.60\" y1=\"57\" x2=\"320.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"420\" x1=\"327.20\" y1=\"57\" x2=\"327.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"430\" x1=\"333.80\" y1=\"57\" x2=\"333.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"440\" x1=\"340.40\" y1=\"57\" x2=\"340.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"450\" x1=\"347.00\" y1=\"57\" x2=\"347.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"460\" x1=\"353.60\" y1=\"57\" x2=\"353.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"470\" x1=\"360.20\" y1=\"57\" x2=\"360.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"480\" x1=\"366.80\" y1=\"57\" x2=\"366.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"490\" x1=\"373.40\" y1=\"57\" x2=\"373.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"500\" x1=\"380.00\" y1=\"53\" x2=\"380.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"510\" x1=\"386.60\" y1=\"57\" x2=\"386.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"520\" x1=\"393.20\" y1=\"57\" x2=\"393.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"530\" x1=\"399.80\" y1=\"57\" x2=\"399.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"540\" x1=\"406.40\" y1=\"57\" x2=\"406.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"550\" x1=\"413.00\" y1=\"57\" x2=\"413.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"560\" x1=\"419.60\" y1=\"57\" x2=\"419.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"570\" x1=\"426.20\" y1=\"57\" x2=\"426.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"580\" x1=\"432.80\" y1=\"57\" x2=\"432.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"590\" x1=\"439.40\" y1=\"57\" x2=\"439.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"600\" x1=\"446.00\" y1=\"53\" x2=\"446.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"610\" x1=\"452.60\" y1=\"57\" x2=\"452.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"620\" x1=\"459.20\" y1=\"57\" x2=\"459.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"630\" x1=\"465.80\" y1=\"57\" x2=\"465.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"640\" x1=\"472.40\" y1=\"57\" x2=\"472.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"650\" x1=\"479.00\" y1=\"57\" x2=\"479.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"660\" x1=\"485.60\" y1=\"57\" x2=\"485.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"670\" x1=\"492.20\" y1=\"57\" x2=\"492.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"680\" x1=\"498.80\" y1=\"57\" x2=\"498.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"690\" x1=\"505.40\" y1=\"57\" x2=\"505.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"700\" x1=\"512.00\" y1=\"53\" x2=\"512.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"710\" x1=\"518.60\" y1=\"57\" x2=\"518.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"720\" x1=\"525.20\" y1=\"57\" x2=\"525.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"730\" x1=\"531.80\" y1=\"57\" x2=\"531.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"740\" x1=\"538.40\" y1=\"57\" x2=\"538.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"750\" x1=\"545.00\" y1=\"57\" x2=\"545.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"760\" x1=\"551.60\" y1=\"57\" x2=\"551.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"770\" x1=\"558.20\" y1=\"57\" x2=\"558.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"780\" x1=\"564.80\" y1=\"57\" x2=\"564.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"790\" x1=\"571.40\" y1=\"57\" x2=\"571.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"800\" x1=\"578.00\" y1=\"53\" x2=\"578.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"810\" x1=\"584.60\" y1=\"57\" x2=\"584.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"820\" x1=\"591.20\" y1=\"57\" x2=\"591.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"830\" x1=\"597.80\" y1=\"57\" x2=\"597.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"840\" x1=\"604.40\" y1=\"57\" x2=\"604.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"850\" x1=\"611.00\" y1=\"57\" x2=\"611.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"860\" x1=\"617.60\" y1=\"57\" x2=\"617.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"870\" x1=\"624.20\" y1=\"57\" x2=\"624.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"880\" x1=\"630.80\" y1=\"57\" x2=\"630.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"890\" x1=\"637.40\" y1=\"57\" x2=\"637.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"900\" x1=\"644.00\" y1=\"53\" x2=\"644.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"910\" x1=\"650.60\" y1=\"57\" x2=\"650.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"920\" x1=\"657.20\" y1=\"57\" x2=\"657.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"930\" x1=\"663.80\" y1=\"57\" x2=\"663.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"940\" x1=\"670.40\" y1=\"57\" x2=\"670.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"950\" x1=\"677.00\" y1=\"57\" x2=\"677.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"960\" x1=\"683.60\" y1=\"57\" x2=\"683.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"970\" x1=\"690.20\" y1=\"57\" x2=\"690.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"980\" x1=\"696.80\" y1=\"57\" x2=\"696.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"990\" x1=\"703.40\" y1=\"57\" x2=\"703.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1000\" x1=\"710.00\" y1=\"53\" x2=\"710.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"0\" x=\"50.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">0</text>\n<text class=\"tick-label\" data-value=\"100\" x=\"116.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">100</text>\n<text class=\"tick-label\" data-value=\"200\" x=\"182.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">200</text>\n<text class=\"tick-label\" data-value=\"300\" x=\"248.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">300</text>\n<text class=\"tick-label\" data-value=\"400\" x=\"314.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">400</text>\n<text class=\"tick-label\" data-value=\"500\" x=\"380.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">500</text>\n<text class=\"tick-label\" data-value=\"600\" x=\"446.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">600</text>\n<text class=\"tick-label\" data-value=\"700\" x=\"512.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">700</text>\n<text class=\"tick-label\" data-value=\"800\" x=\"578.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">800</text>\n<text class=\"tick-label\" data-value=\"900\" x=\"644.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">900</text>\n<text class=\"tick-label\" data-value=\"1000\" x=\"710.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">1000</text>\n<circle class=\"pt\" data-letter=\"P\" cx=\"261.20\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"261.20\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). That is the number of marks counted from \\(0\\), not the value; each mark is worth \\(10\\).",
        "misconceptionId": "G4-WRONGQ:w2-A"
      },
      {
        "text": "\\(320\\)",
        "correct": true,
        "feedback": "Correct. The marks are \\(10\\) apart, and P is \\(32\\) marks from \\(0\\), so P shows \\(320\\)."
      },
      {
        "text": "\\(300\\)",
        "correct": false,
        "feedback": "Chose \\(300\\). That is the nearest labelled number; P is on an unlabelled mark.",
        "misconceptionId": "G4-NUMLINE:w2-C"
      },
      {
        "text": "\\(310\\)",
        "correct": false,
        "feedback": "Chose \\(310\\). That is the mark before P; P is one mark after it.",
        "misconceptionId": "G4-NUMLINE:w2-D"
      }
    ],
    "retryHint": "Find how far apart the marks are, then count the marks from the nearest labelled number.",
    "backward": "Counting along a number line in tens from \\(0\\) when only the hundreds are labelled, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:w2-A",
        "description": "Chose \\(32\\)",
        "rootCause": "Wrong Value Reported — That is the number of marks counted from \\(0\\), not the value; each mark is worth \\(10\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-NUMLINE:w2-C",
        "description": "Chose \\(300\\)",
        "rootCause": "Number Line Reading Error — That is the nearest labelled number; P is on an unlabelled mark.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NUMLINE:w2-D",
        "description": "Chose \\(310\\)",
        "rootCause": "Number Line Reading Error — That is the mark before P; P is one mark after it.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "Put these parts together: \\(5\\) thousands, \\(4\\) hundreds, \\(7\\) tens and \\(7\\) ones. What number do they make?",
    "options": [
      {
        "text": "\\(4577\\)",
        "correct": false,
        "feedback": "Chose \\(4577\\). The first two digits are swapped; the greatest place goes first on the left.",
        "misconceptionId": "G4-DIGITORDER:w3-A"
      },
      {
        "text": "\\(5477\\)",
        "correct": true,
        "feedback": "Correct. \\(5000 + 400 + 70 + 7 = 5477\\); a place with no part has the digit \\(0\\)."
      },
      {
        "text": "\\(5414\\)",
        "correct": false,
        "feedback": "Chose \\(5414\\). It treats the \\(7\\) tens as \\(7\\) ones; \\(7\\) tens is \\(70\\).",
        "misconceptionId": "G4-PLACEVALUE:w3-C"
      },
      {
        "text": "\\(54\\,770\\)",
        "correct": false,
        "feedback": "Chose \\(54\\,770\\). That has one zero too many: \\(5\\) thousands, \\(4\\) hundreds, \\(7\\) tens and \\(7\\) ones make a \\(4\\)-digit number.",
        "misconceptionId": "G4-PLACEVALUE:w3-D"
      }
    ],
    "retryHint": "Put each part in its place and write a zero for any place with no part.",
    "backward": "Building a four-digit number by placing thousands and hundreds and tens and ones and using zero for a gap, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIGITORDER:w3-A",
        "description": "Chose \\(4577\\)",
        "rootCause": "Digits Arranged in the Wrong Order — The first two digits are swapped; the greatest place goes first on the left.",
        "remediation": "For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w3-C",
        "description": "Chose \\(5414\\)",
        "rootCause": "Place Value Confused (Digit Value) — It treats the \\(7\\) tens as \\(7\\) ones; \\(7\\) tens is \\(70\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w3-D",
        "description": "Chose \\(54\\,770\\)",
        "rootCause": "Place Value Confused (Digit Value) — That has one zero too many: \\(5\\) thousands, \\(4\\) hundreds, \\(7\\) tens and \\(7\\) ones make a \\(4\\)-digit number.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "The chart for one city shows its early-morning temperature on a thermometer. What is the temperature in degrees Celsius?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 190 330\" width=\"190\" height=\"330\" role=\"img\" aria-label=\"thermometer from -10 to 10 degrees Celsius, marks every 1; the level is at -3\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>thermometer from -10 to 10 degrees Celsius, marks every 1; the level is at -3</title>\n<rect class=\"tube\" x=\"59.0\" y=\"14\" width=\"22\" height=\"270\" rx=\"11\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<circle class=\"bulb\" cx=\"70\" cy=\"296\" r=\"16\" fill=\"#dc2626\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<rect class=\"fluid\" data-level=\"-3\" x=\"65\" y=\"186.50\" width=\"10\" height=\"109.50\" fill=\"#dc2626\"/>\n<line class=\"tick\" data-value=\"-10\" x1=\"81.0\" y1=\"274.00\" x2=\"93.0\" y2=\"274.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-10\" x=\"97.0\" y=\"279.00\" font-size=\"15\" fill=\"#1f2937\">−10</text>\n<line class=\"tick\" data-value=\"-9\" x1=\"81.0\" y1=\"261.50\" x2=\"88.0\" y2=\"261.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-8\" x1=\"81.0\" y1=\"249.00\" x2=\"88.0\" y2=\"249.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-7\" x1=\"81.0\" y1=\"236.50\" x2=\"88.0\" y2=\"236.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-6\" x1=\"81.0\" y1=\"224.00\" x2=\"88.0\" y2=\"224.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-5\" x1=\"81.0\" y1=\"211.50\" x2=\"93.0\" y2=\"211.50\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-5\" x=\"97.0\" y=\"216.50\" font-size=\"15\" fill=\"#1f2937\">−5</text>\n<line class=\"tick\" data-value=\"-4\" x1=\"81.0\" y1=\"199.00\" x2=\"88.0\" y2=\"199.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-3\" x1=\"81.0\" y1=\"186.50\" x2=\"88.0\" y2=\"186.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-2\" x1=\"81.0\" y1=\"174.00\" x2=\"88.0\" y2=\"174.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-1\" x1=\"81.0\" y1=\"161.50\" x2=\"88.0\" y2=\"161.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"81.0\" y1=\"149.00\" x2=\"93.0\" y2=\"149.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"0\" x=\"97.0\" y=\"154.00\" font-size=\"15\" fill=\"#1f2937\">0</text>\n<line class=\"tick\" data-value=\"1\" x1=\"81.0\" y1=\"136.50\" x2=\"88.0\" y2=\"136.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"2\" x1=\"81.0\" y1=\"124.00\" x2=\"88.0\" y2=\"124.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"3\" x1=\"81.0\" y1=\"111.50\" x2=\"88.0\" y2=\"111.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"4\" x1=\"81.0\" y1=\"99.00\" x2=\"88.0\" y2=\"99.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"5\" x1=\"81.0\" y1=\"86.50\" x2=\"93.0\" y2=\"86.50\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"5\" x=\"97.0\" y=\"91.50\" font-size=\"15\" fill=\"#1f2937\">5</text>\n<line class=\"tick\" data-value=\"6\" x1=\"81.0\" y1=\"74.00\" x2=\"88.0\" y2=\"74.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"7\" x1=\"81.0\" y1=\"61.50\" x2=\"88.0\" y2=\"61.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"8\" x1=\"81.0\" y1=\"49.00\" x2=\"88.0\" y2=\"49.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"9\" x1=\"81.0\" y1=\"36.50\" x2=\"88.0\" y2=\"36.50\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"10\" x1=\"81.0\" y1=\"24.00\" x2=\"93.0\" y2=\"24.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"10\" x=\"97.0\" y=\"29.00\" font-size=\"15\" fill=\"#1f2937\">10</text>\n<text class=\"unit\" x=\"182\" y=\"18\" text-anchor=\"end\" font-size=\"15\" fill=\"#1f2937\">°C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(−3\\)",
        "correct": true,
        "feedback": "Correct. The marks are \\(1\\) apart and the level is \\(3\\) marks below zero, so the temperature is \\(−3\\)."
      },
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\). That is one mark away from the level; the marks are \\(1\\) apart.",
        "misconceptionId": "G4-NUMLINE:w4-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). That has the wrong sign; the level is below zero.",
        "misconceptionId": "G4-NEGATIVE:w4-C"
      },
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\). That is the nearest labelled number; the level is on an unlabelled mark.",
        "misconceptionId": "G4-NUMLINE:w4-D"
      }
    ],
    "retryHint": "Check whether the level is above or below zero, then count the marks from zero.",
    "backward": "Reading a thermometer scale in steps of one below zero and counting down from zero, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:w4-B",
        "description": "Chose \\(−2\\)",
        "rootCause": "Number Line Reading Error — That is one mark away from the level; the marks are \\(1\\) apart.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NEGATIVE:w4-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Negative Number Error (Temperature) — That has the wrong sign; the level is below zero.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NUMLINE:w4-D",
        "description": "Chose \\(−5\\)",
        "rootCause": "Number Line Reading Error — That is the nearest labelled number; the level is on an unlabelled mark.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "A shopkeeper writes the length of a roll of cloth, \\(7500\\) cm, to the nearest \\(1000\\) cm. What does he write?",
    "options": [
      {
        "text": "\\(7000\\)",
        "correct": false,
        "feedback": "Chose \\(7000\\). The number is halfway between \\(7000\\) and \\(8000\\), and a halfway number rounds up.",
        "misconceptionId": "G4-ROUND:w5-A"
      },
      {
        "text": "\\(800\\)",
        "correct": false,
        "feedback": "Chose \\(800\\). That has one zero too few; the answer is a multiple of \\(1000\\).",
        "misconceptionId": "G4-PLACEVALUE:w5-B"
      },
      {
        "text": "\\(8000\\)",
        "correct": true,
        "feedback": "Correct. \\(7500\\) is exactly halfway between \\(7000\\) and \\(8000\\), so it rounds up to \\(8000\\)."
      },
      {
        "text": "\\(7500\\)",
        "correct": false,
        "feedback": "Chose \\(7500\\). That is the number itself; it has not been rounded to the nearest \\(1000\\).",
        "misconceptionId": "G4-ROUND:w5-D"
      }
    ],
    "retryHint": "A number exactly halfway rounds up, so \\(250\\) rounds to \\(300\\) to the nearest \\(100\\).",
    "backward": "Deciding whether a number exactly halfway between two thousands rounds up using the halfway rule for tens, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:w5-A",
        "description": "Chose \\(7000\\)",
        "rootCause": "Rounding or Significant Figures Error — The number is halfway between \\(7000\\) and \\(8000\\), and a halfway number rounds up.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w5-B",
        "description": "Chose \\(800\\)",
        "rootCause": "Place Value Confused (Digit Value) — That has one zero too few; the answer is a multiple of \\(1000\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-ROUND:w5-D",
        "description": "Chose \\(7500\\)",
        "rootCause": "Rounding or Significant Figures Error — That is the number itself; it has not been rounded to the nearest \\(1000\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "Only one of these numbers has the digit \\(2\\) worth \\(2000\\). Which is it?",
    "options": [
      {
        "text": "\\(7172\\)",
        "correct": false,
        "feedback": "Chose \\(7172\\). Here the digit \\(2\\) is in the ones place, so its value is \\(2\\).",
        "misconceptionId": "G4-PLACEVALUE:w6-A"
      },
      {
        "text": "\\(2043\\)",
        "correct": true,
        "feedback": "Correct. In \\(2043\\) the digit \\(2\\) is in the thousands place, so its value is \\(2000\\)."
      },
      {
        "text": "\\(8248\\)",
        "correct": false,
        "feedback": "Chose \\(8248\\). Here the digit \\(2\\) is one place to the right, so its value is \\(200\\).",
        "misconceptionId": "G4-PLACEVALUE:w6-C"
      },
      {
        "text": "\\(7929\\)",
        "correct": false,
        "feedback": "Chose \\(7929\\). The digit \\(2\\) is in it, but not in the place that gives \\(2000\\).",
        "misconceptionId": "G4-PLACEVALUE:w6-D"
      }
    ],
    "retryHint": "Find where the digit stands in each number and work out its value.",
    "backward": "Telling which digit of a four-digit number sits in the thousands place and what it is worth, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:w6-A",
        "description": "Chose \\(7172\\)",
        "rootCause": "Place Value Confused (Digit Value) — Here the digit \\(2\\) is in the ones place, so its value is \\(2\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w6-C",
        "description": "Chose \\(8248\\)",
        "rootCause": "Place Value Confused (Digit Value) — Here the digit \\(2\\) is one place to the right, so its value is \\(200\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w6-D",
        "description": "Chose \\(7929\\)",
        "rootCause": "Place Value Confused (Digit Value) — The digit \\(2\\) is in it, but not in the place that gives \\(2000\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "In the number \\(4\\,29\\,463\\), written in the Indian style, which place is the digit \\(9\\) in?",
    "options": [
      {
        "text": "ten thousands",
        "correct": false,
        "feedback": "Chose ten thousands. That is the place one to the left of the digit \\(9\\); the \\(9\\) is in the thousands place.",
        "misconceptionId": "G4-PLACEVALUE:w7-A"
      },
      {
        "text": "tens",
        "correct": false,
        "feedback": "Chose tens. That is two places away from the digit \\(9\\); counting from the ones, the \\(9\\) is in the thousands place.",
        "misconceptionId": "G4-PLACEVALUE:w7-B"
      },
      {
        "text": "thousands",
        "correct": true,
        "feedback": "Correct. Counting from the ones place, the digit \\(9\\) is in the thousands place."
      },
      {
        "text": "ones",
        "correct": false,
        "feedback": "Chose ones. That place is three away from the digit; counting from the ones place, the digit is in the thousands place.",
        "misconceptionId": "G4-PLACEVALUE:w7-D"
      }
    ],
    "retryHint": "Count the places from the right, starting with ones, until you reach the digit.",
    "backward": "Counting places from the ones place leftwards through tens and hundreds and thousands to name a digit's place, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:w7-A",
        "description": "Chose ten thousands",
        "rootCause": "Place Value Confused (Digit Value) — That is the place one to the left of the digit \\(9\\); the \\(9\\) is in the thousands place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w7-B",
        "description": "Chose tens",
        "rootCause": "Place Value Confused (Digit Value) — That is two places away from the digit \\(9\\); counting from the ones, the \\(9\\) is in the thousands place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w7-D",
        "description": "Chose ones",
        "rootCause": "Place Value Confused (Digit Value) — That place is three away from the digit; counting from the ones place, the digit is in the thousands place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "From \\(3754\\), count on \\(3\\) times in steps of \\(100\\). Which number is reached?",
    "options": [
      {
        "text": "\\(4054\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\) steps of \\(100\\) is \\(300\\); \\(3754 + 300 = 4054\\)."
      },
      {
        "text": "\\(3954\\)",
        "correct": false,
        "feedback": "Chose \\(3954\\). That is only \\(2\\) steps; \\(3\\) steps are needed.",
        "misconceptionId": "G4-STEPCOUNT:w8-B"
      },
      {
        "text": "\\(3054\\)",
        "correct": false,
        "feedback": "Chose \\(3054\\). It forgets to carry when a place reaches \\(10\\), so a digit is wrong.",
        "misconceptionId": "G4-CARRY:w8-C"
      },
      {
        "text": "\\(4154\\)",
        "correct": false,
        "feedback": "Chose \\(4154\\). That is \\(4\\) steps; only \\(3\\) are needed.",
        "misconceptionId": "G4-STEPCOUNT:w8-D"
      }
    ],
    "retryHint": "Add one step at a time, or multiply the step by the number of steps and add.",
    "backward": "Counting on in hundreds from a four-digit number changing only the hundreds digit, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:w8-B",
        "description": "Chose \\(3954\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is only \\(2\\) steps; \\(3\\) steps are needed.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-CARRY:w8-C",
        "description": "Chose \\(3054\\)",
        "rootCause": "Carry Missed or Doubled When Adding — It forgets to carry when a place reaches \\(10\\), so a digit is wrong.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:w8-D",
        "description": "Chose \\(4154\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is \\(4\\) steps; only \\(3\\) are needed.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "I am a five-digit number: the digit in the ten thousands place is \\(3\\) less than the digit in the tens place; the digit in the ones place is \\(8\\); the digit in the tens place is \\(8\\); the digit in the thousands place is \\(9\\); and the digit in the hundreds place is \\(8\\) less than the digit in the ones place. What number am I?",
    "options": [
      {
        "text": "\\(50\\,988\\)",
        "correct": false,
        "feedback": "Chose \\(50\\,988\\). Two neighbouring digits are the wrong way round, so some clues are not true.",
        "misconceptionId": "G4-CLUE:d1-A"
      },
      {
        "text": "\\(50\\,088\\)",
        "correct": false,
        "feedback": "Chose \\(50\\,088\\). The digit in the thousands place does not meet its clue; every clue must be true.",
        "misconceptionId": "G4-CLUE:d1-B"
      },
      {
        "text": "\\(59\\,088\\)",
        "correct": true,
        "feedback": "Correct. Check each clue place by place: the digits are \\(5\\), \\(9\\), \\(0\\), \\(8\\), \\(8\\), so the number is \\(59\\,088\\)."
      },
      {
        "text": "\\(49\\,088\\)",
        "correct": false,
        "feedback": "Chose \\(49\\,088\\). The digit in the ten thousands place does not match the clue about that place.",
        "misconceptionId": "G4-CLUE:d1-D"
      }
    ],
    "backward": "Placing digits in a five-digit number one place at a time and using a place-value chart to check each clue, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLUE:d1-A",
        "description": "Chose \\(50\\,988\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — Two neighbouring digits are the wrong way round, so some clues are not true.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      },
      {
        "misconceptionId": "G4-CLUE:d1-B",
        "description": "Chose \\(50\\,088\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — The digit in the thousands place does not meet its clue; every clue must be true.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      },
      {
        "misconceptionId": "G4-CLUE:d1-D",
        "description": "Chose \\(49\\,088\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — The digit in the ten thousands place does not match the clue about that place.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "A crowd of about \\(7000\\) was reported, rounded to the nearest \\(100\\). What is the greatest whole number it could have been?",
    "options": [
      {
        "text": "\\(7049\\)",
        "correct": true,
        "feedback": "Correct. Numbers from \\(6950\\) up to \\(7049\\) round to \\(7000\\); the greatest is \\(7049\\)."
      },
      {
        "text": "\\(7050\\)",
        "correct": false,
        "feedback": "Chose \\(7050\\). \\(7050\\) is exactly halfway between \\(7000\\) and \\(7100\\), so it rounds up to \\(7100\\), not to \\(7000\\).",
        "misconceptionId": "G4-ROUND:d2-B"
      },
      {
        "text": "\\(6950\\)",
        "correct": false,
        "feedback": "Chose \\(6950\\). That is the lowest number that rounds to \\(7000\\), not the greatest.",
        "misconceptionId": "G4-ROUND:d2-C"
      },
      {
        "text": "\\(7048\\)",
        "correct": false,
        "feedback": "Chose \\(7048\\). \\(7049\\) also rounds down to \\(7000\\) and is greater than \\(7048\\), so \\(7048\\) is not the greatest.",
        "misconceptionId": "G4-ROUND:d2-D"
      }
    ],
    "backward": "Rounding to the nearest hundred by looking at the tens digit and knowing where each hundred's rounding range ends, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d2-B",
        "description": "Chose \\(7050\\)",
        "rootCause": "Rounding or Significant Figures Error — \\(7050\\) is exactly halfway between \\(7000\\) and \\(7100\\), so it rounds up to \\(7100\\), not to \\(7000\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d2-C",
        "description": "Chose \\(6950\\)",
        "rootCause": "Rounding or Significant Figures Error — That is the lowest number that rounds to \\(7000\\), not the greatest.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d2-D",
        "description": "Chose \\(7048\\)",
        "rootCause": "Rounding or Significant Figures Error — \\(7049\\) also rounds down to \\(7000\\) and is greater than \\(7048\\), so \\(7048\\) is not the greatest.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "Points P, Q and R are marked on a number line and show temperatures in degrees Celsius. Which list orders them from coldest to warmest?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 112\" width=\"760\" height=\"112\" role=\"img\" aria-label=\"number line from -10 to 10, labelled every 5, marks every 1, zero marked; points: P at 10, Q at 1, R at -3\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from -10 to 10, labelled every 5, marks every 1, zero marked; points: P at 10, Q at 1, R at -3</title>\n<line x1=\"26\" y1=\"62\" x2=\"734\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<polygon points=\"20,62 30,57 30,67\" fill=\"#1f2937\"/>\n<polygon points=\"740,62 730,57 730,67\" fill=\"#1f2937\"/>\n<line class=\"tick\" data-value=\"-10\" x1=\"50.00\" y1=\"53\" x2=\"50.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"-9\" x1=\"83.00\" y1=\"57\" x2=\"83.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-8\" x1=\"116.00\" y1=\"57\" x2=\"116.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-7\" x1=\"149.00\" y1=\"57\" x2=\"149.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-6\" x1=\"182.00\" y1=\"57\" x2=\"182.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-5\" x1=\"215.00\" y1=\"53\" x2=\"215.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"-4\" x1=\"248.00\" y1=\"57\" x2=\"248.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-3\" x1=\"281.00\" y1=\"57\" x2=\"281.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-2\" x1=\"314.00\" y1=\"57\" x2=\"314.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-1\" x1=\"347.00\" y1=\"57\" x2=\"347.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"380.00\" y1=\"53\" x2=\"380.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"1\" x1=\"413.00\" y1=\"57\" x2=\"413.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"2\" x1=\"446.00\" y1=\"57\" x2=\"446.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"3\" x1=\"479.00\" y1=\"57\" x2=\"479.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"4\" x1=\"512.00\" y1=\"57\" x2=\"512.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"5\" x1=\"545.00\" y1=\"53\" x2=\"545.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"6\" x1=\"578.00\" y1=\"57\" x2=\"578.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"7\" x1=\"611.00\" y1=\"57\" x2=\"611.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"8\" x1=\"644.00\" y1=\"57\" x2=\"644.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"9\" x1=\"677.00\" y1=\"57\" x2=\"677.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"10\" x1=\"710.00\" y1=\"53\" x2=\"710.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-10\" x=\"50.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">−10</text>\n<text class=\"tick-label\" data-value=\"-5\" x=\"215.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">−5</text>\n<text class=\"tick-label\" data-value=\"0\" x=\"380.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">0</text>\n<text class=\"tick-label\" data-value=\"5\" x=\"545.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">5</text>\n<text class=\"tick-label\" data-value=\"10\" x=\"710.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">10</text>\n<line class=\"zero\" x1=\"380.00\" y1=\"48\" x2=\"380.00\" y2=\"76\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" data-letter=\"P\" cx=\"710.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"710.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">P</text>\n<circle class=\"pt\" data-letter=\"Q\" cx=\"413.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"413.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">Q</text>\n<circle class=\"pt\" data-letter=\"R\" cx=\"281.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"281.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "R, P, Q",
        "correct": false,
        "feedback": "Chose R, P, Q. Two neighbouring points are the wrong way round.",
        "misconceptionId": "G4-ROUND:d3-A"
      },
      {
        "text": "R, Q, P",
        "correct": true,
        "feedback": "Correct. The points read P is at \\(10\\), Q is at \\(1\\), R is at \\(−3\\); from coldest to warmest the list is R, Q, P."
      },
      {
        "text": "Q, R, P",
        "correct": false,
        "feedback": "Chose Q, R, P. It orders by the size of the numbers and ignores the signs; colder means further left on the line.",
        "misconceptionId": "G4-NEGATIVE:d3-C"
      },
      {
        "text": "P, Q, R",
        "correct": false,
        "feedback": "Chose P, Q, R. That is the order from warmest to coldest.",
        "misconceptionId": "G4-NEGATIVE:d3-D"
      }
    ],
    "backward": "Placing positive numbers and numbers just below zero on a number line to see which is lowest, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d3-A",
        "description": "Chose R, P, Q",
        "rootCause": "Rounding or Significant Figures Error — Two neighbouring points are the wrong way round.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d3-C",
        "description": "Chose Q, R, P",
        "rootCause": "Negative Number Error (Temperature) — It orders by the size of the numbers and ignores the signs; colder means further left on the line.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d3-D",
        "description": "Chose P, Q, R",
        "rootCause": "Negative Number Error (Temperature) — That is the order from warmest to coldest.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "You stand at A on the number line. Move \\(4\\) hops of \\(200\\) to the right and say where you stop.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 112\" width=\"760\" height=\"112\" role=\"img\" aria-label=\"number line from 0 to 1400, labelled every 500, marks every 100, labelled every 5 marks; points: A at 500\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 0 to 1400, labelled every 500, marks every 100, labelled every 5 marks; points: A at 500</title>\n<line x1=\"26\" y1=\"62\" x2=\"734\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<polygon points=\"20,62 30,57 30,67\" fill=\"#1f2937\"/>\n<polygon points=\"740,62 730,57 730,67\" fill=\"#1f2937\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"50.00\" y1=\"53\" x2=\"50.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"100\" x1=\"97.14\" y1=\"57\" x2=\"97.14\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"200\" x1=\"144.29\" y1=\"57\" x2=\"144.29\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"300\" x1=\"191.43\" y1=\"57\" x2=\"191.43\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"400\" x1=\"238.57\" y1=\"57\" x2=\"238.57\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"500\" x1=\"285.71\" y1=\"53\" x2=\"285.71\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"600\" x1=\"332.86\" y1=\"57\" x2=\"332.86\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"700\" x1=\"380.00\" y1=\"57\" x2=\"380.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"800\" x1=\"427.14\" y1=\"57\" x2=\"427.14\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"900\" x1=\"474.29\" y1=\"57\" x2=\"474.29\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1000\" x1=\"521.43\" y1=\"53\" x2=\"521.43\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"1100\" x1=\"568.57\" y1=\"57\" x2=\"568.57\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1200\" x1=\"615.71\" y1=\"57\" x2=\"615.71\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1300\" x1=\"662.86\" y1=\"57\" x2=\"662.86\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1400\" x1=\"710.00\" y1=\"57\" x2=\"710.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"tick-label\" data-value=\"0\" x=\"50.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">0</text>\n<text class=\"tick-label\" data-value=\"500\" x=\"285.71\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">500</text>\n<text class=\"tick-label\" data-value=\"1000\" x=\"521.43\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">1000</text>\n<circle class=\"pt\" data-letter=\"A\" cx=\"285.71\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"285.71\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">A</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(580\\)",
        "correct": false,
        "feedback": "Chose \\(580\\). It uses hops of \\(20\\), one place to the right of \\(200\\).",
        "misconceptionId": "G4-PLACEVALUE:d4-A"
      },
      {
        "text": "\\(1500\\)",
        "correct": false,
        "feedback": "Chose \\(1500\\). One extra hop of \\(200\\) has been counted, which carries the answer \\(200\\) past the right one.",
        "misconceptionId": "G4-CARRY:d4-B"
      },
      {
        "text": "\\(1300\\)",
        "correct": true,
        "feedback": "Correct. A is at \\(500\\). \\(4\\) hops of \\(200\\) is \\(800\\): \\(500 + 800 = 1300\\)."
      },
      {
        "text": "\\(900\\)",
        "correct": false,
        "feedback": "Chose \\(900\\). One hop is taken in the wrong direction, which moves the answer \\(400\\) away from the right one.",
        "misconceptionId": "G4-NUMLINE:d4-D"
      }
    ],
    "backward": "Counting on in hundreds along a number line from a marked point then adding the jumps, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d4-A",
        "description": "Chose \\(580\\)",
        "rootCause": "Place Value Confused (Digit Value) — It uses hops of \\(20\\), one place to the right of \\(200\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-CARRY:d4-B",
        "description": "Chose \\(1500\\)",
        "rootCause": "Carry Missed or Doubled When Adding — One extra hop of \\(200\\) has been counted, which carries the answer \\(200\\) past the right one.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-NUMLINE:d4-D",
        "description": "Chose \\(900\\)",
        "rootCause": "Number Line Reading Error — One hop is taken in the wrong direction, which moves the answer \\(400\\) away from the right one.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "Starting from \\(4\\,38\\,018\\), the digit in the hundreds place goes up by \\(1\\) and the digit in the tens place goes up by \\(8\\). How much bigger is the new number than \\(4\\,38\\,018\\)?",
    "options": [
      {
        "text": "\\(1080\\)",
        "correct": false,
        "feedback": "Chose \\(1080\\). It puts the first change in the next place to the left; the first change is in the hundreds place.",
        "misconceptionId": "G4-PLACEVALUE:d5-A"
      },
      {
        "text": "\\(180\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\) hundred + \\(8\\) tens = \\(180\\)."
      },
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). That is only the first change (\\(1\\) hundred); the other change must be added too.",
        "misconceptionId": "G4-PARTIAL:d5-C"
      },
      {
        "text": "\\(1800\\)",
        "correct": false,
        "feedback": "Chose \\(1800\\). That is ten times too large: each change has one place value too many.",
        "misconceptionId": "G4-PLACEVALUE:d5-D"
      }
    ],
    "backward": "Knowing which digit stands for hundreds and which for tens in a six-digit number and what a change in each adds, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d5-A",
        "description": "Chose \\(1080\\)",
        "rootCause": "Place Value Confused (Digit Value) — It puts the first change in the next place to the left; the first change is in the hundreds place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PARTIAL:d5-C",
        "description": "Chose \\(100\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — That is only the first change (\\(1\\) hundred); the other change must be added too.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d5-D",
        "description": "Chose \\(1800\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large: each change has one place value too many.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "I am a four-digit number: rounded to the nearest \\(100\\) it is \\(7300\\); the digit in the tens place is \\(0\\); the digit in the ones place is \\(9\\); and the digit in the thousands place is \\(7\\). What number am I?",
    "options": [
      {
        "text": "\\(739\\)",
        "correct": false,
        "feedback": "Chose \\(739\\). The zero in the number was dropped, so it has too few digits.",
        "misconceptionId": "G4-PLACEVALUE:d6-A"
      },
      {
        "text": "\\(7039\\)",
        "correct": false,
        "feedback": "Chose \\(7039\\). Two neighbouring digits are swapped, so it rounds to \\(7000\\) to the nearest \\(100\\), not \\(7300\\).",
        "misconceptionId": "G4-ROUND:d6-B"
      },
      {
        "text": "\\(7309\\)",
        "correct": true,
        "feedback": "Correct. \\(7309\\) meets every clue: it rounds to \\(7300\\) and its digits are as described."
      },
      {
        "text": "\\(7308\\)",
        "correct": false,
        "feedback": "Chose \\(7308\\). It fits most clues, but not all of them; every clue must be true.",
        "misconceptionId": "G4-CLUE:d6-D"
      }
    ],
    "backward": "Rounding a four-digit number to the nearest hundred and checking the hundreds digit against the tens digit, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d6-A",
        "description": "Chose \\(739\\)",
        "rootCause": "Place Value Confused (Digit Value) — The zero in the number was dropped, so it has too few digits.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-ROUND:d6-B",
        "description": "Chose \\(7039\\)",
        "rootCause": "Rounding or Significant Figures Error — Two neighbouring digits are swapped, so it rounds to \\(7000\\) to the nearest \\(100\\), not \\(7300\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-CLUE:d6-D",
        "description": "Chose \\(7308\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — It fits most clues, but not all of them; every clue must be true.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "A learner reads point P on the number line in the picture, which is labelled in hundreds. Step 1: The marks are \\(50\\) apart; Step 2: P is \\(9\\) marks from \\(0\\); Step 3: P shows \\(9 × 50 = 500\\). Which step contains the first error?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 112\" width=\"760\" height=\"112\" role=\"img\" aria-label=\"number line from 0 to 1000, labelled every 100, marks every 50, only the hundreds are labelled; points: P at 450\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 0 to 1000, labelled every 100, marks every 50, only the hundreds are labelled; points: P at 450</title>\n<line x1=\"26\" y1=\"62\" x2=\"734\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<polygon points=\"20,62 30,57 30,67\" fill=\"#1f2937\"/>\n<polygon points=\"740,62 730,57 730,67\" fill=\"#1f2937\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"50.00\" y1=\"53\" x2=\"50.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"50\" x1=\"83.00\" y1=\"57\" x2=\"83.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"100\" x1=\"116.00\" y1=\"53\" x2=\"116.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"150\" x1=\"149.00\" y1=\"57\" x2=\"149.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"200\" x1=\"182.00\" y1=\"53\" x2=\"182.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"250\" x1=\"215.00\" y1=\"57\" x2=\"215.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"300\" x1=\"248.00\" y1=\"53\" x2=\"248.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"350\" x1=\"281.00\" y1=\"57\" x2=\"281.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"400\" x1=\"314.00\" y1=\"53\" x2=\"314.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"450\" x1=\"347.00\" y1=\"57\" x2=\"347.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"500\" x1=\"380.00\" y1=\"53\" x2=\"380.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"550\" x1=\"413.00\" y1=\"57\" x2=\"413.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"600\" x1=\"446.00\" y1=\"53\" x2=\"446.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"650\" x1=\"479.00\" y1=\"57\" x2=\"479.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"700\" x1=\"512.00\" y1=\"53\" x2=\"512.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"750\" x1=\"545.00\" y1=\"57\" x2=\"545.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"800\" x1=\"578.00\" y1=\"53\" x2=\"578.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"850\" x1=\"611.00\" y1=\"57\" x2=\"611.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"900\" x1=\"644.00\" y1=\"53\" x2=\"644.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"950\" x1=\"677.00\" y1=\"57\" x2=\"677.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1000\" x1=\"710.00\" y1=\"53\" x2=\"710.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"0\" x=\"50.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">0</text>\n<text class=\"tick-label\" data-value=\"100\" x=\"116.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">100</text>\n<text class=\"tick-label\" data-value=\"200\" x=\"182.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">200</text>\n<text class=\"tick-label\" data-value=\"300\" x=\"248.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">300</text>\n<text class=\"tick-label\" data-value=\"400\" x=\"314.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">400</text>\n<text class=\"tick-label\" data-value=\"500\" x=\"380.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">500</text>\n<text class=\"tick-label\" data-value=\"600\" x=\"446.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">600</text>\n<text class=\"tick-label\" data-value=\"700\" x=\"512.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">700</text>\n<text class=\"tick-label\" data-value=\"800\" x=\"578.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">800</text>\n<text class=\"tick-label\" data-value=\"900\" x=\"644.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">900</text>\n<text class=\"tick-label\" data-value=\"1000\" x=\"710.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">1000</text>\n<circle class=\"pt\" data-letter=\"P\" cx=\"347.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"347.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct; the first mistake comes later, in Step 3, where \\(9 × 50 = 450\\), not \\(500\\).",
        "misconceptionId": "G4-STEP:d7-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: \\(9 × 50 = 450\\), not \\(500\\).",
        "misconceptionId": "G4-STEP:d7-B"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct; the first mistake comes later, in Step 3, where \\(9 × 50 = 450\\), not \\(500\\).",
        "misconceptionId": "G4-STEP:d7-C"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: \\(9 × 50 = 450\\), not \\(500\\)."
      }
    ],
    "backward": "Working out the gap between marks by counting the steps from \\(0\\) to the next labelled hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d7-A",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct; the first mistake comes later, in Step 3, where \\(9 × 50 = 450\\), not \\(500\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d7-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: \\(9 × 50 = 450\\), not \\(500\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d7-C",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct; the first mistake comes later, in Step 3, where \\(9 × 50 = 450\\), not \\(500\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "The digits \\(9\\), \\(8\\), \\(3\\) and \\(4\\) are used once each to make the greatest four-digit number. What is that number rounded to the nearest \\(100\\)?",
    "options": [
      {
        "text": "\\(9800\\)",
        "correct": true,
        "feedback": "Correct. The largest number is \\(9843\\), which rounds to \\(9800\\)."
      },
      {
        "text": "\\(10\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(10\\,000\\). It rounds to the nearest \\(1000\\) instead of the nearest \\(100\\).",
        "misconceptionId": "G4-ROUND:d8-B"
      },
      {
        "text": "\\(9900\\)",
        "correct": false,
        "feedback": "Chose \\(9900\\). It rounds the wrong way; look at the tens digit.",
        "misconceptionId": "G4-ROUND:d8-C"
      },
      {
        "text": "\\(9843\\)",
        "correct": false,
        "feedback": "Chose \\(9843\\). That is the number before rounding; it still has to be rounded to the nearest \\(100\\).",
        "misconceptionId": "G4-ROUND:d8-D"
      }
    ],
    "backward": "Making the largest four-digit number by putting the biggest digit first then rounding it to the nearest hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d8-B",
        "description": "Chose \\(10\\,000\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds to the nearest \\(1000\\) instead of the nearest \\(100\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d8-C",
        "description": "Chose \\(9900\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds the wrong way; look at the tens digit.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d8-D",
        "description": "Chose \\(9843\\)",
        "rootCause": "Rounding or Significant Figures Error — That is the number before rounding; it still has to be rounded to the nearest \\(100\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "Find the greatest value among the digit \\(9\\) in \\(6971\\), the digit \\(8\\) in \\(4892\\) and the digit \\(7\\) in \\(7938\\).",
    "options": [
      {
        "text": "\\(7000\\)",
        "correct": true,
        "feedback": "Correct. The values are \\(900\\), \\(800\\), \\(7000\\); the greatest is \\(7000\\)."
      },
      {
        "text": "\\(700\\)",
        "correct": false,
        "feedback": "Chose \\(700\\). That is ten times smaller than the greatest value; count the zeros that the place gives.",
        "misconceptionId": "G4-PLACEVALUE:d9-B"
      },
      {
        "text": "\\(900\\)",
        "correct": false,
        "feedback": "Chose \\(900\\). That is the value of the digit that is largest by itself, but the greatest value depends on the place the digit is in, not on the digit alone.",
        "misconceptionId": "G4-PLACEVALUE:d9-C"
      },
      {
        "text": "\\(800\\)",
        "correct": false,
        "feedback": "Chose \\(800\\). That is the smallest of the values; the question asks for the greatest.",
        "misconceptionId": "G4-WRONGQ:d9-D"
      }
    ],
    "backward": "Comparing the worth of a digit in the thousands and hundreds and tens places of a four-digit number, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d9-B",
        "description": "Chose \\(700\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times smaller than the greatest value; count the zeros that the place gives.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d9-C",
        "description": "Chose \\(900\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is the value of the digit that is largest by itself, but the greatest value depends on the place the digit is in, not on the digit alone.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-WRONGQ:d9-D",
        "description": "Chose \\(800\\)",
        "rootCause": "Wrong Value Reported — That is the smallest of the values; the question asks for the greatest.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "A learner puts \\(4\\), \\(−1\\) and \\(−8\\) in order from the smallest to the greatest; two of the numbers are below zero. Step 1: Negative numbers are less than zero, so the negative numbers come first; Step 2: Among the negative numbers, the one with the larger digit is further left and is smaller; Step 3: The order from smallest is \\(−1\\), \\(−8\\), \\(4\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct; the first mistake comes later, in Step 3, where the order from smallest is \\(−8\\), \\(−1\\), \\(4\\).",
        "misconceptionId": "G4-STEP:d10-A"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct; the first mistake comes later, in Step 3, where the order from smallest is \\(−8\\), \\(−1\\), \\(4\\).",
        "misconceptionId": "G4-STEP:d10-B"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: the order from smallest is \\(−8\\), \\(−1\\), \\(4\\).",
        "misconceptionId": "G4-STEP:d10-C"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: the order from smallest is \\(−8\\), \\(−1\\), \\(4\\)."
      }
    ],
    "backward": "Ordering numbers below zero by remembering the one further from zero is colder and smaller, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d10-A",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct; the first mistake comes later, in Step 3, where the order from smallest is \\(−8\\), \\(−1\\), \\(4\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d10-B",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct; the first mistake comes later, in Step 3, where the order from smallest is \\(−8\\), \\(−1\\), \\(4\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d10-C",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: the order from smallest is \\(−8\\), \\(−1\\), \\(4\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "A learner writes \\(4\\) thousands, \\(3\\) hundreds and \\(5\\) ones as a number. Step 1: The thousands digit is \\(4\\) and the hundreds digit is \\(3\\); Step 2: There are no tens, so the tens digit is \\(0\\); the ones digit is \\(5\\); Step 3: So the number is \\(3405\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: the digits must be written in order from the greatest place: \\(4305\\), not \\(3405\\).",
        "misconceptionId": "G4-STEP:d11-A"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: the digits must be written in order from the greatest place: \\(4305\\), not \\(3405\\)."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct; the first mistake comes later, in Step 3, where the digits must be written in order from the greatest place: \\(4305\\), not \\(3405\\).",
        "misconceptionId": "G4-STEP:d11-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct; the first mistake comes later, in Step 3, where the digits must be written in order from the greatest place: \\(4305\\), not \\(3405\\).",
        "misconceptionId": "G4-STEP:d11-D"
      }
    ],
    "backward": "Writing a number from thousands and hundreds and ones in order with a zero held in the tens place, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d11-A",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: the digits must be written in order from the greatest place: \\(4305\\), not \\(3405\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d11-C",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct; the first mistake comes later, in Step 3, where the digits must be written in order from the greatest place: \\(4305\\), not \\(3405\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d11-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct; the first mistake comes later, in Step 3, where the digits must be written in order from the greatest place: \\(4305\\), not \\(3405\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Round \\(2343\\) and \\(7750\\) to the nearest \\(100\\). How much more is the greater rounded number than the other?",
    "options": [
      {
        "text": "\\(5407\\)",
        "correct": false,
        "feedback": "Chose \\(5407\\). That subtracts the numbers as they are; the question asks for the difference after rounding.",
        "misconceptionId": "G4-WRONGQ:d12-A"
      },
      {
        "text": "\\(6000\\)",
        "correct": false,
        "feedback": "Chose \\(6000\\). The numbers are rounded to the nearest \\(1000\\); the question asks for the nearest \\(100\\).",
        "misconceptionId": "G4-WRONGQ:d12-B"
      },
      {
        "text": "\\(5400\\)",
        "correct": false,
        "feedback": "Chose \\(5400\\). One number is rounded the wrong way; check the tens digit.",
        "misconceptionId": "G4-ROUND:d12-C"
      },
      {
        "text": "\\(5500\\)",
        "correct": true,
        "feedback": "Correct. Rounded to the nearest \\(100\\), the greatest is \\(7800\\) and the least is \\(2300\\); the difference is \\(5500\\)."
      }
    ],
    "backward": "Rounding two four-digit numbers to the nearest hundred and subtracting the rounded values, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d12-A",
        "description": "Chose \\(5407\\)",
        "rootCause": "Wrong Value Reported — That subtracts the numbers as they are; the question asks for the difference after rounding.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-WRONGQ:d12-B",
        "description": "Chose \\(6000\\)",
        "rootCause": "Wrong Value Reported — The numbers are rounded to the nearest \\(1000\\); the question asks for the nearest \\(100\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-ROUND:d12-C",
        "description": "Chose \\(5400\\)",
        "rootCause": "Rounding or Significant Figures Error — One number is rounded the wrong way; check the tens digit.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "A learner writes one thousand eight hundred five in digits. Step 1: The words give \\(1\\) thousand, \\(8\\) hundred and \\(5\\), so the thousands part is \\(1\\) thousand; Step 2: \\(1\\) thousand is \\(1000\\) and \\(8\\) hundreds is \\(800\\); Step 3: \\(1000 + 800 + 5 = 1850\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: the \\(5\\) is \\(5\\) ones, so the sum is \\(1805\\), not \\(1850\\)."
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: the \\(5\\) is \\(5\\) ones, so the sum is \\(1805\\), not \\(1850\\).",
        "misconceptionId": "G4-STEP:d13-B"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct; the first mistake comes later, in Step 3, where the \\(5\\) is \\(5\\) ones, so the sum is \\(1805\\), not \\(1850\\).",
        "misconceptionId": "G4-STEP:d13-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct; the first mistake comes later, in Step 3, where the \\(5\\) is \\(5\\) ones, so the sum is \\(1805\\), not \\(1850\\).",
        "misconceptionId": "G4-STEP:d13-D"
      }
    ],
    "backward": "Turning a number in words into digits keeping the ones place for the final single ones, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d13-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: the \\(5\\) is \\(5\\) ones, so the sum is \\(1805\\), not \\(1850\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d13-C",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct; the first mistake comes later, in Step 3, where the \\(5\\) is \\(5\\) ones, so the sum is \\(1805\\), not \\(1850\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d13-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct; the first mistake comes later, in Step 3, where the \\(5\\) is \\(5\\) ones, so the sum is \\(1805\\), not \\(1850\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "A learner rounds \\(7467\\) to the nearest \\(100\\) and finds the hundreds digit of the answer. Step 1: The tens digit of \\(7467\\) is \\(6\\), which is \\(5\\) or more, so round up; Step 2: Rounded to the nearest \\(100\\) the number is \\(7500\\); Step 3: The hundreds digit of \\(7500\\) is \\(7\\). Which step contains the first error?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: the hundreds digit of \\(7500\\) is \\(5\\), not \\(7\\).",
        "misconceptionId": "G4-STEP:d14-A"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct; the first mistake comes later, in Step 3, where the hundreds digit of \\(7500\\) is \\(5\\), not \\(7\\).",
        "misconceptionId": "G4-STEP:d14-B"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 3: the hundreds digit of \\(7500\\) is \\(5\\), not \\(7\\)."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct; the first mistake comes later, in Step 3, where the hundreds digit of \\(7500\\) is \\(5\\), not \\(7\\).",
        "misconceptionId": "G4-STEP:d14-D"
      }
    ],
    "backward": "Rounding a four-digit number up to the next hundred and then reading its digit in the hundreds place, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d14-A",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: the hundreds digit of \\(7500\\) is \\(5\\), not \\(7\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d14-B",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct; the first mistake comes later, in Step 3, where the hundreds digit of \\(7500\\) is \\(5\\), not \\(7\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d14-D",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct; the first mistake comes later, in Step 3, where the hundreds digit of \\(7500\\) is \\(5\\), not \\(7\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "Temperatures in degrees Celsius: day \\(0\\): \\(0\\); day \\(1\\): \\(−6\\); day \\(2\\): \\(3\\); day \\(3\\): \\(−5\\). What is the greatest rise between two neighbouring days?",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). It compares the readings as if the signs were not there; use the signs to work out each rise.",
        "misconceptionId": "G4-NEGATIVE:d15-A"
      },
      {
        "text": "\\(−8\\)",
        "correct": false,
        "feedback": "Chose \\(−8\\). That is the last change only; every pair of neighbouring days must be checked.",
        "misconceptionId": "G4-PAIRS:d15-B"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. The changes are \\(−6\\), \\(9\\), \\(−8\\); the greatest rise is \\(9\\)."
      },
      {
        "text": "\\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(−6\\). That is the first change only; every pair of neighbouring days must be checked.",
        "misconceptionId": "G4-PAIRS:d15-D"
      }
    ],
    "backward": "Finding the change in temperature from one day to the next going up through zero on a thermometer, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEGATIVE:d15-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Negative Number Error (Temperature) — It compares the readings as if the signs were not there; use the signs to work out each rise.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-PAIRS:d15-B",
        "description": "Chose \\(−8\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That is the last change only; every pair of neighbouring days must be checked.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G4-PAIRS:d15-D",
        "description": "Chose \\(−6\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That is the first change only; every pair of neighbouring days must be checked.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "How many tens are there in \\(6103\\)?",
    "options": [
      {
        "text": "\\(610\\)",
        "correct": true,
        "feedback": "Correct. Remove the last \\(1\\) digit of \\(6103\\): there are \\(610\\) tens."
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). That is the digit in the tens place; the number of tens in the whole number includes the larger places too.",
        "misconceptionId": "G4-PLACEVALUE:d16-B"
      },
      {
        "text": "\\(61\\)",
        "correct": false,
        "feedback": "Chose \\(61\\). That counts only the groups made by the higher places; the tens digit gives more groups.",
        "misconceptionId": "G4-INCOMPLETE:d16-C"
      },
      {
        "text": "\\(6103\\)",
        "correct": false,
        "feedback": "Chose \\(6103\\). That counts ones, the next place down; the question asks for tens.",
        "misconceptionId": "G4-WRONGQ:d16-D"
      }
    ],
    "backward": "Seeing a four-digit number as groups of ten with the tens digit and all digits to its left, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d16-B",
        "description": "Chose \\(0\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is the digit in the tens place; the number of tens in the whole number includes the larger places too.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d16-C",
        "description": "Chose \\(61\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That counts only the groups made by the higher places; the tens digit gives more groups.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-WRONGQ:d16-D",
        "description": "Chose \\(6103\\)",
        "rootCause": "Wrong Value Reported — That counts ones, the next place down; the question asks for tens.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "A counting pattern starts \\(800\\), \\(1000\\) and goes on in the same steps. What is the first number in it that is greater than \\(2089\\)?",
    "options": [
      {
        "text": "\\(2100\\)",
        "correct": false,
        "feedback": "Chose \\(2100\\). It counts in steps of \\(20\\) (\\(800\\), \\(820\\), \\(840\\), …) instead of \\(200\\); those steps first pass \\(2089\\) at \\(2100\\).",
        "misconceptionId": "G4-STEPCOUNT:d17-A"
      },
      {
        "text": "\\(2200\\)",
        "correct": true,
        "feedback": "Correct. The pattern goes \\(800\\), \\(1000\\), \\(1200\\), … and the first term above \\(2089\\) is \\(2200\\)."
      },
      {
        "text": "\\(2000\\)",
        "correct": false,
        "feedback": "Chose \\(2000\\). That is the last number before \\(2089\\); the question asks for the first number above it.",
        "misconceptionId": "G4-WRONGQ:d17-C"
      },
      {
        "text": "\\(2089\\)",
        "correct": false,
        "feedback": "Chose \\(2089\\). That is the limit itself, which is not in the counting pattern.",
        "misconceptionId": "G4-COUNT:d17-D"
      }
    ],
    "backward": "Spotting the step in a counting pattern of hundreds and carrying it on through a thousand, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d17-A",
        "description": "Chose \\(2100\\)",
        "rootCause": "Counting Pattern Step Misapplied — It counts in steps of \\(20\\) (\\(800\\), \\(820\\), \\(840\\), …) instead of \\(200\\); those steps first pass \\(2089\\) at \\(2100\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-WRONGQ:d17-C",
        "description": "Chose \\(2000\\)",
        "rootCause": "Wrong Value Reported — That is the last number before \\(2089\\); the question asks for the first number above it.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-COUNT:d17-D",
        "description": "Chose \\(2089\\)",
        "rootCause": "Counting Off-By-One — That is the limit itself, which is not in the counting pattern.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "One number rounds to \\(1900\\) at the nearest \\(100\\). Which is it?",
    "options": [
      {
        "text": "\\(2190\\)",
        "correct": false,
        "feedback": "Chose \\(2190\\). \\(2190\\) rounds to \\(2200\\) to the nearest \\(100\\), not \\(1900\\); check which multiple of \\(100\\) it is closest to.",
        "misconceptionId": "G4-ROUND:d18-A"
      },
      {
        "text": "\\(1950\\)",
        "correct": false,
        "feedback": "Chose \\(1950\\). \\(1950\\) is exactly halfway, so it rounds up to \\(2000\\), not \\(1900\\).",
        "misconceptionId": "G4-ROUND:d18-B"
      },
      {
        "text": "\\(1940\\)",
        "correct": true,
        "feedback": "Correct. \\(1940\\) rounds to \\(1900\\) to the nearest \\(100\\)."
      },
      {
        "text": "\\(1820\\)",
        "correct": false,
        "feedback": "Chose \\(1820\\). \\(1820\\) rounds to \\(1800\\) to the nearest \\(100\\), not \\(1900\\); check which multiple of \\(100\\) it is closest to.",
        "misconceptionId": "G4-ROUND:d18-D"
      }
    ],
    "backward": "Knowing which numbers within fifty either side of a hundred round to that hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d18-A",
        "description": "Chose \\(2190\\)",
        "rootCause": "Rounding or Significant Figures Error — \\(2190\\) rounds to \\(2200\\) to the nearest \\(100\\), not \\(1900\\); check which multiple of \\(100\\) it is closest to.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d18-B",
        "description": "Chose \\(1950\\)",
        "rootCause": "Rounding or Significant Figures Error — \\(1950\\) is exactly halfway, so it rounds up to \\(2000\\), not \\(1900\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d18-D",
        "description": "Chose \\(1820\\)",
        "rootCause": "Rounding or Significant Figures Error — \\(1820\\) rounds to \\(1800\\) to the nearest \\(100\\), not \\(1900\\); check which multiple of \\(100\\) it is closest to.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "What is the number \\(7\\) steps after \\(7940\\), when each step is \\(20\\)?",
    "options": [
      {
        "text": "\\(8100\\)",
        "correct": false,
        "feedback": "Chose \\(8100\\). One extra step of the pattern has been counted; the question asks for only \\(7\\) steps.",
        "misconceptionId": "G4-WRONGQ:d19-A"
      },
      {
        "text": "\\(7954\\)",
        "correct": false,
        "feedback": "Chose \\(7954\\). It uses steps of \\(2\\), one place to the right of \\(20\\).",
        "misconceptionId": "G4-PLACEVALUE:d19-B"
      },
      {
        "text": "\\(8980\\)",
        "correct": false,
        "feedback": "Chose \\(8980\\). The carry goes to the wrong place: ten hundreds make one thousand.",
        "misconceptionId": "G4-CARRY:d19-C"
      },
      {
        "text": "\\(8080\\)",
        "correct": true,
        "feedback": "Correct. \\(7\\) steps of \\(20\\) is \\(140\\); \\(7940 + 140 = 8080\\), which is past a thousand."
      }
    ],
    "backward": "Counting on in tens across a thousand boundary and multiplying a step by the number of steps, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d19-A",
        "description": "Chose \\(8100\\)",
        "rootCause": "Wrong Value Reported — One extra step of the pattern has been counted; the question asks for only \\(7\\) steps.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d19-B",
        "description": "Chose \\(7954\\)",
        "rootCause": "Place Value Confused (Digit Value) — It uses steps of \\(2\\), one place to the right of \\(20\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-CARRY:d19-C",
        "description": "Chose \\(8980\\)",
        "rootCause": "Carry Missed or Doubled When Adding — The carry goes to the wrong place: ten hundreds make one thousand.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "A learner rounds \\(2063\\) to the nearest \\(1000\\). Step 1: The tens digit decides it, and it is \\(6\\); Step 2: \\(6\\) is at least \\(5\\), so round up to a multiple of \\(1000\\); Step 3: The answer is \\(3000\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is not the first wrong step: the first mistake is already in Step 1, where rounding to the nearest \\(1000\\) depends on the hundreds digit \\((0)\\), not the tens digit.",
        "misconceptionId": "G4-STEP:d20-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: rounding to the nearest \\(1000\\) depends on the hundreds digit \\((0)\\), not the tens digit.",
        "misconceptionId": "G4-STEP:d20-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is not the first wrong step: the first mistake is already in Step 1, where rounding to the nearest \\(1000\\) depends on the hundreds digit \\((0)\\), not the tens digit.",
        "misconceptionId": "G4-STEP:d20-C"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 1: rounding to the nearest \\(1000\\) depends on the hundreds digit \\((0)\\), not the tens digit."
      }
    ],
    "backward": "Choosing the digit that decides rounding such as the tens digit for hundreds and the hundreds digit for thousands, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d20-A",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is not the first wrong step: the first mistake is already in Step 1, where rounding to the nearest \\(1000\\) depends on the hundreds digit \\((0)\\), not the tens digit.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d20-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: rounding to the nearest \\(1000\\) depends on the hundreds digit \\((0)\\), not the tens digit.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:d20-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is not the first wrong step: the first mistake is already in Step 1, where rounding to the nearest \\(1000\\) depends on the hundreds digit \\((0)\\), not the tens digit.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "The temperature is \\(−3\\) degrees Celsius at \\(6\\) p.m. and falls \\(2\\) degrees every hour. What will it be \\(4\\) hours later, in degrees Celsius?",
    "options": [
      {
        "text": "\\(−11\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\) hours at \\(2\\) degrees an hour is \\(8\\) degrees, so the temperature is \\(−3 − 8 = −11\\)."
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). That has the wrong sign; the temperature ends below zero.",
        "misconceptionId": "G4-NEGATIVE:d21-B"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). It adds the falls to the starting temperature; the temperature falls, so the falls are subtracted.",
        "misconceptionId": "G4-NEGATIVE:d21-C"
      },
      {
        "text": "\\(−13\\)",
        "correct": false,
        "feedback": "Chose \\(−13\\). That is \\(5\\) hours of falling; only \\(4\\) hours pass.",
        "misconceptionId": "G4-TIME:d21-D"
      }
    ],
    "backward": "Counting back in ones on a thermometer from below zero to find a lower temperature, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEGATIVE:d21-B",
        "description": "Chose \\(11\\)",
        "rootCause": "Negative Number Error (Temperature) — That has the wrong sign; the temperature ends below zero.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d21-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Negative Number Error (Temperature) — It adds the falls to the starting temperature; the temperature falls, so the falls are subtracted.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-TIME:d21-D",
        "description": "Chose \\(−13\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — That is \\(5\\) hours of falling; only \\(4\\) hours pass.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "The populations of towns are \\(6555\\), \\(8737\\), \\(4341\\), \\(4703\\), \\(3686\\). Round the second greatest to the nearest \\(100\\). What do you get?",
    "options": [
      {
        "text": "\\(4700\\)",
        "correct": false,
        "feedback": "Chose \\(4700\\). That rounds the next number down the ranking, not the one asked about.",
        "misconceptionId": "G4-WRONGQ:d22-A"
      },
      {
        "text": "\\(6500\\)",
        "correct": false,
        "feedback": "Chose \\(6500\\). It rounds the wrong way; look at the tens digit.",
        "misconceptionId": "G4-ROUND:d22-B"
      },
      {
        "text": "\\(6600\\)",
        "correct": true,
        "feedback": "Correct. The second greatest is \\(6555\\), which rounds to \\(6600\\)."
      },
      {
        "text": "\\(6555\\)",
        "correct": false,
        "feedback": "Chose \\(6555\\). That is the correct number from the list, but it has not been rounded.",
        "misconceptionId": "G4-ROUND:d22-D"
      }
    ],
    "backward": "Ordering five four-digit numbers from greatest to least before rounding the second one to the nearest hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d22-A",
        "description": "Chose \\(4700\\)",
        "rootCause": "Wrong Value Reported — That rounds the next number down the ranking, not the one asked about.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-ROUND:d22-B",
        "description": "Chose \\(6500\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds the wrong way; look at the tens digit.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d22-D",
        "description": "Chose \\(6555\\)",
        "rootCause": "Rounding or Significant Figures Error — That is the correct number from the list, but it has not been rounded.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "Which number is made of \\(8\\) ten thousands, \\(9\\) tens, \\(3\\) ones, \\(4\\) thousands?",
    "options": [
      {
        "text": "\\(8493\\)",
        "correct": false,
        "feedback": "Chose \\(8493\\). It leaves out the places with no part, so the digits move to the wrong places.",
        "misconceptionId": "G4-PLACEVALUE:d23-A"
      },
      {
        "text": "\\(84\\,093\\)",
        "correct": true,
        "feedback": "Correct. Put the parts in order, greatest first: \\(80\\,000 + 4000 + 90 + 3 = 84\\,093\\), with \\(0\\) in a place that has no part."
      },
      {
        "text": "\\(8934\\)",
        "correct": false,
        "feedback": "Chose \\(8934\\). The digits are written in the order the parts are given; each part goes in its own place, greatest place first.",
        "misconceptionId": "G4-DIGITORDER:d23-C"
      },
      {
        "text": "\\(84\\,090\\)",
        "correct": false,
        "feedback": "Chose \\(84\\,090\\). The smallest part is left out; every part must be added.",
        "misconceptionId": "G4-INCOMPLETE:d23-D"
      }
    ],
    "backward": "Writing a five-digit number from ten thousands and thousands and tens and ones with zero in the empty hundreds place, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d23-A",
        "description": "Chose \\(8493\\)",
        "rootCause": "Place Value Confused (Digit Value) — It leaves out the places with no part, so the digits move to the wrong places.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-DIGITORDER:d23-C",
        "description": "Chose \\(8934\\)",
        "rootCause": "Digits Arranged in the Wrong Order — The digits are written in the order the parts are given; each part goes in its own place, greatest place first.",
        "remediation": "For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d23-D",
        "description": "Chose \\(84\\,090\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The smallest part is left out; every part must be added.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "Which numeral stands for forty-six thousand thirty-three?",
    "options": [
      {
        "text": "\\(46\\,303\\)",
        "correct": false,
        "feedback": "Chose \\(46\\,303\\). The zero is in the wrong place: the hundreds place is the one with no part in the words.",
        "misconceptionId": "G4-PLACEVALUE:d24-A"
      },
      {
        "text": "\\(4\\,60\\,330\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,60\\,330\\). That has one digit too many: forty-six thousand thirty-three is a \\(5\\)-digit number.",
        "misconceptionId": "G4-PLACEVALUE:d24-B"
      },
      {
        "text": "\\(46\\,033\\)",
        "correct": true,
        "feedback": "Correct. Forty-six thousand thirty-three has no hundreds, so a \\(0\\) goes in the hundreds place: \\(46\\,033\\)."
      },
      {
        "text": "\\(4633\\)",
        "correct": false,
        "feedback": "Chose \\(4633\\). It leaves out the zero in the hundreds place; with no hundreds in the words, that place still needs a \\(0\\), which keeps the other digits in their places.",
        "misconceptionId": "G4-PLACEVALUE:d24-D"
      }
    ],
    "backward": "Writing a five-digit number from its words with zero for the missing hundreds place, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d24-A",
        "description": "Chose \\(46\\,303\\)",
        "rootCause": "Place Value Confused (Digit Value) — The zero is in the wrong place: the hundreds place is the one with no part in the words.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d24-B",
        "description": "Chose \\(4\\,60\\,330\\)",
        "rootCause": "Place Value Confused (Digit Value) — That has one digit too many: forty-six thousand thirty-three is a \\(5\\)-digit number.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d24-D",
        "description": "Chose \\(4633\\)",
        "rootCause": "Place Value Confused (Digit Value) — It leaves out the zero in the hundreds place; with no hundreds in the words, that place still needs a \\(0\\), which keeps the other digits in their places.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "A learner writes five thousand two hundred eight in digits. Step 1: The words give \\(5\\) thousand, \\(2\\) hundred and \\(8\\), so the \\(8\\) stands for \\(8\\) tens; Step 2: \\(5\\) thousand is \\(5000\\), \\(2\\) hundred is \\(200\\) and \\(8\\) tens is \\(80\\); Step 3: \\(5000 + 200 + 80 = 5280\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. The answer \\(5280\\) is wrong, but the sum \\(5000 + 200 + 80\\) is worked out correctly; the first mistake is already in Step 1, where the \\(8\\) stands for \\(8\\) ones, not \\(8\\) tens.",
        "misconceptionId": "G4-STEP:r1-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: the \\(8\\) stands for \\(8\\) ones, not \\(8\\) tens, so the number is \\(5208\\).",
        "misconceptionId": "G4-STEP:r1-B"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct in itself; it only carries on from Step 1. The first mistake is already in Step 1, where the \\(8\\) stands for \\(8\\) ones, not \\(8\\) tens.",
        "misconceptionId": "G4-STEP:r1-C"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 1: the \\(8\\) stands for \\(8\\) ones, not \\(8\\) tens."
      }
    ],
    "backward": "Matching a number in words to its digits where the last part is ones and not tens, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:r1-A",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — The answer \\(5280\\) is wrong, but the sum \\(5000 + 200 + 80\\) is worked out correctly; the first mistake is already in Step 1, where the \\(8\\) stands for \\(8\\) ones, not \\(8\\) tens.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r1-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: the \\(8\\) stands for \\(8\\) ones, not \\(8\\) tens, so the number is \\(5208\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r1-C",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct in itself; it only carries on from Step 1.",
        "remediation": "The first mistake is already in Step 1, where the \\(8\\) stands for \\(8\\) ones, not \\(8\\) tens."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "I am a five-digit number. The digit in the ones place is \\(5\\). The digit in the tens place is \\(7\\). The digit in the thousands place is \\(6\\). The digit in the hundreds place is \\(5\\) less than the digit in the ones place. The digit in the ten thousands place is \\(4\\) less than the digit in the tens place. What number am I?",
    "options": [
      {
        "text": "\\(57\\,603\\)",
        "correct": false,
        "feedback": "Chose \\(57\\,603\\). The digits are written in the order the clues are given, not from the ten thousands place down to the ones place.",
        "misconceptionId": "G4-CLUE:r2-A"
      },
      {
        "text": "\\(36\\,075\\)",
        "correct": true,
        "feedback": "Correct. Check each clue place by place: the digits are \\(3\\), \\(6\\), \\(0\\), \\(7\\), \\(5\\), so the number is \\(36\\,075\\)."
      },
      {
        "text": "\\(3675\\)",
        "correct": false,
        "feedback": "Chose \\(3675\\). It leaves out a zero, so it has the wrong number of digits; \\(5 − 5 = 0\\) is still a digit in the hundreds place.",
        "misconceptionId": "G4-PLACEVALUE:r2-C"
      },
      {
        "text": "\\(36\\,705\\)",
        "correct": false,
        "feedback": "Chose \\(36\\,705\\). Two neighbouring digits are the wrong way round, so some clues are not true.",
        "misconceptionId": "G4-CLUE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a number from clues about its digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CLUE:r2-A",
        "description": "Chose \\(57\\,603\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — The digits are written in the order the clues are given, not from the ten thousands place down to the ones place.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:r2-C",
        "description": "Chose \\(3675\\)",
        "rootCause": "Place Value Confused (Digit Value) — It leaves out a zero, so it has the wrong number of digits; \\(5 − 5 = 0\\) is still a digit in the hundreds place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-CLUE:r2-D",
        "description": "Chose \\(36\\,705\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — Two neighbouring digits are the wrong way round, so some clues are not true.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "A learner reads point P on the number line in the picture, which is labelled every \\(500\\). Step 1: There are \\(5\\) gaps between \\(0\\) and \\(500\\), so the marks are \\(500 ÷ 5 = 50\\) apart; Step 2: P is \\(7\\) marks from \\(0\\); Step 3: P shows \\(7 × 50 = 350\\). Which step contains the first error?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 112\" width=\"760\" height=\"112\" role=\"img\" aria-label=\"number line from 0 to 1500, labelled every 500, marks every 100, only the 500s are labelled; points: P at 700\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 0 to 1500, labelled every 500, marks every 100, only the 500s are labelled; points: P at 700</title>\n<line x1=\"26\" y1=\"62\" x2=\"734\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<polygon points=\"20,62 30,57 30,67\" fill=\"#1f2937\"/>\n<polygon points=\"740,62 730,57 730,67\" fill=\"#1f2937\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"50.00\" y1=\"53\" x2=\"50.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"100\" x1=\"94.00\" y1=\"57\" x2=\"94.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"200\" x1=\"138.00\" y1=\"57\" x2=\"138.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"300\" x1=\"182.00\" y1=\"57\" x2=\"182.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"400\" x1=\"226.00\" y1=\"57\" x2=\"226.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"500\" x1=\"270.00\" y1=\"53\" x2=\"270.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"600\" x1=\"314.00\" y1=\"57\" x2=\"314.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"700\" x1=\"358.00\" y1=\"57\" x2=\"358.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"800\" x1=\"402.00\" y1=\"57\" x2=\"402.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"900\" x1=\"446.00\" y1=\"57\" x2=\"446.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1000\" x1=\"490.00\" y1=\"53\" x2=\"490.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"1100\" x1=\"534.00\" y1=\"57\" x2=\"534.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1200\" x1=\"578.00\" y1=\"57\" x2=\"578.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1300\" x1=\"622.00\" y1=\"57\" x2=\"622.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1400\" x1=\"666.00\" y1=\"57\" x2=\"666.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1500\" x1=\"710.00\" y1=\"53\" x2=\"710.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"0\" x=\"50.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">0</text>\n<text class=\"tick-label\" data-value=\"500\" x=\"270.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">500</text>\n<text class=\"tick-label\" data-value=\"1000\" x=\"490.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">1000</text>\n<text class=\"tick-label\" data-value=\"1500\" x=\"710.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">1500</text>\n<circle class=\"pt\" data-letter=\"P\" cx=\"358.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"358.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. The answer \\(350\\) is wrong, but \\(7 × 50\\) is worked out correctly; the first mistake is already in Step 1, where \\(500 ÷ 5 = 100\\), so the marks are \\(100\\) apart.",
        "misconceptionId": "G4-STEP:r3-A"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 1: \\(500 ÷ 5 = 100\\), so the marks are \\(100\\) apart, not \\(50\\)."
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: \\(500 ÷ 5 = 100\\), so the marks are \\(100\\) apart, not \\(50\\).",
        "misconceptionId": "G4-STEP:r3-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct in itself (P is \\(7\\) marks from \\(0\\)); it only carries on from Step 1. The first mistake is already in Step 1, where \\(500 ÷ 5 = 100\\), so the marks are \\(100\\) apart.",
        "misconceptionId": "G4-STEP:r3-D"
      }
    ],
    "backward": "Finding how far apart marks are by dividing the labelled gap by the number of small spaces, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:r3-A",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — The answer \\(350\\) is wrong, but \\(7 × 50\\) is worked out correctly; the first mistake is already in Step 1, where \\(500 ÷ 5 = 100\\), so the marks are \\(100\\) apart.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r3-C",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: \\(500 ÷ 5 = 100\\), so the marks are \\(100\\) apart, not \\(50\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r3-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct in itself (P is \\(7\\) marks from \\(0\\)); it only carries on from Step 1.",
        "remediation": "The first mistake is already in Step 1, where \\(500 ÷ 5 = 100\\), so the marks are \\(100\\) apart."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "A learner puts the temperatures \\(3\\), \\(−5\\) and \\(−9\\) degrees Celsius in order from the coldest to the warmest; two of them are below zero. Step 1: Numbers with a minus sign are greater than \\(0\\), so the number \\(3\\) comes first; Step 2: Between \\(−5\\) and \\(−9\\), the one with the bigger digit is further left, so \\(−9\\) comes before \\(−5\\); Step 3: The order from the coldest is \\(3\\), \\(−9\\), \\(−5\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct in itself: \\(−9\\) is further left than \\(−5\\). The first mistake is already in Step 1, where numbers below zero are less than \\(0\\), so they come first.",
        "misconceptionId": "G4-STEP:r4-A"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. The order \\(3\\), \\(−9\\), \\(−5\\) is wrong, but it only follows from Step 1 and Step 2; the first mistake is already in Step 1, where numbers below zero are less than \\(0\\), so they come first.",
        "misconceptionId": "G4-STEP:r4-B"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: numbers below zero are less than \\(0\\), so they come first and the order from the coldest is \\(−9\\), \\(−5\\), \\(3\\).",
        "misconceptionId": "G4-STEP:r4-C"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 1: numbers below zero are less than \\(0\\), so they come first and the order from the coldest is \\(−9\\), \\(−5\\), \\(3\\)."
      }
    ],
    "backward": "Ordering warmer and colder temperatures by remembering that numbers below zero are less than numbers above zero, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:r4-A",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct in itself: \\(−9\\) is further left than \\(−5\\).",
        "remediation": "The first mistake is already in Step 1, where numbers below zero are less than \\(0\\), so they come first."
      },
      {
        "misconceptionId": "G4-STEP:r4-B",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — The order \\(3\\), \\(−9\\), \\(−5\\) is wrong, but it only follows from Step 1 and Step 2; the first mistake is already in Step 1, where numbers below zero are less than \\(0\\), so they come first.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r4-C",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: numbers below zero are less than \\(0\\), so they come first and the order from the coldest is \\(−9\\), \\(−5\\), \\(3\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "Box numbers on a shelf start \\(1200\\), \\(1500\\) and go on in the same steps. What is the first number in the pattern that is greater than \\(3320\\)?",
    "options": [
      {
        "text": "\\(3600\\)",
        "correct": true,
        "feedback": "Correct. The pattern goes \\(1200\\), \\(1500\\), \\(1800\\), … in steps of \\(300\\), and the first term above \\(3320\\) is \\(3600\\)."
      },
      {
        "text": "\\(3300\\)",
        "correct": false,
        "feedback": "Chose \\(3300\\). That is the last number before \\(3320\\); the question asks for the first number above it.",
        "misconceptionId": "G4-WRONGQ:r5-B"
      },
      {
        "text": "\\(3900\\)",
        "correct": false,
        "feedback": "Chose \\(3900\\). That is one step further than needed; the number before it is already above \\(3320\\).",
        "misconceptionId": "G4-STEPCOUNT:r5-C"
      },
      {
        "text": "\\(3620\\)",
        "correct": false,
        "feedback": "Chose \\(3620\\). It adds one step of \\(300\\) to the limit instead of counting on in the pattern; \\(3620\\) is not a term of the pattern.",
        "misconceptionId": "G4-STEPCOUNT:r5-D"
      }
    ],
    "backward": "Finding the step of a counting pattern in hundreds and carrying it on past a large number, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:r5-B",
        "description": "Chose \\(3300\\)",
        "rootCause": "Wrong Value Reported — That is the last number before \\(3320\\); the question asks for the first number above it.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r5-C",
        "description": "Chose \\(3900\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is one step further than needed; the number before it is already above \\(3320\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r5-D",
        "description": "Chose \\(3620\\)",
        "rootCause": "Counting Pattern Step Misapplied — It adds one step of \\(300\\) to the limit instead of counting on in the pattern; \\(3620\\) is not a term of the pattern.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Two village fairs had \\(6482\\) and \\(1936\\) visitors. Round each number to the nearest \\(100\\). How many more visitors came to the busier fair, using the rounded numbers?",
    "options": [
      {
        "text": "\\(4546\\)",
        "correct": false,
        "feedback": "Chose \\(4546\\). That subtracts the numbers as they are; the question asks for the difference after rounding.",
        "misconceptionId": "G4-WRONGQ:r6-A"
      },
      {
        "text": "\\(8400\\)",
        "correct": false,
        "feedback": "Chose \\(8400\\). It adds the two rounded numbers; \"how many more\" needs a subtraction.",
        "misconceptionId": "G4-ROUND:r6-B"
      },
      {
        "text": "\\(4582\\)",
        "correct": false,
        "feedback": "Chose \\(4582\\). Only one number is rounded (\\(6482\\) is left as it is); both must be rounded to the nearest \\(100\\) first.",
        "misconceptionId": "G4-ROUND:r6-C"
      },
      {
        "text": "\\(4600\\)",
        "correct": true,
        "feedback": "Correct. Rounded to the nearest \\(100\\), the greater is \\(6500\\) and the other is \\(1900\\); the difference is \\(4600\\)."
      }
    ],
    "backward": "Rounding two four-digit numbers to the nearest hundred and subtracting the rounded values to compare, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:r6-A",
        "description": "Chose \\(4546\\)",
        "rootCause": "Wrong Value Reported — That subtracts the numbers as they are; the question asks for the difference after rounding.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-ROUND:r6-B",
        "description": "Chose \\(8400\\)",
        "rootCause": "Rounding or Significant Figures Error — It adds the two rounded numbers; \"how many more\" needs a subtraction.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:r6-C",
        "description": "Chose \\(4582\\)",
        "rootCause": "Rounding or Significant Figures Error — Only one number is rounded (\\(6482\\) is left as it is); both must be rounded to the nearest \\(100\\) first.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "A learner makes the largest four-digit number from the digits \\(7\\), \\(8\\), \\(5\\) and \\(2\\), then rounds it to the nearest \\(100\\). Step 1: Put the digits in order, largest first: \\(8752\\); Step 2: The tens digit of \\(8752\\) is \\(5\\), so round up; Step 3: The number rounded to the nearest \\(100\\) is \\(8800\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is right: it puts the digits in order with the largest first. Every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G4-STEP:r7-A"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is right: it uses the tens digit of that number to decide the rounding. Every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G4-STEP:r7-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is right: it rounds to the nearest \\(100\\) correctly. Every step follows from the one before, so there is no mistake.",
        "misconceptionId": "G4-STEP:r7-C"
      },
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is right: Step 1 puts the digits in order with the largest first; Step 2 uses the tens digit of that number to decide the rounding; Step 3 rounds to the nearest \\(100\\) correctly. There is no mistake."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a rounding puzzle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:r7-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is right: it puts the digits in order with the largest first.",
        "remediation": "Every step follows from the one before, so there is no mistake."
      },
      {
        "misconceptionId": "G4-STEP:r7-B",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is right: it uses the tens digit of that number to decide the rounding.",
        "remediation": "Every step follows from the one before, so there is no mistake."
      },
      {
        "misconceptionId": "G4-STEP:r7-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is right: it rounds to the nearest \\(100\\) correctly.",
        "remediation": "Every step follows from the one before, so there is no mistake."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "A learner writes \\(7802\\) in expanded form. Step 1: The digits are \\(8\\) thousands, \\(7\\) hundreds, \\(0\\) tens, \\(2\\) ones; Step 2: The parts are \\(8000\\), \\(700\\), \\(2\\); Step 3: So the expanded form is \\(8000 + 700 + 2\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 1: the digit \\(7\\) is in the thousands place and the digit \\(8\\) is in the hundreds place, not the other way round."
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: the digit \\(7\\) is in the thousands place and the digit \\(8\\) is in the hundreds place, not the other way round.",
        "misconceptionId": "G4-STEP:r8-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is not the first wrong step: the first mistake is already in Step 1, where the digit \\(7\\) is in the thousands place and the digit \\(8\\) is in the hundreds place, not the other way round.",
        "misconceptionId": "G4-STEP:r8-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is not the first wrong step: the first mistake is already in Step 1, where the digit \\(7\\) is in the thousands place and the digit \\(8\\) is in the hundreds place, not the other way round.",
        "misconceptionId": "G4-STEP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a split-up number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:r8-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: the digit \\(7\\) is in the thousands place and the digit \\(8\\) is in the hundreds place, not the other way round.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r8-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is not the first wrong step: the first mistake is already in Step 1, where the digit \\(7\\) is in the thousands place and the digit \\(8\\) is in the hundreds place, not the other way round.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r8-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is not the first wrong step: the first mistake is already in Step 1, where the digit \\(7\\) is in the thousands place and the digit \\(8\\) is in the hundreds place, not the other way round.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "The numbers of books in five libraries are \\(5936\\), \\(8741\\), \\(3095\\), \\(8257\\) and \\(6718\\). Round the second greatest to the nearest \\(100\\). What do you get?",
    "options": [
      {
        "text": "\\(8300\\)",
        "correct": true,
        "feedback": "Correct. The second greatest is \\(8257\\), which rounds to \\(8300\\)."
      },
      {
        "text": "\\(8260\\)",
        "correct": false,
        "feedback": "Chose \\(8260\\). It rounds to the nearest \\(10\\); the question asks for the nearest \\(100\\), so the tens digit decides and the tens and ones become zeros.",
        "misconceptionId": "G4-WRONGQ:r9-B"
      },
      {
        "text": "\\(8000\\)",
        "correct": false,
        "feedback": "Chose \\(8000\\). It rounds to the nearest \\(1000\\); the question asks for the nearest \\(100\\), so look at the tens digit.",
        "misconceptionId": "G4-WRONGQ:r9-C"
      },
      {
        "text": "\\(8200\\)",
        "correct": false,
        "feedback": "Chose \\(8200\\). It rounds the wrong way; the tens digit is \\(5\\), so the number rounds up to \\(8300\\).",
        "misconceptionId": "G4-ROUND:r9-D"
      }
    ],
    "backward": "Ordering five four-digit numbers from greatest to least before rounding the second one to the nearest hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:r9-B",
        "description": "Chose \\(8260\\)",
        "rootCause": "Wrong Value Reported — It rounds to the nearest \\(10\\); the question asks for the nearest \\(100\\), so the tens digit decides and the tens and ones become zeros.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-WRONGQ:r9-C",
        "description": "Chose \\(8000\\)",
        "rootCause": "Wrong Value Reported — It rounds to the nearest \\(1000\\); the question asks for the nearest \\(100\\), so look at the tens digit.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-ROUND:r9-D",
        "description": "Chose \\(8200\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds the wrong way; the tens digit is \\(5\\), so the number rounds up to \\(8300\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "A learner rounds \\(4256\\) to the nearest \\(100\\). Step 1: Look at the tens digit: it is \\(5\\); Step 2: \\(5\\) is not more than \\(5\\), so the number rounds down; Step 3: Rounding down to the nearest \\(100\\) gives \\(4200\\). Which step is the first one that is wrong, if any?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct: the tens digit of \\(4256\\) is \\(5\\). The first mistake comes later, in Step 2, where a tens digit of \\(5\\) means the number rounds up.",
        "misconceptionId": "G4-STEP:r10-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 2 is wrong: a tens digit of \\(5\\) or more rounds up, so \\(4256\\) rounds to \\(4300\\).",
        "misconceptionId": "G4-STEP:r10-B"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. The first wrong step is Step 2: a tens digit of \\(5\\) rounds up, so \\(4256\\) rounds to \\(4300\\)."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 follows correctly from Step 2, so it is not where the mistake is; the mistake is in Step 2, where a tens digit of \\(5\\) means the number rounds up.",
        "misconceptionId": "G4-STEP:r10-D"
      }
    ],
    "backward": "Knowing that a digit of exactly five in the tens place makes a number round up to the next hundred, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:r10-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: the tens digit of \\(4256\\) is \\(5\\).",
        "remediation": "The first mistake comes later, in Step 2, where a tens digit of \\(5\\) means the number rounds up."
      },
      {
        "misconceptionId": "G4-STEP:r10-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 2 is wrong: a tens digit of \\(5\\) or more rounds up, so \\(4256\\) rounds to \\(4300\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-STEP:r10-D",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 follows correctly from Step 2, so it is not where the mistake is; the mistake is in Step 2, where a tens digit of \\(5\\) means the number rounds up.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "Temperatures at a hill station in degrees Celsius: day \\(0\\): \\(5\\); day \\(1\\): \\(1\\); day \\(2\\): \\(4\\); day \\(3\\): \\(−6\\). What is the greatest rise between two neighbouring days?",
    "options": [
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). That is the gap between the highest and lowest readings; the question is about neighbouring days.",
        "misconceptionId": "G4-NEGATIVE:r11-A"
      },
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. The changes are \\(−4\\), \\(3\\), \\(−10\\); the greatest rise is \\(3\\)."
      },
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\). That is the first change only; every pair of neighbouring days must be checked.",
        "misconceptionId": "G4-PAIRS:r11-C"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). That is the biggest change, but it is a fall; a rise is a change upwards.",
        "misconceptionId": "G4-OTHER:r11-D"
      }
    ],
    "backward": "Finding the change in temperature between neighbouring days when the reading drops below zero, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEGATIVE:r11-A",
        "description": "Chose \\(11\\)",
        "rootCause": "Negative Number Error (Temperature) — That is the gap between the highest and lowest readings; the question is about neighbouring days.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-PAIRS:r11-C",
        "description": "Chose \\(−4\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — That is the first change only; every pair of neighbouring days must be checked.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G4-OTHER:r11-D",
        "description": "Chose \\(10\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That is the biggest change, but it is a fall; a rise is a change upwards.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "Find the greatest value among the digit \\(4\\) in \\(5430\\), the digit \\(6\\) in \\(3862\\) and the digit \\(3\\) in \\(3195\\).",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). That is the digit itself, not its value; the value depends on the place the digit is in.",
        "misconceptionId": "G4-OTHER:r12-A"
      },
      {
        "text": "\\(30\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(30\\,000\\). That is ten times too large; the \\(3\\) in \\(3195\\) is in the thousands place, so the value has only three zeros.",
        "misconceptionId": "G4-PLACEVALUE:r12-B"
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). That is the value of the digit that is largest by itself, but the greatest value depends on the place the digit is in, not on the digit alone.",
        "misconceptionId": "G4-PLACEVALUE:r12-C"
      },
      {
        "text": "\\(3000\\)",
        "correct": true,
        "feedback": "Correct. The values are \\(400\\), \\(60\\), \\(3000\\); the greatest is \\(3000\\)."
      }
    ],
    "backward": "Comparing what a digit is worth in thousands and hundreds and tens places across different four-digit numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r12-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — That is the digit itself, not its value; the value depends on the place the digit is in.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:r12-B",
        "description": "Chose \\(30\\,000\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is ten times too large; the \\(3\\) in \\(3195\\) is in the thousands place, so the value has only three zeros.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:r12-C",
        "description": "Chose \\(60\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is the value of the digit that is largest by itself, but the greatest value depends on the place the digit is in, not on the digit alone.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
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
  title: "Numbers and Place Value — Synthesis",
  subtitle: "Grade 4 · Level 3 · Synthesis",
  description: "Reading, writing and place value, partitioning and building numbers, comparing, ordering and rounding, the number line and counting in steps, and negative numbers and temperature — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> In this diagnostic most questions join two or three ideas: you find a value and then use it, round and then compare, or follow a number across zero. Before you start, decide what the question is really asking, then plan the order of your steps. There is no time limit: the thinking is the point.</p><p>A few questions show a learner's working: find the first step that is wrong. A wrong step may use the wrong method even when its arithmetic is right. You will meet all six topics, mixed together.</p>",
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
