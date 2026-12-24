// Length, Mass and Capacity — Grade 4, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch07-level-3.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch7LengthMassCapacityL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-7-length-mass-capacity";
const CHAPTER_NAME = "Length, Mass and Capacity";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Length",
  "C2": "Mass",
  "C3": "Capacity",
  "C4": "Converting between units",
  "C5": "Reading, ordering and rounding measurements",
  "C6": "Measure problems"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Length",
    "question": "A tailor has a roll of cloth that is \\(20\\) metres long. He cuts one piece of \\(4\\) metres, one piece of \\(5\\) metres and one piece of \\(6\\) metres. How much cloth is left on the roll?",
    "options": [
      {
        "text": "\\(15\\) metres",
        "correct": false,
        "feedback": "Chose \\(15\\) metres. Added \\(4 + 5 + 6\\) to find the cloth cut, then stopped before taking it from the roll. \\(20 − 15 = 5\\) m.",
        "misconceptionId": "G4-STOPPED:w1-A"
      },
      {
        "text": "\\(11\\) metres",
        "correct": false,
        "feedback": "Chose \\(11\\) metres. Took \\(4\\) and \\(5\\) away from \\(20\\) and left out the \\(6\\) metre piece. \\(20 − 4 − 5 = 11\\), but all three cuts must go: \\(20 − 15 = 5\\) m.",
        "misconceptionId": "G4-INCOMPLETE:w1-B"
      },
      {
        "text": "\\(5\\) metres",
        "correct": true,
        "feedback": "Correct. The cuts are \\(4 + 5 + 6 = 15\\) m, and \\(20 − 15 = 5\\) m."
      },
      {
        "text": "\\(14\\) metres",
        "correct": false,
        "feedback": "Chose \\(14\\) metres. Took away only the last piece, \\(20 − 6 = 14\\), and left out the first two cuts. All three cuts total \\(15\\), so \\(20 − 15 = 5\\) m.",
        "misconceptionId": "G4-INCOMPLETE:w1-D"
      }
    ],
    "retryHint": "First find how much cloth was cut in all, then compare that with the length of the roll.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:w1-A",
        "description": "Chose \\(15\\) metres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added \\(4 + 5 + 6\\) to find the cloth cut, then stopped before taking it from the roll.",
        "remediation": "\\(20 − 15 = 5\\) m."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w1-B",
        "description": "Chose \\(11\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(4\\) and \\(5\\) away from \\(20\\) and left out the \\(6\\) metre piece.",
        "remediation": "\\(20 − 4 − 5 = 11\\), but all three cuts must go: \\(20 − 15 = 5\\) m."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w1-D",
        "description": "Chose \\(14\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the last piece, \\(20 − 6 = 14\\), and left out the first two cuts.",
        "remediation": "All three cuts total \\(15\\), so \\(20 − 15 = 5\\) m."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A milkman's can holds \\(2.5\\) litres of milk. Which statement is true?",
    "options": [
      {
        "text": "The can holds \\(250\\) millilitres.",
        "correct": false,
        "feedback": "Chose \\(250\\) millilitres. Shifted the point in \\(2.5\\) only two places, so the can seems nearly empty. Three places are needed: \\(2.5 × 10 = 25\\) and \\(25 × 100 = 2500\\).",
        "misconceptionId": "G4-INCOMPLETE:w2-A"
      },
      {
        "text": "The can holds \\(25\\,000\\) millilitres.",
        "correct": false,
        "feedback": "Chose \\(25\\,000\\) millilitres. Followed \\(2.5 × 10 = 25\\) with × \\(1000\\) for the litres, which counts the ten twice. The second step is \\(25 × 100 = 2500\\).",
        "misconceptionId": "G4-UNITCONV:w2-B"
      },
      {
        "text": "The can holds \\(25\\) millilitres.",
        "correct": false,
        "feedback": "Chose \\(25\\) millilitres. Multiplied \\(2.5\\) by \\(10\\) and stopped, which removes the point but is only the first step. \\(25 × 100 = 2500\\).",
        "misconceptionId": "G4-UNITCONV:w2-C"
      },
      {
        "text": "The can holds \\(2500\\) millilitres.",
        "correct": true,
        "feedback": "Correct. \\(1\\) litre is \\(1000\\) millilitres, so \\(2.5 × 10 = 25\\) and \\(25 × 100 = 2500\\)."
      }
    ],
    "retryHint": "Change the litres to millilitres first, then compare the result with each statement.",
    "backward": "Multiplying a decimal by \\(10\\) and by \\(100\\), from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w2-A",
        "description": "Chose The can holds \\(250\\) millilitres.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Shifted the point in \\(2.5\\) only two places, so the can seems nearly empty.",
        "remediation": "Three places are needed: \\(2.5 × 10 = 25\\) and \\(25 × 100 = 2500\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:w2-B",
        "description": "Chose The can holds \\(25\\,000\\) millilitres.",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — 000\\) millilitres.",
        "remediation": "Followed \\(2.5 × 10 = 25\\) with × \\(1000\\) for the litres, which counts the ten twice. The second step is \\(25 × 100 = 2500\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:w2-C",
        "description": "Chose The can holds \\(25\\) millilitres.",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(2.5\\) by \\(10\\) and stopped, which removes the point but is only the first step.",
        "remediation": "\\(25 × 100 = 2500\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "A parcel has a total mass of \\(850\\) grams. It holds a book of \\(350\\) grams, a box of \\(280\\) grams and a wooden toy. What is the mass of the wooden toy?",
    "options": [
      {
        "text": "\\(220\\) grams",
        "correct": true,
        "feedback": "Correct. The book and the box are \\(350 + 280 = 630\\) grams, so the toy is \\(850 − 630 = 220\\) grams."
      },
      {
        "text": "\\(570\\) grams",
        "correct": false,
        "feedback": "Chose \\(570\\) grams. Took away only the box from the total, \\(850 − 280 = 570\\). The book is in the parcel too, so \\(350 + 280 = 630\\) and \\(850 − 630 = 220\\).",
        "misconceptionId": "G4-INCOMPLETE:w3-B"
      },
      {
        "text": "\\(630\\) grams",
        "correct": false,
        "feedback": "Chose \\(630\\) grams. Added the book and the box, \\(350 + 280 = 630\\), and stopped. That is the mass of the two things, and the toy is \\(850 − 630 = 220\\).",
        "misconceptionId": "G4-STOPPED:w3-C"
      },
      {
        "text": "\\(500\\) grams",
        "correct": false,
        "feedback": "Chose \\(500\\) grams. Took away only the book from the total, \\(850 − 350 = 500\\). The box is in the parcel too, so \\(350 + 280 = 630\\) and \\(850 − 630 = 220\\).",
        "misconceptionId": "G4-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Add the masses you know, then take that sum away from the total mass of the parcel.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w3-B",
        "description": "Chose \\(570\\) grams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the box from the total, \\(850 − 280 = 570\\).",
        "remediation": "The book is in the parcel too, so \\(350 + 280 = 630\\) and \\(850 − 630 = 220\\)."
      },
      {
        "misconceptionId": "G4-STOPPED:w3-C",
        "description": "Chose \\(630\\) grams",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the book and the box, \\(350 + 280 = 630\\), and stopped.",
        "remediation": "That is the mass of the two things, and the toy is \\(850 − 630 = 220\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w3-D",
        "description": "Chose \\(500\\) grams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the book from the total, \\(850 − 350 = 500\\).",
        "remediation": "The box is in the parcel too, so \\(350 + 280 = 630\\) and \\(850 − 630 = 220\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "Dial A and dial B, the dials shown, are two kitchen weighing machines. What is the greater of the two readings?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 528 310\" width=\"528\" height=\"310\" role=\"img\" aria-label=\"Two round weighing dials, side by side, labelled A on the left and B on the right; dial A's scale is one full turn of 250 grams in 10 equal steps, counted clockwise from the 0 at the top, with a number printed at every 2 steps, and the needle is to be read from the dial; dial B's scale is one full turn of 1000 grams in 10 equal steps, counted clockwise from the 0 at the top, with a number printed at every 2 steps, and the needle is to be read from the dial\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two round weighing dials, side by side, labelled A on the left and B on the right; dial A's scale is one full turn of 250 grams in 10 equal steps, counted clockwise from the 0 at the top, with a number printed at every 2 steps, and the needle is to be read from the dial; dial B's scale is one full turn of 1000 grams in 10 equal steps, counted clockwise from the 0 at the top, with a number printed at every 2 steps, and the needle is to be read from the dial</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"528\" height=\"310\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-dial\" data-fig=\"A\">\n<circle class=\"face\" cx=\"128.00\" cy=\"158.00\" r=\"122\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"128.00\" y1=\"92.00\" x2=\"128.00\" y2=\"70.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"173.85\" y1=\"94.90\" x2=\"179.73\" y2=\"86.81\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"190.77\" y1=\"137.60\" x2=\"211.69\" y2=\"130.81\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"202.18\" y1=\"182.10\" x2=\"211.69\" y2=\"185.19\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"166.79\" y1=\"211.40\" x2=\"179.73\" y2=\"229.19\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"128.00\" y1=\"236.00\" x2=\"128.00\" y2=\"246.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"89.21\" y1=\"211.40\" x2=\"76.27\" y2=\"229.19\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"53.82\" y1=\"182.10\" x2=\"44.31\" y2=\"185.19\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"65.23\" y1=\"137.60\" x2=\"44.31\" y2=\"130.81\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"82.15\" y1=\"94.90\" x2=\"76.27\" y2=\"86.81\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<text class=\"numeral\" x=\"128.00\" y=\"58.90\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"226.91\" y=\"130.76\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">50</text>\n<text class=\"numeral\" x=\"189.13\" y=\"247.04\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">100</text>\n<text class=\"numeral\" x=\"66.87\" y=\"247.04\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">150</text>\n<text class=\"numeral\" x=\"29.09\" y=\"130.76\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">200</text>\n<line class=\"needle-edge\" x1=\"138.58\" y1=\"172.56\" x2=\"78.63\" y2=\"90.04\" stroke=\"#111314\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"needle\" x1=\"138.58\" y1=\"172.56\" x2=\"78.63\" y2=\"90.04\" stroke=\"#66629c\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n<circle class=\"hub\" cx=\"128.00\" cy=\"158.00\" r=\"7\" fill=\"#111314\"/>\n<text class=\"unit\" x=\"128.00\" y=\"304.00\" text-anchor=\"middle\" font-size=\"15\" fill=\"#111314\">grams</text>\n<text class=\"label\" x=\"128.00\" y=\"24.00\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">A</text>\n</g>\n<g class=\"fig fig-dial\" data-fig=\"B\">\n<circle class=\"face\" cx=\"400.00\" cy=\"158.00\" r=\"122\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"400.00\" y1=\"92.00\" x2=\"400.00\" y2=\"70.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"445.85\" y1=\"94.90\" x2=\"451.73\" y2=\"86.81\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"462.77\" y1=\"137.60\" x2=\"483.69\" y2=\"130.81\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"474.18\" y1=\"182.10\" x2=\"483.69\" y2=\"185.19\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"438.79\" y1=\"211.40\" x2=\"451.73\" y2=\"229.19\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"400.00\" y1=\"236.00\" x2=\"400.00\" y2=\"246.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"361.21\" y1=\"211.40\" x2=\"348.27\" y2=\"229.19\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"325.82\" y1=\"182.10\" x2=\"316.31\" y2=\"185.19\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"337.23\" y1=\"137.60\" x2=\"316.31\" y2=\"130.81\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"354.15\" y1=\"94.90\" x2=\"348.27\" y2=\"86.81\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<text class=\"numeral\" x=\"400.00\" y=\"58.90\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"498.91\" y=\"130.76\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">200</text>\n<text class=\"numeral\" x=\"461.13\" y=\"247.04\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">400</text>\n<text class=\"numeral\" x=\"338.87\" y=\"247.04\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">600</text>\n<text class=\"numeral\" x=\"301.09\" y=\"130.76\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">800</text>\n<line class=\"needle-edge\" x1=\"382.88\" y1=\"152.44\" x2=\"479.89\" y2=\"183.96\" stroke=\"#111314\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"needle\" x1=\"382.88\" y1=\"152.44\" x2=\"479.89\" y2=\"183.96\" stroke=\"#66629c\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n<circle class=\"hub\" cx=\"400.00\" cy=\"158.00\" r=\"7\" fill=\"#111314\"/>\n<text class=\"unit\" x=\"400.00\" y=\"304.00\" text-anchor=\"middle\" font-size=\"15\" fill=\"#111314\">grams</text>\n<text class=\"label\" x=\"400.00\" y=\"24.00\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(225\\) grams",
        "correct": false,
        "feedback": "Chose \\(225\\) grams. Compared the step counts \\(9\\) and \\(3\\) and picked dial A because \\(9\\) is more, without finding each reading. Dial B's steps are larger: \\(3 × 100 = 300\\), which beats \\(9 × 25 = 225\\).",
        "misconceptionId": "G4-INSTRUMENT:w4-A"
      },
      {
        "text": "\\(300\\) grams",
        "correct": true,
        "feedback": "Correct. Dial A: \\(250 ÷ 10 = 25\\), \\(9 × 25 = 225\\) g. Dial B: \\(1000 ÷ 10 = 100\\), \\(3 × 100 = 300\\) g. The greater is \\(300\\) g."
      },
      {
        "text": "\\(400\\) grams",
        "correct": false,
        "feedback": "Chose \\(400\\) grams. Counted the marks from the \\(0\\) up to dial B's needle as \\(4\\) and multiplied \\(4 × 100 = 400\\), but the needle is \\(3\\) steps from the \\(0\\). \\(3 × 100 = 300\\).",
        "misconceptionId": "G4-INSTRUMENT:w4-C"
      },
      {
        "text": "\\(200\\) grams",
        "correct": false,
        "feedback": "Chose \\(200\\) grams. Read the printed number just before dial B's needle, \\(200\\), and did not count the step past it. The needle is \\(3\\) steps up, so \\(3 × 100 = 300\\), which is greater than \\(225\\).",
        "misconceptionId": "G4-INSTRUMENT:w4-D"
      }
    ],
    "retryHint": "Find the size of one step on each scale first, then read each needle on its own.",
    "backward": "Reading a simple scale, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INSTRUMENT:w4-A",
        "description": "Chose \\(225\\) grams",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Compared the step counts \\(9\\) and \\(3\\) and picked dial A because \\(9\\) is more, without finding each reading.",
        "remediation": "Dial B's steps are larger: \\(3 × 100 = 300\\), which beats \\(9 × 25 = 225\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:w4-C",
        "description": "Chose \\(400\\) grams",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted the marks from the \\(0\\) up to dial B's needle as \\(4\\) and multiplied \\(4 × 100 = 400\\), but the needle is \\(3\\) steps from the \\(0\\).",
        "remediation": "\\(3 × 100 = 300\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:w4-D",
        "description": "Chose \\(200\\) grams",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Read the printed number just before dial B's needle, \\(200\\), and did not count the step past it.",
        "remediation": "The needle is \\(3\\) steps up, so \\(3 × 100 = 300\\), which is greater than \\(225\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "A water drum holds \\(120\\) litres. A bucket holds \\(10\\) litres. How many bucketfuls fill the drum?",
    "options": [
      {
        "text": "\\(130\\) bucketfuls",
        "correct": false,
        "feedback": "Chose \\(130\\) bucketfuls. Added the bucket to the drum, \\(120 + 10 = 130\\), instead of dividing the drum into buckets.",
        "misconceptionId": "G4-OPSWAP:w5-A"
      },
      {
        "text": "\\(110\\) bucketfuls",
        "correct": false,
        "feedback": "Chose \\(110\\) bucketfuls. Subtracted the bucket from the drum, \\(120 − 10 = 110\\), instead of dividing the drum into buckets.",
        "misconceptionId": "G4-OPSWAP:w5-B"
      },
      {
        "text": "\\(12\\) bucketfuls",
        "correct": true,
        "feedback": "Correct. Share the drum into buckets, \\(120 ÷ 10 = 12\\) bucketfuls."
      },
      {
        "text": "\\(1200\\) bucketfuls",
        "correct": false,
        "feedback": "Chose \\(1200\\) bucketfuls. Multiplied the two capacities, \\(120 × 10 = 1200\\), instead of dividing the drum into buckets.",
        "misconceptionId": "G4-OPSWAP:w5-D"
      }
    ],
    "retryHint": "Ask how many buckets of the same size fit into the drum, then divide the drum's litres by the bucket's litres.",
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w5-A",
        "description": "Chose \\(130\\) bucketfuls",
        "rootCause": "Wrong Operation Substituted — Added the bucket to the drum, \\(120 + 10 = 130\\), instead of dividing the drum into buckets.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OPSWAP:w5-B",
        "description": "Chose \\(110\\) bucketfuls",
        "rootCause": "Wrong Operation Substituted — Subtracted the bucket from the drum, \\(120 − 10 = 110\\), instead of dividing the drum into buckets.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OPSWAP:w5-D",
        "description": "Chose \\(1200\\) bucketfuls",
        "rootCause": "Wrong Operation Substituted — Multiplied the two capacities, \\(120 × 10 = 1200\\), instead of dividing the drum into buckets.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "At a post office counter, a letter up to \\(20\\) grams costs ₹ \\(5\\). Each further \\(10\\) grams costs ₹ \\(2\\) more. How much does a letter of \\(40\\) grams cost?",
    "options": [
      {
        "text": "₹ \\(13\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(13\\). Added ₹ \\(5\\) to \\(4 × 2 = 8\\), counting four steps of \\(10\\) grams, but the first \\(20\\) grams are already paid by the ₹ \\(5\\), so only \\(2\\) steps are extra and \\(5 + 2 × 2 = 9\\).",
        "misconceptionId": "G4-INCOMPLETE:w6-A"
      },
      {
        "text": "₹ \\(8\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(8\\). Multiplied \\(4\\) by \\(2\\) for the four tens in \\(40\\) grams and left out the first ₹ \\(5\\), so the total is \\(5 + 2 × 2 = 9\\).",
        "misconceptionId": "G4-INCOMPLETE:w6-B"
      },
      {
        "text": "₹ \\(7\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(7\\). Added only one further step, \\(5 + 2 = 7\\), but \\(20\\) grams over means two steps of \\(10\\) grams, so \\(5 + 2 × 2 = 9\\).",
        "misconceptionId": "G4-INCOMPLETE:w6-C"
      },
      {
        "text": "₹ \\(9\\)",
        "correct": true,
        "feedback": "Correct. Further grams: \\(40 − 20 = 20\\); \\(20 ÷ 10 = 2\\) steps of \\(10\\) grams; \\(2 × 2 = 4\\); add the first ₹ \\(5\\): \\(5 + 4 = 9\\)."
      }
    ],
    "retryHint": "Take away the first \\(20\\) grams, count how many steps of \\(10\\) grams are left, then add the cost of those steps to the first price.",
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w6-A",
        "description": "Chose ₹ \\(13\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added ₹ \\(5\\) to \\(4 × 2 = 8\\), counting four steps of \\(10\\) grams, but the first \\(20\\) grams are already paid by the ₹ \\(5\\), so only \\(2\\) steps are extra and \\(5 + 2 × 2 = 9\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w6-B",
        "description": "Chose ₹ \\(8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(4\\) by \\(2\\) for the four tens in \\(40\\) grams and left out the first ₹ \\(5\\), so the total is \\(5 + 2 × 2 = 9\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w6-C",
        "description": "Chose ₹ \\(7\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only one further step, \\(5 + 2 = 7\\), but \\(20\\) grams over means two steps of \\(10\\) grams, so \\(5 + 2 × 2 = 9\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "A medicine bottle holds \\(150\\) millilitres. A nurse has used \\(30\\) millilitres. The rest is given in spoonfuls of \\(5\\) millilitres. How many spoonfuls are left?",
    "options": [
      {
        "text": "\\(24\\) spoonfuls",
        "correct": true,
        "feedback": "Correct. \\(150 − 30 = 120\\) ml left, then \\(120 ÷ 5 = 24\\) spoonfuls."
      },
      {
        "text": "\\(6\\) spoonfuls",
        "correct": false,
        "feedback": "Chose \\(6\\) spoonfuls. Divided only the used amount, \\(30 ÷ 5 = 6\\), instead of the amount that is left.",
        "misconceptionId": "G4-INCOMPLETE:w7-B"
      },
      {
        "text": "\\(30\\) spoonfuls",
        "correct": false,
        "feedback": "Chose \\(30\\) spoonfuls. Divided the full \\(150\\) by \\(5\\), \\(150 ÷ 5 = 30\\), and left out the \\(30\\) millilitres already used.",
        "misconceptionId": "G4-INCOMPLETE:w7-C"
      },
      {
        "text": "\\(115\\) spoonfuls",
        "correct": false,
        "feedback": "Chose \\(115\\) spoonfuls. Took the spoon size away from what is left, \\(120 − 5 = 115\\), instead of dividing \\(120\\) into spoonfuls of \\(5\\).",
        "misconceptionId": "G4-OPSWAP:w7-D"
      }
    ],
    "retryHint": "Find how much medicine is left first, then divide that amount by the size of one spoon.",
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w7-B",
        "description": "Chose \\(6\\) spoonfuls",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the used amount, \\(30 ÷ 5 = 6\\), instead of the amount that is left.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w7-C",
        "description": "Chose \\(30\\) spoonfuls",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the full \\(150\\) by \\(5\\), \\(150 ÷ 5 = 30\\), and left out the \\(30\\) millilitres already used.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OPSWAP:w7-D",
        "description": "Chose \\(115\\) spoonfuls",
        "rootCause": "Wrong Operation Substituted — Took the spoon size away from what is left, \\(120 − 5 = 115\\), instead of dividing \\(120\\) into spoonfuls of \\(5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "The airline's limit for a hand bag is \\(5000\\) grams. Isha packs a laptop of \\(2.5\\) kilograms, a lunch box of \\(1800\\) grams and books of \\(2200\\) grams. By how many grams is the hand bag over the limit?",
    "options": [
      {
        "text": "\\(6500\\) grams",
        "correct": false,
        "feedback": "Chose \\(6500\\) grams. Added \\(2500\\), \\(1800\\) and \\(2200\\) to get \\(6500\\) and stopped, but the question asks how far over the limit, so \\(6500 − 5000 = 1500\\).",
        "misconceptionId": "G4-WRONGQ:w8-A"
      },
      {
        "text": "\\(1500\\) grams",
        "correct": true,
        "feedback": "Correct. Laptop: \\(2.5\\) kg = \\(2500\\) g (× \\(10\\), then × \\(100\\)); total: \\(2500 + 1800 + 2200 = 6500\\); over: \\(6500 − 5000 = 1500\\)."
      },
      {
        "text": "\\(1000\\) grams",
        "correct": false,
        "feedback": "Chose \\(1000\\) grams. Rounded \\(2.5\\) kilograms down to \\(2\\) kilograms, so \\(2000 + 1800 + 2200 = 6000\\) and \\(6000 − 5000 = 1000\\), but \\(2.5\\) kilograms is \\(2500\\) grams, giving \\(1500\\).",
        "misconceptionId": "G4-UNITCONV:w8-C"
      },
      {
        "text": "\\(2000\\) grams",
        "correct": false,
        "feedback": "Chose \\(2000\\) grams. Rounded \\(2.5\\) kilograms up to \\(3\\) kilograms, so \\(3000 + 1800 + 2200 = 7000\\) and \\(7000 − 5000 = 2000\\), but \\(2.5\\) kilograms is \\(2500\\) grams, giving \\(1500\\).",
        "misconceptionId": "G4-ROUND:w8-D"
      }
    ],
    "retryHint": "Change the kilograms to grams first, add all three masses, then take away the limit.",
    "backward": "Multiplying a decimal by \\(10\\) and by \\(100\\), from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:w8-A",
        "description": "Chose \\(6500\\) grams",
        "rootCause": "Wrong Value Reported — Added \\(2500\\), \\(1800\\) and \\(2200\\) to get \\(6500\\) and stopped, but the question asks how far over the limit, so \\(6500 − 5000 = 1500\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-UNITCONV:w8-C",
        "description": "Chose \\(1000\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Rounded \\(2.5\\) kilograms down to \\(2\\) kilograms, so \\(2000 + 1800 + 2200 = 6000\\) and \\(6000 − 5000 = 1000\\), but \\(2.5\\) kilograms is \\(2500\\) grams, giving \\(1500\\).",
        "remediation": "1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1000 g, 1 litre = 1000 ml: change every amount to the smaller unit before working."
      },
      {
        "misconceptionId": "G4-ROUND:w8-D",
        "description": "Chose \\(2000\\) grams",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(2.5\\) kilograms up to \\(3\\) kilograms, so \\(3000 + 1800 + 2200 = 7000\\) and \\(7000 − 5000 = 2000\\), but \\(2.5\\) kilograms is \\(2500\\) grams, giving \\(1500\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Length",
    "question": "Neha draws a line AB that is \\(28\\) millimetres long. Line CD is twice as long as AB. Line EF is \\(4\\) millimetres shorter than CD. How much longer is EF than AB?",
    "options": [
      {
        "text": "\\(52\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(52\\) millimetres. Found the length of EF, \\(28 × 2 = 56\\) and \\(56 − 4 = 52\\), but never took away AB. \\(52 − 28 = 24\\) mm.",
        "misconceptionId": "G4-STOPPED:d1-A"
      },
      {
        "text": "\\(24\\) millimetres",
        "correct": true,
        "feedback": "Correct. CD = \\(28 × 2 = 56\\) mm, EF = \\(56 − 4 = 52\\) mm, and \\(52 − 28 = 24\\) mm."
      },
      {
        "text": "\\(80\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(80\\) millimetres. Added EF and AB, \\(52 + 28 = 80\\), instead of taking one from the other. \\(52 − 28 = 24\\) mm.",
        "misconceptionId": "G4-WRONGOP:d1-C"
      },
      {
        "text": "\\(28\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(28\\) millimetres. Took AB away from CD, \\(56 − 28 = 28\\), using CD where EF is asked about. EF is \\(52\\) mm, and \\(52 − 28 = 24\\) mm.",
        "misconceptionId": "G4-OTHER:d1-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d1-A",
        "description": "Chose \\(52\\) millimetres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found the length of EF, \\(28 × 2 = 56\\) and \\(56 − 4 = 52\\), but never took away AB.",
        "remediation": "\\(52 − 28 = 24\\) mm."
      },
      {
        "misconceptionId": "G4-WRONGOP:d1-C",
        "description": "Chose \\(80\\) millimetres",
        "rootCause": "Wrong Operation Substituted — Added EF and AB, \\(52 + 28 = 80\\), instead of taking one from the other.",
        "remediation": "\\(52 − 28 = 24\\) mm."
      },
      {
        "misconceptionId": "G4-OTHER:d1-D",
        "description": "Chose \\(28\\) millimetres",
        "rootCause": "Not Yet Grouped (Grade 4) — Took AB away from CD, \\(56 − 28 = 28\\), using CD where EF is asked about.",
        "remediation": "EF is \\(52\\) mm, and \\(52 − 28 = 24\\) mm."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A milkman's bucket is marked \\(9.5\\) litres when full. He pours in two jugs of \\(3000\\) millilitres each. How many more millilitres fill the bucket to the mark?",
    "options": [
      {
        "text": "\\(3500\\) millilitres",
        "correct": true,
        "feedback": "Correct. \\(9.5\\) litres is \\(9.5 × 10 = 95\\), then \\(95 × 100 = 9500\\) millilitres; two jugs hold \\(6000\\), and \\(9500 − 6000 = 3500\\)."
      },
      {
        "text": "\\(6500\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(6500\\) millilitres. Took away only one jug of \\(3000\\) from \\(9500\\) instead of both jugs. Two jugs hold \\(3000 × 2 = 6000\\), and \\(9500 − 6000 = 3500\\).",
        "misconceptionId": "G4-INCOMPLETE:d2-B"
      },
      {
        "text": "\\(15\\,500\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(15\\,500\\) millilitres. Added the \\(6000\\) in the jugs to \\(9500\\) instead of taking it away. The bucket needs what is missing: \\(9500 − 6000 = 3500\\).",
        "misconceptionId": "G4-OPSWAP:d2-C"
      },
      {
        "text": "\\(3050\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(3050\\) millilitres. Wrote \\(9.5\\) litres as \\(9050\\) millilitres, then took away \\(6000\\). \\(9.5\\) litres is \\(9500\\) millilitres, and \\(9500 − 6000 = 3500\\).",
        "misconceptionId": "G4-UNITCONV:d2-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d2-B",
        "description": "Chose \\(6500\\) millilitres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only one jug of \\(3000\\) from \\(9500\\) instead of both jugs.",
        "remediation": "Two jugs hold \\(3000 × 2 = 6000\\), and \\(9500 − 6000 = 3500\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d2-C",
        "description": "Chose \\(15\\,500\\) millilitres",
        "rootCause": "Wrong Operation Substituted — Added the \\(6000\\) in the jugs to \\(9500\\) instead of taking it away.",
        "remediation": "The bucket needs what is missing: \\(9500 − 6000 = 3500\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:d2-D",
        "description": "Chose \\(3050\\) millilitres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Wrote \\(9.5\\) litres as \\(9050\\) millilitres, then took away \\(6000\\).",
        "remediation": "\\(9.5\\) litres is \\(9500\\) millilitres, and \\(9500 − 6000 = 3500\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "A vegetable seller loads \\(4\\) crates of onions of \\(13\\) kilograms each and one bag of garlic of \\(6\\) kilograms on a cart. A second seller loads \\(8\\) sacks of potatoes of \\(5\\) kilograms each on another cart. How much more does the first cart carry than the second cart?",
    "options": [
      {
        "text": "\\(98\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(98\\) kilograms. Added the loads of both carts, \\(58 + 40 = 98\\). The question asks how much more the first cart carries, so take them apart, \\(58 − 40 = 18\\).",
        "misconceptionId": "G4-WRONGQ:d3-A"
      },
      {
        "text": "\\(12\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(12\\) kilograms. Left the bag of garlic out of the first cart and compared \\(4 × 13 = 52\\) with \\(40\\). The garlic is on the cart as well, so \\(52 + 6 = 58\\) and \\(58 − 40 = 18\\).",
        "misconceptionId": "G4-COMPARE:d3-B"
      },
      {
        "text": "\\(58\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(58\\) kilograms. Found the load of the first cart, \\(52 + 6 = 58\\), and stopped. The second cart carries \\(40\\), so the difference is \\(58 − 40 = 18\\).",
        "misconceptionId": "G4-STOPPED:d3-C"
      },
      {
        "text": "\\(18\\) kilograms",
        "correct": true,
        "feedback": "Correct. The first cart carries \\(4 × 13 = 52\\), and \\(52 + 6 = 58\\) kilograms. The second cart carries \\(8 × 5 = 40\\) kilograms, so \\(58 − 40 = 18\\) kilograms more."
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d3-A",
        "description": "Chose \\(98\\) kilograms",
        "rootCause": "Wrong Value Reported — Added the loads of both carts, \\(58 + 40 = 98\\).",
        "remediation": "The question asks how much more the first cart carries, so take them apart, \\(58 − 40 = 18\\)."
      },
      {
        "misconceptionId": "G4-COMPARE:d3-B",
        "description": "Chose \\(12\\) kilograms",
        "rootCause": "Values Not Actually Compared — Left the bag of garlic out of the first cart and compared \\(4 × 13 = 52\\) with \\(40\\).",
        "remediation": "The garlic is on the cart as well, so \\(52 + 6 = 58\\) and \\(58 − 40 = 18\\)."
      },
      {
        "misconceptionId": "G4-STOPPED:d3-C",
        "description": "Chose \\(58\\) kilograms",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found the load of the first cart, \\(52 + 6 = 58\\), and stopped.",
        "remediation": "The second cart carries \\(40\\), so the difference is \\(58 − 40 = 18\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "Jug A and jug B, the jugs shown, hold different amounts of water. How much more water is in the jug that holds more water than in the other jug?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 396 312\" width=\"396\" height=\"312\" role=\"img\" aria-label=\"Two measuring jugs, side by side, labelled A on the left and B on the right; jug A's scale runs from 0 to 500 millilitres in 10 equal steps, with a number printed at every 2 steps, and the liquid in it is to be read from the jug; jug B's scale runs from 0 to 1000 millilitres in 10 equal steps, with a number printed at every 2 steps, and the liquid in it is to be read from the jug\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two measuring jugs, side by side, labelled A on the left and B on the right; jug A's scale runs from 0 to 500 millilitres in 10 equal steps, with a number printed at every 2 steps, and the liquid in it is to be read from the jug; jug B's scale runs from 0 to 1000 millilitres in 10 equal steps, with a number printed at every 2 steps, and the liquid in it is to be read from the jug</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"396\" height=\"312\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-jug\" data-fig=\"A\">\n<rect class=\"vessel\" x=\"30.00\" y=\"44.00\" width=\"80.00\" height=\"234.00\" fill=\"#ffffff\"/>\n<rect class=\"liquid\" x=\"30.00\" y=\"80.00\" width=\"80.00\" height=\"198.00\" fill=\"#66629c\"/>\n<line class=\"surface\" x1=\"30.00\" y1=\"80.00\" x2=\"110.00\" y2=\"80.00\" stroke=\"#111314\" stroke-width=\"2.5\"/>\n<path class=\"handle\" d=\"M 30.00 66.00 C 6.00 66.00 6.00 114.00 30.00 114.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<rect class=\"frame\" x=\"30.00\" y=\"44.00\" width=\"80.00\" height=\"234.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"278.00\" x2=\"110.00\" y2=\"278.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"256.00\" x2=\"110.00\" y2=\"256.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"234.00\" x2=\"110.00\" y2=\"234.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"212.00\" x2=\"110.00\" y2=\"212.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"190.00\" x2=\"110.00\" y2=\"190.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"168.00\" x2=\"110.00\" y2=\"168.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"146.00\" x2=\"110.00\" y2=\"146.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"124.00\" x2=\"110.00\" y2=\"124.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"102.00\" x2=\"110.00\" y2=\"102.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"80.00\" x2=\"110.00\" y2=\"80.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"58.00\" x2=\"110.00\" y2=\"58.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"119.00\" y=\"282.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"119.00\" y=\"238.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">100</text>\n<text class=\"numeral\" x=\"119.00\" y=\"194.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">200</text>\n<text class=\"numeral\" x=\"119.00\" y=\"150.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">300</text>\n<text class=\"numeral\" x=\"119.00\" y=\"106.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">400</text>\n<text class=\"numeral\" x=\"119.00\" y=\"62.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">500</text>\n<text class=\"unit\" x=\"70.00\" y=\"304.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">millilitres</text>\n<text class=\"label\" x=\"70.00\" y=\"24.00\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">A</text>\n</g>\n<g class=\"fig fig-jug\" data-fig=\"B\">\n<rect class=\"vessel\" x=\"236.00\" y=\"44.00\" width=\"80.00\" height=\"234.00\" fill=\"#ffffff\"/>\n<rect class=\"liquid\" x=\"236.00\" y=\"146.00\" width=\"80.00\" height=\"132.00\" fill=\"#66629c\"/>\n<line class=\"surface\" x1=\"236.00\" y1=\"146.00\" x2=\"316.00\" y2=\"146.00\" stroke=\"#111314\" stroke-width=\"2.5\"/>\n<path class=\"handle\" d=\"M 236.00 66.00 C 212.00 66.00 212.00 114.00 236.00 114.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<rect class=\"frame\" x=\"236.00\" y=\"44.00\" width=\"80.00\" height=\"234.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"294.00\" y1=\"278.00\" x2=\"316.00\" y2=\"278.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"307.00\" y1=\"256.00\" x2=\"316.00\" y2=\"256.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"294.00\" y1=\"234.00\" x2=\"316.00\" y2=\"234.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"307.00\" y1=\"212.00\" x2=\"316.00\" y2=\"212.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"294.00\" y1=\"190.00\" x2=\"316.00\" y2=\"190.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"307.00\" y1=\"168.00\" x2=\"316.00\" y2=\"168.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"294.00\" y1=\"146.00\" x2=\"316.00\" y2=\"146.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"307.00\" y1=\"124.00\" x2=\"316.00\" y2=\"124.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"294.00\" y1=\"102.00\" x2=\"316.00\" y2=\"102.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"307.00\" y1=\"80.00\" x2=\"316.00\" y2=\"80.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"294.00\" y1=\"58.00\" x2=\"316.00\" y2=\"58.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"325.00\" y=\"282.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"325.00\" y=\"238.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">200</text>\n<text class=\"numeral\" x=\"325.00\" y=\"194.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">400</text>\n<text class=\"numeral\" x=\"325.00\" y=\"150.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">600</text>\n<text class=\"numeral\" x=\"325.00\" y=\"106.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">800</text>\n<text class=\"numeral\" x=\"325.00\" y=\"62.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">1000</text>\n<text class=\"unit\" x=\"276.00\" y=\"304.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">millilitres</text>\n<text class=\"label\" x=\"276.00\" y=\"24.00\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(300\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(300\\) millilitres. Subtracted the step counts, \\(9 − 6 = 3\\), and multiplied by \\(100\\), which ignores that the jugs have different step sizes. The readings are \\(450\\) and \\(600\\), and \\(600 − 450 = 150\\).",
        "misconceptionId": "G4-INSTRUMENT:d4-A"
      },
      {
        "text": "\\(200\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(200\\) millilitres. Counted the marks as \\(10\\) and \\(7\\) instead of the steps, \\(10 × 50 = 500\\) and \\(7 × 100 = 700\\), then subtracted \\(700 − 500 = 200\\). The levels are \\(9\\) and \\(6\\) steps, giving \\(450\\) and \\(600\\).",
        "misconceptionId": "G4-INSTRUMENT:d4-B"
      },
      {
        "text": "\\(150\\) millilitres",
        "correct": true,
        "feedback": "Correct. Jug A: \\(500 ÷ 10 = 50\\), \\(9 × 50 = 450\\) ml. Jug B: \\(1000 ÷ 10 = 100\\), \\(6 × 100 = 600\\) ml. \\(600 − 450 = 150\\) ml."
      },
      {
        "text": "\\(600\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(600\\) millilitres. Gave the reading of the jug that holds more water, but the question asks how much more it holds than the other jug, which is a difference. \\(600 − 450 = 150\\).",
        "misconceptionId": "G4-WRONGQ:d4-D"
      }
    ],
    "backward": "Reading a simple scale, from Stage 4.",
    "forward": "In Chapter 12 two measures are combined in one problem.",
    "misconceptions": [
      {
        "misconceptionId": "G4-INSTRUMENT:d4-A",
        "description": "Chose \\(300\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Subtracted the step counts, \\(9 − 6 = 3\\), and multiplied by \\(100\\), which ignores that the jugs have different step sizes.",
        "remediation": "The readings are \\(450\\) and \\(600\\), and \\(600 − 450 = 150\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d4-B",
        "description": "Chose \\(200\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted the marks as \\(10\\) and \\(7\\) instead of the steps, \\(10 × 50 = 500\\) and \\(7 × 100 = 700\\), then subtracted \\(700 − 500 = 200\\).",
        "remediation": "The levels are \\(9\\) and \\(6\\) steps, giving \\(450\\) and \\(600\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:d4-D",
        "description": "Chose \\(600\\) millilitres",
        "rootCause": "Wrong Value Reported — Gave the reading of the jug that holds more water, but the question asks how much more it holds than the other jug, which is a difference.",
        "remediation": "\\(600 − 450 = 150\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "A milk booth's tank had some milk in it. Four cans of \\(8\\) litres each were filled from it, and then a jug of \\(6\\) litres was filled. Now \\(12\\) litres are left in the tank. How much milk did the tank hold at the start?",
    "options": [
      {
        "text": "\\(38\\) litres",
        "correct": false,
        "feedback": "Chose \\(38\\) litres. Added the cans and the jug, \\(32 + 6 = 38\\), and stopped before adding the \\(12\\) litres still in the tank. \\(38 + 12 = 50\\).",
        "misconceptionId": "G4-STOPPED:d5-A"
      },
      {
        "text": "\\(44\\) litres",
        "correct": false,
        "feedback": "Chose \\(44\\) litres. Added the cans and the milk left, \\(32 + 12 = 44\\), and left out the jug of \\(6\\) litres. \\(44 + 6 = 50\\).",
        "misconceptionId": "G4-INCOMPLETE:d5-B"
      },
      {
        "text": "\\(50\\) litres",
        "correct": true,
        "feedback": "Correct. \\(4 × 8 = 32\\) litres in the cans, \\(32 + 6 = 38\\), then \\(38 + 12 = 50\\) litres at the start."
      },
      {
        "text": "\\(30\\) litres",
        "correct": false,
        "feedback": "Chose \\(30\\) litres. Added \\(4 + 8 = 12\\) instead of multiplying for the cans, so \\(12 + 6 + 12 = 30\\), but \\(4 × 8 = 32\\) and \\(32 + 6 + 12 = 50\\).",
        "misconceptionId": "G4-OPSWAP:d5-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d5-A",
        "description": "Chose \\(38\\) litres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the cans and the jug, \\(32 + 6 = 38\\), and stopped before adding the \\(12\\) litres still in the tank.",
        "remediation": "\\(38 + 12 = 50\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d5-B",
        "description": "Chose \\(44\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the cans and the milk left, \\(32 + 12 = 44\\), and left out the jug of \\(6\\) litres.",
        "remediation": "\\(44 + 6 = 50\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:d5-D",
        "description": "Chose \\(30\\) litres",
        "rootCause": "Wrong Operation Substituted — Added \\(4 + 8 = 12\\) instead of multiplying for the cans, so \\(12 + 6 + 12 = 30\\), but \\(4 × 8 = 32\\) and \\(32 + 6 + 12 = 50\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "An airline charges nothing for luggage up to \\(20\\) kilograms. The next \\(5\\) kilograms cost ₹ \\(40\\) each. Every kilogram after that costs ₹ \\(60\\). Ravi's suitcase has a mass of \\(28\\) kilograms. How much must he pay?",
    "options": [
      {
        "text": "₹ \\(380\\)",
        "correct": true,
        "feedback": "Correct. Kilograms after \\(25\\): \\(28 − 25 = 3\\); first band: \\(5 × 40 = 200\\); second band: \\(3 × 60 = 180\\); total: \\(200 + 180 = 380\\)."
      },
      {
        "text": "₹ \\(320\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(320\\). Took \\(28 − 20 = 8\\) extra kilograms and charged all \\(8\\) at ₹ \\(40\\), but the kilograms after \\(25\\) cost ₹ \\(60\\), so \\(200 + 3 × 60 = 380\\).",
        "misconceptionId": "G4-OTHER:d6-B"
      },
      {
        "text": "₹ \\(480\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(480\\). Took \\(28 − 20 = 8\\) extra kilograms and charged all \\(8\\) at ₹ \\(60\\), but only the kilograms after \\(25\\) cost ₹ \\(60\\), so \\(200 + 3 × 60 = 380\\).",
        "misconceptionId": "G4-INCOMPLETE:d6-C"
      },
      {
        "text": "₹ \\(200\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(200\\). Multiplied \\(5\\) by \\(40\\) for the first band and stopped, leaving out the \\(3\\) kilograms after \\(25\\), so \\(200 + 3 × 60 = 380\\).",
        "misconceptionId": "G4-STOPPED:d6-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d6-B",
        "description": "Chose ₹ \\(320\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Took \\(28 − 20 = 8\\) extra kilograms and charged all \\(8\\) at ₹ \\(40\\), but the kilograms after \\(25\\) cost ₹ \\(60\\), so \\(200 + 3 × 60 = 380\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d6-C",
        "description": "Chose ₹ \\(480\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(28 − 20 = 8\\) extra kilograms and charged all \\(8\\) at ₹ \\(60\\), but only the kilograms after \\(25\\) cost ₹ \\(60\\), so \\(200 + 3 × 60 = 380\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-STOPPED:d6-D",
        "description": "Chose ₹ \\(200\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Multiplied \\(5\\) by \\(40\\) for the first band and stopped, leaving out the \\(3\\) kilograms after \\(25\\), so \\(200 + 3 × 60 = 380\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Length",
    "question": "Rahul draws a line AB that is \\(52\\) millimetres long. Line CD is \\(18\\) millimetres shorter than AB. Line EF is as long as AB and CD together. Line GH is half as long as EF. How long is GH?",
    "options": [
      {
        "text": "\\(86\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(86\\) millimetres. Found the length of EF, \\(52 + 34 = 86\\), and stopped before halving it. \\(86 ÷ 2 = 43\\) mm.",
        "misconceptionId": "G4-STOPPED:d7-A"
      },
      {
        "text": "\\(43\\) millimetres",
        "correct": true,
        "feedback": "Correct. CD = \\(52 − 18 = 34\\) mm, EF = \\(52 + 34 = 86\\) mm, and half of \\(86\\) is \\(43\\) mm."
      },
      {
        "text": "\\(52\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(52\\) millimetres. Ignored the \\(18\\) and took CD as long as AB, so EF = \\(52 + 52 = 104\\) and half is \\(52\\). CD = \\(52 − 18 = 34\\), EF = \\(86\\) and GH = \\(43\\) mm.",
        "misconceptionId": "G4-INCOMPLETE:d7-C"
      },
      {
        "text": "\\(61\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(61\\) millimetres. Added \\(18\\) to AB to get CD = \\(70\\), instead of taking \\(18\\) away. Then EF = \\(52 + 70 = 122\\) and half is \\(61\\), but CD = \\(52 − 18 = 34\\) and GH = \\(43\\) mm.",
        "misconceptionId": "G4-WRONGOP:d7-D"
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d7-A",
        "description": "Chose \\(86\\) millimetres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found the length of EF, \\(52 + 34 = 86\\), and stopped before halving it.",
        "remediation": "\\(86 ÷ 2 = 43\\) mm."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d7-C",
        "description": "Chose \\(52\\) millimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the \\(18\\) and took CD as long as AB, so EF = \\(52 + 52 = 104\\) and half is \\(52\\).",
        "remediation": "CD = \\(52 − 18 = 34\\), EF = \\(86\\) and GH = \\(43\\) mm."
      },
      {
        "misconceptionId": "G4-WRONGOP:d7-D",
        "description": "Chose \\(61\\) millimetres",
        "rootCause": "Wrong Operation Substituted — Added \\(18\\) to AB to get CD = \\(70\\), instead of taking \\(18\\) away.",
        "remediation": "Then EF = \\(52 + 70 = 122\\) and half is \\(61\\), but CD = \\(52 − 18 = 34\\) and GH = \\(43\\) mm."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A tent maker has a roll of canvas \\(6.4\\) metres long. He cuts one piece \\(2.1\\) metres long and one piece \\(175\\) centimetres long. How many centimetres of cloth are left?",
    "options": [
      {
        "text": "\\(430\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(430\\) centimetres. Took away the \\(2.1\\) metre piece and stopped, leaving out the \\(175\\) centimetre piece. \\(640 − 210 = 430\\), and \\(430 − 175 = 255\\).",
        "misconceptionId": "G4-STOPPED:d8-A"
      },
      {
        "text": "\\(225\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(225\\) centimetres. Multiplied \\(6\\) and \\(2\\) by \\(100\\) and left out the tenths, using \\(600\\) and \\(200\\). With the tenths, \\(640 − 210 − 175 = 255\\).",
        "misconceptionId": "G4-UNITCONV:d8-B"
      },
      {
        "text": "\\(4125\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(4125\\) centimetres. Multiplied the metre amounts by \\(1000\\) instead of by \\(100\\). A metre is \\(100\\) centimetres, so \\(640 − 210 − 175 = 255\\).",
        "misconceptionId": "G4-UNITCONV:d8-C"
      },
      {
        "text": "\\(255\\) centimetres",
        "correct": true,
        "feedback": "Correct. \\(6.4 × 100 = 640\\) and \\(2.1 × 100 = 210\\), so \\(640 − 210 = 430\\) and \\(430 − 175 = 255\\)."
      }
    ],
    "backward": "Multiplying a decimal by \\(10\\) and by \\(100\\), from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d8-A",
        "description": "Chose \\(430\\) centimetres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Took away the \\(2.1\\) metre piece and stopped, leaving out the \\(175\\) centimetre piece.",
        "remediation": "\\(640 − 210 = 430\\), and \\(430 − 175 = 255\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:d8-B",
        "description": "Chose \\(225\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(6\\) and \\(2\\) by \\(100\\) and left out the tenths, using \\(600\\) and \\(200\\).",
        "remediation": "With the tenths, \\(640 − 210 − 175 = 255\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:d8-C",
        "description": "Chose \\(4125\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied the metre amounts by \\(1000\\) instead of by \\(100\\).",
        "remediation": "A metre is \\(100\\) centimetres, so \\(640 − 210 − 175 = 255\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "A porter carries a load of \\(29\\) kilograms in all. It holds a sack of rice of \\(5\\) kilograms, a sack of atta of \\(10\\) kilograms, a sack of dal of \\(2\\) kilograms and a bag of sugar. What is the mass of the bag of sugar?",
    "options": [
      {
        "text": "\\(46\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(46\\) kilograms. Added the three sacks to the load, \\(29 + 17 = 46\\). The sacks are part of the \\(29\\), so the sugar is \\(29 − 17 = 12\\).",
        "misconceptionId": "G4-JOINTAKE:d9-A"
      },
      {
        "text": "\\(17\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(17\\) kilograms. Added the three sacks, \\(5 + 10 + 2 = 17\\), and stopped. That is the mass of the sacks, and the sugar is \\(29 − 17 = 12\\).",
        "misconceptionId": "G4-STOPPED:d9-B"
      },
      {
        "text": "\\(24\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(24\\) kilograms. Took away only the rice from the load, \\(29 − 5 = 24\\). The atta and the dal are in the load too, so \\(29 − 17 = 12\\).",
        "misconceptionId": "G4-INCOMPLETE:d9-C"
      },
      {
        "text": "\\(12\\) kilograms",
        "correct": true,
        "feedback": "Correct. The three sacks are \\(5 + 10 + 2 = 17\\) kilograms, so the sugar is \\(29 − 17 = 12\\) kilograms."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-JOINTAKE:d9-A",
        "description": "Chose \\(46\\) kilograms",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the three sacks to the load, \\(29 + 17 = 46\\).",
        "remediation": "The sacks are part of the \\(29\\), so the sugar is \\(29 − 17 = 12\\)."
      },
      {
        "misconceptionId": "G4-STOPPED:d9-B",
        "description": "Chose \\(17\\) kilograms",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the three sacks, \\(5 + 10 + 2 = 17\\), and stopped.",
        "remediation": "That is the mass of the sacks, and the sugar is \\(29 − 17 = 12\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d9-C",
        "description": "Chose \\(24\\) kilograms",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the rice from the load, \\(29 − 5 = 24\\).",
        "remediation": "The atta and the dal are in the load too, so \\(29 − 17 = 12\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "At the airport, three suitcases are weighed at \\(12.5\\) kilograms, \\(14.4\\) kilograms and \\(15.6\\) kilograms. Each mass is rounded to the nearest whole kilogram, and then the three rounded masses are added. What is the total?",
    "options": [
      {
        "text": "\\(42\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(42\\) kilograms. Rounded \\(12.5\\) down to \\(12\\) because the tenths digit is exactly \\(5\\), then added \\(12 + 14 + 16 = 42\\). A tenths digit of \\(5\\) rounds up, so \\(12.5\\) becomes \\(13\\) and \\(13 + 14 + 16 = 43\\).",
        "misconceptionId": "G4-ROUND:d10-A"
      },
      {
        "text": "\\(42.5\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(42.5\\) kilograms. Added the three masses as they are, \\(12.5 + 14.4 + 15.6 = 42.5\\), and did not round any of them first. The rounded masses are \\(13\\), \\(14\\) and \\(16\\), which add to \\(43\\).",
        "misconceptionId": "G4-ROUND:d10-B"
      },
      {
        "text": "\\(43\\) kilograms",
        "correct": true,
        "feedback": "Correct. \\(12.5\\) rounds up to \\(13\\), \\(14.4\\) rounds down to \\(14\\) and \\(15.6\\) rounds up to \\(16\\), so \\(13 + 14 + 16 = 43\\) kg."
      },
      {
        "text": "\\(40\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(40\\) kilograms. Rounded each mass to the nearest ten, so they became \\(10\\), \\(10\\) and \\(20\\), and \\(10 + 10 + 20 = 40\\). The question asks for whole kilograms, which gives \\(13\\), \\(14\\) and \\(16\\), and the total is \\(43\\).",
        "misconceptionId": "G4-ROUND:d10-D"
      }
    ],
    "backward": "Rounding a decimal to the nearest whole number, from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d10-A",
        "description": "Chose \\(42\\) kilograms",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(12.5\\) down to \\(12\\) because the tenths digit is exactly \\(5\\), then added \\(12 + 14 + 16 = 42\\).",
        "remediation": "A tenths digit of \\(5\\) rounds up, so \\(12.5\\) becomes \\(13\\) and \\(13 + 14 + 16 = 43\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d10-B",
        "description": "Chose \\(42.5\\) kilograms",
        "rootCause": "Rounding or Significant Figures Error — Added the three masses as they are, \\(12.5 + 14.4 + 15.6 = 42.5\\), and did not round any of them first.",
        "remediation": "The rounded masses are \\(13\\), \\(14\\) and \\(16\\), which add to \\(43\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d10-D",
        "description": "Chose \\(40\\) kilograms",
        "rootCause": "Rounding or Significant Figures Error — Rounded each mass to the nearest ten, so they became \\(10\\), \\(10\\) and \\(20\\), and \\(10 + 10 + 20 = 40\\).",
        "remediation": "The question asks for whole kilograms, which gives \\(13\\), \\(14\\) and \\(16\\), and the total is \\(43\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "A water drum holds \\(100\\) litres. Eight buckets of \\(9\\) litres each are filled from it, then three cans of \\(5\\) litres each. How much water is left in the drum?",
    "options": [
      {
        "text": "\\(13\\) litres",
        "correct": true,
        "feedback": "Correct. \\(8 × 9 = 72\\) and \\(3 × 5 = 15\\), then \\(72 + 15 = 87\\), so \\(100 − 87 = 13\\) litres."
      },
      {
        "text": "\\(28\\) litres",
        "correct": false,
        "feedback": "Chose \\(28\\) litres. Subtracted only the buckets, \\(8 × 9 = 72\\) and \\(100 − 72 = 28\\), and left out the cans.",
        "misconceptionId": "G4-INCOMPLETE:d11-B"
      },
      {
        "text": "\\(85\\) litres",
        "correct": false,
        "feedback": "Chose \\(85\\) litres. Subtracted only the cans, \\(3 × 5 = 15\\) and \\(100 − 15 = 85\\), and left out the buckets.",
        "misconceptionId": "G4-INCOMPLETE:d11-C"
      },
      {
        "text": "\\(20\\) litres",
        "correct": false,
        "feedback": "Chose \\(20\\) litres. Added \\(3 + 5 = 8\\) instead of multiplying for the cans, so \\(100 − 72 − 8 = 20\\).",
        "misconceptionId": "G4-OPSWAP:d11-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d11-B",
        "description": "Chose \\(28\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only the buckets, \\(8 × 9 = 72\\) and \\(100 − 72 = 28\\), and left out the cans.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d11-C",
        "description": "Chose \\(85\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only the cans, \\(3 × 5 = 15\\) and \\(100 − 15 = 85\\), and left out the buckets.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OPSWAP:d11-D",
        "description": "Chose \\(20\\) litres",
        "rootCause": "Wrong Operation Substituted — Added \\(3 + 5 = 8\\) instead of multiplying for the cans, so \\(100 − 72 − 8 = 20\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "On a school trip, a child's suitcase may hold up to \\(12\\,000\\) grams. Dev packs clothes of \\(4.5\\) kilograms and a blanket of \\(3200\\) grams. How many more grams can he pack?",
    "options": [
      {
        "text": "\\(3800\\) grams",
        "correct": false,
        "feedback": "Chose \\(3800\\) grams. Rounded \\(4.5\\) kilograms up to \\(5\\) kilograms, so \\(5000 + 3200 = 8200\\) and \\(12\\,000 − 8200 = 3800\\), but \\(4.5\\) kilograms is \\(4500\\) grams, giving \\(4300\\).",
        "misconceptionId": "G4-ROUND:d12-A"
      },
      {
        "text": "\\(4300\\) grams",
        "correct": true,
        "feedback": "Correct. Clothes: \\(4.5\\) kg = \\(4500\\) g (× \\(10\\), then × \\(100\\)); packed: \\(4500 + 3200 = 7700\\); room left: \\(12\\,000 − 7700 = 4300\\)."
      },
      {
        "text": "\\(8755\\) grams",
        "correct": false,
        "feedback": "Chose \\(8755\\) grams. Multiplied \\(4.5\\) by \\(10\\) only to get \\(45\\) grams, then took away \\(45\\) and \\(3200\\) from \\(12\\,000\\) to leave \\(8755\\), but kilograms to grams is × \\(10\\), then × \\(100\\), so the clothes are \\(4500\\) grams, giving \\(4300\\).",
        "misconceptionId": "G4-UNITCONV:d12-C"
      },
      {
        "text": "\\(7500\\) grams",
        "correct": false,
        "feedback": "Chose \\(7500\\) grams. Took away only the \\(4500\\) grams of clothes from \\(12\\,000\\) and left out the blanket, but both are packed, so \\(12\\,000 − 7700 = 4300\\).",
        "misconceptionId": "G4-INCOMPLETE:d12-D"
      }
    ],
    "backward": "Multiplying a decimal by \\(10\\) and by \\(100\\), from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d12-A",
        "description": "Chose \\(3800\\) grams",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(4.5\\) kilograms up to \\(5\\) kilograms, so \\(5000 + 3200 = 8200\\) and \\(12\\,000 − 8200 = 3800\\), but \\(4.5\\) kilograms is \\(4500\\) grams, giving \\(4300\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-UNITCONV:d12-C",
        "description": "Chose \\(8755\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(4.5\\) by \\(10\\) only to get \\(45\\) grams, then took away \\(45\\) and \\(3200\\) from \\(12\\,000\\) to leave \\(8755\\), but kilograms to grams is × \\(10\\), then × \\(100\\), so the clothes are \\(4500\\) grams, giving \\(4300\\).",
        "remediation": "1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1000 g, 1 litre = 1000 ml: change every amount to the smaller unit before working."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d12-D",
        "description": "Chose \\(7500\\) grams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the \\(4500\\) grams of clothes from \\(12\\,000\\) and left out the blanket, but both are packed, so \\(12\\,000 − 7700 = 4300\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Length",
    "question": "A tailor had a roll of cloth. On Monday he cut \\(3\\) pieces of \\(6\\) metres each. On Tuesday he cut \\(2\\) pieces of \\(5\\) metres each. Now \\(7\\) metres are left on the roll. How long was the roll at the start?",
    "options": [
      {
        "text": "\\(30\\) metres",
        "correct": false,
        "feedback": "Chose \\(30\\) metres. Took Tuesday's cut as one piece of \\(5\\) metres, not \\(2\\) pieces. \\(18 + 5 + 7 = 30\\), but Tuesday's cut is \\(2 × 5 = 10\\) m, so \\(18 + 10 + 7 = 35\\) m.",
        "misconceptionId": "G4-OTHER:d13-A"
      },
      {
        "text": "\\(21\\) metres",
        "correct": false,
        "feedback": "Chose \\(21\\) metres. Took the \\(7\\) metres left away from the cloth cut, \\(28 − 7 = 21\\), instead of adding it. The roll held the cut cloth and the rest: \\(28 + 7 = 35\\) m.",
        "misconceptionId": "G4-OPSWAP:d13-B"
      },
      {
        "text": "\\(35\\) metres",
        "correct": true,
        "feedback": "Correct. Monday \\(3 × 6 = 18\\) m, Tuesday \\(2 × 5 = 10\\) m, and the \\(7\\) m left: \\(18 + 10 + 7 = 35\\) m."
      },
      {
        "text": "\\(28\\) metres",
        "correct": false,
        "feedback": "Chose \\(28\\) metres. Added the cloth cut, \\(18 + 10 = 28\\), and stopped before adding the \\(7\\) metres still on the roll. \\(28 + 7 = 35\\) m.",
        "misconceptionId": "G4-STOPPED:d13-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d13-A",
        "description": "Chose \\(30\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Took Tuesday's cut as one piece of \\(5\\) metres, not \\(2\\) pieces.",
        "remediation": "\\(18 + 5 + 7 = 30\\), but Tuesday's cut is \\(2 × 5 = 10\\) m, so \\(18 + 10 + 7 = 35\\) m."
      },
      {
        "misconceptionId": "G4-OPSWAP:d13-B",
        "description": "Chose \\(21\\) metres",
        "rootCause": "Wrong Operation Substituted — Took the \\(7\\) metres left away from the cloth cut, \\(28 − 7 = 21\\), instead of adding it.",
        "remediation": "The roll held the cut cloth and the rest: \\(28 + 7 = 35\\) m."
      },
      {
        "misconceptionId": "G4-STOPPED:d13-D",
        "description": "Chose \\(28\\) metres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the cloth cut, \\(18 + 10 = 28\\), and stopped before adding the \\(7\\) metres still on the roll.",
        "remediation": "\\(28 + 7 = 35\\) m."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A tailor has a rectangular cloth \\(2.4\\) metres long and \\(150\\) centimetres wide. He sews lace along both long sides and one short side. He starts with a roll of \\(8\\) metres of lace. How many centimetres of lace are left on the roll?",
    "options": [
      {
        "text": "\\(320\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(320\\) centimetres. Added only the two long sides, \\(240 + 240 = 480\\), and left out the short side. The lace used is \\(630\\), and \\(800 − 630 = 170\\).",
        "misconceptionId": "G4-INCOMPLETE:d14-A"
      },
      {
        "text": "\\(170\\) centimetres",
        "correct": true,
        "feedback": "Correct. \\(2.4 × 100 = 240\\), so the lace used is \\(240 + 240 + 150 = 630\\), and \\(8\\) metres is \\(800\\), so \\(800 − 630 = 170\\)."
      },
      {
        "text": "\\(250\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(250\\) centimetres. Multiplied \\(2\\) by \\(100\\) and left out the \\(0.4\\) metre, using \\(200\\) for each long side. With \\(240\\) each, the lace used is \\(630\\), and \\(800 − 630 = 170\\).",
        "misconceptionId": "G4-UNITCONV:d14-C"
      },
      {
        "text": "\\(630\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(630\\) centimetres. Added the three sides to get the lace used and stopped before taking it from the roll. The roll is \\(800\\), so \\(800 − 630 = 170\\).",
        "misconceptionId": "G4-STOPPED:d14-D"
      }
    ],
    "backward": "Multiplying a decimal by \\(10\\) and by \\(100\\), from Chapter 6.",
    "forward": "In Chapter 9 a length like this is used to find a perimeter.",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d14-A",
        "description": "Chose \\(320\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the two long sides, \\(240 + 240 = 480\\), and left out the short side.",
        "remediation": "The lace used is \\(630\\), and \\(800 − 630 = 170\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:d14-C",
        "description": "Chose \\(250\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(2\\) by \\(100\\) and left out the \\(0.4\\) metre, using \\(200\\) for each long side.",
        "remediation": "With \\(240\\) each, the lace used is \\(630\\), and \\(800 − 630 = 170\\)."
      },
      {
        "misconceptionId": "G4-STOPPED:d14-D",
        "description": "Chose \\(630\\) centimetres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the three sides to get the lace used and stopped before taking it from the roll.",
        "remediation": "The roll is \\(800\\), so \\(800 − 630 = 170\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "A parcel has a total mass of \\(960\\) grams. It holds \\(3\\) equal tins of ghee, a book of \\(150\\) grams and a pouch of \\(90\\) grams. What is the mass of one tin of ghee?",
    "options": [
      {
        "text": "\\(240\\) grams",
        "correct": true,
        "feedback": "Correct. The book and the pouch are \\(150 + 90 = 240\\) grams, the tins are \\(960 − 240 = 720\\) grams, and one tin is \\(720 ÷ 3 = 240\\) grams."
      },
      {
        "text": "\\(270\\) grams",
        "correct": false,
        "feedback": "Chose \\(270\\) grams. Took away only the book, \\(960 − 150 = 810\\), then shared it, \\(810 ÷ 3 = 270\\). The pouch is in the parcel too, so the tins are \\(960 − 240 = 720\\) and \\(720 ÷ 3 = 240\\).",
        "misconceptionId": "G4-INCOMPLETE:d15-B"
      },
      {
        "text": "\\(320\\) grams",
        "correct": false,
        "feedback": "Chose \\(320\\) grams. Shared the whole total among the \\(3\\) tins, \\(960 ÷ 3 = 320\\). The book and the pouch are not tins, so \\(960 − 240 = 720\\) and \\(720 ÷ 3 = 240\\).",
        "misconceptionId": "G4-OTHER:d15-C"
      },
      {
        "text": "\\(720\\) grams",
        "correct": false,
        "feedback": "Chose \\(720\\) grams. Took the book and the pouch from the total, \\(960 − 240 = 720\\), and did not share the rest among the tins. That is all \\(3\\) tins, so one tin is \\(720 ÷ 3 = 240\\).",
        "misconceptionId": "G4-STOPPED:d15-D"
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d15-B",
        "description": "Chose \\(270\\) grams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the book, \\(960 − 150 = 810\\), then shared it, \\(810 ÷ 3 = 270\\).",
        "remediation": "The pouch is in the parcel too, so the tins are \\(960 − 240 = 720\\) and \\(720 ÷ 3 = 240\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d15-C",
        "description": "Chose \\(320\\) grams",
        "rootCause": "Not Yet Grouped (Grade 4) — Shared the whole total among the \\(3\\) tins, \\(960 ÷ 3 = 320\\).",
        "remediation": "The book and the pouch are not tins, so \\(960 − 240 = 720\\) and \\(720 ÷ 3 = 240\\)."
      },
      {
        "misconceptionId": "G4-STOPPED:d15-D",
        "description": "Chose \\(720\\) grams",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Took the book and the pouch from the total, \\(960 − 240 = 720\\), and did not share the rest among the tins.",
        "remediation": "That is all \\(3\\) tins, so one tin is \\(720 ÷ 3 = 240\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "Bar A and bar B, the bars shown, each lie along a measuring tape, and each reading is taken at the end of the bar. What is the greater of the two readings?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 292\" width=\"600\" height=\"292\" role=\"img\" aria-label=\"Two horizontal bars, one above the other, labelled A on top and B below; bar A's scale runs from 100 to 200 centimetres in 5 equal steps, with every mark numbered, and the bar is filled to a level to be read from the scale; bar B's scale runs from 120 to 170 centimetres in 10 equal steps, with a number printed at every 2 steps, and the bar is filled to a level to be read from the scale\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two horizontal bars, one above the other, labelled A on top and B below; bar A's scale runs from 100 to 200 centimetres in 5 equal steps, with every mark numbered, and the bar is filled to a level to be read from the scale; bar B's scale runs from 120 to 170 centimetres in 10 equal steps, with a number printed at every 2 steps, and the bar is filled to a level to be read from the scale</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"600\" height=\"292\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-hbar\" data-fig=\"A\">\n<rect class=\"track\" x=\"40.00\" y=\"30.00\" width=\"300.00\" height=\"44.00\" fill=\"#ffffff\"/>\n<rect class=\"bar\" x=\"40.00\" y=\"30.00\" width=\"240.00\" height=\"44.00\" fill=\"#fdc57e\"/>\n<rect class=\"hatch\" x=\"40.00\" y=\"30.00\" width=\"240.00\" height=\"44.00\" fill=\"url(#h1)\"/>\n<rect class=\"frame\" x=\"40.00\" y=\"30.00\" width=\"300.00\" height=\"44.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"40.00\" y1=\"74.00\" x2=\"40.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-num\" x1=\"100.00\" y1=\"74.00\" x2=\"100.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-num\" x1=\"160.00\" y1=\"74.00\" x2=\"160.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-num\" x1=\"220.00\" y1=\"74.00\" x2=\"220.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-num\" x1=\"280.00\" y1=\"74.00\" x2=\"280.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-num\" x1=\"340.00\" y1=\"74.00\" x2=\"340.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"40.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">100</text>\n<text class=\"numeral\" x=\"100.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">120</text>\n<text class=\"numeral\" x=\"160.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">140</text>\n<text class=\"numeral\" x=\"220.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">160</text>\n<text class=\"numeral\" x=\"280.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">180</text>\n<text class=\"numeral\" x=\"340.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">200</text>\n<text class=\"unit\" x=\"340.00\" y=\"130.00\" text-anchor=\"end\" font-size=\"14\" fill=\"#111314\">centimetres</text>\n<text class=\"label\" x=\"16.00\" y=\"22.00\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">A</text>\n</g>\n<g class=\"fig fig-hbar\" data-fig=\"B\">\n<rect class=\"track\" x=\"40.00\" y=\"180.00\" width=\"540.00\" height=\"44.00\" fill=\"#ffffff\"/>\n<rect class=\"bar\" x=\"40.00\" y=\"180.00\" width=\"486.00\" height=\"44.00\" fill=\"#fdc57e\"/>\n<rect class=\"hatch\" x=\"40.00\" y=\"180.00\" width=\"486.00\" height=\"44.00\" fill=\"url(#h1)\"/>\n<rect class=\"frame\" x=\"40.00\" y=\"180.00\" width=\"540.00\" height=\"44.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"40.00\" y1=\"224.00\" x2=\"40.00\" y2=\"244.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"94.00\" y1=\"224.00\" x2=\"94.00\" y2=\"232.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"148.00\" y1=\"224.00\" x2=\"148.00\" y2=\"244.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"202.00\" y1=\"224.00\" x2=\"202.00\" y2=\"232.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"256.00\" y1=\"224.00\" x2=\"256.00\" y2=\"244.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"310.00\" y1=\"224.00\" x2=\"310.00\" y2=\"232.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"364.00\" y1=\"224.00\" x2=\"364.00\" y2=\"244.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"418.00\" y1=\"224.00\" x2=\"418.00\" y2=\"232.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"472.00\" y1=\"224.00\" x2=\"472.00\" y2=\"244.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"526.00\" y1=\"224.00\" x2=\"526.00\" y2=\"232.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"580.00\" y1=\"224.00\" x2=\"580.00\" y2=\"244.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"40.00\" y=\"260.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">120</text>\n<text class=\"numeral\" x=\"148.00\" y=\"260.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">130</text>\n<text class=\"numeral\" x=\"256.00\" y=\"260.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">140</text>\n<text class=\"numeral\" x=\"364.00\" y=\"260.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">150</text>\n<text class=\"numeral\" x=\"472.00\" y=\"260.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">160</text>\n<text class=\"numeral\" x=\"580.00\" y=\"260.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">170</text>\n<text class=\"unit\" x=\"580.00\" y=\"280.00\" text-anchor=\"end\" font-size=\"14\" fill=\"#111314\">centimetres</text>\n<text class=\"label\" x=\"16.00\" y=\"172.00\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(165\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(165\\) centimetres. Compared the step counts \\(4\\) and \\(9\\) and picked bar B because \\(9\\) is more, without finding each reading. Bar A has larger steps: \\(100 + 4 × 20 = 180\\), which beats \\(120 + 9 × 5 = 165\\).",
        "misconceptionId": "G4-INSTRUMENT:d16-A"
      },
      {
        "text": "\\(200\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(200\\) centimetres. Counted the marks above \\(100\\) on bar A as \\(5\\) and added \\(5 × 20 = 100\\) to \\(100\\), but the end of the bar is \\(4\\) steps above \\(100\\). \\(100 + 4 × 20 = 180\\).",
        "misconceptionId": "G4-INSTRUMENT:d16-B"
      },
      {
        "text": "\\(125\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(125\\) centimetres. Counted down from the top mark of each bar, \\(200 − 4 × 20 = 120\\) and \\(170 − 9 × 5 = 125\\), and took the greater. The steps are counted up from the start: \\(100 + 80 = 180\\) and \\(120 + 45 = 165\\).",
        "misconceptionId": "G4-INSTRUMENT:d16-C"
      },
      {
        "text": "\\(180\\) centimetres",
        "correct": true,
        "feedback": "Correct. Bar A: step \\(200 − 100 = 100\\), \\(100 ÷ 5 = 20\\), \\(100 + 4 × 20 = 180\\) cm. Bar B: step \\(170 − 120 = 50\\), \\(50 ÷ 10 = 5\\), \\(120 + 9 × 5 = 165\\) cm. The greater is \\(180\\) cm."
      }
    ],
    "backward": "Reading a simple scale, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INSTRUMENT:d16-A",
        "description": "Chose \\(165\\) centimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Compared the step counts \\(4\\) and \\(9\\) and picked bar B because \\(9\\) is more, without finding each reading.",
        "remediation": "Bar A has larger steps: \\(100 + 4 × 20 = 180\\), which beats \\(120 + 9 × 5 = 165\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d16-B",
        "description": "Chose \\(200\\) centimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted the marks above \\(100\\) on bar A as \\(5\\) and added \\(5 × 20 = 100\\) to \\(100\\), but the end of the bar is \\(4\\) steps above \\(100\\).",
        "remediation": "\\(100 + 4 × 20 = 180\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d16-C",
        "description": "Chose \\(125\\) centimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted down from the top mark of each bar, \\(200 − 4 × 20 = 120\\) and \\(170 − 9 × 5 = 125\\), and took the greater.",
        "remediation": "The steps are counted up from the start: \\(100 + 80 = 180\\) and \\(120 + 45 = 165\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "A fish tank holds \\(90\\) litres of water. First \\(17\\) litres are poured out to clean it. The rest is poured into \\(8\\)-litre buckets until no full bucket can be filled. How many litres are left over?",
    "options": [
      {
        "text": "\\(1\\) litre",
        "correct": true,
        "feedback": "Correct. \\(90 − 17 = 73\\); \\(9\\) eights fit in \\(73\\), so \\(9\\) full buckets; \\(9 × 8 = 72\\), so \\(73 − 72 = 1\\) litre."
      },
      {
        "text": "\\(9\\) litres",
        "correct": false,
        "feedback": "Chose \\(9\\) litres. Found the number of full buckets, \\(9\\) eights in \\(73\\), and gave it as litres instead of the litres left over.",
        "misconceptionId": "G4-WRONGOP:d17-B"
      },
      {
        "text": "\\(2\\) litres",
        "correct": false,
        "feedback": "Chose \\(2\\) litres. Divided the whole \\(90\\) by \\(8\\), which leaves \\(2\\), and left out pouring out the \\(17\\) litres first.",
        "misconceptionId": "G4-INCOMPLETE:d17-C"
      },
      {
        "text": "\\(73\\) litres",
        "correct": false,
        "feedback": "Chose \\(73\\) litres. Subtracted \\(90 − 17 = 73\\) and gave that, without sharing the water into buckets.",
        "misconceptionId": "G4-INCOMPLETE:d17-D"
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d17-B",
        "description": "Chose \\(9\\) litres",
        "rootCause": "Wrong Operation Substituted — Found the number of full buckets, \\(9\\) eights in \\(73\\), and gave it as litres instead of the litres left over.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d17-C",
        "description": "Chose \\(2\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the whole \\(90\\) by \\(8\\), which leaves \\(2\\), and left out pouring out the \\(17\\) litres first.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d17-D",
        "description": "Chose \\(73\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted \\(90 − 17 = 73\\) and gave that, without sharing the water into buckets.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "A tailor makes \\(3\\) curtains. Each curtain needs \\(2.5\\) metres of cloth. He also needs \\(150\\) centimetres of lining. How many centimetres of material does he need in all?",
    "options": [
      {
        "text": "\\(750\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(750\\) centimetres. Multiplied \\(3\\) by \\(250\\) to get \\(750\\) and stopped, leaving out the \\(150\\) centimetres of lining, so \\(750 + 150 = 900\\).",
        "misconceptionId": "G4-STOPPED:d18-A"
      },
      {
        "text": "\\(400\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(400\\) centimetres. Added \\(250\\) and \\(150\\) for one curtain and the lining, but there are \\(3\\) curtains, so \\(3 × 250 + 150 = 900\\).",
        "misconceptionId": "G4-OTHER:d18-B"
      },
      {
        "text": "\\(225\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(225\\) centimetres. Changed \\(2.5\\) metres to \\(25\\) centimetres by multiplying by \\(10\\) only, so \\(3 × 25 + 150 = 225\\), but metres to centimetres needs × \\(100\\), giving \\(250\\) and a total of \\(900\\).",
        "misconceptionId": "G4-UNITCONV:d18-C"
      },
      {
        "text": "\\(900\\) centimetres",
        "correct": true,
        "feedback": "Correct. Each curtain: \\(2.5\\) \\(m = 250\\) cm (× \\(10\\), then × \\(100\\)); three curtains: \\(3 × 250 = 750\\); add lining: \\(750 + 150 = 900\\)."
      }
    ],
    "backward": "Multiplying a decimal by \\(10\\) and by \\(100\\), from Chapter 6.",
    "forward": "In Chapter 12 two measures are combined in one problem.",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d18-A",
        "description": "Chose \\(750\\) centimetres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Multiplied \\(3\\) by \\(250\\) to get \\(750\\) and stopped, leaving out the \\(150\\) centimetres of lining, so \\(750 + 150 = 900\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-OTHER:d18-B",
        "description": "Chose \\(400\\) centimetres",
        "rootCause": "Not Yet Grouped (Grade 4) — Added \\(250\\) and \\(150\\) for one curtain and the lining, but there are \\(3\\) curtains, so \\(3 × 250 + 150 = 900\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-UNITCONV:d18-C",
        "description": "Chose \\(225\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Changed \\(2.5\\) metres to \\(25\\) centimetres by multiplying by \\(10\\) only, so \\(3 × 25 + 150 = 225\\), but metres to centimetres needs × \\(100\\), giving \\(250\\) and a total of \\(900\\).",
        "remediation": "1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1000 g, 1 litre = 1000 ml: change every amount to the smaller unit before working."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Length",
    "question": "A shelf is \\(36\\) inches long. Asha puts \\(4\\) books on it, each \\(7\\) inches wide, and a vase that is \\(5\\) inches wide. She says: \"There is still room for one more book that is \\(7\\) inches wide.\" Is she right, and why?",
    "options": [
      {
        "text": "Yes, because the books take \\(28\\) inches, which leaves \\(8\\) inches, and \\(8\\) is more than \\(7\\).",
        "correct": false,
        "feedback": "Chose the answer that leaves \\(8\\) inches. Multiplied \\(4 × 7 = 28\\) and took it from \\(36\\), but left out the \\(5\\) inch vase. With the vase, \\(28 + 5 = 33\\) and \\(36 − 33 = 3\\) inches are left.",
        "misconceptionId": "G4-INCOMPLETE:d19-A"
      },
      {
        "text": "No, because the books and the vase take \\(33\\) inches, which leaves only \\(3\\) inches, and \\(3\\) is less than \\(7\\).",
        "correct": true,
        "feedback": "Correct. The books take \\(4 × 7 = 28\\) inches, with the vase \\(28 + 5 = 33\\) inches, so \\(36 − 33 = 3\\) inches are left, and \\(3\\) is less than \\(7\\)."
      },
      {
        "text": "Yes, because adding \\(4\\), \\(7\\) and \\(5\\) gives \\(16\\) inches, which leaves \\(20\\) inches, and \\(20\\) is more than \\(7\\).",
        "correct": false,
        "feedback": "Chose the answer that leaves \\(20\\) inches. Added \\(4 + 7 + 5 = 16\\), treating the number of books as a length instead of multiplying \\(4 × 7\\). \\(36 − 16 = 20\\), but the books and vase take \\(33\\), leaving \\(3\\) inches.",
        "misconceptionId": "G4-OPSWAP:d19-C"
      },
      {
        "text": "No, because the \\(4\\) books take \\(28\\) inches, and \\(28\\) is more than \\(7\\).",
        "correct": false,
        "feedback": "Chose the answer that compares \\(28\\) with \\(7\\). Set the width of the books alone against \\(7\\) and left out the vase and the space still free. The books and vase take \\(33\\), so \\(36 − 33 = 3\\) inches are left, less than \\(7\\).",
        "misconceptionId": "G4-INCOMPLETE:d19-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d19-A",
        "description": "Chose Yes, because the books take \\(28\\) inches, which leaves \\(8\\) inches, and \\(8\\) is more than \\(7\\).",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(4 × 7 = 28\\) and took it from \\(36\\), but left out the \\(5\\) inch vase.",
        "remediation": "With the vase, \\(28 + 5 = 33\\) and \\(36 − 33 = 3\\) inches are left."
      },
      {
        "misconceptionId": "G4-OPSWAP:d19-C",
        "description": "Chose Yes, because adding \\(4\\), \\(7\\) and \\(5\\) gives \\(16\\) inches, which leaves \\(20\\) inches, and \\(20\\) is more than \\(7\\).",
        "rootCause": "Wrong Operation Substituted — Added \\(4 + 7 + 5 = 16\\), treating the number of books as a length instead of multiplying \\(4 × 7\\).",
        "remediation": "\\(36 − 16 = 20\\), but the books and vase take \\(33\\), leaving \\(3\\) inches."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d19-D",
        "description": "Chose No, because the \\(4\\) books take \\(28\\) inches, and \\(28\\) is more than \\(7\\).",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Set the width of the books alone against \\(7\\) and left out the vase and the space still free.",
        "remediation": "The books and vase take \\(33\\), so \\(36 − 33 = 3\\) inches are left, less than \\(7\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A grocer weighs a sack of \\(7.5\\) kilograms. Ravi changes this to grams by multiplying by \\(10\\) and getting \\(75\\), then multiplying by \\(10\\) again and getting \\(750\\). He says the sack weighs \\(750\\) grams. How many grams too small is Ravi's answer?",
    "options": [
      {
        "text": "\\(7500\\) grams",
        "correct": false,
        "feedback": "Chose \\(7500\\) grams. Converted \\(7.5\\) kilograms correctly but gave the sack's mass, not how far Ravi's answer is off. The gap is \\(7500 − 750 = 6750\\).",
        "misconceptionId": "G4-OTHER:d20-A"
      },
      {
        "text": "\\(6250\\) grams",
        "correct": false,
        "feedback": "Chose \\(6250\\) grams. Multiplied only the \\(7\\) by \\(1000\\) and left out the \\(0.5\\) kilogram, then took away \\(750\\). With \\(7500\\), the gap is \\(7500 − 750 = 6750\\).",
        "misconceptionId": "G4-UNITCONV:d20-B"
      },
      {
        "text": "\\(6750\\) grams",
        "correct": true,
        "feedback": "Correct. Ravi's second step should multiply by \\(100\\), so \\(75 × 100 = 7500\\), and \\(7500 − 750 = 6750\\)."
      },
      {
        "text": "\\(750\\) grams",
        "correct": false,
        "feedback": "Chose \\(750\\) grams. Repeated Ravi's own answer instead of finding how far it is from the right one. The right answer is \\(7.5 × 10 = 75\\) and \\(75 × 100 = 7500\\), so the gap is \\(6750\\).",
        "misconceptionId": "G4-WRONGOP:d20-D"
      }
    ],
    "backward": "Multiplying a decimal by \\(10\\) and by \\(100\\), from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d20-A",
        "description": "Chose \\(7500\\) grams",
        "rootCause": "Not Yet Grouped (Grade 4) — Converted \\(7.5\\) kilograms correctly but gave the sack's mass, not how far Ravi's answer is off.",
        "remediation": "The gap is \\(7500 − 750 = 6750\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:d20-B",
        "description": "Chose \\(6250\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied only the \\(7\\) by \\(1000\\) and left out the \\(0.5\\) kilogram, then took away \\(750\\).",
        "remediation": "With \\(7500\\), the gap is \\(7500 − 750 = 6750\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d20-D",
        "description": "Chose \\(750\\) grams",
        "rootCause": "Wrong Operation Substituted — Repeated Ravi's own answer instead of finding how far it is from the right one.",
        "remediation": "The right answer is \\(7.5 × 10 = 75\\) and \\(75 × 100 = 7500\\), so the gap is \\(6750\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "The balance shown is level. The \\(5\\) objects A are identical packets of dal. What is the mass of one packet of dal?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 276\" width=\"600\" height=\"276\" role=\"img\" aria-label=\"A balance with its beam level; the left pan holds 5 identical objects labelled A and a weight of 400 grams; the right pan holds a weight of 500 grams, a weight of 500 grams, a weight of 500 grams and a weight of 250 grams; the mass of each object labelled A is not shown\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A balance with its beam level; the left pan holds 5 identical objects labelled A and a weight of 400 grams; the right pan holds a weight of 500 grams, a weight of 500 grams, a weight of 500 grams and a weight of 250 grams; the mass of each object labelled A is not shown</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"600\" height=\"276\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-balance\" data-fig=\"-\">\n<path class=\"stand\" d=\"M 300 62 L 268 236 L 332 236 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n<rect class=\"base\" x=\"220.00\" y=\"236.00\" width=\"160.00\" height=\"12.00\" fill=\"#111314\"/>\n<line class=\"beam\" x1=\"90.00\" y1=\"62.00\" x2=\"510.00\" y2=\"62.00\" stroke=\"#111314\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"300\" cy=\"62\" r=\"8\" fill=\"#111314\"/>\n<line class=\"hanger\" x1=\"90.00\" y1=\"62.00\" x2=\"15.00\" y2=\"180.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"hanger\" x1=\"90.00\" y1=\"62.00\" x2=\"165.00\" y2=\"180.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<rect class=\"pan\" x=\"15.00\" y=\"180.00\" width=\"150.00\" height=\"8.00\" fill=\"#111314\"/>\n<rect class=\"obj\" x=\"18.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"olabel\" x=\"40.00\" y=\"169.00\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\" style=\"stroke:none\">A</text>\n<rect class=\"obj\" x=\"68.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"olabel\" x=\"90.00\" y=\"169.00\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\" style=\"stroke:none\">A</text>\n<rect class=\"obj\" x=\"118.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"olabel\" x=\"140.00\" y=\"169.00\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\" style=\"stroke:none\">A</text>\n<rect class=\"obj\" x=\"18.00\" y=\"112.00\" width=\"44.00\" height=\"32.00\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"olabel\" x=\"40.00\" y=\"135.00\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\" style=\"stroke:none\">A</text>\n<rect class=\"obj\" x=\"68.00\" y=\"112.00\" width=\"44.00\" height=\"32.00\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"olabel\" x=\"90.00\" y=\"135.00\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\" style=\"stroke:none\">A</text>\n<rect class=\"weight\" x=\"118.00\" y=\"112.00\" width=\"44.00\" height=\"32.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"wnum\" x=\"140.00\" y=\"133.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">400</text>\n<line class=\"hanger\" x1=\"510.00\" y1=\"62.00\" x2=\"435.00\" y2=\"180.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"hanger\" x1=\"510.00\" y1=\"62.00\" x2=\"585.00\" y2=\"180.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<rect class=\"pan\" x=\"435.00\" y=\"180.00\" width=\"150.00\" height=\"8.00\" fill=\"#111314\"/>\n<rect class=\"weight\" x=\"438.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"wnum\" x=\"460.00\" y=\"167.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">500</text>\n<rect class=\"weight\" x=\"488.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"wnum\" x=\"510.00\" y=\"167.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">500</text>\n<rect class=\"weight\" x=\"538.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"wnum\" x=\"560.00\" y=\"167.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">500</text>\n<rect class=\"weight\" x=\"488.00\" y=\"112.00\" width=\"44.00\" height=\"32.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"wnum\" x=\"510.00\" y=\"133.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">250</text>\n<text class=\"unit\" x=\"300.00\" y=\"268.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">masses in grams</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(220\\) grams",
        "correct": false,
        "feedback": "Chose \\(220\\) grams. Left the \\(250\\) gram weight out of the right pan, \\(1500 − 400 = 1100\\), and shared it, \\(1100 ÷ 5 = 220\\). The weight is on the pan too, so the dal is \\(1350\\) and one packet is \\(270\\).",
        "misconceptionId": "G4-OTHER:d21-A"
      },
      {
        "text": "\\(270\\) grams",
        "correct": true,
        "feedback": "Correct. The right pan holds \\(500 + 500 + 500 = 1500\\), and \\(1500 + 250 = 1750\\) grams. The dal is \\(1750 − 400 = 1350\\) grams, and one packet is \\(1350 ÷ 5 = 270\\) grams."
      },
      {
        "text": "\\(350\\) grams",
        "correct": false,
        "feedback": "Chose \\(350\\) grams. Left the \\(400\\) gram weight out of the left pan and shared the whole right pan, \\(1750 ÷ 5 = 350\\). The weight is on the pan too, so the dal is \\(1750 − 400 = 1350\\) and one packet is \\(270\\).",
        "misconceptionId": "G4-OTHER:d21-C"
      },
      {
        "text": "\\(1350\\) grams",
        "correct": false,
        "feedback": "Chose \\(1350\\) grams. Found the mass of all \\(5\\) packets, \\(1750 − 400 = 1350\\), and did not share it. One packet is \\(1350 ÷ 5 = 270\\).",
        "misconceptionId": "G4-STOPPED:d21-D"
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.) (fw: in Chapter 12 two measures are combined in one problem.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d21-A",
        "description": "Chose \\(220\\) grams",
        "rootCause": "Not Yet Grouped (Grade 4) — Left the \\(250\\) gram weight out of the right pan, \\(1500 − 400 = 1100\\), and shared it, \\(1100 ÷ 5 = 220\\).",
        "remediation": "The weight is on the pan too, so the dal is \\(1350\\) and one packet is \\(270\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d21-C",
        "description": "Chose \\(350\\) grams",
        "rootCause": "Not Yet Grouped (Grade 4) — Left the \\(400\\) gram weight out of the left pan and shared the whole right pan, \\(1750 ÷ 5 = 350\\).",
        "remediation": "The weight is on the pan too, so the dal is \\(1750 − 400 = 1350\\) and one packet is \\(270\\)."
      },
      {
        "misconceptionId": "G4-STOPPED:d21-D",
        "description": "Chose \\(1350\\) grams",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found the mass of all \\(5\\) packets, \\(1750 − 400 = 1350\\), and did not share it.",
        "remediation": "One packet is \\(1350 ÷ 5 = 270\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "Four sacks are weighed on a kitchen weighing machine: \\(2.5\\) kilograms, \\(2400\\) grams, \\(2\\) kilograms \\(450\\) grams and \\(2.6\\) kilograms. Which list shows them from heaviest to lightest?",
    "options": [
      {
        "text": "\\(2.6\\) kilograms, \\(2.5\\) kilograms, \\(2\\) kilograms \\(450\\) grams, \\(2400\\) grams",
        "correct": true,
        "feedback": "Correct. In grams: \\(2.6\\) kg = \\(2.6 × 1000 = 2600\\), \\(2.5\\) kg = \\(2500\\), \\(2\\) kg \\(450\\) \\(g = 2450\\), and \\(2400\\). Heaviest first: \\(2600\\), \\(2500\\), \\(2450\\), \\(2400\\)."
      },
      {
        "text": "\\(2400\\) grams, \\(2\\) kilograms \\(450\\) grams, \\(2.5\\) kilograms, \\(2.6\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(2400\\) grams, \\(2\\) kilograms \\(450\\) grams, \\(2.5\\) kilograms, \\(2.6\\) kilograms. Listed the sacks from lightest to heaviest, which is the reverse of what was asked. Heaviest first is \\(2600\\), \\(2500\\), \\(2450\\), \\(2400\\) grams.",
        "misconceptionId": "G4-JOINTAKE:d22-B"
      },
      {
        "text": "\\(2\\) kilograms \\(450\\) grams, \\(2400\\) grams, \\(2.6\\) kilograms, \\(2.5\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(2\\) kilograms \\(450\\) grams, \\(2400\\) grams, \\(2.6\\) kilograms, \\(2.5\\) kilograms. Read \\(2.5\\) kilograms as \\(2\\) kilograms \\(5\\) grams and \\(2.6\\) kilograms as \\(2\\) kilograms \\(6\\) grams, which are \\(2005\\) g and \\(2006\\) g, so both came last. They are \\(2500\\) g and \\(2600\\) g.",
        "misconceptionId": "G4-UNITCONV:d22-C"
      },
      {
        "text": "\\(2400\\) grams, \\(2.6\\) kilograms, \\(2.5\\) kilograms, \\(2\\) kilograms \\(450\\) grams",
        "correct": false,
        "feedback": "Chose \\(2400\\) grams, \\(2.6\\) kilograms, \\(2.5\\) kilograms, \\(2\\) kilograms \\(450\\) grams. Ordered the sacks by the first number of each, \\(2400\\), then \\(2.6\\), then \\(2.5\\), then \\(2\\), without changing to one unit. In grams they are \\(2400\\), \\(2600\\), \\(2500\\) and \\(2450\\).",
        "misconceptionId": "G4-UNITCONV:d22-D"
      }
    ],
    "backward": "Comparing and ordering decimals, from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-JOINTAKE:d22-B",
        "description": "Chose \\(2400\\) grams, \\(2\\) kilograms \\(450\\) grams, \\(2.5\\) kilograms, \\(2.6\\) kilograms",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Listed the sacks from lightest to heaviest, which is the reverse of what was asked.",
        "remediation": "Heaviest first is \\(2600\\), \\(2500\\), \\(2450\\), \\(2400\\) grams."
      },
      {
        "misconceptionId": "G4-UNITCONV:d22-C",
        "description": "Chose \\(2\\) kilograms \\(450\\) grams, \\(2400\\) grams, \\(2.6\\) kilograms, \\(2.5\\) kilograms",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Read \\(2.5\\) kilograms as \\(2\\) kilograms \\(5\\) grams and \\(2.6\\) kilograms as \\(2\\) kilograms \\(6\\) grams, which are \\(2005\\) g and \\(2006\\) g, so both came last.",
        "remediation": "They are \\(2500\\) g and \\(2600\\) g."
      },
      {
        "misconceptionId": "G4-UNITCONV:d22-D",
        "description": "Chose \\(2400\\) grams, \\(2.6\\) kilograms, \\(2.5\\) kilograms, \\(2\\) kilograms \\(450\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Ordered the sacks by the first number of each, \\(2400\\), then \\(2.6\\), then \\(2.5\\), then \\(2\\), without changing to one unit.",
        "remediation": "In grams they are \\(2400\\), \\(2600\\), \\(2500\\) and \\(2450\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "A school water tank holds \\(40\\) litres. A gardener fills \\(3\\) buckets of \\(8\\) litres each from it. The water that is left is shared equally among \\(4\\) classrooms. How many litres does each classroom get?",
    "options": [
      {
        "text": "\\(10\\) litres",
        "correct": false,
        "feedback": "Chose \\(10\\) litres. Shared the full \\(40\\) litres among the \\(4\\) classrooms, \\(40 ÷ 4 = 10\\), and left out the three buckets already filled.",
        "misconceptionId": "G4-INCOMPLETE:d23-A"
      },
      {
        "text": "\\(16\\) litres",
        "correct": false,
        "feedback": "Chose \\(16\\) litres. Subtracted \\(40 − 24 = 16\\) and gave that, without sharing it among \\(4\\) classrooms.",
        "misconceptionId": "G4-INCOMPLETE:d23-B"
      },
      {
        "text": "\\(4\\) litres",
        "correct": true,
        "feedback": "Correct. \\(3 × 8 = 24\\) litres in the buckets, \\(40 − 24 = 16\\) left, then \\(16 ÷ 4 = 4\\) litres for each classroom."
      },
      {
        "text": "\\(6\\) litres",
        "correct": false,
        "feedback": "Chose \\(6\\) litres. Counted only two buckets, \\(2 × 8 = 16\\), so \\(40 − 16 = 24\\) and \\(24 ÷ 4 = 6\\).",
        "misconceptionId": "G4-INCOMPLETE:d23-D"
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d23-A",
        "description": "Chose \\(10\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Shared the full \\(40\\) litres among the \\(4\\) classrooms, \\(40 ÷ 4 = 10\\), and left out the three buckets already filled.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d23-B",
        "description": "Chose \\(16\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted \\(40 − 24 = 16\\) and gave that, without sharing it among \\(4\\) classrooms.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d23-D",
        "description": "Chose \\(6\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted only two buckets, \\(2 × 8 = 16\\), so \\(40 − 16 = 24\\) and \\(24 ÷ 4 = 6\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "At a post office, a parcel costs ₹ \\(20\\) for the first \\(500\\) grams. Each further \\(100\\) grams costs ₹ \\(3\\). A parcel has a mass of \\(1.2\\) kilograms. How much does it cost?",
    "options": [
      {
        "text": "₹ \\(27\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(27\\). Added the first ₹ \\(20\\) to the \\(7\\) steps without multiplying by \\(3\\), so \\(20 + 7 = 27\\), but each step costs ₹ \\(3\\), so \\(20 + 7 × 3 = 41\\).",
        "misconceptionId": "G4-INCOMPLETE:d24-A"
      },
      {
        "text": "₹ \\(56\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(56\\). Counted the whole \\(1200\\) grams as \\(12\\) steps of \\(100\\) grams, so \\(12 × 3 = 36\\) and \\(36 + 20 = 56\\), but the first \\(500\\) grams are already paid for and only \\(7\\) steps are extra, giving \\(41\\).",
        "misconceptionId": "G4-UNITCONV:d24-B"
      },
      {
        "text": "₹ \\(36\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(36\\). Multiplied \\(12\\) steps by \\(3\\) and left out the first ₹ \\(20\\), so the total is \\(36\\), but the first \\(500\\) grams cost ₹ \\(20\\) and only \\(7\\) steps are extra, giving \\(41\\).",
        "misconceptionId": "G4-INCOMPLETE:d24-C"
      },
      {
        "text": "₹ \\(41\\)",
        "correct": true,
        "feedback": "Correct. Parcel: \\(1.2\\) kg = \\(1200\\) g; further: \\(1200 − 500 = 700\\); \\(700 ÷ 100 = 7\\) steps; \\(7 × 3 = 21\\); add the first ₹ \\(20\\): \\(20 + 21 = 41\\)."
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d24-A",
        "description": "Chose ₹ \\(27\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the first ₹ \\(20\\) to the \\(7\\) steps without multiplying by \\(3\\), so \\(20 + 7 = 27\\), but each step costs ₹ \\(3\\), so \\(20 + 7 × 3 = 41\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-UNITCONV:d24-B",
        "description": "Chose ₹ \\(56\\)",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Counted the whole \\(1200\\) grams as \\(12\\) steps of \\(100\\) grams, so \\(12 × 3 = 36\\) and \\(36 + 20 = 56\\), but the first \\(500\\) grams are already paid for and only \\(7\\) steps are extra, giving \\(41\\).",
        "remediation": "1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1000 g, 1 litre = 1000 ml: change every amount to the smaller unit before working."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d24-C",
        "description": "Chose ₹ \\(36\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(12\\) steps by \\(3\\) and left out the first ₹ \\(20\\), so the total is \\(36\\), but the first \\(500\\) grams cost ₹ \\(20\\) and only \\(7\\) steps are extra, giving \\(41\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Length",
    "question": "A bean plant grew \\(3\\) centimetres each week for \\(4\\) weeks, then \\(5\\) centimetres each week for \\(2\\) weeks. It is now \\(52\\) centimetres tall. How tall was it at the start?",
    "options": [
      {
        "text": "\\(22\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(22\\) centimetres. Added the growth, \\(3 × 4 = 12\\) and \\(5 × 2 = 10\\), to get \\(22\\), and stopped before taking it from \\(52\\). \\(52 − 22 = 30\\) cm.",
        "misconceptionId": "G4-STOPPED:r1-A"
      },
      {
        "text": "\\(44\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(44\\) centimetres. Added the two weekly amounts, \\(3 + 5 = 8\\), and took that from \\(52\\), ignoring how many weeks each lasted. \\(52 − 8 = 44\\), but the growth is \\(22\\), so \\(52 − 22 = 30\\) cm.",
        "misconceptionId": "G4-INCOMPLETE:r1-B"
      },
      {
        "text": "\\(74\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(74\\) centimetres. Added the growth to the height now, \\(52 + 22 = 74\\), instead of taking it away. The plant started lower: \\(52 − 22 = 30\\) cm.",
        "misconceptionId": "G4-OPSWAP:r1-C"
      },
      {
        "text": "\\(30\\) centimetres",
        "correct": true,
        "feedback": "Correct. Growth is \\(3 × 4 = 12\\) cm and \\(5 × 2 = 10\\) cm, so \\(22\\) cm in all, and \\(52 − 22 = 30\\) cm."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working backwards from a total to the starting length.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r1-A",
        "description": "Chose \\(22\\) centimetres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the growth, \\(3 × 4 = 12\\) and \\(5 × 2 = 10\\), to get \\(22\\), and stopped before taking it from \\(52\\).",
        "remediation": "\\(52 − 22 = 30\\) cm."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r1-B",
        "description": "Chose \\(44\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the two weekly amounts, \\(3 + 5 = 8\\), and took that from \\(52\\), ignoring how many weeks each lasted.",
        "remediation": "\\(52 − 8 = 44\\), but the growth is \\(22\\), so \\(52 − 22 = 30\\) cm."
      },
      {
        "misconceptionId": "G4-OPSWAP:r1-C",
        "description": "Chose \\(74\\) centimetres",
        "rootCause": "Wrong Operation Substituted — Added the growth to the height now, \\(52 + 22 = 74\\), instead of taking it away.",
        "remediation": "The plant started lower: \\(52 − 22 = 30\\) cm."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A milkman's can holds \\(9.6\\) litres. He fills a jug with \\(2.5\\) litres and a pot with \\(1800\\) millilitres. How many millilitres stay in the can?",
    "options": [
      {
        "text": "\\(7550\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(7550\\) millilitres. Multiplied \\(2.5\\) litres by \\(100\\) to get \\(250\\) millilitres instead of by \\(1000\\). With \\(2500\\), \\(9600 − 2500 − 1800 = 5300\\).",
        "misconceptionId": "G4-UNITCONV:r2-A"
      },
      {
        "text": "\\(5300\\) millilitres",
        "correct": true,
        "feedback": "Correct. \\(9.6 × 1000 = 9600\\) and \\(2.5 × 1000 = 2500\\), so \\(9600 − 2500 = 7100\\) and \\(7100 − 1800 = 5300\\)."
      },
      {
        "text": "\\(7100\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(7100\\) millilitres. Took away only the jug, \\(9600 − 2500\\), and left out the pot of \\(1800\\). Taking away both gives \\(7100 − 1800 = 5300\\).",
        "misconceptionId": "G4-INCOMPLETE:r2-C"
      },
      {
        "text": "\\(13\\,900\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(13\\,900\\) millilitres. Added the jug and the pot to the \\(9600\\) instead of taking them away. What stays is \\(9600 − 2500 − 1800 = 5300\\).",
        "misconceptionId": "G4-JOINTAKE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking converted pieces away from a whole.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:r2-A",
        "description": "Chose \\(7550\\) millilitres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(2.5\\) litres by \\(100\\) to get \\(250\\) millilitres instead of by \\(1000\\).",
        "remediation": "With \\(2500\\), \\(9600 − 2500 − 1800 = 5300\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r2-C",
        "description": "Chose \\(7100\\) millilitres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the jug, \\(9600 − 2500\\), and left out the pot of \\(1800\\).",
        "remediation": "Taking away both gives \\(7100 − 1800 = 5300\\)."
      },
      {
        "misconceptionId": "G4-JOINTAKE:r2-D",
        "description": "Chose \\(13\\,900\\) millilitres",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the jug and the pot to the \\(9600\\) instead of taking them away.",
        "remediation": "What stays is \\(9600 − 2500 − 1800 = 5300\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "A post office van carries \\(5\\) parcels of \\(3\\) kilograms each and \\(4\\) parcels of \\(5\\) kilograms each. The van can carry at most \\(50\\) kilograms. How much more mass can be loaded into the van?",
    "options": [
      {
        "text": "\\(35\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(35\\) kilograms. Found the load of the van, \\(15 + 20 = 35\\), and stopped. That is what is on board, and the room left is \\(50 − 35 = 15\\).",
        "misconceptionId": "G4-STOPPED:r3-A"
      },
      {
        "text": "\\(30\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(30\\) kilograms. Left the parcels of \\(3\\) kilograms out and took away only the other group, \\(50 − 20 = 30\\). Both groups are on board, so \\(50 − 35 = 15\\).",
        "misconceptionId": "G4-INCOMPLETE:r3-B"
      },
      {
        "text": "\\(15\\) kilograms",
        "correct": true,
        "feedback": "Correct. The parcels weigh \\(5 × 3 = 15\\) and \\(4 × 5 = 20\\), so the load is \\(15 + 20 = 35\\) kilograms and \\(50 − 35 = 15\\) kilograms more can go in."
      },
      {
        "text": "\\(85\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(85\\) kilograms. Added the load to the limit, \\(50 + 35 = 85\\). The limit is the most the van can carry, so the room left is \\(50 − 35 = 15\\).",
        "misconceptionId": "G4-JOINTAKE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the mass of two groups of equal things and comparing it with another mass.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r3-A",
        "description": "Chose \\(35\\) kilograms",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found the load of the van, \\(15 + 20 = 35\\), and stopped.",
        "remediation": "That is what is on board, and the room left is \\(50 − 35 = 15\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r3-B",
        "description": "Chose \\(30\\) kilograms",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left the parcels of \\(3\\) kilograms out and took away only the other group, \\(50 − 20 = 30\\).",
        "remediation": "Both groups are on board, so \\(50 − 35 = 15\\)."
      },
      {
        "misconceptionId": "G4-JOINTAKE:r3-D",
        "description": "Chose \\(85\\) kilograms",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the load to the limit, \\(50 + 35 = 85\\).",
        "remediation": "The limit is the most the van can carry, so the room left is \\(50 − 35 = 15\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "The bars shown are the liquid levels in two measuring cylinders, cylinder A and cylinder B, and the scale of cylinder B is a close-up of its top part. Which cylinder holds more liquid, and how much liquid is in that cylinder?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 396 298\" width=\"396\" height=\"298\" role=\"img\" aria-label=\"Two vertical bars, side by side, labelled A on the left and B on the right; bar A's scale runs from 0 to 400 millilitres in 4 equal steps, with every mark numbered, and the bar is filled to a level to be read from the scale; bar B's scale runs from 300 to 800 millilitres in 10 equal steps, with a number printed at every 2 steps, and the bar is filled to a level to be read from the scale\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two vertical bars, side by side, labelled A on the left and B on the right; bar A's scale runs from 0 to 400 millilitres in 4 equal steps, with every mark numbered, and the bar is filled to a level to be read from the scale; bar B's scale runs from 300 to 800 millilitres in 10 equal steps, with a number printed at every 2 steps, and the bar is filled to a level to be read from the scale</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"396\" height=\"298\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-vbar\" data-fig=\"A\">\n<rect class=\"vessel\" x=\"30.00\" y=\"104.00\" width=\"44.00\" height=\"160.00\" fill=\"#ffffff\"/>\n<rect class=\"bar\" x=\"30.00\" y=\"144.00\" width=\"44.00\" height=\"120.00\" fill=\"#fbe6a0\"/>\n<rect class=\"hatch\" x=\"30.00\" y=\"144.00\" width=\"44.00\" height=\"120.00\" fill=\"url(#h1)\"/>\n<rect class=\"frame\" x=\"30.00\" y=\"104.00\" width=\"44.00\" height=\"160.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"264.00\" x2=\"94.00\" y2=\"264.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"224.00\" x2=\"94.00\" y2=\"224.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"184.00\" x2=\"94.00\" y2=\"184.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"144.00\" x2=\"94.00\" y2=\"144.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"104.00\" x2=\"94.00\" y2=\"104.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"99.00\" y=\"268.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"99.00\" y=\"228.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">100</text>\n<text class=\"numeral\" x=\"99.00\" y=\"188.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">200</text>\n<text class=\"numeral\" x=\"99.00\" y=\"148.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">300</text>\n<text class=\"numeral\" x=\"99.00\" y=\"108.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">400</text>\n<text class=\"unit\" x=\"52.00\" y=\"290.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">millilitres</text>\n<text class=\"label\" x=\"52.00\" y=\"24.00\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">A</text>\n</g>\n<g class=\"fig fig-vbar\" data-fig=\"B\">\n<rect class=\"vessel\" x=\"236.00\" y=\"44.00\" width=\"44.00\" height=\"220.00\" fill=\"#ffffff\"/>\n<rect class=\"bar\" x=\"236.00\" y=\"154.00\" width=\"44.00\" height=\"110.00\" fill=\"#fbe6a0\"/>\n<rect class=\"hatch\" x=\"236.00\" y=\"154.00\" width=\"44.00\" height=\"110.00\" fill=\"url(#h1)\"/>\n<rect class=\"frame\" x=\"236.00\" y=\"44.00\" width=\"44.00\" height=\"220.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"280.00\" y1=\"264.00\" x2=\"300.00\" y2=\"264.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"280.00\" y1=\"242.00\" x2=\"288.00\" y2=\"242.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"280.00\" y1=\"220.00\" x2=\"300.00\" y2=\"220.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"280.00\" y1=\"198.00\" x2=\"288.00\" y2=\"198.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"280.00\" y1=\"176.00\" x2=\"300.00\" y2=\"176.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"280.00\" y1=\"154.00\" x2=\"288.00\" y2=\"154.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"280.00\" y1=\"132.00\" x2=\"300.00\" y2=\"132.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"280.00\" y1=\"110.00\" x2=\"288.00\" y2=\"110.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"280.00\" y1=\"88.00\" x2=\"300.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"280.00\" y1=\"66.00\" x2=\"288.00\" y2=\"66.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"280.00\" y1=\"44.00\" x2=\"300.00\" y2=\"44.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"305.00\" y=\"268.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">300</text>\n<text class=\"numeral\" x=\"305.00\" y=\"224.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">400</text>\n<text class=\"numeral\" x=\"305.00\" y=\"180.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">500</text>\n<text class=\"numeral\" x=\"305.00\" y=\"136.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">600</text>\n<text class=\"numeral\" x=\"305.00\" y=\"92.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">700</text>\n<text class=\"numeral\" x=\"305.00\" y=\"48.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">800</text>\n<text class=\"unit\" x=\"258.00\" y=\"290.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">millilitres</text>\n<text class=\"label\" x=\"258.00\" y=\"24.00\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#111314\">B</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "Cylinder B, with \\(550\\) millilitres",
        "correct": true,
        "feedback": "Correct. Cylinder A: \\(4\\) steps from \\(0\\) to \\(400\\) make each step \\(400 ÷ 4 = 100\\), \\(3 × 100 = 300\\) ml. Cylinder B: \\(800 − 300 = 500\\), \\(500 ÷ 10 = 50\\), \\(300 + 5 × 50 = 550\\) ml. Cylinder B holds more, \\(550\\) ml."
      },
      {
        "text": "Cylinder A, with \\(300\\) millilitres",
        "correct": false,
        "feedback": "Chose cylinder A, with \\(300\\) millilitres. Compared the step sizes, \\(100\\) and \\(50\\), and picked cylinder A because its steps are bigger, without adding the start of cylinder B's scale. Cylinder B reads \\(300 + 5 × 50 = 550\\), which is more than \\(300\\).",
        "misconceptionId": "G4-INSTRUMENT:r4-B"
      },
      {
        "text": "Cylinder B, with \\(250\\) millilitres",
        "correct": false,
        "feedback": "Chose cylinder B, with \\(250\\) millilitres. Multiplied \\(5 × 50 = 250\\) and stopped, without adding the start of the scale. The level is \\(5\\) steps above \\(300\\), so \\(300 + 250 = 550\\).",
        "misconceptionId": "G4-INSTRUMENT:r4-C"
      },
      {
        "text": "Cylinder B, with \\(600\\) millilitres",
        "correct": false,
        "feedback": "Chose cylinder B, with \\(600\\) millilitres. Counted the marks above \\(300\\) on cylinder B as \\(6\\) and added \\(6 × 50 = 300\\) to \\(300\\), but the level is \\(5\\) steps above \\(300\\). \\(300 + 5 × 50 = 550\\).",
        "misconceptionId": "G4-INSTRUMENT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two readings from scales with different step sizes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INSTRUMENT:r4-B",
        "description": "Chose Cylinder A, with \\(300\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — With \\(300\\) millilitres.",
        "remediation": "Compared the step sizes, \\(100\\) and \\(50\\), and picked cylinder A because its steps are bigger, without adding the start of cylinder B's scale. Cylinder B reads \\(300 + 5 × 50 = 550\\), which is more than \\(300\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:r4-C",
        "description": "Chose Cylinder B, with \\(250\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — With \\(250\\) millilitres.",
        "remediation": "Multiplied \\(5 × 50 = 250\\) and stopped, without adding the start of the scale. The level is \\(5\\) steps above \\(300\\), so \\(300 + 250 = 550\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:r4-D",
        "description": "Chose Cylinder B, with \\(600\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — With \\(600\\) millilitres.",
        "remediation": "Counted the marks above \\(300\\) on cylinder B as \\(6\\) and added \\(6 × 50 = 300\\) to \\(300\\), but the level is \\(5\\) steps above \\(300\\). \\(300 + 5 × 50 = 550\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "A garden tank holds \\(78\\) litres when full. It is filled with four cans of \\(9\\) litres each, then some cans of \\(6\\) litres each, and a hose adds the last \\(12\\) litres. How many cans of \\(6\\) litres were used?",
    "options": [
      {
        "text": "\\(5\\) cans",
        "correct": true,
        "feedback": "Correct. \\(4 × 9 = 36\\) litres, then \\(78 − 36 = 42\\), and the hose adds \\(12\\), so \\(42 − 12 = 30\\) litres are in cans of \\(6\\) litres, and \\(30 ÷ 6 = 5\\) cans."
      },
      {
        "text": "\\(11\\) cans",
        "correct": false,
        "feedback": "Chose \\(11\\) cans. Left the four cans of \\(9\\) litres out, \\(78 − 12 = 66\\), and shared it, \\(66 ÷ 6 = 11\\). Those \\(36\\) litres are filled too, so the cans of \\(6\\) litres hold \\(66 − 36 = 30\\), and \\(30 ÷ 6 = 5\\).",
        "misconceptionId": "G4-OTHER:r5-B"
      },
      {
        "text": "\\(13\\) cans",
        "correct": false,
        "feedback": "Chose \\(13\\) cans. Shared the whole tank among cans of \\(6\\) litres, \\(78 ÷ 6 = 13\\), without taking away the other fills. The cans of \\(6\\) litres hold \\(78 − 36 − 12 = 30\\), and \\(30 ÷ 6 = 5\\).",
        "misconceptionId": "G4-INCOMPLETE:r5-C"
      },
      {
        "text": "\\(7\\) cans",
        "correct": false,
        "feedback": "Chose \\(7\\) cans. Left the hose's \\(12\\) litres out, \\(78 − 36 = 42\\), and shared it, \\(42 ÷ 6 = 7\\). The hose fills \\(12\\) litres too, so the cans of \\(6\\) litres hold \\(42 − 12 = 30\\), and \\(30 ÷ 6 = 5\\).",
        "misconceptionId": "G4-OTHER:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking the totals of several equal containers away from a full drum.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r5-B",
        "description": "Chose \\(11\\) cans",
        "rootCause": "Not Yet Grouped (Grade 4) — Left the four cans of \\(9\\) litres out, \\(78 − 12 = 66\\), and shared it, \\(66 ÷ 6 = 11\\).",
        "remediation": "Those \\(36\\) litres are filled too, so the cans of \\(6\\) litres hold \\(66 − 36 = 30\\), and \\(30 ÷ 6 = 5\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r5-C",
        "description": "Chose \\(13\\) cans",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Shared the whole tank among cans of \\(6\\) litres, \\(78 ÷ 6 = 13\\), without taking away the other fills.",
        "remediation": "The cans of \\(6\\) litres hold \\(78 − 36 − 12 = 30\\), and \\(30 ÷ 6 = 5\\)."
      },
      {
        "misconceptionId": "G4-OTHER:r5-D",
        "description": "Chose \\(7\\) cans",
        "rootCause": "Not Yet Grouped (Grade 4) — Left the hose's \\(12\\) litres out, \\(78 − 36 = 42\\), and shared it, \\(42 ÷ 6 = 7\\).",
        "remediation": "The hose fills \\(12\\) litres too, so the cans of \\(6\\) litres hold \\(42 − 12 = 30\\), and \\(30 ÷ 6 = 5\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "A hardware shop pays ₹ \\(25\\) for each of the first \\(12\\) metres of rope it orders. Each metre after that costs ₹ \\(15\\). The shop orders \\(16\\) metres. How much does it pay?",
    "options": [
      {
        "text": "₹ \\(400\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(400\\). Multiplied all \\(16\\) metres by \\(25\\), but only the first \\(12\\) metres cost ₹ \\(25\\), so \\(12 × 25 + 4 × 15 = 360\\).",
        "misconceptionId": "G4-INCOMPLETE:r6-A"
      },
      {
        "text": "₹ \\(360\\)",
        "correct": true,
        "feedback": "Correct. Metres after \\(12\\): \\(16 − 12 = 4\\); first band: \\(12 × 25 = 300\\); second band: \\(4 × 15 = 60\\); total: \\(300 + 60 = 360\\)."
      },
      {
        "text": "₹ \\(280\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(280\\). Swapped the prices, so \\(12 × 15 = 180\\) and \\(4 × 25 = 100\\) and the total is \\(280\\), but the first \\(12\\) metres cost ₹ \\(25\\) each, giving \\(300 + 60 = 360\\).",
        "misconceptionId": "G4-OTHER:r6-C"
      },
      {
        "text": "₹ \\(304\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(304\\). Added the \\(4\\) extra metres to \\(300\\) instead of multiplying them by ₹ \\(15\\), so \\(300 + 4 = 304\\), but \\(4 × 15 = 60\\) and the total is \\(360\\).",
        "misconceptionId": "G4-OPSWAP:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for charging two bands at two different prices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r6-A",
        "description": "Chose ₹ \\(400\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied all \\(16\\) metres by \\(25\\), but only the first \\(12\\) metres cost ₹ \\(25\\), so \\(12 × 25 + 4 × 15 = 360\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:r6-C",
        "description": "Chose ₹ \\(280\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Swapped the prices, so \\(12 × 15 = 180\\) and \\(4 × 25 = 100\\) and the total is \\(280\\), but the first \\(12\\) metres cost ₹ \\(25\\) each, giving \\(300 + 60 = 360\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OPSWAP:r6-D",
        "description": "Chose ₹ \\(304\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(4\\) extra metres to \\(300\\) instead of multiplying them by ₹ \\(15\\), so \\(300 + 4 = 304\\), but \\(4 × 15 = 60\\) and the total is \\(360\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Length",
    "question": "A carpenter has a plank \\(20\\) feet long. He needs \\(3\\) pieces that are \\(4\\) feet long and \\(2\\) pieces that are \\(3\\) feet long. His helper says: \"At least \\(3\\) feet of the plank will be left over.\" Is the helper right, and why?",
    "options": [
      {
        "text": "Yes, because the three longer pieces use \\(12\\) feet, which leaves \\(8\\) feet, and \\(8\\) is more than \\(3\\).",
        "correct": false,
        "feedback": "Chose the answer that leaves \\(8\\) feet. Multiplied \\(3 × 4 = 12\\) and took it from \\(20\\), but left out the two \\(3\\) feet pieces. With them the pieces use \\(12 + 6 = 18\\), leaving \\(2\\) feet.",
        "misconceptionId": "G4-INCOMPLETE:r7-A"
      },
      {
        "text": "Yes, because one piece of each length uses \\(7\\) feet, which leaves \\(13\\) feet, and \\(13\\) is more than \\(3\\).",
        "correct": false,
        "feedback": "Chose the answer that leaves \\(13\\) feet. Added one piece of each length, \\(4 + 3 = 7\\), and ignored how many of each are needed. \\(3 × 4 = 12\\) and \\(2 × 3 = 6\\) make \\(18\\), leaving \\(2\\) feet.",
        "misconceptionId": "G4-INCOMPLETE:r7-B"
      },
      {
        "text": "No, because the five pieces use \\(18\\) feet, which leaves only \\(2\\) feet, and \\(2\\) is less than \\(3\\).",
        "correct": true,
        "feedback": "Correct. The pieces use \\(3 × 4 = 12\\) and \\(2 × 3 = 6\\), so \\(18\\) feet, and \\(20 − 18 = 2\\) feet, which is less than \\(3\\)."
      },
      {
        "text": "No, because the three longer pieces use \\(12\\) feet, and \\(12\\) is more than \\(3\\).",
        "correct": false,
        "feedback": "Chose the answer that compares \\(12\\) with \\(3\\). Set the three longer pieces alone against \\(3\\) and left out the two shorter pieces. All five pieces use \\(12 + 6 = 18\\), so \\(20 − 18 = 2\\) feet are left, less than \\(3\\).",
        "misconceptionId": "G4-INCOMPLETE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about lengths on a shelf.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r7-A",
        "description": "Chose Yes, because the three longer pieces use \\(12\\) feet, which leaves \\(8\\) feet, and \\(8\\) is more than \\(3\\).",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(3 × 4 = 12\\) and took it from \\(20\\), but left out the two \\(3\\) feet pieces.",
        "remediation": "With them the pieces use \\(12 + 6 = 18\\), leaving \\(2\\) feet."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r7-B",
        "description": "Chose Yes, because one piece of each length uses \\(7\\) feet, which leaves \\(13\\) feet, and \\(13\\) is more than \\(3\\).",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added one piece of each length, \\(4 + 3 = 7\\), and ignored how many of each are needed.",
        "remediation": "\\(3 × 4 = 12\\) and \\(2 × 3 = 6\\) make \\(18\\), leaving \\(2\\) feet."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r7-D",
        "description": "Chose No, because the three longer pieces use \\(12\\) feet, and \\(12\\) is more than \\(3\\).",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Set the three longer pieces alone against \\(3\\) and left out the two shorter pieces.",
        "remediation": "All five pieces use \\(12 + 6 = 18\\), so \\(20 − 18 = 2\\) feet are left, less than \\(3\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A grocer opens a \\(10\\) kilogram sack of sugar. He packs two bags of \\(2.4\\) kilograms each and one bag of \\(1500\\) grams. How many grams of sugar are left in the sack?",
    "options": [
      {
        "text": "\\(4500\\) grams",
        "correct": false,
        "feedback": "Chose \\(4500\\) grams. Used \\(2\\) kilograms for each bag and left out the \\(0.4\\) kilogram, so the bags came to \\(4000 + 1500 = 5500\\). With \\(2400\\) each they are \\(6300\\), and \\(10\\,000 − 6300 = 3700\\).",
        "misconceptionId": "G4-INCOMPLETE:r8-A"
      },
      {
        "text": "\\(8020\\) grams",
        "correct": false,
        "feedback": "Chose \\(8020\\) grams. Multiplied \\(2.4\\) kilograms by \\(100\\) to get \\(240\\) grams, so the bags came to \\(480 + 1500 = 1980\\). With \\(2400\\) each, the bags are \\(6300\\) and \\(10\\,000 − 6300 = 3700\\).",
        "misconceptionId": "G4-UNITCONV:r8-B"
      },
      {
        "text": "\\(16\\,300\\) grams",
        "correct": false,
        "feedback": "Chose \\(16\\,300\\) grams. Added the \\(6300\\) packed to the \\(10\\,000\\) in the sack instead of taking it away. What is left is \\(10\\,000 − 6300 = 3700\\).",
        "misconceptionId": "G4-OPSWAP:r8-C"
      },
      {
        "text": "\\(3700\\) grams",
        "correct": true,
        "feedback": "Correct. \\(2.4\\) kilograms is \\(2400\\) grams, so \\(2400 + 2400 + 1500 = 6300\\), and \\(10\\) kilograms is \\(10\\,000\\), so \\(10\\,000 − 6300 = 3700\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding converted lengths and taking them from a whole.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r8-A",
        "description": "Chose \\(4500\\) grams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used \\(2\\) kilograms for each bag and left out the \\(0.4\\) kilogram, so the bags came to \\(4000 + 1500 = 5500\\).",
        "remediation": "With \\(2400\\) each they are \\(6300\\), and \\(10\\,000 − 6300 = 3700\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:r8-B",
        "description": "Chose \\(8020\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(2.4\\) kilograms by \\(100\\) to get \\(240\\) grams, so the bags came to \\(480 + 1500 = 1980\\).",
        "remediation": "With \\(2400\\) each, the bags are \\(6300\\) and \\(10\\,000 − 6300 = 3700\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:r8-C",
        "description": "Chose \\(16\\,300\\) grams",
        "rootCause": "Wrong Operation Substituted — Added the \\(6300\\) packed to the \\(10\\,000\\) in the sack instead of taking it away.",
        "remediation": "What is left is \\(10\\,000 − 6300 = 3700\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "The balance shown is level. The \\(4\\) objects C are identical crates of tomatoes. What is the mass of one crate of tomatoes?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 276\" width=\"600\" height=\"276\" role=\"img\" aria-label=\"A balance with its beam level; the left pan holds 4 identical objects labelled C, a weight of 4 kilograms and a weight of 4 kilograms; the right pan holds a weight of 15 kilograms, a weight of 15 kilograms, a weight of 15 kilograms and a weight of 15 kilograms; the mass of each object labelled C is not shown\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A balance with its beam level; the left pan holds 4 identical objects labelled C, a weight of 4 kilograms and a weight of 4 kilograms; the right pan holds a weight of 15 kilograms, a weight of 15 kilograms, a weight of 15 kilograms and a weight of 15 kilograms; the mass of each object labelled C is not shown</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"600\" height=\"276\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-balance\" data-fig=\"-\">\n<path class=\"stand\" d=\"M 300 62 L 268 236 L 332 236 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n<rect class=\"base\" x=\"220.00\" y=\"236.00\" width=\"160.00\" height=\"12.00\" fill=\"#111314\"/>\n<line class=\"beam\" x1=\"90.00\" y1=\"62.00\" x2=\"510.00\" y2=\"62.00\" stroke=\"#111314\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"300\" cy=\"62\" r=\"8\" fill=\"#111314\"/>\n<line class=\"hanger\" x1=\"90.00\" y1=\"62.00\" x2=\"15.00\" y2=\"180.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"hanger\" x1=\"90.00\" y1=\"62.00\" x2=\"165.00\" y2=\"180.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<rect class=\"pan\" x=\"15.00\" y=\"180.00\" width=\"150.00\" height=\"8.00\" fill=\"#111314\"/>\n<rect class=\"obj\" x=\"18.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"olabel\" x=\"40.00\" y=\"169.00\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\" style=\"stroke:none\">C</text>\n<rect class=\"obj\" x=\"68.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"olabel\" x=\"90.00\" y=\"169.00\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\" style=\"stroke:none\">C</text>\n<rect class=\"obj\" x=\"118.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"olabel\" x=\"140.00\" y=\"169.00\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\" style=\"stroke:none\">C</text>\n<rect class=\"obj\" x=\"18.00\" y=\"112.00\" width=\"44.00\" height=\"32.00\" fill=\"#c55347\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"olabel\" x=\"40.00\" y=\"135.00\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\" style=\"stroke:none\">C</text>\n<rect class=\"weight\" x=\"68.00\" y=\"112.00\" width=\"44.00\" height=\"32.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"wnum\" x=\"90.00\" y=\"133.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">4</text>\n<rect class=\"weight\" x=\"118.00\" y=\"112.00\" width=\"44.00\" height=\"32.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"wnum\" x=\"140.00\" y=\"133.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">4</text>\n<line class=\"hanger\" x1=\"510.00\" y1=\"62.00\" x2=\"435.00\" y2=\"180.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"hanger\" x1=\"510.00\" y1=\"62.00\" x2=\"585.00\" y2=\"180.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<rect class=\"pan\" x=\"435.00\" y=\"180.00\" width=\"150.00\" height=\"8.00\" fill=\"#111314\"/>\n<rect class=\"weight\" x=\"438.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"wnum\" x=\"460.00\" y=\"167.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">15</text>\n<rect class=\"weight\" x=\"488.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"wnum\" x=\"510.00\" y=\"167.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">15</text>\n<rect class=\"weight\" x=\"538.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"wnum\" x=\"560.00\" y=\"167.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">15</text>\n<rect class=\"weight\" x=\"488.00\" y=\"112.00\" width=\"44.00\" height=\"32.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"wnum\" x=\"510.00\" y=\"133.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">15</text>\n<text class=\"unit\" x=\"300.00\" y=\"268.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">masses in kilograms</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(13\\) kilograms",
        "correct": true,
        "feedback": "Correct. The right pan holds \\(4 × 15 = 60\\) kilograms, and the \\(2\\) weights on the left pan are \\(4 + 4 = 8\\), so the crates are \\(60 − 8 = 52\\) kilograms and one crate is \\(52 ÷ 4 = 13\\) kilograms."
      },
      {
        "text": "\\(14\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(14\\) kilograms. Took away only one weight of \\(4\\) kilograms, \\(60 − 4 = 56\\), and shared it, \\(56 ÷ 4 = 14\\). Both weights are on the left pan, so the crates are \\(60 − 8 = 52\\) and one crate is \\(13\\).",
        "misconceptionId": "G4-INCOMPLETE:r9-B"
      },
      {
        "text": "\\(17\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(17\\) kilograms. Added the two weights to the \\(60\\) instead of taking them away, \\(60 + 8 = 68\\), and shared it, \\(68 ÷ 4 = 17\\). The weights share the left pan with the crates, so the crates are \\(52\\) and one crate is \\(13\\).",
        "misconceptionId": "G4-JOINTAKE:r9-C"
      },
      {
        "text": "\\(52\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(52\\) kilograms. Found the mass of all \\(4\\) crates, \\(60 − 8 = 52\\), and did not share it. One crate is \\(52 ÷ 4 = 13\\).",
        "misconceptionId": "G4-STOPPED:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the mass of one of several equal packets from a level balance.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r9-B",
        "description": "Chose \\(14\\) kilograms",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only one weight of \\(4\\) kilograms, \\(60 − 4 = 56\\), and shared it, \\(56 ÷ 4 = 14\\).",
        "remediation": "Both weights are on the left pan, so the crates are \\(60 − 8 = 52\\) and one crate is \\(13\\)."
      },
      {
        "misconceptionId": "G4-JOINTAKE:r9-C",
        "description": "Chose \\(17\\) kilograms",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the two weights to the \\(60\\) instead of taking them away, \\(60 + 8 = 68\\), and shared it, \\(68 ÷ 4 = 17\\).",
        "remediation": "The weights share the left pan with the crates, so the crates are \\(52\\) and one crate is \\(13\\)."
      },
      {
        "misconceptionId": "G4-STOPPED:r9-D",
        "description": "Chose \\(52\\) kilograms",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found the mass of all \\(4\\) crates, \\(60 − 8 = 52\\), and did not share it.",
        "remediation": "One crate is \\(52 ÷ 4 = 13\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "A rope seller has four ropes: \\(1.8\\) metres, \\(175\\) centimetres, \\(1\\) metre \\(85\\) centimetres and \\(1.6\\) metres. Which rope is the second shortest?",
    "options": [
      {
        "text": "\\(1.6\\) metres",
        "correct": false,
        "feedback": "Chose \\(1.6\\) metres. Read \\(1\\) metre \\(85\\) centimetres as \\(85\\) centimetres, leaving out the metre, so it looked shortest and \\(1.6\\) metres looked second shortest. In centimetres the order is \\(160\\), \\(175\\), \\(180\\), \\(185\\), so the second shortest is \\(175\\) centimetres.",
        "misconceptionId": "G4-UNITCONV:r10-A"
      },
      {
        "text": "\\(1.8\\) metres",
        "correct": false,
        "feedback": "Chose \\(1.8\\) metres. Read \\(1.6\\) metres as \\(1\\) metre \\(6\\) centimetres and \\(1.8\\) metres as \\(1\\) metre \\(8\\) centimetres, \\(106\\) cm and \\(108\\) cm, so they looked the two shortest. In centimetres the order is \\(160\\), \\(175\\), \\(180\\), \\(185\\), so the second shortest is \\(175\\) centimetres.",
        "misconceptionId": "G4-UNITCONV:r10-B"
      },
      {
        "text": "\\(175\\) centimetres",
        "correct": true,
        "feedback": "Correct. In centimetres: \\(1.8\\) \\(m = 180\\), \\(175\\), \\(1\\) m \\(85\\) cm = \\(185\\), \\(1.6\\) \\(m = 160\\). Shortest first: \\(160\\), \\(175\\), \\(180\\), \\(185\\). The second shortest is \\(175\\) cm."
      },
      {
        "text": "\\(1\\) metre \\(85\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(1\\) metre \\(85\\) centimetres. Gave the longest rope instead of the second shortest. In centimetres the order is \\(160\\), \\(175\\), \\(180\\), \\(185\\), so the second shortest is \\(175\\) centimetres.",
        "misconceptionId": "G4-WRONGOP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for ordering four lengths given in metres and in centimetres.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:r10-A",
        "description": "Chose \\(1.6\\) metres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Read \\(1\\) metre \\(85\\) centimetres as \\(85\\) centimetres, leaving out the metre, so it looked shortest and \\(1.6\\) metres looked second shortest.",
        "remediation": "In centimetres the order is \\(160\\), \\(175\\), \\(180\\), \\(185\\), so the second shortest is \\(175\\) centimetres."
      },
      {
        "misconceptionId": "G4-UNITCONV:r10-B",
        "description": "Chose \\(1.8\\) metres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Read \\(1.6\\) metres as \\(1\\) metre \\(6\\) centimetres and \\(1.8\\) metres as \\(1\\) metre \\(8\\) centimetres, \\(106\\) cm and \\(108\\) cm, so they looked the two shortest.",
        "remediation": "In centimetres the order is \\(160\\), \\(175\\), \\(180\\), \\(185\\), so the second shortest is \\(175\\) centimetres."
      },
      {
        "misconceptionId": "G4-WRONGOP:r10-D",
        "description": "Chose \\(1\\) metre \\(85\\) centimetres",
        "rootCause": "Wrong Operation Substituted — Gave the longest rope instead of the second shortest.",
        "remediation": "In centimetres the order is \\(160\\), \\(175\\), \\(180\\), \\(185\\), so the second shortest is \\(175\\) centimetres."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "A soup pot holds \\(950\\) millilitres. The cook takes out \\(130\\) millilitres for the stock. The rest is poured into bowls of \\(250\\) millilitres, as many full bowls as possible. How many millilitres are left over, not enough for another bowl?",
    "options": [
      {
        "text": "\\(200\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(200\\) millilitres. Filled bowls from the whole \\(950\\), which leaves \\(950 − 750 = 200\\), and left out the \\(130\\) millilitres the cook took out first. The rest is \\(950 − 130 = 820\\), and \\(820 − 750 = 70\\).",
        "misconceptionId": "G4-INCOMPLETE:r11-A"
      },
      {
        "text": "\\(70\\) millilitres",
        "correct": true,
        "feedback": "Correct. \\(950 − 130 = 820\\); \\(3\\) bowls fit in \\(820\\), since \\(3 × 250 = 750\\); so \\(820 − 750 = 70\\) ml are left over."
      },
      {
        "text": "\\(180\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(180\\) millilitres. Found how many millilitres the last bowl is short of full, \\(250 − 70 = 180\\), instead of the millilitres left over. The left over is \\(820 − 750 = 70\\).",
        "misconceptionId": "G4-WRONGOP:r11-C"
      },
      {
        "text": "\\(80\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(80\\) millilitres. Added the \\(130\\) millilitres instead of taking them out, \\(950 + 130 = 1080\\), and \\(4\\) bowls of \\(250\\) hold \\(1000\\), which leaves \\(80\\). The rest is \\(950 − 130 = 820\\), and \\(820 − 750 = 70\\).",
        "misconceptionId": "G4-UNITCONV:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking some liquid out, filling equal containers and finding the amount left over.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r11-A",
        "description": "Chose \\(200\\) millilitres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Filled bowls from the whole \\(950\\), which leaves \\(950 − 750 = 200\\), and left out the \\(130\\) millilitres the cook took out first.",
        "remediation": "The rest is \\(950 − 130 = 820\\), and \\(820 − 750 = 70\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:r11-C",
        "description": "Chose \\(180\\) millilitres",
        "rootCause": "Wrong Operation Substituted — Found how many millilitres the last bowl is short of full, \\(250 − 70 = 180\\), instead of the millilitres left over.",
        "remediation": "The left over is \\(820 − 750 = 70\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:r11-D",
        "description": "Chose \\(80\\) millilitres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Added the \\(130\\) millilitres instead of taking them out, \\(950 + 130 = 1080\\), and \\(4\\) bowls of \\(250\\) hold \\(1000\\), which leaves \\(80\\).",
        "remediation": "The rest is \\(950 − 130 = 820\\), and \\(820 − 750 = 70\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "A courier charges ₹ \\(60\\) for the first kilogram. Each further \\(250\\) grams costs ₹ \\(9\\). A package has a mass of \\(2.5\\) kilograms. How much does it cost?",
    "options": [
      {
        "text": "₹ \\(150\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(150\\). Counted the whole \\(2500\\) grams as \\(10\\) steps of \\(250\\) grams, so \\(10 × 9 = 90\\) and \\(90 + 60 = 150\\), but the first kilogram is already paid for and only \\(6\\) steps are extra, giving \\(114\\).",
        "misconceptionId": "G4-INCOMPLETE:r12-A"
      },
      {
        "text": "₹ \\(132\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(132\\). Rounded the \\(1.5\\) further kilograms up to \\(2\\), which made \\(8\\) steps of \\(250\\) grams, so \\(60 + 8 × 9 = 132\\), but \\(1500\\) grams is exactly \\(6\\) steps, giving \\(114\\).",
        "misconceptionId": "G4-ROUND:r12-B"
      },
      {
        "text": "₹ \\(87\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(87\\). Took each step as \\(500\\) grams, so \\(1500 ÷ 500 = 3\\) steps and \\(60 + 3 × 9 = 87\\), but each step is \\(250\\) grams, so there are \\(6\\) steps and the cost is \\(114\\).",
        "misconceptionId": "G4-UNITCONV:r12-C"
      },
      {
        "text": "₹ \\(114\\)",
        "correct": true,
        "feedback": "Correct. Package: \\(2.5\\) kg = \\(2500\\) g; further: \\(2500 − 1000 = 1500\\); \\(1500 ÷ 250 = 6\\) steps; \\(6 × 9 = 54\\); add the first ₹ \\(60\\): \\(60 + 54 = 114\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a first block price plus a price for each further block.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r12-A",
        "description": "Chose ₹ \\(150\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted the whole \\(2500\\) grams as \\(10\\) steps of \\(250\\) grams, so \\(10 × 9 = 90\\) and \\(90 + 60 = 150\\), but the first kilogram is already paid for and only \\(6\\) steps are extra, giving \\(114\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-ROUND:r12-B",
        "description": "Chose ₹ \\(132\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded the \\(1.5\\) further kilograms up to \\(2\\), which made \\(8\\) steps of \\(250\\) grams, so \\(60 + 8 × 9 = 132\\), but \\(1500\\) grams is exactly \\(6\\) steps, giving \\(114\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-UNITCONV:r12-C",
        "description": "Chose ₹ \\(87\\)",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Took each step as \\(500\\) grams, so \\(1500 ÷ 500 = 3\\) steps and \\(60 + 3 × 9 = 87\\), but each step is \\(250\\) grams, so there are \\(6\\) steps and the cost is \\(114\\).",
        "remediation": "1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1000 g, 1 litre = 1000 ml: change every amount to the smaller unit before working."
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
  title: "Length, Mass and Capacity — Synthesis",
  subtitle: "Grade 4 · Level 3 · Synthesis",
  description: "Length, mass and capacity, converting between units, reading scales, ordering and rounding measurements, and measure problems — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working backwards from a total to a part, ordering measurements given in different units, and testing whether a statement is true. Many questions join two ideas, so write your working before you choose. It is untimed. Measures are written with their unit in full, like 2600 grams or 3.5 metres. A scale is described by its two end marks, the number of equal steps between them, and where the pointer stands. A few questions draw two scales together, or a balance, and you must read every drawing before you compare.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
