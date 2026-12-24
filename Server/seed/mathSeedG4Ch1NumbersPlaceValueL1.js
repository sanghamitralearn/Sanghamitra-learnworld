// Numbers and Place Value — Grade 4, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch01-level-1.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch1NumbersPlaceValueL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-1-numbers-place-value";
const CHAPTER_NAME = "Numbers and Place Value";
const LEVEL = 1;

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
    "question": "In the number \\(2947\\), which digit is in the tens place?",
    "options": [
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). \\(9\\) is the digit in the hundreds place, one place to the left of the tens place.",
        "misconceptionId": "G4-PLACEVALUE:w1-A"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). \\(7\\) is the digit in the ones place, one place to the right of the tens place.",
        "misconceptionId": "G4-PLACEVALUE:w1-B"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. Counting from the ones place, the tens place holds the digit \\(4\\)."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). \\(2\\) is the first digit on the left, which is in the thousands place; the question is about the tens place.",
        "misconceptionId": "G4-PLACEVALUE:w1-D"
      }
    ],
    "retryHint": "Name the places from the right: ones, tens, hundreds, thousands; then read the digit that stands in the place asked for.",
    "backward": "Reading the tens digit of a four-digit number by counting places leftwards from the ones place, from earlier years.",
    "forward": "In a later chapter place value is used to add and subtract larger numbers.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:w1-A",
        "description": "Chose \\(9\\)",
        "rootCause": "Place Value Confused (Digit Value) — \\(9\\) is the digit in the hundreds place, one place to the left of the tens place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w1-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Place Value Confused (Digit Value) — \\(7\\) is the digit in the ones place, one place to the right of the tens place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w1-D",
        "description": "Chose \\(2\\)",
        "rootCause": "Place Value Confused (Digit Value) — \\(2\\) is the first digit on the left, which is in the thousands place; the question is about the tens place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "The number line is labelled in hundreds. What number does P show?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 112\" width=\"760\" height=\"112\" role=\"img\" aria-label=\"number line from 0 to 1000, labelled every 100, marks every 10, only the hundreds are labelled; points: P at 720\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 0 to 1000, labelled every 100, marks every 10, only the hundreds are labelled; points: P at 720</title>\n<line x1=\"26\" y1=\"62\" x2=\"734\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<polygon points=\"20,62 30,57 30,67\" fill=\"#1f2937\"/>\n<polygon points=\"740,62 730,57 730,67\" fill=\"#1f2937\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"50.00\" y1=\"53\" x2=\"50.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"10\" x1=\"56.60\" y1=\"57\" x2=\"56.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"20\" x1=\"63.20\" y1=\"57\" x2=\"63.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"30\" x1=\"69.80\" y1=\"57\" x2=\"69.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"40\" x1=\"76.40\" y1=\"57\" x2=\"76.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"50\" x1=\"83.00\" y1=\"57\" x2=\"83.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"60\" x1=\"89.60\" y1=\"57\" x2=\"89.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"70\" x1=\"96.20\" y1=\"57\" x2=\"96.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"80\" x1=\"102.80\" y1=\"57\" x2=\"102.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"90\" x1=\"109.40\" y1=\"57\" x2=\"109.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"100\" x1=\"116.00\" y1=\"53\" x2=\"116.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"110\" x1=\"122.60\" y1=\"57\" x2=\"122.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"120\" x1=\"129.20\" y1=\"57\" x2=\"129.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"130\" x1=\"135.80\" y1=\"57\" x2=\"135.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"140\" x1=\"142.40\" y1=\"57\" x2=\"142.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"150\" x1=\"149.00\" y1=\"57\" x2=\"149.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"160\" x1=\"155.60\" y1=\"57\" x2=\"155.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"170\" x1=\"162.20\" y1=\"57\" x2=\"162.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"180\" x1=\"168.80\" y1=\"57\" x2=\"168.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"190\" x1=\"175.40\" y1=\"57\" x2=\"175.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"200\" x1=\"182.00\" y1=\"53\" x2=\"182.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"210\" x1=\"188.60\" y1=\"57\" x2=\"188.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"220\" x1=\"195.20\" y1=\"57\" x2=\"195.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"230\" x1=\"201.80\" y1=\"57\" x2=\"201.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"240\" x1=\"208.40\" y1=\"57\" x2=\"208.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"250\" x1=\"215.00\" y1=\"57\" x2=\"215.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"260\" x1=\"221.60\" y1=\"57\" x2=\"221.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"270\" x1=\"228.20\" y1=\"57\" x2=\"228.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"280\" x1=\"234.80\" y1=\"57\" x2=\"234.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"290\" x1=\"241.40\" y1=\"57\" x2=\"241.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"300\" x1=\"248.00\" y1=\"53\" x2=\"248.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"310\" x1=\"254.60\" y1=\"57\" x2=\"254.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"320\" x1=\"261.20\" y1=\"57\" x2=\"261.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"330\" x1=\"267.80\" y1=\"57\" x2=\"267.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"340\" x1=\"274.40\" y1=\"57\" x2=\"274.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"350\" x1=\"281.00\" y1=\"57\" x2=\"281.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"360\" x1=\"287.60\" y1=\"57\" x2=\"287.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"370\" x1=\"294.20\" y1=\"57\" x2=\"294.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"380\" x1=\"300.80\" y1=\"57\" x2=\"300.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"390\" x1=\"307.40\" y1=\"57\" x2=\"307.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"400\" x1=\"314.00\" y1=\"53\" x2=\"314.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"410\" x1=\"320.60\" y1=\"57\" x2=\"320.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"420\" x1=\"327.20\" y1=\"57\" x2=\"327.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"430\" x1=\"333.80\" y1=\"57\" x2=\"333.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"440\" x1=\"340.40\" y1=\"57\" x2=\"340.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"450\" x1=\"347.00\" y1=\"57\" x2=\"347.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"460\" x1=\"353.60\" y1=\"57\" x2=\"353.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"470\" x1=\"360.20\" y1=\"57\" x2=\"360.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"480\" x1=\"366.80\" y1=\"57\" x2=\"366.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"490\" x1=\"373.40\" y1=\"57\" x2=\"373.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"500\" x1=\"380.00\" y1=\"53\" x2=\"380.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"510\" x1=\"386.60\" y1=\"57\" x2=\"386.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"520\" x1=\"393.20\" y1=\"57\" x2=\"393.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"530\" x1=\"399.80\" y1=\"57\" x2=\"399.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"540\" x1=\"406.40\" y1=\"57\" x2=\"406.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"550\" x1=\"413.00\" y1=\"57\" x2=\"413.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"560\" x1=\"419.60\" y1=\"57\" x2=\"419.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"570\" x1=\"426.20\" y1=\"57\" x2=\"426.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"580\" x1=\"432.80\" y1=\"57\" x2=\"432.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"590\" x1=\"439.40\" y1=\"57\" x2=\"439.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"600\" x1=\"446.00\" y1=\"53\" x2=\"446.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"610\" x1=\"452.60\" y1=\"57\" x2=\"452.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"620\" x1=\"459.20\" y1=\"57\" x2=\"459.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"630\" x1=\"465.80\" y1=\"57\" x2=\"465.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"640\" x1=\"472.40\" y1=\"57\" x2=\"472.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"650\" x1=\"479.00\" y1=\"57\" x2=\"479.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"660\" x1=\"485.60\" y1=\"57\" x2=\"485.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"670\" x1=\"492.20\" y1=\"57\" x2=\"492.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"680\" x1=\"498.80\" y1=\"57\" x2=\"498.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"690\" x1=\"505.40\" y1=\"57\" x2=\"505.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"700\" x1=\"512.00\" y1=\"53\" x2=\"512.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"710\" x1=\"518.60\" y1=\"57\" x2=\"518.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"720\" x1=\"525.20\" y1=\"57\" x2=\"525.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"730\" x1=\"531.80\" y1=\"57\" x2=\"531.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"740\" x1=\"538.40\" y1=\"57\" x2=\"538.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"750\" x1=\"545.00\" y1=\"57\" x2=\"545.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"760\" x1=\"551.60\" y1=\"57\" x2=\"551.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"770\" x1=\"558.20\" y1=\"57\" x2=\"558.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"780\" x1=\"564.80\" y1=\"57\" x2=\"564.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"790\" x1=\"571.40\" y1=\"57\" x2=\"571.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"800\" x1=\"578.00\" y1=\"53\" x2=\"578.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"810\" x1=\"584.60\" y1=\"57\" x2=\"584.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"820\" x1=\"591.20\" y1=\"57\" x2=\"591.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"830\" x1=\"597.80\" y1=\"57\" x2=\"597.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"840\" x1=\"604.40\" y1=\"57\" x2=\"604.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"850\" x1=\"611.00\" y1=\"57\" x2=\"611.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"860\" x1=\"617.60\" y1=\"57\" x2=\"617.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"870\" x1=\"624.20\" y1=\"57\" x2=\"624.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"880\" x1=\"630.80\" y1=\"57\" x2=\"630.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"890\" x1=\"637.40\" y1=\"57\" x2=\"637.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"900\" x1=\"644.00\" y1=\"53\" x2=\"644.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"910\" x1=\"650.60\" y1=\"57\" x2=\"650.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"920\" x1=\"657.20\" y1=\"57\" x2=\"657.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"930\" x1=\"663.80\" y1=\"57\" x2=\"663.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"940\" x1=\"670.40\" y1=\"57\" x2=\"670.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"950\" x1=\"677.00\" y1=\"57\" x2=\"677.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"960\" x1=\"683.60\" y1=\"57\" x2=\"683.60\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"970\" x1=\"690.20\" y1=\"57\" x2=\"690.20\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"980\" x1=\"696.80\" y1=\"57\" x2=\"696.80\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"990\" x1=\"703.40\" y1=\"57\" x2=\"703.40\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1000\" x1=\"710.00\" y1=\"53\" x2=\"710.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"0\" x=\"50.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">0</text>\n<text class=\"tick-label\" data-value=\"100\" x=\"116.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">100</text>\n<text class=\"tick-label\" data-value=\"200\" x=\"182.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">200</text>\n<text class=\"tick-label\" data-value=\"300\" x=\"248.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">300</text>\n<text class=\"tick-label\" data-value=\"400\" x=\"314.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">400</text>\n<text class=\"tick-label\" data-value=\"500\" x=\"380.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">500</text>\n<text class=\"tick-label\" data-value=\"600\" x=\"446.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">600</text>\n<text class=\"tick-label\" data-value=\"700\" x=\"512.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">700</text>\n<text class=\"tick-label\" data-value=\"800\" x=\"578.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">800</text>\n<text class=\"tick-label\" data-value=\"900\" x=\"644.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">900</text>\n<text class=\"tick-label\" data-value=\"1000\" x=\"710.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">1000</text>\n<circle class=\"pt\" data-letter=\"P\" cx=\"525.20\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"525.20\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(700\\)",
        "correct": false,
        "feedback": "Chose \\(700\\). That is the nearest labelled number; P is on an unlabelled mark.",
        "misconceptionId": "G4-NUMLINE:w2-A"
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). That is the number of marks counted from \\(0\\), not the value; each mark is worth \\(10\\).",
        "misconceptionId": "G4-WRONGQ:w2-B"
      },
      {
        "text": "\\(710\\)",
        "correct": false,
        "feedback": "Chose \\(710\\). That is the mark before P; P is one mark after it.",
        "misconceptionId": "G4-NUMLINE:w2-C"
      },
      {
        "text": "\\(720\\)",
        "correct": true,
        "feedback": "Correct. The marks are \\(10\\) apart, and P is \\(72\\) marks from \\(0\\), so P shows \\(720\\)."
      }
    ],
    "retryHint": "Find how far apart the marks are, then count the marks from the nearest labelled number.",
    "backward": "Reading an unlabelled mark on a number line by counting tens from zero between labelled hundreds, from earlier years.",
    "forward": "In a later chapter counting in steps continues across zero in number sequences.",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:w2-A",
        "description": "Chose \\(700\\)",
        "rootCause": "Number Line Reading Error — That is the nearest labelled number; P is on an unlabelled mark.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-WRONGQ:w2-B",
        "description": "Chose \\(72\\)",
        "rootCause": "Wrong Value Reported — That is the number of marks counted from \\(0\\), not the value; each mark is worth \\(10\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-NUMLINE:w2-C",
        "description": "Chose \\(710\\)",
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
    "question": "\\(6806\\) is split into parts by place. Which sum shows it?",
    "options": [
      {
        "text": "\\(600 + 80 + 6\\)",
        "correct": false,
        "feedback": "Chose \\(600 + 80 + 6\\). It skips the zero place, so the parts after it shift down a place; \\(6806\\) has a zero in the tens place.",
        "misconceptionId": "G4-PLACEVALUE:w3-A"
      },
      {
        "text": "\\(60\\,000 + 8000 + 60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\,000 + 8000 + 60\\). Every part is one place too high; this is the expanded form of \\(68\\,060\\).",
        "misconceptionId": "G4-PLACEVALUE:w3-B"
      },
      {
        "text": "\\(6 + 8 + 6\\)",
        "correct": false,
        "feedback": "Chose \\(6 + 8 + 6\\). Those are the digits, not their values; each digit is multiplied by its place value.",
        "misconceptionId": "G4-PLACEVALUE:w3-C"
      },
      {
        "text": "\\(6000 + 800 + 6\\)",
        "correct": true,
        "feedback": "Correct. \\(6806 = 6000 + 800 + 6\\); a zero place gives no part."
      }
    ],
    "retryHint": "Say the value of each digit: hundreds, tens and ones, then join them with plus signs.",
    "backward": "Splitting a four-digit number into thousands and hundreds and tens and ones when one place holds zero, from earlier years.",
    "forward": "In a later chapter place value is used to add and subtract larger numbers.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:w3-A",
        "description": "Chose \\(600 + 80 + 6\\)",
        "rootCause": "Place Value Confused (Digit Value) — It skips the zero place, so the parts after it shift down a place; \\(6806\\) has a zero in the tens place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w3-B",
        "description": "Chose \\(60\\,000 + 8000 + 60\\)",
        "rootCause": "Place Value Confused (Digit Value) — Every part is one place too high; this is the expanded form of \\(68\\,060\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w3-C",
        "description": "Chose \\(6 + 8 + 6\\)",
        "rootCause": "Place Value Confused (Digit Value) — Those are the digits, not their values; each digit is multiplied by its place value.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "A gardener checks the air with the thermometer in the picture. What temperature does it show, in degrees Celsius?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 190 330\" width=\"190\" height=\"330\" role=\"img\" aria-label=\"thermometer from -5 to 30 degrees Celsius, marks every 5; the level is at 30\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>thermometer from -5 to 30 degrees Celsius, marks every 5; the level is at 30</title>\n<rect class=\"tube\" x=\"59.0\" y=\"14\" width=\"22\" height=\"270\" rx=\"11\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<circle class=\"bulb\" cx=\"70\" cy=\"296\" r=\"16\" fill=\"#dc2626\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<rect class=\"fluid\" data-level=\"30\" x=\"65\" y=\"24.00\" width=\"10\" height=\"272.00\" fill=\"#dc2626\"/>\n<line class=\"tick\" data-value=\"-5\" x1=\"81.0\" y1=\"274.00\" x2=\"88.0\" y2=\"274.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"81.0\" y1=\"238.29\" x2=\"93.0\" y2=\"238.29\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"0\" x=\"97.0\" y=\"243.29\" font-size=\"15\" fill=\"#1f2937\">0</text>\n<line class=\"tick\" data-value=\"5\" x1=\"81.0\" y1=\"202.57\" x2=\"88.0\" y2=\"202.57\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"10\" x1=\"81.0\" y1=\"166.86\" x2=\"93.0\" y2=\"166.86\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"10\" x=\"97.0\" y=\"171.86\" font-size=\"15\" fill=\"#1f2937\">10</text>\n<line class=\"tick\" data-value=\"15\" x1=\"81.0\" y1=\"131.14\" x2=\"88.0\" y2=\"131.14\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"20\" x1=\"81.0\" y1=\"95.43\" x2=\"93.0\" y2=\"95.43\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"20\" x=\"97.0\" y=\"100.43\" font-size=\"15\" fill=\"#1f2937\">20</text>\n<line class=\"tick\" data-value=\"25\" x1=\"81.0\" y1=\"59.71\" x2=\"88.0\" y2=\"59.71\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"30\" x1=\"81.0\" y1=\"24.00\" x2=\"93.0\" y2=\"24.00\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"30\" x=\"97.0\" y=\"29.00\" font-size=\"15\" fill=\"#1f2937\">30</text>\n<text class=\"unit\" x=\"182\" y=\"18\" text-anchor=\"end\" font-size=\"15\" fill=\"#1f2937\">°C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(−30\\)",
        "correct": false,
        "feedback": "Chose \\(−30\\). That has the wrong sign; the level is above zero.",
        "misconceptionId": "G4-NEGATIVE:w4-A"
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). That is one mark away from the level; the marks are \\(5\\) apart.",
        "misconceptionId": "G4-NUMLINE:w4-B"
      },
      {
        "text": "\\(30\\)",
        "correct": true,
        "feedback": "Correct. The marks are \\(5\\) apart and the level is \\(6\\) marks above zero, so the temperature is \\(30\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That counts the marks as if each were \\(1\\) degree; the marks are \\(5\\) degrees apart.",
        "misconceptionId": "G4-NEGATIVE:w4-D"
      }
    ],
    "retryHint": "Check whether the level is above or below zero, then count the marks from zero.",
    "backward": "Counting in fives along a thermometer scale from zero up to the level shown, from earlier years.",
    "forward": "In a later chapter temperatures are drawn on graphs.",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEGATIVE:w4-A",
        "description": "Chose \\(−30\\)",
        "rootCause": "Negative Number Error (Temperature) — That has the wrong sign; the level is above zero.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NUMLINE:w4-B",
        "description": "Chose \\(35\\)",
        "rootCause": "Number Line Reading Error — That is one mark away from the level; the marks are \\(5\\) apart.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NEGATIVE:w4-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Negative Number Error (Temperature) — That counts the marks as if each were \\(1\\) degree; the marks are \\(5\\) degrees apart.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Give \\(5366\\) to the nearest \\(10\\).",
    "options": [
      {
        "text": "\\(5300\\)",
        "correct": false,
        "feedback": "Chose \\(5300\\). That cuts the number back to the hundreds and drops the tens and ones; rounding to the nearest \\(10\\) keeps the tens digit.",
        "misconceptionId": "G4-ROUND:w5-A"
      },
      {
        "text": "\\(5400\\)",
        "correct": false,
        "feedback": "Chose \\(5400\\). That is \\(5366\\) rounded to the nearest \\(100\\); the question asks for the nearest \\(10\\).",
        "misconceptionId": "G4-WRONGQ:w5-B"
      },
      {
        "text": "\\(5360\\)",
        "correct": false,
        "feedback": "Chose \\(5360\\). It rounds the wrong way: the ones digit is \\(6\\), so the number rounds up.",
        "misconceptionId": "G4-ROUND:w5-C"
      },
      {
        "text": "\\(5370\\)",
        "correct": true,
        "feedback": "Correct. The ones digit is \\(6\\), so \\(5366\\) rounds up to \\(5370\\)."
      }
    ],
    "retryHint": "Look at the ones digit: \\(5\\) or more rounds up, less than \\(5\\) rounds down.",
    "backward": "Rounding a four-digit number to the nearest \\(10\\) by looking at the ones digit, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:w5-A",
        "description": "Chose \\(5300\\)",
        "rootCause": "Rounding or Significant Figures Error — That cuts the number back to the hundreds and drops the tens and ones; rounding to the nearest \\(10\\) keeps the tens digit.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-WRONGQ:w5-B",
        "description": "Chose \\(5400\\)",
        "rootCause": "Wrong Value Reported — That is \\(5366\\) rounded to the nearest \\(100\\); the question asks for the nearest \\(10\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-ROUND:w5-C",
        "description": "Chose \\(5360\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds the wrong way: the ones digit is \\(6\\), so the number rounds up.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "Which number has a \\(2\\) that is worth \\(2000\\)?",
    "options": [
      {
        "text": "\\(2437\\)",
        "correct": true,
        "feedback": "Correct. In \\(2437\\) the digit \\(2\\) is in the thousands place, so its value is \\(2000\\)."
      },
      {
        "text": "\\(8525\\)",
        "correct": false,
        "feedback": "Chose \\(8525\\). The digit \\(2\\) is in it, but not in the place that gives \\(2000\\).",
        "misconceptionId": "G4-PLACEVALUE:w6-B"
      },
      {
        "text": "\\(1278\\)",
        "correct": false,
        "feedback": "Chose \\(1278\\). Here the digit \\(2\\) is one place to the right, so its value is \\(200\\).",
        "misconceptionId": "G4-PLACEVALUE:w6-C"
      },
      {
        "text": "\\(7692\\)",
        "correct": false,
        "feedback": "Chose \\(7692\\). Here the digit \\(2\\) is in the ones place, so its value is \\(2\\).",
        "misconceptionId": "G4-PLACEVALUE:w6-D"
      }
    ],
    "retryHint": "Find where the digit stands in each number and work out its value.",
    "backward": "Finding which number has a digit worth thousands by reading the thousands place of a four-digit number, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:w6-B",
        "description": "Chose \\(8525\\)",
        "rootCause": "Place Value Confused (Digit Value) — The digit \\(2\\) is in it, but not in the place that gives \\(2000\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w6-C",
        "description": "Chose \\(1278\\)",
        "rootCause": "Place Value Confused (Digit Value) — Here the digit \\(2\\) is one place to the right, so its value is \\(200\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w6-D",
        "description": "Chose \\(7692\\)",
        "rootCause": "Place Value Confused (Digit Value) — Here the digit \\(2\\) is in the ones place, so its value is \\(2\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "Starting at \\(2834\\), add \\(100\\) a total of \\(3\\) times. What number do you reach?",
    "options": [
      {
        "text": "\\(3034\\)",
        "correct": false,
        "feedback": "Chose \\(3034\\). That is only \\(2\\) steps; \\(3\\) steps are needed.",
        "misconceptionId": "G4-STEPCOUNT:w7-A"
      },
      {
        "text": "\\(2134\\)",
        "correct": false,
        "feedback": "Chose \\(2134\\). It forgets to carry when a place reaches \\(10\\), so a digit is wrong.",
        "misconceptionId": "G4-CARRY:w7-B"
      },
      {
        "text": "\\(2864\\)",
        "correct": false,
        "feedback": "Chose \\(2864\\). It uses steps of \\(10\\), one place to the right of \\(100\\).",
        "misconceptionId": "G4-PLACEVALUE:w7-C"
      },
      {
        "text": "\\(3134\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\) steps of \\(100\\) is \\(300\\); \\(2834 + 300 = 3134\\)."
      }
    ],
    "retryHint": "Add one step at a time, or multiply the step by the number of steps and add.",
    "backward": "Adding \\(100\\) again and again to a four-digit number by counting on in hundreds, from earlier years.",
    "forward": "In a later chapter counting in steps continues across zero in number sequences.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:w7-A",
        "description": "Chose \\(3034\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is only \\(2\\) steps; \\(3\\) steps are needed.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-CARRY:w7-B",
        "description": "Chose \\(2134\\)",
        "rootCause": "Carry Missed or Doubled When Adding — It forgets to carry when a place reaches \\(10\\), so a digit is wrong.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:w7-C",
        "description": "Chose \\(2864\\)",
        "rootCause": "Place Value Confused (Digit Value) — It uses steps of \\(10\\), one place to the right of \\(100\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "On this number line from \\(−10\\) to \\(10\\), which number is at P?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 112\" width=\"760\" height=\"112\" role=\"img\" aria-label=\"number line from -10 to 10, labelled every 5, marks every 1, zero marked; points: P at -6\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from -10 to 10, labelled every 5, marks every 1, zero marked; points: P at -6</title>\n<line x1=\"26\" y1=\"62\" x2=\"734\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<polygon points=\"20,62 30,57 30,67\" fill=\"#1f2937\"/>\n<polygon points=\"740,62 730,57 730,67\" fill=\"#1f2937\"/>\n<line class=\"tick\" data-value=\"-10\" x1=\"50.00\" y1=\"53\" x2=\"50.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"-9\" x1=\"83.00\" y1=\"57\" x2=\"83.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-8\" x1=\"116.00\" y1=\"57\" x2=\"116.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-7\" x1=\"149.00\" y1=\"57\" x2=\"149.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-6\" x1=\"182.00\" y1=\"57\" x2=\"182.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-5\" x1=\"215.00\" y1=\"53\" x2=\"215.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"-4\" x1=\"248.00\" y1=\"57\" x2=\"248.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-3\" x1=\"281.00\" y1=\"57\" x2=\"281.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-2\" x1=\"314.00\" y1=\"57\" x2=\"314.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-1\" x1=\"347.00\" y1=\"57\" x2=\"347.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"380.00\" y1=\"53\" x2=\"380.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"1\" x1=\"413.00\" y1=\"57\" x2=\"413.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"2\" x1=\"446.00\" y1=\"57\" x2=\"446.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"3\" x1=\"479.00\" y1=\"57\" x2=\"479.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"4\" x1=\"512.00\" y1=\"57\" x2=\"512.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"5\" x1=\"545.00\" y1=\"53\" x2=\"545.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"6\" x1=\"578.00\" y1=\"57\" x2=\"578.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"7\" x1=\"611.00\" y1=\"57\" x2=\"611.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"8\" x1=\"644.00\" y1=\"57\" x2=\"644.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"9\" x1=\"677.00\" y1=\"57\" x2=\"677.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"10\" x1=\"710.00\" y1=\"53\" x2=\"710.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-10\" x=\"50.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">−10</text>\n<text class=\"tick-label\" data-value=\"-5\" x=\"215.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">−5</text>\n<text class=\"tick-label\" data-value=\"0\" x=\"380.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">0</text>\n<text class=\"tick-label\" data-value=\"5\" x=\"545.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">5</text>\n<text class=\"tick-label\" data-value=\"10\" x=\"710.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">10</text>\n<line class=\"zero\" x1=\"380.00\" y1=\"48\" x2=\"380.00\" y2=\"76\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" data-letter=\"P\" cx=\"182.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"182.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\). That is the mark after P, one mark nearer to \\(0\\).",
        "misconceptionId": "G4-NUMLINE:w8-A"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). That is the number of marks from the left end of the line, not the value at P.",
        "misconceptionId": "G4-WRONGQ:w8-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). That is \\(6\\) without its sign; P is to the left of \\(0\\), so the number is negative.",
        "misconceptionId": "G4-NEGATIVE:w8-C"
      },
      {
        "text": "\\(−6\\)",
        "correct": true,
        "feedback": "Correct. P is \\(6\\) marks to the left of \\(0\\), and each mark is \\(1\\), so P shows \\(−6\\)."
      }
    ],
    "retryHint": "Numbers to the left of zero are negative; count the marks from zero and say how much each mark is worth.",
    "backward": "Reading a negative number on a number line by counting marks to the left of zero, from earlier years.",
    "forward": "In a later chapter temperatures are drawn on graphs.",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:w8-A",
        "description": "Chose \\(−5\\)",
        "rootCause": "Number Line Reading Error — That is the mark after P, one mark nearer to \\(0\\).",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-WRONGQ:w8-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Wrong Value Reported — That is the number of marks from the left end of the line, not the value at P.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-NEGATIVE:w8-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Negative Number Error (Temperature) — That is \\(6\\) without its sign; P is to the left of \\(0\\), so the number is negative.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "On this number line, labelled in hundreds with marks every \\(50\\), which letter is at \\(250\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 112\" width=\"760\" height=\"112\" role=\"img\" aria-label=\"number line from 0 to 1000, labelled every 100, marks every 50, letters at the marks; points: A at 200, B at 250, C at 300, D at 750\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from 0 to 1000, labelled every 100, marks every 50, letters at the marks; points: A at 200, B at 250, C at 300, D at 750</title>\n<line x1=\"26\" y1=\"62\" x2=\"734\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<polygon points=\"20,62 30,57 30,67\" fill=\"#1f2937\"/>\n<polygon points=\"740,62 730,57 730,67\" fill=\"#1f2937\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"50.00\" y1=\"53\" x2=\"50.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"50\" x1=\"83.00\" y1=\"57\" x2=\"83.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"100\" x1=\"116.00\" y1=\"53\" x2=\"116.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"150\" x1=\"149.00\" y1=\"57\" x2=\"149.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"200\" x1=\"182.00\" y1=\"53\" x2=\"182.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"250\" x1=\"215.00\" y1=\"57\" x2=\"215.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"300\" x1=\"248.00\" y1=\"53\" x2=\"248.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"350\" x1=\"281.00\" y1=\"57\" x2=\"281.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"400\" x1=\"314.00\" y1=\"53\" x2=\"314.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"450\" x1=\"347.00\" y1=\"57\" x2=\"347.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"500\" x1=\"380.00\" y1=\"53\" x2=\"380.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"550\" x1=\"413.00\" y1=\"57\" x2=\"413.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"600\" x1=\"446.00\" y1=\"53\" x2=\"446.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"650\" x1=\"479.00\" y1=\"57\" x2=\"479.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"700\" x1=\"512.00\" y1=\"53\" x2=\"512.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"750\" x1=\"545.00\" y1=\"57\" x2=\"545.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"800\" x1=\"578.00\" y1=\"53\" x2=\"578.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"850\" x1=\"611.00\" y1=\"57\" x2=\"611.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"900\" x1=\"644.00\" y1=\"53\" x2=\"644.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"950\" x1=\"677.00\" y1=\"57\" x2=\"677.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"1000\" x1=\"710.00\" y1=\"53\" x2=\"710.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"0\" x=\"50.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">0</text>\n<text class=\"tick-label\" data-value=\"100\" x=\"116.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">100</text>\n<text class=\"tick-label\" data-value=\"200\" x=\"182.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">200</text>\n<text class=\"tick-label\" data-value=\"300\" x=\"248.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">300</text>\n<text class=\"tick-label\" data-value=\"400\" x=\"314.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">400</text>\n<text class=\"tick-label\" data-value=\"500\" x=\"380.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">500</text>\n<text class=\"tick-label\" data-value=\"600\" x=\"446.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">600</text>\n<text class=\"tick-label\" data-value=\"700\" x=\"512.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">700</text>\n<text class=\"tick-label\" data-value=\"800\" x=\"578.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">800</text>\n<text class=\"tick-label\" data-value=\"900\" x=\"644.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">900</text>\n<text class=\"tick-label\" data-value=\"1000\" x=\"710.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">1000</text>\n<circle class=\"pt\" data-letter=\"A\" cx=\"182.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"182.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">A</text>\n<circle class=\"pt\" data-letter=\"B\" cx=\"215.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"215.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">B</text>\n<circle class=\"pt\" data-letter=\"C\" cx=\"248.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"248.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">C</text>\n<circle class=\"pt\" data-letter=\"D\" cx=\"545.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"545.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "B",
        "correct": true,
        "feedback": "Correct. \\(250\\) is \\(5\\) marks from \\(0\\) (\\(50\\) each), which is where B is."
      },
      {
        "text": "D",
        "correct": false,
        "feedback": "Chose D. D marks \\(750\\), the position measured from the right-hand end instead of from \\(0\\).",
        "misconceptionId": "G4-NUMLINE:d1-B"
      },
      {
        "text": "A",
        "correct": false,
        "feedback": "Chose A. A marks \\(200\\), which is one mark too early; \\(250\\) is one mark further along.",
        "misconceptionId": "G4-NUMLINE:d1-C"
      },
      {
        "text": "C",
        "correct": false,
        "feedback": "Chose C. C marks \\(300\\), the nearest labelled number; \\(250\\) is between labels.",
        "misconceptionId": "G4-NUMLINE:d1-D"
      }
    ],
    "backward": "Finding \\(250\\) on a number line marked every \\(50\\) by counting on in fifties from zero, from earlier years.",
    "forward": "In a later chapter counting in steps continues across zero in number sequences.",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:d1-B",
        "description": "Chose D",
        "rootCause": "Number Line Reading Error — D marks \\(750\\), the position measured from the right-hand end instead of from \\(0\\).",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NUMLINE:d1-C",
        "description": "Chose A",
        "rootCause": "Number Line Reading Error — A marks \\(200\\), which is one mark too early; \\(250\\) is one mark further along.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NUMLINE:d1-D",
        "description": "Chose C",
        "rootCause": "Number Line Reading Error — C marks \\(300\\), the nearest labelled number; \\(250\\) is between labels.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which one of these comparisons is correct?",
    "options": [
      {
        "text": "\\(7205 &gt; 7250\\)",
        "correct": false,
        "feedback": "Chose \\(7205 &gt; 7250\\). Compared the ones digits \\(5\\) and \\(0\\), but the tens decide first: \\(7250\\) has \\(5\\) tens and \\(7205\\) has none, so \\(7250\\) is the greater.",
        "misconceptionId": "G4-COMPARE:d2-A"
      },
      {
        "text": "\\(3099 &gt; 3100\\)",
        "correct": false,
        "feedback": "Chose \\(3099 &gt; 3100\\). Read the two nines as a sign of size, but \\(3100\\) has \\(1\\) hundred and \\(3099\\) has none, so \\(3100\\) is the greater.",
        "misconceptionId": "G4-ORDER:d2-B"
      },
      {
        "text": "\\(6324 &gt; 6083\\)",
        "correct": true,
        "feedback": "Correct. Both numbers have \\(6\\) thousands, so compare the hundreds: \\(6324\\) has \\(3\\) and \\(6083\\) has none, so \\(6324 &gt; 6083\\)."
      },
      {
        "text": "\\(862 &gt; 1058\\)",
        "correct": false,
        "feedback": "Chose \\(862 &gt; 1058\\). Compared the leading digits \\(8\\) and \\(1\\), but \\(1058\\) has four digits and \\(862\\) has only three, so \\(1058\\) is the greater.",
        "misconceptionId": "G4-ORDER:d2-D"
      }
    ],
    "backward": "Comparing two four-digit numbers by looking at the hundreds digit when the thousands digits match, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d2-A",
        "description": "Chose \\(7205 &gt; 7250\\)",
        "rootCause": "Values Not Actually Compared — Compared the ones digits \\(5\\) and \\(0\\), but the tens decide first: \\(7250\\) has \\(5\\) tens and \\(7205\\) has none, so \\(7250\\) is the greater.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-ORDER:d2-B",
        "description": "Chose \\(3099 &gt; 3100\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Read the two nines as a sign of size, but \\(3100\\) has \\(1\\) hundred and \\(3099\\) has none, so \\(3100\\) is the greater.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-ORDER:d2-D",
        "description": "Chose \\(862 &gt; 1058\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Compared the leading digits \\(8\\) and \\(1\\), but \\(1058\\) has four digits and \\(862\\) has only three, so \\(1058\\) is the greater.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "Pick the list that arranges \\(7\\), \\(−8\\), \\(0\\) and \\(−5\\) from the greatest.",
    "options": [
      {
        "text": "\\(7 &gt; −5 &gt; 0 &gt; −8\\)",
        "correct": false,
        "feedback": "Chose \\(7 &gt; −5 &gt; 0 &gt; −8\\). Two neighbouring numbers are the wrong way round.",
        "misconceptionId": "G4-ROUND:d3-A"
      },
      {
        "text": "\\(7 &gt; 0 &gt; −5 &gt; −8\\)",
        "correct": true,
        "feedback": "Correct. On a number line the order is \\(7 &gt; 0 &gt; −5 &gt; −8\\)."
      },
      {
        "text": "\\(−8 &gt; −5 &gt; 0 &gt; 7\\)",
        "correct": false,
        "feedback": "Chose \\(−8 &gt; −5 &gt; 0 &gt; 7\\). That list is in the opposite order: it starts with the smallest number, not the greatest.",
        "misconceptionId": "G4-ORDER:d3-C"
      },
      {
        "text": "\\(−8 &gt; 7 &gt; −5 &gt; 0\\)",
        "correct": false,
        "feedback": "Chose \\(−8 &gt; 7 &gt; −5 &gt; 0\\). It orders by the digits and ignores the signs; negative numbers are smaller than zero, and a negative number with more below zero is smaller.",
        "misconceptionId": "G4-NEGATIVE:d3-D"
      }
    ],
    "backward": "Ordering positive and negative whole numbers on a number line with zero in the middle, from earlier years.",
    "forward": "In a later chapter temperatures are drawn on graphs.",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d3-A",
        "description": "Chose \\(7 &gt; −5 &gt; 0 &gt; −8\\)",
        "rootCause": "Rounding or Significant Figures Error — Two neighbouring numbers are the wrong way round.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ORDER:d3-C",
        "description": "Chose \\(−8 &gt; −5 &gt; 0 &gt; 7\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — That list is in the opposite order: it starts with the smallest number, not the greatest.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d3-D",
        "description": "Chose \\(−8 &gt; 7 &gt; −5 &gt; 0\\)",
        "rootCause": "Negative Number Error (Temperature) — It orders by the digits and ignores the signs; negative numbers are smaller than zero, and a negative number with more below zero is smaller.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "Which number is made of \\(1\\) hundred, \\(4\\) tens and \\(9\\) ones?",
    "options": [
      {
        "text": "\\(149\\)",
        "correct": true,
        "feedback": "Correct. \\(100 + 40 + 9 = 149\\); a place with no part has the digit \\(0\\)."
      },
      {
        "text": "\\(1490\\)",
        "correct": false,
        "feedback": "Chose \\(1490\\). That has one zero too many: \\(1\\) hundred, \\(4\\) tens and \\(9\\) ones make a \\(3\\)-digit number.",
        "misconceptionId": "G4-PLACEVALUE:d4-B"
      },
      {
        "text": "\\(113\\)",
        "correct": false,
        "feedback": "Chose \\(113\\). It treats the \\(4\\) tens as \\(4\\) ones; \\(4\\) tens is \\(40\\).",
        "misconceptionId": "G4-PLACEVALUE:d4-C"
      },
      {
        "text": "\\(419\\)",
        "correct": false,
        "feedback": "Chose \\(419\\). The first two digits are swapped; the greatest place goes first on the left.",
        "misconceptionId": "G4-DIGITORDER:d4-D"
      }
    ],
    "backward": "Building a three-digit number when the hundreds and tens and ones are all given, from earlier years.",
    "forward": "In a later chapter place value is used to add and subtract larger numbers.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d4-B",
        "description": "Chose \\(1490\\)",
        "rootCause": "Place Value Confused (Digit Value) — That has one zero too many: \\(1\\) hundred, \\(4\\) tens and \\(9\\) ones make a \\(3\\)-digit number.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d4-C",
        "description": "Chose \\(113\\)",
        "rootCause": "Place Value Confused (Digit Value) — It treats the \\(4\\) tens as \\(4\\) ones; \\(4\\) tens is \\(40\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-DIGITORDER:d4-D",
        "description": "Chose \\(419\\)",
        "rootCause": "Digits Arranged in the Wrong Order — The first two digits are swapped; the greatest place goes first on the left.",
        "remediation": "For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "In the number \\(1680\\), what is the value of the digit \\(6\\)?",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). \\(2\\) is the number of digits to the right of the \\(6\\); that tells you its place, not its value.",
        "misconceptionId": "G4-PLACEVALUE:d5-A"
      },
      {
        "text": "\\(1000\\)",
        "correct": false,
        "feedback": "Chose \\(1000\\). That is the value of the digit next to the \\(6\\), not of the \\(6\\) itself.",
        "misconceptionId": "G4-PLACEVALUE:d5-B"
      },
      {
        "text": "\\(6000\\)",
        "correct": false,
        "feedback": "Chose \\(6000\\). That has one zero too many: the \\(6\\) is in the hundreds place, so it has \\(2\\) zeros after it.",
        "misconceptionId": "G4-PLACEVALUE:d5-C"
      },
      {
        "text": "\\(600\\)",
        "correct": true,
        "feedback": "Correct. The digit \\(6\\) is in the hundreds place, so it stands for \\(6\\) hundreds, which is \\(600\\)."
      }
    ],
    "backward": "Finding the value of a digit in a four-digit number from the place it sits in, from earlier years.",
    "forward": "In a later chapter place value is used to add and subtract larger numbers.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d5-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Place Value Confused (Digit Value) — \\(2\\) is the number of digits to the right of the \\(6\\); that tells you its place, not its value.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d5-B",
        "description": "Chose \\(1000\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is the value of the digit next to the \\(6\\), not of the \\(6\\) itself.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d5-C",
        "description": "Chose \\(6000\\)",
        "rootCause": "Place Value Confused (Digit Value) — That has one zero too many: the \\(6\\) is in the hundreds place, so it has \\(2\\) zeros after it.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "Only one of these numbers is bigger than \\(7399\\) and smaller than \\(7537\\). Which is it?",
    "options": [
      {
        "text": "\\(7540\\)",
        "correct": false,
        "feedback": "Chose \\(7540\\). \\(7540\\) is greater than \\(7537\\), so it falls above the range; the number must be greater than \\(7399\\) and less than \\(7537\\).",
        "misconceptionId": "G4-ORDER:d6-A"
      },
      {
        "text": "\\(7425\\)",
        "correct": true,
        "feedback": "Correct. \\(7425\\) is greater than \\(7399\\) and less than \\(7537\\)."
      },
      {
        "text": "\\(7537\\)",
        "correct": false,
        "feedback": "Chose \\(7537\\). That is the greater of the two given numbers; it is not between them.",
        "misconceptionId": "G4-ORDER:d6-C"
      },
      {
        "text": "\\(7625\\)",
        "correct": false,
        "feedback": "Chose \\(7625\\). Its hundreds digit is above that of \\(7537\\), so it is greater than \\(7537\\).",
        "misconceptionId": "G4-ORDER:d6-D"
      }
    ],
    "backward": "Finding a number between two four-digit numbers by comparing thousands then hundreds digits, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ORDER:d6-A",
        "description": "Chose \\(7540\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — \\(7540\\) is greater than \\(7537\\), so it falls above the range; the number must be greater than \\(7399\\) and less than \\(7537\\).",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-ORDER:d6-C",
        "description": "Chose \\(7537\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — That is the greater of the two given numbers; it is not between them.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-ORDER:d6-D",
        "description": "Chose \\(7625\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Its hundreds digit is above that of \\(7537\\), so it is greater than \\(7537\\).",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "Place-value blocks are shown in the picture. What number do they make?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 214\" width=\"640\" height=\"214\" role=\"img\" aria-label=\"blocks: 2 thousands, 1 hundreds, 2 tens, 5 ones\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>blocks: 2 thousands, 1 hundreds, 2 tens, 5 ones</title>\n<text class=\"row-label\" x=\"8\" y=\"40.0\" font-size=\"15\" fill=\"#1f2937\">thousands</text>\n<g class=\"unit-thousand\" transform=\"translate(110,8)\"><rect width=\"54\" height=\"54\" fill=\"#bfdbfe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><line x1=\"10.8\" y1=\"0\" x2=\"10.8\" y2=\"54\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/><line x1=\"21.6\" y1=\"0\" x2=\"21.6\" y2=\"54\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/><line x1=\"32.4\" y1=\"0\" x2=\"32.4\" y2=\"54\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/><line x1=\"43.2\" y1=\"0\" x2=\"43.2\" y2=\"54\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"10.8\" x2=\"54\" y2=\"10.8\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"21.6\" x2=\"54\" y2=\"21.6\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"32.4\" x2=\"54\" y2=\"32.4\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"43.2\" x2=\"54\" y2=\"43.2\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/></g>\n<g class=\"unit-thousand\" transform=\"translate(172,8)\"><rect width=\"54\" height=\"54\" fill=\"#bfdbfe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><line x1=\"10.8\" y1=\"0\" x2=\"10.8\" y2=\"54\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/><line x1=\"21.6\" y1=\"0\" x2=\"21.6\" y2=\"54\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/><line x1=\"32.4\" y1=\"0\" x2=\"32.4\" y2=\"54\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/><line x1=\"43.2\" y1=\"0\" x2=\"43.2\" y2=\"54\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"10.8\" x2=\"54\" y2=\"10.8\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"21.6\" x2=\"54\" y2=\"21.6\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"32.4\" x2=\"54\" y2=\"32.4\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"43.2\" x2=\"54\" y2=\"43.2\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/></g>\n<text class=\"row-label\" x=\"8\" y=\"92.0\" font-size=\"15\" fill=\"#1f2937\">hundreds</text>\n<g class=\"unit-hundred\" transform=\"translate(110,72)\"><rect width=\"30\" height=\"30\" fill=\"#bfdbfe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><line x1=\"10.0\" y1=\"0\" x2=\"10.0\" y2=\"30\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/><line x1=\"20.0\" y1=\"0\" x2=\"20.0\" y2=\"30\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"10.0\" x2=\"30\" y2=\"10.0\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"20.0\" x2=\"30\" y2=\"20.0\" stroke=\"#1d4ed8\" stroke-width=\"0.6\"/></g>\n<text class=\"row-label\" x=\"8\" y=\"134.0\" font-size=\"15\" fill=\"#1f2937\">tens</text>\n<g class=\"unit-ten\" transform=\"translate(110,112)\"><rect width=\"10\" height=\"34\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"1.5\"/><line x1=\"0\" y1=\"3.4\" x2=\"10\" y2=\"3.4\" stroke=\"#15803d\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"6.8\" x2=\"10\" y2=\"6.8\" stroke=\"#15803d\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"10.2\" x2=\"10\" y2=\"10.2\" stroke=\"#15803d\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"13.6\" x2=\"10\" y2=\"13.6\" stroke=\"#15803d\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"17.0\" x2=\"10\" y2=\"17.0\" stroke=\"#15803d\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"20.4\" x2=\"10\" y2=\"20.4\" stroke=\"#15803d\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"23.8\" x2=\"10\" y2=\"23.8\" stroke=\"#15803d\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"27.2\" x2=\"10\" y2=\"27.2\" stroke=\"#15803d\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"30.6\" x2=\"10\" y2=\"30.6\" stroke=\"#15803d\" stroke-width=\"0.6\"/></g>\n<g class=\"unit-ten\" transform=\"translate(128,112)\"><rect width=\"10\" height=\"34\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"1.5\"/><line x1=\"0\" y1=\"3.4\" x2=\"10\" y2=\"3.4\" stroke=\"#15803d\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"6.8\" x2=\"10\" y2=\"6.8\" stroke=\"#15803d\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"10.2\" x2=\"10\" y2=\"10.2\" stroke=\"#15803d\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"13.6\" x2=\"10\" y2=\"13.6\" stroke=\"#15803d\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"17.0\" x2=\"10\" y2=\"17.0\" stroke=\"#15803d\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"20.4\" x2=\"10\" y2=\"20.4\" stroke=\"#15803d\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"23.8\" x2=\"10\" y2=\"23.8\" stroke=\"#15803d\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"27.2\" x2=\"10\" y2=\"27.2\" stroke=\"#15803d\" stroke-width=\"0.6\"/><line x1=\"0\" y1=\"30.6\" x2=\"10\" y2=\"30.6\" stroke=\"#15803d\" stroke-width=\"0.6\"/></g>\n<text class=\"row-label\" x=\"8\" y=\"170.0\" font-size=\"15\" fill=\"#1f2937\">ones</text>\n<g class=\"unit-one\" transform=\"translate(110,160)\"><rect width=\"10\" height=\"10\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"1.5\"/></g>\n<g class=\"unit-one\" transform=\"translate(128,160)\"><rect width=\"10\" height=\"10\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"1.5\"/></g>\n<g class=\"unit-one\" transform=\"translate(146,160)\"><rect width=\"10\" height=\"10\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"1.5\"/></g>\n<g class=\"unit-one\" transform=\"translate(164,160)\"><rect width=\"10\" height=\"10\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"1.5\"/></g>\n<g class=\"unit-one\" transform=\"translate(182,160)\"><rect width=\"10\" height=\"10\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"1.5\"/></g>\n</svg></div>",
    "options": [
      {
        "text": "\\(2125\\)",
        "correct": true,
        "feedback": "Correct. The blocks show \\(2\\) thousands, \\(1\\) hundred, \\(2\\) tens and \\(5\\) ones, which is \\(2125\\)."
      },
      {
        "text": "\\(21\\,250\\)",
        "correct": false,
        "feedback": "Chose \\(21\\,250\\). That has one digit too many: the blocks make a four-digit number.",
        "misconceptionId": "G4-PLACEVALUE:d7-B"
      },
      {
        "text": "\\(1225\\)",
        "correct": false,
        "feedback": "Chose \\(1225\\). It swaps the thousands and hundreds counts; the thousands blocks give the first digit.",
        "misconceptionId": "G4-SWAP:d7-C"
      },
      {
        "text": "\\(2107\\)",
        "correct": false,
        "feedback": "Chose \\(2107\\). It counts the tens blocks as ones; each tens block stands for \\(10\\).",
        "misconceptionId": "G4-PLACEVALUE:d7-D"
      }
    ],
    "backward": "Reading place-value blocks of thousands and hundreds and tens and ones to find the number they make, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d7-B",
        "description": "Chose \\(21\\,250\\)",
        "rootCause": "Place Value Confused (Digit Value) — That has one digit too many: the blocks make a four-digit number.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-SWAP:d7-C",
        "description": "Chose \\(1225\\)",
        "rootCause": "Values Swapped (Order Confused) — It swaps the thousands and hundreds counts; the thousands blocks give the first digit.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d7-D",
        "description": "Chose \\(2107\\)",
        "rootCause": "Place Value Confused (Digit Value) — It counts the tens blocks as ones; each tens block stands for \\(10\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "The table shows the number of books in school libraries. Library A: \\(1713\\); Library B: \\(5486\\); Library C: \\(7844\\); Library D: \\(7337\\); Library E: \\(4987\\). Which one has the most books?",
    "options": [
      {
        "text": "Library C",
        "correct": true,
        "feedback": "Correct. Comparing from the left, the greatest number is \\(7844\\), which is Library C."
      },
      {
        "text": "Library A",
        "correct": false,
        "feedback": "Chose Library A. That is the smallest number in the table; the question asks for the greatest.",
        "misconceptionId": "G4-WRONGQ:d8-B"
      },
      {
        "text": "Library D",
        "correct": false,
        "feedback": "Chose Library D. That is the second greatest, not the greatest.",
        "misconceptionId": "G4-ORDER:d8-C"
      },
      {
        "text": "Library E",
        "correct": false,
        "feedback": "Chose Library E. It has the biggest digit sum, but the numbers are compared place by place from the left.",
        "misconceptionId": "G4-ORDER:d8-D"
      }
    ],
    "backward": "Comparing four-digit numbers read from a table to pick the greatest, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d8-B",
        "description": "Chose Library A",
        "rootCause": "Wrong Value Reported — That is the smallest number in the table; the question asks for the greatest.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-ORDER:d8-C",
        "description": "Chose Library D",
        "rootCause": "Numbers Compared or Ordered Incorrectly — That is the second greatest, not the greatest.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-ORDER:d8-D",
        "description": "Chose Library E",
        "rootCause": "Numbers Compared or Ordered Incorrectly — It has the biggest digit sum, but the numbers are compared place by place from the left.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "In \\(7536\\), the digit \\(7\\) is in which place?",
    "options": [
      {
        "text": "hundreds",
        "correct": false,
        "feedback": "Chose hundreds. That is the place one to the right of the digit \\(7\\); the \\(7\\) is in the thousands place.",
        "misconceptionId": "G4-PLACEVALUE:d9-A"
      },
      {
        "text": "thousands",
        "correct": true,
        "feedback": "Correct. Counting from the ones place, the digit \\(7\\) is in the thousands place."
      },
      {
        "text": "ones",
        "correct": false,
        "feedback": "Chose ones. That place is three away from the digit; counting from the ones place, the digit is in the thousands place.",
        "misconceptionId": "G4-PLACEVALUE:d9-C"
      },
      {
        "text": "tens",
        "correct": false,
        "feedback": "Chose tens. That is two places away from the digit \\(7\\); counting from the ones, the \\(7\\) is in the thousands place.",
        "misconceptionId": "G4-PLACEVALUE:d9-D"
      }
    ],
    "backward": "Naming the place of a digit in a four-digit number by counting places from the ones, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d9-A",
        "description": "Chose hundreds",
        "rootCause": "Place Value Confused (Digit Value) — That is the place one to the right of the digit \\(7\\); the \\(7\\) is in the thousands place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d9-C",
        "description": "Chose ones",
        "rootCause": "Place Value Confused (Digit Value) — That place is three away from the digit; counting from the ones place, the digit is in the thousands place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d9-D",
        "description": "Chose tens",
        "rootCause": "Place Value Confused (Digit Value) — That is two places away from the digit \\(7\\); counting from the ones, the \\(7\\) is in the thousands place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Find the greatest of these numbers: \\(440\\), \\(405\\), \\(468\\) and \\(485\\).",
    "options": [
      {
        "text": "\\(440\\)",
        "correct": false,
        "feedback": "Chose \\(440\\). It has the same first digit as the greatest, so the next digits must be compared; the greatest is \\(485\\).",
        "misconceptionId": "G4-ORDER:d10-A"
      },
      {
        "text": "\\(468\\)",
        "correct": false,
        "feedback": "Chose \\(468\\). It has the largest ones digit, but the greatest number is found by comparing the greatest places first.",
        "misconceptionId": "G4-COMPARE:d10-B"
      },
      {
        "text": "\\(405\\)",
        "correct": false,
        "feedback": "Chose \\(405\\). That is the smallest of the four; the question asks for the greatest.",
        "misconceptionId": "G4-WRONGQ:d10-C"
      },
      {
        "text": "\\(485\\)",
        "correct": true,
        "feedback": "Correct. Compare digit counts, then digits from the left: \\(485\\) is the greatest."
      }
    ],
    "backward": "Comparing three-digit numbers with the same hundreds digit by looking at the tens digit, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ORDER:d10-A",
        "description": "Chose \\(440\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — It has the same first digit as the greatest, so the next digits must be compared; the greatest is \\(485\\).",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-COMPARE:d10-B",
        "description": "Chose \\(468\\)",
        "rootCause": "Values Not Actually Compared — It has the largest ones digit, but the greatest number is found by comparing the greatest places first.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-WRONGQ:d10-C",
        "description": "Chose \\(405\\)",
        "rootCause": "Wrong Value Reported — That is the smallest of the four; the question asks for the greatest.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "\\(818\\) lies between which two hundreds?",
    "options": [
      {
        "text": "\\(800\\) and \\(900\\)",
        "correct": true,
        "feedback": "Correct. \\(818\\) is more than \\(800\\) and less than \\(900\\)."
      },
      {
        "text": "\\(100\\) and \\(200\\)",
        "correct": false,
        "feedback": "Chose \\(100\\) and \\(200\\). That pair fits the number with its first two digits swapped; in \\(818\\) the first digit is \\(8\\) and the next is \\(1\\).",
        "misconceptionId": "G4-DIGITORDER:d11-B"
      },
      {
        "text": "\\(900\\) and \\(1000\\)",
        "correct": false,
        "feedback": "Chose \\(900\\) and \\(1000\\). Both numbers are greater than \\(818\\), but \\(818\\) must lie between the two numbers, with one below it and one above it.",
        "misconceptionId": "G4-ORDER:d11-C"
      },
      {
        "text": "\\(810\\) and \\(820\\)",
        "correct": false,
        "feedback": "Chose \\(810\\) and \\(820\\). Those are neighbouring tens; the question asks for hundreds.",
        "misconceptionId": "G4-WRONGQ:d11-D"
      }
    ],
    "backward": "Placing a three-digit number between two neighbouring hundreds by counting in hundreds, from earlier years.",
    "forward": "In a later chapter counting in steps continues across zero in number sequences.",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIGITORDER:d11-B",
        "description": "Chose \\(100\\) and \\(200\\)",
        "rootCause": "Digits Arranged in the Wrong Order — That pair fits the number with its first two digits swapped; in \\(818\\) the first digit is \\(8\\) and the next is \\(1\\).",
        "remediation": "For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first."
      },
      {
        "misconceptionId": "G4-ORDER:d11-C",
        "description": "Chose \\(900\\) and \\(1000\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Both numbers are greater than \\(818\\), but \\(818\\) must lie between the two numbers, with one below it and one above it.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-WRONGQ:d11-D",
        "description": "Chose \\(810\\) and \\(820\\)",
        "rootCause": "Wrong Value Reported — Those are neighbouring tens; the question asks for hundreds.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "Which of these numbers is higher than the rest: \\(−5\\), \\(3\\), \\(0\\) and \\(−4\\)?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. On a number line the numbers go \\(−5\\), \\(−4\\), \\(0\\), \\(3\\) from left to right, so the greatest is \\(3\\)."
      },
      {
        "text": "\\(−5\\)",
        "correct": false,
        "feedback": "Chose \\(−5\\). A negative number with a larger digit is smaller, not greater; \\(−5\\) is further below zero than the others.",
        "misconceptionId": "G4-NEGATIVE:d12-B"
      },
      {
        "text": "\\(−4\\)",
        "correct": false,
        "feedback": "Chose \\(−4\\). A negative number is less than zero and less than every positive number, so \\(−4\\) cannot be the greatest of the four.",
        "misconceptionId": "G4-NEGATIVE:d12-C"
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). Zero is greater than every negative number and less than every positive number, so it is neither the greatest here.",
        "misconceptionId": "G4-NEGATIVE:d12-D"
      }
    ],
    "backward": "Comparing a negative number with positive numbers and zero by their places on a number line, from earlier years.",
    "forward": "In a later chapter temperatures are drawn on graphs.",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEGATIVE:d12-B",
        "description": "Chose \\(−5\\)",
        "rootCause": "Negative Number Error (Temperature) — A negative number with a larger digit is smaller, not greater; \\(−5\\) is further below zero than the others.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d12-C",
        "description": "Chose \\(−4\\)",
        "rootCause": "Negative Number Error (Temperature) — A negative number is less than zero and less than every positive number, so \\(−4\\) cannot be the greatest of the four.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d12-D",
        "description": "Chose \\(0\\)",
        "rootCause": "Negative Number Error (Temperature) — Zero is greater than every negative number and less than every positive number, so it is neither the greatest here.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Which list of \\(484\\), \\(467\\), \\(565\\) and \\(561\\) is in ascending (smallest first) order?",
    "options": [
      {
        "text": "\\(561 &lt; 484 &lt; 565 &lt; 467\\)",
        "correct": false,
        "feedback": "Chose \\(561 &lt; 484 &lt; 565 &lt; 467\\). It orders by the last digit; the greatest place decides the order.",
        "misconceptionId": "G4-COMPARE:d13-A"
      },
      {
        "text": "\\(467 &lt; 484 &lt; 561 &lt; 565\\)",
        "correct": true,
        "feedback": "Correct. In ascending (smallest first) order the numbers go \\(467 &lt; 484 &lt; 561 &lt; 565\\)."
      },
      {
        "text": "\\(565 &lt; 561 &lt; 484 &lt; 467\\)",
        "correct": false,
        "feedback": "Chose \\(565 &lt; 561 &lt; 484 &lt; 467\\). That is the opposite order; it goes largest first.",
        "misconceptionId": "G4-DIGITORDER:d13-C"
      },
      {
        "text": "\\(484 &lt; 467 &lt; 565 &lt; 561\\)",
        "correct": false,
        "feedback": "Chose \\(484 &lt; 467 &lt; 565 &lt; 561\\). It orders by the first digit only; numbers with the same first digit must be compared by their next digits.",
        "misconceptionId": "G4-ORDER:d13-D"
      }
    ],
    "backward": "Ordering four three-digit numbers smallest first by comparing hundreds then tens, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d13-A",
        "description": "Chose \\(561 &lt; 484 &lt; 565 &lt; 467\\)",
        "rootCause": "Values Not Actually Compared — It orders by the last digit; the greatest place decides the order.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-DIGITORDER:d13-C",
        "description": "Chose \\(565 &lt; 561 &lt; 484 &lt; 467\\)",
        "rootCause": "Digits Arranged in the Wrong Order — That is the opposite order; it goes largest first.",
        "remediation": "For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first."
      },
      {
        "misconceptionId": "G4-ORDER:d13-D",
        "description": "Chose \\(484 &lt; 467 &lt; 565 &lt; 561\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — It orders by the first digit only; numbers with the same first digit must be compared by their next digits.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "Start at \\(785\\) and count back in tens, \\(3\\) times. Which number do you reach?",
    "options": [
      {
        "text": "\\(782\\)",
        "correct": false,
        "feedback": "Chose \\(782\\). It uses steps of \\(1\\), one place to the right of \\(10\\).",
        "misconceptionId": "G4-PLACEVALUE:d14-A"
      },
      {
        "text": "\\(765\\)",
        "correct": false,
        "feedback": "Chose \\(765\\). That is only \\(2\\) steps back; \\(3\\) are needed.",
        "misconceptionId": "G4-STEPCOUNT:d14-B"
      },
      {
        "text": "\\(755\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\) steps of \\(10\\) is \\(30\\); \\(785 − 30 = 755\\)."
      },
      {
        "text": "\\(815\\)",
        "correct": false,
        "feedback": "Chose \\(815\\). It counts forward; the question asks to count back.",
        "misconceptionId": "G4-WRONGQ:d14-D"
      }
    ],
    "backward": "Counting back in tens from a three-digit number by lowering the tens digit each time, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d14-A",
        "description": "Chose \\(782\\)",
        "rootCause": "Place Value Confused (Digit Value) — It uses steps of \\(1\\), one place to the right of \\(10\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d14-B",
        "description": "Chose \\(765\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is only \\(2\\) steps back; \\(3\\) are needed.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-WRONGQ:d14-D",
        "description": "Chose \\(815\\)",
        "rootCause": "Wrong Value Reported — It counts forward; the question asks to count back.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "Asha has \\(9686\\) seeds and Binu has \\(943\\) seeds. Who has more seeds?",
    "options": [
      {
        "text": "They have the same",
        "correct": false,
        "feedback": "Chose They have the same. The two numbers are not equal, so one of them is greater and the other is smaller.",
        "misconceptionId": "G4-COMPARE:d15-A"
      },
      {
        "text": "Asha",
        "correct": true,
        "feedback": "Correct. \\(9686\\) and \\(943\\): the number with more digits is greater."
      },
      {
        "text": "It cannot be told",
        "correct": false,
        "feedback": "Chose It cannot be told. Both numbers are given, so they can be compared place by place from the left.",
        "misconceptionId": "G4-COMPARE:d15-C"
      },
      {
        "text": "Binu",
        "correct": false,
        "feedback": "Chose Binu. The number with more digits is the greater number, not the smaller.",
        "misconceptionId": "G4-COMPARE:d15-D"
      }
    ],
    "backward": "Comparing a four-digit number with a three-digit number by how many digits each has, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d15-A",
        "description": "Chose They have the same",
        "rootCause": "Values Not Actually Compared — The two numbers are not equal, so one of them is greater and the other is smaller.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-COMPARE:d15-C",
        "description": "Chose It cannot be told",
        "rootCause": "Values Not Actually Compared — Both numbers are given, so they can be compared place by place from the left.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-COMPARE:d15-D",
        "description": "Chose Binu",
        "rootCause": "Values Not Actually Compared — The number with more digits is the greater number, not the smaller.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "Which of these is the number \\(802\\) written in words?",
    "options": [
      {
        "text": "eight hundred twelve",
        "correct": false,
        "feedback": "Chose \"eight hundred twelve\". It reads the ones digit as a teen number; the last digit of \\(802\\) is \\(2\\), which is said as two.",
        "misconceptionId": "G4-PLACEVALUE:d16-A"
      },
      {
        "text": "eight hundred twenty",
        "correct": false,
        "feedback": "Chose \"eight hundred twenty\". That is the number with two neighbouring digits swapped; the digits of \\(802\\) must be read in the order they stand.",
        "misconceptionId": "G4-DIGITORDER:d16-B"
      },
      {
        "text": "eight hundred two",
        "correct": true,
        "feedback": "Correct. \\(802\\) is read as eight hundred two, with nothing said for the zero place."
      },
      {
        "text": "eighty-two",
        "correct": false,
        "feedback": "Chose \"eighty-two\". That is the number \\(82\\); the zero in \\(802\\) holds a place, so the number has \\(3\\) digits.",
        "misconceptionId": "G4-PLACEVALUE:d16-D"
      }
    ],
    "backward": "Writing a three-digit number with a zero in the tens place in words, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d16-A",
        "description": "Chose eight hundred twelve",
        "rootCause": "Place Value Confused (Digit Value) — It reads the ones digit as a teen number; the last digit of \\(802\\) is \\(2\\), which is said as two.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-DIGITORDER:d16-B",
        "description": "Chose eight hundred twenty",
        "rootCause": "Digits Arranged in the Wrong Order — That is the number with two neighbouring digits swapped; the digits of \\(802\\) must be read in the order they stand.",
        "remediation": "For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d16-D",
        "description": "Chose eighty-two",
        "rootCause": "Place Value Confused (Digit Value) — That is the number \\(82\\); the zero in \\(802\\) holds a place, so the number has \\(3\\) digits.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "On this number line from \\(−10\\) to \\(10\\), which letter is at \\(−9\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 112\" width=\"760\" height=\"112\" role=\"img\" aria-label=\"number line from -10 to 10, labelled every 5, marks every 1, zero marked; points: A at -10, B at -9, C at -8, D at -1, E at 9\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>number line from -10 to 10, labelled every 5, marks every 1, zero marked; points: A at -10, B at -9, C at -8, D at -1, E at 9</title>\n<line x1=\"26\" y1=\"62\" x2=\"734\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<polygon points=\"20,62 30,57 30,67\" fill=\"#1f2937\"/>\n<polygon points=\"740,62 730,57 730,67\" fill=\"#1f2937\"/>\n<line class=\"tick\" data-value=\"-10\" x1=\"50.00\" y1=\"53\" x2=\"50.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"-9\" x1=\"83.00\" y1=\"57\" x2=\"83.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-8\" x1=\"116.00\" y1=\"57\" x2=\"116.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-7\" x1=\"149.00\" y1=\"57\" x2=\"149.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-6\" x1=\"182.00\" y1=\"57\" x2=\"182.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-5\" x1=\"215.00\" y1=\"53\" x2=\"215.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"-4\" x1=\"248.00\" y1=\"57\" x2=\"248.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-3\" x1=\"281.00\" y1=\"57\" x2=\"281.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-2\" x1=\"314.00\" y1=\"57\" x2=\"314.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"-1\" x1=\"347.00\" y1=\"57\" x2=\"347.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"0\" x1=\"380.00\" y1=\"53\" x2=\"380.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"1\" x1=\"413.00\" y1=\"57\" x2=\"413.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"2\" x1=\"446.00\" y1=\"57\" x2=\"446.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"3\" x1=\"479.00\" y1=\"57\" x2=\"479.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"4\" x1=\"512.00\" y1=\"57\" x2=\"512.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"5\" x1=\"545.00\" y1=\"53\" x2=\"545.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<line class=\"tick\" data-value=\"6\" x1=\"578.00\" y1=\"57\" x2=\"578.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"7\" x1=\"611.00\" y1=\"57\" x2=\"611.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"8\" x1=\"644.00\" y1=\"57\" x2=\"644.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"9\" x1=\"677.00\" y1=\"57\" x2=\"677.00\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"tick\" data-value=\"10\" x1=\"710.00\" y1=\"53\" x2=\"710.00\" y2=\"71\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n<text class=\"tick-label\" data-value=\"-10\" x=\"50.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">−10</text>\n<text class=\"tick-label\" data-value=\"-5\" x=\"215.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">−5</text>\n<text class=\"tick-label\" data-value=\"0\" x=\"380.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">0</text>\n<text class=\"tick-label\" data-value=\"5\" x=\"545.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">5</text>\n<text class=\"tick-label\" data-value=\"10\" x=\"710.00\" y=\"94\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">10</text>\n<line class=\"zero\" x1=\"380.00\" y1=\"48\" x2=\"380.00\" y2=\"76\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" data-letter=\"A\" cx=\"50.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"50.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">A</text>\n<circle class=\"pt\" data-letter=\"B\" cx=\"83.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"83.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">B</text>\n<circle class=\"pt\" data-letter=\"C\" cx=\"116.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"116.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">C</text>\n<circle class=\"pt\" data-letter=\"D\" cx=\"347.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"347.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">D</text>\n<circle class=\"pt\" data-letter=\"E\" cx=\"677.00\" cy=\"62\" r=\"6\" fill=\"#1d4ed8\"/>\n<text class=\"pt-label\" x=\"677.00\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"bold\" fill=\"#1d4ed8\">E</text>\n</svg></div>",
    "options": [
      {
        "text": "B",
        "correct": true,
        "feedback": "Correct. \\(−9\\) is \\(9\\) marks to the left of \\(0\\), which is where B is."
      },
      {
        "text": "A",
        "correct": false,
        "feedback": "Chose A. A marks \\(−10\\), the nearest labelled number; \\(−9\\) is on an unlabelled mark.",
        "misconceptionId": "G4-NUMLINE:d17-B"
      },
      {
        "text": "E",
        "correct": false,
        "feedback": "Chose E. E marks \\(9\\), the number on the other side of \\(0\\); \\(−9\\) is to the left of \\(0\\).",
        "misconceptionId": "G4-NUMLINE:d17-C"
      },
      {
        "text": "C",
        "correct": false,
        "feedback": "Chose C. C marks \\(−8\\), one mark away from \\(−9\\).",
        "misconceptionId": "G4-NUMLINE:d17-D"
      }
    ],
    "backward": "Finding a negative number among lettered marks by counting one-mark steps left from zero, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NUMLINE:d17-B",
        "description": "Chose A",
        "rootCause": "Number Line Reading Error — A marks \\(−10\\), the nearest labelled number; \\(−9\\) is on an unlabelled mark.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NUMLINE:d17-C",
        "description": "Chose E",
        "rootCause": "Number Line Reading Error — E marks \\(9\\), the number on the other side of \\(0\\); \\(−9\\) is to the left of \\(0\\).",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G4-NUMLINE:d17-D",
        "description": "Chose C",
        "rootCause": "Number Line Reading Error — C marks \\(−8\\), one mark away from \\(−9\\).",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "The number \\(2906\\) is split into parts: \\(2906 = 2000\\) + □ + \\(6\\). What number goes in the box?",
    "options": [
      {
        "text": "\\(900\\)",
        "correct": true,
        "feedback": "Correct. The digit in the hundreds place is \\(9\\), so the missing part is \\(900\\)."
      },
      {
        "text": "\\(2006\\)",
        "correct": false,
        "feedback": "Chose \\(2006\\). That adds the parts shown; the missing part is \\(2906\\) minus the parts shown.",
        "misconceptionId": "G4-MISSINGPART:d18-B"
      },
      {
        "text": "\\(9000\\)",
        "correct": false,
        "feedback": "Chose \\(9000\\). That has one zero too many for the hundreds place.",
        "misconceptionId": "G4-PLACEVALUE:d18-C"
      },
      {
        "text": "\\(2000\\)",
        "correct": false,
        "feedback": "Chose \\(2000\\). That is the part in the thousands place, which is already shown.",
        "misconceptionId": "G4-PLACEVALUE:d18-D"
      }
    ],
    "backward": "Finding a missing hundreds part in the expanded form of a four-digit number with a zero in the tens place, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MISSINGPART:d18-B",
        "description": "Chose \\(2006\\)",
        "rootCause": "Missing Part Found With the Wrong Operation — That adds the parts shown; the missing part is \\(2906\\) minus the parts shown.",
        "remediation": "The missing part is the total take away the part you know; check by adding it back."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d18-C",
        "description": "Chose \\(9000\\)",
        "rootCause": "Place Value Confused (Digit Value) — That has one zero too many for the hundreds place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d18-D",
        "description": "Chose \\(2000\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is the part in the thousands place, which is already shown.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "The picture shows notes of ₹\\(100\\), notes of ₹\\(10\\) and coins of ₹\\(1\\). What is the total amount in rupees?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 930 154\" width=\"930\" height=\"154\" role=\"img\" aria-label=\"rupees: 6 notes of 100, 3 notes of 10, 6 coins of 1\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>rupees: 6 notes of 100, 3 notes of 10, 6 coins of 1</title>\n<g class=\"note100\"><rect x=\"10\" y=\"8\" width=\"84\" height=\"40\" rx=\"4\" fill=\"#fecaca\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"52.0\" y=\"34.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹100</text></g>\n<g class=\"note100\"><rect x=\"102\" y=\"8\" width=\"84\" height=\"40\" rx=\"4\" fill=\"#fecaca\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"144.0\" y=\"34.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹100</text></g>\n<g class=\"note100\"><rect x=\"194\" y=\"8\" width=\"84\" height=\"40\" rx=\"4\" fill=\"#fecaca\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"236.0\" y=\"34.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹100</text></g>\n<g class=\"note100\"><rect x=\"286\" y=\"8\" width=\"84\" height=\"40\" rx=\"4\" fill=\"#fecaca\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"328.0\" y=\"34.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹100</text></g>\n<g class=\"note100\"><rect x=\"378\" y=\"8\" width=\"84\" height=\"40\" rx=\"4\" fill=\"#fecaca\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"420.0\" y=\"34.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹100</text></g>\n<g class=\"note100\"><rect x=\"470\" y=\"8\" width=\"84\" height=\"40\" rx=\"4\" fill=\"#fecaca\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"512.0\" y=\"34.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹100</text></g>\n<g class=\"note10\"><rect x=\"10\" y=\"62\" width=\"66\" height=\"32\" rx=\"4\" fill=\"#bbf7d0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"43.0\" y=\"84.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹10</text></g>\n<g class=\"note10\"><rect x=\"84\" y=\"62\" width=\"66\" height=\"32\" rx=\"4\" fill=\"#bbf7d0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"117.0\" y=\"84.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹10</text></g>\n<g class=\"note10\"><rect x=\"158\" y=\"62\" width=\"66\" height=\"32\" rx=\"4\" fill=\"#bbf7d0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"191.0\" y=\"84.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹10</text></g>\n<g class=\"coin1\"><circle cx=\"24.0\" cy=\"122.0\" r=\"14.0\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"24.0\" y=\"127.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">₹1</text></g>\n<g class=\"coin1\"><circle cx=\"60.0\" cy=\"122.0\" r=\"14.0\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"60.0\" y=\"127.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">₹1</text></g>\n<g class=\"coin1\"><circle cx=\"96.0\" cy=\"122.0\" r=\"14.0\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"96.0\" y=\"127.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">₹1</text></g>\n<g class=\"coin1\"><circle cx=\"132.0\" cy=\"122.0\" r=\"14.0\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"132.0\" y=\"127.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">₹1</text></g>\n<g class=\"coin1\"><circle cx=\"168.0\" cy=\"122.0\" r=\"14.0\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"168.0\" y=\"127.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">₹1</text></g>\n<g class=\"coin1\"><circle cx=\"204.0\" cy=\"122.0\" r=\"14.0\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"204.0\" y=\"127.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">₹1</text></g>\n</svg></div>",
    "options": [
      {
        "text": "\\(609\\)",
        "correct": false,
        "feedback": "Chose \\(609\\). It counts each ₹\\(10\\) note as ₹\\(1\\); \\(3\\) notes of ₹\\(10\\) are ₹\\(30\\).",
        "misconceptionId": "G4-MONEY:d19-A"
      },
      {
        "text": "\\(630\\)",
        "correct": false,
        "feedback": "Chose \\(630\\). It leaves out the \\(6\\) coins of ₹\\(1\\).",
        "misconceptionId": "G4-MONEY:d19-B"
      },
      {
        "text": "\\(636\\)",
        "correct": true,
        "feedback": "Correct. \\(6\\) notes of ₹\\(100\\) are ₹\\(600\\), \\(3\\) notes of ₹\\(10\\) are ₹\\(30\\), and the \\(6\\) coins are ₹\\(6\\): ₹\\(636\\) in all."
      },
      {
        "text": "\\(96\\)",
        "correct": false,
        "feedback": "Chose \\(96\\). It counts each ₹\\(100\\) note as ₹\\(10\\); \\(6\\) notes of ₹\\(100\\) are ₹\\(600\\).",
        "misconceptionId": "G4-MONEY:d19-D"
      }
    ],
    "backward": "Adding notes of hundred and ten and coins of one to make a three-digit total using place value, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MONEY:d19-A",
        "description": "Chose \\(609\\)",
        "rootCause": "Money Value Miscounted (Notes and Coins) — It counts each ₹\\(10\\) note as ₹\\(1\\); \\(3\\) notes of ₹\\(10\\) are ₹\\(30\\).",
        "remediation": "Multiply the number of notes or coins by the value of each one, then add the amounts."
      },
      {
        "misconceptionId": "G4-MONEY:d19-B",
        "description": "Chose \\(630\\)",
        "rootCause": "Money Value Miscounted (Notes and Coins) — It leaves out the \\(6\\) coins of ₹\\(1\\).",
        "remediation": "Multiply the number of notes or coins by the value of each one, then add the amounts."
      },
      {
        "misconceptionId": "G4-MONEY:d19-D",
        "description": "Chose \\(96\\)",
        "rootCause": "Money Value Miscounted (Notes and Coins) — It counts each ₹\\(100\\) note as ₹\\(10\\); \\(6\\) notes of ₹\\(100\\) are ₹\\(600\\).",
        "remediation": "Multiply the number of notes or coins by the value of each one, then add the amounts."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "A table shows a counting pattern: term \\(1\\): \\(187\\); term \\(2\\): \\(197\\); term \\(3\\): □; term \\(4\\): \\(217\\); term \\(5\\): \\(227\\). What number goes in the box?",
    "options": [
      {
        "text": "\\(217\\)",
        "correct": false,
        "feedback": "Chose \\(217\\). That is one step too far; the missing term comes just after the term before it.",
        "misconceptionId": "G4-STEPCOUNT:d20-A"
      },
      {
        "text": "\\(207\\)",
        "correct": true,
        "feedback": "Correct. The pattern goes up by \\(10\\) each time, so the missing term is \\(197 + 10 = 207\\)."
      },
      {
        "text": "\\(107\\)",
        "correct": false,
        "feedback": "Chose \\(107\\). A digit is wrong: the carry was forgotten when adding \\(10\\).",
        "misconceptionId": "G4-CARRY:d20-C"
      },
      {
        "text": "\\(187\\)",
        "correct": false,
        "feedback": "Chose \\(187\\). It counts back instead of on; the pattern goes up.",
        "misconceptionId": "G4-STEPCOUNT:d20-D"
      }
    ],
    "backward": "Finding a missing term in a pattern that goes up in tens by adding ten to the term before, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:d20-A",
        "description": "Chose \\(217\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is one step too far; the missing term comes just after the term before it.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-CARRY:d20-C",
        "description": "Chose \\(107\\)",
        "rootCause": "Carry Missed or Doubled When Adding — A digit is wrong: the carry was forgotten when adding \\(10\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:d20-D",
        "description": "Chose \\(187\\)",
        "rootCause": "Counting Pattern Step Misapplied — It counts back instead of on; the pattern goes up.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "What is \\(227\\) rounded to the nearest \\(100\\)?",
    "options": [
      {
        "text": "\\(220\\)",
        "correct": false,
        "feedback": "Chose \\(220\\). That only drops the ones digit; a number rounded to the nearest \\(100\\) ends in \\(00\\).",
        "misconceptionId": "G4-ROUND:d21-A"
      },
      {
        "text": "\\(327\\)",
        "correct": false,
        "feedback": "Chose \\(327\\). It changes the hundreds digit but keeps the tens and ones; a number rounded to the nearest \\(100\\) ends in \\(00\\).",
        "misconceptionId": "G4-ROUND:d21-B"
      },
      {
        "text": "\\(200\\)",
        "correct": true,
        "feedback": "Correct. The tens digit is \\(2\\), so \\(227\\) rounds down to \\(200\\)."
      },
      {
        "text": "\\(230\\)",
        "correct": false,
        "feedback": "Chose \\(230\\). That is \\(227\\) rounded to the nearest \\(10\\); the question asks for the nearest \\(100\\).",
        "misconceptionId": "G4-WRONGQ:d21-D"
      }
    ],
    "backward": "Rounding a three-digit number to the nearest \\(100\\) by looking at the tens digit, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d21-A",
        "description": "Chose \\(220\\)",
        "rootCause": "Rounding or Significant Figures Error — That only drops the ones digit; a number rounded to the nearest \\(100\\) ends in \\(00\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-ROUND:d21-B",
        "description": "Chose \\(327\\)",
        "rootCause": "Rounding or Significant Figures Error — It changes the hundreds digit but keeps the tens and ones; a number rounded to the nearest \\(100\\) ends in \\(00\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-WRONGQ:d21-D",
        "description": "Chose \\(230\\)",
        "rootCause": "Wrong Value Reported — That is \\(227\\) rounded to the nearest \\(10\\); the question asks for the nearest \\(100\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "Use each of the digits \\(8\\), \\(7\\) and \\(1\\) once. What is the largest three-digit number you can make?",
    "options": [
      {
        "text": "\\(178\\)",
        "correct": false,
        "feedback": "Chose \\(178\\). The digits are written smallest first, which makes the smallest number; the largest number starts with the largest digit.",
        "misconceptionId": "G4-DIGITORDER:d22-A"
      },
      {
        "text": "\\(871\\)",
        "correct": true,
        "feedback": "Correct. Put the digits in order from largest to smallest: \\(871\\)."
      },
      {
        "text": "\\(887\\)",
        "correct": false,
        "feedback": "Chose \\(887\\). It uses one digit twice and leaves one digit out; each digit must be used once.",
        "misconceptionId": "G4-CLUE:d22-C"
      },
      {
        "text": "\\(817\\)",
        "correct": false,
        "feedback": "Chose \\(817\\). The last two digits are the wrong way round: the larger one comes first.",
        "misconceptionId": "G4-ROUND:d22-D"
      }
    ],
    "backward": "Making the largest number from three digits by putting the biggest digit in the hundreds place, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DIGITORDER:d22-A",
        "description": "Chose \\(178\\)",
        "rootCause": "Digits Arranged in the Wrong Order — The digits are written smallest first, which makes the smallest number; the largest number starts with the largest digit.",
        "remediation": "For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first."
      },
      {
        "misconceptionId": "G4-CLUE:d22-C",
        "description": "Chose \\(887\\)",
        "rootCause": "Clue Not Checked (Number Puzzle) — It uses one digit twice and leaves one digit out; each digit must be used once.",
        "remediation": "Test your answer against every clue, one at a time, before choosing it."
      },
      {
        "misconceptionId": "G4-ROUND:d22-D",
        "description": "Chose \\(817\\)",
        "rootCause": "Rounding or Significant Figures Error — The last two digits are the wrong way round: the larger one comes first.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "Four stalls at a school fete raised ₹\\(4628\\) (stall \\(1\\)), ₹\\(1653\\) (stall \\(2\\)), ₹\\(8532\\) (stall \\(3\\)), ₹\\(1547\\) (stall \\(4\\)). Which digit is in the tens place of the amount for stall \\(3\\)?",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). That is the digit one place to the left of the tens place.",
        "misconceptionId": "G4-PLACEVALUE:d23-A"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). That is the digit one place to the right of the tens place.",
        "misconceptionId": "G4-PLACEVALUE:d23-B"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). That is the digit from the next row, not the one asked about.",
        "misconceptionId": "G4-WRONGQ:d23-C"
      },
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. The number is \\(8532\\) and its tens digit is \\(3\\)."
      }
    ],
    "backward": "Reading the tens digit of a four-digit amount of money picked out from a list of amounts, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:d23-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is the digit one place to the left of the tens place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:d23-B",
        "description": "Chose \\(2\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is the digit one place to the right of the tens place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-WRONGQ:d23-C",
        "description": "Chose \\(4\\)",
        "rootCause": "Wrong Value Reported — That is the digit from the next row, not the one asked about.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "Start at \\(13\\) and count back in steps of \\(5\\). Which is the first negative number?",
    "options": [
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). Zero is neither negative nor positive, so it cannot be the first negative number; look for the first number below zero.",
        "misconceptionId": "G4-NEGATIVE:d24-A"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). That has the wrong sign; counting back past zero gives a negative number.",
        "misconceptionId": "G4-NEGATIVE:d24-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). That is one step away from the first negative number.",
        "misconceptionId": "G4-NEGATIVE:d24-C"
      },
      {
        "text": "\\(−2\\)",
        "correct": true,
        "feedback": "Correct. The numbers go \\(13\\), \\(8\\), \\(3\\), \\(−2\\); the first negative number is \\(−2\\)."
      }
    ],
    "backward": "Counting back in fives from a two-digit number past zero into negative numbers, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEGATIVE:d24-A",
        "description": "Chose \\(0\\)",
        "rootCause": "Negative Number Error (Temperature) — Zero is neither negative nor positive, so it cannot be the first negative number; look for the first number below zero.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d24-B",
        "description": "Chose \\(2\\)",
        "rootCause": "Negative Number Error (Temperature) — That has the wrong sign; counting back past zero gives a negative number.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:d24-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Negative Number Error (Temperature) — That is one step away from the first negative number.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "Ticket numbers at a village mela go up in a pattern: \\(2415\\), \\(2515\\), □, \\(2715\\), \\(2815\\). What is the missing number?",
    "options": [
      {
        "text": "\\(2525\\)",
        "correct": false,
        "feedback": "Chose \\(2525\\). The step used is only \\(10\\), which is too small; the pattern goes up by \\(100\\) each time.",
        "misconceptionId": "G4-STEPCOUNT:r1-A"
      },
      {
        "text": "\\(2515\\)",
        "correct": false,
        "feedback": "Chose \\(2515\\). That repeats the term before the box; the missing term is one step on from it.",
        "misconceptionId": "G4-STEPCOUNT:r1-B"
      },
      {
        "text": "\\(2615\\)",
        "correct": true,
        "feedback": "Correct. The pattern goes up by \\(100\\) each time, so the missing term is \\(2515 + 100 = 2615\\)."
      },
      {
        "text": "\\(3515\\)",
        "correct": false,
        "feedback": "Chose \\(3515\\). The step used is \\(1000\\), which is too big; the pattern goes up by \\(100\\) each time.",
        "misconceptionId": "G4-STEPCOUNT:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing term in a counting pattern.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEPCOUNT:r1-A",
        "description": "Chose \\(2525\\)",
        "rootCause": "Counting Pattern Step Misapplied — The step used is only \\(10\\), which is too small; the pattern goes up by \\(100\\) each time.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r1-B",
        "description": "Chose \\(2515\\)",
        "rootCause": "Counting Pattern Step Misapplied — That repeats the term before the box; the missing term is one step on from it.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r1-D",
        "description": "Chose \\(3515\\)",
        "rootCause": "Counting Pattern Step Misapplied — The step used is \\(1000\\), which is too big; the pattern goes up by \\(100\\) each time.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "A stadium has \\(8037\\) seats. The number is split into parts: \\(8037 = 8000\\) + □ + \\(7\\). What number goes in the box?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). That is the digit; the part is the digit times its place value, \\(30\\).",
        "misconceptionId": "G4-PLACEVALUE:r2-A"
      },
      {
        "text": "\\(30\\)",
        "correct": true,
        "feedback": "Correct. The digit in the tens place is \\(3\\), so the missing part is \\(30\\)."
      },
      {
        "text": "\\(37\\)",
        "correct": false,
        "feedback": "Chose \\(37\\). That joins the tens and the ones; the \\(7\\) is already shown as its own part, so the missing part is the tens part alone.",
        "misconceptionId": "G4-MISSINGPART:r2-C"
      },
      {
        "text": "\\(8030\\)",
        "correct": false,
        "feedback": "Chose \\(8030\\). That takes away only the ones part; the thousands part is shown too, so it must also be taken away from \\(8037\\).",
        "misconceptionId": "G4-INCOMPLETE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the missing part of a split number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:r2-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is the digit; the part is the digit times its place value, \\(30\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-MISSINGPART:r2-C",
        "description": "Chose \\(37\\)",
        "rootCause": "Missing Part Found With the Wrong Operation — That joins the tens and the ones; the \\(7\\) is already shown as its own part, so the missing part is the tens part alone.",
        "remediation": "The missing part is the total take away the part you know; check by adding it back."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r2-D",
        "description": "Chose \\(8030\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That takes away only the ones part; the thousands part is shown too, so it must also be taken away from \\(8037\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Give \\(2338\\) to the nearest \\(100\\).",
    "options": [
      {
        "text": "\\(2400\\)",
        "correct": false,
        "feedback": "Chose \\(2400\\). It rounds the wrong way: the tens digit is \\(3\\), so the number rounds down.",
        "misconceptionId": "G4-ROUND:r3-A"
      },
      {
        "text": "\\(2300\\)",
        "correct": true,
        "feedback": "Correct. The tens digit is \\(3\\), so \\(2338\\) rounds down to \\(2300\\)."
      },
      {
        "text": "\\(2340\\)",
        "correct": false,
        "feedback": "Chose \\(2340\\). That is \\(2338\\) rounded to the nearest \\(10\\); the question asks for the nearest \\(100\\).",
        "misconceptionId": "G4-WRONGQ:r3-C"
      },
      {
        "text": "\\(2000\\)",
        "correct": false,
        "feedback": "Chose \\(2000\\). That is \\(2338\\) rounded to the nearest \\(1000\\); the question asks for the nearest \\(100\\).",
        "misconceptionId": "G4-WRONGQ:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for rounding to the nearest \\(100\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r3-A",
        "description": "Chose \\(2400\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds the wrong way: the tens digit is \\(3\\), so the number rounds down.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-WRONGQ:r3-C",
        "description": "Chose \\(2340\\)",
        "rootCause": "Wrong Value Reported — That is \\(2338\\) rounded to the nearest \\(10\\); the question asks for the nearest \\(100\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-WRONGQ:r3-D",
        "description": "Chose \\(2000\\)",
        "rootCause": "Wrong Value Reported — That is \\(2338\\) rounded to the nearest \\(1000\\); the question asks for the nearest \\(100\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "Which of these numbers is greater than \\(451\\) and less than \\(510\\)?",
    "options": [
      {
        "text": "\\(494\\)",
        "correct": true,
        "feedback": "Correct. \\(494\\) is greater than \\(451\\) and less than \\(510\\)."
      },
      {
        "text": "\\(451\\)",
        "correct": false,
        "feedback": "Chose \\(451\\). That is the smaller of the two given numbers; it is not between them.",
        "misconceptionId": "G4-ORDER:r4-B"
      },
      {
        "text": "\\(694\\)",
        "correct": false,
        "feedback": "Chose \\(694\\). Its hundreds digit is above that of \\(510\\), so it is greater than \\(510\\).",
        "misconceptionId": "G4-ORDER:r4-C"
      },
      {
        "text": "\\(448\\)",
        "correct": false,
        "feedback": "Chose \\(448\\). \\(448\\) is less than \\(451\\), so it falls below the range; the number must be greater than \\(451\\) and less than \\(510\\).",
        "misconceptionId": "G4-ORDER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the number that fits between two numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ORDER:r4-B",
        "description": "Chose \\(451\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — That is the smaller of the two given numbers; it is not between them.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-ORDER:r4-C",
        "description": "Chose \\(694\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Its hundreds digit is above that of \\(510\\), so it is greater than \\(510\\).",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-ORDER:r4-D",
        "description": "Chose \\(448\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — \\(448\\) is less than \\(451\\), so it falls below the range; the number must be greater than \\(451\\) and less than \\(510\\).",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "Start at \\(17\\) and count back in steps of \\(6\\). Which is the first negative number?",
    "options": [
      {
        "text": "\\(−7\\)",
        "correct": false,
        "feedback": "Chose \\(−7\\). That is one step too far; the first negative number comes just after the last positive number.",
        "misconceptionId": "G4-NEGATIVE:r5-A"
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\). It uses steps of \\(5\\); the steps are \\(6\\).",
        "misconceptionId": "G4-STEPCOUNT:r5-B"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). That is the last positive number, one step before the first negative number.",
        "misconceptionId": "G4-NEGATIVE:r5-C"
      },
      {
        "text": "\\(−1\\)",
        "correct": true,
        "feedback": "Correct. The numbers go \\(17\\), \\(11\\), \\(5\\), \\(−1\\); the first negative number is \\(−1\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting through zero.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-NEGATIVE:r5-A",
        "description": "Chose \\(−7\\)",
        "rootCause": "Negative Number Error (Temperature) — That is one step too far; the first negative number comes just after the last positive number.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r5-B",
        "description": "Chose \\(−3\\)",
        "rootCause": "Counting Pattern Step Misapplied — It uses steps of \\(5\\); the steps are \\(6\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-NEGATIVE:r5-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Negative Number Error (Temperature) — That is the last positive number, one step before the first negative number.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "A cashier's tray in the picture holds notes of ₹\\(100\\), notes of ₹\\(10\\) and coins of ₹\\(1\\). What is the total amount in rupees?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 930 154\" width=\"930\" height=\"154\" role=\"img\" aria-label=\"rupees: 4 notes of 100, 7 notes of 10, 5 coins of 1\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>rupees: 4 notes of 100, 7 notes of 10, 5 coins of 1</title>\n<g class=\"note100\"><rect x=\"10\" y=\"8\" width=\"84\" height=\"40\" rx=\"4\" fill=\"#fecaca\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"52.0\" y=\"34.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹100</text></g>\n<g class=\"note100\"><rect x=\"102\" y=\"8\" width=\"84\" height=\"40\" rx=\"4\" fill=\"#fecaca\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"144.0\" y=\"34.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹100</text></g>\n<g class=\"note100\"><rect x=\"194\" y=\"8\" width=\"84\" height=\"40\" rx=\"4\" fill=\"#fecaca\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"236.0\" y=\"34.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹100</text></g>\n<g class=\"note100\"><rect x=\"286\" y=\"8\" width=\"84\" height=\"40\" rx=\"4\" fill=\"#fecaca\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"328.0\" y=\"34.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹100</text></g>\n<g class=\"note10\"><rect x=\"10\" y=\"62\" width=\"66\" height=\"32\" rx=\"4\" fill=\"#bbf7d0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"43.0\" y=\"84.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹10</text></g>\n<g class=\"note10\"><rect x=\"84\" y=\"62\" width=\"66\" height=\"32\" rx=\"4\" fill=\"#bbf7d0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"117.0\" y=\"84.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹10</text></g>\n<g class=\"note10\"><rect x=\"158\" y=\"62\" width=\"66\" height=\"32\" rx=\"4\" fill=\"#bbf7d0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"191.0\" y=\"84.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹10</text></g>\n<g class=\"note10\"><rect x=\"232\" y=\"62\" width=\"66\" height=\"32\" rx=\"4\" fill=\"#bbf7d0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"265.0\" y=\"84.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹10</text></g>\n<g class=\"note10\"><rect x=\"306\" y=\"62\" width=\"66\" height=\"32\" rx=\"4\" fill=\"#bbf7d0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"339.0\" y=\"84.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹10</text></g>\n<g class=\"note10\"><rect x=\"380\" y=\"62\" width=\"66\" height=\"32\" rx=\"4\" fill=\"#bbf7d0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"413.0\" y=\"84.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹10</text></g>\n<g class=\"note10\"><rect x=\"454\" y=\"62\" width=\"66\" height=\"32\" rx=\"4\" fill=\"#bbf7d0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"487.0\" y=\"84.0\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1f2937\">₹10</text></g>\n<g class=\"coin1\"><circle cx=\"24.0\" cy=\"122.0\" r=\"14.0\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"24.0\" y=\"127.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">₹1</text></g>\n<g class=\"coin1\"><circle cx=\"60.0\" cy=\"122.0\" r=\"14.0\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"60.0\" y=\"127.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">₹1</text></g>\n<g class=\"coin1\"><circle cx=\"96.0\" cy=\"122.0\" r=\"14.0\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"96.0\" y=\"127.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">₹1</text></g>\n<g class=\"coin1\"><circle cx=\"132.0\" cy=\"122.0\" r=\"14.0\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"132.0\" y=\"127.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">₹1</text></g>\n<g class=\"coin1\"><circle cx=\"168.0\" cy=\"122.0\" r=\"14.0\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"168.0\" y=\"127.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">₹1</text></g>\n</svg></div>",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). That adds the number of notes and coins \\((4 + 7 + 5)\\); each note or coin is worth its own amount: ₹\\(100\\), ₹\\(10\\) or ₹\\(1\\).",
        "misconceptionId": "G4-PLACEVALUE:r6-A"
      },
      {
        "text": "\\(475\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\) notes of ₹\\(100\\) are ₹\\(400\\), \\(7\\) notes of ₹\\(10\\) are ₹\\(70\\), and the \\(5\\) coins are ₹\\(5\\): ₹\\(475\\) in all."
      },
      {
        "text": "\\(520\\)",
        "correct": false,
        "feedback": "Chose \\(520\\). It counts each ₹\\(1\\) coin as ₹\\(10\\); \\(5\\) coins of ₹\\(1\\) are ₹\\(5\\).",
        "misconceptionId": "G4-MONEY:r6-C"
      },
      {
        "text": "\\(1105\\)",
        "correct": false,
        "feedback": "Chose \\(1105\\). It counts each ₹\\(10\\) note as ₹\\(100\\); \\(7\\) notes of ₹\\(10\\) are ₹\\(70\\).",
        "misconceptionId": "G4-MONEY:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a total from notes and coins.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:r6-A",
        "description": "Chose \\(16\\)",
        "rootCause": "Place Value Confused (Digit Value) — That adds the number of notes and coins \\((4 + 7 + 5)\\); each note or coin is worth its own amount: ₹\\(100\\), ₹\\(10\\) or ₹\\(1\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-MONEY:r6-C",
        "description": "Chose \\(520\\)",
        "rootCause": "Money Value Miscounted (Notes and Coins) — It counts each ₹\\(1\\) coin as ₹\\(10\\); \\(5\\) coins of ₹\\(1\\) are ₹\\(5\\).",
        "remediation": "Multiply the number of notes or coins by the value of each one, then add the amounts."
      },
      {
        "misconceptionId": "G4-MONEY:r6-D",
        "description": "Chose \\(1105\\)",
        "rootCause": "Money Value Miscounted (Notes and Coins) — It counts each ₹\\(10\\) note as ₹\\(100\\); \\(7\\) notes of ₹\\(10\\) are ₹\\(70\\).",
        "remediation": "Multiply the number of notes or coins by the value of each one, then add the amounts."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "The number line and counting in steps",
    "question": "A counter shows \\(642\\). It is turned back by \\(10\\) each time, \\(4\\) times. What number does it show now?",
    "options": [
      {
        "text": "\\(242\\)",
        "correct": false,
        "feedback": "Chose \\(242\\). It uses steps of \\(100\\), one place to the left of \\(10\\).",
        "misconceptionId": "G4-PLACEVALUE:r7-A"
      },
      {
        "text": "\\(602\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\) steps of \\(10\\) is \\(40\\); \\(642 − 40 = 602\\)."
      },
      {
        "text": "\\(592\\)",
        "correct": false,
        "feedback": "Chose \\(592\\). That is \\(5\\) steps back; only \\(4\\) are needed.",
        "misconceptionId": "G4-STEPCOUNT:r7-C"
      },
      {
        "text": "\\(682\\)",
        "correct": false,
        "feedback": "Chose \\(682\\). It counts forward; the question asks to count back.",
        "misconceptionId": "G4-WRONGQ:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting back in steps.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:r7-A",
        "description": "Chose \\(242\\)",
        "rootCause": "Place Value Confused (Digit Value) — It uses steps of \\(100\\), one place to the left of \\(10\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-STEPCOUNT:r7-C",
        "description": "Chose \\(592\\)",
        "rootCause": "Counting Pattern Step Misapplied — That is \\(5\\) steps back; only \\(4\\) are needed.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G4-WRONGQ:r7-D",
        "description": "Chose \\(682\\)",
        "rootCause": "Wrong Value Reported — It counts forward; the question asks to count back.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Negative numbers and temperature",
    "question": "The temperatures in four towns are \\(−2\\), \\(2\\), \\(−1\\) and \\(−7\\) degrees Celsius. Which is the coldest temperature?",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). That is the warmest of the four; the question asks for the coldest.",
        "misconceptionId": "G4-WRONGQ:r8-A"
      },
      {
        "text": "\\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\). That is the second coldest of the four, not the coldest; compare it with the number that is colder still.",
        "misconceptionId": "G4-NEGATIVE:r8-B"
      },
      {
        "text": "\\(−7\\)",
        "correct": true,
        "feedback": "Correct. On a number line the numbers go \\(−7\\), \\(−2\\), \\(−1\\), \\(2\\) from left to right, so the coldest is \\(−7\\)."
      },
      {
        "text": "\\(−1\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\). A negative number with a smaller digit is closer to zero, so it is warmer, not colder.",
        "misconceptionId": "G4-NEGATIVE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing numbers below zero.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:r8-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Wrong Value Reported — That is the warmest of the four; the question asks for the coldest.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-NEGATIVE:r8-B",
        "description": "Chose \\(−2\\)",
        "rootCause": "Negative Number Error (Temperature) — That is the second coldest of the four, not the coldest; compare it with the number that is colder still.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      },
      {
        "misconceptionId": "G4-NEGATIVE:r8-D",
        "description": "Chose \\(−1\\)",
        "rootCause": "Negative Number Error (Temperature) — A negative number with a smaller digit is closer to zero, so it is warmer, not colder.",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Partitioning and building numbers",
    "question": "A lock code uses the digits \\(4\\), \\(9\\) and \\(6\\), each once. What is the largest three-digit code you can make?",
    "options": [
      {
        "text": "\\(964\\)",
        "correct": true,
        "feedback": "Correct. Put the digits in order from largest to smallest: \\(964\\)."
      },
      {
        "text": "\\(694\\)",
        "correct": false,
        "feedback": "Chose \\(694\\). The first two digits are the wrong way round: the largest digit belongs in the greatest place.",
        "misconceptionId": "G4-ROUND:r9-B"
      },
      {
        "text": "\\(496\\)",
        "correct": false,
        "feedback": "Chose \\(496\\). The digits are written in the order they are given; the largest number needs them in order from largest to smallest.",
        "misconceptionId": "G4-DIGITORDER:r9-C"
      },
      {
        "text": "\\(946\\)",
        "correct": false,
        "feedback": "Chose \\(946\\). The last two digits are the wrong way round: the larger one comes first.",
        "misconceptionId": "G4-ROUND:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for making the largest number from digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r9-B",
        "description": "Chose \\(694\\)",
        "rootCause": "Rounding or Significant Figures Error — The first two digits are the wrong way round: the largest digit belongs in the greatest place.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-DIGITORDER:r9-C",
        "description": "Chose \\(496\\)",
        "rootCause": "Digits Arranged in the Wrong Order — The digits are written in the order they are given; the largest number needs them in order from largest to smallest.",
        "remediation": "For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first."
      },
      {
        "misconceptionId": "G4-ROUND:r9-D",
        "description": "Chose \\(946\\)",
        "rootCause": "Rounding or Significant Figures Error — The last two digits are the wrong way round: the larger one comes first.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Number puzzles and mixed problems",
    "question": "Bags of rice sold by four shops in a month: shop A: \\(6274\\); shop B: \\(3951\\); shop C: \\(7408\\); shop D: \\(2186\\). What is the digit in the hundreds place for shop C?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). That is the digit one place to the left of the hundreds place.",
        "misconceptionId": "G4-PLACEVALUE:r10-A"
      },
      {
        "text": "\\(400\\)",
        "correct": false,
        "feedback": "Chose \\(400\\). That is the value of the digit; the question asks for the digit itself.",
        "misconceptionId": "G4-WRONGQ:r10-B"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). That is the digit in the ones place; the hundreds place is two places to the left of it.",
        "misconceptionId": "G4-PLACEVALUE:r10-C"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. The number is \\(7408\\) and its hundreds digit is \\(4\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a digit from a table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:r10-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is the digit one place to the left of the hundreds place.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-WRONGQ:r10-B",
        "description": "Chose \\(400\\)",
        "rootCause": "Wrong Value Reported — That is the value of the digit; the question asks for the digit itself.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:r10-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Place Value Confused (Digit Value) — That is the digit in the ones place; the hundreds place is two places to the left of it.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Four shops sold \\(589\\), \\(742\\), \\(435\\) and \\(748\\) notebooks. Which of these numbers is the greatest?",
    "options": [
      {
        "text": "\\(742\\)",
        "correct": false,
        "feedback": "Chose \\(742\\). It matches \\(748\\) in the hundreds and the tens, but \\(2\\) ones is fewer than \\(8\\) ones, so \\(748\\) is greater.",
        "misconceptionId": "G4-OTHER:r11-A"
      },
      {
        "text": "\\(589\\)",
        "correct": false,
        "feedback": "Chose \\(589\\). It has the largest digit sum, but the digit sum does not decide which number is greater; compare the greatest places first.",
        "misconceptionId": "G4-ORDER:r11-B"
      },
      {
        "text": "\\(748\\)",
        "correct": true,
        "feedback": "Correct. Compare digit counts, then digits from the left: \\(748\\) is the greatest."
      },
      {
        "text": "\\(435\\)",
        "correct": false,
        "feedback": "Chose \\(435\\). That is the smallest of the four; the question asks for the greatest.",
        "misconceptionId": "G4-WRONGQ:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the greatest of four numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r11-A",
        "description": "Chose \\(742\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — It matches \\(748\\) in the hundreds and the tens, but \\(2\\) ones is fewer than \\(8\\) ones, so \\(748\\) is greater.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-ORDER:r11-B",
        "description": "Chose \\(589\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — It has the largest digit sum, but the digit sum does not decide which number is greater; compare the greatest places first.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G4-WRONGQ:r11-D",
        "description": "Chose \\(435\\)",
        "rootCause": "Wrong Value Reported — That is the smallest of the four; the question asks for the greatest.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Reading, writing and place value",
    "question": "A library has \\(4273\\) books. What is the value of the digit \\(2\\) in this number?",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). \\(2\\) is the digit itself; the digit \\(2\\) is in the hundreds place, so it stands for \\(2\\) hundreds, not \\(2\\).",
        "misconceptionId": "G4-PLACEVALUE:r12-A"
      },
      {
        "text": "\\(2000\\)",
        "correct": false,
        "feedback": "Chose \\(2000\\). That has one zero too many: the \\(2\\) is in the hundreds place, so it has \\(2\\) zeros after it.",
        "misconceptionId": "G4-PLACEVALUE:r12-B"
      },
      {
        "text": "\\(200\\)",
        "correct": true,
        "feedback": "Correct. The digit \\(2\\) is in the hundreds place, so it stands for \\(2\\) hundreds, which is \\(200\\)."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). That has one zero too few: the \\(2\\) is in the hundreds place, so it has \\(2\\) zeros after it.",
        "misconceptionId": "G4-PLACEVALUE:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the value of a digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PLACEVALUE:r12-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Place Value Confused (Digit Value) — \\(2\\) is the digit itself; the digit \\(2\\) is in the hundreds place, so it stands for \\(2\\) hundreds, not \\(2\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:r12-B",
        "description": "Chose \\(2000\\)",
        "rootCause": "Place Value Confused (Digit Value) — That has one zero too many: the \\(2\\) is in the hundreds place, so it has \\(2\\) zeros after it.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G4-PLACEVALUE:r12-D",
        "description": "Chose \\(20\\)",
        "rootCause": "Place Value Confused (Digit Value) — That has one zero too few: the \\(2\\) is in the hundreds place, so it has \\(2\\) zeros after it.",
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
  title: "Numbers and Place Value — Core Fluency",
  subtitle: "Grade 4 · Level 1 · Core Fluency",
  description: "Reading, writing and place value, partitioning and building numbers, comparing, ordering and rounding, the number line and counting in steps, and negative numbers and temperature — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: reading and writing numbers, place value, building numbers from digits, comparing and rounding, the number line, and numbers below zero. Write your working on paper before you choose. Numbers with five or more digits are written in the Indian style, with commas like 25,000 and 2,50,000.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
